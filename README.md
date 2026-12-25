# Swad Restaurant — Website

A fast, mobile-friendly website for a pure-veg family restaurant in a tier-3 Indian city.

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

## Customize before going live

1. **Phone / WhatsApp** — search for `919999999999` in all HTML files and replace with your real number.
2. **Address** — update "Main Market Road, Near Bus Stand, Your Town, Uttar Pradesh" in the footer of all pages.
3. **Images** — replace the placeholder `images/*.svg` files with real photos. Keep the same filenames (update the `.svg` extension in HTML if you switch to `.jpg`/`.png`).
4. **Menu items & prices** — edit `menu.html`.

## Deploy

See [DEPLOY.md](DEPLOY.md).

## License

MIT — free to use, modify and share.
