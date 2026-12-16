# Cansai Interiors: factory-made home interiors. Static pages around one live 3D apartment.
import html, urllib.parse
P = '/home/claude/cansai/public/'
V = '4'
E = html.escape
WA = 'https://wa.me/919902925913'
def wa(t): return WA + '?text=' + urllib.parse.quote(t)
ARR = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
WAI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3z"/></svg>'
SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
MARK = '<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3.5 34.5 11.8v16.4L20 36.5 5.5 28.2V11.8Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M5.5 11.8 20 20l14.5-8.2M20 20v16.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M20 20 34.5 11.8v16.4L20 36.5Z" fill="currentColor" opacity=".35"/></svg>'
SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg>'
MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="currentColor"/></svg>'

STYLES = {
  'scandi': dict(name='Nordic calm', line='Light oak, soft whites and sage. Bright, airy and easy to live with.', sw=['#f2eee8', '#caa47a', '#e4ded3', '#8fa39a', '#222222'], mats=['Light oak veneer', 'Bouclé and linen', 'Matte black hardware', 'Sage accents'], best='Compact flats and rooms with good daylight'),
  'indian': dict(name='Indian modern', line='Teak, terracotta, indigo and brass. Warm, rich and rooted.', sw=['#f0e4d2', '#8a5a33', '#b8552f', '#2f4a6b', '#b8913e'], mats=['Teak and cane', 'Indigo and mustard textiles', 'Brass accents', 'Terracotta feature walls'], best='Family homes that love colour and craft'),
  'japandi': dict(name='Japandi', line='Walnut, stone and charcoal. Quiet, minimal and calm.', sw=['#e9e3d9', '#b79e7f', '#5a4535', '#d8cfc0', '#3e3a35'], mats=['Walnut and ash', 'Undyed cotton and wool', 'Charcoal metal', 'Low, grounded furniture'], best='People who want less clutter and more calm'),
  'industrial': dict(name='Urban loft', line='Concrete greys, dark wood and cognac leather. Bold and grown up.', sw=['#d6d3ce', '#6b5a4a', '#7a4e35', '#3b3f42', '#1c1c1c'], mats=['Smoked oak', 'Cognac leather', 'Black steel', 'Concrete-look walls'], best='Lofts, studios and statement living rooms'),
}
ORDER = ['scandi', 'indian', 'japandi', 'industrial']
ROOMS = [
  ('living', 'Living room', 'Where the day winds down.', 'A sofa you can sink into, light for every hour and storage that keeps the clutter off the floor.', [('Sofa and seating', 'Leave 45 to 60 cm between the sofa and coffee table.'), ('TV wall', 'Sit about 1.5 to 2.5 times the screen size away from the TV.'), ('Light in layers', 'Ceiling, floor lamp and accent light, each on its own switch.')]),
  ('kitchen', 'Kitchen', 'Cook, talk, eat, repeat.', 'Modular kitchens planned around how you cook, with an island or breakfast counter where space allows.', [('Work triangle', 'Keep the hob, sink and fridge within a few easy steps of each other.'), ('Counter height', 'Most people are comfortable at 85 to 90 cm.'), ('Tall unit', 'A full-height pantry unit stores more than three wall cabinets.')]),
  ('bedroom', 'Bedroom', 'Rest, properly.', 'Calm colours, a bed with storage underneath and a wardrobe that runs floor to ceiling.', [('Walk around', 'Leave about 60 cm on each side of the bed.'), ('Wardrobe depth', '60 cm fits hangers without the doors rubbing.'), ('Warm light', 'Use 2700K lamps by the bed for evenings.')]),
  ('study', 'Study', 'Focus, without the clutter.', 'A desk that fits your screen, shelves for everything else and a corner to read away from work.', [('Desk height', '72 to 75 cm suits most chairs.'), ('Screen distance', 'Keep the monitor about an arm away from your eyes.'), ('Daylight', 'Put the desk side-on to the window to avoid glare.')]),
]
CHIPS = [('Living room', 'rooms.html#living'), ('Kitchen', 'rooms.html#kitchen'), ('Bedroom', 'rooms.html#bedroom'), ('Study', 'rooms.html#study'), ('Wardrobes', 'process.html#services'), ('Pooja units', 'process.html#services'), ('TV units', 'process.html#services'), ('Crockery units', 'process.html#services'), ('Dressing tables', 'process.html#services'), ('Our factory', 'process.html#story'), ('Nordic calm', 'styles.html#scandi'), ('Indian modern', 'styles.html#indian'), ('Japandi', 'styles.html#japandi'), ('Urban loft', 'styles.html#industrial'), ('3D planner', 'planner.html')]
SERVICES = [
  ('Modular kitchens', 'Contemporary, or with a traditional touch. Made in our factory and fitted by our own team.', 'c-kit-teal'),
  ('Wardrobes', 'Conventional or sliding doors, with lofts, drawers and smart fittings like a fold-out ironing board.', 'c-ward-cane'),
  ('TV and entertainment units', 'Wall-mounted units, fluted panels and display shelves, with lighting built in.', 'c-tv'),
  ('Pooja units', 'Carved wood, glass doors and brass bells. A touch of tradition in a modern home.', 'c-pooja'),
  ('Study and storage', 'Desks, dressing tables, crockery units and storage that use every inch.', 'c-wardstudy'),
  ('Loose furniture', 'Cots, corner tables and desks, made to your size and finish.', 'c-desk'),
]
SEARCH_ITEMS = [(n, u) for n, u in CHIPS] + [('Get a quote', 'contact.html'), ('How we work', 'process.html'), ('Concept renders', 'work.html'), ('Modular kitchen', 'process.html#services'), ('Turnkey interiors', 'process.html#services'), ('Factory and showroom', 'contact.html#visit'), ('Day and night lighting', 'planner.html')]

def img(name, alt='', eager=False, cls=''):
    return f'<picture><source type="image/avif" srcset="img/r/{name}-800.avif 800w, img/r/{name}-1600.avif 1600w" sizes="(max-width:700px) 92vw, 50vw"><img class="{cls}" src="img/r/{name}-800.jpg" srcset="img/r/{name}-800.jpg 800w, img/r/{name}-1600.jpg 1600w" sizes="(max-width:700px) 92vw, 50vw" alt="{E(alt)}"{"" if eager else " loading=\"lazy\""} decoding="async"></picture>'

def ph(name, alt='', cls='', sizes='(max-width:700px) 92vw, 50vw'):
    return f'<picture><source type="image/avif" srcset="img/p/{name}-1200.avif 1200w, img/p/{name}-2400.avif 2400w" sizes="{sizes}"><img class="{cls}" src="img/p/{name}-1200.jpg" srcset="img/p/{name}-1200.jpg 1200w, img/p/{name}-2400.jpg 2400w" sizes="{sizes}" alt="{E(alt)}" loading="lazy" decoding="async"></picture>'
def vid(name, cls=''):
    return f'<video class="{cls}" src="video/{name}.mp4" poster="video/{name}.jpg" muted loop playsinline preload="none" data-auto></video>'

NAV = [('rooms', 'Rooms'), ('styles', 'Styles'), ('planner', '3D planner'), ('work', 'Our work'), ('process', 'How we work')]
def shell(page, title, desc, body, dark=False):
    links = ''.join(f'<a href="{p}.html">{n}</a>' for p, n in NAV)
    sitems = ''.join(f'<a href="{u}" data-s="{E(n.lower())}">{n}</a>' for n, u in SEARCH_ITEMS)
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#f7f4ef">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/hanken-grotesk-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css?v={V}">
</head>
<body>
<div class="loader" id="loader" aria-hidden="true">
  <svg class="loader__plan" viewBox="0 0 400 260" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square">
    <path d="M20 20H380V240H20Z"/><path d="M200 20V100M200 150V240"/><path d="M20 130H120M160 130H260M300 130H380"/><path d="M60 20V8M140 20V8M330 240V252"/>
    <path class="loader__door" d="M120 130A40 40 0 0 1 160 90"/><path class="loader__door" d="M260 130A40 40 0 0 0 300 90"/>
  </svg>
  <p class="loader__brand"><b>cansai</b><em>interiors</em></p>
  <p class="loader__pct"><b>0</b>%</p>
</div>
<header class="head" id="head">
  <a class="brand" href="index.html" aria-label="Cansai Interiors, home">{MARK}<span>cansai<em>interiors</em></span></a>
  <nav class="head__nav" aria-label="Main">{links}</nav>
  <button class="search" type="button" aria-label="Search ideas">{SEARCH}<span>What are you designing?</span></button>
  <a class="head__wa" href="{WA}" target="_blank" rel="noopener" aria-label="WhatsApp">{WAI}</a>
  <a class="btn btn--ink head__cta" href="contact.html">Get a quote</a>
  <button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i></button>
</header>
<div class="menu" id="menu" aria-hidden="true"><nav><a href="index.html">Home</a>{links}<a href="contact.html">Get a quote</a></nav></div>
<div class="sbox" id="sbox" aria-hidden="true"><div class="sbox__in"><label class="sbox__field">{SEARCH}<input type="search" placeholder="Try kitchen, wardrobe or Japandi" aria-label="Search ideas"></label><div class="sbox__list">{sitems}</div><button class="sbox__x" type="button" aria-label="Close search">Close</button></div></div>
<main id="swup" data-page="{page}"{' data-dark' if dark else ''}>
{body}
{footer()}
</main>
<a class="wa" href="{WA}" target="_blank" rel="noopener">{WAI}<span>Chat with us</span></a>
<div class="doors" id="doors" aria-hidden="true"><div class="door door--l"><i></i></div><div class="door door--r"><i></i></div></div>
<script src="vendor/gsap.min.js"></script>
<script src="vendor/ScrollTrigger.min.js"></script>
<script src="vendor/lenis.min.js"></script>
<script src="vendor/swup.umd.js"></script>
<script src="js/engine.js?v={V}"></script>
<script src="js/app.js?v={V}"></script>
</body>
</html>
'''

def footer():
    return f'''<footer class="foot">
  <div class="foot__top">
    <div><h2 class="foot__h">See your home in 3D, <em>then we build it.</em></h2><p>2D drawings, 3D views and realistic renders first. Production starts only after you approve.</p></div>
    <div class="foot__cta"><a class="btn btn--light" href="contact.html">Get a quote {ARR}</a><a class="btn btn--wa" href="{WA}" target="_blank" rel="noopener">{WAI}<span>WhatsApp us</span></a></div>
  </div>
  <div class="foot__cols">
    <div class="foot__brand">{MARK}<p><b>cansai</b><em>interiors</em></p><p class="foot__small">Home interiors, factory made using European machines. GSTN 29AAQFC1553N1ZV.</p></div>
    <div><h3>Rooms</h3><ul>{"".join(f'<li><a href="rooms.html#{k}">{n}</a></li>' for k, n, *_ in ROOMS)}</ul></div>
    <div><h3>Explore</h3><ul><li><a href="planner.html">3D planner</a></li><li><a href="work.html">Concept renders</a></li><li><a href="process.html">How we work</a></li><li><a href="contact.html">Contact</a></li></ul></div>
    <div><h3>Follow</h3><ul><li><a href="https://www.instagram.com/cansaiinteriors/" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://www.youtube.com/@cansaiinteriors1" target="_blank" rel="noopener">YouTube</a></li><li><a href="https://www.facebook.com/people/Cansai-Interiors/61567195471630/" target="_blank" rel="noopener">Facebook</a></li></ul></div>
    <div><h3>Visit</h3><ul><li>Showroom: New Thippasandra</li><li>Factory: Electronic City</li><li><a href="tel:+919902925913">+91 99029 25913</a></li><li><a href="tel:+916200379582">+91 62003 79582</a></li><li><a href="mailto:cansaiinteriors@gmail.com">cansaiinteriors@gmail.com</a></li></ul></div>
  </div>
  <div class="foot__base"><p>© Cansai Interiors, Bengaluru. 3D rooms on this site are concept designs made in code.</p><p>Project photos by Cansai Interiors. Hero and mood videos from Pexels.</p></div>
</footer>'''

def h2(t, cls=''): return f'<h2 class="h2 {cls}" data-split>{t}</h2>'
def swatches(k): return '<span class="sw">' + ''.join(f'<i style="--c:{c}"></i>' for c in STYLES[k]['sw']) + '</span>'
def faq(items): return '<div class="faq">' + ''.join(f'<details><summary><span>{q}</span><i></i></summary><div><p>{a}</p></div></details>' for q, a in items) + '</div>'
FAQ = [
  ('How much will my interiors cost?', 'It depends on the size of your home, the units you need and the finishes you pick. Once the design is frozen, we prepare a detailed quotation, so you know exactly what you are paying for.'),
  ('Where is everything made?', 'In our own factory in Electronic City, Bengaluru, on European woodworking machines. That keeps the quality consistent and the price economical.'),
  ('Will I see the design before you start?', 'Yes. We share 2D drawings with exact measurements, 3D views and, if you like, realistic rendered views. Production starts only after you approve.'),
  ('Do you do the full home?', 'Yes. We take up complete turnkey projects, from design to execution, including plumbing, electrical and painting.'),
  ('Do you install appliances and fittings?', 'Yes. Hob and chimney installation, core cutting, bathroom fittings and curtain rods can all be part of the job.'),
  ('Can I visit you?', 'Yes. Our showroom is in New Thippasandra and our factory is in Electronic City. Call or WhatsApp us before you come so the right person is there.'),
]

def plan3d():
    # CSS 3D floor plan: lines draw, the plan tilts into 3D and the walls rise
    W = [(0, 0, 360, 0), (0, 0, 0, 240), (180, 0, 180, 90), (180, 140, 180, 240), (0, 120, 110, 120), (150, 120, 260, 120), (300, 120, 360, 120)]
    walls = ''.join(f'<i class="pw" style="--x:{x1}px;--y:{y1}px;--l:{max(abs(x2-x1),abs(y2-y1))}px;--r:{0 if y1==y2 else 90}deg"></i>' for x1, y1, x2, y2 in W)
    lows = ''.join(f'<i class="pw pw--low" style="--x:{x1}px;--y:{y1}px;--l:{max(abs(x2-x1),abs(y2-y1))}px;--r:{0 if y1==y2 else 90}deg"></i>' for x1, y1, x2, y2 in [(0, 240, 360, 240), (360, 0, 360, 240)])
    furn = '<b class="pf" style="--x:40px;--y:24px;--w:90px;--d:34px;--h:22px"></b><b class="pf pf--a" style="--x:60px;--y:70px;--w:50px;--d:30px;--h:10px"></b><b class="pf" style="--x:210px;--y:14px;--w:130px;--d:26px;--h:30px"></b><b class="pf pf--a" style="--x:230px;--y:60px;--w:90px;--d:34px;--h:30px"></b><b class="pf" style="--x:20px;--y:150px;--w:80px;--d:70px;--h:16px"></b><b class="pf pf--a" style="--x:240px;--y:150px;--w:90px;--d:38px;--h:26px"></b>'
    return f'<div class="plan" aria-hidden="true"><div class="plan__floor"><span class="plan__grid"></span><span class="plan__fill"></span>{walls}{lows}{furn}<span class="plan__lbl" style="left:60px;top:100px">Living</span><span class="plan__lbl" style="left:240px;top:100px">Kitchen</span><span class="plan__lbl" style="left:40px;top:225px">Bedroom</span><span class="plan__lbl" style="left:240px;top:225px">Study</span></div></div>'

MAPS = [('Showroom', 'No 22/2, 4th Floor, New Thippasandra Main Rd, opp. Indian Post Office, HAL 3rd Stage, Bengaluru 560075', 'New Thippasandra Main Road, HAL 3rd Stage, Bengaluru 560075', 'https://maps.app.goo.gl/Snn6Urq5nFiLovJ48'),
        ('Factory', 'No. 17, 1st Cross, Konappana Agrahara, Electronic City Post, Hosur Rd, Bengaluru 560100', 'Konappana Agrahara, Electronic City, Bengaluru 560100', 'https://maps.app.goo.gl/QfyeamMJ86DtjvUg9')]
def visit():
    import urllib.parse as U
    cards = ''.join(f'''<article class="vmap"><div class="vmap__map"><iframe title="Map: Cansai Interiors {n.lower()}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q={U.quote(q)}&amp;z=15&amp;output=embed"></iframe></div>
      <div class="vmap__b"><p class="eyebrow">{n}</p><p class="vmap__a">{a}</p><a class="lnk" href="{u}" target="_blank" rel="noopener">Open in Google Maps {ARR}</a></div></article>''' for n, a, q, u in MAPS)
    return f'''<section class="sec wrap visit" id="visit">
  <div class="sh sh--row"><div><p class="eyebrow">Visit us</p>{h2('Come see it <em>for real.</em>')}</div><p class="sh__p">See finishes at our showroom, or watch your units being made at our factory. Mon to Sat, 9 a.m. to 7 p.m. Call before you come.</p></div>
  <div class="vmaps">{cards}</div>
</section>'''

# ---------------- home ----------------
def home():
    chips = ''.join(f'<a href="{u}">{n}</a>' for n, u in CHIPS)
    tour = ''
    for i, (k, n, line, txt, tips) in enumerate(ROOMS):
        tour += f'''<article class="tstop" data-room="{k}">
      <p class="tstop__no">0{i+1}<span>/04</span></p><h3>{n}</h3><p class="tstop__line">{line}</p><p>{txt}</p>
      <a class="lnk" href="rooms.html#{k}">Explore the {n.lower()} {ARR}</a></article>'''
    styles = ''
    for k in ORDER:
        s = STYLES[k]
        styles += f'''<a class="sset" href="styles.html#{k}" data-style="{k}">
      <span class="sset__img">{img("living-" + k, s["name"] + " living room concept")}<span class="sset__k">{img("kitchen-" + k, "")}</span><span class="sset__b">{img("bedroom-" + k, "")}</span></span>
      <span class="sset__body"><b>{s["name"]}</b><span>{s["line"]}</span>{swatches(k)}<span class="lnk">See it in 3D {ARR}</span></span></a>'''
    svc = ''.join(f'<a class="svc" href="process.html#services"><span class="svc__img">{ph(r, n, sizes="(max-width:560px) 92vw, (max-width:900px) 46vw, 30vw")}</span><b>{n}</b><span>{t}</span></a>' for n, t, r in SERVICES)
    steps = [('Understand your needs', 'We study how you live and what your home needs, and spot what can be better.'), ('Design in 2D and 3D', 'Measured 2D drawings, 3D views and realistic renders of every unit.'), ('Approve and quote', 'You freeze the design, then we prepare a clear quotation.'), ('Made in our factory', 'Production starts in our Electronic City factory on European machines.'), ('Installed by our team', 'Our experienced staff install everything, to your full satisfaction.')]
    st = ''.join(f'<li><b>0{i+1}</b><h3>{a}</h3><p>{b}</p></li>' for i, (a, b) in enumerate(steps))
    gal = ''.join(f'<figure class="gal__it">{img(r, alt)}<figcaption>{alt}</figcaption></figure>' for r, alt in [('living-japandi', 'Japandi living room'), ('kitchen-indian', 'Indian modern kitchen'), ('bedroom-scandi', 'Nordic bedroom'), ('study-industrial', 'Urban loft study'), ('living-indian-night' if False else 'living-scandi', 'Nordic living room'), ('kitchen-industrial', 'Urban loft kitchen'), ('bedroom-indian', 'Indian modern bedroom'), ('study-japandi', 'Japandi study')])
    style_btns = ''.join(f'<button type="button" data-style="{k}" aria-pressed="{"true" if k=="scandi" else "false"}">{swatches(k)}<span>{STYLES[k]["name"]}</span></button>' for k in ORDER)
    reel = [('Living', 'l1', 'p1'), ('Lounge', 'l2', 'p2'), ('Dining', 'l3', 'p3'), ('TV wall', 'l4', 'p4')]
    vids = ''.join(f'<video class="vh__v" data-l="video/h/{l}.mp4" data-p="video/h/{p_}.mp4" data-lp="video/h/{l}.jpg" data-pp="video/h/{p_}.jpg" muted playsinline preload="none"></video>' for n, l, p_ in reel)
    segs = ''.join(f'<button type="button" class="vh__seg" aria-label="Show {n}"><i></i><span>{n}</span></button>' for n, l, p_ in reel)
    body = f'''<section class="vh" id="vh">
  <div class="vh__media">{vids}</div>
  <div class="vh__shade"></div>
  <div class="vh__in wrap">
    <p class="eyebrow vh__eye">Factory-made interiors · Bengaluru</p>
    <h1 class="vh__h" data-split>Home interiors, <em>factory made.</em></h1>
    <p class="vh__p">Kitchens, wardrobes and full homes, designed in 3D and made in our own Bengaluru factory.</p>
    <div class="vh__cta"><a class="btn btn--light" href="contact.html">Get a quote</a><a class="btn btn--glass" href="#tour">Walk<span class="vh__x"> through</span> in 3D {ARR}</a></div>
  </div>
  <div class="vh__bar wrap"><div class="vh__segs">{segs}</div><p class="vh__credit">Inspiration footage from Pexels</p></div>
</section>
<nav class="chips" aria-label="Browse ideas"><button class="chips__b chips__b--l" type="button" aria-label="Scroll left">‹</button><div class="chips__row">{chips}</div><button class="chips__b chips__b--r" type="button" aria-label="Scroll right">›</button></nav>
<div class="tourhead wrap"><p class="eyebrow">Walk through in 3D</p><h2 class="h2" data-split>Scroll, and the home <em>builds itself.</em></h2></div>
<section class="tour" id="tour">
  <div class="tour__pin">
    <div class="stage" id="stage">
      <canvas class="stage__c" data-engine="tour"></canvas>
      <div class="hots" aria-hidden="true"></div>
      <div class="stage__bar">
        <div class="stylebar" role="group" aria-label="Change the style">{style_btns}</div>
      </div>
      <button class="daynight" type="button" aria-pressed="false" aria-label="Switch day or night"><span class="dn__d">{SUN}</span><span class="dn__n">{MOON}</span></button>
      <p class="stage__hint">Scroll to walk through the home</p>
      <div class="tour__stops">{tour}</div>
      <div class="tour__prog"><i></i></div>
    </div>
  </div>
</section>
<section class="sec wrap">
  <div class="sh sh--row"><div><p class="eyebrow">Style sets</p>{h2('Four looks, <em>one home.</em>')}</div><p class="sh__p">Pick a starting point. Every style is a full set of materials, colours and furniture, and you can mix them.</p></div>
  <div class="ssets" data-drag>{styles}</div>
</section>
<section class="vband">
  <div class="vband__media">{vid("v-lounge")}</div>
  <div class="vband__txt wrap"><p class="eyebrow">Economical, not ordinary</p><h2 class="h2" data-split>Factory precision, <em>at a fair price.</em></h2><p>Panels are cut and edge-banded on European machines in our own factory, so shutters stay straight, edges stay sealed and you skip the middleman.</p></div>
</section>
<section class="sec wrap">
  <div class="sh sh--row"><div><p class="eyebrow">What we do</p>{h2('From one wardrobe to <em>the whole home.</em>')}</div><a class="lnk" href="process.html#services">All services {ARR}</a></div>
  <div class="svcs">{svc}</div>
</section>
<section class="build">
  <div class="wrap build__in">
    <div class="build__txt"><p class="eyebrow">How we work</p>{h2('From a line on paper <em>to your front door.</em>')}<ol class="steps">{st}</ol><a class="btn btn--light" href="process.html">See the full process {ARR}</a></div>
    <div class="build__art">{plan3d()}</div>
  </div>
</section>
<section class="sec">
  <div class="wrap sh sh--row"><div><p class="eyebrow">Concept renders</p>{h2('Rooms we have <em>imagined.</em>')}</div><a class="lnk" href="work.html">See all {ARR}</a></div>
  <div class="gal" data-drag><div class="gal__row">{gal}</div></div>
</section>
<section class="sec wrap">
  <div class="sh sh--row"><div><p class="eyebrow">Recent work</p>{h2('Real homes, <em>made by us.</em>')}</div><p class="sh__p">Kitchens, wardrobes, TV units and pooja units we have designed, made in our factory and installed.</p></div>
  <div class="mosaic">
    <figure class="mo mo--a">{ph("c-wardstudy", "Grey wardrobe with a lit study desk, made by Cansai Interiors", sizes="(max-width:760px) 92vw, 50vw")}<figcaption>Wardrobe with study desk</figcaption></figure>
    <figure class="mo mo--v">{ph("c-kit-blue", "Blue high-gloss modular kitchen with black counters", sizes="(max-width:760px) 46vw, 25vw")}<figcaption>High-gloss kitchen</figcaption></figure>
    <figure class="mo">{ph("c-pooja", "Carved teak pooja unit with brass bells", sizes="(max-width:760px) 46vw, 25vw")}<figcaption>Teak pooja unit</figcaption></figure>
    <figure class="mo">{ph("c-desk", "Wooden desk with sage drawers and cane panel", sizes="(max-width:760px) 46vw, 25vw")}<figcaption>Cane and sage desk</figcaption></figure>
    <figure class="mo mo--v">{ph("c-tv", "TV wall with fluted wood panel and display shelves", sizes="(max-width:760px) 46vw, 25vw")}<figcaption>Fluted TV wall</figcaption></figure>
    <figure class="mo mo--a">{ph("c-factory", "Cansai Interiors team working on an edge-banding machine in the factory", sizes="(max-width:760px) 92vw, 50vw")}<figcaption>Inside our factory</figcaption></figure>
  </div>
</section>
<section class="sec wrap planteaser">
  <a class="pt" href="planner.html">
    <span class="pt__img">{img("overview-indian-night", "The 3D planner at night")}</span>
    <span class="pt__body"><span class="eyebrow">3D planner</span><b>Play with your home <em>in 3D.</em></b><span>Change the style, the walls, the floor and the light. When you love it, send it to us on WhatsApp.</span><span class="btn btn--ink">Open the planner {ARR}</span></span>
  </a>
</section>
<section class="sec wrap">
  <div class="sh"><p class="eyebrow">Questions</p>{h2('Good <em>to know.</em>')}</div>
  {faq(FAQ)}
</section>
{visit()}'''
    return shell('index', 'Cansai Interiors · Factory-made home interiors, Bengaluru', 'Modular kitchens, wardrobes and turnkey home interiors, designed in 3D and made in our Bengaluru factory.', body)

RPH = {'living': ('c-tv', 'liv-rattan'), 'kitchen': ('c-kit-teal', 'c-kit-blue'), 'bedroom': ('c-ward-cane', 'c-wardstudy'), 'study': ('c-desk', 'off-shelves')}
def rooms():
    secs = ''
    for i, (k, n, line, txt, tips) in enumerate(ROOMS):
        hs = ''.join(f'<li><b>{t}</b><span>{d}</span></li>' for t, d in tips)
        secs += f'''<section class="rs" id="{k}" data-room="{k}">
      <p class="eyebrow">0{i+1} · {n}</p><h2 class="h2" data-split>{line}</h2><p class="lead">{txt}</p>
      <h3 class="rs__h">Good to know</h3><ul class="tips">{hs}</ul>
      <div class="rs__imgs">{ph(RPH[k][0], n + " work", sizes="(max-width:900px) 46vw, 22vw")}{ph(RPH[k][1], n + " work", sizes="(max-width:900px) 46vw, 22vw")}</div>
      <a class="lnk" href="{wa("Hi Cansai Interiors! I'd like help with my " + n.lower() + ".")}" target="_blank" rel="noopener">Plan my {n.lower()} {ARR}</a>
    </section>'''
    more = [('Pooja units', 'Carved wood, glass doors and brass bells, in compact units or full pooja rooms.'), ('Wardrobes', 'Conventional or sliding doors, with lofts, drawers and hanging space where you need it.'), ('Crockery units', 'Glass-fronted showcases and crockery units for the dining area.'), ('Dressing tables', 'Mirrors, drawers and lighting in a compact footprint.'), ('Storage units', 'Shoe racks, lofts and utility storage that use every inch.'), ('Loose furniture', 'Cots, corner tables and desks, made to your size.')]
    m = ''.join(f'<li><b>{a}</b><p>{b}</p></li>' for a, b in more)
    body = f'''<section class="pghead wrap"><p class="crumb"><a href="index.html">Home</a> / Rooms</p><h1 class="pg__h" data-split>Room by <em>room.</em></h1><p class="lead">Scroll through the home. Each room comes with the rules of thumb we design by.</p></section>
<div class="split wrap">
  <div class="split__txt">{secs}</div>
  <div class="split__art"><div class="split__stick"><div class="stage stage--side"><canvas class="stage__c" data-engine="rooms"></canvas><div class="hots" aria-hidden="true"></div><div class="stage__bar stage__bar--min"><button class="daynight" type="button" aria-pressed="false" aria-label="Switch day or night"><span class="dn__d">{SUN}</span><span class="dn__n">{MOON}</span></button></div></div></div></div>
</div>
<section class="sec wrap"><div class="sh"><p class="eyebrow">And everything else</p>{h2('More rooms <em>we design.</em>')}</div><ul class="more">{m}</ul></section>'''
    return shell('rooms', 'Rooms · Cansai Interiors', 'Living rooms, kitchens, bedrooms and studies, designed in 3D.', body)

def styles():
    tabs = ''.join(f'<button type="button" role="tab" data-style="{k}" aria-selected="{"true" if k=="scandi" else "false"}">{swatches(k)}<span>{STYLES[k]["name"]}</span></button>' for k in ORDER)
    panes = ''.join(f'''<div class="spane" data-style="{k}"{"" if k=="scandi" else " hidden"}><h2 class="spane__h">{STYLES[k]["name"]}</h2><p class="lead">{STYLES[k]["line"]}</p>
      <h3>Palette</h3><div class="pal">{"".join(f'<i style="--c:{c}"><span>{c}</span></i>' for c in STYLES[k]["sw"])}</div>
      <h3>Materials</h3><ul class="mats">{"".join(f"<li>{x}</li>" for x in STYLES[k]["mats"])}</ul>
      <h3>Best for</h3><p>{STYLES[k]["best"]}</p>
      <a class="btn btn--ink" href="{wa("Hi Cansai Interiors! I love the " + STYLES[k]["name"] + " style. Can we talk?")}" target="_blank" rel="noopener">I want this style</a></div>''' for k in ORDER)
    views = ''.join(f'<button type="button" data-view="{v}">{n}</button>' for v, n in [('overview', 'Whole home'), ('living', 'Living'), ('kitchen', 'Kitchen'), ('bedroom', 'Bedroom'), ('study', 'Study')])
    body = f'''<section class="lab">
  <div class="lab__stage stage"><canvas class="stage__c" data-engine="styles"></canvas>
    <div class="lab__views" role="group" aria-label="Choose a view">{views}</div>
    <div class="stage__bar stage__bar--min"><button class="daynight" type="button" aria-pressed="false" aria-label="Switch day or night"><span class="dn__d">{SUN}</span><span class="dn__n">{MOON}</span></button></div>
    <p class="stage__hint">Drag to turn the home</p>
  </div>
  <div class="lab__panel">
    <p class="crumb"><a href="index.html">Home</a> / Styles</p>
    <h1 class="pg__h pg__h--sm" data-split>The style <em>lab.</em></h1>
    <div class="stabs" role="tablist">{tabs}</div>
    {panes}
  </div>
</section>'''
    return shell('styles', 'Styles · Cansai Interiors', 'Nordic calm, Indian modern, Japandi and urban loft, shown live in 3D.', body)

def planner():
    walls = ['#f2eee8', '#ece3d3', '#dfe5df', '#d9e2ea', '#efd9cc', '#d6d3ce', '#b8552f', '#2f4a6b', '#3e3a35']
    floors = [('#caa47a', 'Light oak'), ('#b79e7f', 'Ash'), ('#8a5a33', 'Teak'), ('#6b5a4a', 'Smoked oak'), ('#5a4535', 'Walnut')]
    fabrics = [('#e4ded3', 'Oatmeal'), ('#8fa39a', 'Sage'), ('#2f4a6b', 'Indigo'), ('#d9a441', 'Mustard'), ('#7a4e35', 'Cognac'), ('#3e3a35', 'Charcoal')]
    accents = [('#d6dfdb', 'Mist'), ('#b8552f', 'Terracotta'), ('#cbc2b3', 'Stone'), ('#3b3f42', 'Graphite'), ('#c9a96e', 'Ochre')]
    def sw(role, items, label):
        return f'<div class="opt"><h3>{label}</h3><div class="swl" role="group" aria-label="{label}">' + ''.join(f'<button type="button" data-role="{role}" data-c="{c}" style="--c:{c}" aria-label="{n}" title="{n}"></button>' for c, n in items) + '</div></div>'
    base = ''.join(f'<button type="button" data-style="{k}" aria-pressed="{"true" if k=="scandi" else "false"}">{swatches(k)}<span>{STYLES[k]["name"]}</span></button>' for k in ORDER)
    views = ''.join(f'<button type="button" data-view="{v}">{n}</button>' for v, n in [('overview', 'Whole home'), ('living', 'Living'), ('kitchen', 'Kitchen'), ('bedroom', 'Bedroom'), ('study', 'Study')])
    body = f'''<section class="plnr">
  <div class="plnr__stage stage"><canvas class="stage__c" data-engine="planner"></canvas><div class="lab__views" role="group" aria-label="Choose a view">{views}</div><p class="stage__hint">Drag to turn, pinch or scroll to zoom</p></div>
  <aside class="plnr__panel">
    <p class="crumb"><a href="index.html">Home</a> / 3D planner</p>
    <h1 class="pg__h pg__h--sm">Your home, <em>your way.</em></h1>
    <div class="opt"><h3>Start from a style</h3><div class="stabs stabs--sm" role="group">{base}</div></div>
    {sw("wall", [(c, c) for c in walls], "Walls")}
    {sw("accent", accents, "Feature wall")}
    {sw("floor", floors, "Floor")}
    {sw("fabric", fabrics, "Sofa and bed fabric")}
    <div class="opt"><h3>Light</h3><div class="lightrow"><button class="daynight" type="button" aria-pressed="false" aria-label="Switch day or night"><span class="dn__d">{SUN}</span><span class="dn__n">{MOON}</span></button><label class="warm"><span>Cool</span><input type="range" min="0" max="100" value="50" aria-label="Light warmth"><span>Warm</span></label></div></div>
    <div class="plnr__go"><button class="btn btn--line" type="button" id="snap">Save as image</button><button class="btn btn--wa" type="button" id="sendDesign">{WAI}<span>Send to a designer</span></button></div>
    <p class="plnr__note">Your picks go into the WhatsApp message, so the designer sees exactly what you liked.</p>
  </aside>
</section>'''
    return shell('planner', '3D planner · Cansai Interiors', 'Change the style, walls, floor, fabric and light of a home in 3D.', body)

def work():
    items = [(f'{v}-{s}', f'{n} · {STYLES[s]["name"]}', v, s) for v, n in [('living', 'Living room'), ('kitchen', 'Kitchen'), ('bedroom', 'Bedroom'), ('study', 'Study'), ('overview', 'Whole home')] for s in ORDER]
    items += [('overview-indian-night', 'Whole home at night · Indian modern', 'overview', 'indian'), ('living-japandi-night', 'Living room at night · Japandi', 'living', 'japandi'), ('bedroom-indian-night', 'Bedroom at night · Indian modern', 'bedroom', 'indian'), ('kitchen-industrial-night', 'Kitchen at night · Urban loft', 'kitchen', 'industrial')]
    f1 = '<button type="button" data-f="all" aria-pressed="true">All rooms</button>' + ''.join(f'<button type="button" data-f="{v}" aria-pressed="false">{n}</button>' for v, n in [('living', 'Living'), ('kitchen', 'Kitchen'), ('bedroom', 'Bedroom'), ('study', 'Study'), ('overview', 'Whole home')])
    f2 = '<button type="button" data-g="all" aria-pressed="true">All styles</button>' + ''.join(f'<button type="button" data-g="{k}" aria-pressed="false">{STYLES[k]["name"]}</button>' for k in ORDER)
    g = ''.join(f'<figure class="wk" data-room="{v}" data-style="{s}"><button type="button" class="wk__b" data-full="img/r/{r}-1600.jpg" aria-label="Open {E(a)}">{img(r, a)}</button><figcaption>{a}</figcaption></figure>' for r, a, v, s in items)
    body = f'''<section class="pghead wrap"><p class="crumb"><a href="index.html">Home</a> / Our work</p><h1 class="pg__h" data-split>Concept <em>renders.</em></h1><p class="lead">Every image here is rendered from the 3D planner on this site. These are concept designs, not photos of finished homes. For real projects, see Recent work on the home page or ask us on WhatsApp.</p>
  <div class="tabs" role="group" aria-label="Filter by room">{f1}</div><div class="tabs tabs--sm" role="group" aria-label="Filter by style">{f2}</div></section>
<section class="wrap"><div class="works">{g}</div></section>
<div class="lb" id="lb" hidden><img alt=""><p></p><button type="button" class="lb__x" aria-label="Close">Close</button></div>'''
    return shell('work', 'Concept renders · Cansai Interiors', 'Concept renders of living rooms, kitchens, bedrooms and studies in four styles.', body)

def process():
    steps = [('Understand your needs', 'We study and analyse what you need from your home and how your family uses it.', 'Step 1'),
             ('Spot what can be better', 'We look at your existing interiors and identify what can be improved.', 'Step 2'),
             ('Design in 2D and 3D', 'Measured 2D drawings, 3D views and, if you want, realistic renders.', 'Step 3'),
             ('Freeze the design', 'You approve the final design. Nothing is made until you are happy.', 'Step 4'),
             ('Quotation', 'We prepare a clear quotation for the approved design.', 'Step 5'),
             ('Made in our factory', 'Once approved, production starts in our Electronic City factory on European machines.', 'Step 6'),
             ('Installation', 'Our experienced staff install everything, to your full satisfaction.', 'Step 7')]
    st = ''.join(f'<li><span class="tl__dot"></span><p class="tl__when">{w}</p><h3>{a}</h3><p>{b}</p></li>' for a, b, w in steps)
    svc = ''.join(f'<article class="svc svc--row"><span class="svc__img">{ph(r, n, sizes="(max-width:900px) 40vw, 20vw")}</span><div><b>{n}</b><span>{t}</span></div></article>' for n, t, r in SERVICES)
    incl = ['Design in 2D, 3D and rendered views', 'Modular and traditional kitchens', 'Wardrobes, regular and sliding', 'Entertainment and TV units', 'Dressing tables and storage units', 'Loose furniture like cots and corner tables', 'Hob and chimney installation, core cutting', 'Bathroom fittings and curtain rods', 'Plumbing, electrical and painting']
    body = f'''<section class="pghead wrap"><p class="crumb"><a href="index.html">Home</a> / How we work</p><h1 class="pg__h" data-split>Designed with you, <em>made by us.</em></h1><p class="lead">Seven clear steps, from understanding your needs to installation by our own team.</p></section>
<section class="wrap proc"><ol class="tl">{st}</ol><div class="proc__art">{plan3d()}</div></section>
<section class="vband vband--soft">
  <div class="vband__media">{vid("v-team")}</div>
  <div class="vband__txt wrap"><p class="eyebrow">Design, together</p><h2 class="h2" data-split>You approve <em>every detail.</em></h2><p>Finishes on the table, the design on screen and your family around it. Production starts only after the design is frozen.</p></div>
</section>
<section class="sec wrap"><div class="sh sh--row"><div><p class="eyebrow">Design services</p>{h2('See it <em>before it is made.</em>')}</div><p class="sh__p">Rendered: a realistic 3D view. 2D: drawings with detailed measurements. 3D: views with basic snapshots. All from a real Cansai kitchen project.</p></div>
  <div class="studio">{ph("c-render", "Rendered 3D view of a teal modular kitchen", sizes="(max-width:760px) 92vw, 50vw")}{ph("c-2d", "2D kitchen elevation drawing with measurements", sizes="(max-width:760px) 46vw, 25vw")}{ph("c-3d", "3D view of the same kitchen design", sizes="(max-width:760px) 46vw, 25vw")}</div>
</section>
<section class="sec wrap" id="story"><div class="sh sh--row"><div><p class="eyebrow">Our story</p>{h2('It started with <em>a wooden stool.</em>')}</div><p class="sh__p">In 1995, a wooden stool was made with a chisel and a mallet, inspired by a grandfather's toolbox. Years in the woodworking-machinery and modular-furniture industry followed. Cansai Interiors was then started with partner Rajesh, a third-generation carpenter who began at 17 and has worked with architects and firms across Delhi, Haryana, Mumbai, Kolkata, Chennai and Bengaluru.</p></div>
  <div class="ctph" style="padding-top:0">{ph("c-factory", "The Cansai Interiors team at the edge-banding machine", sizes="(max-width:760px) 92vw, 50vw")}{ph("c-kit-teal", "Teal modular kitchen with black granite counters", sizes="(max-width:760px) 92vw, 50vw")}</div>
</section>
<section class="sec wrap" id="services"><div class="sh"><p class="eyebrow">Services</p>{h2('What we <em>design and build.</em>')}</div><div class="svcl">{svc}</div></section>
<section class="build build--soft"><div class="wrap incl"><div><p class="eyebrow">Included</p>{h2('Everything in <em>one plan.</em>')}</div><ul class="incl__l">{"".join(f"<li>{x}</li>" for x in incl)}</ul></div></section>
<section class="sec wrap"><div class="sh"><p class="eyebrow">Questions</p>{h2('Before you <em>start.</em>')}</div>{faq(FAQ)}</section>'''
    return shell('process', 'How we work · Cansai Interiors', 'Our seven-step process, our story and the services we offer.', body)

def contact():
    rooms_ = ['Full home', 'Modular kitchen', 'Wardrobes', 'TV unit', 'Pooja unit', 'Crockery unit', 'Study', 'Loose furniture']
    homes = ['1 BHK', '2 BHK', '3 BHK', '4 BHK+', 'Villa']
    when = ['As soon as possible', 'In 1 to 3 months', 'Just exploring']
    def chips(name, items, multi):
        return f'<div class="cq" data-q="{name}" data-multi="{1 if multi else 0}">' + ''.join(f'<button type="button" aria-pressed="false">{x}</button>' for x in items) + '</div>'
    sty = ''.join(f'<button type="button" aria-pressed="false" data-v="{STYLES[k]["name"]}">{swatches(k)}<span>{STYLES[k]["name"]}</span></button>' for k in ORDER)
    body = f'''<section class="ct wrap">
  <div class="ct__l"><p class="crumb"><a href="index.html">Home</a> / Contact</p><h1 class="pg__h" data-split>Let's talk <em>about your home.</em></h1><p class="lead">Tap a few answers and send them on WhatsApp. We reply with next steps and a time to visit.</p>
    <ul class="ct__info"><li><span>Showroom</span><b>New Thippasandra, Bengaluru</b></li><li><span>Factory</span><b>Electronic City, Bengaluru</b></li><li><span>Hours</span><b>Mon to Sat, 9 a.m. to 7 p.m.</b></li><li><span>Call</span><b><a href="tel:+919902925913">+91 99029 25913</a> · <a href="tel:+916200379582">+91 62003 79582</a></b></li><li><span>Email</span><b><a href="mailto:cansaiinteriors@gmail.com">cansaiinteriors@gmail.com</a></b></li></ul></div>
  <div class="ct__r">
    <div class="q"><h3>What are we designing?</h3>{chips("rooms", rooms_, True)}</div>
    <div class="q"><h3>Your home</h3>{chips("home", homes, False)}</div>
    <div class="q"><h3>Styles you like</h3><div class="cq cq--sty" data-q="style" data-multi="1">{sty}</div></div>
    <div class="q"><h3>When</h3>{chips("when", when, False)}</div>
    <button class="btn btn--wa btn--big" type="button" id="sendBrief">{WAI}<span>Send on WhatsApp</span></button>
    <p class="ct__note">Nothing is stored on this website. Your answers only go into the WhatsApp message.</p>
  </div>
</section>
<section class="wrap ctph">{ph("c-wardstudy", "Grey wardrobe with a lit study desk", sizes="(max-width:760px) 92vw, 50vw")}{ph("c-factory", "The Cansai Interiors factory", sizes="(max-width:760px) 92vw, 50vw")}</section>
{visit()}'''
    return shell('contact', 'Contact · Cansai Interiors', 'Get a quote for modular kitchens, wardrobes and home interiors in Bengaluru.', body)

pages = {'index': home, 'rooms': rooms, 'styles': styles, 'planner': planner, 'work': work, 'process': process, 'contact': contact}
for k, f in pages.items(): open(P + k + '.html', 'w').write(f())
open(P + 'favicon.svg', 'w').write(MARK.replace('currentColor', '#1f5fbf').replace('<svg class="mark" ', '<svg xmlns="http://www.w3.org/2000/svg" '))
print('ok')
