# Tide & Tamp Coffee & Bakehouse

Single-page website for a specialty coffee shop and bakehouse in Assagao, North Goa: video hero, bean-to-cup story reel, tabbed menu, live bake schedule, bean shop with WhatsApp checkout, and table reservations over WhatsApp. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-11-30/` is the untouched original template.
- `preview.bat` serves `public/` at http://localhost:8034 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.tideandtamp.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html canonical, robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98230 61482 / 919823061482 | index.html (visit, footer, WhatsApp button, noscript note), privacy.html, `WA` in script.js, JSON-LD |
| Email | hello@tideandtamp.in | footer, privacy, JSON-LD |
| Address | House 214, Badem Church Road, Assagao, Goa 403507 | visit section, footer, privacy/404 footer, JSON-LD, map link |
| Legal name | Tide & Tamp Coffee LLP | footer, privacy |
| FSSAI licence | `00000000000000` | footer of index.html. Needed because the site sells packaged beans. |
| Hours | Every day 7:30 am to 6:30 pm | sunset band, footer, JSON-LD, and in script.js: open/closed check (`450` and `1110` = minutes after midnight IST) and the hours table |
| Bake times | 7:30, 9:00, 10:30, 12:00, 3:00 | `B` in script.js, hero polaroid ("The 7:30 batch"), ticker |
| Menu and prices | coffee, bakes and brunch | `M` in script.js |
| Beans and prices | Baba Budan ₹650, Ratnagiri ₹720, Mango Tree Blend ₹590 per 250 g | `BN` in script.js |
| Reservation slots | 8:00 am to 5:30 pm | `<select id="rt">` in index.html |
| Facts and details | 4 partner estates in Chikmagalur, 18 kg roasted weekly, roast day Tuesday, 40 seats, La Marzocco machine, 18 g in / 36 g out recipe, shipping across India on Wednesdays, pet friendly, Wi-Fi | intro facts, story steps, beans intro, visit section. Keep only what is true. |
| Promises | beans never sold more than four weeks after roast, three-day lamination with French butter, no flavour syrups, tables held 15 minutes | "Our promises" strip (`VQ` in script.js), bakehouse copy, reservation card |
| Photos and videos | Pexels stock in `public/images/` and `public/video/` | replace with real ones at the same file names (og-image is 1200x630, posters are the first frame of each video) |

Removed from the original because they could not be backed up: "since 2019" (intro and the spinning badge), the 4.9 Google rating from 2,400 reviews, the six named guest reviews (now an "Our promises" strip), and a made-up FSSAI number. Add real figures and real, permitted reviews only.

## How ordering and reservations work
Both open WhatsApp with a pre-filled message to the `WA` number in script.js. Nothing is stored or sent to a server. The reservation form checks for a name, a valid 10-digit Indian mobile and a date (today or later, in IST).

## Security headers / CSP
The CSP allows only same-origin scripts, images and video, plus the one-line inline script in the `<head>` of the three HTML files, via its hash (`sha256-sPNw1xsmR3l21PKHCeexLioVgly+ClD799qmskqpZHI=`). Inline `style=` attributes and `onclick=` handlers are blocked, so don't add them. If you change that script, recompute the hash and update it in `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

`privacy.html` and `404.html` use the small `nav.js` (menu only) instead of `script.js`.

## Media
Videos are self-hosted, re-encoded to H.264 with no audio, 12-second loops, about 7 MB in total. Only the hero espresso clip loads up front. The others load when scrolled near. If you replace a video, keep it short, silent and under about 2 MB.

## After editing CSS/JS
Bump the `?v=1` query on `styles.css`, `script.js` and `nav.js` in the HTML files so returning visitors get the new files.
