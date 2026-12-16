/* Home page: hero reel, statement words, pinned collections, craft stories, counters, process panels */
(() => {
  const { $, $$, reduce } = window.RA;
  const desk = matchMedia("(min-width: 861px) and (hover: hover) and (pointer: fine)").matches;
  const small = matchMedia("(max-width: 860px)").matches;

  /* ---------- hero: four short films, about 3.8 seconds each ---------- */
  const slides = $$("#heroMedia .hs"), reel = $$("#heroReel button");
  const DUR = 3800;
  let cur = 0, timer = null;
  const src = (f) => `https://assets.mixkit.co/videos/${f.dataset.mix}/${f.dataset.mix}-${small ? 720 : 1080}.mp4`;
  function load(i) { const f = slides[i], v = $("video", f); if (!v.src) { v.src = src(f); v.addEventListener("playing", () => v.classList.add("is-live"), { once: true }); v.load(); } return v; }
  function show(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((f, j) => {
      const on = j === cur; f.classList.toggle("is-on", on);
      const v = $("video", f);
      if (on) { load(j); try { v.currentTime = 0; } catch (e) {} const p = v.play(); p && p.catch(() => {}); }
      else if (v.src) setTimeout(() => v.pause(), 1200);
    });
    reel.forEach((b, j) => { b.classList.remove("is-on"); if (j === cur) { void b.offsetWidth; b.classList.add("is-on"); } });
    load((cur + 1) % slides.length); // warm up the next film
    clearTimeout(timer); timer = setTimeout(() => show(cur + 1), DUR);
  }
  if (slides.length) {
    $("#heroReel").style.setProperty("--dur", DUR / 1000 + "s");
    reel.forEach((b) => b.addEventListener("click", () => show(+b.dataset.i)));
    // first film starts once the page is uncovered
    setTimeout(() => show(0), window.RA.intro ? 2600 : window.RA.arrived ? 700 : 0);
    // pause the reel when the hero is off screen
    new IntersectionObserver((en) => { if (en[0].isIntersecting) { if (!timer) show(cur); } else { clearTimeout(timer); timer = null; slides.forEach((f) => { const v = $("video", f); v.src && v.pause(); }); } }).observe($("#hero"));
    if (!reduce) gsap.to("#heroMedia", { yPercent: 14, scale: 1.04, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
  }

  /* ---------- statement: words light up as you read ---------- */
  const st = $("#stateText");
  if (st) {
    st.innerHTML = st.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
    const ws = $$(".w", st);
    if (reduce) ws.forEach((w) => (w.style.opacity = 1));
    else gsap.to(ws, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: st, start: "top 85%", end: "bottom 55%", scrub: 0.5 } });
  }

  /* ---------- collections: pin only once the whole first picture is in view, release after the last ---------- */
  const track = $("#stripTrack"), pin = $("#stripPin");
  if (track && desk && !reduce) {
    gsap.to(track, {
      x: () => -Math.max(0, track.scrollWidth - innerWidth), ease: "none",
      scrollTrigger: { trigger: pin, start: "top top", end: () => "+=" + Math.max(1, track.scrollWidth - innerWidth), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
    });
  }

  /* ---------- craft: three stories, one screen, scroll swaps them ---------- */
  const craft = $("#craft");
  if (craft && desk && !reduce) {
    craft.classList.add("is-pinned");
    const rows = $$(".craft__row", craft), prog = $("#craftProg");
    rows.forEach((r, i) => { if (i) gsap.set(r, { autoAlpha: 0 }); gsap.set($(".craft__txt", r), { opacity: 1, y: 0 }); });
    const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
    rows.forEach((r, i) => {
      if (!i) return;
      const prev = rows[i - 1], at = i - 1;
      tl.to($(".craft__txt", prev), { y: -60, opacity: 0, duration: 0.45 }, at + 0.05)
        .to($(".craft__media img", prev), { scale: 1.08, duration: 0.6 }, at)
        .to(prev, { autoAlpha: 0, duration: 0.3 }, at + 0.45)
        .set(r, { autoAlpha: 1 }, at + 0.2)
        .fromTo($(".craft__media", r), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7 }, at + 0.2)
        .fromTo($(".craft__media img", r), { scale: 1.25 }, { scale: 1, duration: 0.9 }, at + 0.2)
        .fromTo($(".craft__txt", r), { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }, at + 0.5);
    });
    tl.to({}, { duration: 0.3 });
    ScrollTrigger.create({
      trigger: craft, start: "top top", end: "+=" + innerHeight * 2.2, pin: true, scrub: 0.7, animation: tl, anticipatePin: 1,
      snap: { snapTo: [0, 0.5, 1], duration: { min: 0.3, max: 0.8 }, delay: 0.1, ease: "power2.inOut" },
      onUpdate: (self) => { const n = Math.min(3, 1 + Math.floor(self.progress * 2.999)); $("b", prog).textContent = "0" + n; prog.style.setProperty("--p", self.progress); },
    });
  }

  /* ---------- numbers count up once ---------- */
  $$("[data-count]").forEach((b) => {
    const n = +b.dataset.count, o = { v: 0 };
    if (reduce) return;
    ScrollTrigger.create({ trigger: b, start: "top 88%", once: true, onEnter: () => gsap.to(o, { v: n, duration: 1.8, ease: "power3.out", onUpdate: () => (b.textContent = Math.round(o.v).toLocaleString("en-IN")) }) });
  });

  /* ---------- film bands drift slower than the page ---------- */
  $$(".film video, .film .film__poster").forEach((v) => !reduce && gsap.fromTo(v, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: v.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));

  /* ---------- process panels: hover on laptops, tap on phones ---------- */
  const panels = $$("#panels .panel");
  const openP = (p) => panels.forEach((x) => x.classList.toggle("is-on", x === p));
  panels.forEach((p) => {
    p.addEventListener("click", () => openP(p));
    if (desk) p.addEventListener("mouseenter", () => openP(p));
    p.addEventListener("focus", () => openP(p));
  });
  // on touch screens the panels step through on their own until someone taps one
  if (!desk && panels.length) {
    let i = 0, touched = false;
    panels.forEach((p) => p.addEventListener("click", () => (touched = true)));
    const iv = setInterval(() => { if (touched) return clearInterval(iv); i = (i + 1) % panels.length; openP(panels[i]); }, 3500);
  }

  /* ---------- studio chips ---------- */
  const chips = $("#teaseChips");
  if (chips) {
    const F = [["noor", "Noor", "#ebe4d6"], ["van", "Van", "#7c8a76"], ["dhoop", "Dhoop", "linear-gradient(90deg,#c49a6c,#a77a4c,#c49a6c)"], ["raat", "Raat", "#2c2c2e"], ["mitti", "Mitti", "#a3593f"], ["sheesham", "Sheesham", "repeating-linear-gradient(90deg,#6b4429 0 3px,#4a2c18 3px 5px)"]];
    chips.innerHTML = F.map(([k, n, c]) => `<a class="chip" href="studio.html?shutter=${k}" data-c="${k}"><i style="background:${c}"></i>${n}</a>`).join("");
    const img = $("#teaseImg");
    const tint = { noor: "none", van: "sepia(.25) hue-rotate(40deg) saturate(.8)", dhoop: "sepia(.35) saturate(1.2)", raat: "brightness(.55) contrast(1.1)", mitti: "sepia(.5) hue-rotate(-15deg) saturate(1.4)", sheesham: "sepia(.45) brightness(.8) saturate(1.2)" };
    $$(".chip", chips).forEach((c) => c.addEventListener("mouseenter", () => { $$(".chip", chips).forEach((x) => x.classList.toggle("is-on", x === c)); img.style.filter = tint[c.dataset.c]; }));
  }
})();
