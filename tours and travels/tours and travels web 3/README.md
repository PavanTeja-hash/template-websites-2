# Ridgeline Himalayan Treks — Tours and Travels Web 3

Single-page website for a small-group trekking company with a basecamp office in Manali. It has a trek filter, an interactive Hampta Pass altitude profile, a packing checklist and WhatsApp booking. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-12-01/` is the untouched original template (git-ignored).
- `preview.bat` serves `public/` at http://localhost:8045 (needs Python). Paths start with `/`, so open the site through the server, not by double-clicking the HTML file.

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.ridgelinetreks.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html (canonical and intro), robots.txt, sitemap.xml |
| Phone | +91 94180 67245 / +919418067245 | booking section, footer of all three pages, privacy.html, JSON-LD |
| WhatsApp | 919418067245 | footer of all three pages, floating button, privacy.html, `WA` at the top of script.js |
| Email | none | The site has no email address. If you add one, put it in the booking section, footer, privacy.html and JSON-LD. |
| Address | Basecamp office, Old Manali Road, Manali, Himachal Pradesh 175131 | booking section, privacy.html, JSON-LD |
| Office hours | daily, 9:00 am – 7:00 pm | booking section and JSON-LD `openingHoursSpecification`. Change both together. |
| Business name and logo | Ridgeline Himalayan Treks, the orange peak mark | everywhere, including the favicon, app icons and OG image. Do a name and trademark check before launch. |
| Next departures | Kedarkantha 14 Dec 2026, Hampta Pass 6 Jun 2027, Bhrigu Lake 20 Jun 2027, with seat counts | hero card in index.html. The `datetime` attribute holds the full date. **These go stale.** Update them whenever a batch fills or passes, or remove the card. |
| Treks, prices, altitudes, distances, seasons | the six trek cards | index.html. Confirm every number. Kedarkantha and Valley of Flowers are in Uttarakhand, Triund is above McLeod Ganj and Pin Parvati starts in the Parvati valley, so the cards name their base. If you don't run treks outside Manali, remove those cards and their `<option>` in the booking form. Pin Parvati (Aug–Sep) is tagged as a snow trek because of its glaciers and snow on the pass; untag it if you'd rather not. |
| Trek profile | Hampta Pass camps, altitudes and day plan | the list in index.html and `P` in script.js. Change both together. The chart covers camps from D1 to D4; Day 5 is the drive back. |
| Safety claims | certified trek leaders trained in wilderness first aid, oxygen checks morning and evening, oxygen cylinders at every camp, max 15 per group and one leader per eight, women trek leaders, same-gender tents | safety section, hero, FAQ, OG description. Keep only what is true on every departure. |
| Policies | what's included, weather-cancellation voucher valid for a year, four-week fitness plan, gear rental at the Manali basecamp, "5 km in 35 minutes" guidance | FAQ, packing list, footer. Put your real cancellation and refund terms in writing; consider a separate terms page. |
| Add-ons | rafting from ₹1,200, Manali stays, village walks | add-ons section. Rafting on the Beas needs a licensed operator; name the partner or remove the price. |
| Reviews | none on the site | Add real reviews only, never invented ones. |
| Privacy policy | nothing stored on the site; enquiries deleted within 12 months; medical details deleted within 3 months of the trek; DPDP Act rights with a 7-day reply | privacy.html. Confirm you will actually do this, and update it if you add analytics or a form service. |
| Photos | Pexels stock, stored in `public/images/` | None of them show your own groups or camps. Replace them with your own photos at the same file names and sizes: hero 1920x1280, trek cards 800x460, camp-tents 600x984, camp-sunrise and camp-bonfire 600x480, add-ons 800x680, book 1600x1000. og-image.jpg (1200x630) has the name baked in, so regenerate it if the name changes. |

## What changed from the template
- CSS and JS moved out of index.html into `styles.css` and `script.js` so a strict Content Security Policy works. The script is null-guarded so it also runs on privacy.html and 404.html.
- The 14 hotlinked Pexels images are now stored locally, cropped to about 2x their display size, with matching width/height. The hero is preloaded and not lazy. Four alt texts were rewritten to describe what the photo actually shows.
- Contrast: the brand orange `#EE6A24` is only 2.9:1 on the light background and 3.1:1 under white text. Small orange text, links, the "seats" tags and the orange buttons now use `--c10d: #B84A14` (4.8:1 on the background, 5.2:1 under white). The bright orange stays for headings and accents on dark sections, the chart and decoration. The chart's axis labels were lightened to pass on the dark panel.
- Copy:
  - The page said every trek runs "from Manali", but three are in Uttarakhand or Dharamshala. It now says "Manali basecamp", and those cards name their base.
  - The hero said "Highest point 4,270 m, Hampta Pass", while Bhrigu Lake and Pin Parvati go higher. It now reads "Hampta Pass crossing, 4,270 m".
  - Departure dates now have machine-readable `datetime` values.
- Booking form:
  - It accepts mobile numbers typed with +91 or a leading 0 (the 10-character limit used to block them).
  - It rejects past dates.
  - The invalid field is marked with `aria-invalid`, and required fields are labelled.
  - WhatsApp opens in a new tab, and a note says nothing is stored, with a link to the privacy policy.
- Mobile menu: it now includes FAQ, closes with Esc and returns focus, and has `aria-controls`. The burger has `type="button"`. The main bar is now `.top`, since the mobile menu is also a `<nav>`.
- Accessibility:
  - Added a skip link and a `<main>` landmark, and labelled both navs and the departures card.
  - Decorative SVGs are hidden from screen readers.
  - The altitude profile points work with Enter and Space, and the packing progress is announced.
  - Focus outlines are visible on every background.
- Added a privacy policy, a 404 page, favicon PNGs, app icons, an OG share image, a sitemap, robots.txt, a web manifest, JSON-LD (TravelAgency with hours), Open Graph tags, a canonical URL and security headers.
- Stripped about 7.5 KB of embedded metadata from the favicon SVG.

## How the forms work
The filter, chart and packing list run in the browser and save nothing. The booking form opens WhatsApp with a pre-filled message to `WA` in script.js; nothing is stored or sent to a server. If you later want bookings by email or in a CRM, swap the submit handler for a form service (Formspree, Web3Forms and so on) and add its domain to `connect-src` / `form-action` in both header files.

## Security headers / CSP
The CSP allows same-origin scripts, plus the one-line inline script in the `<head>` of index.html, privacy.html and 404.html via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). Images must be local (`img-src 'self'`). Inline `style=` attributes and `onclick=`/`onsubmit=` handlers are blocked, so don't add them. (The JSON-LD block is data, not a script, so it isn't affected.)
If you change that inline script, recompute the hash and update it in both `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

## After editing CSS/JS
Bump the `?v=` number (currently `?v=1`) on `styles.css` and `script.js` in all three HTML files so returning visitors get the new files.

## Palette and fonts
Background `#F6F5F1`, slate `#23282B`, orange `#EE6A24` (accents) / `#B84A14` (text and buttons), sky `#DCE8EF`. Headings Bebas Neue, body Karla (Google Fonts).
