# Kosha Home Care: Pest Control & Home Cleaning Web 4

This is a one-page website for a home pest control and deep cleaning company in Chennai. It covers pest control, deep cleaning, sofa, mattress and carpet care, and yearly home care plans. It's plain HTML, CSS and JS, with no build step.

- `public/` is the deploy folder. Set it as the output/publish directory.
- `backup/original-2026-11-30/` holds the untouched original template.
- `preview.bat` serves `public/` at http://localhost:8031 (needs Python).

## Deploy
- **Vercel:** import the repo, set the framework to "Other" and the output directory to `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** set the publish directory to `public`. Headers come from `public/_headers`.
- All three serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below. Then search the repo for each old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.koshahome.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html (canonical, og:url, intro), 404.html (og tags), robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98400 63218 / +919840063218 / 919840063218 | nav, booking block, footer and floating WhatsApp button (all three pages), privacy.html, JSON-LD, `WA` in script.js |
| Email | care@koshahome.in | booking block, footer, privacy.html, JSON-LD |
| Address | 14 Lattice Bridge Road, Adyar, Chennai 600020 | footer, privacy.html, JSON-LD. LB Road is a real road, so use the real office address. |
| Company name | Kosha Home Care Pvt. Ltd. | footer, privacy.html, JSON-LD. Use the registered legal name. |
| Hours | 7 am to 9 pm, every day | booking block, footer, JSON-LD (`openingHoursSpecification`). Check which days. |
| Pest control licence | none shown | The template had a made-up licence number (TN/PCO/2015/0418), so it was removed. Add the real licence number to the footer before launch. |
| Prices | per-BHK prices for all 12 services, and the plans at Rs 999 / 1,799 / 2,999 a month with 15% off yearly | `S` and `PLANS` in script.js, `data-m` on each plan in index.html, the hero example card, the `priceRange` in JSON-LD |
| Claims | child and pet safe, CIB&RC registered chemicals, police-verified staff, herbal options, photo report after every visit, 3-year termite warranty, 30-day free re-service, unlimited re-service on plans, same-day slots for bookings before 11 am, prices include materials and GST, no advance payment, free cancellation up to 2 hours before | hero, services, safety, plans, how it works, the promise cards, FAQ, booking form. Only publish what the business can back up. |
| Service area | Chennai and suburbs (OMR to Kelambakkam, ECR to Muttukadu, Tambaram, Porur, Ambattur) | booking block area chips, FAQ, JSON-LD |
| Reviews | none | The fake reviews were removed (see below). Once you have real Google reviews, you can add a reviews section back, quoting them with permission. |
| Photos | Pexels stock in `public/images/` | Replace with real photos at the same file names (hero-clean 1200x900, hero-family 640x560, safety-crew 900x1100, band-home 1800x1100, svc-* 800x600, og-image 1200x630). og-image.jpg has the brand name and tagline baked in. |

## What changed from the template
- **CSS and JS:** moved out of index.html into `styles.css` and `script.js`, so a strict Content Security Policy works.
- **Photos:** all 16 images were hotlinked from Pexels. They're now local, cropped, resized and compressed (about 1.1 MB in total). All of them matched their captions. Some alt text was made more accurate. The band photo is decorative, so it has empty alt text.
- **Claims removed** because they couldn't be backed up:
  - "38,000+ Chennai homes" and "4.8/5 from 6,200 reviews" in the hero. These are now "Fixed prices" and "30 days free re-service".
  - "96% bookings on time", "240 trained pros" and "11 years in Chennai" in the band. These are now 12 services, a 30-day re-service and Rs 0 advance.
  - six named customer reviews with five stars, and "4.8 average from 6,200 verified reviews". This section is now "Our promise": six cards describing what every visit includes, taken from the site's own FAQ and process.
  - "Government-approved" (now "Registered chemicals") and "trained 120 hours" (now "trained in-house")
  - "since 2015" and the made-up pest control licence number in the footer
- **Hero booking card:** it looked like a live booking, so it's now marked "EXAMPLE".
- **Bugs fixed:**
  - The highlighted word in the two dark sections ("bothering", "one") was dark text on a dark background. It's now white.
  - Each hero stat showed its label and caption on one line, which pushed the stats onto separate rows. They now stack properly.
  - When monthly billing was selected, a plan chosen in the booking form still showed the yearly price. The estimate now follows the toggle.
  - The date picker's earliest date used UTC, so it could allow yesterday between midnight and 5:30 am IST. It now uses local time, and past dates are rejected.
  - The mobile menu sat 84px from the top and overlapped the nav, which is taller. It now sits right under the nav. Esc, an outside click or widening the window closes it.
  - Changing home size in the booking form didn't update the service cards. Now it does, the same as the buttons above the cards.
  - If the browser blocks the WhatsApp pop-up, the page now goes to WhatsApp in the same tab.
  - The BHK picker wrapped "4 BHK+" onto its own line on phones.
  - Removed dead code that toggled CSS classes with no styles.
- **Accessibility:**
  - A skip link and a `main` landmark were added, and the footer headings were fixed.
  - The filter, home size, billing and problem buttons report whether they're selected.
  - The form shows a written error message for each required field, not just a red border, and the price estimate is announced when it changes.
  - Visible focus rings were added, and decorative icons are hidden from screen readers.
  - With reduced motion turned on, the promise cards scroll by hand instead of being cut off.
  - The WhatsApp button now uses a darker green (`#15803D`) so the icon has enough contrast.
  - Form fields use 16px text on phones, so iOS doesn't zoom in.
- **Added:** a privacy policy, a 404 page, favicons and app icons, an OG share image, a sitemap, robots.txt, JSON-LD and security headers. The favicon had an 8 KB C2PA metadata blob embedded; it was removed.

## How the booking form works
The form checks the name, the date and a 10-digit Indian mobile number. It then opens WhatsApp with a pre-filled message to `WA`, including the service, home size, slot and price estimate. Nothing is stored or sent to a server. If you later want bookings by email or in a CRM, swap the submit handler for a form service (Formspree, Web3Forms and so on). Then add that service's domain to `connect-src` / `form-action` in both header files.

## Security headers / CSP
The CSP allows only same-origin scripts, plus the one-line inline script in the `<head>` of index.html, privacy.html and 404.html. That script is allowed by its hash: `sha256-9YcsmfQtS8j9YBg/D1gG+JPrX1Dxwr2ABkv52jpsEes=`. (The JSON-LD block isn't executed, so it needs no hash.)

- Images must be local (`img-src 'self'`).
- Inline `style=` attributes and `onclick=` handlers are blocked, so don't add them. Setting `element.style` from script.js is fine.

If you change that inline script, recompute its hash and update it in both `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

## After editing CSS/JS
Bump the `?v=1` query on `styles.css` and `script.js` in all three HTML files, so returning visitors get the new files.
