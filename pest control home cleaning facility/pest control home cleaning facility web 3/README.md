# Facilis — Facility Management Web 3

This is a one-page website for an integrated facility management company in Gurugram and Delhi NCR. It covers housekeeping, facade cleaning, hygiene and pest control, healthcare cleaning, security and hospitality. It's plain HTML, CSS and JS, with no build step.

- `public/` is the deploy folder. Set it as the output/publish directory.
- `backup/original-2026-11-30/` holds the untouched original template.
- `preview.bat` serves `public/` at http://localhost:8030 (needs Python).

## Deploy
- **Vercel:** import the repo, set the framework to "Other" and the output directory to `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** set the publish directory to `public`. Headers come from `public/_headers`.
- All three serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below. Then search the repo for each old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.facilisfm.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html (canonical and intro), robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98110 47215 / +919811047215 / 919811047215 | top bar, contact block, footer and floating WhatsApp button (all three pages), privacy.html, JSON-LD, `WA` in script.js |
| Email | rfp@facilisfm.in | contact block, footer, privacy.html, JSON-LD |
| Address | Unit 1204, Tower B, Sector 39, Gurugram 122002 | contact block, footer, privacy.html, JSON-LD. The template named a real office park, so that name was removed. |
| Company name | Facilis Integrated Services Pvt. Ltd. | footer, privacy.html, JSON-LD. Use the registered legal name. |
| Hours | 24x7 helpdesk | top bar, contact block, footer, JSON-LD |
| Prices | Rs 19,500 / 22,000 / 20,500 per staff per month, Rs 3.5 per sq ft of facade, Rs 1.2 per sq ft per year for a pest AMC | service tabs (`SV` in script.js) |
| Estimator rates | Rs 19,500 per housekeeper, Rs 28,000 per supervisor, Rs 22,000 per guard, Rs 1.2 per sq ft for consumables, 8% fee, sq ft per staff by building type | `calc()` in script.js and the `data-v` values in index.html |
| Claims | PSARA licence, police verification for every staff member, 40-hour induction, above minimum wage, relievers within 2 hours, liability insurance, NABH guidelines, rope-access teams, the SLA times on each service, 30-day takeover, 72-hour quote, 12-month contract with a 30-day exit, fixed yearly price | hero, services, industries, compliance grid, band, takeover steps, FAQ. Only publish what the business can back up. A business that supplies guards must hold a PSARA licence, so add the licence number to the footer once you have it. |
| Sample screens | the hero dashboard and the three technology cards show made-up figures and names | They're labelled "Sample". Replace them with real screenshots, or keep the labels. |
| Photos | Pexels stock in `public/images/` | Replace with real photos at the same file names (hero 800x1000, hero-facade 440x440, svc-* 1000x760, ind-* 1100x720, band 1800x1100, og-image 1200x630). og-image.jpg has the brand name and tagline baked in. |

## What changed from the template
- **CSS and JS:** moved out of index.html into `styles.css` and `script.js` so a strict Content Security Policy works.
- **Photos:** all 14 images were hotlinked from Pexels. They're now local, resized and compressed (about 1.4 MB in total). They all matched their captions. Some alt text was corrected (for example, the "office cleaning" photo shows someone mopping a records room). The industry photos are decorative, so they have empty alt text, since the button names each industry.
- **Claims removed** because they couldn't be backed up:
  - "Now managing 4.2 million sq ft"
  - the five stars and "96% contract renewal across 180+ sites"
  - "180+ sites since 2012" and "staffing norms from 180+ live sites"
  - "ISO 41001 & 9001 certified" (in the compliance grid and footer)
  - "PSARA licensed" in the footer
  - "IRATA-trained"
  - "Rs 5 Cr liability cover"
  - "Minimum wage +10%"
  - "No vacant posts, ever", which contradicted the FAQ saying vacant posts are deducted from the invoice
- **Logo strip:** it was titled "Trusted at" and named a real hospital brand. It's now "Serving across NCR" and lists areas only.
- **Client story:** an unnamed "Admin Head" quote claimed 68% fewer complaints, a 28-day takeover and 12% lower cost. It was replaced with a statement of the site's own promises: a 72-hour quote, a 30-day takeover and a reliever within 2 hours.
- **Hero dashboard:** it showed live-looking numbers with no label, so it's now titled "Sample dashboard".
- **Estimator:**
  - It now says the figure is indicative and that GST is extra.
  - Large totals show in crore instead of "Rs 120.0 L".
  - The hand-off to the form now includes the supervisor count.
- **Bugs fixed:**
  - Every element with a `data-svc` attribute, including the whole service panel, filled in the form's "Services needed" field when clicked. Now only the "Get a quote" button does.
  - The mobile menu was fixed at 76px from the top and overlapped the nav while the top bar was showing. It now sits directly under the nav, and Esc closes it.
  - If the browser blocks the WhatsApp pop-up, the page now goes to WhatsApp in the same tab.
- **Accessibility:**
  - A skip link and a `main` landmark were added, and the heading order was fixed.
  - The service picker works as real tabs, including arrow, Home and End keys.
  - Each industry card has a button that reports whether it's open.
  - The estimator toggles report whether they're on.
  - The form shows a written error message for each required field, not just a red border.
  - Visible focus rings were added.
  - The marquee text was darkened, and the WhatsApp button now uses a darker green (`#15803D`).
- **Added:** a privacy policy, a 404 page, favicons and app icons, an OG share image, a sitemap, robots.txt, JSON-LD and security headers. The favicon had an 8 KB C2PA metadata blob embedded; it was removed.

## How the site-survey form works
The form checks the name, company and a 10-digit Indian mobile number. It then opens WhatsApp with a pre-filled message to `WA`. Nothing is stored or sent to a server. If you later want leads by email or in a CRM, swap the submit handler for a form service (Formspree, Web3Forms and so on). Then add that service's domain to `connect-src` / `form-action` in both header files.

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
