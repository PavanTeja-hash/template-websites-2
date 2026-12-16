/* Product page, filled from the catalogue */
(() => {
  const { $, $$ } = window.ST;
  const P = window.PRODUCTS;
  const id = new URLSearchParams(location.search).get("id");
  const p = P.find((x) => x.id === id) || P[0];
  document.title = `${p.name} ${p.type.toLowerCase()} · Sutradhar`;
  $("#pdCat").textContent = CATS[p.cat]; $("#pdName").textContent = p.name; $("#pdType").textContent = `${p.type} · ${p.wood}`;
  $("#pdLine").textContent = p.line; $("#pdStory").textContent = p.story;
  const [w, d, h] = p.dims;
  const rows = [["Wood", p.wood], p.seat ? ["Seat", p.seat] : null, ["Size", `${w} W × ${d} D × ${h} H cm`], p.seatH ? ["Seat height", p.seatH + " cm"] : null, ["Weight", p.weight + " kg"], ["Finish", "Hand rubbed oil and wax"], ["Made in", p.lead], ["Made at", "Basni, Jodhpur"]].filter(Boolean);
  $("#pdSpecs").innerHTML = rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
  const wa = "https://wa.me/919000000000?text=" + encodeURIComponent(`Hello Sutradhar, I would like to know more about the ${p.name} ${p.type.toLowerCase()}.`);
  $("#pdCtas").innerHTML = `<a class="btn btn--rust" href="visit.html?piece=${p.id}#quote">Get a quote for the ${p.name}</a>` + (p.gl ? `<a class="btn btn--ghost" href="build.html">Make it yours in 3D</a>` : `<a class="btn btn--ghost" href="${wa}" target="_blank" rel="noopener">Ask about other sizes</a>`);
  // gallery: 3D first when the piece has a model, then the photographs
  const g = $("#pdGal");
  g.innerHTML = (p.gl ? `<div class="pd__gl" data-cursor="Turn"><canvas id="pdGL" aria-label="The ${p.name} in 3D. Drag to turn it."></canvas><span class="mono">Drag to turn · 3D</span></div>` : "") +
    [p.img, p.img2].map((im, i) => `<figure><img src="${UIMG(im, 1400)}" srcset="${UIMG(im, 800)} 800w, ${UIMG(im, 1400)} 1400w, ${UIMG(im, 2000)} 2000w" sizes="(max-width: 860px) 100vw, 56vw" alt="${p.name} ${i ? "in a room" : p.type.toLowerCase()}" ${i ? 'loading="lazy"' : ""}></figure>`).join("");
  const more = P.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  $("#pdMore").innerHTML = more.map(cardHTML).join("");
  ScrollTrigger.batch("#pdMore .rv", { start: "top 94%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.06, ease: "expo.out" }) });

  /* a measured elevation drawing that draws itself in */
  const S = 2.2, pad = 60, W = w * S, H = h * S, D = d * S;
  const gap = 70, VW = W + D + gap + pad * 2, VH = H + pad * 2;
  const L = (x1, y1, x2, y2, c = "ln") => `<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  const R = (x, y, ww, hh, c = "ln") => `<rect class="${c}" x="${x}" y="${y}" width="${ww}" height="${hh}"/>`;
  const base = pad + H;
  function shape(x0, width) {
    let s = "";
    if (p.cat === "seating") {
      const sh = (p.seatH || 42) * S, leg = 4.2 * S, sT = 5 * S, sideView = x0 > pad + 1;
      const arms = /arm|lounge/i.test(p.type), armH = arms ? Math.min(H - 10, sh + 18 * S) : sh;
      if (/sofa/i.test(p.type)) { s += R(x0, base - sh, width, sh - leg) + R(x0, base - H, width, H - sh) + R(x0 + 6, base - leg, leg, leg) + R(x0 + width - leg - 6, base - leg, leg, leg); if (!sideView) s += R(x0, base - armH - 8, 14 * S, armH - leg + 8) + R(x0 + width - 14 * S, base - armH - 8, 14 * S, armH - leg + 8); }
      else if (!sideView) {
        s += R(x0, base - armH, leg, armH) + R(x0 + width - leg, base - armH, leg, armH) + R(x0, base - sh - sT, width, sT) + R(x0 + leg + 4, base - H, width - 2 * leg - 8, H - sh - sT - 6);
        if (arms) s += R(x0 - 4, base - armH - 3 * S, width + 8, 3 * S);
      } else {
        s += R(x0, base - armH, leg, armH) + `<path class="ln" d="M${x0 + width - leg} ${base} L${x0 + width} ${base} L${x0 + width + 8} ${base - H} L${x0 + width + 8 - leg} ${base - H} Z"/>` + R(x0, base - sh - sT, width - 4, sT);
        if (arms) s += R(x0 - 6, base - armH - 3 * S, width * 0.95, 3 * S);
      }
    } else if (p.cat === "tables") {
      const t = 4 * S, leg = 5 * S;
      s += R(x0, base - H, width, t) + R(x0 + 6, base - H + t, leg, H - t) + R(x0 + width - 6 - leg, base - H + t, leg, H - t);
      if (/desk/i.test(p.type)) s += R(x0 + width * 0.25, base - H + t, width * 0.5, 12 * S);
    } else {
      const leg = 10 * S;
      s += R(x0, base - H, width, H - leg) + L(x0 + width / 2, base - H, x0 + width / 2, base - leg) + R(x0 + 8, base - leg, 4 * S, leg) + R(x0 + width - 8 - 4 * S, base - leg, 4 * S, leg);
    }
    return s;
  }
  const dim = (x1, y1, x2, y2, label, vert) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return L(x1, y1, x2, y2, "dim") + (vert ? L(x1 - 6, y1, x1 + 6, y1, "dim") + L(x2 - 6, y2, x2 + 6, y2, "dim") : L(x1, y1 - 6, x1, y1 + 6, "dim") + L(x2, y2 - 6, x2, y2 + 6, "dim")) +
      `<text x="${vert ? mx - 10 : mx}" y="${vert ? my : my - 10}" text-anchor="${vert ? "end" : "middle"}">${label}</text>`;
  };
  const front = shape(pad, W), side = shape(pad + W + gap, D);
  const svg = `<svg viewBox="0 0 ${VW} ${VH + 30}" role="img" aria-label="Front and side drawing of the ${p.name}, ${w} by ${d} by ${h} centimetres">
    ${L(pad - 20, base, VW - pad + 20, base, "dim")}
    <g class="draw__shape">${front}${side}</g>
    ${dim(pad, pad - 28, pad + W, pad - 28, w + " cm")}
    ${dim(pad + W + gap, pad - 28, pad + W + gap + D, pad - 28, d + " cm")}
    ${dim(pad - 26, pad, pad - 26, base, h + " cm", true)}
    <text x="${pad + W / 2}" y="${VH + 24}" text-anchor="middle" style="fill:var(--mute)">FRONT</text><text x="${pad + W + gap + D / 2}" y="${VH + 24}" text-anchor="middle" style="fill:var(--mute)">SIDE</text>
  </svg>`;
  const box = $("#pdDraw"); box.innerHTML = svg;
  const lines = $$(".draw__shape *", box);
  lines.forEach((el) => { const len = el.getTotalLength ? el.getTotalLength() : 400; el.style.strokeDasharray = len; el.style.strokeDashoffset = len; });
  ScrollTrigger.create({ trigger: box, start: "top 80%", once: true, onEnter: () => gsap.to(lines, { strokeDashoffset: 0, duration: 1.6, stagger: 0.05, ease: "power2.inOut" }) });
})();
