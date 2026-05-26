# Chaplet of Divine Mercy

Offline-first Progressive Web App for praying the Chaplet of Divine Mercy, reading devotional notes, and learning about the Divine Mercy image.

## Screenshots

Add screenshots before release:

- `docs/screenshots/home.png` - Home screen
- `docs/screenshots/pray.png` - Interactive chaplet
- `docs/screenshots/image.png` - Divine Mercy image guide
- `docs/screenshots/install-ios.png` - iPhone Safari Add to Home Screen flow

## Setup

```bash
npm install
npm run dev
npm run build
npm run preview
```

## GitHub Pages Deployment

This repository is configured for project Pages at:

```text
https://ShinichiZero.github.io/divinemercy/
```

The production base path is `/divinemercy/`. The GitHub Actions workflow builds with `VITE_BASE_PATH=/divinemercy/`, uploads `dist`, and deploys with GitHub Pages.

Manual production build:

```bash
npm ci
npm run build:pages
```

Deploy through GitHub Actions:

```bash
git add .
git commit -m "Prepare GitHub Pages release"
git push origin main
```

Then in GitHub:

1. Open the repository settings.
2. Go to **Pages**.
3. Set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and confirm **Deploy GitHub Pages** completed.

## Routing And Refresh

The app uses hash routing so refreshes work on GitHub Pages:

```text
https://ShinichiZero.github.io/divinemercy/#/pray
```

A `404.html` fallback is included to redirect direct nested paths back into the hash router. `.nojekyll` is included so GitHub Pages serves the Vite output as-is.

## Troubleshooting Blank Page On GitHub Pages

- Confirm the deployed URL includes the repository path: `/divinemercy/`.
- Confirm the Actions workflow built with `VITE_BASE_PATH=/divinemercy/`.
- In browser devtools, check that JS/CSS requests start with `/divinemercy/assets/`.
- Hard refresh, then unregister the old service worker from DevTools > Application > Service Workers.
- Clear site data if an older service worker cached a stale asset.
- Verify GitHub Pages source is set to **GitHub Actions**, not a branch folder.

## Privacy

The app is static and offline capable. It uses localStorage for prayer progress and notification preference only. It has no analytics and no external network calls.

## Content Notes

Private revelation is presented as a devotional aid and not as an addition to Scripture, Tradition, or the sacramental life of the Church. Where devotional wording is paraphrased, it is labeled as such.
