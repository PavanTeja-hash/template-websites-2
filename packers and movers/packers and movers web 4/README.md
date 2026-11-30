# Settle & Co. White-Glove Relocation

Single-page website for a Delhi NCR premium packers and movers company that also unpacks and sets up the new home. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-11-30/` is the untouched original template.
- `preview.bat` serves `public/` at http://localhost:8033 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.settleandco.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html canonical, robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98100 52741 / 919810052741 | index.html, privacy.html, 404.html, `WA` in script.js, JSON-LD |
| Email | hello@settleandco.in | footer, privacy, JSON-LD |
| Address | C-56, Sector 63, Noida 201301 | footer, JSON-LD |
| Company name | Settle & Co. Relocations Pvt. Ltd. · GST registered | footer |
| Hours | All days, 8 am to 9 pm; call within 2 hours | booking form, JSON-LD |
| Promises | one move manager, set-up home in 48 hours, nothing added on moving day, claims settled in 7 working days, full-value cover, crew of 6, partners in most major cities | hero marks, "The difference" cards, moving-day timeline, promise band, FAQ. Keep only what the business really does. |
| Prices | package prices per home size (`data-p` in index.html), concierge service prices (`CS` in script.js) | Packages section, concierge |
| Photos | Pexels stock in `public/images/` | replace with real photos at the same file names (og-image is 1200x630) |

Removed from the original because they could not be backed up: "since 2012", 9,400+ homes moved, 4.9 rating from 1,800 reviews, IBA-approved badge, "22 cities", "partners we've worked with for years", and the named customer quote (now a promise statement). Add real figures and real, permitted reviews only.

## How the booking form works
The form opens WhatsApp with a pre-filled message to the `WA` number in script.js. Nothing is stored or sent to a server. The concierge "Add to my move" button copies the chosen services into the form notes, and the move planner date fills the form's moving date.

## Security headers / CSP
The CSP allows only same-origin scripts plus the one-line inline script in the `<head>` of the three HTML files, via its hash (`sha256-9YcsmfQtS8j9YBg/D1gG+JPrX1Dxwr2ABkv52jpsEes=`). Inline `style=` attributes and `onclick=` handlers are blocked, so don't add them. If you change that script, recompute the hash and update it in `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

`privacy.html` and `404.html` use the small `nav.js` (menu only) instead of `script.js`.

## After editing CSS/JS
Bump the `?v=1` query on `styles.css`, `script.js` and `nav.js` in the HTML files so returning visitors get the new files.
