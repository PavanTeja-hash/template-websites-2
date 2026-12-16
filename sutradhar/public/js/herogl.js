/* Home hero: each piece is a photograph on a WebGL plane.
   Between pieces a grain shaped wipe runs across with a hot saw line at its edge;
   the pointer pushes a soft ripple through the picture. */
import * as THREE from "three";

const ST = window.ST || {};
const release = ST.hold ? ST.hold() : () => {};
const hero = document.getElementById("hero");
const canvas = document.getElementById("heroGL");
const P = window.PRODUCTS, pick = ["aaram", "jharokha", "chaupal", "mandap", "sandook"].map((id) => P.find((p) => p.id === id));
const small = matchMedia("(max-width: 860px)").matches;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const DUR = 6;
const LEAD = (ST.first ? 2.8 : ST.arrived ? 0.8 : 0) * 1000;
const $ = (s) => document.querySelector(s);

/* text side: name rises letter by letter */
const nameEl = $("#heroName"), typeEl = $("#heroType"), woodEl = $("#heroWood"), leadEl = $("#heroLead"), lineEl = $("#heroLine"), cnt = $("#heroCount"), link = $("#heroLink"), ticks = $("#heroTicks");
ticks.innerHTML = pick.map(() => "<i></i>").join(""); ticks.style.setProperty("--dur", DUR + "s");
function setText(i, first) {
  const p = pick[i];
  const html = p.name.split("").map((c) => `<span>${c}</span>`).join("");
  const put = () => {
    nameEl.innerHTML = html; typeEl.textContent = p.type; woodEl.textContent = p.wood; leadEl.textContent = p.lead; lineEl.textContent = p.line;
    cnt.textContent = `0${i + 1} / 0${pick.length}`; link.href = `product.html?id=${p.id}`;
    gsap.fromTo(nameEl.children, { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.04, ease: "expo.out", delay: first ? (ST.first ? 2.9 : ST.arrived ? 0.7 : 0.1) : 0.1 });
    gsap.fromTo([typeEl, woodEl, leadEl, lineEl], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "power3.out", delay: first ? (ST.first ? 3.1 : 0.8) : 0.25 });
  };
  if (first) return put();
  gsap.to(nameEl.children, { yPercent: -110, duration: 0.5, stagger: 0.02, ease: "power3.in", onComplete: put });
  gsap.to([typeEl, woodEl, leadEl, lineEl], { opacity: 0, duration: 0.3 });
}

let cur = 0, timer = null, busy = false, go;
function schedule() { clearTimeout(timer); timer = setTimeout(() => go(cur + 1), DUR * 1000); }
function mark(i) { [...ticks.children].forEach((t, j) => { t.classList.remove("is-on"); if (j === i) { void t.offsetWidth; t.classList.add("is-on"); } }); }

const frag = `
precision highp float;
uniform sampler2D uA, uB; uniform float uRa, uRb, uRes, uProg, uTime, uVel; uniform vec2 uMouse;
varying vec2 vUv;
vec2 cover(vec2 uv, float ir) { vec2 s = vec2(1.0); if (uRes > ir) s.y = ir / uRes; else s.x = uRes / ir; return (uv - 0.5) * s + 0.5; }
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * n(p); p *= 2.03; a *= 0.5; } return v; }
void main() {
  vec2 uv = vUv;
  // pointer ripple
  vec2 d = uv - uMouse; d.x *= uRes;
  float dist = length(d);
  float rip = smoothstep(0.32, 0.0, dist) * uVel;
  vec2 push = (dist > 0.0001 ? d / dist : vec2(0.0)) * rip * 0.035;
  push.x /= uRes;
  uv -= push;
  // grain shaped wipe: long in x, tight in y like the figure of a plank
  float g = fbm(vec2(uv.x * 2.2, uv.y * 16.0) + uTime * 0.02);
  float front = uv.x * 0.7 + g * 0.3;
  float m = smoothstep(front - 0.06, front + 0.06, uProg * 1.25 - 0.12);
  vec2 ua = uv + vec2(m * 0.06, 0.0), ub = uv - vec2((1.0 - m) * 0.06, 0.0);
  vec2 ca = cover(ua, uRa), cb = cover(ub, uRb);
  float sh = rip * 0.006;
  vec3 A = vec3(texture2D(uA, ca + vec2(sh, 0.0)).r, texture2D(uA, ca).g, texture2D(uA, ca - vec2(sh, 0.0)).b);
  vec3 B = vec3(texture2D(uB, cb + vec2(sh, 0.0)).r, texture2D(uB, cb).g, texture2D(uB, cb - vec2(sh, 0.0)).b);
  vec3 col = mix(A, B, m);
  // the saw line: a thin warm burn along the moving edge
  float edge = 1.0 - abs(m * 2.0 - 1.0);
  col += vec3(0.95, 0.42, 0.16) * pow(edge, 8.0) * 0.85;
  col *= 1.0 - pow(edge, 3.0) * 0.25;
  // gentle vignette
  vec2 q = vUv - 0.5; col *= 1.0 - dot(q, q) * 0.45;
  gl_FragColor = vec4(col, 1.0);
}`;

function fallback() {
  hero.classList.remove("gl-ok");
  const imgs = [...document.querySelectorAll(".hero__fall img")];
  go = (i) => { cur = (i + pick.length) % pick.length; imgs.forEach((im, j) => im.classList.toggle("is-on", j === cur)); setText(cur); mark(cur); schedule(); };
  setText(0, true); imgs[0].classList.add("is-on"); release(); setTimeout(() => { mark(0); schedule(); }, LEAD);
}

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" }); } catch (e) { renderer = null; }
if (!renderer) fallback();
else {
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const loader = new THREE.TextureLoader(); loader.setCrossOrigin("anonymous");
  const tex = [], ratio = [];
  const U = { uA: { value: null }, uB: { value: null }, uRa: { value: 1 }, uRb: { value: 1 }, uRes: { value: 1 }, uProg: { value: 0 }, uTime: { value: 0 }, uVel: { value: 0 }, uMouse: { value: new THREE.Vector2(0.5, 0.5) } };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: U, vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }", fragmentShader: frag }));
  scene.add(mesh);
  const load = (i) => new Promise((res, rej) => {
    if (tex[i]) return res(tex[i]);
    loader.load(window.UIMG(pick[i].img, small ? 1100 : 2200), (t) => { t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; tex[i] = t; ratio[i] = t.image.width / t.image.height; res(t); }, undefined, rej);
  });
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); U.uRes.value = w / h; };
  new ResizeObserver(size).observe(canvas); size();
  load(0).then(() => {
    U.uA.value = U.uB.value = tex[0]; U.uRa.value = U.uRb.value = ratio[0];
    hero.classList.add("gl-ok"); setText(0, true); release(); setTimeout(() => { mark(0); schedule(); }, LEAD);
    load(1).catch(() => {});
  }).catch(() => { renderer.dispose(); fallback(); });
  setTimeout(release, 3000);

  go = (i) => {
    if (busy || !U.uA.value) return;
    const next = (i + pick.length) % pick.length;
    busy = true; clearTimeout(timer);
    load(next).then(() => {
      U.uB.value = tex[next]; U.uRb.value = ratio[next]; U.uProg.value = 0;
      setText(next); mark(next);
      gsap.to(U.uProg, { value: 1, duration: reduce ? 0.01 : 1.8, ease: "power2.inOut", onComplete: () => {
        U.uA.value = tex[next]; U.uRa.value = ratio[next]; U.uProg.value = 0; cur = next; busy = false; schedule(); load((next + 1) % pick.length).catch(() => {});
      } });
    }).catch(() => { busy = false; schedule(); });
  };

  // pointer and touch push a ripple
  let lx = 0.5, ly = 0.5;
  const move = (x, y) => { const r = canvas.getBoundingClientRect(); const nx = (x - r.left) / r.width, ny = 1 - (y - r.top) / r.height; U.uVel.value = Math.min(1, U.uVel.value + Math.hypot(nx - lx, ny - ly) * 6); lx = nx; ly = ny; gsap.to(U.uMouse.value, { x: nx, y: ny, duration: 0.6, ease: "power3.out" }); };
  hero.addEventListener("pointermove", (e) => move(e.clientX, e.clientY), { passive: true });
  let vis = true; new IntersectionObserver((en) => (vis = en[0].isIntersecting)).observe(hero);
  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    if (!vis || ST.leaving) return;
    U.uTime.value = clock.getElapsedTime(); U.uVel.value *= 0.94;
    renderer.render(scene, cam);
  })();
}
document.getElementById("heroPrev").addEventListener("click", () => go && go(cur - 1));
document.getElementById("heroNext").addEventListener("click", () => go && go(cur + 1));
new IntersectionObserver((en) => { if (!en[0].isIntersecting) clearTimeout(timer); else if (go) schedule(); }).observe(hero);
