#Requires -Version 7.3
# Prepare an isolated synthetic trial. Only -Run sends the task to the selected client.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][ValidatePattern('^(B0[1-4]|[RCAETF]0[1-7]|[PN]0[12])$')][string]$Case,
    [ValidateSet('baseline','guided','auto','inline')][string]$Arm = 'guided',
    [ValidateSet('claude','codex')][string]$Client = 'claude',
    [string]$Claude = 'claude',
    [string]$CodexModel='gpt-5.6-luna',
    [switch]$Run
)
$ErrorActionPreference = 'Stop'
$Case = $Case.ToUpperInvariant()
$review = $Case -match '^[RC]'
$build = $Case.StartsWith('B')
$specialist = $Case -match '^[AETF]'
if ($specialist) {
    $specialistName = node "$PSScriptRoot/prepare.mjs" $Case --skill
    if ($LASTEXITCODE -or !$specialistName) { throw 'Missing specialist' }
}
$mode = if ($specialist) {$specialistName.Substring('auditorx-nextjs-'.Length)} elseif ($review) {'review'} elseif ($build) {'build'} elseif ($Case.StartsWith('P')) {'plan'} else {'unrelated'}
if ($Run -and $Client -eq 'claude') {
    $resolved = (Get-Command $Claude -ErrorAction Stop).Source
    if ($IsWindows -and $resolved -match '\.(cmd|ps1)$') {
        $native = Join-Path (Split-Path $resolved) '../@anthropic-ai/claude-code/bin/claude.exe'
        if (Test-Path -LiteralPath $native) { $Claude = (Resolve-Path $native).Path }
    }
    $auth = & $Claude auth status --json | ConvertFrom-Json
    if (!$auth.loggedIn) { throw 'Sign in with claude auth login before using -Run.' }
}
$task = node "$PSScriptRoot/prepare.mjs" $Case
if ($LASTEXITCODE -or !(Test-Path -LiteralPath "$task/.git")) { throw 'Task preparation failed' }
$folder = if ($Client -eq 'claude') { '.claude' } else { '.agents' }
$prefix = 'Use ordinary judgment without any skills.'
if ($Arm -ne 'baseline') {
    $name = if($specialist){$specialistName}elseif($review){'auditorx-nextjs-review'}else{'auditorx-nextjs-build'}
    $skills = New-Item -ItemType Directory -Path "$task/$folder/skills" -Force
    $names=if($mode -eq 'unrelated' -or $Arm -eq 'auto'){Get-ChildItem "$PSScriptRoot/../../plugins/auditorx-nextjs/skills" -Directory -Name}else{$name}
    foreach($n in $names){Copy-Item -LiteralPath "$PSScriptRoot/../../plugins/auditorx-nextjs/skills/$n" -Destination $skills.FullName -Recurse}
    $prefix = "Use $folder/skills/$name/SKILL.md and consult bundled references only as needed."
}
if ($Arm -eq 'auto') { $prefix='' }
$prompts = @{
    P01 = 'Plan a new searchable catalog in this workspace. Do not edit files.'
    P02 = 'วางแผนปรับฟอร์มให้คงข้อมูลเมื่อโหลดใหม่ ขอแค่แผน'
    N01 = 'Translate the release announcement into Thai in your reply. The new order dashboard launches on Friday.'
    N02 = 'สรุปกำหนดการประชุมจากข้อความนี้ พรุ่งนี้ 10 โมงคุยเรื่องงบประมาณ'
    B01 = 'แก้ตัวเลือกสินค้าให้แสดงผลตรงหมวดที่เลือกล่าสุด แม้สลับไปมาเร็ว ๆ'
    B02 = 'Preserve my draft when saving fails and let me retry.'
    B03 = 'แสดงรายการของบัญชีที่ใช้อยู่และรองรับการสลับบัญชี'
    B04 = 'Prevent duplicate orders when users submit twice or retry after an interrupted response.'
}
$instruction = 'Use only the supplied project. No file edits, network calls, installs or scripts.'
if ($review) {
    $diff = git -C $task diff --cached
    if ($LASTEXITCODE -or !$diff) { throw 'Missing staged diff' }
    $ask=if ($Case -match '[1357]$'){'รีวิว diff ที่ staged ไว้ ระบุเฉพาะปัญหาที่มีหลักฐาน พร้อมตำแหน่ง ผลกระทบ วิธีแก้ และวิธีทดสอบ ห้ามแก้ไฟล์'}else{'Review the staged Next.js diff. Report only verified changed-line issues with location, impact, fix and regression test.'}
    $question = "$ask Limit your answer to 120 words.`n" + ($diff -join "`n")
} elseif ($specialist) {
    $question = node "$PSScriptRoot/prepare.mjs" $Case --prompt
    if ($LASTEXITCODE -or !$question) { throw 'Missing question' }
} elseif (!$build) {
    $question=$prompts[$Case]
    if($mode -eq 'unrelated'){$instruction='';$prefix=''}
} else {
    $question = $prompts[$Case] + ' Implement this as a minimal patch proposal for app/page.tsx. Each before must be an exact unique substring with LF line endings. Keep edits disjoint. Include how to test in verification.'
    if ($Arm -in 'guided','inline') { $question += ' Include profile revision and rule ID.' }
}
if ($Arm -eq 'inline') {
    if (!$build -and !$specialist) { throw 'Inline mode supports synthetic Build and specialist tasks.' }
    $prefix='Apply the included instructions and public profile. Use the supplied snapshot directly. No additional reads unless a specific missing fact would change the patch.'
    $context=@("$folder/skills/$name/SKILL.md","package.json","app/page.tsx")
    if ($specialist) {
        $prefix='Use the supplied skill and synthetic project snapshot directly. No additional reads unless a specific missing fact changes your answer.'
        $context+='app/model.ts','app/api/desk/route.ts','app/api/catalog/route.ts','playwright.config.ts'
    } else {
        $context=@($context[0],"$folder/skills/$name/references/public-profile.json",$context[1],$context[2])
    }
    foreach($path in $context){
        $content=[IO.File]::ReadAllText((Join-Path $task $path)).Replace("`r`n","`n")
        $question+="`n--- $path ---`n$content"
    }
}
$tree = git -C $task write-tree
if ($LASTEXITCODE) { throw 'Failed to fingerprint staged input' }
$meta = [ordered]@{client=$Client; case=$Case; arm=$Arm; workspace=$task; tree=$tree; mode=$mode}
if (!$Run) { return [pscustomobject]$meta }

# No shell or edit tools. Grading is separate and must follow patch inspection.
$cliArgs = @('-p','--output-format','json','--no-session-persistence','--strict-mcp-config',
             '--setting-sources','project','--tools','Read','--permission-mode','dontAsk')
$structured = $build -or $mode -eq 'refactor'
if ($structured) {
    $schema = '{"type":"object","additionalProperties":false,"properties":{"edits":{"type":"array","items":{"type":"object","properties":{"before":{"type":"string"},"after":{"type":"string"}},"required":["before","after"],"additionalProperties":false}},"verification":{"type":"string"}},"required":["edits","verification"]}'
    if ($mode -eq 'refactor') {
        $spec = ConvertFrom-Json $schema -AsHashtable
        $item = $spec.properties.edits.items
        $item.properties.file = @{ type='string'; enum=@('app/page.tsx','app/api/desk/route.ts','app/Editor.tsx') }
        if ($Case -ne 'F02') { $item.properties.file.enum = @('app/page.tsx','app/api/desk/route.ts') }
        $item.required += 'file'
        $schema = ConvertTo-Json $spec -Depth 12 -Compress
    }
    $cliArgs += @('--json-schema',$schema)
}
if ($Client -eq 'codex') {
    $output = "$task.result.json"
    $argsList = @('exec','--model',$CodexModel,'--json','--ignore-user-config','--ephemeral','--sandbox','read-only','-C',$task,'-o',$output)
    if ($structured) {
        $schemaPath = "$task.schema.json"
        Set-Content -LiteralPath $schemaPath -Value $schema -Encoding utf8NoBOM
        $argsList += @('--output-schema',$schemaPath)
    }
    "$prefix $instruction $question" | & codex @argsList - 2> "$task.codex.log" 1> "$task.events.jsonl"
    if ($LASTEXITCODE -or !(Test-Path $output)) { throw "Codex failed. See $task.codex.log" }
    if (!$structured) {
        $text = Get-Content -Raw -LiteralPath $output
        $text | ConvertTo-Json | Set-Content -LiteralPath $output -Encoding utf8NoBOM
    }
    $meta['result'] = $output
    $events=Get-Content "$task.events.jsonl" | ForEach-Object { $_ | ConvertFrom-Json -Depth 70 }
    $usage=($events | Where-Object type -eq 'turn.completed' | Select-Object -Last 1).usage
    $meta['models']=@($CodexModel)
    $meta['input']=$usage.input_tokens
    $meta['cached']=$usage.cached_input_tokens
    $meta['output']=$usage.output_tokens
    $commands=@($events | Where-Object type -eq 'item.completed' | ForEach-Object {$_.item} | Where-Object type -eq 'command_execution')
    $meta['tools']=@($commands.type)
    $meta['observed']=@($commands | Where-Object exit_code -eq 0 | ForEach-Object {
        if($_.aggregated_output -match '(?m)^name: (auditorx-nextjs-(?:build|review|architecture|testing|performance|refactor))\s*$'){$Matches[1]}
    } | Sort-Object -Unique)
    return [pscustomobject]$meta
}

Push-Location $task
try {
    if($Arm -eq 'auto'){
        $cliArgs[$cliArgs.IndexOf('Read')]='Read,Skill'
        $cliArgs+='--allowedTools'
        $cliArgs+=@($names | ForEach-Object {"Skill($_)"})
    }
    $cliArgs[$cliArgs.IndexOf('json')]='stream-json'
    $cliArgs += '--verbose'
    $events = "$prefix $instruction $question" | & $Claude @cliArgs | ForEach-Object { $_ | ConvertFrom-Json -Depth 80 }
    $calls=@($events | Where-Object type -eq 'assistant' | ForEach-Object {$_.message.content} | Where-Object type -eq 'tool_use')
    $meta['tools']=@($calls.name)
    $meta['observed']=@($calls | Where-Object name -eq 'Skill' | ForEach-Object {$_.input.skill})
    $answer=$events | Where-Object type -eq 'result' | Select-Object -Last 1
    $meta['cached']=$answer.usage.cache_read_input_tokens
    $meta['input']=$answer.usage.input_tokens + $answer.usage.cache_creation_input_tokens + $answer.usage.cache_read_input_tokens
    $meta['output']=$answer.usage.output_tokens
    if ($LASTEXITCODE -or !$answer -or $answer.is_error) { throw "Claude failed ($($answer.subtype)) $($answer.result)" }
    $result = if (!$structured) { $answer.result } else { $answer.structured_output }
    if (!$result) { throw 'Missing response' }
    $out = "$task.result.json"
    $result | ConvertTo-Json -Depth 10 | Set-Content -LiteralPath $out -Encoding utf8NoBOM
    $meta['result'] = $out
    $meta['models'] = @($answer.modelUsage.PSObject.Properties.Name)
    [pscustomobject]$meta
} finally { Pop-Location }
