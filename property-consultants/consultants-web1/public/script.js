/* Keystone Property Consultants · template */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WA = "919000000000";

  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp: .1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  /* ---------- nav ---------- */
  const nav = $("#nav"), burger = $("#burger"), mnav = $("#mnav");
  const solid = () => nav.classList.toggle("is-solid", lenis.scroll > $("#hero").offsetHeight - innerHeight - 10);
  lenis.on("scroll", solid); solid();
  const setMenu = open => { burger.setAttribute("aria-expanded", open); mnav.classList.toggle("is-open", open); mnav.setAttribute("aria-hidden", !open); open ? lenis.stop() : lenis.start(); };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $(".dd__btn").addEventListener("click", e => { const d = e.currentTarget.parentNode; d.classList.toggle("is-open"); e.currentTarget.setAttribute("aria-expanded", d.classList.contains("is-open")); });
  document.addEventListener("click", e => { if (!e.target.closest(".dd")) $(".dd").classList.remove("is-open"); });

  const links = $$(".nav__links > a");
  ["situation", "process", "work", "guides", "faq"].forEach(id => ScrollTrigger.create({ trigger: "#" + id, start: "top 50%", end: "bottom 50%", onToggle: s => { if (s.isActive) links.forEach(a => a.classList.toggle("is-on", a.getAttribute("href") === "#" + id)); } }));

  /* smooth travel for every in-page link: a quick fade-slide, then a jump, so it never gets stuck in the pinned hero */
  let busy = false;
  function travel(hash) {
    if (busy) return;
    const el = hash === "#top" ? null : $(hash);
    if (hash !== "#top" && !el) return;
    busy = true;
    const y = el ? el.getBoundingClientRect().top + lenis.scroll - 64 : 0;
    const dir = y > lenis.scroll ? 1 : -1;
    const parts = [$("main"), $(".foot")];
    if (reduce) { lenis.scrollTo(y, { immediate: true, force: true }); busy = false; return; }
    gsap.timeline({ onComplete: () => { busy = false; gsap.set(parts, { clearProps: "all" }); } })
      .to(parts, { y: -50 * dir, opacity: 0, duration: .3, ease: "power2.in" })
      .add(() => { lenis.scrollTo(y, { immediate: true, force: true }); ScrollTrigger.update(); })
      .fromTo(parts, { y: 50 * dir, opacity: 0 }, { y: 0, opacity: 1, duration: .55, ease: "power3.out" });
  }
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    e.preventDefault();
    if (a.dataset.v) openVertical(+a.dataset.v);
    $(".dd").classList.remove("is-open");
    if (mnav.classList.contains("is-open")) { setMenu(false); setTimeout(() => travel(a.getAttribute("href")), 300); }
    else travel(a.getAttribute("href"));
  });

  /* ---------- hero: the drone descends over the city ---------- */
  const alt = $("#alt");
  const tl = gsap.timeline({ scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom bottom", scrub: 1,
    onUpdate: s => { alt.textContent = Math.round(1200 - s.progress * 1080).toLocaleString("en-IN"); } } });
  tl.to(".drone__img--far", { scale: 1.9, rotation: 4, ease: "none", duration: 1 }, 0)
    .to(".hero__copy", { y: -80, opacity: 0, ease: "power1.in", duration: .3 }, 0)
    .to(".scrollcue", { opacity: 0, duration: .1 }, 0)
    // the city map draws, pins light up, then roads join them left to right; once the last two meet, the map fades
    .fromTo(".map__outline", { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: .16, ease: "none" }, .14)
    .fromTo(".map__ring", { opacity: 0 }, { opacity: 1, duration: .08 }, .24)
    .to(".pin", { opacity: 1, stagger: .03, duration: .06 }, .26);
  $$(".map__road").forEach((r, i) => tl.fromTo(r, { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: .06, ease: "none" }, .4 + i * .065));
  tl.to([".map", ".pin"], { opacity: 0, duration: .08 }, .7)
    .to(".drone__img--near", { opacity: 1, duration: .2 }, .7)
    .fromTo(".drone__img--near", { scale: 1.5 }, { scale: 1.05, ease: "power1.out", duration: .3 }, .7)
    .to(".hero__land", { opacity: 1, duration: .1 }, .86)
    .from(".hero__land-h", { y: 40, duration: .1 }, .86);

  // first view
  gsap.from(".drone__img--far", { scale: 1.25, duration: 2.4, ease: "power3.out" });
  gsap.from(".hero__copy > *", { y: 40, opacity: 0, duration: 1, ease: "power3.out", stagger: .1, delay: .2 });
  gsap.from(".hud__c", { scale: 2.5, opacity: 0, duration: 1, ease: "power3.out", stagger: .05, delay: .3 });

  /* ---------- situation selector ---------- */
  const SIT = [
    { k: "Buying", h: "Buy with every record checked first.", check: ["Ownership chain and title documents", "Encumbrance Certificate", "Khata and e-Khata status", "Tax paid up to date", "Layout or plan approval", "Occupancy certificate for apartments"], help: ["Full pre-purchase verification", "Sale agreement and deed drafting", "Registration support", "Khata transfer after purchase"] },
    { k: "Selling", h: "Make the property ready to sell.", check: ["e-Khata issued and correct", "Names and areas match on every record", "No pending tax or dues", "Encumbrance Certificate is clean", "Original title documents in hand"], help: ["e-Khata issue and corrections", "Tax regularisation", "Sale deed and registration", "Buyer queries handled"] },
    { k: "Owning and managing", h: "Keep your records current, quietly.", check: ["e-Khata in your name", "Khata transfer after inheritance or purchase", "Annual property tax", "Corrections to area or name", "BBMP notices answered on time"], help: ["e-Khata and Khata transfer", "B Khata to A Khata conversion", "Property tax filing", "Notice and dispute support"] },
    { k: "Building or developing", h: "Approvals and Khata, at project scale.", check: ["BBMP or BDA plan sanction", "Commencement certificate", "Completion and occupancy certificates", "Land and per-unit e-Khata", "Khata bifurcation"], help: ["Plan approvals and liaison", "Project compliance", "Bulk e-Khata for units", "Tax assessment for new units"] },
    { k: "Legal documentation", h: "Documents drafted right, registered properly.", check: ["Agreement to sell or lease", "Sale, gift, release or partition deed", "Power of attorney", "Stamp duty and registration fees", "Witnesses and identity proofs"], help: ["Drafting and review", "Sub-Registrar appointments", "Registration on the day", "Certified copies afterwards"] },
    { k: "NRI", h: "Handle Bengaluru from anywhere in the world.", check: ["Power of attorney executed abroad", "Adjudication and registration in Karnataka", "e-Khata and tax in your name", "Tenant or caretaker issues", "Safe custody of originals"], help: ["Remote due diligence", "POA guidance and coordination", "Khata and tax while you're away", "Video updates at every step"] }
  ];
  const panel = $("#sit-panel");
  const renderSit = i => {
    const s = SIT[i];
    panel.innerHTML = `<p class="sp__k">${s.k}</p><p class="sp__h">${s.h}</p><div class="sp__cols"><div><h4>What usually needs checking</h4><ul>${s.check.map(x => `<li>${x}</li>`).join("")}</ul></div><div><h4>How we help</h4><ul>${s.help.map(x => `<li>${x}</li>`).join("")}</ul></div></div><a class="btn btn--ink" href="#contact">Talk about my situation</a>`;
    if (!reduce) gsap.from(panel.children, { y: 20, opacity: 0, duration: .5, ease: "power3.out", stagger: .05 });
  };
  $$(".sit__tabs button").forEach(b => b.addEventListener("click", () => {
    $$(".sit__tabs button").forEach(x => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-selected", x === b); });
    renderSit(+b.dataset.s);
  }));
  renderSit(0);

  /* ---------- service verticals (accordion) ---------- */
  const vts = $$(".vt");
  function openVertical(i) { vts.forEach((v, k) => { const on = k === i; v.classList.toggle("is-open", on); $(".vt__head", v).setAttribute("aria-expanded", on); }); setTimeout(() => ScrollTrigger.refresh(), 650); }
  vts.forEach((v, i) => $(".vt__head", v).addEventListener("click", () => v.classList.contains("is-open") ? (v.classList.remove("is-open"), $(".vt__head", v).setAttribute("aria-expanded", false), setTimeout(() => ScrollTrigger.refresh(), 650)) : openVertical(i)));

  /* ---------- document checklist ---------- */
  const DOCS = [
    { t: "New e-Khata", time: "About 2 to 4 weeks", list: ["Registered sale or title deed", "Encumbrance Certificate", "Latest property tax receipt", "Owner photo and Aadhaar", "Property photo with geo-location", "Electricity (BESCOM) bill number"] },
    { t: "Khata transfer", time: "About 3 to 6 weeks", list: ["Registered deed in your name", "Encumbrance Certificate", "Existing Khata copy", "Latest tax paid receipt", "Identity proof of new owner", "Death certificate and legal heir papers, if inherited"] },
    { t: "B to A Khata", time: "About 6 to 10 weeks", list: ["Existing B Khata and e-Khata", "Title deed and parent documents", "Encumbrance Certificate", "Betterment and improvement charges paid", "Survey sketch", "Tax paid receipts"] },
    { t: "Pre-purchase check", time: "About 5 to 7 days", list: ["Title deeds for the last 30 years", "Encumbrance Certificate", "Khata and e-Khata extract", "Approved plan and occupancy certificate", "Tax paid receipts", "Seller identity and authority"] }
  ];
  const docList = $("#doc-list"), docT = $("#doc-t"), docTime = $("#doc-time"), docWa = $("#doc-wa");
  const renderDoc = i => {
    const d = DOCS[i];
    docT.textContent = d.t; docTime.textContent = d.time;
    docList.innerHTML = d.list.map(x => `<li>${x}</li>`).join("");
    docWa.href = `https://wa.me/${WA}?text=${encodeURIComponent(`Hello Keystone, please confirm the documents for: ${d.t}.\n\n` + d.list.map((x, k) => `${k + 1}. ${x}`).join("\n"))}`;
    if (!reduce) gsap.from($$("li", docList), { x: -16, opacity: 0, duration: .4, ease: "power2.out", stagger: .04 });
  };
  $$(".tool__pick button").forEach(b => b.addEventListener("click", () => {
    $$(".tool__pick button").forEach(x => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-checked", x === b); });
    renderDoc(+b.dataset.t);
  }));
  renderDoc(0);

  /* ---------- guides filter ---------- */
  $$(".chips button").forEach(b => b.addEventListener("click", () => {
    $$(".chips button").forEach(x => x.classList.toggle("is-on", x === b));
    $$(".g").forEach(g => g.classList.toggle("is-hid", b.dataset.f !== "all" && g.dataset.c !== b.dataset.f));
    ScrollTrigger.refresh();
  }));

  /* ---------- reveals (kept light) ---------- */
  $$(".sec__head, .sit, .tool__grid > *, .faq__grid > *, .contact__grid > *").forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
  gsap.from(".vt", { y: 30, opacity: 0, duration: .7, ease: "power3.out", stagger: .08, scrollTrigger: { trigger: ".verticals", start: "top 85%", once: true } });
  gsap.from(".case", { y: 50, opacity: 0, duration: .9, ease: "power3.out", stagger: .12, scrollTrigger: { trigger: ".cases", start: "top 85%", once: true } });
  gsap.from(".g", { y: 20, opacity: 0, duration: .6, ease: "power2.out", stagger: .03, scrollTrigger: { trigger: ".glist", start: "top 88%", once: true } });
  /* how it works: the picture follows the step you are reading */
  const fsteps = $$(".fstep"), fimgs = $$(".flow__img");
  fsteps.forEach((st, i) => ScrollTrigger.create({ trigger: st, start: "top 60%", end: "bottom 60%", onToggle: t => { if (!t.isActive) return; fsteps.forEach((x, k) => x.classList.toggle("is-on", k === i)); fimgs.forEach((x, k) => x.classList.toggle("is-on", k === i)); } }));
  ScrollTrigger.create({ trigger: ".flow__steps", start: "top 60%", end: "bottom 60%", onUpdate: t => $("#flow-bar").style.transform = `scaleX(${t.progress.toFixed(3)})` });

  /* services: hover a sub-service for a picture and a line about it */
  const tip = document.createElement("div"); tip.className = "tip"; tip.innerHTML = "<img alt=''><p><b></b><span></span></p>"; document.body.appendChild(tip);
  const tipImg = $("img", tip), tipB = $("b", tip), tipT = $("span", tip);
  const tx = gsap.quickTo(tip, "x", { duration: .45, ease: "power3.out" }), ty = gsap.quickTo(tip, "y", { duration: .45, ease: "power3.out" });
  $$(".vt__in li[data-tip]").forEach(li => {
    li.insertAdjacentHTML("beforeend", `<span class="vt__tm">${li.dataset.tip}</span>`);
    li.addEventListener("pointerenter", e => { if (e.pointerType !== "mouse") return; tipImg.src = li.dataset.img; tipB.textContent = $("span", li).textContent; tipT.textContent = li.dataset.tip; tip.classList.add("is-on"); });
    li.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; const x = Math.min(e.clientX + 24, innerWidth - 280), y = Math.min(e.clientY - 60, innerHeight - 260); tx(x); ty(y); });
    li.addEventListener("pointerleave", () => tip.classList.remove("is-on"));
    li.addEventListener("click", () => { const on = !li.classList.contains("is-on"); $$(".vt__in li").forEach(x => x.classList.remove("is-on")); li.classList.toggle("is-on", on); });
  });

  /* why us: drag, swipe or use the arrows */
  const car = $(".wcar"), bar = $("#wcar-bar");
  const upd = () => { const max = car.scrollWidth - car.clientWidth; const p = max > 0 ? car.scrollLeft / max : 0; bar.style.transform = `scaleX(${(.15 + p * .85).toFixed(3)})`; };
  car.addEventListener("scroll", upd, { passive: true }); upd();
  const stepBy = d => car.scrollBy({ left: d * ($(".wc").offsetWidth + 22), behavior: "smooth" });
  $("#wcar-prev").addEventListener("click", () => stepBy(-1));
  $("#wcar-next").addEventListener("click", () => stepBy(1));
  let dx = 0, sl = 0, dragging = false, moved = false;
  car.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; dragging = true; moved = false; dx = e.clientX; sl = car.scrollLeft; car.classList.add("is-drag"); });
  addEventListener("pointermove", e => { if (!dragging) return; const d = e.clientX - dx; if (Math.abs(d) > 3) moved = true; car.scrollLeft = sl - d; });
  addEventListener("pointerup", () => { if (!dragging) return; dragging = false; car.classList.remove("is-drag"); });
  car.addEventListener("wheel", e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation(); }, { passive: true });
  gsap.from(".wc", { x: 80, opacity: 0, duration: .9, ease: "power3.out", stagger: .08, scrollTrigger: { trigger: ".wcar", start: "top 85%", once: true } });
  $$(".case img").forEach(img => gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } }));

  // counters
  $$(".count").forEach(c => {
    const to = +c.dataset.to, plain = c.hasAttribute("data-plain"), pc = c.hasAttribute("data-pc");
    ScrollTrigger.create({ trigger: c, start: "top 92%", once: true, onEnter: () => {
      const o = { v: plain ? to - 12 : 0 };
      gsap.to(o, { v: to, duration: 1.8, ease: "power2.out", onUpdate: () => c.textContent = (plain ? Math.round(o.v) : Math.round(o.v).toLocaleString("en-IN")) + (pc ? "%" : "") });
    } });
  });

  // client marquee loop
  const row = $("#clients"); row.innerHTML += row.innerHTML;

  /* ---------- contact: send on WhatsApp ---------- */
  const form = $("#form"), st = $("#form-st");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const via = (e.submitter && e.submitter.dataset.via) || "wa";
    const f = new FormData(form);
    const name = (f.get("name") || "").trim(), phone = (f.get("phone") || "").replace(/\D/g, "").slice(-10);
    $$(".fld", form).forEach(x => x.classList.remove("is-bad"));
    if (!name) { form.elements.name.closest(".fld").classList.add("is-bad"); st.textContent = "Please add your name."; return; }
    if (!/^[6-9]\d{9}$/.test(phone)) { form.elements.phone.closest(".fld").classList.add("is-bad"); st.textContent = "Please add a valid 10 digit mobile number."; return; }
    const area = (f.get("area") || "").trim(), msg = (f.get("msg") || "").trim();
    const text = `Hello Keystone, I would like to talk to an expert.\n\nName: ${name}\nMobile: ${phone}\nNeed: ${f.get("need")}${area ? `\nArea: ${area}` : ""}${msg ? `\nDetails: ${msg}` : ""}`;
    if (via === "mail") { location.href = `mailto:hello@keystoneconsultants.in?subject=${encodeURIComponent("Property enquiry: " + f.get("need"))}&body=${encodeURIComponent(text)}`; st.textContent = "Opening your email app. We reply within one working day."; }
    else { window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener"); st.textContent = "Opening WhatsApp. We reply within one working day."; }
  });

  /* ---------- assistant: uses /api/chat (Gemini, key kept on the server). Until a key is set it answers from our FAQ. ---------- */
  const ai = $("#ai"), log = $("#ai-log"), aiIn = $("#ai-in");
  const KB = [
    [/e-?khata|e khata|eaasthi|e-aasthi/i, "e-Khata is the digital property record issued by BBMP. Within BBMP limits it is now needed to register a sale. If names or areas don't match, they have to be corrected first. We apply, follow up and fix errors for you."],
    [/a khata|b khata|a vs b|difference/i, "A Khata is for properties that meet all rules and is needed for plan sanction, loans and clean sales. B Khata covers properties with irregularities. Many B Khata properties can be converted to A Khata after paying betterment charges."],
    [/buy|purchase|flat|apartment|verify/i, "Before buying, check: the ownership chain for 30 years, the Encumbrance Certificate, Khata and e-Khata, tax receipts, the approved plan and, for flats, the occupancy certificate. Our pre-purchase check takes about 5 to 7 days."],
    [/transfer|seller'?s name|inherit/i, "For a Khata transfer you need the registered deed, Encumbrance Certificate, latest tax receipt and ID proof. For inherited property, add the death certificate and legal heir papers. It usually takes 3 to 6 weeks."],
    [/nri|abroad|power of attorney|poa/i, "NRIs can use a power of attorney executed abroad and registered in Karnataka. We guide the process and handle Khata, tax and checks while you are away, with video updates."],
    [/fee|cost|price|charge|time|how long/i, "The first consultation is free. We share our fee and the government fee separately before any work starts, along with a realistic timeline. If we can't deliver, our professional fee is refunded in full."],
    [/court|lawyer|advocate|legal opinion/i, "We handle documentation, filings and liaison. Formal legal opinions and court representation are done by enrolled advocates we work with."]
  ];
  const local = q => { const hit = KB.find(([r]) => r.test(q)); return hit ? hit[1] : "Good question. This depends on your property's records, so our team should look at it. Tap WhatsApp or email and we will reply within one working day."; };
  const history = [];
  const say = (t, who) => { const m = document.createElement("div"); m.className = "msg msg--" + who; m.textContent = t; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; };
  async function ask(q) {
    say(q, "me"); history.push({ role: "user", text: q });
    const typing = say("Typing", "bot"); typing.classList.add("msg--typing");
    let answer = "";
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history.slice(-10) }) });
      if (r.ok) { const j = await r.json(); answer = (j && j.reply) || ""; }
    } catch (e) { }
    if (!answer) answer = local(q);
    typing.remove(); say(answer, "bot"); history.push({ role: "model", text: answer });
  }
  const openAi = () => { ai.hidden = false; if (!log.children.length) say("Hello! Ask me about Khata, e-Khata, buying checks, deeds or NRI matters.", "bot"); setTimeout(() => aiIn.focus(), 50); };
  $("#ai-open").addEventListener("click", openAi);
  $("#ai-close").addEventListener("click", () => ai.hidden = true);
  $("#ai-form").addEventListener("submit", e => { e.preventDefault(); const q = aiIn.value.trim(); if (!q) return; aiIn.value = ""; ask(q); });
  $$("#ai-quick button").forEach(b => b.addEventListener("click", () => ask(b.textContent)));
  ai.addEventListener("wheel", e => e.stopPropagation(), { passive: true });
  log.setAttribute("data-lenis-prevent", "");

  addEventListener("keydown", e => { if (e.key === "Escape") { if (mnav.classList.contains("is-open")) setMenu(false); ai.hidden = true; } });
  addEventListener("load", () => ScrollTrigger.refresh());
})();
