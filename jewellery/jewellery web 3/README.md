# Aster & Vale — Jewellery Web 3

Single-page website for a fine jewellery studio on Park Street, Kolkata. It sells certified lab-grown diamonds set in 18K gold, and has a ring builder, a wishlist and WhatsApp appointment booking. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-12-01/` is the untouched original template (git-ignored).
- `preview.bat` serves `public/` at http://localhost:8042 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.asterandvale.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html (canonical and intro), robots.txt, sitemap.xml |
| Studio phone | +91 33 4065 1288 / +913340651288 | contact section, footer, privacy.html, JSON-LD |
| WhatsApp | +91 98306 51288 / 919830651288 | contact section, footer, floating button, privacy.html, `WA` in script.js |
| Email | none | The site has no email address. If you add one, put it in the contact section, footer, privacy.html and JSON-LD. |
| Address | 2nd floor, 22 Park Street, Kolkata 700016 | contact section, privacy.html, JSON-LD |
| Opening hours | Mon–Wed and Fri 11–8, Sat 11–9, Sun 12–8, closed Thursday | hours table, JSON-LD `openingHoursSpecification`, and the Thursday check in script.js (`getDay()===4`) plus the "(closed Thursdays)" date label. Change all of them together. |
| Business name | Aster & Vale / Aster & Vale Fine Jewellery | everywhere, including the OG image. Do a name and trademark check before launch. |
| Prices | category "From" prices, product prices, "The Rose Pair ₹84,000", budget options | All are sample prices. Replace them with real ones and say whether GST is included. The footer already says prices change with gold rates. |
| Ring builder price | `ring()` in script.js: (22,000 + 30,000 × ct^1.35) × shape factor, +₹2,500 for white gold | The ₹52,000 default in index.html is the formula's result for 1 ct round yellow, and it must stay under the "Under ₹60,000 set in gold" line in the comparison table. If you change the formula, update both. |
| Claims | IGI certificate for every stone over 0.3 ct with laser inscription; BIS hallmarked gold; lifetime exchange at full gold and invoice value; free resizing in the first year; try at home (up to five pieces, Kolkata); video consultations; made to order in 3 to 4 weeks; insured delivery across India; "₹4 to 6 lakh" for a 1 ct mined diamond | Keep only what is true. BIS hallmarking (HUID) is mandatory for gold jewellery in India. Lab-grown stones must be sold and invoiced as lab-grown, which the FAQ now says. |
| Product names and details | Petal Cluster Ring, Bloom Cluster Studs, Halo Drop Pendant, Single Star Bracelet, Lace Collar Necklace, Everyday Stack Set, The Rose Pair | Sample products. Use your real pieces, carat weights and gold colours. |
| Reviews | none on the site | Add real reviews only, never invented ones. |
| Privacy policy | nothing is stored on the site; enquiries deleted within 12 months; no marketing unless asked; DPDP Act rights with a 7-day reply | privacy.html. Confirm the studio will actually do this, and update it if you add analytics or a form service. |
| Photos | Pexels stock, stored in `public/images/` | None of them show this studio's jewellery. Replace them with your own product photos at the same file names and sizes: hero 1000x1500, hero-zoom 1500x2250 (same crop as hero, used by the magnifier), side-rings 700x700, cat-* 400x400, p-* 760x950 (the `-2` file is the hover image), studio 1100x1200. og-image.jpg (1200x630) has the name baked in, so regenerate it if the name changes. |

## What changed from the template
- CSS and JS moved out of index.html into `styles.css` and `script.js` so a strict Content Security Policy works. The script is null-guarded so it also runs on privacy.html and 404.html.
- The hotlinked Pexels images are now stored locally, cropped to about 2x their display size, with matching width/height.
- Product photos now match the product:
  - Every hover image used to show a different piece: a pearl ring, yellow-gold chains on a white-gold pendant, a different necklace, and enamel and fabric bracelets on the "Everyday Stack Set". Each card's hover is now a close-up of its own piece.
  - The two mismatched photos were dropped.
  - "Bloom Cluster Studs" is now listed as rose gold, and "Single Star Bracelet" as white gold, to match the photos.
  - "Petal Solitaire Ring" is now "Petal Cluster Ring", since the stone is a cluster.
- Hero magnifier: it used to rewrite the Pexels URL. It now loads `hero-zoom.jpg` from `data-zoom`, and the lens accounts for `object-fit: cover`, so the zoomed spot lines up with the cursor.
- Ring builder: the hard-coded ₹58,000 default didn't match the formula's ₹52,000. Visitors without JavaScript saw the wrong price, and it changed on first load.
- The two certificate claims contradicted each other ("every diamond" vs "every diamond over 0.3 ct"). Both now say over 0.3 ct.
- Notes box: the wishlist and the ring builder each overwrote what the other, or the visitor, had typed. Unsaving every piece also left a stale "Wishlist:" line behind. Each now keeps its own line.
- Booking form:
  - It rejects Thursdays, when the studio is closed, and past dates.
  - It accepts mobile numbers typed with +91 or a leading 0 (the 10-character limit used to block them).
  - Try-at-home requests ask for your area.
  - The invalid field is marked with `aria-invalid`, and required fields are labelled.
  - WhatsApp opens in a new tab, and a note says nothing is stored, with a link to the privacy policy.
- Mobile menu: Esc closes it and returns focus, it has `aria-controls`, and it adds Home.
- Accessibility:
  - Added a skip link and a `<main>` landmark, and labelled both navs.
  - Decorative SVGs are hidden from screen readers, and the buttons have `type="button"`.
  - The comparison table has row/column headers and a caption.
  - The carat slider has a label and announces its value.
  - Focus outlines are visible everywhere.
- Contrast: gold text on the light background was 2.7:1, and white on the gold button was 2.9:1. Gold text and the button now use `--c10d:#86663A` (5:1 on the page, 4.5:1 on the beige studio panel). `--c10` stays on the dark nav, comparison section and footer, where it passes. The muted grey was darkened slightly so it passes on beige too.
- Added a privacy policy, a 404 page, favicon PNGs, app icons, an OG share image, a sitemap, robots.txt, a web manifest, JSON-LD (JewelryStore with hours), Open Graph tags, a canonical URL and security headers.
- Stripped about 7 KB of embedded metadata from the favicon SVG.

## How the forms work
The ring builder and the wishlist run in the browser and send nothing. The booking form opens WhatsApp with a pre-filled message to `WA` in script.js; nothing is stored or sent to a server. If you later want bookings by email or in a CRM, swap the submit handler for a form service (Formspree, Web3Forms and so on) and add its domain to `connect-src` / `form-action` in both header files.

## Security headers / CSP
The CSP allows same-origin scripts, plus the one-line inline script in the `<head>` of index.html, privacy.html and 404.html via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). Images must be local (`img-src 'self'`). Inline `style=` attributes and `onclick=`/`onsubmit=` handlers are blocked, so don't add them. (The JSON-LD block is data, not a script, so it isn't affected.)
If you change that inline script, recompute the hash and update it in both `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

## After editing CSS/JS
Bump the `?v=` number (currently `?v=1`) on `styles.css` and `script.js` in all three HTML files so returning visitors get the new files.
