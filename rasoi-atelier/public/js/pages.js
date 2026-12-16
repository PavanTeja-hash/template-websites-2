/* Inner pages: collections swatches, project grid and lightbox, process media, contact form, materials lists */
(() => {
  const { $, $$, reduce } = window.RA;
  const SH = { noor: ["Noor", "Ivory lacquer", "#ebe4d6"], van: ["Van", "Sage matte", "#7c8a76"], dhoop: ["Dhoop", "Natural oak veneer", "linear-gradient(90deg,#c49a6c,#a77a4c 40%,#c49a6c)"], raat: ["Raat", "Graphite matte", "#2c2c2e"], mitti: ["Mitti", "Terracotta suede", "#a3593f"], sheesham: ["Sheesham", "Fluted walnut", "repeating-linear-gradient(90deg,#6b4429 0 3px,#4a2c18 3px 5px)"] };
  const TP = { statuario: ["Statuario", "Italian marble", "radial-gradient(circle at 30% 30%,#fff,#e9e6e0 60%,#bdb7b0)"], nero: ["Nero Marquina", "Spanish marble", "linear-gradient(135deg,#111 45%,#d8d2c8 47%,#111 49%)"], quartz: ["Kashmir quartz", "Engineered stone", "radial-gradient(#9b948a 1px,#d8d2c8 1.5px) 0 0/5px 5px"], teak: ["Burma teak", "Solid wood top", "linear-gradient(90deg,#8c5a32,#6d4222 50%,#8c5a32)"] };

  // collections: shutter and stone dots
  $$("[data-sw]").forEach((el) => { const [s, t] = el.dataset.sw.split("|"); el.innerHTML = `<i title="${SH[s][0]}" style="background:${SH[s][2]}"></i><i title="${TP[t][0]}" style="background:${TP[t][2]}"></i>`; });

  // materials lists talk to the 3D sample door
  const mS = $("#mShutters"), mT = $("#mTops");
  if (mS) {
    const item = (kind, k, [n, d, c]) => `<button class="mitem" data-kind="${kind}" data-id="${k}"><i style="background:${c}"></i><div><b>${n}</b><span>${d}</span></div></button>`;
    mS.innerHTML = Object.entries(SH).map(([k, v]) => item("shutter", k, v)).join("");
    mT.innerHTML = Object.entries(TP).map(([k, v]) => item("top", k, v)).join("");
    const on = { shutter: "sheesham", top: "nero" };
    const mark = () => $$(".mitem").forEach((b) => b.classList.toggle("is-on", on[b.dataset.kind] === b.dataset.id));
    mark();
    document.addEventListener("click", (e) => {
      const b = e.target.closest(".mitem"); if (!b) return;
      on[b.dataset.kind] = b.dataset.id; mark();
      const L = b.dataset.kind === "shutter" ? SH : TP;
      $("#matLabel").innerHTML = `${L[b.dataset.id][0]}<span>${L[b.dataset.id][1]}</span>`;
      dispatchEvent(new CustomEvent("ra:sample", { detail: { kind: b.dataset.kind, id: b.dataset.id } }));
      if (matchMedia("(max-width: 860px)").matches) window.RA.scrollTo($("#matStage").getBoundingClientRect().top + scrollY - 80);
    });
  }

  // projects
  const grid = $("#pgrid");
  if (grid) {
    const P = [
      ["Sea facing apartment", "Mumbai", "Worli", "Island", "noor", "statuario", "1617228069096-4638a7ffc906", "A 4 BHK on the 31st floor where the kitchen opens to the living room. We floated a 3.2 metre island under the window so the sea is the backsplash.", "38 days"],
      ["Courtyard villa", "Bengaluru", "Whitefield", "L shape", "dhoop", "statuario", "1600489000022-c2086d79f9d4", "A family of six, two cooks and a grandmother who makes rotis every morning. A long L with a separate wet kitchen behind a pocket door.", "44 days"],
      ["Penthouse kitchen", "Hyderabad", "Jubilee Hills", "U shape", "raat", "nero", "1668026694348-b73c5eb5e299", "Graphite from floor to ceiling, a Nero Marquina U and lighting scenes on one switch for dinner parties.", "47 days"],
      ["Garden floor flat", "New Delhi", "Defence Colony", "Parallel", "van", "quartz", "1507089947368-19c1da9775ae", "A narrow galley turned into a bright parallel kitchen with sage shutters and a breakfast ledge facing the garden.", "35 days"],
      ["Builder floor", "New Delhi", "Vasant Vihar", "Straight", "noor", "quartz", "1592506119503-c0b18879bd5a", "One straight wall, every appliance built in and a tall pantry that hides the microwave, the mixer and the mess.", "32 days"],
      ["Farmhouse kitchen", "Bengaluru", "Devanahalli", "Island", "mitti", "teak", "1628797285815-453c1d0d21e3", "Terracotta suede, a teak island and a window over the sink that looks out at mango trees.", "46 days"],
      ["Duplex in Bandra", "Mumbai", "Bandra West", "L shape", "sheesham", "nero", "1785535573603-c814a46d7152", "Fluted walnut and brass for a couple who cook every night and entertain every weekend.", "41 days"],
      ["Lake view home", "Hyderabad", "Kokapet", "Island", "dhoop", "statuario", "1771888703722-ee7ad9143a67", "Oak, Statuario and a handleless island that seats eight.", "43 days"],
      ["Sea Link studio", "Mumbai", "Prabhadevi", "Parallel", "raat", "statuario", "1643949915134-73a4c880f7c7", "A compact parallel kitchen for a chef who wanted a restaurant line at home.", "29 days"],
    ];
    const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
    grid.innerHTML = P.map((p, i) => `<a class="proj rv" data-i="${i}" data-city="${p[1]}" href="#"><div class="proj__img"><img src="${U(p[6], 900)}" srcset="${U(p[6], 600)} 600w, ${U(p[6], 900)} 900w, ${U(p[6], 1300)} 1300w" sizes="(max-width: 560px) 100vw, (max-width: 860px) 50vw, 33vw" alt="${p[0]} kitchen" loading="lazy"></div><h3>${p[0]}</h3><p>${p[2]}, ${p[1]} · ${p[3]} · ${SH[p[4]][0]}</p></a>`).join("");
    if (window.RA.start) setTimeout(() => ScrollTrigger.batch("#pgrid .rv", { start: "top 92%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: "expo.out" }) }), 0);
    $("#filters").addEventListener("click", (e) => {
      const b = e.target.closest("[data-f]"); if (!b) return;
      $$("#filters .pillopt").forEach((x) => x.classList.toggle("is-on", x === b));
      $$(".proj", grid).forEach((c) => { c.classList.toggle("is-out", b.dataset.f !== "all" && c.dataset.city !== b.dataset.f); gsap.set(c, { opacity: 1, y: 0 }); });
      ScrollTrigger.refresh();
    });
    const lb = $("#lb");
    grid.addEventListener("click", (e) => {
      const c = e.target.closest(".proj"); if (!c) return; e.preventDefault();
      const p = P[+c.dataset.i];
      $("#lbImg").src = U(p[6], 1800); $("#lbImg").alt = p[0] + " kitchen";
      $("#lbCity").textContent = `${p[2]}, ${p[1]}`; $("#lbName").textContent = p[0]; $("#lbTxt").textContent = p[7];
      $("#lbSpecs").innerHTML = [["Layout", p[3]], ["Shutter", `${SH[p[4]][0]}, ${SH[p[4]][1]}`], ["Counter", TP[p[5]][0]], ["From drawing to chai", p[8]]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
      $("#lbStudio").href = `studio.html?layout=${{ "Island": "island", "L shape": "lshape", "U shape": "ushape", "Parallel": "parallel", "Straight": "straight" }[p[3]]}&shutter=${p[4]}&top=${p[5]}`;
      lb.classList.add("is-on"); lb.setAttribute("aria-hidden", "false"); window.RA.lenis && window.RA.lenis.stop();
    });
    const close = () => { lb.classList.remove("is-on"); lb.setAttribute("aria-hidden", "true"); window.RA.lenis && window.RA.lenis.start(); };
    $("#lbX").addEventListener("click", close);
    addEventListener("keydown", (e) => e.key === "Escape" && close());
  }

  // process: the sticky frame changes with each step
  const media = $("#procMedia");
  if (media) {
    const imgs = $$("img", media), no = $("#procNo");
    $$(".pstep").forEach((s, i) => ScrollTrigger.create({ trigger: s, start: "top 60%", end: "bottom 60%", onToggle: (self) => {
      if (!self.isActive) return;
      no.textContent = String(i + 1).padStart(2, "0");
      imgs.forEach((im, j) => im.classList.toggle("is-on", j === i - 1));
    } }));
  }

  // contact form opens WhatsApp with the details
  const f = $("#visitForm");
  if (f) f.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(f);
    const msg = `Hello Rasoi Atelier, I would like to book a studio visit.\nName: ${d.get("name")}\nPhone: ${d.get("phone")}\nStudio: ${d.get("studio")}\nHome: ${d.get("stage")}\n${d.get("note") ? "Note: " + d.get("note") : ""}`;
    open("https://wa.me/919000000000?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });
})();
