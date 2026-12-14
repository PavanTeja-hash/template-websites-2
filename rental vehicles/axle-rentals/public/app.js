/* Axle & Co. Rentals */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const hasGsap = !!window.gsap;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const inr = (n) => Math.round(n).toLocaleString("en-IN");
  if (hasGsap && window.ScrollTrigger) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }

  /* ---------- fleet data (sample rates) ---------- */
  // nose: which way the car faces in its photo, so it always drives forwards
  const CARS = [
    { k: "dzire", make: "Maruti Suzuki", name: "Swift Dzire", cls: "Compact sedan", cat: "sedan", seats: 5, bags: 2, fuel: "Petrol / CNG", gear: "Manual", nose: "L", self: 1800, chf: 2600, xkm: 12, dep: 5000, air: 1100 },
    { k: "city", make: "Honda", name: "City e:HEV", cls: "Premium sedan", cat: "sedan", seats: 5, bags: 3, fuel: "Petrol hybrid", gear: "Automatic", nose: "L", self: 2800, chf: 3400, xkm: 15, dep: 8000, air: 1500 },
    { k: "creta", make: "Hyundai", name: "Creta", cls: "Compact SUV", cat: "suv", seats: 5, bags: 3, fuel: "Petrol / Diesel", gear: "Automatic", nose: "R", self: 3000, chf: 3600, xkm: 16, dep: 8000, air: 1600 },
    { k: "ertiga", make: "Maruti Suzuki", name: "Ertiga", cls: "7-seat MPV", cat: "mpv", seats: 7, bags: 2, fuel: "Petrol / CNG", gear: "Manual", nose: "R", self: 2400, chf: 3000, xkm: 14, dep: 6000, air: 1400 },
    { k: "innova", make: "Toyota", name: "Innova Crysta", cls: "Premium MPV", cat: "mpv", seats: 7, bags: 4, fuel: "Diesel", gear: "Manual / Auto", nose: "R", self: 4000, chf: 4200, xkm: 18, dep: 10000, air: 1900 },
    { k: "xuv700", make: "Mahindra", name: "XUV700", cls: "7-seat SUV", cat: "suv", seats: 7, bags: 3, fuel: "Diesel", gear: "Automatic", nose: "R", self: 4200, chf: 4400, xkm: 19, dep: 10000, air: 2000 },
    { k: "fortuner", make: "Toyota", name: "Fortuner Legender", cls: "Full-size SUV", cat: "suv", seats: 7, bags: 4, fuel: "Diesel", gear: "Automatic", nose: "L", self: 6000, chf: 6500, xkm: 24, dep: 15000, air: 2600 },
    { k: "thar", make: "Mahindra", name: "Thar", cls: "4x4 off-roader", cat: "suv", seats: 4, bags: 2, fuel: "Diesel / Petrol", gear: "Manual / Auto", nose: "R", self: 4500, chf: 5000, xkm: 20, dep: 12000, air: 2100 },
    { k: "eclass", make: "Mercedes-Benz", name: "E-Class", cls: "Luxury sedan, with driver only", cat: "lux", seats: 4, bags: 3, fuel: "Petrol / Diesel", gear: "Automatic", nose: "L", self: 0, chf: 12000, xkm: 60, dep: 0, air: 5500 },
    { k: "traveller", make: "Force", name: "Tempo Traveller", cls: "12 to 17 seats, with driver only", cat: "van", seats: 17, bags: 10, fuel: "Diesel", gear: "Manual", nose: "R", self: 0, chf: 6500, xkm: 26, dep: 0, air: 3800 },
    { k: "sprinter", make: "Mercedes-Benz", name: "Sprinter", cls: "12 to 15 seat executive van, with driver only", cat: "van", seats: 15, bags: 12, fuel: "Diesel", gear: "Manual", nose: "L", self: 0, chf: 9500, xkm: 32, dep: 0, air: 5200 },
  ];
  const CREDITS = [
    ["Maruti Suzuki Dzire", "Biswarup Ganguly", "CC BY 3.0", "Maruti_Suzuki_Dzire_VXi_VVT_-_Subcompact_Car_-_Kolkata_2018-01-17_7574.JPG"],
    ["Honda City e:HEV", "Chanokchon", "CC BY-SA 4.0", "2023_Honda_City_e-HEV_RS.jpg"],
    ["Hyundai Creta", "Ethan Llamas", "CC BY-SA 4.0", "Hyundai_Creta_1.5_GL_2024.jpg"],
    ["Maruti Suzuki Ertiga", "Ramakrishna Mission Vidyapith", "Public domain", "2022_Maruti_Suzuki_Ertiga_LXi.jpg"],
    ["Toyota Innova Crysta", "Premnath Kudva", "CC BY-SA 4.0", "Toyota_Innova_Crysta_2.4_Z_front_right.jpg"],
    ["Mahindra XUV700", "LuvsMG481", "CC BY-SA 4.0", "2023_Mahindra_XUV700_AX7L_front.jpg"],
    ["Toyota Fortuner Legender", "Ethan Llamas", "CC BY-SA 4.0", "Toyota_Fortuner_GUN165_Legender_2.8_Q_4x2_Platinum_White_Pearl_Mica.jpg"],
    ["Mahindra Thar", "DjDavid1998", "CC BY-SA 4.0", "Mahindra_Thar_Photoshoot_at_Perupalem_Beach_(West_Godavari_District,_AP,_India)_Djdavid.jpg"],
    ["Mercedes-Benz E-Class", "Alexander-93", "CC BY-SA 4.0", "Mercedes-Benz_W214_1X7A1841.jpg"],
    ["Force Traveller", "Biswarup Ganguly", "CC BY 3.0", "Force_Motors_-_Traveller_26_-_Agra_2014-05-14_4222.JPG"],
    ["Mercedes-Benz Sprinter", "Kev22", "CC BY-SA 4.0", "Mercedes-Benz_Sprinter_City_(W906)_01.jpg"],
  ];
  $("#credits").innerHTML = CREDITS.map(([c, a, l, f]) => `${c}: <a href="https://commons.wikimedia.org/wiki/File:${f}" target="_blank" rel="noopener">${a}</a>, ${l}`).join(" · ") + ". Backgrounds removed and resized from Wikimedia Commons originals.";
  $("#yr").textContent = new Date().getFullYear();
  const src = (k) => `cars/${k}.webp`;
  CARS.forEach((c) => { const i = new Image(); i.src = src(c.k); }); // warm the cache so swaps never flash

  /* ---------- smooth scroll + nav ---------- */
  let lenis = null;
  if (window.Lenis && !reduce && fine) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    if (hasGsap) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const nav = $("#nav"), totop = $("#totop");
  const onScroll = () => { const y = scrollY; nav.classList.toggle("is-solid", y > 30); totop.classList.toggle("is-on", y > innerHeight); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const navH = () => (innerWidth <= 760 ? 64 : 72);
  const veil = $("#veil");
  function goTo(sel) {
    const el = sel === "#top" ? null : $(sel);
    const y = el ? el.getBoundingClientRect().top + scrollY - (sel === "#fleet" || sel === "#trips" ? 0 : navH() - 1) : 0;
    const far = Math.abs(y - scrollY) > innerHeight * 1.4;
    if (!hasGsap || reduce) { scrollTo(0, y); return; }
    if (!far) { lenis ? lenis.scrollTo(y, { duration: 1.1, force: true }) : scrollTo({ top: y, behavior: "smooth" }); return; }
    // far jumps: quick fade, land just short, glide the last bit (never plays pinned scenes in between)
    gsap.to(veil, { opacity: 1, duration: 0.32, ease: "power2.in", onComplete: () => {
      const dir = y > scrollY ? 1 : -1, pre = y - dir * Math.min(180, innerHeight * 0.22);
      lenis ? lenis.scrollTo(pre, { immediate: true, force: true }) : scrollTo(0, pre);
      requestAnimationFrame(() => {
        lenis ? lenis.scrollTo(y, { duration: 0.9, force: true }) : scrollTo({ top: y, behavior: "smooth" });
        gsap.to(veil, { opacity: 0, duration: 0.6, delay: 0.1 });
      });
    } });
  }
  const drawer = $("#drawer"), burger = $("#burger");
  const setDrawer = (o) => { drawer.classList.toggle("is-open", o); burger.setAttribute("aria-expanded", o); drawer.setAttribute("aria-hidden", !o); lenis && (o ? lenis.stop() : lenis.start()); };
  burger.addEventListener("click", () => setDrawer(!drawer.classList.contains("is-open")));
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-go]"); if (!a) return;
    e.preventDefault(); setDrawer(false);
    if (a.dataset.mode) calcSet({ mode: a.dataset.mode });
    if (a.dataset.car) calcSet({ car: a.dataset.car });
    if (a.dataset.trip) calcSet({ mode: "chf", trip: a.dataset.trip });
    goTo(a.getAttribute("data-go"));
  });
  totop.addEventListener("click", () => goTo("#top"));

  /* ---------- creme theme toggle ---------- */
  const themer = $("#themer"), root = document.documentElement;
  const syncTheme = () => { const on = root.classList.contains("creme"); themer.setAttribute("aria-pressed", on); themer.setAttribute("aria-label", on ? "Switch back to the dark theme" : "Switch to the creme theme"); $(".themer__l", themer).textContent = on ? "Dark" : "Creme"; $('meta[name="theme-color"]').content = on ? "#f4ecdc" : "#121418"; };
  themer.addEventListener("click", () => { root.classList.toggle("creme"); try { localStorage.setItem("axle-theme", root.classList.contains("creme") ? "creme" : "dark"); } catch (e) {} syncTheme(); });
  syncTheme();

  /* ---------- split headings into words ---------- */
  $$(".split").forEach((h) => {
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((p) => { if (!p) return; if (/^\s+$/.test(p)) f.append(p); else { const w = document.createElement("span"); w.className = "w"; w.innerHTML = `<span>${p}</span>`; f.append(w); } });
        n.replaceWith(f);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(h);
  });

  /* ---------- magnetic buttons ---------- */
  if (fine && hasGsap) $$(".magnet").forEach((b) => {
    b.addEventListener("mousemove", (e) => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: "power3.out" }); });
    b.addEventListener("mouseleave", () => gsap.to(b, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,.45)" }));
  });

  /* ---------- hero road: light streaks on a night highway ---------- */
  (function road() {
    const cv = $("#road"), cx = cv.getContext("2d");
    let W, H, dpr, lights = [];
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener("resize", size);
    const N = innerWidth < 760 ? 26 : 60;
    const spawn = (l = {}) => Object.assign(l, { lane: (Math.random() - 0.5) * 2.4, z: Math.random(), sp: 0.0025 + Math.random() * 0.005, warm: Math.random() < 0.55 });
    for (let i = 0; i < N; i++) lights.push(spawn());
    let mx = 0, vis = true;
    addEventListener("mousemove", (e) => (mx = (e.clientX / innerWidth - 0.5)), { passive: true });
    new IntersectionObserver(([e]) => (vis = e.isIntersecting)).observe(cv);
    const proj = (lane, z) => { const hy = H * 0.52, s = 1 / (z * 5 + 0.25); return [W * 0.5 + (lane - mx * 0.6) * W * 0.18 * s, hy + H * 0.11 * s, s]; };
    function frame() {
      requestAnimationFrame(frame); if (!vis) return;
      cx.clearRect(0, 0, W, H);
      const g = cx.createLinearGradient(0, H * 0.5, 0, H); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(255,255,255,.025)");
      cx.fillStyle = g; cx.fillRect(0, H * 0.5, W, H * 0.5);
      // lane lines
      cx.strokeStyle = "rgba(255,255,255,.05)"; cx.lineWidth = 1;
      [-1.2, -0.4, 0.4, 1.2].forEach((ln) => { const a = proj(ln, 1), b = proj(ln, 0); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1] + 400); cx.stroke(); });
      cx.globalCompositeOperation = "lighter";
      for (const l of lights) {
        const dir = l.warm ? 1 : -1; l.z -= l.sp * dir * (reduce ? 0 : 1);
        if (l.z < 0) { spawn(l); l.z = 1; } if (l.z > 1) { spawn(l); l.z = 0; }
        const [x, y, s] = proj(l.lane, l.z), [x2, y2] = proj(l.lane, Math.min(1, l.z + 0.06));
        const a = Math.min(1, (1 - l.z) * 1.4) * 0.9, w = Math.max(0.6, s * 1.6);
        cx.strokeStyle = l.warm ? `rgba(255,${120 + (s * 20) | 0},60,${a})` : `rgba(220,235,255,${a * 0.8})`;
        cx.lineWidth = w; cx.lineCap = "round"; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x2, y2); cx.stroke();
      }
      cx.globalCompositeOperation = "source-over";
    }
    frame();
  })();

  /* ---------- ticker ---------- */
  const tk = $("#ticker"); const names = CARS.map((c) => `<span>${c.name}</span><i>✦</i>`).join("");
  tk.innerHTML = names + names;

  /* ---------- hero: the car is driven in from the distance, wheels turning ---------- */
  // wheel centres and radii as fractions of the Fortuner photo (rx across, ry up and down)
  const WHEELS = { front: { cx: 0.355, cy: 0.785, rx: 0.066, ry: 0.162 }, rear: { cx: 0.062, cy: 0.64, rx: 0.042, ry: 0.15 } };
  const IMW = 1400, IMH = 851;
  function layWheels() {
    const img = $("#heroCar .car"); const w = img.clientWidth; if (!w) return; const s = w / IMW;
    $$("#heroCar .wheel").forEach((el) => {
      const d = WHEELS[el.dataset.w], D = d.ry * IMH * s * 2, k = (d.rx * IMW) / (d.ry * IMH);
      Object.assign(el.style, { width: D + "px", height: D + "px", left: d.cx * w - D / 2 + "px", top: d.cy * IMH * s - D / 2 + "px", transform: `scaleX(${k})` });
      const i = $("i", el);
      i.style.backgroundImage = "url(cars/fortuner.webp)";
      i.style.backgroundSize = `${(IMW * s) / k}px ${IMH * s}px`;
      i.style.backgroundPosition = `${-(d.cx * IMW * s) / k + D / 2}px ${-(d.cy * IMH * s) + D / 2}px`;
    });
  }
  addEventListener("resize", layWheels);
  function startHero() {
    layWheels();
    if (!hasGsap || reduce) return;
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".hero__k", { y: 20, opacity: 0, duration: 1 })
      .from(".hero__h .ln>span", { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.1)
      .from(".hero__p, .hero__btns", { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.45)
      .from("#quick", { y: 40, opacity: 0, duration: 1 }, 0.8);
    // from the vanishing point to the kerb: small, high and hazy, growing as it nears
    const cw = $("#heroCar .carwrap");
    tl.fromTo(cw, { scale: 0.12, xPercent: -70, yPercent: -95, filter: "blur(3px) brightness(.55)" },
      { scale: 1, xPercent: 0, yPercent: 0, filter: "blur(0px) brightness(1)", duration: 2.1, ease: "power3.out" }, 0)
      .from("#heroCar .shadow", { opacity: 0, scaleX: 0.2, duration: 1.8, ease: "power3.out" }, 0.2)
      .to(cw, { y: 5, duration: 0.16, yoyo: true, repeat: 1, ease: "sine.inOut" }, 2.0)
      .add(() => $("#heroCar .sweep").classList.add("go"), 2.15);
    gsap.to("#heroCar", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    if (fine) addEventListener("mousemove", (e) => { if (tl.isActive()) return; const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5; gsap.to(cw, { rotationY: x * -10, rotationX: y * 4, x: x * 20, duration: 1.2, ease: "power3.out", transformPerspective: 1200 }); });
  }

  /* ---------- loader: cars park in a lot from above, then the lot splits open ---------- */
  const PAINT = { dzire: "#c9ccd1", city: "#f2f2f0", creta: "#e9eaec", ertiga: "#f4f4f2", innova: "#f1f1ef", xuv700: "#f0f0ee", fortuner: "#f6f6f4", thar: "#26282c", eclass: "#f8f8f6", traveller: "#f3f3f1", sprinter: "#f2f3f4" };
  const LEN = { sedan: 1, suv: 1.06, mpv: 1.06, lux: 1.1, van: 1.34 };
  const topCar = (c) => {
    const p = PAINT[c.k], van = c.cat === "van";
    // drawn facing right, 100 x 46 units
    return `<svg viewBox="0 0 100 46"><rect x="2" y="3" width="96" height="40" rx="${van ? 6 : 13}" fill="${p}"/>
      <rect x="${van ? 64 : 58}" y="7" width="${van ? 12 : 13}" height="32" rx="4" fill="#1c2128"/>
      <rect x="${van ? 10 : 16}" y="8" width="${van ? 52 : 40}" height="30" rx="5" fill="${van ? p : "#2a3038"}" opacity="${van ? 1 : 0.9}"/>
      ${van ? '<rect x="12" y="9" width="50" height="28" rx="3" fill="#dcdcd8"/>' : `<rect x="22" y="10" width="34" height="26" rx="4" fill="${p}"/>`}
      <rect x="8" y="8" width="7" height="30" rx="3" fill="#1c2128" opacity=".85"/>
      <rect x="66" y="0" width="6" height="5" rx="2" fill="${p}"/><rect x="66" y="41" width="6" height="5" rx="2" fill="${p}"/>
      <rect x="94" y="6" width="4" height="8" rx="2" fill="#fff6c8"/><rect x="94" y="32" width="4" height="8" rx="2" fill="#fff6c8"/>
      <rect x="2" y="6" width="3" height="8" rx="1.5" fill="#e0382b"/><rect x="2" y="32" width="3" height="8" rx="1.5" fill="#e0382b"/></svg>`;
  };
  function runLoader() {
    const lot = $("#lot");
    if (!hasGsap || reduce) { lot.classList.add("is-done"); startHero(); return; }
    if (lenis) lenis.stop();
    document.documentElement.style.overflow = "hidden";
    const top = $("#lotTop"), bot = $("#lotBot"), W = innerWidth, H = innerHeight, n = Math.ceil(CARS.length / 2); // equal slots in both rows
    const slotW = Math.min(240, W / n), x0 = (W - slotW * n) / 2;
    const carW = slotW * 0.62, carLen = Math.min(H * 0.34, carW * 2.15); // car width across the slot, length along it
    const slotD = Math.min(H * 0.5 - 30, carLen * 1.45);
    [top, bot].forEach((half, hIdx) => { for (let i = 0; i < n; i++) { const s = document.createElement("div"); s.className = "slot"; Object.assign(s.style, { left: x0 + i * slotW + "px", width: slotW + "px", height: slotD + "px" }); s.innerHTML = `<b>${hIdx ? "B" : "A"}${i + 1}</b>`; half.append(s); } });
    const tl = gsap.timeline({ onComplete: () => { lot.classList.add("is-done"); document.documentElement.style.overflow = ""; lenis && lenis.start(); ScrollTrigger.refresh(); } });
    CARS.forEach((c, i) => {
      const isTop = i < n, idx = i % n, half = isTop ? top : bot;
      const L = carLen * (LEN[c.cat] || 1) * 0.86, Wd = carW;
      const el = document.createElement("div"); el.className = "pcar"; el.innerHTML = topCar(c);
      Object.assign(el.style, { width: L + "px", height: Wd + "px", marginLeft: -L / 2 + "px", marginTop: -Wd / 2 + "px" });
      half.append(el);
      // coordinates inside its half; the aisle is the seam between the halves
      const cx = x0 + idx * slotW + slotW / 2;
      const aisleY = isTop ? H / 2 : 0, laneY = isTop ? H / 2 - Wd * 0.7 : Wd * 0.7;
      const parkY = isTop ? slotD - L / 2 - 6 : H / 2 - slotD + L / 2 + 6;
      const startX = W + L + idx * 40;
      gsap.set(el, { x: startX, y: laneY, rotation: 180 });
      const t0 = 0.15 + i * 0.13;
      tl.to(el, { x: cx + (isTop ? 0 : 0), duration: 0.75, ease: "power2.out" }, t0)
        .to(el, { rotation: isTop ? -90 : 90, duration: 0.5, ease: "power2.inOut" }, t0 + 0.55)
        .to(el, { y: isTop ? parkY : parkY, duration: 0.55, ease: "power3.out" }, t0 + 0.62);
      void aisleY;
    });
    tl.to(".lot__brand", { opacity: 1, duration: 0.4 }, 1.2)
      .to(".lot__brand", { opacity: 0, duration: 0.3 }, 2.7)
      .add(() => startHero(), 3.05)
      .to(top, { yPercent: -102, duration: 1, ease: "expo.inOut" }, 2.8)
      .to(bot, { yPercent: 102, duration: 1, ease: "expo.inOut" }, 2.8);
  }

  /* ---------- quick search ---------- */
  const today = new Date(), fmt = (d) => d.toISOString().slice(0, 10);
  const qF = $("#qFrom"), qT = $("#qTo");
  qF.value = qF.min = fmt(today); const t2 = new Date(today); t2.setDate(t2.getDate() + 2); qT.value = fmt(t2); qT.min = fmt(today);
  qF.addEventListener("change", () => { qT.min = qF.value; if (qT.value < qF.value) qT.value = qF.value; });
  $("#quick").addEventListener("submit", (e) => {
    e.preventDefault();
    const days = Math.max(1, Math.round((new Date(qT.value) - new Date(qF.value)) / 864e5) || 1);
    const mode = $("#qMode").value, seats = +$("#qSeats").value;
    const pick = CARS.find((c) => c.seats >= seats && (mode === "chf" || c.self)) || CARS[0];
    showroomTo(CARS.indexOf(pick));
    calcSet({ car: pick.k, mode, days });
    goTo("#fleet");
  });

  /* ======================================================
     SHOWROOM
     ====================================================== */
  const stage = $("#stage"), stCar = $("#stCar"), strip = $("#strip");
  let list = CARS.slice(), cur = 6, busy = false, cat = "all"; // start on the Fortuner
  const mk = (c) => {
    const d = document.createElement("div"); d.className = "sc";
    d.innerHTML = `<div class="carwrap"><img class="car" src="${src(c.k)}" alt="${c.make} ${c.name}" draggable="false"><span class="sweep" style="--m:url(${src(c.k)})"></span></div><div class="refl"><img src="${src(c.k)}" alt=""></div><span class="shadow"></span>`;
    return d;
  };
  strip.innerHTML = CARS.map((c, i) => `<button class="thumb" role="option" data-i="${i}"><img src="${src(c.k)}" alt="" loading="lazy"><p>${c.name}<small>${c.cls.split(",")[0]}</small></p></button>`).join("");
  const thumbs = $$(".thumb", strip);
  let curEl = mk(CARS[cur]); stCar.append(curEl);

  function scramble(el, text) {
    if (reduce || !hasGsap) { el.textContent = text; return; }
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"; let f = 0; const N = 16;
    const run = () => { el.textContent = text.split("").map((ch, i) => (ch === " " ? " " : i < (f / N) * text.length ? ch : chars[(Math.random() * 36) | 0])).join(""); if (++f <= N) requestAnimationFrame(run); };
    run();
  }
  let priceObj = { v: CARS[cur].self };
  function fillSpec(c) {
    const set = (id, v) => ($(id).textContent = v);
    set("#spMake", c.make); set("#spName", c.name); set("#spCls", c.cls); set("#spSeats", c.seats); set("#spBags", c.bags); set("#spFuel", c.fuel); set("#spGear", c.gear);
    $("#prLabel").textContent = c.self ? "Drive yourself from" : "With driver from";
    const to = c.self || c.chf;
    hasGsap ? gsap.to(priceObj, { v: to, duration: 0.9, ease: "power3.out", onUpdate: () => ($("#prVal").textContent = inr(priceObj.v)) }) : ($("#prVal").textContent = inr(to));
    scramble($("#stWord"), c.name.split(" ")[0].toUpperCase());
    thumbs.forEach((t) => t.classList.toggle("is-on", +t.dataset.i === CARS.indexOf(c)));
    const on = thumbs.find((t) => +t.dataset.i === CARS.indexOf(c));
    if (on) strip.scrollTo({ left: on.offsetLeft - strip.clientWidth / 2 + on.clientWidth / 2, behavior: "smooth" });
    if (hasGsap) gsap.fromTo(".spec>*, .spec__grid li", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.04, ease: "power3.out", overwrite: true });
  }
  function streaks(dir) {
    if (reduce || !hasGsap) return;
    const box = $("#stStreaks");
    for (let i = 0; i < 9; i++) {
      const s = document.createElement("i"); s.style.top = 10 + Math.random() * 80 + "%"; s.style.width = 120 + Math.random() * 260 + "px"; box.append(s);
      gsap.fromTo(s, { x: dir > 0 ? innerWidth : -400, opacity: 1 }, { x: dir > 0 ? -400 : innerWidth, opacity: 0, duration: 0.5 + Math.random() * 0.4, ease: "power2.in", delay: Math.random() * 0.15, onComplete: () => s.remove() });
    }
  }
  function swap(nextIdx) {
    if (busy || nextIdx === cur) return;
    const c = CARS[nextIdx], old = CARS[cur], oldEl = curEl;
    busy = true; cur = nextIdx;
    const nEl = mk(c); stCar.append(nEl); curEl = nEl;
    fillSpec(c); calcSet({ car: c.k, quiet: true });
    if (!hasGsap || reduce) { oldEl.remove(); busy = false; return; }
    // each car drives off nose-first, the next one rolls in nose-first and settles on its suspension
    const outX = (old.nose === "L" ? -1 : 1) * innerWidth * 0.9, inX = (c.nose === "L" ? 1 : -1) * innerWidth * 0.9;
    streaks(old.nose === "L" ? -1 : 1);
    const ow = $(".carwrap", oldEl), nw = $(".carwrap", nEl);
    gsap.to(oldEl, { x: outX, duration: 0.7, ease: "power3.in" });
    gsap.to(ow, { skewX: (old.nose === "L" ? 1 : -1) * 8, filter: "blur(6px)", duration: 0.6, ease: "power2.in" });
    gsap.to($(".shadow", oldEl), { opacity: 0, duration: 0.3 });
    gsap.set(nEl, { x: inX }); gsap.set(nw, { skewX: (c.nose === "L" ? 1 : -1) * 8, filter: "blur(8px)" });
    const tl = gsap.timeline({ delay: 0.35, onComplete: () => { oldEl.remove(); busy = false; } });
    tl.to(nEl, { x: 0, duration: 1.05, ease: "expo.out" })
      .to(nw, { skewX: 0, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }, 0)
      .fromTo(nw, { rotation: c.nose === "L" ? -1.2 : 1.2 }, { rotation: 0, duration: 0.9, ease: "elastic.out(1,.5)" }, 0.45)
      .fromTo(nw, { scaleY: 1 }, { scaleY: 0.985, duration: 0.14, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.55)
      .add(() => $(".sweep", nEl).classList.add("go"), 0.7);
  }
  const visible = () => CARS.map((c, i) => i).filter((i) => cat === "all" || CARS[i].cat === cat);
  const step = (d) => { const v = visible(); const p = v.indexOf(cur); swap(v[(p < 0 ? 0 : (p + d + v.length) % v.length)]); };
  function showroomTo(i) { swap(i); }
  $("#stPrev").addEventListener("click", () => step(-1));
  $("#stNext").addEventListener("click", () => step(1));
  strip.addEventListener("click", (e) => { const t = e.target.closest(".thumb"); if (t) swap(+t.dataset.i); });
  $$("#tabs button").forEach((b) => b.addEventListener("click", () => {
    cat = b.dataset.cat; $$("#tabs button").forEach((x) => x.classList.toggle("is-on", x === b));
    const v = visible(); thumbs.forEach((t) => t.classList.toggle("is-out", !v.includes(+t.dataset.i)));
    if (!v.includes(cur)) swap(v[0]);
  }));
  // drag / swipe on the stage
  let sx = null, sy = null;
  stage.addEventListener("pointerdown", (e) => { if (e.target.closest("button,a")) return; sx = e.clientX; sy = e.clientY; });
  addEventListener("pointerup", (e) => { if (sx === null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1); });
  addEventListener("keydown", (e) => { const r = stage.getBoundingClientRect(); if (r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4 && !/input|select|textarea/i.test(document.activeElement.tagName)) { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); } });
  // 3D tilt + spotlight follow
  if (fine && hasGsap) stage.addEventListener("mousemove", (e) => {
    const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    stage.style.setProperty("--x", x * 100 + "%"); stage.style.setProperty("--y", y * 100 + "%");
    if (!busy) gsap.to($(".carwrap", curEl), { rotationY: (x - 0.5) * 16, rotationX: (0.5 - y) * 5, duration: 1, ease: "power3.out", transformPerspective: 1400 });
  });
  stage.addEventListener("mouseleave", () => hasGsap && gsap.to($(".carwrap", curEl), { rotationY: 0, rotationX: 0, duration: 1.2, ease: "power3.out" }));
  $("#rentThis").addEventListener("click", (e) => { e.preventDefault(); calcSet({ car: CARS[cur].k }); goTo("#fare"); });
  fillSpec(CARS[cur]);
  { let ran = false; const go = () => { if (!ran) { ran = true; runLoader(); } }; const im = $("#heroCar .car"); im.complete ? go() : im.addEventListener("load", go); setTimeout(go, 1200); }
  // first reveal of the stage
  if (hasGsap && !reduce) ScrollTrigger.create({ trigger: stage, start: "top 70%", once: true, onEnter: () => {
    const w = $(".carwrap", curEl);
    gsap.fromTo(curEl, { x: innerWidth * 0.8 }, { x: 0, duration: 1.3, ease: "expo.out" });
    gsap.fromTo(w, { skewX: 8, filter: "blur(8px)" }, { skewX: 0, filter: "blur(0px)", duration: 1, ease: "power3.out" });
    setTimeout(() => $(".sweep", curEl).classList.add("go"), 800);
    gsap.from(".stage__floor", { scale: 0.6, opacity: 0, duration: 1.4, ease: "expo.out" });
  } });

  /* ---------- modes: cursor glow ---------- */
  $$(".half").forEach((h) => h.addEventListener("mousemove", (e) => { const r = h.getBoundingClientRect(); h.style.setProperty("--mx", e.clientX - r.left + "px"); h.style.setProperty("--my", e.clientY - r.top + "px"); }));
  $$(".tile").forEach((h) => h.addEventListener("mousemove", (e) => { const r = h.getBoundingClientRect(); h.style.setProperty("--mx", e.clientX - r.left + "px"); h.style.setProperty("--my", e.clientY - r.top + "px"); }));

  /* ======================================================
     FARE CALCULATOR
     ====================================================== */
  const ADD = {
    self: [{ k: "zero", t: "Zero-dep cover", p: 400, per: "day" }, { k: "child", t: "Child seat", p: 250, per: "day" }, { k: "driver2", t: "Extra driver", p: 300, per: "day" }, { k: "door", t: "Doorstep delivery and pickup", p: 600, per: "trip" }],
    chf: [{ k: "child", t: "Child seat", p: 250, per: "day" }, { k: "decor", t: "Wedding floral decor", p: 3500, per: "trip" }, { k: "wifi", t: "In-car Wi-Fi", p: 200, per: "day" }],
  };
  const S = { car: "fortuner", mode: "self", trip: "local", unit: "d", dur: 2, km: 450, ret: false, add: new Set() };
  const cPick = $("#cPick");
  cPick.innerHTML = CARS.map((c) => `<button data-k="${c.k}" title="${c.make} ${c.name}"><img src="${src(c.k)}" alt="" loading="lazy">${c.name.split(" ")[0]}</button>`).join("");
  const segSet = (seg, v) => { const bs = $$("button", seg), i = bs.findIndex((b) => b.dataset.v === v), k = $(".seg__k", seg); bs.forEach((b) => b.classList.toggle("is-on", b.dataset.v === v)); if (k && i >= 0) { k.style.width = `calc((100% - 10px) / ${bs.length})`; k.style.transform = `translateX(${i * 100}%)`; } };
  const durR = $("#cDur"), kmR = $("#cKm");
  const fillR = (r) => r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min)) * 100 + "%");

  function calcSet(o) {
    if (o.car) S.car = o.car;
    const c = CARS.find((x) => x.k === S.car);
    if (o.mode) S.mode = o.mode;
    if (!c.self) S.mode = "chf";
    if (o.trip) S.trip = o.trip;
    if (o.days) { S.unit = "d"; S.dur = o.days; }
    if (S.mode === "self") { S.unit = "d"; S.trip = "local"; }
    render(!o.quiet);
  }
  function render(animate = true) {
    const c = CARS.find((x) => x.k === S.car);
    $$("button", cPick).forEach((b) => b.classList.toggle("is-on", b.dataset.k === S.car));
    segSet($("#cMode"), S.mode); segSet($("#cTrip"), S.trip);
    $('#cMode [data-v="self"]').disabled = !c.self; $("#cModeNote").hidden = !!c.self;
    $("#fTrip").hidden = S.mode !== "chf";
    const air = S.mode === "chf" && S.trip === "air";
    $("#fDur").hidden = air; $("#fRet").hidden = !air;
    $$("#cUnit button").forEach((b) => { b.classList.toggle("is-on", b.dataset.v === S.unit); b.disabled = b.dataset.v === "h" && !(S.mode === "chf" && S.trip === "local"); });
    if (S.unit === "h" && !(S.mode === "chf" && S.trip === "local")) S.unit = "d";
    // ranges
    if (S.unit === "h") { durR.min = 4; durR.max = 16; } else { durR.min = 1; durR.max = 30; }
    S.dur = Math.min(+durR.max, Math.max(+durR.min, S.dur)); durR.value = S.dur;
    kmR.max = air ? 120 : S.unit === "h" ? 300 : 3000; kmR.min = air ? 10 : 20; S.km = Math.min(+kmR.max, Math.max(+kmR.min, S.km)); kmR.value = S.km;
    $("#cDurO").textContent = S.dur + (S.unit === "h" ? " hrs" : S.dur > 1 ? " days" : " day");
    $("#cKmO").textContent = inr(S.km) + " km"; fillR(durR); fillR(kmR);
    // add-ons
    const adds = ADD[S.mode];
    [...S.add].forEach((k) => { if (!adds.find((a) => a.k === k)) S.add.delete(k); });
    $("#cAdd").innerHTML = adds.map((a) => `<button class="chip${S.add.has(a.k) ? " is-on" : ""}" data-k="${a.k}" aria-pressed="${S.add.has(a.k)}">${a.t} <i>₹${inr(a.p)}/${a.per}</i></button>`).join("");

    // pricing
    const L = []; let total = 0; const days = S.unit === "d" ? S.dur : 1;
    if (S.mode === "self") {
      const base = c.self * S.dur, incl = 300 * S.dur, extra = Math.max(0, S.km - incl);
      L.push([`Rental, ${S.dur} ${S.dur > 1 ? "days" : "day"} × ₹${inr(c.self)}`, base]);
      L.push([`${inr(incl)} km included`, 0, "incl"]);
      if (extra) L.push([`Extra ${inr(extra)} km × ₹${c.xkm}`, extra * c.xkm]);
    } else if (S.trip === "local") {
      if (S.unit === "h") { const rate = Math.round(c.chf / 8), incl = S.dur * 10, extra = Math.max(0, S.km - incl); L.push([`Driver, ${S.dur} hrs × ₹${inr(rate)}`, rate * S.dur]); L.push([`${incl} km included`, 0, "incl"]); if (extra) L.push([`Extra ${inr(extra)} km × ₹${c.xkm}`, extra * c.xkm]); }
      else { const incl = 80 * S.dur, extra = Math.max(0, S.km - incl); L.push([`8 hr / 80 km package × ${S.dur}`, c.chf * S.dur]); L.push([`${inr(incl)} km included`, 0, "incl"]); if (extra) L.push([`Extra ${inr(extra)} km × ₹${c.xkm}`, extra * c.xkm]); }
    } else if (S.trip === "out") {
      const minKm = 250 * S.dur, billed = Math.max(S.km, minKm);
      L.push([`${inr(billed)} km × ₹${c.xkm}${billed > S.km ? " (250 km/day minimum)" : ""}`, billed * c.xkm]);
      L.push([`Driver allowance, ${S.dur} ${S.dur > 1 ? "days" : "day"} × ₹400`, 400 * S.dur]);
    } else {
      const legs = S.ret ? 2 : 1, extra = Math.max(0, S.km - 40);
      L.push([`Airport transfer${S.ret ? ", both ways" : ""}`, c.air * legs]);
      if (extra) L.push([`Beyond 40 km, ${inr(extra)} km × ₹${c.xkm}${S.ret ? " × 2" : ""}`, extra * c.xkm * legs]);
    }
    adds.forEach((a) => { if (S.add.has(a.k)) L.push([a.per === "day" ? `${a.t} × ${days} ${days > 1 ? "days" : "day"}` : a.t, a.per === "day" ? a.p * days : a.p]); });
    L.forEach((l) => (total += l[1]));
    $("#rcLines").innerHTML = L.map(([t, v, f]) => `<li${f ? ' class="minus"' : ""}><span>${t}</span><b>${f ? "Included" : "₹" + inr(v)}</b></li>`).join("");
    if (animate && hasGsap && !reduce) gsap.from("#rcLines li", { x: 10, opacity: 0, duration: 0.4, stagger: 0.03, ease: "power2.out", overwrite: true });
    odo(total);
    $("#rcDep").textContent = S.mode === "self" ? `Refundable deposit ₹${inr(c.dep)}, collected at handover.` : "No deposit for trips with a driver.";
    $("#rcCar").src = src(c.k); $("#rcName").textContent = `${c.make} ${c.name}`;
    const mt = S.mode === "self" ? "Drive yourself" : { local: "With driver, local", out: "With driver, outstation", air: "Airport transfer" }[S.trip];
    $("#rcMeta").textContent = `${mt} · ${air ? "" : $("#cDurO").textContent + " · "}${inr(S.km)} km`;
    const msg = `Hi Axle & Co., I'd like to book:\n${c.make} ${c.name}\n${mt}${air ? (S.ret ? ", return" : ", one way") : ", " + $("#cDurO").textContent}\n${S.km} km\nEstimate: ₹${inr(total)}`;
    $("#rcBook").href = "https://wa.me/919000000000?text=" + encodeURIComponent(msg);
  }
  // odometer digits
  const odoEl = $("#odo"); let odoLen = 0;
  function odo(n) {
    const s = "₹" + inr(n);
    if (s.length !== odoLen) { odoEl.innerHTML = s.split("").map((ch) => (/\d/.test(ch) ? `<span class="d"><span>${[...Array(10).keys()].map((d) => `<i>${d}</i>`).join("")}</span></span>` : `<span>${ch}</span>`)).join(""); odoLen = s.length; void odoEl.offsetWidth; }
    const ds = $$(".d>span", odoEl); let j = 0;
    s.split("").forEach((ch) => { if (/\d/.test(ch)) ds[j++].style.transform = `translateY(-${+ch}em)`; });
    odoEl.setAttribute("aria-label", s);
  }
  cPick.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; calcSet({ car: b.dataset.k }); const i = CARS.findIndex((c) => c.k === b.dataset.k); if (i !== cur) { busy = false; swap(i); } });
  $("#cMode").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && !b.disabled) calcSet({ mode: b.dataset.v }); });
  $("#cTrip").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) calcSet({ trip: b.dataset.v }); });
  $("#cUnit").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || b.disabled) return; S.unit = b.dataset.v; S.dur = S.unit === "h" ? 8 : 1; render(); });
  durR.addEventListener("input", () => { S.dur = +durR.value; render(false); });
  kmR.addEventListener("input", () => { S.km = +kmR.value; render(false); });
  $("#cRet").addEventListener("change", (e) => { S.ret = e.target.checked; render(); });
  $("#cAdd").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (!b) return; S.add.has(b.dataset.k) ? S.add.delete(b.dataset.k) : S.add.add(b.dataset.k); render(); });
  render(false);
  addEventListener("resize", () => { segSet($("#cMode"), S.mode); segSet($("#cTrip"), S.trip); });

  if (!hasGsap) return;

  /* ---------- section reveals ---------- */
  $$(".split").forEach((h) => gsap.from($$(".w>span", h), { yPercent: 110, duration: 1.1, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 85%", once: true } }));
  gsap.utils.toArray(".kicker:not(.hero__k), .lead, .half, .field, .receipt, .tile, .acc details, .steps li").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
  // cars ease in with their cards; fromTo always lands at 0 even if the trigger fired before layout settled
  $$(".half").forEach((h) => gsap.fromTo($(".half__car", h), { x: 80, opacity: 0 }, { x: 0, opacity: 1, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 85%", toggleActions: "play none none none" } }));

  /* ---------- trips: cards deal in like a hand, then tilt under the cursor ---------- */
  const tripEls = $$(".trip");
  gsap.set(tripEls, { transformPerspective: 1400 });
  ScrollTrigger.batch(tripEls, { start: "top 88%", once: true, onEnter: (b) => {
    gsap.fromTo(b, { y: 120, rotationX: -55, rotationZ: (i) => (i % 2 ? 4 : -4), opacity: 0, transformOrigin: "50% 100%" },
      { y: 0, rotationX: 0, rotationZ: 0, opacity: 1, duration: 1.2, stagger: 0.12, ease: "expo.out" });
    gsap.fromTo(b.map((t) => $("img", t)), { x: 220, opacity: 0 }, { x: 0, opacity: 1, duration: 1.3, stagger: 0.12, delay: 0.25, ease: "power4.out" });
  } });
  if (fine) tripEls.forEach((t) => {
    t.addEventListener("mousemove", (e) => { const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      t.style.setProperty("--mx", x * 100 + "%"); t.style.setProperty("--my", y * 100 + "%");
      gsap.to(t, { rotationY: (x - 0.5) * 10, rotationX: (0.5 - y) * 8, duration: 0.6, ease: "power3.out" }); });
    t.addEventListener("mouseleave", () => gsap.to(t, { rotationY: 0, rotationX: 0, duration: 0.9, ease: "power3.out" }));
  });

  /* ---------- how: a car drives the road ---------- */
  const path = $("#roadPath"), rc = $("#roadCar"), svg = $(".road__svg"), stepsLi = $$(".steps li");
  if (path && getComputedStyle(svg).display !== "none") {
    const len = path.getTotalLength(), pos = { p: 0 };
    const place = () => {
      const p = pos.p, a = path.getPointAtLength(p * len), b2 = path.getPointAtLength(Math.min(len, p * len + 2));
      const bb = svg.getBoundingClientRect(), sx = bb.width / 1200, sy = bb.height / 260;
      const dx = (b2.x - a.x) * sx, dy = (b2.y - a.y) * sy, m = Math.hypot(dx, dy) || 1;
      // keep left: shift onto the left lane of the direction of travel (India drives on the left)
      const off = 15, nx = (dy / m) * off, ny = (-dx / m) * off;
      rc.style.transform = `translate(${a.x * sx + nx}px,${a.y * sy + ny}px) rotate(${Math.atan2(dy, dx)}rad)`;
      stepsLi.forEach((li, i) => li.classList.toggle("is-on", p >= i / 4 + 0.02));
    };
    gsap.to(pos, { p: 1, ease: "none", onUpdate: place, scrollTrigger: { trigger: "#road2", start: "top 75%", end: "bottom 45%", scrub: 0.8 } });
    place(); addEventListener("resize", place);
  }

  /* ---------- footer word ---------- */
  gsap.from(".foot__word", { yPercent: 40, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".foot", start: "top 90%", once: true } });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
