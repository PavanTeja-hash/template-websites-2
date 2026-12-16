/* Home page behaviour */
(() => {
  const { $, $$, reduce } = window.ST;
  const desk = matchMedia("(min-width: 861px) and (hover: hover) and (pointer: fine)").matches;

  /* manifesto: words wake up as you read, photos open inside the sentence */
  const m = $("#mani");
  if (m) {
    m.innerHTML = m.textContent.trim().split(/\s+/).map((w) => {
      const k = w.match(/^\[([\w-]+)\]$/);
      return k ? `<span class="im"><img src="${UIMG(k[1], 300)}" alt="" loading="lazy"></span>` : `<span class="w">${w}</span>`;
    }).join(" ");
    if (reduce) { $$(".w, .im", m).forEach((e) => { e.style.opacity = 1; e.style.transform = "none"; }); }
    else {
      const tl = gsap.timeline({ scrollTrigger: { trigger: m, start: "top 82%", end: "bottom 50%", scrub: 0.6 } });
      $$(".w, .im", m).forEach((e, i) => tl.to(e, e.classList.contains("im") ? { scaleX: 1, duration: 1, ease: "power2.out" } : { opacity: 1, duration: 1 }, i * 0.35));
    }
    $$("[data-n]").forEach((b) => { const n = +b.dataset.n, o = { v: 0 }; if (!reduce) ScrollTrigger.create({ trigger: b, start: "top 90%", once: true, onEnter: () => gsap.to(o, { v: n, duration: 1.6, ease: "power3.out", onUpdate: () => (b.textContent = Math.round(o.v)) }) }); });
  }

  /* furniture shelf with category chips */
  const grid = $("#homeGrid"), cats = $("#homeCats");
  if (grid) {
    const P = window.PRODUCTS, show = ["aaram", "sehan", "chaupal", "mandap", "jharokha", "sandook", "chowki", "bunai"];
    grid.innerHTML = show.map((id) => cardHTML(P.find((p) => p.id === id))).join("");
    const count = (c) => P.filter((p) => c === "all" || p.cat === c).length;
    cats.innerHTML = [["all", "All"], ...Object.entries(CATS)].map(([k, t], i) => `<button class="cat${i ? "" : " is-on"}" data-c="${k}">${t}<sup>${count(k)}</sup></button>`).join("");
    cats.addEventListener("click", (e) => {
      const b = e.target.closest(".cat"); if (!b) return;
      $$(".cat", cats).forEach((x) => x.classList.toggle("is-on", x === b));
      const c = b.dataset.c;
      // show up to eight of that category, fade them in
      const list = P.filter((p) => c === "all" ? show.includes(p.id) : p.cat === c).slice(0, 8);
      gsap.to(grid.children, { opacity: 0, y: 16, duration: 0.25, stagger: 0.02, onComplete: () => {
        grid.innerHTML = list.map(cardHTML).join("");
        gsap.fromTo(grid.children, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "expo.out" });
        ScrollTrigger.refresh();
      } });
    });
    ScrollTrigger.batch("#homeGrid .rv", { start: "top 92%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.06, ease: "expo.out" }) });
  }

  /* rings: a tree grows a ring for every year it takes */
  const svg = $("#ringSvg"), yr = $("#ringYr"), stages = $$("#stages li");
  if (svg) {
    const NS = "http://www.w3.org/2000/svg", R = 40, circles = [];
    let r = 4;
    for (let i = 0; i < R; i++) {
      r += 1.6 + Math.sin(i * 1.7) * 0.6 + (i % 7 === 0 ? 1.2 : 0);
      const c = document.createElementNS(NS, "circle");
      // each ring slightly off round, like real wood
      c.setAttribute("r", r); c.setAttribute("cx", Math.sin(i * 0.9) * 0.6); c.setAttribute("cy", Math.cos(i * 1.3) * 0.5);
      c.setAttribute("stroke-width", i % 5 === 0 ? 1.6 : 0.8); c.style.opacity = 0; c.setAttribute("stroke", i % 2 ? "#c99c6a" : "#e7c79e");
      svg.appendChild(c); circles.push(c);
    }
    const core = document.createElementNS(NS, "circle"); core.setAttribute("r", 4); core.setAttribute("class", "core"); svg.appendChild(core);
    const set = (p) => {
      const n = Math.round(p * R);
      circles.forEach((c, i) => (c.style.opacity = i < n ? 0.35 + (i / R) * 0.65 : 0));
      yr.textContent = Math.min(R + 2 + 0, Math.round(p * 42));
      stages.forEach((s, i) => s.classList.toggle("is-on", p >= i / stages.length - 0.01));
    };
    set(reduce ? 1 : 0);
    if (!reduce) {
      if (desk) ScrollTrigger.create({ trigger: "#rings", start: "top top", end: "+=160%", pin: true, scrub: 0.6, onUpdate: (s) => set(s.progress) });
      else ScrollTrigger.create({ trigger: "#rings", start: "top 70%", end: "bottom 60%", scrub: 0.6, onUpdate: (s) => set(s.progress) });
    }
  }

  /* timber library: real wood drawn in canvas, drag sideways, each sample turns to the pointer */
  const track = $("#libTrack");
  if (track) {
    const W = [
      ["teak", "Burma teak", ["#a8743f", "#4a2a12"], "Myanmar, FSC", "655 kg/m³", "Oily, weatherproof, golden with age"],
      ["sheesham", "Sheesham", ["#8b5a35", "#3a1f0e"], "Rajasthan", "770 kg/m³", "Dense, dark streaks, India's own rosewood"],
      ["walnut", "Walnut", ["#6b4429", "#24130a"], "Kashmir", "640 kg/m³", "Fine grain, deep chocolate brown"],
      ["ash", "White ash", ["#d8c09c", "#8a6c48"], "Europe, FSC", "690 kg/m³", "Pale and springy, steam bends beautifully"],
      ["mango", "Mango", ["#c7a273", "#6e4a28"], "Gujarat orchards", "560 kg/m³", "From trees that no longer fruit"],
    ];
    track.innerHTML = W.map(([k, n, c, o, d, f], i) => `<div class="wood"><div class="wood__face"><canvas width="360" height="480" data-w="${c[0]}|${c[1]}|${i + 3}"></canvas><span class="mono">0${i + 1}</span></div><h3>${n}</h3><dl><div><dt>From</dt><dd>${o}</dd></div><div><dt>Density</dt><dd>${d}</dd></div><div><dt>Character</dt><dd>${f}</dd></div></dl></div>`).join("");
    // draw the grain (same recipe as the 3D chair)
    $$("canvas[data-w]", track).forEach((cv) => {
      const [a, b, s] = cv.dataset.w.split("|"); const x = cv.getContext("2d"); let seed = +s >>> 0; const r = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
      x.fillStyle = a; x.fillRect(0, 0, 360, 480);
      for (let i = 0; i < 260; i++) { const x0 = r() * 360, amp = 3 + r() * 12, f = 0.004 + r() * 0.01, ph = r() * 9; x.beginPath(); for (let y = 0; y <= 480; y += 6) x.lineTo(x0 + Math.sin(y * f + ph) * amp + Math.sin(y * f * 2.7) * amp * 0.35, y); x.strokeStyle = b + (r() > 0.85 ? "66" : "22"); x.lineWidth = 0.6 + r() * 2.2; x.stroke(); }
    });
    // drag with momentum
    let x = 0, vx = 0, down = false, lx = 0, max = 0;
    const lim = () => (max = Math.min(0, -(track.scrollWidth - innerWidth)));
    lim(); addEventListener("resize", lim);
    track.addEventListener("pointerdown", (e) => { down = true; lx = e.clientX; vx = 0; track.setPointerCapture(e.pointerId); });
    track.addEventListener("pointermove", (e) => { if (!down) return; const d = e.clientX - lx; lx = e.clientX; x += d; vx = d; });
    track.addEventListener("pointerup", () => (down = false)); track.addEventListener("pointercancel", () => (down = false));
    gsap.ticker.add(() => {
      if (!down) { x += vx; vx *= 0.93; }
      if (x > 0) { x *= 0.85; } if (x < max) { x = max + (x - max) * 0.85; }
      track.style.transform = `translateX(${x}px)`;
    });
    if (desk) $$(".wood__face", track).forEach((f) => {
      f.addEventListener("pointermove", (e) => { const r = f.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5; f.style.transform = `rotateY(${px * 16}deg) rotateX(${-py * 12}deg)`; });
      f.addEventListener("pointerleave", () => (f.style.transform = ""));
    });
  }

  /* workshop words run faster when you scroll faster */
  const run = $("#reelRun");
  if (run && !reduce) {
    let pos = 0, boost = 0;
    ScrollTrigger.create({ trigger: ".reel", start: "top bottom", end: "bottom top", onUpdate: (s) => (boost = Math.min(12, Math.abs(s.getVelocity()) / 300)) });
    gsap.ticker.add(() => { pos -= 0.6 + boost; boost *= 0.92; const half = run.scrollWidth / 2; if (-pos > half) pos += half; run.style.transform = `translateX(${pos}px)`; });
  }

  /* business photo */
})();
