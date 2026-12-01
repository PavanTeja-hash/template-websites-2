# ClearWave Vision & Hearing Centre — Eyewear / Hearing Web 3

Single-page website for a combined optometry and hearing clinic (eye exams, spectacles, contact lenses, hearing tests, hearing aids) in Sector 35, Chandigarh. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-12-01/` is the untouched original template (git-ignored, local only).
- `preview.bat` serves `public/` at http://localhost:8036 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.clearwavevision.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html canonical, robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98720 43816 / 919872043816 | top bar, visit section, footer, floating button, privacy.html, JSON-LD, `WA` in script.js |
| Email | hello@clearwavevision.in | footer, privacy.html, JSON-LD |
| Address | SCO 412, Sector 35-C, Chandigarh 160022 | visit section (and its Google Maps link), footer Directions link, privacy.html, JSON-LD |
| Hours | Mon-Sat 10 am-8 pm, Sun 10 am-2 pm | top bar, hours table, JSON-LD, open/closed badge and Sunday slot rule in script.js |
| Fees | eye exam Rs 400, hearing test Rs 600, combined Rs 850, home visit Rs 1,200 | fees section |
| Lens prices | Rs 1,200 / 2,400 / 3,500 / 6,500 | eyewear table |
| Claims | qualified optometrists and audiologists, own lens lab, next-day single-vision glasses, sound-treated booth, hearing aid home trial, home visits within the tricity, exam fee adjusted within 30 days, step-free ground-floor access, parking in front | hero, process, eyewear, hearing, fees, FAQ, visit. Only publish what the centre can back up. |
| Photos | Pexels stock, stored in `public/images/` | replace with real clinic photos at the same file names and sizes (og-image 1200x630) |

There are no reviews, ratings or "since" years on this site, so nothing to verify there.

## How the booking form works
The form checks name, a 10-digit Indian mobile number (a +91 or 0 prefix is stripped), a date from today up to 3 months ahead, and rejects afternoon/evening slots on Sundays (the centre closes at 2 pm). It then opens WhatsApp with a pre-filled message to `WA`. Nothing is stored or sent to a server. The Fees "Book" buttons preselect the service.

## Security headers / CSP
The CSP allows only same-origin scripts plus the one-line inline script in the `<head>` of index.html, privacy.html and 404.html, via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). That script adds the `js` class and removes it after 4 s if script.js never loads, so content is never left hidden. Images must be local (`img-src 'self'`). Inline `style=` attributes and `onclick=` handlers are blocked, so don't add them.
If you change that script, recompute the hash and update it in both `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

## After editing CSS/JS
Bump the `?v=1` query on `styles.css` and `script.js` in all three HTML files so returning visitors get the new files.
