# Publish supreeth-sundar-ra to GitHub Pages (one-time auth, then push).
$ErrorActionPreference = "Stop"
$env:Path = "C:\Program Files\GitHub CLI;C:\Users\sprth\AppData\Local\Programs\Git\cmd;" + $env:Path
Set-Location $PSScriptRoot\..

$repoName = "supreeth-sundar-ra"

gh auth status 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Sign in to GitHub (browser will open)..."
  gh auth login -h github.com -p https -w
}

$login = gh api user --jq .login
Write-Host "GitHub user: $login"

$remotes = git remote 2>$null
if ($remotes -notcontains "origin") {
  gh repo create $repoName --public --source=. --remote=origin --push
} else {
  git push -u origin main
}

gh api "repos/$login/$repoName/pages" -X POST -f build_type=workflow 2>$null
if ($LASTEXITCODE -ne 0) {
  Write-Host "If Pages is not enabled yet: GitHub repo → Settings → Pages → Source: GitHub Actions"
}

$url = "https://$login.github.io/$repoName/"
Write-Host ""
Write-Host "After the Deploy workflow finishes (~1 min):"
Write-Host $url
Write-Host ""
Write-Host "Workflow: https://github.com/$login/$repoName/actions"