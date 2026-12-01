# Dusk & Brass Lighting & Decor

Single-page website for a lighting and home decor showroom in C-Scheme, Jaipur. It has a cursor-spotlight hero, light categories, room-by-room tabs, a colour temperature slider, a lumen calculator, a trade programme, and showroom visit booking over WhatsApp. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-12-01/` is the untouched original template (git-ignored).
- `preview.bat` serves `public/` at http://localhost:8035 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.duskandbrass.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html canonical, robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98290 54310 / 919829054310 | index.html (visit section, footer, WhatsApp button, noscript note, phone placeholder), privacy.html, `WA` in script.js, JSON-LD |
| Email | hello@duskandbrass.in | footer, privacy, JSON-LD |
| Address | B-17, Prithviraj Road, C-Scheme, Jaipur 302001 | visit section, footer, privacy/404 footer, JSON-LD |
| Legal name | Dusk & Brass Lighting Pvt. Ltd. | footer, privacy, 404. Add a GSTIN to the footer if you want one shown. |
| Hours | Mon, Wed–Fri 10:30 am–8:30 pm; Sat 10:30 am–9 pm; Sun 11 am–9 pm; closed Tuesday | hours table in index.html, JSON-LD, and in script.js: the open/closed check (`630`/`660` open, `1230`/`1260` close = minutes after midnight IST, `d!==2` = Tuesday) and the Tuesday check in the booking form |
| Category prices | Chandeliers from ₹24,000, pendants ₹6,500, wall ₹3,800, floor ₹9,200, table ₹4,200 | "Shop by light" cards in index.html |
| Room products and prices | 12 items across living, dining, bedroom, study | `R` in script.js |
| Hero product tag | Amber cluster pendant, antique brass, 2700K | `.tagc` in index.html |
| Facts and details | 3 floors, what is on each floor, 6 kinds of light, free lighting consultation / home lighting plan, delivery and installation across Jaipur, shipping across Rajasthan | top bar, hero stats, showroom section, visit section. Keep only what is true. |
| Trade programme | lighting plans, sample loans for a week, private client hours, site delivery and installation | trade section. Keep only what you actually offer. |
| Promises | every fitting on display and lit, honest advice, delivered and switched on with you | "Our promise" cards. Keep only what is true. |
| Photos | Pexels stock in `public/images/` | replace with real showroom photos at the same file names (og-image is 1200x630) |

Removed from the original because they could not be backed up: the three named five-star customer reviews (Ritika S., Arjun M., Neha & Karan). They are now an "Our promise" section. Add real, permitted reviews only.

## How booking works
The form opens WhatsApp with a pre-filled message to the `WA` number in script.js. Nothing is stored or sent to a server. The form checks for a name, a valid 10-digit Indian mobile, and a date that is today or later (IST) and is not a Tuesday.

## Security headers / CSP
The CSP allows only same-origin scripts and images, plus Google Fonts and the one-line inline script in the `<head>` of the three HTML files, via its hash (`sha256-LHe5ZQMWw5I95f7lyI4TakLOqOXBNldWnZyBJwVbAz0=`). That script adds the `js` class, and it removes the class again after 4 seconds if `script.js` never loaded, so content is never stuck hidden. Inline `style=` attributes, `<style>` blocks and `onclick=` attributes are blocked, so don't add them. If you change that script, recompute the hash and update it in `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

`privacy.html` and `404.html` use the small `nav.js` (menu only) instead of `script.js`, which needs elements that exist only on the home page.

## After editing CSS/JS
Bump the `?v=1` query on `styles.css`, `script.js` and `nav.js` in the HTML files so returning visitors get the new files.
