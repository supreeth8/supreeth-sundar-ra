# Publish to GitHub Pages

This project deploys with GitHub Actions on every push to `main`.

## One-time setup

1. Install [Git](https://git-scm.com/) and [GitHub CLI](https://cli.github.com/) (already installed on this machine).
2. Sign in:

   ```powershell
   gh auth login
   ```

   Choose GitHub.com, HTTPS, and authenticate in the browser.

3. Create the repo and push (from this folder):

   ```powershell
   cd D:\Websites\supreeth-sundar-ra
   git init -b main
   git add -A
   git commit -m "Initial commit: Swiss-editorial SEBI RA site"
   gh repo create supreeth-sundar-ra --public --source=. --remote=origin --push
   ```

4. Enable Pages (if not auto-enabled):

   ```powershell
   gh api repos/{your-username}/supreeth-sundar-ra/pages -X POST -f build_type=workflow
   ```

   Or in the repo on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Live URL

After the first successful workflow run:

`https://{your-username}.github.io/supreeth-sundar-ra/`

## Updates

```powershell
git add -A
git commit -m "Update site"
git push
```

## Local preview (production base path)

```powershell
$env:GITHUB_PAGES = "true"
npm run build
npm run preview
```