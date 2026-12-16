/* 3D Studio: live configurator */
import { Kitchen, SHUTTERS, TOPS, HANDLES, LAYOUTS, swatch } from "./kitchen3d.js";
import { OrbitControls } from "three/addons/OrbitControls.js";
const release = window.RA && window.RA.hold ? window.RA.hold() : () => {};

const $ = (s) => document.querySelector(s);
const q = new URLSearchParams(location.search);
const pick = (obj, v, d) => (v && obj[v] ? v : d);
const cfg = {
  layout: pick(LAYOUTS, q.get("layout"), "island"),
  shutter: pick(SHUTTERS, q.get("shutter"), "sheesham"),
  top: pick(TOPS, q.get("top"), "nero"),
  handle: pick(HANDLES, q.get("handle"), "brass"),
  mood: q.get("mood") === "day" ? "day" : "evening",
};
const canvas = $("#studioCanvas"), studio = $("#studio");
let dirty = 240; const poke = (n = 90) => (dirty = Math.max(dirty, n));
let k;
try { k = new Kitchen(canvas, { cfg, fov: 36, ceiling: false }); }
catch (e) { release(); $("#studioLoading").textContent = "Your browser could not start 3D. Try Chrome or Safari."; throw e; }

k.setTheme((window.RA && RA.theme && RA.theme()) || "ivory");
addEventListener("ra:theme", (e) => { k.setTheme(e.detail); poke(30); });
const cam = k.camera;
const home = { p: [4.9, 2.7, 8.4], t: [0, 1.0, 1.4] };
cam.position.set(...home.p);
const ctl = new OrbitControls(cam, canvas);
ctl.target.set(...home.t); ctl.enableDamping = true; ctl.dampingFactor = 0.06; ctl.enablePan = false;
ctl.minDistance = 2.6; ctl.maxDistance = 12; ctl.minPolarAngle = 0.55; ctl.maxPolarAngle = 1.48;
ctl.minAzimuthAngle = -1.15; ctl.maxAzimuthAngle = 1.15; ctl.rotateSpeed = 0.7; ctl.zoomSpeed = 0.8;
ctl.update();

/* options */
const sw = {};
const dataURL = (kind, id) => (sw[kind + id] ||= swatch(kind, id).toDataURL("image/jpeg", 0.8));
function group(id, obj, kind) {
  const el = $("#o-" + id);
  el.innerHTML = Object.entries(obj).map(([key, o]) =>
    kind ? `<button class="sw" data-k="${id}" data-v="${key}" title="${o.name}, ${o.kind}" aria-label="${o.name}, ${o.kind}" style="background-image:url(${dataURL(kind, key)})"></button>`
         : `<button class="pillopt" data-k="${id}" data-v="${key}">${o.name}</button>`).join("");
}
group("layout", LAYOUTS); group("shutter", SHUTTERS, "shutter"); group("top", TOPS, "top"); group("handle", HANDLES);

function sync() {
  document.querySelectorAll("[data-k]").forEach((b) => b.classList.toggle("is-on", cfg[b.dataset.k] === b.dataset.v));
  document.querySelectorAll("[data-mood]").forEach((b) => b.classList.toggle("is-on", cfg.mood === b.dataset.mood));
  $("#v-layout").textContent = LAYOUTS[cfg.layout].name;
  $("#v-shutter").textContent = SHUTTERS[cfg.shutter].name;
  $("#v-top").textContent = TOPS[cfg.top].name;
  $("#v-handle").textContent = HANDLES[cfg.handle].name;
  const s = SHUTTERS[cfg.shutter], t = TOPS[cfg.top], h = HANDLES[cfg.handle];
  $("#sumLine").textContent = `${LAYOUTS[cfg.layout].name} · ${s.name} · ${t.name}`;
  const nm = LAYOUTS[cfg.layout].name, ln = /^[LU] /.test(nm) ? nm : nm.toLowerCase();
  $("#sumText").innerHTML = `${/^(island|L shape)/.test(ln) ? "An" : "A"} ${ln} kitchen in <em>${s.name}</em> ${s.kind.toLowerCase()}, ${t.name} counters and ${h.name.toLowerCase()} handles.`;
  const msg = `Hello Rasoi Atelier, I designed this kitchen in your 3D Studio.\nLayout: ${LAYOUTS[cfg.layout].name}\nShutter: ${s.name} (${s.kind})\nCounter: ${t.name} (${t.kind})\nHandle: ${h.name}\nLink: ${location.origin + location.pathname}?${new URLSearchParams(cfg)}\nPlease ask a designer to call me.`;
  $("#sendBtn").href = "https://wa.me/919000000000?text=" + encodeURIComponent(msg);
  history.replaceState(null, "", "?" + new URLSearchParams(cfg));
  studio.classList.toggle("is-night", cfg.mood === "evening");
}
let opened = 0, openT = 0;
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-k]");
  if (b) {
    cfg[b.dataset.k] = b.dataset.v;
    k.set(b.dataset.k, b.dataset.v);
    if (b.dataset.k === "layout" || b.dataset.k === "shutter" || b.dataset.k === "handle") { k.assemble(1); k.open(opened); }
    // a little settle so a change feels physical
    if (b.dataset.k !== "top") gsap.fromTo(k.group.position, { y: 0.04 }, { y: 0, duration: 0.6, ease: "power3.out" });
    sync();
  }
  const m = e.target.closest("[data-mood]");
  if (m) { cfg.mood = m.dataset.mood; k.setMood(cfg.mood); sync(); }
});
$("#openBtn").addEventListener("click", (e) => {
  openT = opened > 0.5 ? 0 : 1;
  e.currentTarget.textContent = openT ? "Close the doors" : "Open the doors";
  gsap.to({ v: opened }, { v: openT, duration: 1.4, ease: "power3.inOut", onUpdate() { opened = this.targets()[0].v; k.open(opened); } });
});
$("#resetBtn").addEventListener("click", () => {
  gsap.to(cam.position, { x: home.p[0], y: home.p[1], z: home.p[2], duration: 1.2, ease: "power3.inOut" });
  gsap.to(ctl.target, { x: home.t[0], y: home.t[1], z: home.t[2], duration: 1.2, ease: "power3.inOut" });
});
sync();

/* phones: one step at a time, with a clear next button */
if (matchMedia("(max-width: 860px)").matches) {
  const panel = $(".studio__panel"), opts = [...panel.querySelectorAll(".opt")], names = ["Layout", "Shutter", "Counter", "Handle", "Send"];
  studio.classList.add("has-steps");
  const bar = document.createElement("div"); bar.className = "ssteps";
  bar.innerHTML = names.map((n, i) => `<button type="button" data-step="${i}"><b>${i + 1}</b>${n}</button>`).join("");
  panel.prepend(bar);
  const nx = document.createElement("div"); nx.className = "snext";
  nx.innerHTML = `<button type="button" class="back">Back</button><button type="button" class="go"></button>`; panel.append(nx);
  let st = 0;
  const go = (i) => {
    st = Math.max(0, Math.min(4, i));
    opts.forEach((o, n) => o.classList.toggle("is-on", n === st)); studio.classList.toggle("is-review", st === 4);
    [...bar.children].forEach((b, n) => { b.classList.toggle("is-on", n === st); b.classList.toggle("is-done", n < st); });
    bar.scrollTo({ left: bar.children[st].offsetLeft - 40, behavior: "smooth" });
    nx.querySelector(".back").style.visibility = st ? "visible" : "hidden";
    nx.querySelector(".go").textContent = st < 3 ? `Next: ${names[st + 1]} →` : st === 3 ? "Review my kitchen →" : "Start again";
  };
  bar.addEventListener("click", (e) => { const b = e.target.closest("[data-step]"); if (b) go(+b.dataset.step); });
  nx.addEventListener("click", (e) => { if (e.target.closest(".back")) go(st - 1); else if (e.target.closest(".go")) go(st < 4 ? st + 1 : 0); });
  go(0);
}

/* first reveal: the kitchen drops in */
k.assemble(0);
const a = { v: 0 };
requestAnimationFrame(() => {
  $("#studioLoading").style.opacity = 0;
  setTimeout(() => $("#studioLoading").remove(), 900);
  gsap.to(a, { v: 1, duration: 2.4, ease: "power2.out", delay: 0.3, onUpdate: () => k.assemble(a.v) });
});
// draw only when something changes: the camera moves, a part animates or an option is picked
document.addEventListener("click", () => poke()); ctl.addEventListener("start", () => poke(30));
k.renderer.shadowMap.autoUpdate = false;
k.renderer.shadowMap.needsUpdate = true; k.render(); release();
(function loop() {
  requestAnimationFrame(loop); if (window.RA && RA.leaving) return;
  const moved = ctl.update();
  if (dirty > 0) { k.renderer.shadowMap.needsUpdate = true; dirty--; k.render(); } else if (moved) k.render();
})();
