/* Home: the 3D build scene below the statement.
   Laptops: pinned, scroll drives the assembly, the camera walk and the doors.
   Phones and tablets: plays by itself when it comes into view. */
import { Kitchen, THREE } from "./kitchen3d.js";

const RA = window.RA || {};
const sec = document.getElementById("build");
const canvas = document.getElementById("buildCanvas");
const bar = document.getElementById("buildBar");
const caps = [...document.querySelectorAll(".build__cap p")];
const desk = matchMedia("(min-width: 861px) and (hover: hover) and (pointer: fine)").matches;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const phone = matchMedia("(max-width: 860px)").matches;

if (sec && canvas) {
  const st = { a: 0, s: 0, open: 0, mx: 0, my: 0, tmx: 0, tmy: 0, orbit: 0 };
  let k = null, visible = false, failed = false;

  const P = [
    { p: new THREE.Vector3(5.4, 2.7, 8.4), t: new THREE.Vector3(0.3, 1.0, 1.5) },
    { p: new THREE.Vector3(2.9, 1.75, 5.6), t: new THREE.Vector3(-0.3, 1.15, 1.1) },
    { p: new THREE.Vector3(-1.4, 1.55, 5.2), t: new THREE.Vector3(0.5, 1.05, 1.0) },
  ];
  if (phone) { P[0].p.set(4.4, 3.0, 9.8); P[0].t.set(0, 1.0, 1.6); P[1].p.set(3.4, 2.2, 7.6); P[2].p.set(-1.2, 2.0, 7.4); }
  const tp = new THREE.Vector3(), tt = new THREE.Vector3();
  const pose = (s) => { const seg = s < 0.5 ? 0 : 1, f = seg ? (s - 0.5) / 0.5 : s / 0.5, e = f * f * (3 - 2 * f); tp.lerpVectors(P[seg].p, P[seg + 1].p, e); tt.lerpVectors(P[seg].t, P[seg + 1].t, e); };
  const showCaps = (p) => caps.forEach((c, i) => { const c0 = 0.2 + i * 0.28, v = Math.max(0, 1 - Math.abs((p - c0) / 0.13)); c.style.opacity = Math.min(1, v * 1.6); c.style.transform = `translateY(${(1 - v) * 20}px)`; });

  function init() {
    if (k || failed) return;
    try { k = new Kitchen(canvas, { fov: 34, cfg: { layout: "island", shutter: "sheesham", top: "nero", handle: "brass", mood: "evening" } }); }
    catch (e) { failed = true; sec.style.background = "center / cover url(https://images.unsplash.com/photo-1785535573603-c814a46d7152?auto=format&fit=crop&w=1800&q=80)"; return; }
    k.assemble(desk ? st.a : 0);
    if (!desk) gsap.to(st, { a: 1, duration: reduce ? 0.01 : 3.4, ease: "power2.out" });
  }

  if (desk && !reduce) {
    ScrollTrigger.create({
      trigger: sec, start: "top top", end: "+=200%", pin: true, scrub: 0.8, anticipatePin: 1, refreshPriority: 2,
      onUpdate: (self) => {
        const p = self.progress;
        st.a = Math.min(1, p / 0.32); st.s = p; st.open = Math.min(1, Math.max(0, (p - 0.45) / 0.3));
        bar.style.transform = `scaleX(${p})`;
        showCaps(p);
      },
    });
    addEventListener("pointermove", (e) => { st.tmx = e.clientX / innerWidth - 0.5; st.tmy = e.clientY / innerHeight - 0.5; }, { passive: true });
  } else {
    // captions take turns on their own
    let ci = 0; showCaps(0.2);
    setInterval(() => { if (!visible) return; ci = (ci + 1) % 3; showCaps(0.2 + ci * 0.28); bar.style.transform = `scaleX(${(ci + 1) / 3})`; }, 3200);
  }
  ScrollTrigger.sort(); ScrollTrigger.refresh();

  // only build the scene when it is about to be seen, and only draw while on screen
  new IntersectionObserver((en) => { if (en[0].isIntersecting) init(); }, { rootMargin: "100% 0px" }).observe(sec);
  new IntersectionObserver((en) => (visible = en[0].isIntersecting)).observe(sec);
  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    if (!k || !visible || RA.leaving) return;
    const dt = Math.min(0.05, clock.getDelta());
    st.mx += (st.tmx - st.mx) * 0.05; st.my += (st.tmy - st.my) * 0.05;
    k.assemble(st.a); k.open(st.open); pose(st.s);
    if (!desk) { st.orbit += dt * 0.12; tp.x += Math.sin(st.orbit) * 1.2; tp.z += Math.cos(st.orbit) * 0.4 - 0.4; st.open = 0.5 + Math.sin(st.orbit * 1.3) * 0.5; }
    k.camera.position.set(tp.x + st.mx * 0.5, tp.y - st.my * 0.25, tp.z);
    k.camera.lookAt(tt);
    k.render();
  })();
}
