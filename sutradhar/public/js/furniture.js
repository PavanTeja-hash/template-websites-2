/* Furniture index: a list with a picture that follows the pointer, or a grid */
(() => {
  const { $, $$, reduce } = window.ST;
  const P = window.PRODUCTS, rows = $("#ixRows"), grid = $("#ixGrid"), ix = $("#ix"), cats = $("#ixCats");
  const small = matchMedia("(max-width: 860px)").matches;
  if (small) { ix.classList.remove("list"); ix.classList.add("grid-view"); $$(".views button").forEach((b) => b.classList.toggle("is-on", b.dataset.v === "grid-view")); }
  rows.innerHTML = P.map((p, i) => `<a class="irow rv" href="product.html?id=${p.id}" data-cat="${p.cat}" data-img="${p.img}"><span class="mono">${String(i + 1).padStart(2, "0")}</span><h3>${p.name}</h3><span>${p.type}</span><span>${p.wood}</span><span class="mono" style="text-align:right">${p.lead}</span></a>`).join("");
  grid.innerHTML = P.map(cardHTML).join("");
  const count = (c) => P.filter((p) => c === "all" || p.cat === c).length;
  const start = new URLSearchParams(location.search).get("c") || "all";
  cats.innerHTML = [["all", "All"], ...Object.entries(CATS)].map(([k, t]) => `<button class="cat${k === start ? " is-on" : ""}" data-c="${k}">${t}<sup>${count(k)}</sup></button>`).join("");
  const filter = (c) => { $$(".irow, .card", ix).forEach((el) => el.classList.toggle("is-out", c !== "all" && el.dataset.cat !== c)); gsap.set($$(".irow, .card", ix), { opacity: 1, y: 0 }); ScrollTrigger.refresh(); };
  if (start !== "all") filter(start);
  cats.addEventListener("click", (e) => { const b = e.target.closest(".cat"); if (!b) return; $$(".cat", cats).forEach((x) => x.classList.toggle("is-on", x === b)); filter(b.dataset.c); history.replaceState(null, "", b.dataset.c === "all" ? location.pathname : "?c=" + b.dataset.c); });
  $$(".views button").forEach((b) => b.addEventListener("click", () => { $$(".views button").forEach((x) => x.classList.toggle("is-on", x === b)); ix.classList.remove("list", "grid-view"); ix.classList.add(b.dataset.v); gsap.set($$(".irow, .card", ix), { opacity: 1, y: 0 }); ScrollTrigger.refresh(); }));
  ScrollTrigger.batch("#ix .rv", { start: "top 94%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.04, ease: "expo.out" }) });

  /* the floating picture leans with the speed of the pointer */
  const fl = $("#float"), img = $("img", fl);
  if (!small && !reduce) {
    let x = 0, y = 0, cx = 0, cy = 0, on = false;
    $$(".irow", rows).forEach((r) => {
      r.addEventListener("mouseenter", () => { img.src = UIMG(r.dataset.img, 600); fl.classList.add("is-on"); on = true; });
      r.addEventListener("mouseleave", () => { fl.classList.remove("is-on"); on = false; });
    });
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
    gsap.ticker.add(() => { const dx = x - cx; cx += dx * 0.14; cy += (y - cy) * 0.14; if (on || fl.classList.contains("is-on")) fl.style.transform = `translate(${cx + 30}px, ${cy - 180}px) rotate(${Math.max(-12, Math.min(12, dx * 0.05))}deg) scale(1)`; });
  }
})();
