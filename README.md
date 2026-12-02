# Eternal Invites — Wedding Invitation Video Showcase

A TypeScript + Vite web application showcasing 21 digital wedding invitation video templates and 6 curated wedding soundtracks, with instant WhatsApp ordering, direct phone call redirects, style filtering, keyword search, and deep-linkable video previews.

## Features

- **21 Video Templates (`01`–`21`)** — Every template maps cleanly to its thumbnail (`public/assets/images/img1.png`–`img21.png`) and web-optimized H.264 MP4 video (`public/assets/videos/vid1.mp4`–`vid21.mp4`).
- **Custom Wedding Soundtracks (`public/assets/audio/`)** — Interactive HTML5 audio players with seek, mute/unmute, and track selection that automatically attaches to WhatsApp template orders.
- **WhatsApp & Direct Call Redirects** — Properly URL-encoded `https://wa.me/919990653765?text=...` and E.164 `tel:+919990653765` links in the header, hero, cards, video preview modal, contact section, and floating dock.
- **Dynamic Filters, Search & Deep Links** — Filter across all 13 template styles, search by title/style/number, and share links like `?video=template-01`.
- **GitHub & GitHub Pages Ready** — All media files are under 32 MB (below GitHub's 100 MB limit) and `.github/workflows/deploy.yml` builds and deploys `dist/` to GitHub Pages on push to `main`.

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Production Build

```bash
npm run build
npm run preview
```

## Updating Contact Details

Edit `src/config/site.ts` to update `whatsappDigits`, `phoneDisplay`, `phoneHref`, or `email`.

## Pushing to GitHub

1. Create the repository `Eternal-Invites` on GitHub under your account (`harshvardhan765/Eternal-Invites`).
2. Push `main`:
   ```bash
   git push -u origin main
   ```
3. In your GitHub repository **Settings → Pages → Source**, select **GitHub Actions** to enable automatic deployments.
