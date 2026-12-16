#!/usr/bin/env python3
"""Builds public/*.html from src/*.html (meta lines, ---, then the page body)."""
import pathlib, re
ROOT = pathlib.Path(__file__).parent
V = "1"
NAV = [("furniture", "Furniture"), ("build", "Build your own"), ("craft", "How we make it"), ("business", "For business"), ("visit", "Visit us")]
NEXT = {  # every page ends by pointing at the next useful step
    "index": ("furniture", "See all the furniture", "Fourteen pieces, every one made in our Jodhpur workshop."),
    "furniture": ("build", "Build your own chair", "Pick the wood, the seat and see every joint in 3D."),
    "product": ("build", "Make this piece yours", "Change the wood and the seat in 3D, then ask for a quote."),
    "build": ("craft", "See how we make it", "From a log in the yard to a chair in your home."),
    "craft": ("business", "Furnishing a hotel or an office?", "Our trade team works with architects and buyers."),
    "business": ("visit", "Visit the workshop", "Sit on everything. Meet the people who make it."),
    "visit": ("furniture", "Back to the furniture", "Fourteen pieces, every one made by hand."),
}

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#161513">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..700&family=JetBrains+Mono:wght@400;500&family=Manrope:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="stylesheet" href="css/site.css?v={V}">
<script>try{{var s=sessionStorage,h=document.documentElement;if(s.getItem("st-tr"))h.classList.add("cov");else if(!s.getItem("st-seen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)h.classList.add("cov","first")}}catch(e){{}}</script>
<script type="importmap">{{"imports":{{"three":"./vendor/three/three.module.min.js","three/addons/":"./vendor/three/addons/"}}}}</script>
</head>
<body class="{body}" data-page="{key}">
<div class="plank" id="plank" aria-hidden="true">
  <svg class="plank__edge" viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0 0 H1440 V40 C1200 80 960 10 720 44 C480 78 240 12 0 48 Z"/></svg>
  <div class="plank__mark">
    <svg class="joint" viewBox="0 0 220 80" aria-hidden="true"><g class="joint__a"><path d="M10 10 H110 V28 H86 V52 H110 V70 H10 Z"/></g><g class="joint__b"><path d="M210 10 H110 V28 H86 V52 H110 V70 H210 Z"/></g></svg>
    <p class="plank__word">Sutradhar</p>
    <p class="plank__sub"><span>Furniture works</span><span>Jodhpur · 1962</span></p>
  </div>
</div>
"""

def nav(key):
    cur = ' aria-current="page"'
    links = "".join(f'<a href="{k}.html"{cur if k == key else ""}>{t}</a>' for k, t in NAV)
    mlinks = "".join(f'<a href="{k}.html"><span>0{i+1}</span>{t}</a>' for i, (k, t) in enumerate(NAV))
    return f"""<header class="nav" id="nav">
  <a class="nav__brand" href="index.html" aria-label="Sutradhar home">Sutradhar<small>Est. 1962 · Jodhpur</small></a>
  <nav class="nav__links" aria-label="Main">{links}</nav>
  <a class="nav__cta" href="visit.html#quote">Get a quote</a>
  <button class="nav__burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
</header>
<div class="menu" id="menu" aria-hidden="true"><nav>{mlinks}</nav><a class="btn btn--rust" href="visit.html#quote">Get a quote</a><p class="menu__foot mono">Workshop: Basni, Jodhpur · <a href="tel:+919000000000">090000 00000</a></p></div>
"""

def next_band(key):
    if key not in NEXT: return ""
    k, t, d = NEXT[key]
    return f"""<a class="next" href="{k}.html"><span class="next__k mono">Next</span><span class="next__t">{t}</span><span class="next__d">{d}</span><span class="next__arrow" aria-hidden="true">→</span></a>
"""

FOOT = """<footer class="foot">
  <div class="foot__grid">
    <div class="foot__big"><p>Made slowly in Jodhpur.<br>Delivered across India and to 22 countries.</p><a class="btn btn--rust" href="visit.html#quote">Get a quote</a></div>
    <div><h4 class="mono">Furniture</h4><a href="furniture.html?c=seating">Seating</a><a href="furniture.html?c=tables">Tables</a><a href="furniture.html?c=storage">Storage</a><a href="build.html">Build your own</a></div>
    <div><h4 class="mono">Company</h4><a href="craft.html">How we make it</a><a href="business.html">For business</a><a href="visit.html">Visit the workshop</a></div>
    <div><h4 class="mono">Talk to us</h4><a href="tel:+919000000000">090000 00000</a><a href="https://wa.me/919000000000" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:hello@sutradhar.in">hello@sutradhar.in</a></div>
  </div>
  <p class="foot__word" aria-hidden="true">Sutradhar</p>
  <div class="foot__base mono"><span>Sutradhar Furniture Works, a template site. Photos from Unsplash, films from Mixkit.</span><button class="totop" data-top>Back to top ↑</button></div>
</footer>
<a class="pill" href="visit.html#quote">Get a quote</a>
<div class="cursor" id="cursor" aria-hidden="true"><span></span></div>
<script src="vendor/gsap.min.js"></script>
<script src="vendor/ScrollTrigger.min.js"></script>
<script src="vendor/lenis.min.js"></script>
<script src="js/products.js?v={V}"></script>
<script src="js/common.js?v={V}"></script>
{scripts}
</body>
</html>
"""
MODULES = ("herogl", "explode", "make", "productgl")

def U(pid, w):
    return f"https://images.unsplash.com/photo-{pid}?auto=format&fit=crop&w={w}&q=80"
def S(pid):
    return ", ".join(f"{U(pid, w)} {w}w" for w in (640, 1000, 1500, 2200))

for src in sorted((ROOT / "src").glob("*.html")):
    meta_s, main = src.read_text().split("\n---\n", 1)
    meta = {k.strip(): v.strip() for k, v in (l.split(":", 1) for l in meta_s.strip().splitlines())}
    key = src.stem
    scripts = ""
    for j in [x.strip() for x in meta.get("js", "").split(",") if x.strip()]:
        scripts += f'<script type="module" src="js/{j}.js?v={V}"></script>\n' if j in MODULES else f'<script src="js/{j}.js?v={V}"></script>\n'
    html = HEAD.format(title=meta["title"], desc=meta.get("desc", ""), body=meta.get("body", ""), key=key, V=V)
    html += nav(key) + "<main>\n" + main + "\n</main>\n" + next_band(key) + FOOT.format(scripts=scripts, V=V)
    html = re.sub(r"\bS\(([\w-]+)\)", lambda m: S(m[1]), html)
    html = re.sub(r"\bU\(([\w-]+),(\d+)\)", lambda m: U(m[1], m[2]), html)
    (ROOT / "public" / f"{key}.html").write_text(html)
    print("built", key)
