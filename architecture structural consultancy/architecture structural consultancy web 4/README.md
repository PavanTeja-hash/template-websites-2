# Datum Structural Consultants — Architecture & Structural Consultancy Web 4

Single-page site for a structural engineering practice in Mumbai (high-rise RCC, post-tensioned and steel design, foundations, MCGM 353B audits, peer review). Plain HTML, CSS and JS, no build step. Palette: paper `#F4F1EA` (60%), navy `#1C3664` (30%), orange `#D9481E` (10%).

- `public/` is the deploy folder.
- `backup/original-2026-11-30/` is the untouched original.
- `preview.bat` serves `public/` at http://localhost:8029 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.

## Go-live checklist
| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.datumstructures.in | index.html (canonical, og, JSON-LD), privacy.html, robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98200 61447 / 919820061447 | index.html (contact, footer, floating button, JSON-LD), `WA` in script.js, privacy.html |
| Email | projects@datumstructures.in | index.html, privacy.html, JSON-LD |
| Address | 404, Solitaire Corporate Park, Andheri East, Mumbai 400093 | index.html, privacy.html, JSON-LD |
| Hours | Mon to Sat, 10 am to 7 pm | index.html footer |

Template claims to confirm with the client or remove: 22 years / since 2004, 610+ structures, 48-floor tallest tower, 27M sq ft, 140+ architect partners, 48-hour RFI replies, 60-floor and 18 m span capability, the five named projects and their data, the &#8377;45,000 audit fee, the NABL lab, and the three named testimonials (Mehta &amp; Roy, Aranya Developers, Shanti Kunj CHS). The fake MCGM licence number, IStructE membership, ISO 9001 badge and "0 structural failures" stat were removed.

Photos are from Pexels (free licence), saved in `public/images/`.

## CSP
`script-src` allows one inline script (the one-liner in the `<head>` of index.html) by hash. If you edit it, recompute:

```
python -c "import re,hashlib,base64;s=re.search(r'<script>(.*?)</script>',open('public/index.html',encoding='utf-8').read()).group(1);print(base64.b64encode(hashlib.sha256(s.encode()).digest()).decode())"
```

and update it in `vercel.json` and `public/_headers`. Inline `style=""` attributes are blocked; put styles in `styles.css`.
