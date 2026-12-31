#Requires -Version 7.3
# Dry run prints the trial IDs without starting clients.
[CmdletBinding()]
param(
    [ValidateSet('claude','codex','both')][string]$Client='both',
    [string]$Claude='claude',
    [string]$OutputDirectory,
    [string]$CodexModel='gpt-5.6-luna',
    [switch]$CoreOnly,
    [switch]$Candidate,
    [switch]$Run
)
$ErrorActionPreference='Stop'
if($Run){
    if(!$OutputDirectory){throw 'Supply a private output directory outside the repository.'}
    $out=(New-Item -ItemType Directory -Force -Path $OutputDirectory).FullName
}
foreach($tool in 'claude','codex'){
    if($Client -ne 'both' -and $tool -ne $Client){continue}
    $ids=@('B03','B01','B02','B04','R01','C01','R02','C02','R03','C03','R04','C04','R05','C05','R06','C06','R07','C07','P01','P02','N01','N02')
    if (!$CoreOnly) {
        $ids += (Get-Content "$PSScriptRoot/specialists.json" -Raw | ConvertFrom-Json).id
    }
    foreach($id in $ids){
        $arms=@('guided-1','baseline-1')
        if($id -in 'B03','B01','R04','R05'){$arms+='baseline-2','guided-2','baseline-3','guided-3'}
        if($id -in 'P01','R04','N02','B03','A01','T01','E01','F01'){$arms+='auto-1'}
        if ($Candidate) {
            # One skill-enabled trial per case, preserving repeats and automatic routing checks.
            $arms = foreach ($item in $arms) {
                if ($item.StartsWith('baseline-')) { continue }
                if ($id -match '^[BATEF]') { $item.Replace('guided-', 'inline-') }
                else { $item }
            }
        }
        foreach($label in $arms){
            $key="$tool-$id-$label"
            if(!$Run){$key;continue}
            $path=Join-Path $out "$key.meta"
            if(Test-Path -LiteralPath $path){continue}
            $arm=$label.Split('-')[0]
            $start=Get-Date
            $trial=& "$PSScriptRoot/claude-trial.ps1" -Case $id -Arm $arm -Client $tool -Claude $Claude -CodexModel $CodexModel -Run
            if($trial.client -ne $tool -or $trial.case -ne $id -or $trial.arm -ne $arm -or !$trial.result -or !$trial.output){throw "Invalid trial $key"}
            $trial|Add-Member -NotePropertyName duration -NotePropertyValue ((Get-Date)-$start).TotalSeconds
            # Preserve the response outside the disposable workspace for resumed grading.
            Copy-Item -LiteralPath $trial.result -Destination (Join-Path $out "$key.json")
            $trial|ConvertTo-Json -Depth 8|Set-Content -LiteralPath $path -Encoding utf8NoBOM
            $key
        }
    }
}
