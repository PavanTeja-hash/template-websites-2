/* Devprayag: site controller */
import { PhotoGL } from "./photogl.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mqPhone = matchMedia("(max-width: 760px)");
const mqFine = matchMedia("(hover: hover) and (pointer: fine)");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const params = new URLSearchParams(location.search);
const WA = "919731688100"; // Devprayag WhatsApp, from devprayagblr.com

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);
window.ecHydrate && window.ecHydrate();

/* ---------------- fps meter (used by QA) ---------------- */
(() => { let n = 0, t0 = performance.now(); window.__fps = 0; const tick = () => { n++; const t = performance.now(); if (t - t0 >= 1000) { window.__fps = Math.round((n * 1000) / (t - t0)); n = 0; t0 = t; } requestAnimationFrame(tick); }; requestAnimationFrame(tick); })();

/* ---------------- GSAP + Lenis ---------------- */
const { gsap, ScrollTrigger, Lenis } = window;
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.defaults({ ease: "expo.out" });
const lenis = new Lenis({ lerp: reduce ? 1 : 0.1, smoothWheel: !reduce, wheelMultiplier: 0.95 });
window.ecLenis = lenis;
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

const nav = $("#nav"), veil = $(".veil"), body = document.body;

/* ---------------- split headings ---------------- */
$$(".split").forEach((el) => {
  const frag = document.createDocumentFragment();
  Array.from(el.childNodes).forEach((node) => {
    const em = node.nodeType === 1 && node.tagName === "EM";
    node.textContent.split(/(\s+)/).forEach((w) => {
      if (!w) return;
      if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(" ")); return; }
      const o = document.createElement("span"); o.className = "wd";
      const i = document.createElement("span");
      if (em) { const e = document.createElement("em"); e.textContent = w; i.appendChild(e); } else i.textContent = w;
      o.appendChild(i); frag.appendChild(o);
    });
  });
  el.textContent = ""; el.appendChild(frag);
});

/* ================= INTRO: two rivers meet ================= */
let introDone = false;
function finishIntro() {
  if (introDone) return; introDone = true;
  $("#door").classList.add("is-done");
  body.classList.remove("is-loading");
  window.scrollTo(0, 0); lenis.scrollTo(0, { immediate: true, force: true });
  lenis.start();
  heroIn();
  setTimeout(() => ScrollTrigger.refresh(), 80);
  window.dispatchEvent(new CustomEvent("intro:done"));
}
(function intro() {
  const d = $("#door");
  const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: finishIntro });
  if (reduce) { tl.to(d, { opacity: 0, duration: 0.3 }); return; }
  tl.to(".door__line--a, .door__line--b", { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0)
    .to(".door__time", { opacity: 1, duration: 0.5 }, 0.3)
    .to(".door__glow", { scale: 1, duration: 0.6, ease: "back.out(2)" }, 0.95)
    .to(".door__line--c", { strokeDashoffset: 0, duration: 0.5, ease: "power2.out" }, 1.0)
    .fromTo(".door__fan circle", { scale: 0.2, opacity: 0.9, transformOrigin: "200px 300px" }, { scale: 2.2, opacity: 0, duration: 1.3, stagger: 0.18, ease: "power2.out" }, 1.0)
    .set(".door__fan", { opacity: 1 }, 1.0)
    .to(".door__word", { opacity: 1, y: 0, duration: 0.8 }, 0.75)
    .to(".door__sub", { opacity: 1, duration: 0.6 }, 1.0)
    .to(".door__type", { opacity: 0, y: -10, duration: 0.4, ease: "power2.in" }, 2.0)
    .to(".door__frame", { scale: 1.6, opacity: 0, duration: 0.6, ease: "power3.in" }, 2.0)
    .to(d, { opacity: 0, duration: 0.35, ease: "none" }, 2.35);
  $(".door__skip").addEventListener("click", () => tl.progress(1));
  setTimeout(finishIntro, 4500); // failsafe
})();

/* ================= NAV / JUMPS ================= */
const totop = $(".totop"), pill = $(".pill"), rsvp = $("#rsvp");
let lastY = 0;
lenis.on("scroll", ({ scroll }) => {
  lastY = scroll;
  nav.classList.toggle("is-solid", scroll > 30);
  totop.classList.toggle("on", scroll > innerHeight * 0.9);
  const r = rsvp.getBoundingClientRect();
  pill.classList.toggle("on", scroll > innerHeight * 0.8 && !(r.top < innerHeight * 0.9 && r.bottom > 0) && !body.classList.contains("menu-open"));
  updateClock(scroll);
});
$$(".nav__links a").forEach((a) => {
  const s = $(a.getAttribute("href")); if (!s) return;
  ScrollTrigger.create({ trigger: s, start: "top 50%", end: "bottom 50%", onToggle: (st) => a.classList.toggle("is-on", st.isActive) });
});
const burger = $(".nav__burger"), menu = $("#menu");
function setMenu(open) {
  body.classList.toggle("menu-open", open);
  burger.setAttribute("aria-expanded", String(open)); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.setAttribute("aria-hidden", String(!open));
  if (open) { lenis.stop(); gsap.fromTo($$("#menu nav a"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.9, delay: 0.25 }); } else lenis.start();
  pill.classList.remove("on");
}
burger.addEventListener("click", () => setMenu(!body.classList.contains("menu-open")));

let jumping = false, pendingRefresh = false;
const docTop = (el) => { const a = el.parentElement && el.parentElement.classList.contains("pin-spacer") ? el.parentElement : el; return a.getBoundingClientRect().top + scrollY; };
const pinOf = (el) => ScrollTrigger.getAll().find((st) => st.pin && st.trigger === el);
function targetY(el) {
  if (el.id === "top") return 0;
  const pin = pinOf(el);
  const y = pin ? pin.start : docTop(el) - (el.hasAttribute("data-full") ? 0 : nav.offsetHeight);
  return Math.round(clamp(y, 0, document.documentElement.scrollHeight - innerHeight));
}
function jumpTo(el) {
  if (jumping) return; jumping = true;
  if (body.classList.contains("menu-open")) setMenu(false);
  veil.classList.add("on");
  setTimeout(() => {
    const y = targetY(el);
    let pre = Math.max(0, y - Math.min(160, innerHeight * 0.18));
    ScrollTrigger.getAll().forEach((st) => { if (st.pin && st.end > pre && st.start < y) pre = Math.min(y, Math.ceil(st.end) + 1); });
    lenis.scrollTo(pre, { immediate: true, force: true }); ScrollTrigger.update();
    let settled = false;
    const settle = () => { if (settled) return; settled = true; const y2 = targetY(el); if (Math.abs(lenis.scroll - y2) > 1.5) lenis.scrollTo(y2, { immediate: true, force: true }); jumping = false; if (pendingRefresh) softRefresh(); };
    setTimeout(() => {
      veil.classList.remove("on");
      if (pre === y) return settle();
      lenis.scrollTo(y, { duration: 0.95, force: true, easing: (t) => 1 - Math.pow(1 - t, 3), onComplete: () => setTimeout(settle, 30) });
      setTimeout(settle, 1300);
    }, 50);
  }, 320);
}
window.ecJumpTo = jumpTo; window.ecIsJumping = () => jumping;
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute("href"); if (id.length < 2) return;
  const el = $(id); if (!el) return;
  e.preventDefault(); jumpTo(el);
});
totop.addEventListener("click", () => jumpTo($("#top")));

/* ================= CLOCK + DAY/NIGHT ================= */
const clockEls = $$("[data-clock]");
let anchors = [];
const toMin = (s) => { const m = s.match(/(\d+):(\d+)\s*(AM|PM)/); let h = +m[1]; if (m[3] === "PM" && h !== 12) h += 12; return h * 60 + +m[2]; };
const fmt = (min) => { min = Math.round(min); let h = Math.floor(min / 60), m = min % 60; const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return `${h}:${String(m).padStart(2, "0")} ${ap}`; };
function buildAnchors() {
  anchors = [];
  $$("[data-time]").forEach((el) => {
    const pin = pinOf(el);
    if (el.id === "walk" && pin) { anchors.push({ y: pin.start, m: toMin("5:30 PM") }, { y: pin.end, m: toMin("8:00 PM") }); }
    else anchors.push({ y: el.id === "top" ? 0 : docTop(el) - innerHeight * 0.4, m: toMin(el.dataset.time) });
  });
  anchors.sort((a, b) => a.y - b.y);
}
let lastClock = "";
function updateClock(y) {
  if (!anchors.length) return;
  let m = anchors[0].m;
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i], b = anchors[i + 1];
    if (y >= a.y && y <= b.y) { m = a.m + (b.m - a.m) * ((y - a.y) / Math.max(1, b.y - a.y)); break; }
    if (y > b.y) m = b.m;
  }
  m = Math.round(m / 5) * 5;
  const s = fmt(m); if (s !== lastClock) { lastClock = s; clockEls.forEach((c) => (c.textContent = s)); }
}
function setTheme(t) { if (body.dataset.theme !== t) body.dataset.theme = t; }
ScrollTrigger.addEventListener("refresh", () => { buildAnchors(); updateClock(lenis.scroll); });

/* ================= REVEALS ================= */
$$(".split").forEach((el) => gsap.from($$(".wd > span", el), { yPercent: 115, duration: 1.25, stagger: 0.04, scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
ScrollTrigger.batch(".reveal", { start: "top 90%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08 }) });
$$(".chap__rule").forEach((r) => gsap.from(r, { scaleX: 0, duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: r, start: "top 92%", once: true } }));
function whenDecoded(img) {
  return new Promise((ok) => {
    if (!img) return ok(); let done = false; const fin = () => { if (!done) { done = true; ok(); } };
    setTimeout(fin, 1200); if (img.loading === "lazy") img.loading = "eager";
    const dec = () => (img.decode ? img.decode() : Promise.resolve()).then(fin, fin);
    if (img.complete && img.naturalWidth) dec(); else { img.addEventListener("load", dec, { once: true }); img.addEventListener("error", () => setTimeout(fin, 200), { once: true }); }
  });
}
const revIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { revIO.unobserve(e.target); whenDecoded($("img", e.target)).then(() => e.target.classList.add("is-in")); } }), { rootMargin: "0px 0px -10% 0px" });
$$(".reveal-img").forEach((f) => revIO.observe(f));
$$(".arch:not(.reveal-img)").forEach((f) => { const im = $("img", f); whenDecoded(im).then(() => gsap.to(im, { opacity: 1, scale: 1.02, rotate: 0, duration: 1.4 })); });
$$("[data-count]").forEach((el) => {
  const to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), o = { v: 0 };
  ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => gsap.to(o, { v: to, duration: 2.2, ease: "power3.out", onUpdate: () => (el.textContent = o.v.toFixed(dec)) }) });
});

/* ================= HERO ================= */
const heroKeys = ["kalyani", "courtyard", "stage", "amphi"];
const heroCaps = ["The Kalyani", "The Courtyard", "The Grand Stage", "The Amphitheatre"];
let heroGL = null, heroIdx = 0, heroTimer = 0;
const hero = $(".hero");
const heroImgs = $$(".hero__fallback img");
function heroIn() {
  gsap.timeline()
    .to(".hero__title .w", { y: 0, yPercent: 0, duration: 1.5, stagger: 0.12 }, 0)
    .to(".hero__kicker", { opacity: 1, duration: 1 }, 0.2)
    .fromTo(".hero__foot", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1 }, 0.5);
  startHero();
}
gsap.set(".hero__title .w", { yPercent: 105 });
async function startHero() {
  try {
    if (params.get("gl") === "0") throw new Error("gl off");
    heroGL = new PhotoGL($(".hero__gl"), { depth: mqPhone.matches ? 0.012 : 0.022, dark: 0.2 });
    await heroGL.first(window.ecPick(heroKeys[0]));
    hero.classList.add("has-gl");
  } catch (e) {
    heroGL && heroGL.dispose(); heroGL = null;
    heroImgs[0].classList.add("on");
  }
  heroTimer = setInterval(nextHero, 6500);
}
async function nextHero() {
  const n = (heroIdx + 1) % heroKeys.length;
  if (heroGL) { try { await heroGL.to(window.ecPick(heroKeys[n]), 1.8); } catch (e) { return; } }
  else { heroImgs[heroIdx].classList.remove("on"); heroImgs[n].loading = "eager"; heroImgs[n].classList.add("on"); }
  heroIdx = n;
  $("[data-hi]").textContent = String(n + 1).padStart(2, "0");
  const cap = $("[data-hcap]"); gsap.fromTo(cap, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.8 }); cap.textContent = heroCaps[n];
}
hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); heroGL && heroGL.setMouse((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
new IntersectionObserver((es) => heroGL && heroGL.setVisible(es[0].isIntersecting)).observe(hero);
window.addEventListener("deviceorientation", (e) => {
  if (e.gamma == null) return;
  const x = clamp(0.5 + e.gamma / 60, 0.1, 0.9), y = clamp(0.45 + (e.beta - 45) / 90, 0.1, 0.9);
  heroGL && heroGL.setMouse(x, y); spacesGL && spacesGL.setMouse(x, y);
}, { passive: true });
gsap.to(".hero__grid", { yPercent: -12, opacity: 0.25, ease: "none", scrollTrigger: { trigger: ".hero", start: "35% top", end: "bottom top", scrub: true } });

/* ================= SPACES: walk through doorways ================= */
const spacesSec = $("#spaces"), stage = $(".spaces__stage"), spaces = $$(".space", stage), hole = $(".spaces__door .hole");
const dotsBox = $(".spaces__dots");
let sIdx = 0, sBusy = false, spacesGL = null;
spaces.forEach((s, i) => { const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Space " + (i + 1)); b.addEventListener("click", () => goSpace(i)); dotsBox.appendChild(b); });
const sDots = $$("button", dotsBox);
function paintSpace(i) {
  spaces.forEach((s, k) => { s.classList.toggle("is-on", k === i); s.setAttribute("aria-hidden", String(k !== i)); });
  sDots.forEach((d, k) => d.classList.toggle("is-on", k === i));
}
paintSpace(0);
(async () => {
  try {
    if (params.get("gl") === "0") throw 0;
    spacesGL = new PhotoGL($(".spaces__gl"), { depth: 0.035, light: 0.55, dark: 0.08, warm: 0.6 });
    spacesGL.setVisible(false);
    await spacesGL.first(window.ecPick(spaces[0].dataset.img));
    spacesSec.classList.add("has-gl");
  } catch (e) { spacesGL && spacesGL.dispose(); spacesGL = null; }
})();
new IntersectionObserver((es) => spacesGL && spacesGL.setVisible(es[0].isIntersecting)).observe(spacesSec);
let sQueue = null;
function goSpace(i, dir) {
  if (sBusy) { sQueue = [i, dir]; return; }
  if (i === sIdx) return; sBusy = true;
  dir = dir || (i > sIdx ? 1 : -1);
  const cur = spaces[sIdx], nxt = spaces[i];
  const tl = gsap.timeline();
  tl.to(hole, { scale: dir > 0 ? 4.4 : 0.35, duration: 0.6, ease: "power2.in" }, 0)
    .to($(".space__text", cur), { opacity: 0, y: -16, duration: 0.35, ease: "power2.in" }, 0)
    .to($(".space__photo img", cur), { scale: 1.0, duration: 0.6, ease: "power2.in" }, 0)
    .add(() => {
      sIdx = i; paintSpace(i);
      gsap.set($(".space__photo img", nxt), { scale: 1.18 });
      if (spacesGL) spacesGL.to(window.ecPick(nxt.dataset.img), 1.1).catch(() => {});
      gsap.delayedCall(0.45, () => { sBusy = false; if (sQueue) { const q = sQueue; sQueue = null; const [qi, qd] = q.length ? q : [q]; if (qi !== sIdx) goSpace(qi, qd); } });
    })
    .fromTo(hole, { scale: dir > 0 ? 0.42 : 3.6 }, { scale: 1, duration: 1.1, ease: "expo.out" })
    .to($(".space__photo img", nxt), { scale: 1.12, duration: 1.4, ease: "expo.out" }, "<")
    .fromTo($(".space__text", nxt), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.9 }, "<0.15");
}
const stepSpace = (d) => { const base = sQueue ? sQueue[0] : sIdx; goSpace((base + d + spaces.length) % spaces.length, d); };
$(".spaces__ui .next").addEventListener("click", () => stepSpace(1));
$(".spaces__ui .prev").addEventListener("click", () => stepSpace(-1));
stage.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") goSpace((sIdx + 1) % spaces.length, 1); if (e.key === "ArrowLeft") goSpace((sIdx - 1 + spaces.length) % spaces.length, -1); });
(() => {
  let sx = 0, sy = 0, dx = 0, drag = false, lock = null;
  stage.addEventListener("pointerdown", (e) => { if (sBusy) return; drag = true; lock = null; sx = e.clientX; sy = e.clientY; dx = 0; });
  addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    spacesGL && spacesGL.setMouse((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    if (!drag) return;
    dx = e.clientX - sx;
    if (lock === null && (Math.abs(dx) > 8 || Math.abs(e.clientY - sy) > 8)) lock = Math.abs(dx) > Math.abs(e.clientY - sy) ? "x" : "y";
    if (lock === "x") gsap.set(hole, { scale: 1 + Math.min(1.4, Math.abs(dx) / 260) });
  }, { passive: true });
  const end = () => {
    if (!drag) return; drag = false;
    if (lock === "x" && Math.abs(dx) > 70) { dx < 0 ? goSpace((sIdx + 1) % spaces.length, 1) : goSpace((sIdx - 1 + spaces.length) % spaces.length, -1); }
    else gsap.to(hole, { scale: 1, duration: 0.6 });
  };
  addEventListener("pointerup", end); addEventListener("pointercancel", end);
})();

/* ================= PLANNER: occasions -> spaces ================= */
(() => {
  const root = $("#plan"); if (!root) return;
  const card = $(".plan__card", root);
  // which space suits which moment (from each space's description on devprayagblr.com)
  const FIT = {
    Haldi: ["Kalyani"], Mehendi: ["Courtyard", "Central Lawn"], Sangeet: ["Amphitheatre", "Central Lawn"],
    Wedding: ["Grand Stage", "Central Lawn"], Reception: ["Grand Stage", "Central Lawn"], Engagement: ["Courtyard", "Grand Stage"],
    "Lawn party": ["Central Lawn"], Birthday: ["Central Lawn", "Courtyard"], Conference: ["Amphitheatre"],
  };
  const S = { occ: ["Haldi", "Wedding"], guests: 150, slot: "day", days: 1 };
  const range = $("[data-guests]", root);
  const listJoin = (a) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
  const article = (w) => (/^[aeiou]/i.test(w) ? "an " : "a ");
  function render() {
    $("[data-guests-out]", root).textContent = S.guests >= 400 ? "400+" : S.guests;
    range.style.setProperty("--pct", ((S.guests - 20) / 380) * 100 + "%");
    $("[data-extra]", root).textContent = S.days; $("[data-extra-out]", root).textContent = S.days;
    const occ = S.occ.length ? S.occ : ["Celebration"];
    const t = listJoin(occ.map((o) => o.toLowerCase()));
    $("[data-sum-title]", root).textContent = (article(t).charAt(0).toUpperCase() + article(t).slice(1)) + t + " for " + (S.guests >= 400 ? "400+" : S.guests);
    const spaces = new Set(["Courtyard"]); occ.forEach((o) => (FIT[o] || []).forEach((x) => spaces.add(x)));
    if (S.guests > 200 && spaces.has("Amphitheatre") && !spaces.has("Central Lawn")) spaces.add("Central Lawn");
    spaces.add("Dining");
    const key = new Set(occ.flatMap((o) => FIT[o] || []));
    const ul = $("[data-sum-fit]", root); ul.innerHTML = "";
    ["Courtyard", "Grand Stage", "Central Lawn", "Amphitheatre", "Dining", "Kalyani"].filter((x) => spaces.has(x)).forEach((x) => { const li = document.createElement("li"); li.textContent = x; if (key.has(x)) li.className = "is-key"; ul.appendChild(li); });
    $("[data-sum-when]", root).textContent = (S.days === 1 ? "One day" : S.days + " days") + (S.slot === "day" ? ", by daylight" : ", into the evening");
    const seat = Math.ceil(S.guests / 90);
    $("[data-sum-setting]", root).textContent = seat <= 1 ? "One seating of up to 90" : seat + " seatings of up to 90" + (S.guests >= 400 ? ", or a layout across spaces" : "");
    $("[data-stamp]", root).textContent = S.slot === "day" ? "By daylight" : "Under the lights";
    card.classList.toggle("is-evening", S.slot === "evening");
    return [...spaces];
  }
  $$('[data-name="occasion"] .chip', root).forEach((c) => c.addEventListener("click", () => { c.classList.toggle("is-on"); S.occ = $$('[data-name="occasion"] .chip.is-on', root).map((x) => x.dataset.v); render(); }));
  $$('[data-name="slot"] button', root).forEach((b) => b.addEventListener("click", () => { S.slot = b.dataset.v; $$('[data-name="slot"] button', root).forEach((x) => x.classList.toggle("is-on", x === b)); render(); }));
  range.addEventListener("input", () => { S.guests = +range.value; render(); });
  $$("[data-step]", root).forEach((b) => b.addEventListener("click", () => { S.days = clamp(S.days + +b.dataset.step, 1, 5); render(); }));
  $("[data-plan-send]", root).addEventListener("click", (e) => {
    e.preventDefault();
    const sp = render();
    const msg = `Hello Devprayag,\n\nI'm planning ${listJoin(S.occ.map((o) => o.toLowerCase())) || "a celebration"} for about ${S.guests >= 400 ? "400+" : S.guests} guests, ${S.days === 1 ? "over one day" : "over " + S.days + " days"}, ${S.slot === "day" ? "during the day" : "into the evening"}.\nSpaces I'm thinking of: ${sp.join(", ")}.\n\nWhich dates are open, and what would this cost?`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
  render();
})();

/* ================= THE WALK (3D) ================= */
const walk = $("#walk");
const walkUI = {
  clock: $("[data-walk-clock]"), ampm: $("[data-walk-ampm]"), stop: $("[data-walk-stop]"), bar: $(".walk__track i"),
  hs: $(".walk__hotspots"), card: $(".walk__card"), loader: $(".walk__loader"),
};
const WALK_STOPS = [
  { at: 0.0, key: "courtyard", label: "The Courtyard", photo: "courtyard" },
  { at: 0.24, key: "lawn", label: "The Central Lawn", photo: "lawn" },
  { at: 0.37, key: "stage", label: "The Grand Stage", photo: "stage" },
  { at: 0.5, key: "kalyani", label: "The Kalyani", photo: "kalyani" },
  { at: 0.64, key: "dining", label: "Dining", photo: "dining" },
  { at: 0.78, key: "amphi", label: "The Amphitheatre", photo: "amphi" },
];
let walkApi = null, walkMode = null, walkMounting = false, walkProgress = 0, walkStops = null;
function webglOK() { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } }
async function pickTier() {
  const forced = params.get("gpu"); if (forced) return forced;
  if (!webglOK()) return "photo";
  try {
    const { getGPUTier } = await import("../vendor/detect-gpu.js");
    const r = await getGPUTier({ benchmarksURL: "vendor/gpu-benchmarks" });
    window.__gpu = r;
    if (!r || r.tier === 0) return "photo";
    if (r.isMobile) return r.tier >= 3 ? "medium" : "low";
    return r.tier >= 3 ? "high" : r.tier === 2 ? "medium" : "low";
  } catch (e) { return mqPhone.matches ? "low" : "medium"; }
}
function setWalkCard(i) {
  const s = walkStops[i]; if (!s) return;
  $("[data-card-k]").textContent = String(i + 1).padStart(2, "0") + " · Walk the venue";
  $("[data-card-t]").textContent = s.label; $("[data-card-p]").textContent = s.text;
  walkUI.card.classList.add("is-open"); walkUI.card.setAttribute("aria-hidden", "false"); walkUI.card.dataset.i = i;
}
$(".glass__x").addEventListener("click", () => { walkUI.card.classList.remove("is-open"); walkUI.card.setAttribute("aria-hidden", "true"); delete walkUI.card.dataset.i; });
function buildHotspots(stops) {
  walkStops = stops; walkUI.hs.innerHTML = "";
  stops.forEach((s, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "hs off"; b.setAttribute("aria-label", s.label); b.innerHTML = `<span>${i + 1}</span>`; b.addEventListener("click", () => setWalkCard(i)); walkUI.hs.appendChild(b); });
}
function walkHUD(p) {
  walkUI.bar.style.transform = `scaleX(${p})`;
  let k = 0; WALK_STOPS.forEach((s, i) => { if (p >= s.at - 0.001) k = i; });
  if (walkUI.stop.dataset.k !== String(k)) {
    walkUI.stop.dataset.k = k; walkUI.stop.textContent = WALK_STOPS[k].label; walkUI.clock.textContent = String(k + 1).padStart(2, "0");
    gsap.fromTo(walkUI.stop, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6 });
    if (walkUI.card.dataset.i && Math.abs(+walkUI.card.dataset.i - k) > 1) $(".glass__x").click();
    if (walkMode === "photo") { showWalkPhoto(k); walkStops && setWalkCard(k); }
  }
}
let walkPhotos = null;
function showWalkPhoto(k) {
  if (!walkPhotos) {
    const box = $(".walk__photo"); box.innerHTML = "";
    walkPhotos = WALK_STOPS.map((s) => { const im = document.createElement("img"); im.alt = ""; im.style.opacity = 0; im.style.transition = "opacity 1s"; box.appendChild(im); window.ecSetImage(im, s.photo, { px: innerWidth }); return im; });
  }
  walkPhotos.forEach((im, i) => (im.style.opacity = i === k ? 1 : 0));
}
async function mountWalk() {
  if (walkApi || walkMounting) return; walkMounting = true;
  walkUI.loader.classList.remove("is-done");
  walkMode = walkMode || (await pickTier());
  window.__walkMode = walkMode;
  if (walkMode === "photo") {
    walk.classList.add("is-photo"); walkUI.loader.classList.add("is-done");
    const m = await import("./walk3d-stops.js"); walkStops = m.STOPS;
    showWalkPhoto(0); setWalkCard(0); walkMounting = false; return;
  }
  try {
    const m = await import("./walk3d.js");
    buildHotspots(m.STOPS);
    const hsEls = () => $$(".hs", walkUI.hs);
    walkApi = await m.mount(walk, {
      tier: walkMode,
      onHotspots: (list) => list.forEach((h) => { const el = hsEls()[h.i]; if (!el) return; el.classList.toggle("off", !h.vis); if (h.vis) el.style.transform = `translate(${h.x}px, ${h.y}px)`; }),
    });
    walkApi.setProgress(walkProgress);
    window.__walkApi = walkApi;
    if (!walkNear) { walkMounting = false; unmountWalk(); return; }
    setTimeout(() => walkUI.loader.classList.add("is-done"), 250);
  } catch (e) {
    console.warn("walk 3D failed, using photo walk", e);
    walkMode = "photo"; walkMounting = false; return mountWalk();
  }
  walkMounting = false;
}
let walkNear = false;
function unmountWalk() {
  if (!walkApi) return;
  walkApi.dispose(); walkApi = null; window.__walkApi = null;
  // a force-lost context cannot be revived: give the next mount a fresh canvas
  const old = $(".walk__canvas", walk), fresh = old.cloneNode(false); old.replaceWith(fresh);
}
new IntersectionObserver((es) => es.forEach((e) => { walkNear = e.isIntersecting; e.isIntersecting ? mountWalk() : unmountWalk(); }), { rootMargin: "100% 0px 100% 0px" }).observe(walk);
new IntersectionObserver((es) => walkApi && walkApi.setVisible(es[0].isIntersecting), { rootMargin: "0px" }).observe($(".walk__stage"));
ScrollTrigger.create({
  trigger: walk, start: "top top", end: () => "+=" + Math.round(innerHeight * (mqPhone.matches ? 3.2 : 4)),
  pin: true, anticipatePin: 1, invalidateOnRefresh: true,
  onUpdate: (st) => {
    walkProgress = st.progress; walkApi && walkApi.setProgress(st.progress); walkHUD(st.progress);
    setTheme(st.progress > 0.42 ? "night" : "day");
  },
  onLeave: () => setTheme("night"), onLeaveBack: () => setTheme("day"),
  onRefresh: (st) => setTheme(lenis.scroll > st.start + (st.end - st.start) * 0.42 ? "night" : "day"),
});
walkHUD(0);

/* ================= THE KALYANI: the frame steps open, petals drift ================= */
(() => {
  const sec = $("#kalyani"), frame = $(".film__frame", sec), steps = $(".film__steps", sec);
  // stepped polygon: n steps per corner, inset (0..0.5) of the frame
  const poly = (ix, iy, n = 4, st = 1.6) => {
    const P = []; const L = ix * 100, R = 100 - ix * 100, T = iy * 100, B = 100 - iy * 100;
    const s = st * (1 - Math.min(1, ix * 0 + 0)); // step size in %
    for (let k = 0; k <= n; k++) P.push([L + k * s * (k % 2 ? 1 : 1), T + (n - k) * s]);
    const pts = [];
    for (let k = 0; k < n; k++) { pts.push([L + k * s, T + (n - k) * s], [L + k * s, T + (n - k - 1) * s]); }
    pts.push([L + n * s, T]); pts.push([R - n * s, T]);
    for (let k = n - 1; k >= 0; k--) { pts.push([R - k * s - s, T + (n - k - 1) * s], [R - k * s, T + (n - k - 1) * s]); }
    pts.push([R, T + n * s], [R, B], [L, B], [L, T + n * s]);
    return "polygon(" + pts.map(([x, y]) => x.toFixed(2) + "% " + y.toFixed(2) + "%").join(", ") + ")";
  };
  const st = { p: 0 };
  const apply = () => { const e = 1 - Math.pow(1 - st.p, 2); const ix = (mqPhone.matches ? 0.18 : 0.3) * (1 - e), iy = (mqPhone.matches ? 0.3 : 0.28) * (1 - e); frame.style.clipPath = poly(ix, iy, 4, 1.8 * (1 - e)); };
  apply();
  for (let k = 0; k < 4; k++) { const i = document.createElement("i"); steps.appendChild(i); }
  const sizeSteps = (p) => $$("i", steps).forEach((el, k) => { const w = (40 + k * 8) * (1 - p) + (100 + k * 4) * p, h = (40 + k * 8) * (1 - p) + (100 + k * 4) * p; el.style.width = w + "%"; el.style.height = h + "%"; el.style.opacity = String(0.6 * (1 - p)); });
  sizeSteps(0);
  const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + Math.round(innerHeight * 1.2), pin: true, scrub: 0.6, invalidateOnRefresh: true,
    onUpdate: (s) => { st.p = clamp(s.progress / 0.8); apply(); sizeSteps(st.p); } } });
  tl.to(".film__img", { scale: 1, ease: "none" }, 0)
    .from(".film__type > *", { yPercent: 40, opacity: 0, stagger: 0.08, ease: "power2.out", duration: 0.3 }, 0.08);
  // drifting petals
  const c = $(".film__petals", sec), g = c.getContext("2d"); let W = 0, H = 0, on = false, raf = 0;
  const N = mqPhone.matches ? 26 : 54;
  const P = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), r: 5 + Math.random() * 7, v: 0.02 + Math.random() * 0.05, a: Math.random() * 6.28, s: (Math.random() - 0.5) * 2, h: Math.random() < 0.8 ? 340 + Math.random() * 12 : 32 }));
  const size = () => { const dpr = Math.min(2, devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener("resize", size);
  let last = performance.now();
  const draw = (t) => {
    raf = requestAnimationFrame(draw); const dt = Math.min(0.05, (t - last) / 1000); last = t;
    if (!on || document.hidden) return;
    g.clearRect(0, 0, W, H);
    for (const p of P) {
      p.y += p.v * dt; p.a += p.s * dt; p.x += Math.sin(t / 1600 + p.r) * 0.0004;
      if (p.y > 1.05) { p.y = -0.05; p.x = Math.random(); }
      const x = p.x * W, y = p.y * H;
      g.save(); g.translate(x, y); g.rotate(p.a); g.scale(1, 0.55 + 0.35 * Math.sin(t / 500 + p.r));
      g.fillStyle = `hsla(${p.h}, 80%, ${p.h > 300 ? 72 : 58}%, .85)`; g.beginPath(); g.ellipse(0, 0, p.r, p.r * 0.62, 0, 0, 6.283); g.fill(); g.restore();
    }
  };
  new IntersectionObserver((es) => { on = es[0].isIntersecting && !reduce; if (on && !raf) raf = requestAnimationFrame(draw); }).observe(sec);
})();

/* ================= GALLERY + LIGHTBOX ================= */
(() => {
  const lb = $(".lightbox"), img = $("img", lb), cap = $("figcaption", lb), items = $$(".g"); let i = 0;
  const show = (k) => { i = (k + items.length) % items.length; const key = items[i].dataset.key, d = window.EC_PHOTOS[key]; img.alt = d ? d.alt : ""; window.ecSetImage(img, key, { eager: true, px: 1600 }); cap.textContent = `${$("span", items[i]).textContent} · ${i + 1} / ${items.length}`; gsap.fromTo(img, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.6 }); };
  const open = (k) => { show(k); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); lenis.stop(); $(".lightbox__x").focus({ preventScroll: true }); };
  const close = () => { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); lenis.start(); };
  items.forEach((it, k) => it.addEventListener("click", () => open(k)));
  $(".lightbox__x").addEventListener("click", close);
  $(".lightbox__next").addEventListener("click", () => show(i + 1)); $(".lightbox__prev").addEventListener("click", () => show(i - 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  addEventListener("keydown", (e) => { if (!lb.classList.contains("is-open")) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(i + 1); if (e.key === "ArrowLeft") show(i - 1); });
  let tx = 0; lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
  items.forEach((it) => gsap.from(it, { y: 60, opacity: 0, duration: 1.2, scrollTrigger: { trigger: it, start: "top 92%", once: true } }));
})();

/* ================= FAQ ================= */
$$(".faq__list details").forEach((d) => {
  const sum = $("summary", d), box = $("div", d);
  sum.addEventListener("click", (e) => {
    e.preventDefault();
    if (d.open) gsap.to(box, { height: 0, duration: 0.45, ease: "power3.inOut", onComplete: () => { d.open = false; box.style.height = ""; softRefresh(); } });
    else { $$(".faq__list details[open]").forEach((o) => { const b = $("div", o); gsap.to(b, { height: 0, duration: 0.4, ease: "power3.inOut", onComplete: () => { o.open = false; b.style.height = ""; } }); });
      d.open = true; gsap.fromTo(box, { height: 0 }, { height: "auto", duration: 0.55, ease: "power3.out", onComplete: softRefresh }); }
  });
});

/* ================= RSVP ================= */
(() => {
  const f = $("#invite"), err = $(".invite__err", f);
  const t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset()); f.elements.date.min = t.toISOString().slice(0, 10);
  const bad = (el, on) => el.closest(".blank").classList.toggle("bad", on);
  f.addEventListener("input", (e) => { if (e.target.closest(".blank")) bad(e.target, false); err.textContent = ""; });
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const E = f.elements, miss = [];
    const name = E.name.value.trim(), occ = E.occasion.value, date = E.date.value, g = parseInt(E.guests.value, 10), ph = E.phone.value.replace(/\D/g, "");
    bad(E.name, !name); if (!name) miss.push("your name");
    bad(E.occasion, !occ); if (!occ) miss.push("the occasion");
    bad(E.date, !date); if (!date) miss.push("a date");
    bad(E.guests, !g); if (!g) miss.push("guests");
    bad(E.phone, ph.length < 10); if (ph.length < 10) miss.push("a phone number");
    if (miss.length) { err.textContent = "Please add " + miss.join(", ") + "."; return; }
    const nice = new Date(date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    const msg = `Hello Devprayag,\n\nI am ${name}, planning ${occ} on ${nice} for about ${g} guests.\nYou can reach me on ${E.phone.value.trim()}.\n\nIs this date available?`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
})();

/* ================= NIGHT BOKEH (fairy lights behind content) ================= */
(() => {
  const c = $(".bokeh"), ctx = c.getContext("2d"); let W = 0, H = 0, raf = 0, last = 0;
  const N = mqPhone.matches ? 16 : 34;
  const dots = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), r: 2 + Math.random() * 9, s: 0.2 + Math.random() * 0.8, p: Math.random() * 6.28 }));
  const size = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
  size(); addEventListener("resize", size);
  function draw(t) {
    raf = requestAnimationFrame(draw);
    if (body.dataset.theme !== "night" || document.hidden || t - last < 40) return; last = t;
    ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter";
    const sy = lastY * 0.04;
    for (const d of dots) {
      const x = d.x * W + Math.sin(t / 3000 + d.p) * 12, y = ((d.y * H - sy * d.s) % H + H) % H, a = 0.05 + 0.06 * (0.5 + 0.5 * Math.sin(t / 900 + d.p));
      const g = ctx.createRadialGradient(x, y, 0, x, y, d.r * 3); g.addColorStop(0, `rgba(255,210,130,${a * 2})`); g.addColorStop(1, "rgba(255,190,90,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, d.r * 3, 0, 6.283); ctx.fill();
    }
  }
  if (!reduce) raf = requestAnimationFrame(draw);
})();

/* ================= AMBIENT SOUND (synthesised, off by default) ================= */
(() => {
  const btn = $(".nav__sound"); let ac = null, master = null, on = false;
  function build() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
    // breeze: filtered brown noise with a slow swell
    const len = ac.sampleRate * 4, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); let l = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; l = (l + 0.02 * w) / 1.02; d[i] = l * 3.5; }
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520;
    const bg = ac.createGain(); bg.gain.value = 0.35;
    const lfo = ac.createOscillator(); lfo.frequency.value = 0.07; const lg = ac.createGain(); lg.gain.value = 0.15; lfo.connect(lg).connect(bg.gain); lfo.start();
    src.connect(lp).connect(bg).connect(master); src.start();
    // crickets: chirping tones, gated in pulses
    [4480, 4730].forEach((f, k) => {
      const o = ac.createOscillator(); o.type = "sine"; o.frequency.value = f;
      const gate = ac.createGain(); gate.gain.value = 0;
      const am = ac.createOscillator(); am.frequency.value = 32 + k * 5; const amg = ac.createGain(); amg.gain.value = 0.5;
      am.connect(amg).connect(gate.gain); am.start();
      const cg = ac.createGain(); cg.gain.value = 0;
      o.connect(gate).connect(cg).connect(master); o.start();
      const pulse = () => { if (!ac) return; const t = ac.currentTime; const night = body.dataset.theme === "night" ? 1 : 0.35;
        cg.gain.setValueAtTime(0, t); cg.gain.linearRampToValueAtTime(0.018 * night, t + 0.02); cg.gain.setValueAtTime(0.018 * night, t + 0.28); cg.gain.linearRampToValueAtTime(0, t + 0.32);
        setTimeout(pulse, 700 + Math.random() * 900 + k * 120); };
      setTimeout(pulse, 300 + k * 450);
    });
  }
  btn.addEventListener("click", () => {
    if (!ac) build();
    on = !on; ac.resume();
    master.gain.cancelScheduledValues(ac.currentTime); master.gain.linearRampToValueAtTime(on ? 0.6 : 0, ac.currentTime + 0.8);
    btn.setAttribute("aria-pressed", String(on)); btn.setAttribute("aria-label", on ? "Turn evening sound off" : "Turn evening sound on");
  });
})();

/* ================= CURSOR + MAGNETIC ================= */
if (mqFine.matches && !reduce) {
  const cur = $(".cursor"); const qx = gsap.quickTo(cur, "x", { duration: 0.3, ease: "power3" }), qy = gsap.quickTo(cur, "y", { duration: 0.3, ease: "power3" });
  addEventListener("pointermove", (e) => { qx(e.clientX); qy(e.clientY); }, { passive: true });
  document.addEventListener("pointerover", (e) => cur.classList.toggle("is-hot", !!(e.target.closest && e.target.closest("a, button, summary, input, select, .spaces__stage"))));
  $$(".magnetic").forEach((b) => { const bx = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3" }), by = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3" });
    b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); bx((e.clientX - r.left - r.width / 2) * 0.25); by((e.clientY - r.top - r.height / 2) * 0.3); });
    b.addEventListener("pointerleave", () => { bx(0); by(0); }); });
}

/* ================= misc + refresh ================= */
$$("[data-year]").forEach((y) => (y.textContent = new Date().getFullYear()));
gsap.from(".foot-end__word", { yPercent: 30, opacity: 0, duration: 1.4, scrollTrigger: { trigger: ".foot-end", start: "top 85%", once: true } });
let rT = 0;
function softRefresh() {
  clearTimeout(rT);
  rT = setTimeout(() => { if (jumping || lenis.isScrolling) { pendingRefresh = true; rT = setTimeout(softRefresh, 400); return; } pendingRefresh = false; ScrollTrigger.refresh(); }, 250);
}
window.ecSoftRefresh = softRefresh;
addEventListener("load", softRefresh);
document.fonts && document.fonts.ready.then(softRefresh);
ScrollTrigger.sort();
buildAnchors();
