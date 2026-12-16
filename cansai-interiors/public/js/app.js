/* Cansai Interiors · page logic. One live 3D home per page, door transitions between pages. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const small = () => innerWidth < 760;
  // phones, tablets and modest laptops get the lighter 3D (no lamp lights, smaller shadows, fewer pixels)
  const lowGPU = () => small() || matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const WA = "919902925913";
  const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  let lenis = null;
  if (!reduce && window.Lenis) { lenis = new Lenis({ duration: 1.1, smoothWheel: true }); lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  const toTop = () => (lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0));
  const goY = (y) => (lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: "smooth" }));

  /* ---------- header, menu, search ---------- */
  const head = $("#head"), menu = $("#menu"), burger = $(".burger"), sbox = $("#sbox"), waPill = $(".wa");
  let lastY = 0;
  const onScroll = () => { const y = scrollY; head.classList.toggle("dark", y > 8); waPill.classList.toggle("on", y > innerHeight * 0.5); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const setMenu = (v) => { menu.classList.toggle("open", v); burger.setAttribute("aria-expanded", String(v)); menu.setAttribute("aria-hidden", String(!v)); v ? lenis && lenis.stop() : lenis && lenis.start(); if (v) gsap.from($$("a", menu), { y: 30, opacity: 0, stagger: 0.04, duration: 0.6, ease: "power3.out", delay: 0.2 }); };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  const setSearch = (v) => { sbox.classList.toggle("open", v); sbox.setAttribute("aria-hidden", String(!v)); if (v) { lenis && lenis.stop(); setTimeout(() => $("input", sbox).focus(), 50); } else lenis && lenis.start(); };
  document.addEventListener("click", (e) => { if (e.target.closest(".search")) setSearch(true); else if (e.target === sbox || e.target.closest(".sbox__x") || e.target.closest(".sbox__list a")) setSearch(false); });
  $("input", sbox).addEventListener("input", (e) => { const q = e.target.value.trim().toLowerCase(); $$(".sbox__list a", sbox).forEach((a) => (a.hidden = q && !a.dataset.s.includes(q))); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") { setMenu(false); setSearch(false); closeLb(); } if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); setSearch(true); } });
  const markNav = () => { const here = location.pathname.split("/").pop().replace(".html", "") || "index"; $$(".head__nav a, .menu a").forEach((a) => a.classList.toggle("on", a.getAttribute("href").replace(".html", "") === here)); };

  /* ---------- shared bits ---------- */
  const alive = [];
  function split(root) {
    $$("[data-split]", root).forEach((el) => {
      if (el.dataset.done) return; el.dataset.done = 1;
      const walk = (node) => [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach((t) => { if (!t) return; if (/^\s+$/.test(t)) return f.appendChild(document.createTextNode(" ")); const w = document.createElement("span"); w.className = "w"; w.innerHTML = "<span></span>"; w.firstChild.textContent = t; f.appendChild(w); }); n.replaceWith(f); }
        else if (n.nodeType === 1) walk(n);
      });
      walk(el);
    });
  }
  let ready = Promise.resolve();
  function reveals(root) {
    split(root);
    $$("[data-split]", root).forEach((h) => {
      const inHero = h.closest(".vh, .hero, .pghead, .lab__panel, .plnr__panel, .ct__l");
      const tw = { yPercent: 110, rotate: 3, duration: 1, stagger: 0.06, ease: "expo.out" };
      if (inHero) { gsap.set($$(".w>span", h), { yPercent: 110 }); ready.then(() => gsap.fromTo($$(".w>span", h), { yPercent: 110, rotate: 3 }, Object.assign({}, tw, { yPercent: 0, rotate: 0, delay: 0.1 }))); }
      else gsap.from($$(".w>span", h), Object.assign(tw, { scrollTrigger: { trigger: h, start: "top 88%", once: true } }));
    });
    const R = (sel, v = {}) => $$(sel, root).forEach((el) => gsap.from(el, Object.assign({ y: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }, v)));
    R(".sh .eyebrow, .sh__p, .sh .lnk, .faq, .pt, .tips, .rs .lead, .map");
    const G = (sel, kids, v = {}) => $$(sel, root).forEach((g) => gsap.from($$(kids, g), Object.assign({ y: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: g, start: "top 86%", once: true } }, v)));
    G(".ssets", ".sset", { y: 80, rotate: (i) => (i % 2 ? 1.5 : -1.5) }); G(".svcs", ".svc"); G(".svcl", ".svc"); G(".more", "li"); G(".incl__l", "li", { y: 30 }); G(".steps", "li", { y: 30 }); G(".works", ".wk", { y: 40, stagger: 0.04 });
    $$(".hero__side, .pghead .lead, .pghead .tabs", root).forEach((el) => { gsap.set(el, { opacity: 0, y: 24 }); ready.then(() => gsap.to(el, { opacity: 1, y: 0, duration: 0.9, delay: 0.35, ease: "power3.out" })); });
    $$(".gal", root).forEach((g) => gsap.from($$(".gal__it", g), { x: 160, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: g, start: "top 85%", once: true } }));
    $$(".svc__img img, .pt__img img", root).forEach((im) => gsap.fromTo(im, { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: im, start: "top bottom", end: "bottom top", scrub: true } }));
  }
  function media(root) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting) { if (v.preload === "none") v.preload = "auto"; v.play().catch(() => {}); } else v.pause(); }), { rootMargin: "120px" });
    $$("video[data-auto]", root).forEach((v) => { if (reduce || (navigator.connection && navigator.connection.saveData)) return; io.observe(v); });
    alive.push({ destroy: () => io.disconnect() });
    $$(".vband", root).forEach((b) => { gsap.fromTo($(".vband__media video", b), { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: b, start: "top bottom", end: "bottom top", scrub: true } }); gsap.from(b, { clipPath: "inset(10% 6% 10% 6% round 28px)", ease: "none", scrollTrigger: { trigger: b, start: "top bottom", end: "top 30%", scrub: true } }); gsap.from($$(".vband__txt > *:not(h2)", b), { y: 30, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: b, start: "top 60%", once: true } }); });
    $$(".mosaic", root).forEach((m) => gsap.from($$(".mo", m), { y: 80, opacity: 0, scale: 0.94, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: m, start: "top 85%", once: true } }));
    $$(".studio, .ctph, .rs__imgs", root).forEach((m) => gsap.from($$("img", m), { y: 50, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: m, start: "top 88%", once: true } }));
  }
  /* ---------- video hero: each clip plays ~4 s, then the next fades in ---------- */
  function vhero(root) {
    const el = $("#vh", root); if (!el) return;
    const vs = $$(".vh__v", el), segs = $$(".vh__seg", el);
    const tall = matchMedia("(max-aspect-ratio: 4/5)").matches;
    vs.forEach((v, i) => { v.src = tall ? v.dataset.p : v.dataset.l; v.poster = tall ? v.dataset.pp : v.dataset.lp; if (i === 0) v.preload = "auto"; });
    let cur = -1, t0 = 0, raf = 0, stop = false;
    const DUR = 3.9;
    const go = (i) => {
      if (cur >= 0) { vs[cur].classList.remove("on"); const old = vs[cur]; setTimeout(() => old.pause(), 1100); }
      cur = i; const v = vs[i]; v.currentTime = 0; v.play().catch(() => {}); v.classList.add("on");
      const nx = vs[(i + 1) % vs.length]; if (nx.preload === "none") nx.preload = "auto";
      segs.forEach((s, j) => { s.classList.toggle("on", j === i); s.querySelector("i").style.setProperty("--p", j < i ? 1 : 0); });
      t0 = performance.now();
    };
    const tick = (now) => { if (stop) return; const k = Math.min(1, (now - t0) / (DUR * 1000)); segs[cur] && segs[cur].querySelector("i").style.setProperty("--p", k); if (k >= 1) go((cur + 1) % vs.length); raf = requestAnimationFrame(tick); };
    segs.forEach((s, j) => s.addEventListener("click", () => go(j)));
    // pause the reel while it is off screen
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (stop) { stop = false; t0 = performance.now(); vs[cur] && vs[cur].play().catch(() => {}); raf = requestAnimationFrame(tick); } } else { stop = true; cancelAnimationFrame(raf); vs[cur] && vs[cur].pause(); } });
    io.observe(el);
    alive.push({ destroy: () => { stop = true; cancelAnimationFrame(raf); io.disconnect(); vs.forEach((v) => { v.pause(); v.removeAttribute("src"); v.load(); }); } });
    go(0); raf = requestAnimationFrame(tick);
    ready.then(() => gsap.from($$(".vh__eye, .vh__p, .vh__cta, .vh__bar", el), { y: 30, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out", delay: 0.35 }));
    gsap.to($(".vh__in", el), { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
  }
  function faqs(root) {
    $$(".faq details", root).forEach((d) => { const s = $("summary", d), b = $("div", d); s.addEventListener("click", (e) => { e.preventDefault(); if (d.open) gsap.to(b, { height: 0, duration: 0.4, ease: "power2.inOut", onComplete: () => { d.open = false; gsap.set(b, { clearProps: "height" }); ScrollTrigger.refresh(); } }); else { d.open = true; gsap.from(b, { height: 0, duration: 0.5, ease: "power3.out", onComplete: () => ScrollTrigger.refresh() }); } }); });
  }
  function drags(root) {
    $$("[data-drag], .gal", root).forEach((t) => {
      let down = false, x0 = 0, s0 = 0, moved = false;
      t.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; x0 = e.clientX; s0 = t.scrollLeft; });
      addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) { moved = true; t.classList.add("drag"); } t.scrollLeft = s0 - dx; });
      addEventListener("pointerup", () => { down = false; setTimeout(() => t.classList.remove("drag"), 0); });
      t.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    });
  }
  function chips(root) {
    const row = $(".chips__row", root); if (!row) return;
    $(".chips__b--l", root).addEventListener("click", () => (row.scrollLeft -= row.clientWidth * 0.7));
    $(".chips__b--r", root).addEventListener("click", () => (row.scrollLeft += row.clientWidth * 0.7));
    gsap.from($$("a", row), { y: 16, opacity: 0, stagger: 0.025, duration: 0.6, ease: "power3.out", delay: 0.2 });
  }
  function tilt(root) {
    if (!fine) return;
    $$(".sset, .svc:not(.svc--row), .more li", root).forEach((c) => { gsap.set(c, { transformPerspective: 1000 }); const qx = gsap.quickTo(c, "rotationY", { duration: 0.6, ease: "power3" }), qy = gsap.quickTo(c, "rotationX", { duration: 0.6, ease: "power3" }); c.addEventListener("pointermove", (e) => { const r = c.getBoundingClientRect(); qx(((e.clientX - r.left) / r.width - 0.5) * 6); qy(-((e.clientY - r.top) / r.height - 0.5) * 6); }); c.addEventListener("pointerleave", () => { qx(0); qy(0); }); });
  }

  /* ---------- the CSS 3D floor plan: lines draw, it tilts, the walls go up ---------- */
  function plans(root) {
    $$(".plan", root).forEach((p) => {
      const f = $(".plan__floor", p), ws = $$(".pw", f), fu = $$(".pf", f);
      gsap.set(ws, { "--draw": 0 }); gsap.set(f, { "--rx": "0deg", "--rz": "0deg", "--sc": 1.15, "--walls": 0, "--wk": 0, "--fu": 0, "--fl": 0, "--g": 1 });
      const tl = gsap.timeline({ paused: true })
        .to(ws, { "--draw": 1, stagger: 0.07, duration: 0.55, ease: "power2.inOut" }, 0)
        .to(f, { "--rx": "58deg", "--rz": "-34deg", "--sc": 1.05, duration: 1.1, ease: "power3.inOut" }, 0.7)
        .to(f, { "--fl": 1, "--g": 0.2, duration: 0.6, ease: "power2.out" }, 1.3)
        .to(f, { "--walls": 1, "--wk": 1, duration: 0.9, ease: "back.out(1.5)" }, 1.5)
        .to(f, { "--fu": 1, duration: 0.7, ease: "back.out(2)" }, 2.1);
      ScrollTrigger.create({ trigger: p, start: "top 78%", once: true, onEnter: () => tl.play() });
      // a slow drift once it is built, so it keeps feeling alive
      tl.eventCallback("onComplete", () => gsap.to(f, { "--rz": "-26deg", duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 }));
    });
  }

  /* ---------- 3D: one engine per page ---------- */
  let E = null;
  let engineP = null;
  const loadEngine = () => engineP || (engineP = window.Aangan ? Promise.resolve() : new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = "js/engine.js?v=" + (document.documentElement.dataset.v || "5"); sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); }));
  function engine(root, opts) {
    const c = $("[data-engine]", root); if (!c || !window.Aangan) return null;
    try { E = Aangan.create(c, Object.assign({ quality: lowGPU() ? "low" : "high", parallax: fine }, opts)); } catch (err) { console.warn(err); c.closest(".stage").classList.add("no3d"); return null; }
    c.addEventListener("webglcontextlost", (ev) => { ev.preventDefault(); c.closest(".stage").classList.add("no3d"); });
    alive.push({ destroy: () => { E && E.dispose(); E = null; } });
    return E;
  }
  // hotspot dots follow 3D points on screen
  function hotspots(stage, eng) {
    const box = $(".hots", stage); if (!box) return { show() {} };
    const H = Aangan.HOTSPOTS.map((h) => { const el = document.createElement("div"); el.className = "hot"; el.innerHTML = `<button class="hot__dot" type="button" aria-label="${h.t}"></button><div class="hot__card"><b>${h.t}</b><span>${h.d}</span></div>`; box.appendChild(el); el.querySelector("button").addEventListener("click", () => { const o = el.classList.contains("open"); $$(".hot", box).forEach((x) => x.classList.remove("open")); el.classList.toggle("open", !o); }); return { h, el }; });
    let room = null;
    eng.onFrame(() => {
      const w = stage.clientWidth;
      H.forEach(({ h, el }) => {
        const vis = h.room === room; if (!vis) { el.classList.remove("on", "open"); return; }
        const p = eng.project(h.pos); el.classList.toggle("on", p.on); el.style.transform = `translate(${p.x}px,${p.y}px)`; el.classList.toggle("flip", p.x > w - 260);
      });
    });
    return { show(r) { room = r; } };
  }
  function dayNight(root, eng, stage) {
    $$(".daynight", root).forEach((b) => b.addEventListener("click", () => { const v = b.getAttribute("aria-pressed") !== "true"; $$(".daynight", root).forEach((x) => x.setAttribute("aria-pressed", String(v))); eng.setNight(v); stage && stage.classList.toggle("is-night", v); }));
  }
  function styleButtons(sel, root, eng, attr = "aria-pressed", after) {
    $$(sel, root).forEach((b) => b.addEventListener("click", () => { $$(sel, root).forEach((x) => x.setAttribute(attr, "false")); b.setAttribute(attr, "true"); eng.setStyle(b.dataset.style); after && after(b.dataset.style); }));
  }

  /* ---------- pre-rendered 3D frames (tour + turntable) ---------- */
  const Aangan_HOTS = [{"room":"living","t":"Three-seat sofa","d":"Deep seats, removable covers, legs that clear a robot vacuum."},{"room":"living","t":"Arc floor lamp","d":"Warm 2700K light for evenings, on a dimmer."},{"room":"living","t":"Open shelving","d":"Display and storage in one wall, fixed into the masonry."},{"room":"living","t":"Hand-tufted rug","d":"Zones the seating area and softens echo."},{"room":"kitchen","t":"Island with seating","d":"Prep space, storage below and breakfast for three."},{"room":"kitchen","t":"Pendant lights","d":"Task light over the island on a separate circuit."},{"room":"kitchen","t":"Quartz worktop","d":"Heat and stain resistant, easy to keep clean."},{"room":"bedroom","t":"Upholstered bed","d":"Queen size with hydraulic storage underneath."},{"room":"bedroom","t":"Built-in wardrobe","d":"Floor to ceiling, soft-close shutters, loft above."},{"room":"bedroom","t":"Bedside lamp","d":"Reading light that does not wake your partner."},{"room":"study","t":"Work desk","d":"Cable tray, 75 cm depth for a large monitor."},{"room":"study","t":"Book wall","d":"Adjustable shelves with hidden brackets."},{"room":"study","t":"Reading corner","d":"A lounge chair and lamp away from the screen."}];
  function frames(stage, kind) {
    const cv = $("canvas[data-frames]", stage); if (!cv) return null;
    const ctx = cv.getContext("2d"), tall = () => stage.clientWidth / Math.max(1, stage.clientHeight) < 1.05;
    const META = { tour: { NB: 24, NP: 100 }, turn: { NB: 0, NP: 48 } }[kind], N = META.NB + META.NP;
    let set = kind === "tour" ? (tall() ? "p" : "l") : "l", style = "scandi", want = kind === "turn" ? 23.5 : 0, wrap = false, cb = null, hots = {}, drawn = null;
    const cache = {};
    const base = (st) => kind === "tour" ? `frames/tour/${set}/${st}/` : `frames/turn/${st}/`;
    function load(st) {
      const key = set + st; if (cache[key]) return cache[key];
      const arr = (cache[key] = new Array(N)), order = [], seen = new Set();
      [12, 6, 3, 1].forEach((step) => { for (let i = 0; i < N; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); } });
      if (kind === "tour" && !hots[key]) fetch(base(st) + "hots.json").then((r) => r.json()).then((j) => { hots[key] = j; draw(); }).catch(() => {});
      let k = 0; const next = () => { if (k >= order.length) return; const i = order[k++], im = new Image(); im.decoding = "async"; im.onload = () => { arr[i] = im; if (Math.abs(i - want) < 4 || !drawn) draw(); next(); }; im.onerror = next; im.src = base(st) + String(i).padStart(3, "0") + ".webp"; };
      for (let c = 0; c < 4; c++) next();
      return arr;
    }
    function pickImg(arr, i) { if (arr[i]) return [arr[i], i]; for (let d = 1; d < N; d++) { const a = wrap ? (i - d + N) % N : i - d, b = wrap ? (i + d) % N : i + d; if (a >= 0 && arr[a]) return [arr[a], a]; if (b < N && arr[b]) return [arr[b], b]; } return [null, -1]; }
    const map = { s: 1, dx: 0, dy: 0, iw: 1, ih: 1, x(n) { return (this.dx + n * this.iw * this.s) / this.dpr; }, y(n) { return (this.dy + n * this.ih * this.s) / this.dpr; }, dpr: 1 };
    function draw() {
      const arr = load(style), dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(stage.clientWidth * dpr), Hh = Math.round(stage.clientHeight * dpr);
      if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; }
      const i0 = Math.floor(want) % N, a = want - Math.floor(want), i1 = wrap ? (i0 + 1) % N : Math.min(N - 1, i0 + 1);
      const [im0, j0] = pickImg(arr, i0); if (!im0) return;
      const s = Math.max(W / im0.width, Hh / im0.height); Object.assign(map, { s, iw: im0.width, ih: im0.height, dx: (W - im0.width * s) / 2, dy: (Hh - im0.height * s) / 2, dpr });
      ctx.clearRect(0, 0, W, Hh); ctx.drawImage(im0, map.dx, map.dy, im0.width * s, im0.height * s);
      if (j0 === i0 && arr[i1] && a > 0.02) { ctx.globalAlpha = a; ctx.drawImage(arr[i1], map.dx, map.dy, im0.width * s, im0.height * s); ctx.globalAlpha = 1; }
      drawn = true;
      const hj = hots[set + style]; cb && cb(hj ? hj[Math.round(want)] : null, map);
    }
    // ease the shown frame towards the target; when scrolling stops, settle on a whole frame so it is crisp
    let raf = 0, target = 0, lastSeek = 0;
    const tick = () => {
      raf = 0; let d = target - want; if (wrap) { if (d > N / 2) d -= N; if (d < -N / 2) d += N; }
      if (performance.now() - lastSeek > 140) { const r = Math.round(want + d); if (Math.abs(r - (want + d)) > 0.001) { target = wrap ? ((r % N) + N) % N : r; d = target - want; if (wrap) { if (d > N / 2) d -= N; if (d < -N / 2) d += N; } } }
      if (Math.abs(d) < 0.01) want = target; else want = want + d * 0.35;
      if (wrap) want = ((want % N) + N) % N;
      draw(); if (want !== target) req();
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(tick); };
    new ResizeObserver(() => { if (kind === "tour") { const ns = tall() ? "p" : "l"; if (ns !== set) set = ns; } req(); }).observe(stage);
    load(style); req();
    return { NB: META.NB, NP: META.NP, seek(f) { target = wrap ? ((f % N) + N) % N : Math.max(0, Math.min(N - 1, f)); lastSeek = performance.now(); req(); setTimeout(req, 160); }, setStyle(st) { style = st; load(st); req(); }, onDraw(f) { cb = f; } };
  }

  const PAGES = {
    index(root) {
      // pre-rendered 3D tour: HD frames flipped by scroll, so it runs smoothly on any phone or laptop
      const stage = $("#stage", root), tour = frames(stage, "tour"); if (!tour) return;
      const H = Aangan_HOTS.map((h) => { const el = document.createElement("div"); el.className = "hot"; el.innerHTML = `<button class="hot__dot" type="button" aria-label="${h.t}"></button><div class="hot__card"><b>${h.t}</b><span>${h.d}</span></div>`; $(".hots", stage).appendChild(el); el.querySelector("button").addEventListener("click", () => el.classList.toggle("open")); return { h, el }; });
      $$(".stylebar button", root).forEach((b) => b.addEventListener("click", () => { $$(".stylebar button", root).forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); tour.setStyle(b.dataset.style); }));
      const PATH = ["overview", "living", "kitchen", "bedroom", "study", "overview"], stops = $$(".tstop", root), bar = $(".tour__prog i", root), hint = $(".stage__hint", root);
      let shown = -1, room = null;
      const show = (i) => { if (i === shown) return; const prev = stops[shown]; shown = i; if (prev) gsap.to(prev, { autoAlpha: 0, y: -20, duration: 0.35, ease: "power2.in" }); if (stops[i]) gsap.fromTo(stops[i], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out", delay: 0.15 }); };
      const BP = 0.14; // first part of the scroll builds the home
      tour.onDraw((hots, map) => {
        H.forEach(({ h, el }, k) => {
          const on = room && h.room === room && hots && hots[k] && hots[k][2];
          if (!on) { el.classList.remove("on", "open"); return; }
          const x = map.x(hots[k][0]), y = map.y(hots[k][1]); const vis = x > 8 && x < stage.clientWidth - 8 && y > 8 && y < stage.clientHeight - 8;
          el.classList.toggle("on", vis); el.style.transform = `translate(${x}px,${y}px)`; el.classList.toggle("flip", x > stage.clientWidth - 260);
        });
      });
      ScrollTrigger.create({ trigger: $(".tour", root), start: "top top+=" + (head.offsetHeight || 68), end: "bottom bottom", scrub: true,
        onUpdate: (s) => {
          const p = s.progress, t = Math.max(0, (p - BP) / (1 - BP));
          tour.seek(p < BP ? (p / BP) * (tour.NB - 1) : tour.NB + t * (tour.NP - 1));
          gsap.set(bar, { scaleX: p }); hint.classList.toggle("gone", p > 0.02);
          const seg = t * (PATH.length - 1), i = Math.round(seg), near = Math.abs(seg - i);
          room = p > BP && PATH[i] !== "overview" && near < 0.22 ? PATH[i] : null;
          show(p > BP && PATH[i] !== "overview" && near < 0.34 ? i - 1 : -1);
          stage.classList.toggle("is-night", t > 0.92);
        } });
    },
    rooms(root) {
      // still renders that crossfade as you scroll through the rooms
      const st = $(".stills", root); if (!st) return;
      const set = (k) => $$(".stills img", root).forEach((im) => { const r = im.closest("[data-room]"); im.classList.toggle("on", r ? r.dataset.room === k : !k); });
      $$(".rs", root).forEach((s) => ScrollTrigger.create({ trigger: s, start: "top 55%", end: "bottom 55%", onToggle: (x) => { if (x.isActive) set(s.dataset.room); } }));
      const h = location.hash.slice(1); if (h && $("#" + h, root)) setTimeout(() => goY($("#" + h, root).getBoundingClientRect().top + scrollY - 100), 400);
    },
    styles(root) {
      const stage = $(".stage", root), turn = frames(stage, "turn"); if (!turn) return;
      const hint = $(".stage__hint", root), still = $(".lab__still", root);
      let view = "overview", auto = true, drag = null, f = (turn.NP - 1) / 2, cur = "scandi", ph = 0;
      const stillSet = () => { if (view === "overview") { still.classList.remove("on"); return; } const src = `img/r/${view}-${cur}`; still.innerHTML = `<picture><source type="image/avif" srcset="${src}-1600.avif"><img src="${src}-1600.jpg" alt=""></picture>`; requestAnimationFrame(() => still.classList.add("on")); };
      const pick = (k) => { cur = k; turn.setStyle(k); stillSet(); $$(".spane", root).forEach((p) => (p.hidden = p.dataset.style !== k)); const p = $(`.spane[data-style="${k}"]`, root); gsap.from($$(":scope > *", p), { y: 24, opacity: 0, stagger: 0.05, duration: 0.6, ease: "power3.out" }); gsap.from($$(".pal i", p), { scaleY: 0, transformOrigin: "bottom", stagger: 0.05, duration: 0.5, ease: "back.out(2)" }); };
      $$(".stabs button", root).forEach((b) => b.addEventListener("click", () => { $$(".stabs button", root).forEach((x) => x.setAttribute("aria-selected", "false")); b.setAttribute("aria-selected", "true"); pick(b.dataset.style); }));
      $$(".lab__views button", root).forEach((b, i) => { b.classList.toggle("on", i === 0); b.addEventListener("click", () => { $$(".lab__views button", root).forEach((x) => x.classList.remove("on")); b.classList.add("on"); view = b.dataset.view; stillSet(); }); });
      const N = turn.NB + turn.NP;
      stage.addEventListener("pointerdown", (e) => { if (view !== "overview") return; drag = { x: e.clientX, f }; auto = false; hint && hint.classList.add("gone"); stage.setPointerCapture(e.pointerId); });
      stage.addEventListener("pointermove", (e) => { if (!drag) return; f = Math.max(0, Math.min(N - 1, drag.f - (e.clientX - drag.x) / (stage.clientWidth / N) * 1.2)); turn.seek(f); });
      stage.addEventListener("pointerup", () => (drag = null)); stage.addEventListener("pointercancel", () => (drag = null));
      let last = performance.now();
      const spin = (now) => { if (!document.contains(stage)) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; if (auto && view === "overview") { ph += dt * 0.35; f = (N - 1) / 2 + Math.sin(ph) * (N - 1) / 2; turn.seek(f); } requestAnimationFrame(spin); };
      requestAnimationFrame(spin);
      const h = location.hash.slice(1), b = h && $(`.stabs button[data-style="${h}"]`, root); if (b) setTimeout(() => b.click(), 300);
    },
    planner(root) {
      loadEngine().then(() => { if (document.contains(root)) PAGES.plannerNow(root); }).catch(() => { const st = $(".stage", root); st && st.classList.add("no3d"); });
    },
    plannerNow(root) {
      const stage = $(".stage", root), eng = engine(root, { view: "overview", orbit: true, parallax: false, snap: true }); if (!eng) return;
      dayNight(root, eng, stage); views(root, eng, stage);
      const picks = { style: "Nordic calm" };
      $$(".stabs button", root).forEach((b) => b.addEventListener("click", () => { $$(".stabs button", root).forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); eng.setStyle(b.dataset.style); picks.style = Aangan.STYLES[b.dataset.style].name; $$(".swl button", root).forEach((x) => x.setAttribute("aria-pressed", "false")); ["wall", "accent", "floor", "fabric"].forEach((k) => delete picks[k]); }));
      $$(".swl button", root).forEach((b) => b.addEventListener("click", () => {
        const role = b.dataset.role; $$(`.swl button[data-role="${role}"]`, root).forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true");
        eng.setRoleColor(role, b.dataset.c); if (role === "fabric") eng.setRoleColor("fabric2", b.dataset.c);
        picks[role] = b.getAttribute("aria-label");
        gsap.fromTo(b, { scale: 0.8 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
      }));
      const warm = $(".warm input", root); warm.addEventListener("input", () => eng.setWarmth(warm.value / 100));
      $("#snap", root).addEventListener("click", () => { const a = document.createElement("a"); a.href = eng.snapshot(); a.download = "my-cansai-home.jpg"; a.click(); });
      $("#sendDesign", root).addEventListener("click", () => {
        const L = { wall: "Walls", accent: "Feature wall", floor: "Floor", fabric: "Fabric" };
        const lines = [`Style: ${picks.style}`, ...Object.keys(L).filter((k) => picks[k]).map((k) => `${L[k]}: ${picks[k]}`), `Lighting: ${eng.night ? "evening" : "daytime"}`];
        open(wa("Hi Cansai Interiors! I designed this in your 3D planner:\n" + lines.join("\n") + "\nCan we talk?"), "_blank", "noopener");
      });
    },
    work(root) {
      let f = "all", g = "all";
      const apply = () => { $$(".wk", root).forEach((w) => w.classList.toggle("out", !((f === "all" || w.dataset.room === f) && (g === "all" || w.dataset.style === g)))); gsap.fromTo($$(".wk:not(.out)", root), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.03, duration: 0.5, ease: "power3.out" }); ScrollTrigger.refresh(); };
      const bind = (attr, set) => $$(`.tabs button[data-${attr}]`, root).forEach((b) => b.addEventListener("click", () => { $$(`.tabs button[data-${attr}]`, root).forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); set(b.dataset[attr]); apply(); }));
      bind("f", (v) => (f = v)); bind("g", (v) => (g = v));
      const lb = $("#lb", root);
      $$(".wk__b", root).forEach((b) => b.addEventListener("click", () => { $("img", lb).src = b.dataset.full; $("p", lb).textContent = b.nextElementSibling.textContent; lb.hidden = false; lenis && lenis.stop(); gsap.fromTo($("img", lb), { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" }); }));
      lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lb__x")) closeLb(); });
    },
    process(root) {
      $$(".tl li", root).forEach((li) => ScrollTrigger.create({ trigger: li, start: "top 60%", onEnter: () => li.classList.add("on"), onLeaveBack: () => li.classList.remove("on") }));
      gsap.from($$(".tl li", root), { x: -30, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: $(".tl", root), start: "top 80%", once: true } });
    },
    contact(root) {
      $$(".cq", root).forEach((g) => { const multi = g.dataset.multi === "1"; $$("button", g).forEach((b) => b.addEventListener("click", () => { if (!multi) $$("button", g).forEach((x) => x !== b && x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true")); gsap.fromTo(b, { scale: 0.92 }, { scale: 1, duration: 0.4, ease: "back.out(3)" }); })); });
      $("#sendBrief", root).addEventListener("click", () => {
        const get = (q) => $$(`.cq[data-q="${q}"] button[aria-pressed=true]`, root).map((b) => b.dataset.v || b.textContent.trim());
        const L = [["rooms", "Designing"], ["home", "Home"], ["style", "Styles I like"], ["when", "When"]].map(([q, l]) => { const v = get(q); return v.length ? `${l}: ${v.join(", ")}` : null; }).filter(Boolean);
        open(wa("Hi Cansai Interiors! I'd like a quote." + (L.length ? "\n" + L.join("\n") : "")), "_blank", "noopener");
      });
    },
  };
  function views(root, eng, stage) {
    const hint = $(".stage__hint", root);
    $$(".lab__views button", root).forEach((b, i) => { b.classList.toggle("on", i === 0); b.addEventListener("click", () => { $$(".lab__views button", root).forEach((x) => x.classList.remove("on")); b.classList.add("on"); eng.flyTo(b.dataset.view); if (eng.controls) eng.controls.autoRotate = b.dataset.view === "overview" && $("[data-engine=styles]", root) !== null; }); });
    stage.addEventListener("pointerdown", () => { hint && hint.classList.add("gone"); if (eng.controls) eng.controls.autoRotate = false; }, { once: true });
  }
  function closeLb() { const lb = $("#lb"); if (lb && !lb.hidden) { lb.hidden = true; lenis && lenis.start(); } }

  function init() {
    const root = $("#swup");
    markNav(); reveals(root); vhero(root); media(root); faqs(root); drags(root); chips(root); tilt(root); plans(root);
    const p = root.dataset.page; PAGES[p] && PAGES[p](root);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }
  function destroy() { ScrollTrigger.getAll().forEach((t) => t.kill()); gsap.killTweensOf("*"); alive.splice(0).forEach((a) => a.destroy()); }

  /* ---------- doors: close on leave, swing open on arrival ---------- */
  const doors = $("#doors"), dl = $(".door--l", doors), dr = $(".door--r", doors);
  const closeDoors = () => new Promise((r) => { doors.classList.add("on"); gsap.timeline({ onComplete: r }).fromTo(dl, { rotationY: -100, "--shade": 0 }, { rotationY: 0, "--shade": 1, duration: 0.7, ease: "power3.in" }, 0).fromTo(dr, { rotationY: 100 }, { rotationY: 0, duration: 0.7, ease: "power3.in" }, 0.04).to([dl, dr], { x: (i) => (i ? -3 : 3), duration: 0.08, yoyo: true, repeat: 1 }); });
  const openDoors = () => new Promise((r) => { gsap.timeline({ onComplete: () => { doors.classList.remove("on"); gsap.set([dl, dr], { clearProps: "all" }); r(); } }).to(dl, { rotationY: -105, duration: 1.1, ease: "power3.inOut" }, 0.05).to(dr, { rotationY: 105, duration: 1.1, ease: "power3.inOut" }, 0); });
  if (!reduce && window.Swup) {
    const swup = new Swup({ containers: ["#swup"], animationSelector: false, cache: true, linkSelector: 'a[href]:not([data-no-swup]):not([target]):not([href^="#"]):not([href^="tel:"]):not([href^="mailto:"]):not([download])' });
    swup.hooks.on("visit:start", () => { setMenu(false); setSearch(false); lenis && lenis.stop(); });
    swup.hooks.replace("animation:out:await", async (v) => { if (v.history.popstate) return; await closeDoors(); });
    swup.hooks.before("content:replace", destroy);
    swup.hooks.on("content:replace", () => { toTop(); ready = Promise.resolve(); init(); });
    swup.hooks.replace("animation:in:await", async (v) => { if (v.history.popstate) return; await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); await openDoors(); });
    swup.hooks.on("visit:end", () => { lenis && lenis.start(); ScrollTrigger.refresh(); });
  }
  document.addEventListener("click", (e) => { const a = e.target.closest('a[href*="#"]'); if (!a) return; const u = new URL(a.href, location.href); if (u.pathname !== location.pathname || !u.hash) return; const t = $(u.hash); if (!t) return; e.preventDefault(); goY(t.getBoundingClientRect().top + scrollY - 90); });

  /* ---------- loader: a floor plan draws itself, then the doors open ---------- */
  function loader() {
    const el = $("#loader"); if (!el) return Promise.resolve();
    let seen = false; try { seen = sessionStorage.getItem("aa-intro") === "1"; sessionStorage.setItem("aa-intro", "1"); } catch (e) {}
    if (reduce || seen) { el.remove(); return Promise.resolve(); }
    lenis && lenis.stop();
    const paths = $$("path", el); paths.forEach((p) => { const L = p.getTotalLength(); p.style.setProperty("--len", L); });
    const pct = $(".loader__pct b", el), o = { v: 0 };
    return new Promise((res) => gsap.timeline({ onComplete: () => { el.remove(); lenis && lenis.start(); res(); } })
      .to(o, { v: 100, duration: 2.4, ease: "power1.inOut", onUpdate: () => (pct.textContent = Math.round(o.v)) }, 0)
      .to(paths.slice(0, 4), { strokeDashoffset: 0, duration: 1.1, stagger: 0.18, ease: "power2.inOut" }, 0.1)
      .to(paths.slice(4), { strokeDashoffset: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }, 1.2)
      .to($(".loader__brand", el), { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 1.4)
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, 2.6));
  }
  let release; ready = new Promise((r) => (release = r));
  init();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => loader().then(() => release()));
})();
