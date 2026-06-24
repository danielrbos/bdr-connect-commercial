# Push this folder to an empty GitHub repo (HTTPS).
# Usage: .\push-to-github.ps1 -RemoteUrl "https://github.com/danielrbos/bdr-connect-commercial.git"
param(
    [Parameter(Mandatory = $false)]
    [string]$RemoteUrl = "https://github.com/danielrbos/bdr-connect-commercial.git"
)

Set-Location $PSScriptRoot

if (-not (git rev-parse --is-inside-work-tree 2>$null)) {
    Write-Error "No git repository here. Run: git init -b main"
    exit 1
}

git remote remove origin 2>$null
git remote add origin $RemoteUrl

Write-Host "Pushing to $RemoteUrl ..."
git push -u origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "If auth fails: sign in via browser when Git prompts you." -ForegroundColor Yellow
    Write-Host "Repo must be empty (no README at creation), or run: git pull origin main --allow-unrelated-histories"
    exit $LASTEXITCODE
}

Write-Host ""
Write-Host "Done. Next: connect this repo in Lovable (see README.md)." -ForegroundColor Green
