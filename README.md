# Handi House — Website

A fast, mobile-friendly website for a non-veg family restaurant in **Shipur, Uttar Pradesh 221020** — famous for Chicken &amp; Mutton Biryani, rich naan curries like Mutton Rogan Josh and Chicken Butter Masala, and tandoori starters.

## Features

- Non-veg North Indian menu (Biryani, Naan & Curries, Tandoor & Starters, Breads & Rice, Sweets & Drinks) with category filters and a Veg Only filter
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
| Image credits | `credits.html` |

## Run locally

Just open `index.html` in any browser. No build step needed.

Or run a local server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Contact details on the site

- **Restaurant:** Handi House
- **Phone / WhatsApp:** +91 99182 46005 (`919918246005`)
- **Address:** Shipur, Uttar Pradesh 221020

To change any of these, search the HTML files for the values above.

## Images

The `images/` folder contains real food photos sourced from [Wikimedia Commons](https://commons.wikimedia.org/) under open licenses (CC0, CC BY, CC BY-SA, public domain). They were cropped, resized and compressed for the web.

Full attribution is listed on the site at `credits.html` (linked in every footer) and in [CREDITS.md](CREDITS.md).

## Automatic deployment (GitHub Pages)

This repo uses **GitHub Actions + GitHub Pages** with two environments:

| Branch | URL | Purpose |
|--------|-----|---------|
| `main` | https://imashu92.github.io/handi-house/ | Public production site |
| `develop` | https://imashu92.github.io/handi-house/staging/ | Internal staging / test site |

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
