# Handi House — Website

A fast, mobile-friendly website for a pure-veg family restaurant in **Shipur, Uttar Pradesh 221020**.

## The idea: one day at Handi House

The home page is one day in the kitchen, from 8 AM to 11 PM, and scrolling is what cooks the food. Chai pours, bhature puff up, the thali fills one bowl at a time, a samosa breaks open, the lid lifts off the biryani and gulab jamuns drop into syrup. Dishes you add fall into a brass handi, which sends the order on WhatsApp.

## Features

- Photoreal dishes that move with the scroll, on phones and desktop
- One cart shared by the home and menu pages, sent as a ready-written WhatsApp message
- Menu filters, and a contact form that opens WhatsApp with the details filled in
- Falls back to photos for reduced motion, data saver, older browsers and no JavaScript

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

Use the local server for the home page: browsers block the dish films when the file is opened directly.

## Changing things

| To change | Edit |
|-----------|------|
| Dish names, prices, descriptions, WhatsApp number | `js/menu.js` (the home page chapters also carry the price in `index.html` for visitors without JavaScript) |
| A menu photo | `images/menu/<id>.webp`, square with a transparent background |
| Phone number, address, hours | search the four HTML files, and the hours line at the end of `js/site.js` |
| Colours and layout | `css/site.css` |

## How the dishes move

Each dish is a short film cut into numbered transparent frames in `images/film/<dish>/`: `d/` for desktop, `m/` for phones, and `still.webp` as the fallback photo. `js/day.js` draws the frame that matches the scroll position. A dish is only downloaded when you get near it: about 0.5 MB each on a phone, 2 to 3.5 MB on desktop.

The dish photos and films were made with AI (Google Gemini). Swap in real photos of the restaurant's own food where you can.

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
