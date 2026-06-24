# Push this codebase into a Lovable-connected GitHub repo (workaround for Lovable import).
# Usage: .\sync-to-lovable.ps1 -LovableRepoUrl "https://github.com/danielrbos/YOUR-LOVABLE-REPO.git"
param(
    [Parameter(Mandatory = $true)]
    [string]$LovableRepoUrl
)

$ErrorActionPreference = "Stop"
$Source = $PSScriptRoot
$Temp = Join-Path $env:TEMP ("lovable-sync-" + [guid]::NewGuid().ToString("n").Substring(0, 8))

Write-Host "Cloning Lovable repo..."
git clone $LovableRepoUrl $Temp
Set-Location $Temp

Get-ChildItem -Force | Where-Object { $_.Name -ne ".git" } | Remove-Item -Recurse -Force

Write-Host "Copying commercial-portal source..."
Get-ChildItem -Path $Source -Force | Where-Object { $_.Name -ne ".git" } | ForEach-Object {
    Copy-Item -Path $_.FullName -Destination $Temp -Recurse -Force
}

git add -A
git status --short
git commit -m "Import BDR Connect Portal commercial dashboard from bdr-connect-commercial"
git push origin main

Write-Host ""
Write-Host "Done. Refresh the Lovable project editor — it should sync from GitHub." -ForegroundColor Green
Write-Host "Source repo: https://github.com/danielrbos/bdr-connect-commercial"
