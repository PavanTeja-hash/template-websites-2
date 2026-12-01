# Haulmark Fleet Leasing — Vehicle Leasing & Fleet Web 3

Single-page website for a commercial truck leasing company in Nagpur (dry lease, wet lease with drivers, dedicated contract logistics). Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-12-01/` is the untouched original template (git-ignored).
- `preview.bat` serves `public/` at http://localhost:8037 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.haulmarkleasing.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html canonical and intro, robots.txt, sitemap.xml |
| Phone | +91 712 206 4390 / +917122064390 | contact section, footer, form message in script.js, privacy.html, JSON-LD |
| WhatsApp | +91 98220 71546 / 919822071546 | contact section, footer, floating button, privacy.html, `WA` in script.js |
| Address | Plot 22, Wardha Road, near MIHAN, Nagpur 441108 | contact section, privacy.html, JSON-LD |
| Hours | Office Mon-Sat 9:30 am-7 pm, breakdown desk 24 hours | top bar, contact section, JSON-LD |
| Company name | Haulmark Fleet Leasing | everywhere. Use the registered legal name in the footer and privacy.html. "Haulmark" is also an existing trailer brand in other markets, so do a trademark check before launch. |
| Email | none on the site | add one to the contact section, privacy.html and JSON-LD if the company has one |
| Claims | 24-hour breakdown desk, BS-VI engines, every truck under five years old, GPS on every truck, national permit, replacement truck after 48 hours, single-truck leases, fleet pricing from 5 trucks, dedicated contracts from 3, refundable deposit, branding on the body | hero, lease types, fleet, what's included, compare table, FAQ. Only publish what the company can back up, and keep the FAQ in line with the real lease agreement. |
| Workshop routes | Nagpur to Mumbai, Hyderabad, Raipur, Jabalpur and Indore, with highway numbers | "Workshop support on these routes" list. Check every highway label against the real route. The Samruddhi Expressway is a Maharashtra state expressway, not NH 753 / NH 53, so that label is probably wrong. |
| Prices | fleet cards Rs 48,000-1,68,000 per truck per month; estimate uses the same base rents, term factors (12 mo x1.08 to 60 mo x0.90), fleet discounts (5+ 3%, 10+ 5%, 20+ 8%) and Rs 28,000 for a driver | the `<option value>`s of `#qv` and `#qd` in index.html, `est()` in script.js. The starting figures (Rs 95,000 / Rs 4,75,000 for 5 ICVs) are also hard-coded in index.html so they show before JS runs. |
| Privacy policy | promises written for the business: quote enquiries deleted within 12 months, no marketing unless asked, no cookies or trackers | privacy.html. Confirm the company will actually do this, and update the page if you add analytics or a form service. |
| Photos | Pexels stock, stored in `public/images/` | replace with real fleet photos at the same file names (hero 1920x640, lease-* 760x460, fleet-* 760x420, workshop 1120x600, gal-handover 1000x520, other gal-* 760x520). The "tipper" photo is an off-road articulated dump truck and the "reefer" photo shows plain box trailers, so these two are the first to replace. og-image.jpg (1200x630) has the brand name and tagline baked in. |

## What changed from the template
- CSS and JS moved out of index.html into `styles.css` and `script.js` so a strict Content Security Policy works. The script is null-guarded so it also runs on privacy.html and 404.html.
- The hotlinked Pexels images are now stored locally, cropped to their display size, with matching width/height. A few alt texts and the pickup's "Open" body label were corrected to match the photos.
- The estimate's hard-coded starting figures (Rs 98,000 / Rs 4,90,000) didn't match what the script calculates for 5 trucks. They now match (Rs 95,000 / Rs 4,75,000).
- The quote form validates company, name, a 10-digit Indian mobile and truck count, then opens WhatsApp with a pre-filled message. A note under the form says nothing is stored and links to the privacy policy.
- Accessibility: skip link, `<main>` landmark, labelled nav, the "Lease type" toggle is a labelled group, "Quick estimate" is now an h2 (it came before any h2), the mobile menu has `aria-controls`, closes on Esc and returns focus, decorative icons are hidden from screen readers, table headers have scope, focus outlines are green on light backgrounds (the yellow one was too faint), and the yellow step numbers were darkened to `#9A6700` (they were about 1.7:1 on the beige background).
- Added a privacy policy, a 404 page, favicon PNGs and app icons, an OG share image, a sitemap, robots.txt, JSON-LD, Open Graph tags and security headers. The favicon SVG had 8 KB of embedded metadata, now stripped.

## How the forms work
Both the quick estimate and the quote form open WhatsApp with a pre-filled message to `WA` in script.js. Nothing is stored or sent to a server. If you later want leads by email or in a CRM, swap the submit handler for a form service (Formspree, Web3Forms and so on) and add its domain to `connect-src` / `form-action` in both header files.

## Security headers / CSP
The CSP allows only same-origin scripts plus the one-line inline script in the `<head>` of index.html, privacy.html and 404.html, via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). Images must be local (`img-src 'self'`). Inline `style=` attributes and `onclick=`/`onsubmit=` handlers are blocked, so don't add them.
If you change that script, recompute the hash and update it in both `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

## After editing CSS/JS
Bump the `?v=1` query on `styles.css` and `script.js` in all three HTML files so returning visitors get the new files.
