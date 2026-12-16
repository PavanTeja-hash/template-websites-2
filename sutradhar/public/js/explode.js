/* Home: the Aaram comes apart as you scroll, every joint named */
import { Chair, stage, THREE } from "./chair3d.js";

const ST = window.ST || {};
const sec = document.getElementById("explode"), canvas = document.getElementById("exGL"), box = document.getElementById("exLabels"), bar = document.getElementById("exBar");
const desk = matchMedia("(min-width: 861px) and (hover: hover) and (pointer: fine)").matches;
const phone = matchMedia("(max-width: 860px)").matches;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (sec && canvas) {
  let S, chair, vis = false;
  const st = { t: 0, rot: 0.55, auto: 0 };
  const els = [];
  function init() {
    if (S) return;
    try { S = stage(canvas, { fov: 30 }); } catch (e) { sec.classList.add("no-gl"); return; }
    chair = new Chair({ wood: "teak", seat: "linen" });
    S.scene.add(chair.group);
    S.cam.position.set(phone ? 1.9 : 1.7, phone ? 1.2 : 1.05, phone ? 2.4 : 2.0);
    S.cam.lookAt(phone ? 0 : -0.35, 0.42, 0);
    chair.labels.forEach((l) => { const d = document.createElement("div"); d.className = "lbl"; d.innerHTML = `<i></i><span>${l.text}</span>`; box.appendChild(d); els.push({ el: d, l }); });
  }
  const v = new THREE.Vector3();
  function labels() {
    const show = Math.max(0, Math.min(1, (st.t - 0.55) / 0.3));
    const W = canvas.clientWidth, H = canvas.clientHeight;
    els.forEach(({ el, l }, i) => {
      l.obj.getWorldPosition(v); v.project(S.cam);
      const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H;
      el.style.transform = `translate(${x - 5}px, ${y - 5}px)`;
      el.style.opacity = Math.min(1, show * 1.4 - i * 0.08);
    });
  }
  if (desk && !reduce) {
    ScrollTrigger.create({
      trigger: sec, start: "top top", end: "+=220%", pin: true, scrub: 0.8, anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        st.t = p < 0.12 ? 0 : p < 0.55 ? (p - 0.12) / 0.43 : p < 0.82 ? 1 : 1 - (p - 0.82) / 0.18;
        st.rot = 0.55 - p * 1.3;
        bar.style.transform = `scaleX(${p})`;
      },
    });
    ScrollTrigger.sort(); ScrollTrigger.refresh();
  }
  new IntersectionObserver((en) => { if (en[0].isIntersecting) init(); }, { rootMargin: "120% 0px" }).observe(sec);
  new IntersectionObserver((en) => (vis = en[0].isIntersecting)).observe(sec);
  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    if (!S || !vis || ST.leaving) return;
    const dt = Math.min(0.05, clock.getDelta());
    if (!desk) {
      // touch screens: it breathes apart and back together on its own
      st.auto += dt;
      const c = (st.auto % 7) / 7;
      st.t = c < 0.15 ? 0 : c < 0.4 ? (c - 0.15) / 0.25 : c < 0.75 ? 1 : c < 0.95 ? 1 - (c - 0.75) / 0.2 : 0;
      st.rot = Math.sin(st.auto * 0.25) * 0.7;
      bar.style.transform = `scaleX(${c})`;
    }
    chair.explode(st.t);
    chair.group.rotation.y += (st.rot - chair.group.rotation.y) * 0.08;
    labels();
    S.renderer.render(S.scene, S.cam);
  })();
}
