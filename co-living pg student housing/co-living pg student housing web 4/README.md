# Sakhi Homes — Co-Living / PG Student Housing Web 4

Single-page site for a women-only PG and co-living operator with homes in Gachibowli, Madhapur / HITEC City, Kondapur and Ameerpet, Hyderabad. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-11-30/` holds the untouched original template.
- `preview.bat` serves `public/` at http://localhost:8026 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.sakhihomes.in | index.html (canonical, og:url, og:image, JSON-LD), robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98490 26314 / 919849026314 | `WHATSAPP_NUMBER` in script.js (floating button, FAQ link, hero finder, visit form), `tel:` link in the footer, JSON-LD |
| Email | hello@sakhihomes.in | footer, JSON-LD |
| Address / hours | Plot 42, Kondapur Main Road, Hyderabad 500084 · visits 10 am-6 pm | footer, JSON-LD |
| Prices | room rents and deposits (`RM` in script.js and the Solo Room default in index.html), area "starting rent", ₹1,200 move-in kit, ₹700 guest room, 6% semester discount | rooms, areas, safety layer 05, FAQ. Keep script.js, the HTML default and the areas list in sync. |
| Stats | 2,400+ women since 2018, 11 homes, "0 safety incidents reported" | hero. Only publish numbers that can be backed up; the zero-incidents claim especially. |
| Bed counts | 7 / 4 / 18 / 9 beds | areas. Static HTML: someone must update them weekly or remove them. |
| Promises | 7-day deposit refund, 10-minute WhatsApp reply, 2-minute SOS response, 24-hour move-in, quarterly independent security audit | across the page. Remove any the operator doesn't actually honour. |
| Safety claims | lady warden living on site, female night guard, biometric gates, police-verified staff, women-only staff on upper floors, Sakhi app with SOS and ride check-in, parent entry alerts | top bar, safety section, comparison table, FAQ. If there is no app yet, rewrite layer 03. |
| Testimonials | Sneha Reddy, Anjali Menon, Ramesh & Lata Joshi are template text | "In their words". Replace with real residents (with consent) or remove. |
| Photos | Pexels stock in `public/images/` | replace with the operator's own photos at the same file names and sizes (hero-study/hero-wfh 600x750, hero-friends 900x720, room-* 1000x800, life-pantry 900x600, life-laundry 700x700, life-circle 1100x600, food 720x900, areas 800x1000, og-image 1200x630). With a real twin-room photo, set `img`/`alt` on Twin Sharing in script.js. |
| Privacy policy | none | the visit form collects names and phone numbers (via WhatsApp). Add a privacy page and link it in the footer before running ads. |

## What changed from the template
- CSS and JS moved into `styles.css` and `script.js` so a strict Content Security Policy works; inline `style=` attributes replaced with classes. GSAP 3.12.5, ScrollTrigger and Lenis 1.1.13 are served from `public/vendor/` instead of a CDN.
- Hotlinked Pexels images are now local, cropped and resized, with `width`/`height` to stop layout shift.
- Photo fixes for a women-only home: Twin and Triple showed the same bunk-bed photo, which also had what looks like a man on the top bunk. Triple now uses a crop of the lower bunk only; Twin is an icon tile ("two separate beds") until there is a real photo. The "Festivals, together" tile showed a mixed group with a man; it is now a text tile. Alt texts now describe what's actually in each photo (e.g. the "Solo Room" photo shows a sofa by a window, and the "Hyderabad office towers" photo is generic apartment towers).
- Removed the unverifiable "4.9 average Google rating" (now "24x7 lady warden on site"), the "bed counts updated every morning" claim (the counts are static), and the dead "Privacy · Terms · Refund policy" footer text.
- Contrast: the small amber "Layer 0X" labels (2.5:1) and green "beds free" / tick text (3.5:1) failed WCAG AA; both use darker shades now.
- Form: validates name, a 10-digit Indian mobile (strips +91/0) and a non-past date (local time, not UTC) with inline errors; sends to WhatsApp with a pre-filled message. Nothing is stored or sent to a server. The hero "Show homes" button only ever opened WhatsApp, so it now says so.
- Accessibility: skip link, `<main>` landmark, menu button with `aria-expanded` and Escape to close, "Book a Visit" added to the mobile menu (it was hidden on phones), `aria-pressed` on room and cuisine toggles, live regions for the room panel and menu, comparison table roles, testimonials as figure/blockquote, split-text headings keep a readable label, the auto-hiding nav stays visible while it has focus, visible focus outlines, reduced-motion support. The mobile finder stacks so the budget text isn't clipped.
- Added canonical/OG/Twitter tags, JSON-LD (LodgingBusiness), web manifest, 404 page, robots.txt, sitemap.xml, security headers, auto-updating copyright year. Favicon had ~8 KB of embedded metadata; stripped.

## Security headers / CSP
The CSP allows same-origin scripts plus the one-line inline script in the `<head>` of index.html and 404.html, via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). Images and scripts must be local. Don't add inline `style=` or `onclick=`. If you change that script, recompute the hash and update `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

After editing CSS/JS, bump the `?v=1` query in both HTML files.
