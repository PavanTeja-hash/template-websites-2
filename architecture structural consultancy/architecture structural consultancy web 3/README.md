# Laterite Studio — Architecture & Structural Consultancy Web 3

Single-page site for an architecture and structural design studio in Kochi (courtyard homes, tharavadu restorations, retreats). Plain HTML, CSS and JS, no build step. Dark theme on a 60-30-10 palette (see the top of `public/styles.css`):

| Share | Role | Colour |
|-------|------|--------|
| 60% | Base background | `#13110E` |
| 30% | Surfaces: work list, concerns, fee panel, contact, footer, cards | `#211C17` / `#2B241E` |
| 10% | Olive accent: buttons, highlights, active states | `#A8BC68` |

- `public/` is the deploy folder.
- `backup/original-2026-11-30/` is the untouched original (light theme).
- `preview.bat` serves `public/` at http://localhost:8028 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.

## Go-live checklist
| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.lateritestudio.in | index.html (canonical, og, JSON-LD), privacy.html, robots.txt, sitemap.xml |
| Phone / WhatsApp | +91 98470 31528 / 919847031528 | index.html (contact, footer, floating button, JSON-LD), `WA` in script.js, privacy.html |
| Email | hello@lateritestudio.in | index.html, privacy.html, JSON-LD |
| Address | 2nd Floor, Kaloor-Kadavanthra Road, Kochi 682020 | index.html, privacy.html, JSON-LD |

Template claims to confirm with the client or remove: "4°C cooler indoors", 140+ homes, 38 restorations, 96% within budget, team of 22, since 2011, 8% redesign promise, 5-year leak warranty, the fee estimator rates, and the Radhika Pillai testimonial. The fake COA number and award list were removed.

## CSP
`script-src` allows one inline script (the one-liner in the `<head>` of index.html) by hash. If you edit it, recompute:

```
python -c "import re,hashlib,base64;s=re.search(r'<script>(.*?)</script>',open('public/index.html',encoding='utf-8').read()).group(1);print(base64.b64encode(hashlib.sha256(s.encode()).digest()).decode())"
```

and update it in `vercel.json` and `public/_headers`. Inline `style=""` attributes are blocked; put styles in `styles.css`.
