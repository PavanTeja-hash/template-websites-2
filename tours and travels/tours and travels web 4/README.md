# Salt & Sky Journeys — Tours and Travels Web 4

Single-page website for a honeymoon and luxury holiday planner in Greater Kailash II, New Delhi. It covers six destinations (Maldives, Bali, Santorini, Switzerland, Dubai, Mauritius), a trip builder with a live estimate per couple, a sample Bali itinerary, an FAQ and a WhatsApp enquiry form. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-12-01/` is the untouched original template (git-ignored).
- `preview.bat` serves `public/` at http://localhost:8044 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Before launch: prices
All prices are placeholders. They are set in one block at the top of the trip builder in `script.js` (`D`):

- `fl` is return economy flights for two from Delhi, and `night` is one night for two in a boutique 4-star stay with the listed inclusions.
- The "from" price on each destination card is `fl + night × the card's nights` at Boutique 4-star. For example, Maldives is 50,000 + 5 × 47,000 = ₹2,85,000. If you change `fl` or `night`, change the card in index.html to match.
- Stay multipliers are `SM` (4-star 1, 5-star 1.3, private villa 1.9). Extras are the `data-v` amounts on the extra buttons in index.html (candlelight dinner ₹18,000, couples spa ₹24,000, private excursion ₹35,000).
- The page opens on Maldives, 5 nights, Luxury 5-star. The static estimate in index.html (₹3,56,000 and the list of inclusions) shows that default for visitors without JavaScript. Update it if you change the Maldives numbers or the default.
- GST and TCS on overseas tour packages are mentioned in the FAQ and footer as "as applicable". Check the current rates and thresholds with your CA, and show them on every quote.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.saltandskyjourneys.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html (canonical and intro), robots.txt, sitemap.xml |
| Office phone | +91 11 4108 9270 / +911141089270 | enquiry section, footer of all three pages, privacy.html, JSON-LD |
| WhatsApp | 919810489270 | footer of all three pages, floating button, privacy.html, `WA` in script.js |
| Email | none | The site has no email address. If you add one, put it in the enquiry section, footer, privacy.html and JSON-LD. |
| Address | M-14, M Block Market, Greater Kailash II, New Delhi 110048 | enquiry section, footer text, privacy.html, JSON-LD |
| Opening hours | Mon–Sat 10:00 am–7:30 pm | enquiry section and JSON-LD `openingHoursSpecification`. Change both together. |
| Business name and logo | Salt & Sky Journeys, sun-over-waves mark | everywhere, including the favicon, app icons and OG image. Do a name and trademark check before launch. |
| Prices | see the section above | script.js and index.html |
| Seasons and inclusions | "Best" months and the four inclusions per destination | `D` in script.js and the card subtitles in index.html |
| Claims | one planner per trip, 24-hour WhatsApp and phone support, reply "within a few hours", visa form filling and appointments, room upgrades "where possible", instalment payments, change fees shown before changes | Keep only what is true. |
| Registrations | none shown | If you hold IATA, TAAI, IATO or Ministry of Tourism approval, add it to the footer. Don't add any you don't have. |
| Reviews | none on the site | Add real reviews only, never invented ones. |
| Privacy policy | nothing stored on the site; enquiries deleted within 12 months; passport copies deleted within 90 days of return; no marketing unless asked; DPDP Act rights with a 7-day reply | privacy.html. Confirm the agency will actually do this, and update it if you add analytics or a form service. |
| Photos | Pexels stock, stored in `public/images/` | None of them show your own trips. Replace them at the same file names and sizes: hero 1920x1280, dest-maldives and dest-mauritius 1640x840, other dest-* 800x840, est-* 1120x520, thumb-* 64x64, bali-shrine 1000x1200, moment-couple 960x1068, other moment-* 760x520. og-image.jpg (1200x630) has the name and headline baked in, so regenerate it if they change. |

## What changed from the template
- CSS and JS moved out of index.html into `styles.css` and `script.js` so a strict Content Security Policy works. The script is null-guarded so it also runs on privacy.html and 404.html.
- The hotlinked Pexels images are now stored locally, cropped to about 2x their display size, with matching width/height. The trip builder swaps between local `est-*.jpg` photos.
- Alt text now matches the photos. The hero is a daytime aerial (it said "at sunset"), and the Santorini photo has no blue domes.
- Destination grid: the last row left an empty slot on desktop. Mauritius now spans the full width.
- Pricing:
  - The builder used to scale flights with the number of nights. Flights are now a fixed cost per destination, and only the stay changes with nights.
  - The "from" prices on the cards were the Luxury 5-star price, so choosing Boutique 4-star showed less than the "from" price. The cards are now the 4-star price, and the FAQ says so.
  - The estimate card was empty without JavaScript. It now shows the default trip.
- Enquiry form:
  - The travel month was `<input type="month">`, which shows as a plain text box in Safari and Firefox on desktop. It is now a list: Flexible plus the next 15 months.
  - It accepts mobile numbers typed with +91 or a leading 0 (the 10-character limit used to block them).
  - The invalid field is marked with `aria-invalid`, and required fields are marked.
  - "Get exact quote" and "Plan this trip" used to overwrite whatever the visitor had typed in Notes. They now keep it and add or update their own line.
  - "Budget per couple" is now "Budget", since the form also offers family holidays. The notes placeholder asks for the number of travellers.
  - A note under the button says nothing is stored, with a link to the privacy policy.
- Mobile menu: it is now a `<nav>`, Esc closes it and returns focus, it has `aria-controls`, and it adds Home and FAQ. The main bar is now `.bar`.
- Accessibility:
  - Added a skip link and a `<main>` landmark, and labelled both navs.
  - Decorative SVGs are hidden from screen readers, and the buttons have `type="button"`.
  - The nights slider announces "5 nights" instead of a bare number, and focus outlines are visible everywhere.
- Contrast: the orange eyebrow on the sand "Why us" section was 1.9:1. It is now `#A4441C` (5.0:1). The footer bottom line is now `#8A9BA2` (6.5:1).
- WhatsApp links open in a new tab.
- Added a privacy policy, a 404 page, favicon PNGs, app icons, an OG share image, a sitemap, robots.txt, a web manifest, JSON-LD (TravelAgency with hours), Open Graph tags, a canonical URL and security headers.
- Stripped about 8 KB of embedded metadata from the favicon SVG.

## How the forms work
The trip builder runs in the browser and sends nothing. The enquiry form opens WhatsApp with a pre-filled message to `WA` in script.js. Nothing is stored or sent to a server. If you later want enquiries by email or in a CRM, swap the submit handler for a form service (Formspree, Web3Forms and so on) and add its domain to `connect-src` / `form-action` in both header files.

## Security headers / CSP
The CSP allows same-origin scripts, plus the one-line inline script in the `<head>` of index.html, privacy.html and 404.html via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). Images must be local (`img-src 'self'`). Inline `style=` attributes and `onclick=`/`onsubmit=` handlers are blocked, so don't add them. (The JSON-LD block is data, not a script, so it isn't affected.)
If you change that inline script, recompute the hash and update it in both `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

## After editing CSS/JS
Bump the `?v=` number (currently `?v=1`) on `styles.css` and `script.js` in all three HTML files so returning visitors get the new files.
