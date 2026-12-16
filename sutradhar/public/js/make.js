/* Build your own: wood, seat, take it apart, see its sizes */
import { Chair, stage, WOODS, SEATS, swatchURL, THREE } from "./chair3d.js";
import { OrbitControls } from "three/addons/OrbitControls.js";
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const ST = window.ST || {};
const release = ST.hold ? ST.hold() : () => {};
const q = new URLSearchParams(location.search);
const cfg = { wood: WOODS[q.get("wood")] ? q.get("wood") : "teak", seat: SEATS[q.get("seat")] ? q.get("seat") : "linen" };
const canvas = $("#mkGL");
let S;
try { S = stage(canvas, { fov: 30 }); } catch (e) { $("#mkLoading").textContent = "3D could not start in this browser. Try Chrome or Safari."; release(); throw e; }
const chair = new Chair(cfg); S.scene.add(chair.group);
const small = matchMedia("(max-width: 860px)").matches;
const home = small ? [1.9, 1.25, 2.5] : [1.6, 1.0, 2.0];
S.cam.position.set(...home);
const ctl = new OrbitControls(S.cam, canvas);
ctl.target.set(0, 0.38, 0); ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 1.1; ctl.maxDistance = 4; ctl.minPolarAngle = 0.3; ctl.maxPolarAngle = 1.5; ctl.update();

/* options */
$("#oWood").innerHTML = Object.entries(WOODS).map(([k, w]) => `<button class="sw" data-k="wood" data-v="${k}" aria-label="${w.name}" title="${w.name}" style="background-image:url(${swatchURL("wood", k)})"></button>`).join("");
$("#oSeat").innerHTML = Object.entries(SEATS).map(([k, s]) => `<button class="sw" data-k="seat" data-v="${k}" aria-label="${s.name}" title="${s.name}" style="background-image:url(${swatchURL("seat", k)})"></button>`).join("");
function sync() {
  $$("[data-k]").forEach((b) => b.classList.toggle("is-on", cfg[b.dataset.k] === b.dataset.v));
  const w = WOODS[cfg.wood].name, s = SEATS[cfg.seat].name;
  $("#vWood").textContent = w; $("#vSeat").textContent = s; $("#mkLine").textContent = `${w} · ${s}`;
  $("#mkSum").textContent = `An Aaram lounge chair in ${w.toLowerCase()} with a ${s.toLowerCase()} seat.`;
  $("#mkQuote").href = `visit.html?piece=aaram&wood=${cfg.wood}&seat=${cfg.seat}#quote`;
  $("#mkWa").href = "https://wa.me/919000000000?text=" + encodeURIComponent(`Hello Sutradhar, I built this chair on your site.\nAaram lounge chair\nWood: ${w}\nSeat: ${s}\nPlease send me a quote.`);
  history.replaceState(null, "", `?wood=${cfg.wood}&seat=${cfg.seat}`);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-k]"); if (!b) return;
  cfg[b.dataset.k] = b.dataset.v;
  if (b.dataset.k === "wood") chair.setWood(b.dataset.v); else chair.setSeat(b.dataset.v);
  gsap.fromTo(chair.group.position, { y: 0.03 }, { y: 0, duration: 0.6, ease: "bounce.out" });
  sync();
});
sync();

/* take it apart */
const ex = { t: 0 };
$("#tApart").addEventListener("click", (e) => {
  const on = ex.t < 0.5; e.currentTarget.classList.toggle("is-on", on); e.currentTarget.textContent = on ? "Put it together" : "Take it apart";
  gsap.to(ex, { t: on ? 1 : 0, duration: 1.4, ease: "power3.inOut", onUpdate: () => chair.explode(ex.t) });
});
$("#tReset").addEventListener("click", () => { gsap.to(S.cam.position, { x: home[0], y: home[1], z: home[2], duration: 1.1, ease: "power3.inOut" }); gsap.to(ctl.target, { x: 0, y: 0.38, z: 0, duration: 1.1 }); });

/* labels: joint names when apart, sizes when asked */
const box = $("#mkLabels"), v = new THREE.Vector3();
const joints = chair.labels.map((l) => { const d = document.createElement("div"); d.className = "lbl"; d.innerHTML = `<i></i><span>${l.text}</span>`; box.appendChild(d); return { el: d, l }; });
const sizes = [["72 cm wide", [0, 0.02, 0.42]], ["78 cm deep", [0.42, 0.02, 0]], ["74 cm high", [-0.42, 0.74, -0.1]], ["38 cm seat", [0.42, 0.38, 0.32]]].map(([t, p]) => { const d = document.createElement("div"); d.className = "lbl"; d.innerHTML = `<i style="background:var(--ink);box-shadow:none"></i><span style="background:var(--rust)">${t}</span>`; box.appendChild(d); return { el: d, p: new THREE.Vector3(...p) }; });
let showSizes = false;
$("#tSize").addEventListener("click", (e) => { showSizes = !showSizes; e.currentTarget.classList.toggle("is-on", showSizes); });
const place = (el, w, o) => { w.project(S.cam); el.style.transform = `translate(${(w.x * 0.5 + 0.5) * canvas.clientWidth - 5}px, ${(-w.y * 0.5 + 0.5) * canvas.clientHeight - 5}px)`; el.style.opacity = o; };

chair.explode(0);
S.renderer.render(S.scene, S.cam);
$("#mkLoading").style.opacity = 0; setTimeout(() => $("#mkLoading").remove(), 700);
release();
gsap.from(chair.group.rotation, { y: -2.4, duration: 2.2, ease: "expo.out", delay: ST.arrived ? 0.8 : 0.2 });
(function loop() {
  requestAnimationFrame(loop);
  if (ST.leaving) return;
  ctl.update();
  joints.forEach(({ el, l }) => place(el, l.obj.getWorldPosition(v), Math.max(0, ex.t * 1.6 - 0.6)));
  sizes.forEach(({ el, p }) => place(el, v.copy(p), showSizes ? 1 : 0));
  S.renderer.render(S.scene, S.cam);
})();
