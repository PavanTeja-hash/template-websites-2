# Rajvi Jewellers — Jewellery Web 4

Single-page website for a gold jewellery showroom on Ghod Dod Road, Surat. It sells BIS hallmarked 22K gold, bridal sets, 18K diamond jewellery and coins. The page has a price calculator, an old-gold exchange estimate, the Suvarna 11 savings scheme calculator and WhatsApp visit booking. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-12-01/` is the untouched original template (git-ignored).
- `preview.bat` serves `public/` at http://localhost:8043 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Before launch: the gold rate bar
The rate bar at the top and every calculator use rates written into the site. They do **not** update by themselves. The sample rates (24K ₹7,840/g, 22K ₹7,190/g and so on) are placeholders and are far from current market prices.

- Rates and their date are set in one place, at the top of `script.js`: `RATE_DATE` and `RATE` (24K, 22K, 20K, 18K, 14K) plus `SILVER`.
- The same numbers also appear in `index.html` for visitors without JavaScript: the rate bar (`#r24`, `#r22`, `#r18`, `#rsl`, `#rdt`), the price calculator defaults (₹1,43,800 / ₹17,256 / ₹4,832 / ₹1,65,888 for 20 g of 22K at 12%) and the old gold default (₹7,190/g and ₹1,07,850 for 15 g of 22K). Update them together.
- After changing them, bump `?v=` on `script.js` (see the end of this file).
- If nobody will update the rates every morning, remove the rate bar. The calculator still says the bill uses the rate on the day of purchase. Stale rates on a jeweller's site cause disputes at the counter.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.rajvijewellers.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html (canonical and intro), robots.txt, sitemap.xml |
| Showroom phone | +91 261 225 4870 / +912612254870 | visit section, footer of all three pages, privacy.html, JSON-LD |
| WhatsApp | 919825254870 | footer of all three pages, floating button, privacy.html, `WA` in script.js |
| Email | none | The site has no email address. If you add one, put it in the visit section, footer, privacy.html and JSON-LD. |
| Address | Rajvi House, Ghod Dod Road, near Ram Chowk, Surat 395007 | visit section, privacy.html, JSON-LD |
| Opening hours | Mon–Fri 10:30 am–8:30 pm, Sat 10:30 am–9 pm, Sun 11 am–7 pm | hours table and JSON-LD `openingHoursSpecification`. Change both together. The showroom is open every day, so the form doesn't block any weekday. If you add a closed day, also add a check in the form handler in script.js. |
| Business name and logo | Rajvi Jewellers, the "R" diamond mark | everywhere, including the favicon, app icons and OG image. Do a name and trademark check before launch. |
| Gold rates | see the section above | script.js and index.html |
| Making charge | the calculator slider runs 0–25% and starts at 12% | Set the range and default to what you really charge. "Stone value" isn't in the calculator. The FAQ says it is added on the bill. |
| Old gold exchange | full value for Rajvi gold, 2% melting deduction for other jewellers | calculator, FAQ, "Full-value exchange" promise, hero stat. The estimate uses the selling rate for that purity. If your buyback rate is lower, change `old()` in script.js and the static default. |
| Suvarna 11 savings scheme | pay 10 monthly instalments of ₹1,000–₹50,000, the 11th is added as a bonus, redeem against jewellery only | Confirm the terms, and confirm with your CA that the scheme complies with the rules on deposits collected by jewellers (Companies Act deposit rules / Banning of Unregulated Deposit Schemes Act). Hand out the written terms, as the page now promises. |
| Claims | "over three floors", valet parking, private bridal lounge, custom designs in 3 to 5 weeks, rate booking with an advance, weekend bridal appointments, coin buyback for sealed packs, lab certificates for diamonds, coins 1 g to 100 g, "From 12 g" necklaces, "From 3 g" earrings | Keep only what is true. BIS hallmarking with HUID is mandatory for gold jewellery in India. |
| Reviews | none on the site | Add real reviews only, never invented ones. |
| Privacy policy | nothing is stored on the site; enquiries deleted within 12 months; no marketing unless asked; DPDP Act rights with a 7-day reply | privacy.html. Confirm the showroom will actually do this, and update it if you add analytics or a form service. |
| Photos | Pexels stock, stored in `public/images/` | None of them show this showroom or its jewellery. Replace them with your own photos at the same file names and sizes: hero 940x1240, hero-jhumka 520x620, cat-bridal and cat-earrings 600x1150, other cat-* 800x620, scheme 1100x993, bridal 1800x1200, showroom-floor 1360x760, showroom-rings 1040x760. og-image.jpg (1200x630) has the name baked in, so regenerate it if the name changes. |
| Coins photo | `cat-coins.jpg` | It shows foreign bullion coins (Maple Leaf, Krugerrand, American Eagle, Panda), not the 24K coins an Indian jeweller sells. Replace it with a photo of your own coins first. |

## What changed from the template
- CSS and JS moved out of index.html into `styles.css` and `script.js` so a strict Content Security Policy works. The script is null-guarded so it also runs on privacy.html and 404.html.
- The hotlinked Pexels images are now stored locally, cropped to about 2x their display size, with matching width/height.
- Photos:
  - The savings scheme photo was mostly a sweet shop counter. It is now cropped to the arm and bangles.
  - The bridal band photo is flipped, so the bride sits on the clear side instead of under the text.
  - The men's chains tile is cropped down to the chain.
  - The coins photo is flagged above.
- Logo: the template's mark was an "M", which didn't fit Rajvi. It's now an "R" in a diamond outline. A circle was avoided because a circled R reads as the ® symbol. The favicon, app icons and OG image match.
- Gold rates: the bar said "Today's rate" over fixed numbers. It now says "Indicative rate" with an "as of" date, and the rates and date live in one block in script.js.
- Content fixes:
  - HUID is a six-character alphanumeric code, not "six-digit".
  - "Four things on every bill" included diamond certificates, which aren't on every bill. It is now "Four promises we put in writing".
  - The exchange FAQ said "a small melting deduction". It now says 2%, to match the calculator.
  - The scheme's "Full terms at the store" is now "Full terms in writing when you join".
- Booking form:
  - It accepts mobile numbers typed with +91 or a leading 0 (the 10-character limit used to block them).
  - It rejects past dates.
  - The invalid field is marked with `aria-invalid`, and required fields are labelled.
  - WhatsApp opens in a new tab, and a note says nothing is stored, with a link to the privacy policy.
  - "Join the scheme" used to overwrite whatever the visitor had typed in Notes. It now keeps their text and adds or updates its own line.
- Mobile menu: Esc closes it and returns focus, it has `aria-controls`, and it adds Home. The main bar is now `.bar`, since the mobile menu is also a `<nav>`.
- Accessibility:
  - Added a skip link and a `<main>` landmark, and labelled both navs and the rate bar.
  - Decorative SVGs are hidden from screen readers, and the buttons have `type="button"`.
  - The sliders announce their values, and focus outlines are visible everywhere.
- Contrast: the small grey text (`.fine`, the rate bar date, the footer bottom line) was 4.0–4.3:1. It is now `#968A7B`, at least 4.9:1 on every background it sits on.
- Added a privacy policy, a 404 page, favicon PNGs, app icons, an OG share image, a sitemap, robots.txt, a web manifest, JSON-LD (JewelryStore with hours), Open Graph tags, a canonical URL and security headers.
- Stripped about 7 KB of embedded metadata from the favicon SVG.

## How the forms work
The calculators run in the browser and send nothing. The booking form opens WhatsApp with a pre-filled message to `WA` in script.js; nothing is stored or sent to a server. If you later want bookings by email or in a CRM, swap the submit handler for a form service (Formspree, Web3Forms and so on) and add its domain to `connect-src` / `form-action` in both header files.

## Security headers / CSP
The CSP allows same-origin scripts, plus the one-line inline script in the `<head>` of index.html, privacy.html and 404.html via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). Images must be local (`img-src 'self'`). Inline `style=` attributes and `onclick=`/`onsubmit=` handlers are blocked, so don't add them. (The JSON-LD block is data, not a script, so it isn't affected.)
If you change that inline script, recompute the hash and update it in both `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

## After editing CSS/JS
Bump the `?v=` number (currently `?v=1`) on `styles.css` and `script.js` in all three HTML files so returning visitors get the new files.
