#Requires -Version 7.3
# Verify the local marketplace without using a model or the default profile.
$ErrorActionPreference = 'Stop'
$previous = $env:CODEX_HOME
Push-Location (Join-Path $PSScriptRoot '..')
try {
    $profile = Join-Path ([IO.Path]::GetTempPath()) ("auditorx-codex-" + [guid]::NewGuid())
    $env:CODEX_HOME = (New-Item -ItemType Directory $profile).FullName
    $plugin = (Resolve-Path plugins/auditorx-nextjs).Path
    $version = (Get-Content "$plugin/plugin.json" -Raw | ConvertFrom-Json).version
    codex plugin marketplace add .
    if ($LASTEXITCODE) { throw 'Marketplace install failed' }
    codex plugin add auditorx-nextjs@auditorx
    if ($LASTEXITCODE) { throw 'Plugin install failed' }
    $dest = "$profile/plugins/cache/auditorx/auditorx-nextjs/$version"
    $files = Get-ChildItem "$plugin/skills" -Recurse -File
    foreach ($file in $files) {
        $relative = [IO.Path]::GetRelativePath($plugin, $file.FullName)
        if ((Get-FileHash $file.FullName).Hash -ne (Get-FileHash "$dest/$relative").Hash) {
            throw "Content mismatch for $relative"
        }
    }
    Write-Output "Verified Codex $version with $($files.Count) files. Temporary profile $profile"
} finally {
    $env:CODEX_HOME = $previous
    Pop-Location
}
