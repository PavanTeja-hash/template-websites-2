/* Little Banyan Preschool · the painted-wall website */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const WA = "919000000000";

  gsap.registerPlugin(ScrollTrigger);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  scrollTo(0, 0);

  /* ---------- smooth scroll ---------- */
  const lenis = new Lenis({ lerp: .1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();

  /* ---------- nav ---------- */
  const nav = $("#nav"), burger = $("#burger"), mnav = $("#mnav");
  lenis.on("scroll", ({ scroll }) => nav.classList.toggle("is-solid", scroll > 20));
  const links = $$(".nav__links a");
  ["about", "programs", "day", "play", "campus", "admissions"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    ScrollTrigger.create({
      trigger: el, start: "top 45%", end: "bottom 45%",
      onToggle: s => { if (s.isActive) links.forEach(a => a.classList.toggle("is-on", a.getAttribute("href") === "#" + id)); }
    });
  });
  ScrollTrigger.create({ trigger: "#hero", start: "top top", end: "bottom 45%", onEnter: () => links.forEach(a => a.classList.remove("is-on")), onEnterBack: () => links.forEach(a => a.classList.remove("is-on")) });

  const setMenu = open => {
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mnav.classList.toggle("is-open", open);
    mnav.setAttribute("aria-hidden", !open);
    open ? lenis.stop() : lenis.start();
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));

  /* fake smooth travel: the page whooshes out, jumps, and floats back in. Never gets stuck in pinned sections. */
  let busy = false;
  function travel(target) {
    if (busy) return;
    const el = target === "#top" ? document.body : $(target);
    if (!el) return;
    busy = true;
    const y = target === "#top" ? 0 : el.getBoundingClientRect().top + lenis.scroll - (innerWidth < 560 ? 60 : 66);
    const dir = y > lenis.scroll ? 1 : -1;
    const parts = [$("main"), $(".foot")];
    if (reduce) { lenis.scrollTo(y, { immediate: true, force: true }); busy = false; return; }
    gsap.timeline({ onComplete: () => { busy = false; gsap.set(parts, { clearProps: "all" }); ScrollTrigger.refresh(); } })
      .to(parts, { y: -70 * dir, opacity: 0, filter: "blur(10px)", duration: .35, ease: "power2.in" })
      .add(() => { lenis.scrollTo(y, { immediate: true, force: true }); ScrollTrigger.update(); })
      .fromTo(parts, { y: 70 * dir, opacity: 0, filter: "blur(10px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: .6, ease: "power3.out" });
  }
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute("href");
    if (h.length < 2) return;
    e.preventDefault();
    if (mnav.classList.contains("is-open")) { setMenu(false); setTimeout(() => travel(h), 250); }
    else travel(h);
  });

  /* ---------- split headings into letters (words never break) ---------- */
  $$(".split").forEach(h => {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w";
            [...part].forEach(c => { const s = document.createElement("span"); s.className = "ch"; s.textContent = c; w.appendChild(s); });
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(h);
  });
  // GSAP "from" tweens on elements that also have CSS transform transitions: switch the CSS transition off while GSAP runs
  const pop = (targets, vars) => {
    const els = gsap.utils.toArray(targets);
    els.forEach(el => el.style.transition = "none");
    const done = vars.onComplete;
    return gsap.from(els, Object.assign({}, vars, { onComplete() { gsap.set(els, { clearProps: "transform,opacity,transition" }); done && done(); } }));
  };
  const letterIn = (h, opts = {}) => gsap.from($$(".ch", h), Object.assign({ yPercent: 110, rotation: () => gsap.utils.random(-25, 25), opacity: 0, duration: .8, ease: "back.out(2.2)", stagger: .022 }, opts));

  /* ---------- hero ---------- */
  const scene = $("#scene");
  // railway sleepers
  const sl = $("#sleepers");
  let sh = "";
  for (let x = 6; x < 1600; x += 34) sh += `<rect x="${x}" y="566" width="16" height="22" rx="3"/>`;
  sl.innerHTML = sh;
  // phones: show the animals part of the wall
  const fitScene = () => scene.setAttribute("viewBox", innerWidth <= 860 ? "730 0 800 600" : "0 0 1600 600");
  fitScene();
  addEventListener("resize", fitScene);

  // the train loops across the wall
  const train = $("#train");
  const trainLoop = gsap.fromTo(train, { x: -760 }, { x: 1700, duration: 20, ease: "none", repeat: -1, paused: true });
  gsap.to(".train__body", { y: -3, duration: .25, ease: "sine.inOut", yoyo: true, repeat: -1 });

  // pointer parallax on the painted layers
  const layers = $$("[data-depth]", scene).concat($$(".mural__sky [data-depth]"));
  ScrollTrigger.create({ trigger: "#mural", start: "top bottom", end: "bottom top", onToggle: st => st.isActive ? trainLoop.play() : trainLoop.pause() });
  if (fine && !reduce) {
    const qs = layers.map(l => ({ x: gsap.quickTo(l, "x", { duration: 1.2, ease: "power3.out" }), y: gsap.quickTo(l, "y", { duration: 1.2, ease: "power3.out" }), d: +l.dataset.depth }));
    $("#mural").addEventListener("pointermove", e => {
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      qs.forEach(q => { q.x(-nx * 60 * q.d); q.y(-ny * 24 * q.d); });
    });
  }
  // scroll parallax as the hero leaves
  gsap.to(".hero__text", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__media", { yPercent: 18, scale: 1.08, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });

  /* ---------- hero video: real children at play, a few clips cross-fading ---------- */
  const CLIPS = ["https://assets.mixkit.co/videos/6169/6169-720.mp4", "https://assets.mixkit.co/videos/48247/48247-720.mp4", "https://assets.mixkit.co/videos/5957/5957-720.mp4"];
  const va = $("#hv-a"), vb = $("#hv-b");
  let clip = 0, front = va, back = vb;
  const play = v => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  front.src = CLIPS[0]; play(front);
  back.src = CLIPS[1]; back.load();
  const swap = () => {
    clip = (clip + 1) % CLIPS.length;
    back.currentTime = 0; play(back);
    back.classList.add("is-on"); front.classList.remove("is-on");
    const old = front; front = back; back = old;
    setTimeout(() => { back.src = CLIPS[(clip + 1) % CLIPS.length]; back.load(); }, 1400);
  };
  [va, vb].forEach(v => {
    v.addEventListener("timeupdate", () => { if (v === front && v.duration && v.currentTime > v.duration - 1.2 && !v._swapped) { v._swapped = true; swap(); } });
    v.addEventListener("playing", () => { v._swapped = false; });
    v.addEventListener("error", () => { if (v === front) swap(); });
  });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) play(front); });

  /* ---------- tap the painted friends ---------- */
  const say = $("#say"), mural = $("#mural");
  let sayT = 0;
  const speak = (txt, el) => {
    const r = el.getBoundingClientRect(), m = mural.getBoundingClientRect();
    say.textContent = txt;
    say.style.left = (r.left + r.width / 2 - m.left) + "px";
    say.style.top = (r.top - m.top + 10) + "px";
    say.classList.remove("is-on"); void say.offsetWidth; say.classList.add("is-on");
    clearTimeout(sayT); sayT = setTimeout(() => say.classList.remove("is-on"), 1800);
  };
  const hop = el => gsap.fromTo(el, { y: 0 }, { y: -26, duration: .22, ease: "power2.out", yoyo: true, repeat: 1 });
  $(".scene .elephant").addEventListener("click", e => { const g = e.currentTarget; speak("Hi! I am Ellie", g); hop(g.firstElementChild); const sp = $(".spray", g); sp.classList.add("is-big"); setTimeout(() => sp.classList.remove("is-big"), 2400); });
  $(".scene .giraffe").addEventListener("click", e => { const g = e.currentTarget; speak("Munch munch!", g); hop(g.firstElementChild); });
  $(".scene .school").addEventListener("click", e => { speak("Welcome to school!", e.currentTarget); });
  $("#train").addEventListener("click", e => { speak("Choo choo!", e.currentTarget); confettiBurst(e.clientX, e.clientY, 60); gsap.to(trainLoop, { timeScale: 3, duration: .3, yoyo: true, repeat: 1, repeatDelay: 1 }); });

  /* ---------- floating doodles ---------- */
  $$(".dd").forEach(d => gsap.to(d, { y: () => +d.dataset.speed * innerHeight * 2, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 1 } }));

  /* ---------- section reveals ---------- */
  function reveals() {
    $$(".sec .split, .day .split").forEach(h => {
      letterIn(h, { scrollTrigger: { trigger: h, start: "top 85%", once: true } });
    });
    $$(".kicker").forEach(k => gsap.from(k, { x: -30, opacity: 0, duration: .7, ease: "power3.out", scrollTrigger: { trigger: k, start: "top 88%", once: true } }));
    $$(".lead").forEach(k => gsap.from(k, { y: 30, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: k, start: "top 90%", once: true } }));

    // about
    $$(".count").forEach(c => {
      const to = +c.dataset.to, plus = c.hasAttribute("data-plus");
      ScrollTrigger.create({ trigger: c, start: "top 90%", once: true, onEnter: () => {
        const o = { v: 0 };
        gsap.to(o, { v: to, duration: 2, ease: "power2.out", onUpdate: () => c.textContent = Math.round(o.v).toLocaleString("en-IN") + (plus ? "+" : "") });
      } });
    });
    gsap.from(".stats div", { y: 60, rotation: () => gsap.utils.random(-8, 8), opacity: 0, duration: .9, ease: "back.out(1.8)", stagger: .12, scrollTrigger: { trigger: ".stats", start: "top 90%", once: true } });
    const dp = $(".dp");
    if (dp) {
      const len = dp.getTotalLength();
      gsap.set(dp, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(dp, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".about__art", start: "top 80%", end: "bottom 50%", scrub: 1 } });
    }
    gsap.from(".about .polaroid", { y: 120, rotation: (i) => i ? 25 : -25, opacity: 0, duration: 1.1, ease: "back.out(1.6)", stagger: .2, scrollTrigger: { trigger: ".about__art", start: "top 80%", once: true } });
    gsap.from(".values p", { x: -60, opacity: 0, duration: .8, ease: "power3.out", stagger: .12, scrollTrigger: { trigger: ".values", start: "top 92%", once: true } });

    // doors swing open one by one, then close again
    gsap.from(".door", { y: 120, opacity: 0, duration: 1, ease: "back.out(1.5)", stagger: .1, scrollTrigger: { trigger: ".doors", start: "top 85%", once: true,
      onEnter: () => { if (!fine) return; $$(".door").forEach((d, i) => { setTimeout(() => d.classList.add("is-open"), 900 + i * 220); setTimeout(() => d.classList.remove("is-open"), 2300 + i * 220); }); } } });

    // name train
    gsap.from(".nametrain__stage", { scale: .8, rotation: -4, opacity: 0, duration: 1.2, ease: "back.out(1.6)", scrollTrigger: { trigger: ".nametrain__stage", start: "top 85%", once: true } });

    // games board
    gsap.from(".board", { y: 80, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".board", start: "top 88%", once: true } });
    pop(".tab", { y: 30, opacity: 0, duration: .6, ease: "back.out(2)", stagger: .08, scrollTrigger: { trigger: ".tabs", start: "top 90%", once: true } });

    // safety
    pop(".feat", { y: 80, rotation: () => gsap.utils.random(-6, 6), opacity: 0, duration: .9, ease: "back.out(1.6)", stagger: .08, scrollTrigger: { trigger: ".feats", start: "top 88%", once: true } });

    // campus
    gsap.from(".wall .shot", { y: 100, rotation: () => gsap.utils.random(-20, 20), opacity: 0, duration: 1, ease: "back.out(1.5)", stagger: .08, scrollTrigger: { trigger: ".wall", start: "top 85%", once: true } });
    // parents
    gsap.from(".revs", { y: 80, opacity: 0, duration: 1, ease: "back.out(1.4)", scrollTrigger: { trigger: ".revs", start: "top 88%", once: true } });
    // the painted wall comes alive when it scrolls in
    ScrollTrigger.create({ trigger: "#mural", start: "top 70%", once: true, onEnter: () => {
      gsap.to(".rainbow path", { strokeDashoffset: 0, duration: 1.4, ease: "power2.out", stagger: .08 });
      gsap.from(".sun", { scale: 0, rotation: -120, duration: 1.2, ease: "back.out(1.7)" });
      gsap.from(".scene .school", { y: 80, opacity: 0, duration: .9, ease: "back.out(1.6)", delay: .1 });
      gsap.from(".scene .elephant", { y: 120, opacity: 0, duration: 1, ease: "back.out(1.4)", delay: .25 });
      gsap.from([".scene .tree", ".scene .giraffe"], { y: 140, opacity: 0, duration: 1.1, ease: "back.out(1.3)", stagger: .1, delay: .35 });
      gsap.from(".mc", { x: 200, opacity: 0, duration: 1.4, ease: "power3.out", stagger: .15 });
    } });
    // big footer logo
    gsap.from(".biglogo__tree", { scale: .3, y: 60, opacity: 0, duration: 1.1, ease: "back.out(1.8)", scrollTrigger: { trigger: ".biglogo", start: "top 90%", once: true } });
    pop(".biglogo__name span", { y: 90, rotation: () => gsap.utils.random(-40, 40), opacity: 0, duration: .9, ease: "back.out(2.4)", stagger: .05, scrollTrigger: { trigger: ".biglogo", start: "top 85%", once: true } });
    // admissions
    gsap.from(".steps li", { x: -60, opacity: 0, duration: .8, ease: "power3.out", stagger: .12, scrollTrigger: { trigger: ".steps", start: "top 88%", once: true } });
    gsap.from(".form", { y: 80, rotation: 3, opacity: 0, duration: 1, ease: "back.out(1.4)", scrollTrigger: { trigger: ".form", start: "top 88%", once: true } });
  }

  /* ---------- a day: pinned horizontal travel with a moving sun ---------- */
  const arcSun = $("#arc-sun"), arcTime = $("#arc-time");
  function placeSun(p) {
    // quadratic arc: M3 92 Q50 -50 97 92 (percent of the arc box)
    const x = (1 - p) * (1 - p) * 3 + 2 * (1 - p) * p * 50 + p * p * 97;
    const y = (1 - p) * (1 - p) * 92 + 2 * (1 - p) * p * -50 + p * p * 92;
    arcSun.style.setProperty("--ax", x + "%"); arcSun.style.setProperty("--ay", y + "%");
    const mins = Math.round((7 * 60 + p * (11.5 * 60)) / 15) * 15;
    let h = Math.floor(mins / 60), m = mins % 60;
    const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12;
    arcTime.textContent = `${h}:${String(m).padStart(2, "0")} ${ap}`;
    arcSun.classList.toggle("is-late", p > .72);
  }
  placeSun(0);
  // touch screens: tap a moment of the day to see what happens then
  $$(".stop").forEach(st => st.addEventListener("click", () => { if (fine) return; const on = !st.classList.contains("is-on"); $$(".stop").forEach(x => x.classList.remove("is-on")); st.classList.toggle("is-on", on); }));
  const SKY = [[255, 196, 107, 255, 231, 184], [120, 200, 255, 200, 236, 255], [90, 180, 255, 190, 230, 255], [255, 150, 110, 255, 205, 160], [140, 120, 220, 255, 170, 150]];
  const mixSky = p => {
    const n = SKY.length - 1, i = Math.min(n - 1, Math.floor(p * n)), t = p * n - i;
    const c = SKY[i].map((v, k) => Math.round(v + (SKY[i + 1][k] - v) * t));
    return `linear-gradient(180deg,rgb(${c[0]},${c[1]},${c[2]}),rgb(${c[3]},${c[4]},${c[5]}))`;
  };
  ScrollTrigger.matchMedia({
    "(min-width: 861px)": () => {
      const track = $("#day-track"), pin = $(".day__pin");
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const tw = gsap.to(track, { x: () => -dist(), ease: "none" });
      const st = ScrollTrigger.create({
        trigger: ".day", start: "top top", end: () => "+=" + (dist() + innerHeight * .4), pin: pin, scrub: 1, animation: tw, invalidateOnRefresh: true,
        onUpdate: s => {
          const p = s.progress;
          pin.style.setProperty("--sky", mixSky(p));
          placeSun(p);
          $("#day-bar").style.transform = `scaleX(${p})`;
        }
      });
      gsap.from(".stop", { y: 80, opacity: 0, duration: .9, ease: "back.out(1.6)", stagger: .08, scrollTrigger: { trigger: ".day", start: "top 70%", once: true } });
      return () => { st.kill(); tw.kill(); gsap.set(track, { clearProps: "transform" }); };
    },
    "(max-width: 860px)": () => {
      $(".day__pin").style.setProperty("--sky", mixSky(.15));
      const t = gsap.from(".stop", { y: 60, opacity: 0, duration: .8, ease: "back.out(1.6)", stagger: .1, scrollTrigger: { trigger: ".day__track", start: "top 85%", once: true } });
      return () => t.kill();
    }
  });

  /* ---------- confetti and sparkles (VFX) ---------- */
  const cc = $("#confetti"), cx = cc.getContext("2d");
  let bits = [], ccOn = false;
  const COLS = ["#FF5A5F", "#FF9F1C", "#FFD23F", "#3BC47A", "#3A86FF", "#8338EC", "#FF6FB5"];
  const sizeC = () => { const d = Math.min(devicePixelRatio || 1, 2); cc.width = innerWidth * d; cc.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); };
  sizeC(); addEventListener("resize", sizeC);
  window.confettiBurst = (x = innerWidth / 2, y = innerHeight / 2, n = 140) => {
    if (reduce) return;
    for (let i = 0; i < n; i++) bits.push({ x, y, vx: (Math.random() - .5) * 16, vy: -Math.random() * 14 - 4, g: .38, r: Math.random() * 6.28, vr: (Math.random() - .5) * .4, w: 6 + Math.random() * 8, h: 4 + Math.random() * 6, c: COLS[i % COLS.length], life: 0 });
    if (!ccOn) { ccOn = true; requestAnimationFrame(cLoop); }
  };
  function cLoop() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    bits = bits.filter(b => b.life < 160 && b.y < innerHeight + 40);
    for (const b of bits) {
      b.life++; b.vy += b.g; b.vx *= .99; b.x += b.vx; b.y += b.vy; b.r += b.vr;
      cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c; cx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); cx.restore();
    }
    if (bits.length) requestAnimationFrame(cLoop); else { ccOn = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  // rainbow star trail behind the cursor
  if (fine && !reduce) {
    const sc = $("#sparkle"), sx = sc.getContext("2d");
    let stars = [], on = false, lastT = 0;
    const sizeS = () => { const d = Math.min(devicePixelRatio || 1, 2); sc.width = innerWidth * d; sc.height = innerHeight * d; sx.setTransform(d, 0, 0, d, 0, 0); };
    sizeS(); addEventListener("resize", sizeS);
    addEventListener("pointermove", e => {
      const now = performance.now();
      if (now - lastT < 28) return; lastT = now;
      stars.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - .5) * 1.2, vy: Math.random() * .8 + .2, s: 5 + Math.random() * 5, c: COLS[(Math.random() * COLS.length) | 0], a: 1, r: Math.random() * 6 });
      if (stars.length > 40) stars.shift();
      if (!on) { on = true; requestAnimationFrame(sLoop); }
    });
    const star = (x, y, r, rot) => { sx.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .45 : r, a = rot + i * Math.PI / 5; sx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } sx.closePath(); };
    function sLoop() {
      sx.clearRect(0, 0, innerWidth, innerHeight);
      stars = stars.filter(s => s.a > .02);
      for (const s of stars) { s.x += s.vx; s.y += s.vy; s.a *= .93; s.r += .08; sx.globalAlpha = s.a; sx.fillStyle = s.c; star(s.x, s.y, s.s, s.r); sx.fill(); }
      sx.globalAlpha = 1;
      if (stars.length) requestAnimationFrame(sLoop); else on = false;
    }
  }

  /* ---------- doors ---------- */
  $$(".door__leaf").forEach(b => b.addEventListener("click", () => {
    const d = b.closest(".door"), open = !d.classList.contains("is-open");
    $$(".door").forEach(x => x.classList.remove("is-open"));
    d.classList.toggle("is-open", open);
  }));
  $$(".door__room").forEach(r => r.addEventListener("click", e => { if (!e.target.closest("a")) r.closest(".door").classList.remove("is-open"); }));

  /* ---------- games ---------- */
  $$(".tab").forEach(t => t.addEventListener("click", () => {
    $$(".tab").forEach(x => { x.classList.toggle("is-on", x === t); x.setAttribute("aria-selected", x === t); });
    $$(".game").forEach(g => { const on = g.dataset.game === t.dataset.g; g.hidden = !on; g.classList.toggle("is-on", on); });
    if (t.dataset.g === "balloons") startBalloons();
  }));

  // game 1: pop the balloons from 1 to 10
  const box = $("#balloons"), nextEl = $("#bl-next");
  let next = 1, balTweens = [];
  function startBalloons() {
    balTweens.forEach(t => t.kill()); balTweens = [];
    box.innerHTML = ""; next = 1; nextEl.textContent = "1";
    const W = box.clientWidth || 600;
    const nums = gsap.utils.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    nums.forEach((n, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "bal"; b.dataset.n = n; b.setAttribute("aria-label", "Balloon " + n);
      b.innerHTML = `<svg viewBox="0 0 60 110" fill="${COLS[n % COLS.length]}"><use href="#i-balloon"/></svg><b>${n}</b>`;
      const lane = (i + .5) / nums.length;
      b.style.left = `calc(${(lane * 100).toFixed(1)}% - 35px)`;
      box.appendChild(b);
      const H = box.clientHeight || 400;
      const t = gsap.fromTo(b, { y: 0 }, { y: -(H + 150), duration: gsap.utils.random(7, 11), ease: "none", repeat: -1, delay: i * .55 });
      gsap.to(b, { x: gsap.utils.random(-22, 22), duration: gsap.utils.random(1.4, 2.2), ease: "sine.inOut", yoyo: true, repeat: -1 });
      balTweens.push(t);
      b.addEventListener("click", () => {
        if (+b.dataset.n !== next) { b.classList.remove("is-wrong"); void b.offsetWidth; b.classList.add("is-wrong"); return; }
        const r = b.getBoundingClientRect();
        confettiBurst(r.left + r.width / 2, r.top + 40, 26);
        gsap.killTweensOf(b);
        gsap.to(b, { scale: 1.6, opacity: 0, duration: .25, onComplete: () => b.remove() });
        next++;
        nextEl.textContent = next <= 10 ? next : "done";
        if (next > 10) { confettiBurst(innerWidth / 2, innerHeight / 2, 220); nextEl.textContent = "Well done!"; }
      });
    });
  }
  $("#bl-reset").addEventListener("click", startBalloons);
  ScrollTrigger.create({ trigger: "#play", start: "top 80%", once: true, onEnter: startBalloons });

  // game 2: drag each snack to the right animal
  const score = $("#fd-score");
  let fed = 0;
  $$(".snack").forEach(s => {
    let ox = 0, oy = 0, home = null, over = null, ghost = null;
    const move = e => {
      if (!ghost) return;
      e.preventDefault();
      ghost.style.left = e.clientX - ox + "px"; ghost.style.top = e.clientY - oy + "px";
      over = null;
      $$(".animal").forEach(a => {
        const r = a.getBoundingClientRect();
        const hit = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
        a.classList.toggle("is-hover", hit);
        if (hit) over = a;
      });
    };
    const drop = () => {
      if (!ghost) return;
      const g = ghost; ghost = null;
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", drop);
      removeEventListener("pointercancel", drop);
      lenis.start();
      $$(".animal").forEach(a => a.classList.remove("is-hover"));
      if (over && over.dataset.eats === s.dataset.food && !over.classList.contains("is-fed")) {
        const r = over.getBoundingClientRect(), a = over;
        gsap.to(g, { left: r.left + r.width / 2 - home.width / 2, top: r.top + r.height * .4 - home.height / 2, scale: .2, opacity: 0, duration: .35, ease: "power2.in", onComplete: () => g.remove() });
        s.classList.remove("is-held"); s.classList.add("is-gone");
        a.classList.add("is-fed", "is-chomp");
        setTimeout(() => a.classList.remove("is-chomp"), 800);
        confettiBurst(r.left + r.width / 2, r.top + 30, 40);
        fed++; score.textContent = fed;
        if (fed === 4) setTimeout(() => confettiBurst(innerWidth / 2, innerHeight / 2, 220), 400);
      } else {
        if (over) { over.classList.remove("is-no"); void over.offsetWidth; over.classList.add("is-no"); }
        const h = s.getBoundingClientRect();
        gsap.to(g, { left: h.left, top: h.top, duration: .45, ease: "back.out(1.6)", onComplete: () => { g.remove(); s.classList.remove("is-held"); } });
      }
      over = null;
    };
    s.addEventListener("pointerdown", e => {
      if (s.classList.contains("is-gone") || ghost) return;
      e.preventDefault();
      home = s.getBoundingClientRect();
      ox = e.clientX - home.left; oy = e.clientY - home.top;
      ghost = s.cloneNode(true);
      ghost.classList.add("snack--ghost");
      Object.assign(ghost.style, { left: home.left + "px", top: home.top + "px", width: home.width + "px", height: home.height + "px" });
      document.body.appendChild(ghost);
      s.classList.add("is-held");
      lenis.stop();
      addEventListener("pointermove", move, { passive: false });
      addEventListener("pointerup", drop);
      addEventListener("pointercancel", drop);
    });
  });
  $("#fd-reset").addEventListener("click", () => {
    fed = 0; score.textContent = "0";
    $$(".snack").forEach(s => s.classList.remove("is-gone", "is-held"));
    $$(".animal").forEach(a => a.classList.remove("is-fed"));
  });

  // game 3: colouring
  let crayon = "#FF5A5F";
  $$("#crayons button").forEach(b => b.addEventListener("click", () => {
    $$("#crayons button").forEach(x => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-checked", x === b); });
    crayon = getComputedStyle(b).getPropertyValue("--c").trim();
  }));
  let filled = 0;
  $$("#cbook .cf").forEach(p => p.addEventListener("click", e => {
    if (p.getAttribute("fill") === "#fff") filled++;
    p.setAttribute("fill", crayon);
    gsap.fromTo(p, { opacity: .4 }, { opacity: 1, duration: .35 });
    if (filled === $$("#cbook .cf").length) { filled = -999; confettiBurst(e.clientX, e.clientY, 160); }
  }));
  $("#cl-reset").addEventListener("click", () => { filled = 0; $$("#cbook .cf").forEach(p => p.setAttribute("fill", "#fff")); });

  /* ---------- campus: tilt and lightbox ---------- */
  const lb = $("#lightbox");
  $$(".wall .shot").forEach(f => {
    if (fine) {
      f.addEventListener("pointermove", e => {
        const r = f.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
        gsap.to(f, { rotationY: nx * 16, rotationX: -ny * 16, scale: 1.04, duration: .4, ease: "power2.out" });
      });
      f.addEventListener("pointerleave", () => gsap.to(f, { rotationY: 0, rotationX: 0, scale: 1, duration: .6, ease: "elastic.out(1,.5)" }));
    }
    f.addEventListener("click", () => {
      const img = $("img", f);
      $("img", lb).src = img.currentSrc.replace(/w=\d+/, "w=1400");
      $("img", lb).alt = img.alt;
      $("figcaption", lb).textContent = $("figcaption", f).textContent;
      lb.hidden = false; lenis.stop();
      gsap.fromTo($("figure", lb), { scale: .6, rotation: -6, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: .6, ease: "back.out(1.6)" });
    });
  });
  const closeLb = () => { lb.hidden = true; lenis.start(); };
  lb.addEventListener("click", e => { if (e.target === lb || e.target.closest(".lightbox__x")) closeLb(); });
  addEventListener("keydown", e => { if (e.key === "Escape") { if (!lb.hidden) closeLb(); if (mnav.classList.contains("is-open")) setMenu(false); } });

  /* ---------- branches map ---------- */
  $$(".branches__tabs button").forEach(b => b.addEventListener("click", () => {
    $$(".branches__tabs button").forEach(x => x.classList.toggle("is-on", x === b));
    $("#map").src = "https://www.google.com/maps?q=" + encodeURIComponent(b.dataset.q) + "&output=embed";
  }));

  /* ---------- book a visit on WhatsApp ---------- */
  const form = $("#visit"), st = $("#visit-st");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(form);
    const name = (f.get("parent") || "").trim(), phone = (f.get("phone") || "").replace(/\D/g, "").slice(-10);
    $$(".fld", form).forEach(x => x.classList.remove("is-bad"));
    if (!name) { form.elements.parent.closest(".fld").classList.add("is-bad"); st.textContent = "Please add your name."; return; }
    if (!/^[6-9]\d{9}$/.test(phone)) { form.elements.phone.closest(".fld").classList.add("is-bad"); st.textContent = "Please add a valid 10 digit mobile number."; return; }
    const date = f.get("date") ? `\nPreferred date: ${f.get("date")}` : "";
    const msg = `Hello Little Banyan! I would like to book a school visit.\n\nParent: ${name}\nMobile: ${phone}\nProgram: ${f.get("program")}\nBranch: ${f.get("branch")}${date}`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    st.textContent = "Opening WhatsApp. See you soon!";
    const r = form.getBoundingClientRect();
    confettiBurst(r.left + r.width / 2, r.top + 60, 120);
  });

  /* ---------- the school bus picks up the children ---------- */
  const road = $("#road"), bus = $("#bus"), stopsEl = $$(".bstop"), winKids = $$(".wk");
  const busRun = () => {
    const W = road.clientWidth, bw = bus.getBoundingClientRect().width || 300;
    return { W, bw };
  };
  const updateBus = p => {
    const { W, bw } = busRun();
    const x = -bw - 20 + p * (W + bw + 40);
    gsap.set(bus, { x });
    const front = x + bw * .93;
    stopsEl.forEach((st, i) => {
      const r = st.getBoundingClientRect(), rr = road.getBoundingClientRect();
      const kidX = r.left - rr.left + r.width * .75;
      const picked = front > kidX + 6;
      st.classList.toggle("is-picked", picked);
      winKids[i] && winKids[i].classList.toggle("is-in", picked);
    });
  };
  updateBus(0);
  ScrollTrigger.create({ trigger: road, start: "center 55%", end: () => "+=" + (innerWidth < 861 ? 700 : 950), pin: true, scrub: true, onUpdate: st => updateBus(st.progress), onRefresh: st => updateBus(st.progress) });

  /* ---------- parents say: one review at a time, the monkey leaps to the next and the view follows ---------- */
  const track = $("#revs-track"), monkey = $("#monkey"), dotsBox = $("#revs-dots");
  const realRevs = $$(".bubble", track), N = realRevs.length;
  track.appendChild(realRevs[0].cloneNode(true)); // seamless loop
  let rv = 0, revTimer = 0, revOn = false, leaping = false;
  realRevs.forEach((_, i) => { const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Review " + (i + 1)); b.addEventListener("click", () => leap(i)); dotsBox.appendChild(b); });
  const stepW = () => realRevs[0].getBoundingClientRect().width + 20;
  const dots = () => $$("button", dotsBox).forEach((d, k) => d.classList.toggle("is-on", k === rv % N));
  dots();
  function leap(to) {
    if (leaping) return;
    leaping = true;
    const target = to === undefined ? rv + 1 : to;
    const tl = gsap.timeline({ onComplete: () => {
      if (target >= N) { gsap.set(track, { x: 0 }); rv = 0; } else rv = target;
      leaping = false; dots();
    } });
    gsap.set(monkey, { transformOrigin: "50% 60%" });
    tl.to(monkey, { scaleY: .82, y: 8, duration: .16, ease: "power2.in" })
      .to(monkey, { scaleY: 1.06, y: -64, rotation: 360, duration: .55, ease: "power2.out" })
      .to(".monkey__armL", { rotation: 140, svgOrigin: "56 118", duration: .3 }, "<").to(".monkey__armR", { rotation: -140, svgOrigin: "104 118", duration: .3 }, "<")
      .to(track, { x: -target * stepW(), duration: .85, ease: "power2.inOut" }, "<-.05")
      .to(monkey, { y: 0, rotation: 360, scaleY: 1, duration: .45, ease: "bounce.out" }, ">-.4")
      .to(".monkey__armL", { rotation: 0, svgOrigin: "56 118", duration: .3 }, "<").to(".monkey__armR", { rotation: 0, svgOrigin: "104 118", duration: .3 }, "<")
      .set(monkey, { rotation: 0 });
    if (to !== undefined) restartRev();
  }
  const restartRev = () => { clearInterval(revTimer); if (revOn && !reduce) revTimer = setInterval(() => leap(), 4000); };
  ScrollTrigger.create({ trigger: "#revs", start: "top 90%", end: "bottom top", onToggle: st => { revOn = st.isActive; restartRev(); } });
  addEventListener("resize", () => gsap.set(track, { x: -(rv % N) * stepW() }));

  /* ---------- clothesline: photos ride along the line; hover one to zoom ---------- */
  const lineTrack = $("#line-track");
  lineTrack.insertAdjacentHTML("beforeend", $$(".peg", lineTrack).map(p => p.outerHTML).join(""));
  $$(".peg", lineTrack).slice(8).forEach(p => p.setAttribute("aria-hidden", "true"));

  /* ---------- stickers loop ---------- */
  const row = $("#stickers");
  row.innerHTML += row.innerHTML;

  /* ---------- intro ---------- */
  function heroIn() {
    gsap.from(".hv.is-on", { scale: 1.25, duration: 2.2, ease: "power3.out" });
    gsap.from(".chip", { y: -30, opacity: 0, duration: .6, ease: "back.out(2)", delay: .1 });
    letterIn($(".h1"), { delay: .2 });
    gsap.from(".hero__sub", { y: 24, opacity: 0, duration: .7, ease: "power3.out", delay: .6 });
    setTimeout(() => pop(".hero__cta .btn", { y: 30, scale: .8, opacity: 0, duration: .6, ease: "back.out(2)", stagger: .1 }), 750);
  }
  function start() {
    document.body.classList.remove("is-loading");
    lenis.start();
    reveals();
    heroIn();
    ScrollTrigger.refresh();
  }
  if (reduce) { $("#loader").remove(); start(); return; }
  const ltl = gsap.timeline({ onComplete: () => { $("#loader").remove(); } });
  ltl.to(".loader__rb path", { strokeDashoffset: 0, duration: .9, ease: "power2.out", stagger: .07 })
    .from(".loader__name span", { y: -60, opacity: 0, rotation: () => gsap.utils.random(-30, 30), duration: .6, ease: "bounce.out", stagger: .04 }, .2)
    .from(".loader__sub", { opacity: 0, y: 8, duration: .4 }, .6)
    .to("#loader", { clipPath: "circle(0% at 50% 50%)", duration: .9, ease: "power3.inOut", onStart: start }, "+=.25");
  gsap.set("#loader", { clipPath: "circle(150% at 50% 50%)" });
})();
