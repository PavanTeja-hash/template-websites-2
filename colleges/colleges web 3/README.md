# Nethravathi Institute of Nursing & Health Sciences — Colleges Web 3

Single-page website for a nursing and allied health sciences college in Mangaluru. It covers B.Sc and M.Sc Nursing, GNM, physiotherapy, MLT, radiology, B.Pharm and D.Pharm. Plain HTML, CSS and JS with no build step.

- `public/` is the deploy folder (set it as the output/publish directory).
- `backup/original-2026-12-01/` is the untouched original template (git-ignored).
- `preview.bat` serves `public/` at http://localhost:8041 (needs Python).

## Deploy
- **Vercel:** import the repo, framework "Other", output directory `public`. Headers come from `vercel.json`.
- **Netlify / Cloudflare Pages:** publish directory `public`. Headers come from `public/_headers`.
- Both serve `404.html` for missing pages automatically.

## Go-live checklist
Replace every placeholder below, then search the repo for the old value to make sure none are left.

| Item | Placeholder | Where |
|------|-------------|-------|
| Domain | www.nethravathi.edu.in | index.html (canonical, og:url, og:image, JSON-LD), privacy.html canonical and intro, robots.txt, sitemap.xml |
| Admissions helpline | +91 824 245 1630 / +918242451630 | top bar, contact section, footer, privacy.html, JSON-LD |
| WhatsApp | +91 98452 51630 / 919845251630 | contact section, footer, floating button, privacy.html, `WA` in script.js |
| Email | admissions@nethravathi.edu.in | contact section, footer, privacy.html, JSON-LD |
| Address | Kankanady Road, Valencia, Mangaluru 575002 | contact section, privacy.html, JSON-LD |
| Office hours | Mon to Sat, 9:00 am – 5:00 pm | contact section, JSON-LD `hoursAvailable` |
| Institution name | Nethravathi Institute of Nursing & Health Sciences | everywhere, including the OG image. Use the registered trust/college name. Do a name check before launch, since college names are often taken. |
| Affiliation and approvals | "Affiliated to Rajiv Gandhi University of Health Sciences, Karnataka" in the masthead | Publish only what the college actually holds: the RGUHS affiliation, Indian Nursing Council / Karnataka State Nursing Council approval for B.Sc, GNM and M.Sc Nursing, and Pharmacy Council of India approval for B.Pharm and D.Pharm. Regulators check these claims. |
| Seats and durations | programme cards (100/60/25/50/40/30/60/60 = 425), "425 seats each year" stat | Must match the approved intake for each programme. Physiotherapy duration (4.5 years) includes the internship. |
| Fees | fee table (tuition and hostel per year) | Indicative management-quota fees. Replace them with the approved fee structure. |
| Eligibility rules | `P` in script.js (stream, minimum %, English) and the 5% relaxation in the Category select | These are simplified. Check them against the current INC/RGUHS/PCI notifications each admission year. M.Sc Nursing only shows when "Yes, B.Sc Nursing" is chosen. |
| Announcements and news | dates and items in the Announcements pane and the News & events cards | All are sample content: the RGUHS timetable, the scholarship portal, hostel allotment, lamp-lighting, health camp and graduation day. Replace them with real notices, or remove them, before launch. |
| Notices & downloads, Quick Links, top-bar links | NIRF, NAAC, IQAC, Mandatory Disclosure, Prospectus, Calendar, Exam Timetable, E-Results, Syllabus, Scholarships | None of these documents exist yet. Each link jumps to the enquiry form and adds a request for the document to the question box. When the real PDFs exist, put them in `public/docs/` and link them directly (same origin, so the CSP allows them). Don't show NIRF/NAAC links unless the college participates or is accredited. |
| Claims | hostels with wardens, CCTV and a 9 pm curfew; college buses from the city bus stand; placement cell; merit fee concessions; high-fidelity manikins; e-library; recorded lectures; education loan assistance; "reply within one working day"; parent teaching hospital; community postings | Keep only what is true. |
| Principal's message | "The Principal", initials "PR" | Add the principal's real name, and a photo if you like (put it in `public/images/`). |
| Anti-ragging and grievance | contact section help boxes | UGC rules require the anti-ragging committee and squad contacts, and the national helpline number, to be published. Add the official numbers from the UGC anti-ragging site. Don't type them from memory. Add the grievance committee contact too. |
| Reviews / results | none on the site | Add real pass percentages or testimonials only, never invented ones. |
| Privacy policy | written for the college: enquiries deleted within 12 months, no marketing unless asked, no cookies or trackers, a parent/guardian note for under-18s, DPDP Act rights | privacy.html. Confirm the college will actually do this, and update it if you add analytics or a form service. |
| Photos | Pexels stock, stored in `public/images/` | None of them show this college, and they come from real colleges abroad. Logos were blurred: Medipol University crests (banner-students, campus-classroom), Cambria College scrubs logos and name tags (prog-gnm, news-oath, prog-bsc-nursing, banner/clinical simlab), a Turkish textbook cover (campus-classroom), and lanyard text on banner-lab. The lab photos (prog-mlt, prog-radiology, prog-dpharm, clinical-anatomy) still show small red lanyards with another university's name, unreadable at display size. Replace them all with real campus photos at the same file names and sizes: banner-* 1600x1067, prog-* and news-* 760x380, clinical-simlab 1120x560, clinical-anatomy/clinical-bp 540x460, campus-* 560x340. og-image.jpg (1200x630) has the name baked in, so regenerate it if the name changes. The Radiology card currently shows a blood-pressure photo; swap in an imaging photo when you have one. |

## What changed from the template
- CSS and JS moved out of index.html into `styles.css` and `script.js` so a strict Content Security Policy works. The script is null-guarded so it also runs on privacy.html and 404.html.
- The hotlinked Pexels images are now stored locally. They are cropped to about 2x their display size, with matching width/height, and the branding listed above is blurred.
- Banner slider:
  - Only the first slide has an `<h1>`; the others use `<h2>`, so the page has one h1.
  - Hidden slides are `inert`, so you can't tab into invisible buttons.
  - It pauses on hover and focus, and has a pause/play button. With reduced motion it starts paused.
- Mobile: the masthead is now sticky below 860px. Before, the menu button scrolled away, and an open menu covered it so it could only be closed by tapping a link. The menu now closes on Esc, returns focus, has `aria-controls`, and includes Home and News.
- Eligibility check bugs fixed:
  - GNM never checked the percentage, so 20% showed "Eligible".
  - B.Sc Nursing ignored the "Passed English? No" answer.
  - Both now apply the rules shown in their own explanation text.
- Enquiry form:
  - Accepts mobile numbers typed with +91 or a leading 0.
  - Checks the Class 12 percentage range.
  - Marks the invalid field (`aria-invalid`) and labels required and optional fields.
  - Opens WhatsApp in a new tab.
  - Adds a parent/guardian note for under-18 students.
  - A note under the form says nothing is stored and links to the privacy policy.
- Quick Links and top-bar disclosure links used to jump to a section that didn't have those documents. They now request the document through the form, without adding the same request twice.
- Accessibility:
  - Added a skip link and a `<main>` landmark, and labelled both navs.
  - Decorative icons are hidden from screen readers.
  - The scrollable announcements list is keyboard-focusable.
  - Focus outlines are visible on every link and control.
- Contrast: teal text, labels, date badges and `.btn-m` were 4.25:1 on white and 3.9:1 on grey. They now use `--c10d:#0B7A6D` (5.2:1 on white, 4.75:1 on grey). `--c10` stays for decoration.
- Added a WhatsApp line and footer email/privacy links. Also added:
  - a privacy policy and a 404 page
  - favicon PNGs, app icons and an OG share image
  - a sitemap, robots.txt and a web manifest
  - JSON-LD (CollegeOrUniversity with admissions contact hours), Open Graph tags, a canonical URL and security headers
- Stripped about 8 KB of embedded metadata from the favicon SVG.

## How the forms work
The eligibility check runs in the browser from `P` in script.js and sends nothing. The enquiry form opens WhatsApp with a pre-filled message to `WA` in script.js. Nothing is stored or sent to a server. If you later want enquiries by email or in a CRM, swap the submit handler for a form service (Formspree, Web3Forms and so on) and add its domain to `connect-src` / `form-action` in both header files.

## Security headers / CSP
The CSP allows same-origin scripts, plus the one-line inline script in the `<head>` of index.html, privacy.html and 404.html via its hash (`sha256-EYDBh7GdTLg5qpQU1x/92ognmg3PVaxwV756Vx2FOLA=`). Images must be local (`img-src 'self'`). Inline `style=` attributes and `onclick=`/`onsubmit=` handlers are blocked, so don't add them. (The JSON-LD block is data, not a script, so it isn't affected.)
If you change that inline script, recompute the hash and update it in both `vercel.json` and `public/_headers`:

```
printf "%s" "<exact script text>" | openssl dgst -sha256 -binary | openssl base64
```

## After editing CSS/JS
Bump the `?v=` number (currently `?v=1`) on `styles.css` and `script.js` in all three HTML files so returning visitors get the new files.
