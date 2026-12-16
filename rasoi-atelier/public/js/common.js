/* Rasoi Atelier: shared behaviour for every page */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const RA = (window.RA = { $, $$, reduce, fine, lenis: null, holds: [] });
  // heavy work (3D scenes) can ask the arriving shutters to stay closed until it is ready
  RA.hold = () => { let done; RA.holds.push(new Promise((r) => (done = r))); return done; };
  if (reduce) document.documentElement.classList.add("reduce");
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* smooth wheel scrolling on laptops; phones and tablets keep their native scroll */
  if (!reduce && fine && window.Lenis) {
    const lenis = (RA.lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true }));
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
  }
  RA.scrollTo = (y) => (RA.lenis ? RA.lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: typeof y === "number" ? y : y.getBoundingClientRect().top + scrollY, behavior: reduce ? "auto" : "smooth" }));

  /* nav: clear over the first screen, solid after it */
  const nav = $("#nav"), wa = $(".wa");
  const onScroll = () => {
    const y = scrollY;
    nav && nav.classList.toggle("is-solid", y > (RA.navAt || 60) || document.body.classList.contains("nav-solid"));
    wa && wa.classList.toggle("is-on", y > innerHeight * 0.8);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();


  /* ---------- colour themes: Ivory, Noir, Emerald ---------- */
  const THEMES = [["ivory", "Ivory", "#efe7da", "#a8814f"], ["noir", "Noir", "#141210", "#c9a46f"], ["emerald", "Emerald", "#0e2019", "#d4b57a"]];
  RA.theme = () => document.documentElement.dataset.theme || "ivory";
  RA.setTheme = (t) => {
    document.documentElement.dataset.theme = t; try { localStorage.setItem("ra-theme", t); } catch (e) {}
    $$("[data-theme-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeBtn === t)));
    const m = $('meta[name="theme-color"]'); if (m) m.content = { ivory: "#15110e", noir: "#0b0a09", emerald: "#0e2019" }[t];
    dispatchEvent(new CustomEvent("ra:theme", { detail: t }));
  };
  const themeUI = (cls) => `<div class="themes ${cls}" role="group" aria-label="Colour theme">${THEMES.map(([k, n, bg, ac]) => `<button type="button" data-theme-btn="${k}" aria-pressed="${k === RA.theme()}" title="${n} theme" aria-label="${n} theme"><i style="--bg:${bg};--ac:${ac}"></i><span>${n}</span></button>`).join("")}</div>`;
  if (nav) { const cta = $(".nav__cta", nav); (cta || nav.lastElementChild).insertAdjacentHTML("beforebegin", themeUI("themes--nav")); }
  const menuEl = $("#menu"); if (menuEl) { const f = $(".menu__foot", menuEl); f && f.insertAdjacentHTML("beforebegin", `<div class="menu__themes"><p>Colour theme</p>${themeUI("themes--menu")}</div>`); }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-theme-btn]"); if (b) RA.setTheme(b.dataset.themeBtn); });
  RA.setTheme(RA.theme());

  /* ---------- phones and tablets: a tab bar, so every section is one tap away ---------- */
  const page = document.body.dataset.page || "index";
  const ICON = {
    index: '<path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z"/>',
    collections: '<path d="M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z"/>',
    studio: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
    materials: '<circle cx="8" cy="8" r="3.2"/><circle cx="16" cy="8" r="3.2"/><circle cx="8" cy="16" r="3.2"/><circle cx="16" cy="16" r="3.2"/>',
    contact: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  };
  const TABS = [["index", "Home"], ["collections", "Kitchens"], ["studio", "Design 3D"], ["materials", "Materials"], ["contact", "Visit"]];
  const tab = document.createElement("nav"); tab.className = "tabbar"; tab.setAttribute("aria-label", "Sections");
  tab.innerHTML = TABS.map(([k, n]) => `<a href="${k}.html" class="tabbar__a${k === "studio" ? " tabbar__a--3d" : ""}"${k === page ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg><span>${n}</span></a>`).join("");
  document.body.appendChild(tab);

  /* phones: a clear "where next" at the end of every page */
  const NEXT = { collections: ["Kitchens", "Six collections, from teak to lacquer."], studio: ["Design in 3D", "Pick a layout and finishes, see it live."], materials: ["Materials", "Stone, wood and hardware, up close."], process: ["How it works", "Five steps, from chai to handover."], projects: ["Our work", "Kitchens we have fitted across India."], contact: ["Book a visit", "Free studio visit and 3D drawings."] };
  const order = ["studio", "collections", "materials", "process", "projects", "contact"].filter((k) => k !== page);
  const foot = $(".foot");
  if (foot) {
    const nx = document.createElement("section"); nx.className = "next";
    nx.innerHTML = `<p class="kicker">Where to next</p><div class="next__grid">${order.map((k, i) => `<a class="next__card${i === 0 ? " is-main" : ""}" href="${k}.html"><b>${NEXT[k][0]}</b><span>${NEXT[k][1]}</span><i>→</i></a>`).join("")}</div>`;
    foot.parentNode.insertBefore(nx, foot);
  }

  /* phone menu */
  const burger = $("#burger"), menu = $("#menu");
  burger && burger.addEventListener("click", () => {
    const open = !document.body.classList.contains("menu-open");
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open); menu.setAttribute("aria-hidden", !open);
    if (RA.lenis) open ? RA.lenis.stop() : RA.lenis.start();
    if (open) gsap.fromTo($$("#menu nav a"), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "expo.out", delay: 0.2 });
  });

  /* back to top */
  $$("[data-top]").forEach((b) => b.addEventListener("click", () => RA.scrollTo(0)));

  /* ---------- page transition: five shutters close, the next page opens them ---------- */
  const sh = $("#shutters"), bars = sh ? $$("i", sh) : [], word = sh ? $("b", sh) : null;
  let leaving = false;
  function leave(href) {
    if (leaving) return; leaving = true; RA.leaving = true;
    try { sessionStorage.setItem("ra-tr", "1"); } catch (e) {}
    if (reduce || !sh) { location.href = href; return; }
    RA.lenis && RA.lenis.stop();
    sh.style.pointerEvents = "auto";
    // navigate on a timer too, so a busy page (3D, video) can never hold the click hostage
    const go = () => { if (go.done) return; go.done = 1; location.href = href; };
    setTimeout(go, 1250);
    gsap.set(bars, { transformOrigin: (i) => (i % 2 ? "50% 100%" : "50% 0%") });
    gsap.timeline({ onComplete: go })
      .fromTo(bars, { scaleY: 0 }, { scaleY: 1, duration: 0.75, ease: "power4.inOut", stagger: { each: 0.06, from: "center" } })
      .fromTo(word, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, 0.45)
      .to({}, { duration: 0.1 });
  }
  function arrive() {
    const html = document.documentElement;
    let was = false; try { was = !!sessionStorage.getItem("ra-tr"); sessionStorage.removeItem("ra-tr"); sessionStorage.setItem("ra-seen", "1"); } catch (e) {}
    const intro = html.classList.contains("is-intro");
    RA.arrived = (was || intro) && html.classList.contains("tr-on");
    RA.intro = intro;
    if (!RA.arrived || !sh) { html.classList.remove("tr-on", "is-intro"); return; }
    // hold the closed shutters with inline styles, then drop the class so nothing can flash
    gsap.set(bars, { scaleY: 1, transformOrigin: (i) => (i % 2 ? "50% 0%" : "50% 100%") }); gsap.set(word, { opacity: intro ? 0 : 1 });
    html.classList.remove("tr-on");
    const open = () => gsap.timeline({ onComplete: () => { gsap.set([bars, word], { clearProps: "all" }); sh.style.pointerEvents = ""; html.classList.remove("is-intro"); } })
      .to(word, { opacity: 0, y: -10, duration: 0.35, ease: "power2.in" }, 0)
      .to(bars, { scaleY: 0, duration: 0.95, ease: "power4.inOut", stagger: { each: 0.07, from: "edges" } }, 0.15);
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    const domReady = new Promise((r) => (document.readyState !== "loading" ? r() : addEventListener("DOMContentLoaded", r)));
    const ready = Promise.all([Promise.race([fontsReady, new Promise((r) => setTimeout(r, 700))]), domReady.then(() => Promise.all(RA.holds))]);
    const capped = Promise.race([ready, new Promise((r) => setTimeout(r, 3500))]);
    if (!intro) { capped.then(() => requestAnimationFrame(() => requestAnimationFrame(open))); return; }
    // first visit: the wordmark rises letter by letter, a brass line draws, a quiet count, then the shutters open
    const letters = $$(".intro__word span"), line = $(".intro__line"), meta = $(".intro__meta"), pct = $("#introPct"), box = $("#intro");
    const n = { v: 0 };
    const t = gsap.timeline();
    t.to(letters, { y: 0, duration: 1.1, stagger: 0.045, ease: "expo.out" }, 0.15)
     .to(line, { scaleX: 1, duration: 1.4, ease: "power3.inOut" }, 0.35)
     .to(meta, { opacity: 1, duration: 0.6 }, 0.6)
     .to(n, { v: 100, duration: 1.5, ease: "power2.inOut", onUpdate: () => (pct.textContent = String(Math.round(n.v)).padStart(3, "0")) }, 0.4);
    Promise.all([capped, new Promise((r) => setTimeout(r, 2000))]).then(() => {
      gsap.timeline()
        .to(letters, { yPercent: -110, duration: 0.7, stagger: 0.025, ease: "power3.in" }, 0)
        .to([line, meta], { opacity: 0, duration: 0.4 }, 0.1)
        .add(() => { box.style.display = "none"; open(); }, 0.75);
    });
  }
  arrive();
  addEventListener("pageshow", (e) => { if (e.persisted) { leaving = false; document.documentElement.classList.remove("tr-on"); gsap.set(bars, { scaleY: 0 }); gsap.set(word, { opacity: 0 }); RA.lenis && RA.lenis.start(); } });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a"); if (!a) return;
    const href = a.getAttribute("href");
    if (!href || a.target || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (/^(https?:|mailto:|tel:|#)/.test(href) && !href.startsWith(location.origin)) return;
    if (!/\.html(\?|#|$)/.test(href)) return;
    const url = new URL(href, location.href);
    if (url.pathname === location.pathname && url.hash) return;
    e.preventDefault();
    if (document.body.classList.contains("menu-open")) document.body.classList.remove("menu-open");
    leave(url.href);
  });

  /* ---------- reveals ---------- */
  RA.start = () => {
    if (reduce) return;
    // headings: each line rises out of a mask
    $$("[data-lines]").forEach((el) => {
      const spans = $$(".line-mask > span", el);
      gsap.fromTo(spans, { yPercent: 105 }, { yPercent: 0, duration: 1.2, stagger: 0.09, ease: "expo.out", delay: el.closest(".ph, .hero") ? (RA.intro ? 2.9 : RA.arrived ? 0.65 : 0.2) : 0, scrollTrigger: el.closest(".ph, .hero") ? null : { trigger: el, start: "top 86%", once: true } });
    });
    ScrollTrigger.batch(".rv", { start: "top 88%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: "expo.out" }) });
    // slow image drift inside its frame
    $$("[data-par]").forEach((img) => {
      const amt = parseFloat(img.dataset.par) || 12;
      gsap.fromTo(img, { yPercent: -amt }, { yPercent: amt * 0.4, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
    // frames that open from the middle
    $$("[data-open]").forEach((el) => gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 35%", scrub: 0.6 } }));
    // header photos drift as you leave
    $$(".ph__bg").forEach((bg) => gsap.to(bg, { yPercent: 12, scale: 1.06, ease: "none", scrollTrigger: { trigger: bg.parentElement, start: "top top", end: "bottom top", scrub: true } }));
  };

  /* ---------- films: hd on laptops, lighter on phones, only playing while on screen ---------- */
  const small = matchMedia("(max-width: 860px)").matches;
  const vids = $$("video[data-mix]");
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting) {
      if (!v.src) { v.src = `https://assets.mixkit.co/videos/${v.dataset.mix}/${v.dataset.mix}-${small ? 720 : 1080}.mp4`; }
      const p = v.play(); p && p.catch(() => {});
    } else v.pause();
  }), { rootMargin: "200px 0px" });
  vids.forEach((v) => { v.muted = true; v.playsInline = true; v.loop = true; v.addEventListener("playing", () => v.classList.add("is-live")); io.observe(v); });

  /* faq */
  $$(".qa button").forEach((b) => b.addEventListener("click", () => { b.parentElement.classList.toggle("is-open"); setTimeout(() => ScrollTrigger.refresh(), 650); }));

  /* refresh once everything (images, fonts) has a size */
  let lastW = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; ScrollTrigger.refresh(); } });
  addEventListener("load", () => ScrollTrigger.refresh());

  if (!document.body.dataset.wait) RA.start();
})();

/* ---------- Find your kitchen: three taps to a starting point ---------- */
(() => {
  const RA = window.RA, { $, $$ } = RA;
  const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
  const C = {
    noor: ["Noor", "Ivory lacquer", "1556911220-bff31c812dba", "Bright, calm and timeless. Ivory lacquer with Statuario and brushed brass."],
    van: ["Van", "Sage matte", "1770989231010-c736f3aeffd2", "Soft sage that hides fingerprints, built for a kitchen that works every day."],
    dhoop: ["Dhoop", "Natural oak veneer", "1759239572496-4ec13e7643d6", "Warm oak, oiled not lacquered, and handleless so it stays quiet."],
    sheesham: ["Sheesham", "Fluted walnut", "1785535573603-c814a46d7152", "Our signature fluted walnut with brass. The kitchen guests walk over to touch."],
    raat: ["Raat", "Graphite matte", "1600684388091-627109f3cd60", "Graphite from floor to ceiling, Nero Marquina and light only where you need it."],
    mitti: ["Mitti", "Terracotta suede", "1628797285815-453c1d0d21e3", "Terracotta, Burma teak and black pulls. Earthy and very hard to tire of."],
  };
  const LAY = { lshape: "L shape", island: "Island", ushape: "U shape", parallel: "Parallel" };
  const TOP = { statuario: "Statuario marble", quartz: "Kashmir quartz", nero: "Nero Marquina", teak: "Burma teak" };
  const Q = [
    { k: "home", q: "Where is the kitchen?", a: [["apartment", "An apartment", "1617228069096-4638a7ffc906"], ["villa", "A villa or bungalow", "1682888813913-e13f18692019"], ["farm", "A farmhouse", "1628797285815-453c1d0d21e3"]] },
    { k: "look", q: "Which feels like home?", a: [["light", "Light and airy", "1556911220-bff31c812dba"], ["wood", "Warm wood", "1759239572496-4ec13e7643d6"], ["dark", "Dark and dramatic", "1600684388091-627109f3cd60"], ["earth", "Earthy colour", "1770989231010-c736f3aeffd2"]] },
    { k: "cook", q: "How will you use it?", a: [["daily", "Daily Indian cooking", "1556912167-f556f1f39fdf"], ["host", "Cooking and hosting", "1649083048391-1c9e82472f65"], ["light", "Mostly light meals", "1610276173132-c47d148ab626"]] },
  ];
  function pick(a) {
    const shutter = { light: a.cook === "daily" ? "van" : "noor", wood: a.home === "villa" || a.cook === "host" ? "sheesham" : "dhoop", dark: "raat", earth: a.home === "farm" ? "mitti" : "van" }[a.look];
    const layout = a.home === "apartment" ? (a.cook === "host" ? "island" : "lshape") : a.home === "farm" ? (a.cook === "host" ? "island" : "ushape") : "island";
    const top = a.look === "dark" ? "nero" : a.home === "farm" && a.look === "earth" ? "teak" : a.cook === "daily" ? "quartz" : "statuario";
    const handle = shutter === "dhoop" || shutter === "raat" ? "gola" : shutter === "mitti" ? "black" : shutter === "van" ? "knob" : "brass";
    return { shutter, layout, top, handle };
  }
  let el, ans = {};
  function build() {
    el = document.createElement("div"); el.className = "guide"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Find your kitchen");
    el.innerHTML = `<div class="guide__top"><p class="guide__brand">Find your kitchen</p><div class="guide__dots"><i></i><i></i><i></i></div><button class="guide__x" aria-label="Close">Close</button></div><div class="guide__body" id="guideBody"></div>`;
    document.body.appendChild(el);
    $(".guide__x", el).addEventListener("click", close);
    addEventListener("keydown", (e) => e.key === "Escape" && el.classList.contains("is-on") && close());
  }
  function step(i) {
    const body = $("#guideBody", el);
    $$(".guide__dots i", el).forEach((d, j) => d.classList.toggle("is-on", j <= i));
    if (i >= Q.length) return result();
    const q = Q[i];
    body.innerHTML = `<h2 class="guide__q">${q.q}</h2><div class="guide__opts guide__opts--${q.a.length}">${q.a.map(([v, t, img]) => `<button class="gopt" data-v="${v}"><img src="${U(img, 700)}" alt="" loading="lazy"><span>${t}</span></button>`).join("")}</div>${i ? `<button class="guide__back">Back</button>` : ""}`;
    gsap.fromTo($$(".guide__q, .gopt", body), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: "expo.out" });
    $$(".gopt", body).forEach((b) => b.addEventListener("click", () => {
      ans[q.k] = b.dataset.v; b.classList.add("is-on");
      gsap.to($$(".gopt", body).filter((x) => x !== b), { opacity: 0.25, duration: 0.3 });
      setTimeout(() => step(i + 1), 420);
    }));
    const back = $(".guide__back", body); back && back.addEventListener("click", () => step(i - 1));
  }
  function result() {
    const r = pick(ans), c = C[r.shutter], body = $("#guideBody", el);
    const q = new URLSearchParams({ layout: r.layout, shutter: r.shutter, top: r.top, handle: r.handle, mood: "evening" });
    body.innerHTML = `<div class="gres"><div class="gres__img"><img src="${U(c[2], 1200)}" alt="${c[0]} kitchen"></div><div class="gres__txt">
      <p class="kicker">Your starting point</p><h2 class="gres__name">${c[0]}</h2><p class="gres__kind">${c[1]} · ${LAY[r.layout]} · ${TOP[r.top]}</p><p>${c[3]}</p>
      <div class="gres__ctas"><a class="btn btn--fill" href="studio.html?${q}">See it in 3D</a><a class="btn btn--light" href="contact.html">Book a visit to see it</a></div>
      <button class="guide__back" data-restart>Start again</button></div></div>`;
    gsap.fromTo($$(".gres__img, .gres__txt > *", body), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: "expo.out" });
    $("[data-restart]", body).addEventListener("click", () => { ans = {}; step(0); });
    $$(".gres a", body).forEach((a) => a.addEventListener("click", () => el.classList.remove("is-on")));
  }
  function open() { if (!el) build(); ans = {}; el.classList.add("is-on"); document.body.classList.add("guide-open"); RA.lenis && RA.lenis.stop(); step(0); }
  function close() { el.classList.remove("is-on"); document.body.classList.remove("guide-open"); RA.lenis && RA.lenis.start(); }
  RA.openGuide = open;
  document.addEventListener("click", (e) => { if (e.target.closest("[data-guide]")) { e.preventDefault(); document.body.classList.remove("menu-open"); open(); } });
})();
