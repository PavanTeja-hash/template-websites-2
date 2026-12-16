# Devprayag website

Static site, no build step. Everything served lives in `public/`.

Run locally:

    python -m http.server 8830 --directory public

then open http://localhost:8830

Photos come from the venue's own site (devprayagblr.com). To keep local copies (recommended before deploying):

    node tools/fetch-photos.mjs

Headless QA (Playwright): serve the site, then `cd qa && npm i && node run.mjs`.

Vercel: Framework "Other", Root `./`, Output `public`, no build command (also set in vercel.json).
