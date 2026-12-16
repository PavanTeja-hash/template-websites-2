/* Sutradhar: shared behaviour */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const ST = (window.ST = { $, $$, reduce, fine, lenis: null, holds: [] });
  ST.hold = () => { let done; ST.holds.push(new Promise((r) => (done = r))); return done; };
  if (reduce) document.documentElement.classList.add("reduce");
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* smooth wheel on laptops only; touch keeps its native scroll */
  if (!reduce && fine && window.Lenis) {
    const lenis = (ST.lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) }));
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
  }
  ST.scrollTo = (y) => (ST.lenis ? ST.lenis.scrollTo(y, { duration: 1.3 }) : scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" }));

  /* nav goes dark once you leave the top */
  const nav = $("#nav"), pill = $(".pill");
  const onScroll = () => { const y = scrollY; nav.classList.toggle("is-solid", y > 40); pill && pill.classList.toggle("is-on", y > innerHeight * 0.9); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* menu */
  const burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click", () => {
    const open = !document.body.classList.contains("menu-open");
    document.body.classList.toggle("menu-open", open); burger.setAttribute("aria-expanded", open); menu.setAttribute("aria-hidden", !open);
    if (ST.lenis) open ? ST.lenis.stop() : ST.lenis.start();
    if (open) gsap.fromTo($$("#menu nav a"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "expo.out", delay: 0.25 });
  });
  $$("[data-top]").forEach((b) => b.addEventListener("click", () => ST.scrollTo(0)));

  /* ---------- the plank: a dark board that drops over the page and lifts off the next one ---------- */
  const plank = $("#plank"), word = $(".plank__word"), sub = $(".plank__sub"), joint = $(".joint");
  let leaving = false;
  function leave(href) {
    if (leaving) return; leaving = ST.leaving = true;
    try { sessionStorage.setItem("st-tr", "1"); } catch (e) {}
    if (reduce) return (location.href = href);
    ST.lenis && ST.lenis.stop();
    const go = () => { if (go.d) return; go.d = 1; location.href = href; };
    setTimeout(go, 1150);
    plank.style.pointerEvents = "auto";
    gsap.set(word, { opacity: 0, y: 30 });
    gsap.timeline({ onComplete: go })
      .fromTo(plank, { yPercent: -101 }, { yPercent: 0, duration: 0.8, ease: "power4.inOut" })
      .to(word, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.45);
  }
  function arrive() {
    const html = document.documentElement;
    let was = false; try { was = !!sessionStorage.getItem("st-tr"); sessionStorage.removeItem("st-tr"); sessionStorage.setItem("st-seen", "1"); } catch (e) {}
    const first = html.classList.contains("first");
    ST.first = first; ST.arrived = html.classList.contains("cov");
    if (!ST.arrived) return;
    gsap.set(plank, { yPercent: 0 }); gsap.set(word, { opacity: first ? 0 : 1 });
    html.classList.remove("cov");
    const lift = () => gsap.timeline({ onComplete: () => { plank.style.pointerEvents = ""; html.classList.remove("first"); gsap.set([word, sub, joint], { clearProps: "opacity,transform" }); } })
      .to([word, sub, joint], { opacity: 0, y: -30, duration: 0.4, ease: "power2.in", stagger: 0.04 }, 0)
      .to(plank, { yPercent: -101, duration: 0.95, ease: "power4.inOut" }, 0.15);
    const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    const dom = new Promise((r) => (document.readyState !== "loading" ? r() : addEventListener("DOMContentLoaded", r)));
    const ready = Promise.race([Promise.all([Promise.race([fonts, new Promise((r) => setTimeout(r, 800))]), dom.then(() => Promise.all(ST.holds))]), new Promise((r) => setTimeout(r, 3500))]);
    if (!first) return ready.then(() => requestAnimationFrame(() => requestAnimationFrame(lift)));
    // first visit: a mortise and a tenon slide together, the name is stamped, then the board lifts
    const A = $(".joint__a"), B = $(".joint__b");
    gsap.set(joint, { opacity: 1 }); gsap.set(A, { x: -70, opacity: 0 }); gsap.set(B, { x: 70, opacity: 0 });
    word.innerHTML = word.textContent.split("").map((c) => `<span style="display:inline-block">${c}</span>`).join("");
    const t = gsap.timeline();
    t.to([A, B], { opacity: 1, duration: 0.4 }, 0.1)
     .to([A, B], { x: 0, duration: 0.9, ease: "expo.inOut" }, 0.2)
     .fromTo(joint, { scale: 1 }, { scale: 1.06, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" }, 1.08)
     .set(word, { opacity: 1 }, 1.1)
     .fromTo($$("span", word), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.035, ease: "expo.out" }, 1.1)
     .fromTo(sub, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.4);
    Promise.all([ready, new Promise((r) => setTimeout(r, 2300))]).then(lift);
  }
  arrive();
  addEventListener("pageshow", (e) => { if (e.persisted) { leaving = ST.leaving = false; gsap.set(plank, { yPercent: -101 }); plank.style.pointerEvents = ""; ST.lenis && ST.lenis.start(); } });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a"); if (!a) return;
    const href = a.getAttribute("href");
    if (!href || a.target || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (/^(mailto:|tel:|https?:|#)/.test(href)) return;
    if (!/\.html/.test(href)) return;
    const url = new URL(href, location.href);
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
    e.preventDefault(); document.body.classList.remove("menu-open"); leave(url.href);
  });

  /* ---------- cursor with a word, laptops only ---------- */
  const cur = $("#cursor");
  if (fine && cur && !reduce) {
    const lab = $("span", cur); let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; cur.classList.add("is-on"); const t = e.target.closest("[data-cursor]"); cur.classList.toggle("is-big", !!t); if (t) lab.textContent = t.dataset.cursor; }, { passive: true });
    document.addEventListener("pointerleave", () => cur.classList.remove("is-on"));
    gsap.ticker.add(() => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; cur.style.transform = `translate(${cx}px,${cy}px)`; });
  }

  /* ---------- reveals ---------- */
  ST.start = () => {
    if (reduce) return;
    $$("[data-split]").forEach((el) => {
      const lines = $$(":scope > span > span", el);
      const top = !!el.closest(".ph, .hero");
      gsap.fromTo(lines, { yPercent: 105 }, { yPercent: 0, duration: 1.15, stagger: 0.08, ease: "expo.out", delay: top ? (ST.first ? 2.9 : ST.arrived ? 0.7 : 0.15) : 0, scrollTrigger: top ? null : { trigger: el, start: "top 88%", once: true } });
    });
    ScrollTrigger.batch(".rv", { start: "top 90%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.07, ease: "expo.out" }) });
    $$("[data-par]").forEach((img) => { const a = +img.dataset.par || 10; gsap.fromTo(img, { yPercent: -a }, { yPercent: a * 0.3, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } }); });
    $$("[data-clip]").forEach((el) => gsap.to(el, { clipPath: "inset(0 0 0% 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 85%", once: true } }));
    $$(".ph__bg").forEach((bg) => gsap.to(bg, { yPercent: 10, ease: "none", scrollTrigger: { trigger: bg.parentElement, start: "top top", end: "bottom top", scrub: true } }));
    const nx = $(".next");
    nx && gsap.from($$(".next__t, .next__arrow", nx), { y: 60, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: nx, start: "top 90%", once: true } });
  };

  /* ---------- films: hd on laptops, lighter on phones, playing only on screen ---------- */
  const small = matchMedia("(max-width: 860px)").matches;
  const io = new IntersectionObserver((ens) => ens.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting) { if (!v.src) v.src = `https://assets.mixkit.co/videos/${v.dataset.mix}/${v.dataset.mix}-${small ? 720 : 1080}.mp4`; const p = v.play(); p && p.catch(() => {}); }
    else v.pause();
  }), { rootMargin: "200px 0px" });
  $$("video[data-mix]").forEach((v) => { v.muted = true; v.playsInline = true; v.loop = true; v.addEventListener("playing", () => v.classList.add("is-live")); io.observe(v); });

  let lastW = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; ScrollTrigger.refresh(); } });
  addEventListener("load", () => ScrollTrigger.refresh());
  if (!document.body.dataset.wait) ST.start();
})();
