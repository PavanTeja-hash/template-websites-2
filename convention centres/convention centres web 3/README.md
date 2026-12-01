# Avanti Convention & Exhibition Centre — Convention Centres Web 3

Single-page website for a convention and exhibition centre on Avinashi Road, Coimbatore. It has exhibition halls, an auditorium, a ballroom and meeting rooms. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-12-01/` is the untouched original template (git-ignored).
- `preview.bat` serves `public/` at http://localhost:8040 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.avanticentre.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html canonical and intro, robots.txt, sitemap.xml |
| Event sales landline | +91 422 257 1800 / +914222571800 | top bar, contact section, footer, privacy.html, JSON-LD |
| WhatsApp | +91 98420 71800 / 919842071800 | contact section, footer, floating button, privacy.html, `WA` in script.js |
| Email | events@avanticentre.in | contact section, footer, privacy.html, JSON-LD |
| Address | 1040 Avinashi Road, Peelamedu, Coimbatore 641004 | contact section, privacy.html, JSON-LD |
| Sales office hours | Mon to Sat, 9:30 am – 6:30 pm | contact section, JSON-LD `openingHoursSpecification` |
| Business name | Avanti Convention & Exhibition Centre | everywhere, including the OG image. Use the registered legal name in the footer and privacy.html, and do a trademark check before launch. |
| Capacities | the capacity table, and `H` in script.js | Table columns and `H[].c` are theatre, classroom, banquet and reception. `st` is the stall count, used for "Trade show". These must match each other, the hero facts (2 halls, 1,200 seats, 1,000 banquet, 8 rooms holding 18 to 130) and the space cards (sq ft, stalls). `maximumAttendeeCapacity` (6,000) in the JSON-LD must match too. Get the real figures from the venue's fire NOC and floor plans. |
| Technical claims | 7 m clear height, drive-in doors, 10 t floor load, 14 m stage, interpretation booths, divisible Hall B, ballroom divides in three, full generator backup including AC, venue-wide Wi-Fi, loading docks with forklift support | space cards, services, FAQ. Only publish what the venue can back up. |
| Location claims | 9 km / 20 min to the airport, 11 km / 30 min to Coimbatore Junction, "over 1,500 rooms within 5 km, with partner rates for delegates" | top bar, Getting here list and the route diagram (inline SVG in index.html). Check the distances and drop "partner rates" unless the agreements exist. The diagram is schematic; consider adding a Google Maps link once the address is final. |
| Other claims | "free site visit", "a team that has run events of every size", "replies within one working day", step-free access, accessible toilets | hero, enquiry section, Getting here |
| Organiser toolkit | floor plans, technical specs, rate card, exhibitor manual | these links only add a request to the form's notes. Make sure the documents exist, or link real PDFs (put them in `public/` so the CSP allows them). |
| Reviews | none on the site | add real Google reviews only, never invented ones |
| Privacy policy | written for the business: enquiries deleted within 12 months, no marketing unless asked, no cookies or trackers | privacy.html. Confirm the business will actually do this, and update it if you add analytics or a form service. |
| Photos | Pexels stock, stored in `public/images/` | none of them show this venue. Replace them with real photos at the same file names and sizes: hero-concourse 913x774, hero-speaker 600x420, hall-a/hall-b 1160x560, auditorium/ballroom/meeting 760x460, ev-* 760x600, th-* 184x144 (hall finder thumbnails). The two concourse/expo stock photos come from real venues abroad, so signage was cropped out or blurred (hero flags, the expo neon sign). Real venue photos fix this for good. og-image.jpg (1200x630) has the brand name baked in, so regenerate it if the name changes. |

## What changed from the template
- CSS and JS moved out of index.html into `styles.css` and `script.js` so a strict Content Security Policy works. The script is null-guarded so it also runs on privacy.html and 404.html.
- The hotlinked Pexels images, including the hall finder's runtime thumbnails, are now stored locally. They are cropped to about 2x their display size, with matching width/height. Three photos were dropped:
  - The "Getting here" photo was an aerial shot of a real, recognisable convention centre in another country. It's replaced with a drawn route diagram (airport, venue, railway junction; marked not to scale).
  - The "Conferences" photo had Canva and Pexels branding on stage.
  - The "Cultural events" card showed an empty atrium.
  "What we host" is now four cards (Conferences & summits, Trade shows, Galas & weddings, Corporate & recruitment), and the dropped event types are folded into their descriptions. Several alt texts were corrected to describe what the photos actually show.
- The meeting room figures didn't match: the hero and card said "12 to 120 people" but the table runs from 18 to 130. The hero now says "From 18 up to 130 people" and the card "Up to 130 people".
- The hero photo was re-cropped to remove hotel and shop signs visible through the glass. The OG image is now built on the auditorium photo for the same reason.
- Enquiry form:
  - Accepts mobile numbers typed with +91 or a leading 0.
  - Refuses past start dates and checks that attendance is a number.
  - Marks the invalid field (`aria-invalid`) and labels required and optional fields.
  - Opens WhatsApp in a new tab.
  - A note under the form says nothing is stored and links to the privacy policy.
  - Toolkit links no longer add the same document twice.
- Accessibility:
  - Added a skip link and a `<main>` landmark, and labelled the nav.
  - The mobile menu has `aria-controls`, moves focus into the menu, and closes on Esc with focus returned to the button.
  - Decorative icons are hidden from screen readers, and the "–" cells in the capacity table read "Not available".
  - Contrast: teal text and the teal button were 3.7:1 and 4.1:1. They now use `--c10d:#146E69` (4.5:1 or better on every background). `--c10` stays for decoration and icons. The table dashes went from 2.3:1 to 4.9:1.
  - Focus outlines are visible on every link.
- Added a WhatsApp line to the contact block. Also added:
  - a privacy policy and a 404 page
  - favicon PNGs, app icons and an OG share image
  - a sitemap, robots.txt and a web manifest
  - JSON-LD (EventVenue with sales-office hours), Open Graph tags and security headers
- Stripped about 8 KB of embedded metadata from the favicon SVG.

## How the forms work
The hall finder suggests spaces from `H` in script.js, and "Check dates for this event" copies the event type and attendance into the enquiry form. The enquiry form opens WhatsApp with a pre-filled message to `WA` in script.js. Nothing is stored or sent to a server. If you later want enquiries by email or in a CRM, swap the submit handler for a form service (Formspree, Web3Forms and so on) and add its domain to `connect-src` / `form-action` in both header files.

## Security headers / CSP
The CSP allows same-origin scripts, plus the one-line inline script in the `<head>` of index.html, privacy.html and 404.html via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). Images must be local (`img-src 'self'`). Inline `style=` attributes and `onclick=`/`onsubmit=` handlers are blocked, so don't add them. (The JSON-LD block is data, not a script, so it isn't affected.)
If you change that inline script, recompute the hash and update it in both `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

## After editing CSS/JS
Bump the `?v=` number (currently `?v=2`) on `styles.css` and `script.js` in all three HTML files so returning visitors get the new files.
