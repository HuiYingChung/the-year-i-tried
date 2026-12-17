# The Year I Tried

[View the live site](https://the-year-i-tried.vercel.app/)

Huiying Chung's 2026 in one character. Watch a one-minute illustrated film, explore six interactive chapters, and create a keepsake that stays on your device.

## Run locally

Open `index.html` in a modern browser. The film, music, illustrations, and interactive chapters all run locally.

## Rebuild

Use Node.js 22.12 or newer and npm. Run `npm install`, then `npm run build`. The build script in `src/` compresses the illustrations with Sharp and embeds them with the styles and scripts in the root `index.html`.

## Publish

Serve `index.html`, `favicon.svg`, and `favicon.ico` together at the site root. On Vercel, enable Web Analytics before deploying so the page view tracker can load.
