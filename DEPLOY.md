# Deployment Guide — Handi House

The site deploys automatically to **GitHub Pages** using **GitHub Actions**.

## Live URLs

| Environment | Branch | URL |
|-------------|--------|-----|
| Production (public) | `main` | https://imashu92.github.io/swad-restaurant/ |
| Staging (internal test) | `develop` | https://imashu92.github.io/swad-restaurant/staging/ |

The staging site shows a fixed **STAGING PREVIEW** banner at the bottom so it is never confused with the live site.

## How the pipeline works

Workflow file: `.github/workflows/deploy.yml`

- **Trigger:** push to `main` or `develop` (also manual via **Actions → Deploy website → Run workflow**).
- **Publish target:** the `gh-pages` branch. GitHub Pages is configured to serve from `gh-pages` (root).
- **Folder layout on `gh-pages`:**

```
gh-pages branch/
├── index.html, menu.html, about.html, contact.html
├── css/  js/  images/
├── .nojekyll
└── staging/               ← copy of the develop branch build
    ├── index.html ...
    ├── css/  js/  images/
```

- **`main` push** → writes the production site to the root and leaves `staging/` untouched.
- **`develop` push** → writes the develop site to `staging/` and refreshes the root from `main` so the live site never goes down.
- A concurrency group (`pages-deploy`) serializes runs so the two branches cannot race each other.
- All links and asset paths in the site are relative, so the site works correctly both at `/` and at `/staging/`.
- `GITHUB_TOKEN` is used to commit back to `gh-pages` (workflow permission: `contents: write`).

## Recommended day-to-day workflow

```bash
# 1. Start from develop
git checkout develop
git pull

# 2. Create a feature branch
git checkout -b feature/my-change

# 3. Make changes, commit, push
git add .
git commit -m "Describe your change"
git push -u origin feature/my-change

# 4. Open a PR: feature/my-change -> develop
#    Merge it -> staging auto-updates
#    Test: https://imashu92.github.io/swad-restaurant/staging/

# 5. Open a PR: develop -> main
#    Review, merge -> production auto-updates
#    Live: https://imashu92.github.io/swad-restaurant/
```

GitHub Pages usually rebuilds within ~30–60 seconds after the workflow pushes to `gh-pages`.

## One-time setup (already done for this repo)

1. Repo is public with `main` as default branch.
2. Actions workflow permission set to **Read and write**:
   ```bash
   gh api -X PUT repos/imashu92/swad-restaurant/actions/permissions/workflow \
     -F default_workflow_permissions=write -F can_approve_pull_request_reviews=false
   ```
3. First workflow run creates the `gh-pages` branch (with production at root + staging in `/staging/`).
4. GitHub Pages source is set to the `gh-pages` branch, folder `/`:
   ```bash
   gh api -X PUT repos/imashu92/swad-restaurant/pages \
     -f "source[branch]=gh-pages" -f "source[path]=/"
   ```

## Custom domain (optional)

Buy a `.in` or `.com` domain, then in **Settings → Pages → Custom domain** add it and create the CNAME record at your registrar. HTTPS is available for free.

## Need to force a redeploy?

Go to **GitHub → Actions → Deploy website → Run workflow**, choose the branch, and run.
