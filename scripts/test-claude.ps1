# Check local discovery without contacting a model or changing the user's plugin list.
param([string]$Claude = 'claude')
$ErrorActionPreference = 'Stop'
$previous = $env:CLAUDE_CONFIG_DIR
$traffic = $env:CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC
$profileRoot = Join-Path ([IO.Path]::GetTempPath()) ("auditorx-claude-" + [guid]::NewGuid())
function Invoke-ClaudeCheck {
    & $Claude @args
    if ($LASTEXITCODE -ne 0) { throw "Claude CLI failed during $args" }
}
Push-Location (Join-Path $PSScriptRoot '..')
try {
    New-Item -ItemType Directory $profileRoot | Out-Null
    $env:CLAUDE_CONFIG_DIR = $profileRoot
    $env:CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC = '1'
    $root = (Get-Location).Path
    $plugin = Join-Path $root 'plugins/auditorx-nextjs'
    $id = 'auditorx-nextjs@auditorx'
    $manifest = Get-Content "$plugin/.claude-plugin/plugin.json" -Raw | ConvertFrom-Json
    Invoke-ClaudeCheck plugin validate $root
    Invoke-ClaudeCheck plugin validate $plugin
    Invoke-ClaudeCheck plugin marketplace add $root
    Invoke-ClaudeCheck plugin install $id
    $inventory = (Invoke-ClaudeCheck plugin list --json | Out-String | ConvertFrom-Json)
    $installed = @($inventory | Where-Object { $_.id -eq $id })
    if ($installed.Count -ne 1 -or !$installed[0].enabled -or $installed[0].version -ne $manifest.version) {
        throw 'Installed version or state differs from the manifest'
    }
    $details = Invoke-ClaudeCheck plugin details $id | Out-String
    foreach ($mode in 'build','review','architecture','testing','performance','refactor') {
        $name = "auditorx-nextjs-$mode"
        if (!$details.Contains($name)) { throw "Missing skill $name" }
        foreach ($file in 'SKILL.md','references/public-profile.json','references/engineering-standards.md') {
            $relative = "skills/$name/$file"
            $copy = Join-Path $installed[0].installPath $relative
            if ((Get-FileHash $copy).Hash -ne (Get-FileHash "$plugin/$relative").Hash) {
                throw "Content mismatch for $relative"
            }
        }
    }
    Invoke-ClaudeCheck plugin uninstall $id
    Invoke-ClaudeCheck plugin marketplace remove auditorx
    $remaining = Invoke-ClaudeCheck plugin list --json | Out-String | ConvertFrom-Json
    if ($remaining | Where-Object { $_.id -eq $id }) { throw 'Uninstall failed' }
    Write-Output "Verified $id $($manifest.version) with six skills. Temporary profile $profileRoot"
} finally {
    $env:CLAUDE_CONFIG_DIR = $previous
    $env:CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC = $traffic
    Pop-Location
}
