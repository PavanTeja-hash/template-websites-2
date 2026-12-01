# Mudpaws Grooming Studio — Pet Clinics Web 3

Single-page website for a dog and cat grooming studio in Vijay Nagar, Indore, with a mobile grooming van. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-12-01/` is the untouched original template (git-ignored).
- `preview.bat` serves `public/` at http://localhost:8039 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.mudpaws.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html canonical and intro, robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98930 47215 / 919893047215 | contact section, footer, floating button, privacy.html, JSON-LD, `WA` in script.js |
| Address | Shop 7, Scheme 54, near Vijay Nagar Square, Indore 452010 | contact section, privacy.html, JSON-LD |
| Hours | Mon closed, Tue-Fri 10 am-7 pm, Sat 9 am-7 pm, Sun 9 am-5 pm | hours table, JSON-LD, the open/closed check and the Monday check in script.js |
| Business name | Mudpaws Grooming Studio | everywhere. Use the registered legal name in the footer and privacy.html, and do a trademark check before launch. The name is also painted on the van illustration. |
| Email | none on the site | add one to the contact section, privacy.html and JSON-LD if the business has one |
| Prices | `DOG`, `COAT`, `TIME`, `CAT`, `CATT` and `VAN` in script.js | `DOG` rows are bath & tidy, full groom, spa day; columns are toy, small, medium, large, giant (short coat). Double coat adds 15%, long or curly 30%; long-haired cats add 20%. The menu card "From" prices (₹899, ₹1,499, ₹2,199, ₹1,299), the card durations, the hard-coded default "₹1,499 · About 2 hours" in the price check, and the "+₹400" van charge (price check button and van section) must all match. |
| Van service area | Vijay Nagar, Palasia, Bhawarkuan, Rau, Nipania, Saket, AB Road, Rajendra Nagar | van section. Confirm where the van really goes. |
| Claims | no sedation ever, one pet at a time, pet-safe and hypoallergenic products, cat-only time slots, low-noise dryer, van has its own water, dryer and power ("no water or power from you"), health notes after every groom | hero, approach cards, van section, visit steps. Only publish what the business can back up. |
| FAQ | grooming intervals, vaccination required, puppies can start "a week after their final puppy shots" | FAQ. Have the groomer (or a vet) confirm the puppy advice. |
| Reviews | none on the site | add real Google reviews only, never invented ones |
| Privacy policy | promises written for the business: enquiries deleted within 12 months, pet notes and vaccination records deleted within 12 months of the last visit, pet photos posted only with the owner's OK, no marketing unless asked, no cookies or trackers | privacy.html. Confirm the business will actually do this, and update it if you add analytics or a form service. |
| Photos | Pexels stock, stored in `public/images/` | replace with real photos at the same file names and sizes (hero-groom 760x1160, hero-pomeranian 400x520, hero-towel 400x580, menu-* 720x440, planner-spaniel 1000x920, visit-dry 560x880, visit-paws 560x780, gal-* 600x520). The gallery ("The finish we aim for") should become real customer pets, with the owners' permission. og-image.jpg (1200x630) has the brand name and tagline baked in; regenerate it if the name changes. |

## What changed from the template
- CSS and JS moved out of index.html into `styles.css` and `script.js` so a strict Content Security Policy works. The script is null-guarded so it also runs on privacy.html and 404.html.
- The hotlinked Pexels images are now stored locally, cropped to their display size (about 2x), with matching width/height. A few alt texts that didn't match the photos were corrected.
- The gallery heading said "Recently groomed" over stock photos; it now reads "The finish we aim for" until real photos are added.
- Booking form: accepts mobile numbers typed with +91 or a leading 0, marks the invalid field, still refuses Mondays, and requires an address when "Van at my door" is chosen (the label changes to say so). A note under the form says nothing is stored and links to the privacy policy. "Book this groom" in the price check also switches the form to the van when the van is selected.
- Price check: short grooms now show "About 45 minutes" instead of rounding up to "About 1 hour". Its buttons are `type="button"`.
- Accessibility: skip link, `<main>` landmark, labelled nav, mobile menu has `aria-controls`, closes on Esc and returns focus, decorative icons hidden from screen readers, footer logo labelled, today's hours row marked. Coral text and coral buttons were about 2.5-2.7:1, now `--c10d:#AF4134` (4.8:1 or better); coral on the dark van section is now `#FFA294` (4.9:1); the footer bottom line went from 4.5:1 to 5.8:1. Focus outlines use the dark green.
- Added a WhatsApp line to the contact block, a privacy policy, a 404 page, favicon PNGs and app icons, an OG share image, a sitemap, robots.txt, JSON-LD (LocalBusiness with opening hours and Indore as the service area), Open Graph tags and security headers. The favicon SVG had 7 KB of embedded metadata, now stripped.

## How the forms work
The price check fills in the booking form; the booking form opens WhatsApp with a pre-filled message to `WA` in script.js. Nothing is stored or sent to a server. If you later want bookings by email or in a CRM, swap the submit handler for a form service (Formspree, Web3Forms and so on) and add its domain to `connect-src` / `form-action` in both header files.

## Security headers / CSP
The CSP allows only same-origin scripts plus the one-line inline script in the `<head>` of index.html, privacy.html and 404.html, via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). Images must be local (`img-src 'self'`). Inline `style=` attributes and `onclick=`/`onsubmit=` handlers are blocked, so don't add them. (The JSON-LD block is data, not a script, so it isn't affected.)
If you change that inline script, recompute the hash and update it in both `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

## After editing CSS/JS
Bump the `?v=1` query on `styles.css` and `script.js` in all three HTML files so returning visitors get the new files.
