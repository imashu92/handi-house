# Handi House — Website

A fast, mobile-friendly website for a pure-veg family restaurant in **Shipur, Uttar Pradesh 221020**.

## Features

- Pure vegetarian Indian menu with category filters
- WhatsApp ordering (the most popular ordering channel in India)
- Affordable pricing display
- Responsive design for phones, tablets and desktop
- Contact form that opens WhatsApp with pre-filled details
- Hindi + English touches

## Pages

| Page | File |
|------|------|
| Home | `index.html` |
| Menu | `menu.html` |
| About | `about.html` |
| Contact | `contact.html` |

## Run locally

Just open `index.html` in any browser. No build step needed.

Or run a local server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Contact details on the site

- **Restaurant:** Handi House
- **Phone / WhatsApp:** +91 89085 68578 (`918908568578`)
- **Address:** Shipur, Uttar Pradesh 221020

To change any of these, search the HTML files for the values above.

## Images

The `images/` folder currently contains placeholder `.svg` files. Replace them with real photos and update the file extension in the HTML if needed.

## Automatic deployment (GitHub Pages)

This repo uses **GitHub Actions + GitHub Pages** with two environments:

| Branch | URL | Purpose |
|--------|-----|---------|
| `main` | https://imashu92.github.io/swad-restaurant/ | Public production site |
| `develop` | https://imashu92.github.io/swad-restaurant/staging/ | Internal staging / test site |

How it works:

- Pushing or merging to **`develop`** automatically updates the **staging preview**.
- Merging **`develop` → `main`** automatically updates the **public site**.
- Workflow file: `.github/workflows/deploy.yml`
- Both environments are served from the `gh-pages` branch:
  - `/` → production (always built from `main`)
  - `/staging/` → preview (built from `develop`, with a STAGING banner)

### Recommended workflow

1. Branch off `develop` → make changes → commit.
2. Open a PR into `develop` (or push to `develop`) → check the staging URL.
3. Open a PR `develop` → `main`, review, merge → public site updates automatically.

See [DEPLOY.md](DEPLOY.md) for full details.

## License

MIT — free to use, modify and share.
