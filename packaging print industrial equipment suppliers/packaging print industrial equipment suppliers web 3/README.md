# Ivory & Ink — Packaging & Print Web 3

Single-page site for a luxury packaging and print atelier in Sitapura, Jaipur: rigid boxes, jewellery cases, wedding suites, mithai and fragrance boxes, paper bags. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-11-30/` holds the untouched original template.
- `preview.bat` serves `public/` at http://localhost:8027 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.ivoryandink.in | index.html (canonical, og:url, og:image, JSON-LD), robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 94140 52378 / 919414052378 | `WA` in script.js (quote form), the floating WhatsApp link, `tel:` links in contact and footer, JSON-LD |
| Email | studio@ivoryandink.in | contact block, form note, footer, JSON-LD |
| Address / hours | G-118, Sitapura Industrial Area, Tonk Road, Jaipur 302022 · Mon-Sat 10 am-7 pm | contact block, footer, JSON-LD, FAQ intro |
| Company name / founding | Ivory & Ink Packaging Pvt. Ltd., Saxena family, est. 1987 | hero, intro, footer, JSON-LD. The "years in Jaipur" figure is computed from `data-since="1987"`. |
| Prices | card badges ("From ₹74 / pc" etc.), the pricing table, ₹2,500 brass die, ₹1,500 sample kit, ₹1,200 printed sample, ₹290 / set wedding suites | collections, pricing, kit, FAQ, form option. The card "From" prices equal the 5,000-pc column of the table. Keep them in sync. |
| Stats | 640+ brands served, 12 days sample to delivery, "most premium printers start at 2,000" | intro, process, "Before you ask". Only publish numbers that can be backed up. |
| Promises | 10% off if the delivery date is missed, quote fixed for 30 days, quote within 24 hours, WhatsApp reply within the hour, sample kit ships in 48 hours, transit damage guarantee, 30-day credit after third order | across the page. Remove any the business doesn't actually honour. |
| Credentials | FSC-certified boards, soy-based inks, GST registered, MSME registered, export to UAE/UK/USA | footer, FAQ. FSC is a licensed claim: only keep it with a valid FSC chain-of-custody certificate (and show its code). Add the real GSTIN to the footer if wanted. |
| Testimonial | "Ritika B., Director, a family jewellery house in Johari Bazaar" is template text | "Who we pack for" section. Replace with a real client quote (with consent) or remove. |
| Photos | Pexels stock in `public/images/` | For a packaging atelier the photos are the portfolio, so replace these first with the business's own work, at the same file names: collection cards 800x1000, craft panel 900x1125, proof 800x1000, hero 1920x1280 + hero-1080 1080x1350 (mobile), kit band 1920x1080, og-image 1200x630. The Rigid & Magnetic card is a line-drawing tile until a real photo exists (swap the `.tile` div for an `<img>`). |
| Privacy policy | none | the quote form collects names and phone numbers (sent via WhatsApp, nothing stored). Add a privacy page and link it in the footer before running ads. |

## What changed from the template
- CSS and JS moved into `styles.css` and `script.js` so a strict Content Security Policy works. No inline `style=` or `onclick=`.
- Images: the 13 hotlinked Pexels photos are now local, cropped to their frames, compressed, with `width`/`height` to stop layout shift. The hero uses a portrait crop on phones.
- Broken and mismatched photos: the Rigid & Magnetic Boxes photo was a dead link (404) on the live template, so that card is now a line-drawing tile. The Jewellery alt text said "holding rings" but the photo shows bangles, so the alt is fixed. In the craft panel, "Offset print" showed a platen press and "Hot-foil" showed someone inking a roller. They are swapped (platen presses are what foil stamping runs on). Every alt text now describes what is actually in the photo.
- Fragrance card said "From ₹82 / pc" while the pricing table's lowest perfume box price is ₹52. The card now says ₹52.
- "38 years in Jaipur" was stale (1987 to 2026 is 39). The figure is now computed from the founding year every page load.
- FAQ said the free white sample applies to orders "above 250 pieces" while the minimum is 250. It now says "250 pieces or more".
- Removed the "Trusted by" wall of client names (Rajmahal Jewellers, Kesar Sweets and others). They read as real businesses endorsing the atelier. It is now a "Who we pack for" list of client types. The testimonial no longer names a specific business.
- Removed the GSTIN `08AAGCI4521K1Z6` from the footer. A made-up GSTIN can belong to a real company. Footer now says "GST registered".
- Contrast: the gold accent (#B08D57) failed WCAG AA, at 2.7:1 for small text and 3.1:1 for white on gold buttons. Buttons now use #8A6A36 (5.0:1 with white), small gold text uses #7A5D2E (5.4:1), the light gold stays on dark sections, and the original gold is kept only for hairlines. Muted grey darkened slightly to pass on the beige band.
- Form: inline error messages (name, 10-digit Indian mobile with +91/0 stripped, no past dates) with `aria-invalid` and a status line. Collection cards and the kit button preselect the packaging type. The date minimum uses local time (it was UTC, so it showed yesterday before 5:30 am IST). Note added that nothing is stored.
- Accessibility: skip link, `<main>` landmark, mobile menu with `aria-controls`, focus moved in, Tab trapped, Escape closes and returns focus, scroll locked while open. Craft finishes are real buttons with `aria-expanded`. Process is an ordered list. The pricing table has table roles. The testimonial is a `figure`/`blockquote`. Decorative SVGs are hidden from screen readers, footer heading levels are fixed, focus outlines are visible on light and dark sections, and the reduced-motion support is extended. Anchor jumps no longer hide headings under the fixed header.
- Added canonical/OG/Twitter tags, JSON-LD (LocalBusiness), web manifest, theme colour, 404 page, robots.txt, sitemap.xml, security headers, cache headers and print styles. The favicon had about 8 KB of embedded metadata, which is now stripped.

## Security headers / CSP
The CSP allows same-origin scripts plus the one-line inline script in the `<head>` of index.html, via its hash `sha256-9YcsmfQtS8j9YBg/D1gG+JPrX1Dxwr2ABkv52jpsEes=`. 404.html has no inline script. Images must be local. Fonts come from Google Fonts. If you change that script, recompute the hash and update `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

After editing CSS/JS, bump the `?v=1` query in both HTML files.
