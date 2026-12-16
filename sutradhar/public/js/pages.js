/* Craft, business and visit pages */
(() => {
  const { $, $$, reduce } = window.ST;
  $$("[data-n]").forEach((b) => { const n = +b.dataset.n, o = { v: 0 }; if (!reduce && n) ScrollTrigger.create({ trigger: b, start: "top 90%", once: true, onEnter: () => gsap.to(o, { v: n, duration: 1.5, ease: "power3.out", onUpdate: () => (b.textContent = Math.round(o.v)) }) }); });
  // running words in film bands
  $$(".reel__run").forEach((run) => { if (reduce) return; run.innerHTML += run.innerHTML; let pos = 0; gsap.ticker.add(() => { pos -= 0.7; const half = run.scrollWidth / 2; if (-pos > half) pos += half; run.style.transform = `translateX(${pos}px)`; }); });

  // quote form, filled from wherever the visitor came from
  const f = $("#quote");
  if (f) {
    const q = new URLSearchParams(location.search);
    const sel = $("#qPiece");
    sel.innerHTML = `<option value="">Not sure yet</option>` + Object.entries(CATS).map(([c, t]) => `<optgroup label="${t}">${PRODUCTS.filter((p) => p.cat === c).map((p) => `<option value="${p.id}">${p.name}, ${p.type.toLowerCase()}</option>`).join("")}</optgroup>`).join("") + `<option value="custom">A custom piece</option>`;
    if (q.get("piece")) sel.value = q.get("piece");
    const type = q.get("type");
    if (type) { $("#w3").checked = true; $("#qNote").value = { hotel: "Hotel project: ", office: "Workplace project: ", restaurant: "Restaurant project: ", business: "Trade project: " }[type] || ""; }
    if (q.get("wood")) $("#qNote").value = `Wood: ${q.get("wood")}, seat: ${q.get("seat") || "standard"}. `;
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const piece = sel.value ? sel.options[sel.selectedIndex].text : "Not sure yet";
      const msg = `Hello Sutradhar, I would like a quote.\nName: ${$("#qName").value}\nPhone: ${$("#qPhone").value}\nBuying for: ${f.querySelector('input[name="who"]:checked').value}\nPiece: ${piece}\n${$("#qNote").value ? "Note: " + $("#qNote").value : ""}`;
      open("https://wa.me/919000000000?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
    if (location.hash === "#quote") setTimeout(() => ST.scrollTo(f.getBoundingClientRect().top + scrollY - 90), 900);
  }
})();
