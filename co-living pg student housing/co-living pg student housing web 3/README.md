# NESTORA — Co-Living / PG Student Housing Web 3

Single-page site for a student PG and co-living operator with homes in Kothrud, Viman Nagar, Hinjewadi and Shivajinagar, Pune. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-11-30/` holds the untouched original template.
- `preview.bat` serves `public/` at http://localhost:8025 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.nestoraliving.in | index.html (canonical, og:url, og:image, JSON-LD), robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98220 41870 / 919822041870 | `WHATSAPP_NUMBER` in script.js (floating button, estimator, visit form), `tel:` links in the CTA and footer, JSON-LD |
| Email | hello@nestoraliving.in | footer, JSON-LD |
| Address / hours | Paud Road, Kothrud, Pune 411038 · visits 10 am-7 pm | footer, JSON-LD, FAQ |
| Prices | room cards (`data-m` monthly / `data-s` semester), estimator `data-v` values, meal deductions, add-on prices, 5% / 8% long-stay discounts, ₹1,500 kit, ₹800 guest room | rooms, estimator, FAQ. Keep cards and estimator in sync. |
| Stats | 1,200+ residents, 14 homes, "asked 400 students", 92% renewal, 7-day refund average | hero, "We heard you", reviews summary. Only publish numbers that can be backed up. |
| Bed counts | 9 / 6 / 14 / 4 beds available | locations. Static HTML: someone must update them weekly (the copy says so) or remove them. |
| Promises | 7-day deposit refund, "outage fixed in 4 hours or that day is free", 48-hour repairs, 10-minute WhatsApp reply, free onboarding kit this week, app with SOS button and menu voting | across the page. Remove any the operator doesn't actually honour. |
| Safety claims | police-verified staff, biometric entry, CCTV with 30-day backup, lady warden, women-only homes, monthly fire drills, FSSAI kitchen | hero badge, strip, safety section, included grid |
| Testimonials | Aditya Kulkarni, Priya Raghavan, Rohan Shah, and the parent quote from Sunita Deshmukh are template text | reviews, parents section. Replace with real residents (with consent) or remove. |
| Photos | Pexels stock in `public/images/` | replace with the operator's own rooms at the same file names (hero 720x900, room-* 800x600, food 720x720, parents 900x720, og-image 1200x630) |
| Privacy policy | none | the visit form collects names and phone numbers (via WhatsApp). Add a privacy page and link it in the footer before running ads. |

## What changed from the template
- CSS and JS moved into `styles.css` and `script.js` so a strict Content Security Policy works; inline `style=` attributes replaced with classes.
- Hotlinked Pexels images are now local and resized, with `width`/`height` to stop layout shift. Several photos didn't match: "Twin Sharing (two separate beds)" showed one double bed, and Single and Studio showed the same room. Twin now uses the bunk-bed photo, Studio the bright double-bed room, Triple is an icon tile, and alt texts describe what's actually in each photo.
- Removed the "Life at Nestora" gallery: it presented stock photos (a public library, a restaurant kitchen, friends by a fountain) as the PG's own study hall, pantry and lounge. Add it back with real photos.
- Removed unverifiable ratings: "4.8/5 Google rating", "4.8 Google, 620 reviews" and "4.6 food rating". Removed the "live bed counts update every morning" claim (the counts are static). Removed the dead "Privacy · Terms" footer text.
- Contrast: the orange accent failed WCAG AA for small text and white-on-orange buttons. Fills now use a deeper orange, small accent text uses a darker shade on light backgrounds and a lighter shade on navy.
- Form: validates name, a 10-digit Indian mobile (strips +91/0) and a non-past date with inline errors; sends to WhatsApp with a pre-filled message. Nothing is stored or sent to a server.
- Accessibility: skip link, `<main>` landmark, menu button with `aria-expanded`, "Book a Free Visit" added to the mobile menu (it was hidden on phones), `aria-pressed` on all toggle chips and the day picker, labelled estimator groups, live regions for the price and menu, the booking drawer is a focus-trapped dialog that returns focus on close and is out of the tab order when closed, visible focus outlines, reduced-motion support (stops the marquee too).
- Menu opens on today's day instead of always Monday.
- Added canonical/OG/Twitter tags, JSON-LD (LodgingBusiness), web manifest, 404 page, robots.txt, sitemap.xml, security headers, auto-updating copyright year. Favicon had ~8 KB of embedded metadata; stripped.

## Security headers / CSP
The CSP allows same-origin scripts plus the one-line inline script in the `<head>` of index.html and 404.html, via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). Images must be local. Don't add inline `style=` or `onclick=`. If you change that script, recompute the hash and update `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

After editing CSS/JS, bump the `?v=1` query in both HTML files.
