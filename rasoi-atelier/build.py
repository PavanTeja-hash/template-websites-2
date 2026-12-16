#!/usr/bin/env python3
"""Builds public/*.html from src/*.html. Each src file: meta lines, a line with ---, then the <main>."""
import pathlib, re
ROOT = pathlib.Path(__file__).parent
V = "6"
NAV_ITEMS = [("collections", "Kitchens"), ("studio", "Design in 3D"), ("materials", "Materials"), ("process", "How it works"), ("projects", "Our work")]

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#15110e">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="css/site.css?v={V}">
<script>try{{document.documentElement.dataset.theme=localStorage.getItem("ra-theme")||"ivory"}}catch(e){{document.documentElement.dataset.theme="ivory"}}</script>
<script>try{{var s=sessionStorage,h=document.documentElement;if(s.getItem("ra-tr"))h.classList.add("tr-on");else if(!s.getItem("ra-seen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)h.classList.add("tr-on","is-intro")}}catch(e){{}}</script>
<script type="importmap">{{"imports":{{"three":"./vendor/three/three.module.min.js","three/addons/":"./vendor/three/addons/"}}}}</script>
</head>
<body class="{body}" data-page="{key}">
<div class="shutters" id="shutters" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><b>Rasoi <em>Atelier</em></b></div>
<div class="intro" id="intro" aria-hidden="true"><div class="intro__in"><p class="intro__word"><span>R</span><span>a</span><span>s</span><span>o</span><span>i</span><span>&nbsp;</span><em><span>A</span><span>t</span><span>e</span><span>l</span><span>i</span><span>e</span><span>r</span></em></p><div class="intro__line"></div><div class="intro__meta"><span>Modular kitchens</span><span id="introPct">000</span></div></div></div>
"""

def nav(key):
    cur = ' aria-current="page"'
    links = "".join(f'<a href="{k}.html"{cur if k == key else ""}>{t}</a>' for k, t in NAV_ITEMS)
    mlinks = "".join(f'<a href="{k}.html"><span>0{i+1}</span>{t}</a>' for i, (k, t) in enumerate(NAV_ITEMS))
    return f"""<header class="nav" id="nav">
  <a class="nav__brand" href="index.html" aria-label="Rasoi Atelier home">Rasoi <em>Atelier</em></a>
  <nav class="nav__links" aria-label="Main">{links}</nav>
  <a class="nav__cta" href="contact.html">Book a visit</a>
  <button class="nav__burger" id="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button>
</header>
<div class="menu" id="menu" aria-hidden="true">
  <nav>{mlinks}<a href="contact.html"><span>06</span>Book a visit</a></nav>
  <button class="btn btn--light" data-guide style="align-self:flex-start">Not sure where to start? Find your kitchen</button>
  <p class="menu__foot">Studios in Mumbai, Bengaluru, Hyderabad and New Delhi<br><a href="tel:+919000000000">090000 00000</a></p>
</div>
"""

FOOT = """<footer class="foot">
  <div class="foot__top">
    <p class="foot__say">Every kitchen starts with a cup of chai at the studio. <a href="contact.html">Book yours.</a></p>
    <div class="foot__cols">
      <div><h4>Explore</h4><a href="collections.html">Kitchens</a><a href="studio.html">Design in 3D</a><a href="materials.html">Materials</a><a href="process.html">How it works</a><a href="projects.html">Our work</a><a href="#" data-guide>Find your kitchen</a></div>
      <div><h4>Studios</h4><p>Worli, Mumbai</p><p>Indiranagar, Bengaluru</p><p>Jubilee Hills, Hyderabad</p><p>Mehrauli, New Delhi</p></div>
      <div><h4>Talk to us</h4><a href="tel:+919000000000">090000 00000</a><a href="https://wa.me/919000000000" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:studio@rasoiatelier.in">studio@rasoiatelier.in</a></div>
    </div>
  </div>
  <p class="foot__word" aria-hidden="true">Rasoi <em>Atelier</em></p>
  <div class="foot__base"><span>Rasoi Atelier, a template site. Photos from Unsplash, films from Mixkit.</span><button class="totop" data-top>Back to top ↑</button></div>
</footer>
<a class="wa" href="https://wa.me/919000000000?text=Hello%20Rasoi%20Atelier%2C%20I%20would%20like%20to%20plan%20a%20kitchen." target="_blank" rel="noopener" aria-label="WhatsApp">WhatsApp</a>
<script src="vendor/gsap.min.js"></script>
<script src="vendor/ScrollTrigger.min.js"></script>
<script src="vendor/lenis.min.js"></script>
<script src="js/common.js?v={V}"></script>
{scripts}
</body>
</html>
"""

def U(pid, w):
    return f"https://images.unsplash.com/photo-{pid}?auto=format&fit=crop&w={w}&q=80"
def S(pid):
    return ", ".join(f"{U(pid, w)} {w}w" for w in (640, 1000, 1500, 2200))

COLL = [
  ("noor", "Noor", "Ivory lacquer", "#ebe4d6", "1556911220-bff31c812dba", "1610276173132-c47d148ab626", "statuario", "brass",
   "Noor means light. Deep ivory lacquer, sprayed in seven coats and hand polished, with Statuario tops and brushed brass. A kitchen that makes a north facing flat feel like morning.",
   [("Shutter", "PU lacquer, 7 coats, high sheen"), ("Counter", "Statuario marble, 20 mm"), ("Handle", "Brushed brass bar"), ("Best for", "Open plans and bright rooms")]),
  ("van", "Van", "Sage matte", "#7c8a76", "1770989231010-c736f3aeffd2", "1535230387253-9cd5be991a86", "quartz", "knob",
   "Van is the green of a banyan in the monsoon. A soft touch matte that hides fingerprints, paired with warm quartz and turned brass knobs.",
   [("Shutter", "Anti fingerprint matte laminate"), ("Counter", "Kashmir quartz, 15 mm"), ("Handle", "Turned brass knob"), ("Best for", "Family kitchens that work hard")]),
  ("dhoop", "Dhoop", "Natural oak veneer", "#c49a6c", "1759239572496-4ec13e7643d6", "1593136573819-c3b57b8caf29", "statuario", "gola",
   "Dhoop is afternoon sun on wood. Book matched oak veneer, oiled not lacquered, so the grain stays soft under the hand. Handleless, quiet, warm.",
   [("Shutter", "Natural oak veneer, oil finish"), ("Counter", "Statuario marble, 20 mm"), ("Handle", "Handleless gola channel"), ("Best for", "Minimal homes, villas")]),
  ("raat", "Raat", "Graphite matte", "#2c2c2e", "1600684388091-627109f3cd60", "1663811397261-916af74a9363", "nero", "gola",
   "Raat is the kitchen after dark. Graphite matte from floor to ceiling, Nero Marquina veined in white, and light that comes only from under the cabinets.",
   [("Shutter", "Super matte graphite, 1 mm edge"), ("Counter", "Nero Marquina marble, 20 mm"), ("Handle", "Handleless gola channel"), ("Best for", "Statement islands, dark floors")]),
  ("mitti", "Mitti", "Terracotta suede", "#a3593f", "1628797285815-453c1d0d21e3", "1622372738946-62e02505feb3", "teak", "black",
   "Mitti is the colour of a clay kulhad. A suede finish shutter, solid Burma teak counters and matte black pulls. Earthy, honest and very hard to tire of.",
   [("Shutter", "Suede finish acrylic"), ("Counter", "Burma teak, 40 mm"), ("Handle", "Matte black edge pull"), ("Best for", "Farmhouses, warm palettes")]),
  ("sheesham", "Sheesham", "Fluted walnut", "#6b4429", "1785535573603-c814a46d7152", "1588854337236-6889d631faa8", "nero", "brass",
   "Sheesham is our signature. Walnut shutters routed into fine flutes on a five axis CNC, then finished by hand. The kitchen people walk across the room to touch.",
   [("Shutter", "Fluted walnut veneer, CNC routed"), ("Counter", "Nero Marquina marble, 20 mm"), ("Handle", "Brushed brass bar"), ("Best for", "Show kitchens, large islands")]),
]

def coll_strip():
    out = []
    for i, (k, n, kind, col, img, img2, top, h, txt, specs) in enumerate(COLL):
        out.append(f"""<a class="coll" href="collections.html#{k}"><div class="coll__img"><img src="{U(img, 1000)}" srcset="{S(img)}" sizes="(max-width: 860px) 78vw, 34vw" alt="{n} collection, {kind.lower()} kitchen" loading="lazy" data-par="6"><span class="coll__no">0{i+1}</span></div><div class="coll__meta"><h3>{n}</h3><p><i class="coll__dot" style="background:{col}"></i>{kind}</p></div></a>""")
    return "\n".join(out)

def coll_sets():
    out = []
    for i, (k, n, kind, col, img, img2, top, h, txt, specs) in enumerate(COLL):
        sp = "".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a, b in specs)
        out.append(f"""<section class="cset" id="{k}" style="--c:{col}"><div class="wrap cset__grid">
  <div class="cset__media"><img src="{U(img, 1500)}" srcset="{S(img)}" sizes="(max-width: 860px) 100vw, 55vw" alt="{n} collection kitchen" loading="lazy" data-par="8"><img class="cset__mini" src="{U(img2, 600)}" alt="" loading="lazy"></div>
  <div class="cset__txt"><p class="kicker">Collection 0{i+1}</p><h2 class="cset__name" data-lines><span class="line-mask"><span>{n}</span></span></h2><p class="cset__kind">{kind}</p>
  <div class="swatchrow" data-sw="{k}|{top}"></div>
  <p>{txt}</p><dl class="specs">{sp}</dl>
  <a class="btn btn--fill" href="studio.html?shutter={k}&amp;top={top}&amp;handle={h}">Open {n} in 3D</a></div>
</div></section>""")
    return "\n".join(out)

for src in sorted((ROOT / "src").glob("*.html")):
    raw = src.read_text()
    meta_s, main = raw.split("\n---\n", 1)
    meta = dict(l.split(":", 1) for l in meta_s.strip().splitlines())
    meta = {k.strip(): v.strip() for k, v in meta.items()}
    key = src.stem
    scripts = ""
    if meta.get("js"):
        for j in meta["js"].split(","):
            j = j.strip()
            scripts += f'<script type="module" src="js/{j}.js?v={V}"></script>\n' if j.endswith("3d") or j in ("studio", "build3d", "sample3d") else f'<script src="js/{j}.js?v={V}"></script>\n'
    html = HEAD.format(title=meta["title"], desc=meta.get("desc", ""), body=meta.get("body", ""), key=key, V=V)
    html += nav(key) + main + FOOT.format(scripts=scripts, V=V)
    html = html.replace("{{COLL_STRIP}}", coll_strip()).replace("{{COLL_SETS}}", coll_sets())
    html = re.sub(r"S\(([\w-]+)\)", lambda m: S(m[1]), html)
    html = re.sub(r"U\(([\w-]+),(\d+)\)", lambda m: U(m[1], m[2]), html)
    (ROOT / "public" / f"{key}.html").write_text(html)
    print("built", key)
