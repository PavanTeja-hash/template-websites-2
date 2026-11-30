# Mile & Crate Packers and Movers

Single-page website for a Bengaluru local and intercity packers and movers company. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-11-30/` is the untouched original template.
- `preview.bat` serves `public/` at http://localhost:8032 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.mileandcrate.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html canonical, robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98450 72316 / 919845072316 | index.html, privacy.html, 404.html, `WA` in script.js, JSON-LD |
| Email | move@mileandcrate.in | footer, privacy, JSON-LD |
| Address | 21 Old Airport Road, Domlur, Bengaluru 560071; Hoskote warehouse | footer, "Own crew, real office" card, storage service, JSON-LD |
| Company name | Mile & Crate Logistics Pvt. Ltd. · GST registered | footer |
| Hours | All days, 8 am to 9 pm; call-back within 30 minutes | footer, booking box, JSON-LD |
| Promises | claims settled in 10 days, 48 h claim inspection, six-layer packing, live GPS tracking, own crew / no subcontracting, no advance for survey | trust strip, cards, promise band, FAQ. Keep only what the business really does. |
| Prices & routes | rates, route table and transit times | `script.js` (estimator and routes data), services, FAQ |
| Photos | Pexels stock in `public/images/` | replace with real photos at the same file names (og-image 1200x630) |

Removed from the original because they could not be backed up: IBA-approved badges, "since 2014", 18,400+ moves, 0.3% claim rate, 4.8 rating from 3,100 reviews, "we read 2,000 complaints", and the named customer reviews (now "Our promise" cards). Add real figures and real, permitted reviews only.

## How the booking form works
The form opens WhatsApp with a pre-filled message to the `WA` number in script.js. Nothing is stored or sent to a server.

## Security headers / CSP
The CSP allows only same-origin scripts plus the one-line inline script in the `<head>` of the three HTML files, via its hash (`sha256-9YcsmfQtS8j9YBg/D1gG+JPrX1Dxwr2ABkv52jpsEes=`). Inline `style=` attributes and `onclick=` handlers are blocked, so don't add them. If you change that script, recompute the hash and update it in `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

`privacy.html` and `404.html` use the small `nav.js` (menu only) instead of `script.js`.

## After editing CSS/JS
Bump the `?v=1` query on `styles.css`, `script.js` and `nav.js` in the HTML files so returning visitors get the new files.
