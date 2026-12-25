# Deploying the Website (Free, Open Source)

This is a static website (plain HTML/CSS/JS), so it can be hosted for **free** in many ways.

---

## Option 1: GitHub Pages (recommended, free forever)

### One-time setup with GitHub CLI

```bash
cd swad-restaurant
git init
git add .
git commit -m "Initial website"
gh repo create swad-restaurant --public --source=. --push
```

Then enable Pages:

```bash
gh api -X POST repos/<your-username>/swad-restaurant/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

Your site will be live at:

```
https://<your-username>.github.io/swad-restaurant/
```

### Without GitHub CLI (web UI)

1. Create a new **public** repo named `swad-restaurant` on github.com.
2. Upload the files (or `git push`).
3. Go to **Settings → Pages**.
4. Under **Source**, select branch **main** and folder **/(root)**, then **Save**.
5. Wait ~1 minute; the URL appears on that page.

### Custom domain later

Buy a `.in` or `.com` domain (₹400–₹900/yr), then in **Settings → Pages → Custom domain** add it and create a CNAME record at your registrar.

---

## Option 2: Netlify (drag & drop, no CLI)

1. Go to https://app.netlify.com/drop
2. Drag the `swad-restaurant` folder onto the page.
3. It goes live instantly with a URL like `https://random-name.netlify.app`.
4. Free SSL included. You can later connect your own domain.

---

## Option 3: Cloudflare Pages

1. Push the repo to GitHub (as above).
2. Go to https://dash.cloudflare.com → **Workers & Pages → Create → Pages**.
3. Connect the GitHub repo.
4. Build command: (leave empty) · Output directory: `/`
5. Deploy — free SSL + fast CDN.

---

## Option 4: Vercel

1. Push the repo to GitHub.
2. Go to https://vercel.com/new → import the repo.
3. Framework preset: **Other**. Deploy.

---

## After deploying — share it!

- Add the link to your **Google Business Profile** (huge for local search).
- Put the link on your **WhatsApp Business** catalog and Instagram bio.
- Print it on **QR codes** for tables and flyers.

## Updating the site later

```bash
cd swad-restaurant
# make your edits...
git add .
git commit -m "Update menu prices"
git push
```

GitHub Pages will automatically rebuild in ~30 seconds.
