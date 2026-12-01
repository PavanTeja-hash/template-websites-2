# Gearwise Car Care — Auto Detailing & Car Service Web 3

Single-page website for a multi-brand car service and detailing workshop in Gomti Nagar, Lucknow (periodic service, repairs, AC, tyres, washing, polishing, pickup and drop). Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-12-01/` is the untouched original template (git-ignored).
- `preview.bat` serves `public/` at http://localhost:8038 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.gearwisecarcare.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html canonical and intro, robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 94150 62873 / 919415062873 | top bar, contact section, footer, floating button, privacy.html, JSON-LD, `WA` in script.js |
| Address | 3/118, Vibhuti Khand, Gomti Nagar, Lucknow 226010 | contact section, privacy.html, JSON-LD |
| Hours | Mon-Sat 9 am-7 pm, Sun 10 am-4 pm | top bar, hours table, JSON-LD, the open/closed check and the Sunday slot check in script.js |
| Business name | Gearwise Car Care | everywhere. Use the registered legal name in the footer and privacy.html, and do a trademark check before launch. |
| Email | none on the site | add one to the contact section, privacy.html and JSON-LD if the business has one |
| Prices | price bar and package prices in `P` in script.js; "From" prices on the service cards in index.html | `P` rows are basic, standard, comprehensive, AC, foam wash and interior, machine polish; columns are hatchback, sedan, SUV, large SUV. Diesel adds 10% and electric takes 30% off (first three services only). The hard-coded "₹4,299 · ready in 6 hours" in index.html is the sedan/petrol/standard default and must match. Card "From" prices must match the hatchback column where they overlap (periodic ₹2,799, AC ₹1,999, polish ₹3,499). |
| Claims | free pickup and drop within 8 km, 40-point check, OEM or OEM-grade parts, approval on WhatsApp before extra work, "next wash free" if late, 1,000 km / 30 days labour warranty, six service bays, old parts returned, 1-year paint sealant, no advance for regular services, warranty stays valid with Gearwise servicing | hero, services, packages, promises, studio photos, FAQ. Only publish what the workshop can back up. |
| Reviews | none on the site | add real Google reviews only, never invented ones |
| Privacy policy | promises written for the business: enquiries deleted within 12 months, condition photos kept 6 months, no marketing unless asked, no cookies or trackers | privacy.html. Confirm the workshop will actually do this, and update it if you add analytics or a form service. |
| Photos | Pexels stock, stored in `public/images/` | replace with real workshop photos at the same file names (hero 1920x736, svc-* 600x372, how-advisor 900x836, bay-lift 1000x560, other bay-* 760x560). The "Six service bays" and "Clean, covered workshop" captions sit on stock photos, so swap those first. og-image.jpg (1200x630) has the brand name and tagline baked in; regenerate it if the name changes. |

## What changed from the template
- CSS and JS moved out of index.html into `styles.css` and `script.js` so a strict Content Security Policy works. The script is null-guarded so it also runs on privacy.html and 404.html.
- The hotlinked Pexels images are now stored locally, cropped to their display size (2x for the small cards), with matching width/height. Alt texts that didn't match the photos were corrected.
- Booking form: accepts mobile numbers typed with +91 or a leading 0, marks the invalid field, and refuses the 9-11 am and 3-5 pm slots on Sundays (the workshop is open 10 am-4 pm). A note under the form says nothing is stored and links to the privacy policy. "Book" buttons on the packages now pre-select the service and jump to the form.
- Package prices now say which car type they are for.
- Accessibility: skip link, `<main>` landmark, labelled nav, mobile menu has `aria-controls`, closes on Esc and returns focus, decorative icons hidden from screen readers, "not included" package items announced as such, today's hours row marked. Orange text and the orange buttons were about 3.3:1, now `#B93D18` (5+:1); the faded "not included" items were 2.5:1, now 4.6:1.
- Added a WhatsApp line to the contact block, a privacy policy, a 404 page, favicon PNGs and app icons, an OG share image, a sitemap, robots.txt, JSON-LD (AutoRepair), Open Graph tags and security headers. The favicon SVG had 7 KB of embedded metadata, now stripped.

## How the forms work
The price bar fills in the booking form; the booking form opens WhatsApp with a pre-filled message to `WA` in script.js. Nothing is stored or sent to a server. If you later want bookings by email or in a CRM, swap the submit handler for a form service (Formspree, Web3Forms and so on) and add its domain to `connect-src` / `form-action` in both header files.

## Security headers / CSP
The CSP allows only same-origin scripts plus the one-line inline script in the `<head>` of index.html, privacy.html and 404.html, via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). Images must be local (`img-src 'self'`). Inline `style=` attributes and `onclick=`/`onsubmit=` handlers are blocked, so don't add them. (The JSON-LD block is data, not a script, so it isn't affected.)
If you change that inline script, recompute the hash and update it in both `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

## After editing CSS/JS
Bump the `?v=1` query on `styles.css` and `script.js` in all three HTML files so returning visitors get the new files.
