/* Rasoi Atelier: procedural modular kitchen in three.js.
   One builder used by the home hero, the 3D studio and the materials sample door. */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/RoomEnvironment.js";

/* ---------- procedural textures (canvas, so the site ships no texture files) ---------- */
const texCache = {};
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }

function marble(base, vein, seed, strength = 1) {
  const [c, x] = cv(1024, 1024), r = rng(seed);
  x.fillStyle = base; x.fillRect(0, 0, 1024, 1024);
  // soft cloudy body
  for (let i = 0; i < 70; i++) {
    const g = x.createRadialGradient(r() * 1024, r() * 1024, 0, r() * 1024, r() * 1024, 120 + r() * 260);
    g.addColorStop(0, vein + "10"); g.addColorStop(1, vein + "00"); x.fillStyle = g; x.fillRect(0, 0, 1024, 1024);
  }
  // veins
  x.lineCap = "round";
  for (let i = 0; i < 26 * strength; i++) {
    let px = r() * 1024, py = r() * 1024, a = r() * Math.PI * 2;
    x.beginPath(); x.moveTo(px, py);
    for (let k = 0; k < 40; k++) { a += (r() - 0.5) * 0.6; px += Math.cos(a) * 30; py += Math.sin(a) * 30; x.lineTo(px, py); }
    x.strokeStyle = vein + (i % 5 === 0 ? "aa" : "44"); x.lineWidth = i % 5 === 0 ? 1.6 + r() * 2 : 0.6 + r();
    x.filter = i % 5 === 0 ? "blur(0.6px)" : "blur(1.4px)"; x.stroke();
  }
  x.filter = "none";
  return c;
}
function wood(base, dark, seed, w = 1024, h = 1024, planks = 0) {
  const [c, x] = cv(w, h), r = rng(seed);
  x.fillStyle = base; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const y0 = r() * h, amp = 4 + r() * 14, f = 0.002 + r() * 0.006, ph = r() * 9;
    x.beginPath();
    for (let px = 0; px <= w; px += 8) x.lineTo(px, y0 + Math.sin(px * f + ph) * amp + Math.sin(px * f * 3.1) * amp * 0.3);
    x.strokeStyle = dark + (r() > 0.85 ? "55" : "1e"); x.lineWidth = 0.6 + r() * 2.2; x.stroke();
  }
  if (planks) {
    for (let i = 1; i < planks; i++) { x.fillStyle = "rgba(0,0,0,.28)"; x.fillRect(0, (h / planks) * i, w, 2); }
    for (let i = 0; i < planks; i++) { x.fillStyle = `rgba(${r() > 0.5 ? "255,255,255" : "0,0,0"},${0.02 + r() * 0.05})`; x.fillRect(0, (h / planks) * i, w, h / planks); }
  }
  return c;
}
function fluted(base, seed) {
  const c = wood(base, "#1a0e06", seed, 512, 512), x = c.getContext("2d");
  const n = 22;
  for (let i = 0; i < n; i++) {
    const g = x.createLinearGradient((512 / n) * i, 0, (512 / n) * (i + 1), 0);
    g.addColorStop(0, "rgba(0,0,0,.42)"); g.addColorStop(0.35, "rgba(255,240,220,.10)"); g.addColorStop(0.7, "rgba(0,0,0,.05)"); g.addColorStop(1, "rgba(0,0,0,.45)");
    x.fillStyle = g; x.fillRect((512 / n) * i, 0, 512 / n, 512);
  }
  return c;
}
function speckle(base, dots, seed) {
  const [c, x] = cv(512, 512), r = rng(seed);
  x.fillStyle = base; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9000; i++) { x.fillStyle = dots[(r() * dots.length) | 0]; const s = r() * 1.8; x.fillRect(r() * 512, r() * 512, s, s); }
  return c;
}
function tex(key, make, rx = 1, ry = 1) {
  if (!texCache[key]) { const t = new THREE.CanvasTexture(make()); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; texCache[key] = t; }
  const t = texCache[key].clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t;
}

/* ---------- the catalogue: every option the studio and the site talk about ---------- */
export const SHUTTERS = {
  noor:     { name: "Noor",     kind: "Ivory lacquer",       color: "#ebe4d6", rough: 0.22, coat: 0.9 },
  van:      { name: "Van",      kind: "Sage matte",          color: "#7c8a76", rough: 0.72 },
  dhoop:    { name: "Dhoop",    kind: "Natural oak veneer",  wood: ["#c49a6c", "#5a3a1e"], rough: 0.6 },
  raat:     { name: "Raat",     kind: "Graphite matte",      color: "#2c2c2e", rough: 0.5 },
  mitti:    { name: "Mitti",    kind: "Terracotta suede",    color: "#a3593f", rough: 0.85 },
  sheesham: { name: "Sheesham", kind: "Fluted walnut",       flute: "#6b4429", rough: 0.55 },
};
export const TOPS = {
  statuario: { name: "Statuario",      kind: "Italian marble",   marble: ["#f1efea", "#6f6a66", 11] },
  nero:      { name: "Nero Marquina",  kind: "Spanish marble",   marble: ["#141414", "#e9e5df", 23] },
  quartz:    { name: "Kashmir quartz", kind: "Engineered stone", speck: ["#d8d2c8", ["#9b948a", "#efe9df", "#6d675f"]] },
  teak:      { name: "Burma teak",     kind: "Solid wood top",   wood: ["#8c5a32", "#3a2210"] },
};
export const HANDLES = {
  gola:  { name: "Gola",        kind: "Handleless channel" },
  brass: { name: "Brass bar",   kind: "Brushed brass" },
  black: { name: "Black edge",  kind: "Matte black pull" },
  knob:  { name: "Brass knob",  kind: "Turned brass knob" },
};
export const LAYOUTS = {
  straight: { name: "Straight" },
  lshape:   { name: "L shape" },
  ushape:   { name: "U shape" },
  parallel: { name: "Parallel" },
  island:   { name: "Island" },
};

const matCache = {};
function shutterMat(id) {
  const k = "s_" + id; if (matCache[k]) return matCache[k];
  const s = SHUTTERS[id]; let m;
  if (s.wood) m = new THREE.MeshStandardMaterial({ map: tex("w" + id, () => wood(s.wood[0], s.wood[1], 7, 512, 1024), 1, 1), roughness: s.rough });
  else if (s.flute) m = new THREE.MeshStandardMaterial({ map: tex("f" + id, () => fluted(s.flute, 5), 1, 1), roughness: s.rough });
  else if (s.coat) m = new THREE.MeshPhysicalMaterial({ color: s.color, roughness: s.rough, clearcoat: s.coat, clearcoatRoughness: 0.12 });
  else m = new THREE.MeshStandardMaterial({ color: s.color, roughness: s.rough });
  return (matCache[k] = m);
}
function topMat(id) {
  const k = "t_" + id; if (matCache[k]) return matCache[k];
  const t = TOPS[id]; let m;
  if (t.marble) m = new THREE.MeshPhysicalMaterial({ map: tex("m" + id, () => marble(t.marble[0], t.marble[1], t.marble[2]), 1.4, 0.5), roughness: 0.12, clearcoat: 0.6, clearcoatRoughness: 0.08 });
  else if (t.speck) m = new THREE.MeshStandardMaterial({ map: tex("q" + id, () => speckle(t.speck[0], t.speck[1], 3), 3, 1), roughness: 0.3 });
  else m = new THREE.MeshStandardMaterial({ map: tex("t" + id, () => wood(t.wood[0], t.wood[1], 13), 2, 0.6), roughness: 0.45 });
  return (matCache[k] = m);
}
function plain(key, opts) { return matCache[key] || (matCache[key] = new THREE.MeshStandardMaterial(opts)); }
const M = {
  plinth: () => plain("plinth", { color: "#1c1916", roughness: 0.8 }),
  carcass: () => plain("carcass", { color: "#d9d3c9", roughness: 0.8 }),
  gola: () => plain("gola", { color: "#121212", roughness: 0.4, metalness: 0.6 }),
  brass: () => plain("brass", { color: "#c39a5b", roughness: 0.28, metalness: 1 }),
  black: () => plain("blackm", { color: "#151515", roughness: 0.35, metalness: 0.7 }),
  steel: () => plain("steel", { color: "#9ea3a6", roughness: 0.25, metalness: 1 }),
  glass: () => plain("glassk", { color: "#050505", roughness: 0.08, metalness: 0.2 }),
  wall: () => plain("wall", { color: "#cfc4b4", roughness: 0.95 }),
  wall2: () => plain("wall2", { color: "#cfc5b6", roughness: 0.95 }),
  floor: () => matCache.floor || (matCache.floor = new THREE.MeshStandardMaterial({ map: tex("floor", () => wood("#b48c62", "#4a2e16", 31, 1024, 1024, 8), 3, 3), roughness: 0.55 })),
  shelf: () => matCache.shelf || (matCache.shelf = new THREE.MeshStandardMaterial({ map: tex("shelf", () => wood("#7a4f2c", "#2a170a", 41), 1, 0.2), roughness: 0.5 })),
  ceramic: () => plain("ceramic", { color: "#efe9df", roughness: 0.35 }),
  clay: () => plain("clay", { color: "#b06a4a", roughness: 0.9 }),
  leaf: () => plain("leaf", { color: "#4f6b3e", roughness: 0.8 }),
  led: () => matCache.led || (matCache.led = new THREE.MeshStandardMaterial({ color: "#000", emissive: "#ffcf8a", emissiveIntensity: 0 })),
  bulb: () => matCache.bulb || (matCache.bulb = new THREE.MeshStandardMaterial({ color: "#fff3dc", emissive: "#ffd79a", emissiveIntensity: 0.4 })),
  fabric: () => plain("fabric", { color: "#3b3530", roughness: 0.95 }),
};
function handleMat(h) { return h === "black" ? M.black() : h === "gola" ? M.gola() : M.brass(); }

const box = (w, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.castShadow = o.receiveShadow = true; return o; };

/* ---------- one module of cabinetry ---------- */
const BH = 0.86, PL = 0.1, TOP = 0.04;
function front(w, h, cfg, opt = {}) {
  // a shutter or drawer front, hinged or sliding, with its handle
  const g = new THREE.Group();
  const gola = cfg.handle === "gola";
  const panel = box(w - 0.006, h - 0.006 - (gola && opt.top ? 0.03 : 0), 0.018, shutterMat(cfg.shutter));
  panel.position.y = gola && opt.top ? -0.015 : 0; g.add(panel);
  const hm = handleMat(cfg.handle);
  if (cfg.handle === "brass" || cfg.handle === "black") {
    const len = Math.min(0.32, w * 0.55);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, opt.vertical ? Math.min(0.5, h * 0.4) : len, 14), hm);
    bar.castShadow = true;
    if (!opt.vertical) bar.rotation.z = Math.PI / 2;
    bar.position.set(opt.vertical ? (opt.hingeLeft ? w / 2 - 0.05 : -w / 2 + 0.05) : 0, opt.vertical ? (opt.wall ? -h / 2 + 0.14 : 0) : h / 2 - 0.05, 0.03);
    for (const s of [-1, 1]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.02, 8), hm); st.rotation.x = Math.PI / 2; st.position.copy(bar.position); st.position.z = 0.018; if (opt.vertical) st.position.y += s * (Math.min(0.5, h * 0.4) / 2 - 0.01); else st.position.x += s * (len / 2 - 0.01); g.add(st); }
    g.add(bar);
  } else if (cfg.handle === "knob") {
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.016, 18, 12), hm); k.scale.z = 0.7; k.castShadow = true;
    k.position.set(opt.vertical ? (opt.hingeLeft ? w / 2 - 0.05 : -w / 2 + 0.05) : 0, opt.vertical ? (opt.wall ? -h / 2 + 0.08 : h / 2 - 0.1) : h / 2 - 0.06, 0.025); g.add(k);
  }
  return g;
}

function baseUnit(type, w, d, cfg, K) {
  const u = new THREE.Group();
  const pl = box(w, PL, d - 0.07, M.plinth()); pl.position.set(0, PL / 2, (d - 0.07) / 2); u.add(pl);
  const ca = box(w - 0.004, BH - PL - TOP, d - 0.02, shutterMat(cfg.shutter)); ca.position.set(0, PL + (BH - PL - TOP) / 2, (d - 0.02) / 2); u.add(ca);
  const H = BH - PL - TOP, z = d - 0.009;
  const gola = cfg.handle === "gola";
  if (gola) { const ch = box(w, 0.03, 0.03, M.gola()); ch.position.set(0, PL + H - 0.015, d - 0.03); u.add(ch); }
  const fronts = type === "drawer" ? [0.3, 0.3, 0.4] : type === "cook" ? [0.45, 0.55] : [1];
  let y = PL;
  fronts.slice().reverse().forEach((f, i) => {
    const h = H * f, isTop = i === fronts.length - 1;
    if (fronts.length === 1 && w > 0.75) {
      // a pair of doors
      for (const s of [-1, 1]) {
        const piv = new THREE.Group(); piv.position.set(s * w / 2, y + h / 2, z);
        const fr = front(w / 2, h, cfg, { top: true, vertical: true, hingeLeft: s < 0 }); fr.position.x = -s * w / 4; piv.add(fr); u.add(piv);
        K.doors.push({ o: piv, dir: -s });
      }
    } else if (fronts.length === 1) {
      const piv = new THREE.Group(); piv.position.set(-w / 2, y + h / 2, z);
      const fr = front(w, h, cfg, { top: true, vertical: true, hingeLeft: true }); fr.position.x = w / 2; piv.add(fr); u.add(piv);
      K.doors.push({ o: piv, dir: 1 });
    } else {
      const fr = front(w, h, cfg, { top: isTop }); fr.position.set(0, y + h / 2, z); u.add(fr);
      K.drawers.push({ o: fr, z0: z, k: i });
    }
    y += h;
  });
  return u;
}

function tallUnit(w, d, cfg, K, H = 2.25) {
  const u = new THREE.Group();
  const pl = box(w, PL, d - 0.07, M.plinth()); pl.position.set(0, PL / 2, (d - 0.07) / 2); u.add(pl);
  const ca = box(w - 0.004, H - PL, d - 0.02, shutterMat(cfg.shutter)); ca.position.set(0, PL + (H - PL) / 2, (d - 0.02) / 2); u.add(ca);
  const piv = new THREE.Group(); piv.position.set(-w / 2, PL + (H - PL) / 2, d - 0.009);
  const fr = front(w, H - PL, cfg, { vertical: true, hingeLeft: true }); fr.position.x = w / 2; piv.add(fr); u.add(piv);
  K.doors.push({ o: piv, dir: 1, tall: true });
  return u;
}

function wallUnit(w, cfg, K, y0 = 1.48, h = 0.74, d = 0.36) {
  const u = new THREE.Group();
  const ca = box(w - 0.004, h, d - 0.02, shutterMat(cfg.shutter)); ca.position.set(0, y0 + h / 2, (d - 0.02) / 2); u.add(ca);
  const led = box(w - 0.02, 0.008, 0.02, M.led()); led.position.set(0, y0 - 0.004, d - 0.06); led.castShadow = false; u.add(led);
  const piv = new THREE.Group(); piv.position.set(-w / 2, y0 + h / 2, d - 0.009);
  const fr = front(w, h, cfg, { vertical: true, hingeLeft: true, wall: true }); fr.position.x = w / 2; piv.add(fr); u.add(piv);
  K.wallDoors.push({ o: piv, dir: 1 });
  K.leds.push(led);
  return u;
}

function sinkAndTap(cfg, d) {
  const g = new THREE.Group();
  const sink = box(0.5, 0.006, 0.38, M.steel()); sink.position.set(0, BH + 0.001, d * 0.5); g.add(sink);
  const hole = box(0.46, 0.008, 0.34, plain("sinkin", { color: "#3a3d3f", roughness: 0.3, metalness: 0.9 })); hole.position.set(0, BH + 0.002, d * 0.5); g.add(hole);
  const tm = cfg.handle === "black" || cfg.handle === "gola" ? M.black() : M.brass();
  const path = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.3, 0), new THREE.Vector3(0, 0.36, 0.08), new THREE.Vector3(0, 0.3, 0.2), new THREE.Vector3(0, 0.24, 0.2)]);
  const tap = new THREE.Mesh(new THREE.TubeGeometry(path, 40, 0.012, 12), tm); tap.castShadow = true; tap.position.set(0, BH, 0.1); g.add(tap);
  return g;
}
function hob(d) {
  const g = new THREE.Group();
  const gl = box(0.6, 0.008, 0.5, M.glass()); gl.position.set(0, BH + 0.004, d * 0.5); g.add(gl);
  [[-0.15, -0.11], [0.15, -0.11], [-0.15, 0.12], [0.15, 0.12]].forEach(([x, z], i) => {
    const r = new THREE.Mesh(new THREE.TorusGeometry(i === 1 ? 0.085 : 0.065, 0.004, 8, 40), plain("ring", { color: "#3a3a3a", roughness: 0.4 }));
    r.rotation.x = Math.PI / 2; r.position.set(x, BH + 0.01, d * 0.5 + z); g.add(r);
  });
  return g;
}
function hood(cfg) {
  const g = new THREE.Group();
  const m = cfg.shutter === "raat" || cfg.shutter === "sheesham" ? M.black() : M.steel();
  const b = box(0.7, 0.08, 0.5, m); b.position.set(0, 1.62, 0.25); g.add(b);
  const c = box(0.3, 0.9, 0.25, m); c.position.set(0, 2.1, 0.125); g.add(c);
  return g;
}
function vase(x, y, z, s = 1, mat) {
  const pts = [[0, 0], [0.05, 0], [0.07, 0.04], [0.065, 0.12], [0.035, 0.2], [0.03, 0.24], [0.04, 0.26]].map(([a, b]) => new THREE.Vector2(a * s, b * s));
  const v = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), mat || M.ceramic()); v.position.set(x, y, z); v.castShadow = true; return v;
}
function bowl(x, y, z, r = 0.14) {
  const pts = [[0, 0], [r * 0.5, 0], [r * 0.9, r * 0.25], [r, r * 0.45]].map(([a, b]) => new THREE.Vector2(a, b));
  const b = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), M.clay()); b.position.set(x, y, z); b.castShadow = true; return b;
}
function plant(x, y, z) {
  const g = new THREE.Group(); g.position.set(x, y, z);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.18, 24), M.clay()); pot.position.y = 0.09; pot.castShadow = true; g.add(pot);
  const r = rng(3);
  for (let i = 0; i < 9; i++) {
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), M.leaf()); l.scale.set(0.5, 1.8, 0.2);
    const a = (i / 9) * Math.PI * 2; l.position.set(Math.cos(a) * 0.05, 0.3 + r() * 0.08, Math.sin(a) * 0.05); l.rotation.set(Math.sin(a) * 0.5, a, Math.cos(a) * 0.5); l.castShadow = true; g.add(l);
  }
  return g;
}
function stool(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.05, 28), M.fabric()); seat.position.y = 0.66; seat.castShadow = true; g.add(seat);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.007, 8, 30), M.brass()); ring.rotation.x = Math.PI / 2; ring.position.y = 0.28; g.add(ring);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.78;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.66, 8), M.brass()); leg.position.set(Math.cos(a) * 0.15, 0.33, Math.sin(a) * 0.15); leg.rotation.set(Math.sin(a) * -0.08, 0, Math.cos(a) * 0.08); leg.castShadow = true; g.add(leg);
  }
  return g;
}
function pendant(x, y, z, K) {
  const g = new THREE.Group(); g.position.set(x, y, z);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 3.2 - y, 6), M.black()); cord.position.y = (3.2 - y) / 2; g.add(cord);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.16, 0.2, 32, 1, true), M.brass()); shade.material.side = THREE.DoubleSide; g.add(shade);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 12), M.bulb()); b.position.y = -0.05; g.add(b);
  const L = new THREE.PointLight("#ffc98a", 0, 4, 2); L.position.y = -0.12; g.add(L);
  K.lamps.push(L);
  return g;
}

/* ---------- a straight run of modules along local +x, wall at z=0, fronts at +z ---------- */
function run(spec, cfg, K) {
  const g = new THREE.Group();
  const d = spec.depth || 0.6;
  let x = 0;
  spec.units.forEach((t, i) => {
    const w = spec.w || 0.6;
    let u;
    if (t === "tall") u = tallUnit(w, d, cfg, K);
    else u = baseUnit(t === "sink" || t === "base" ? "base" : t, w, d, cfg, K);
    u.position.x = x + w / 2;
    if (t === "sink") u.add(sinkAndTap(cfg, d));
    if (t === "cook") { u.add(hob(d)); if (spec.wall) u.add(hood(cfg)); }
    g.add(u); K.parts.push(u);
    x += w;
  });
  // counter: one continuous slab over the base units (talls excluded)
  const first = spec.units.findIndex((t) => t !== "tall"), last = spec.units.length - 1 - [...spec.units].reverse().findIndex((t) => t !== "tall");
  if (first >= 0) {
    const w = spec.w || 0.6, x0 = first * w, x1 = (last + 1) * w, oh = spec.over || 0.02;
    const top = box(x1 - x0 + (spec.endOver || 0), TOP, d + oh, topMat(cfg.top));
    top.position.set((x0 + x1) / 2 + (spec.endOver || 0) / 2, BH - TOP / 2, spec.overBack ? (d - oh) / 2 : (d + oh) / 2); g.add(top); K.parts.push(top); K.tops.push(top);
    if (spec.wall) {
      // stone backsplash up to the wall units
      const bs = box(x1 - x0, 0.62, 0.012, topMat(cfg.top)); bs.position.set((x0 + x1) / 2, BH + 0.31, 0.006); bs.castShadow = false; g.add(bs); K.tops.push(bs);
      // wall units with an open shelf bay in the middle
      const n = last - first + 1, mid = first + Math.floor(n / 2) - 1;
      spec.units.forEach((t, i) => {
        if (t === "tall" || t === "cook") return;
        if (spec.shelfBay && (i === mid || i === mid + 1)) return;
        const wu = wallUnit(w, cfg, K); wu.position.x = i * w + w / 2; g.add(wu); K.parts.push(wu);
      });
      if (spec.shelfBay) {
        for (const y of [1.62, 1.98]) {
          const sh = box(w * 2 - 0.04, 0.035, 0.26, M.shelf()); sh.position.set(mid * w + w, y, 0.13); g.add(sh); K.parts.push(sh);
        }
        g.add(vase(mid * w + 0.35, 1.64, 0.13, 0.9)); g.add(vase(mid * w + 0.55, 1.64, 0.13, 0.6, M.clay())); g.add(bowl(mid * w + 0.9, 2.0, 0.13, 0.1)); g.add(vase(mid * w + 0.7, 2.0, 0.13, 0.7, M.black()));
      }
    }
  }
  return g;
}

function island(cfg, K, len = 2.4) {
  const g = new THREE.Group();
  const units = ["drawer", "base", "base", "drawer"];
  const spec = { units, depth: 0.9, w: len / units.length, over: 0.35, overBack: true };
  const r = run(spec, cfg, K);
  g.add(r);
  return g;
}

/* ---------- the room ---------- */
export const THEMES = {
  ivory: { wall: "#e4d9c6", wall2: "#dccfba", bgN: "#1a140f", bgD: "#efe7da" },
  noir: { wall: "#2c2723", wall2: "#26221e", bgN: "#0e0c0b", bgD: "#d6cec2" },
  emerald: { wall: "#1f3b31", wall2: "#1a342b", bgN: "#0a1a14", bgD: "#dfe5dc" },
};
export class Kitchen {
  constructor(canvas, opts = {}) {
    this.opts = opts;
    this.cfg = Object.assign({ layout: "island", shutter: "noor", top: "statuario", handle: "gola", mood: "evening" }, opts.cfg || {});
    const lowEnd = matchMedia("(max-width: 900px), (pointer: coarse)").matches || (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 8) <= 4;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: devicePixelRatio < 2, alpha: false, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, lowEnd ? 1 : 1.5));
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    this.camera = new THREE.PerspectiveCamera(opts.fov || 38, 1, 0.1, 60);
    this.hemi = new THREE.HemisphereLight("#fff4e6", "#5b4a3a", 0.6); this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight("#ffe7c4", 2.6);
    this.sun.position.set(4.5, 6, 5); this.sun.castShadow = true;
    const S = lowEnd ? 1024 : 2048; this.sun.shadow.mapSize.set(S, S);
    Object.assign(this.sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 }); this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.02; this.sun.shadow.radius = 4;
    this.scene.add(this.sun);
    this.group = new THREE.Group(); this.scene.add(this.group);
    this.room();
    this.build();
    this.setMood(this.cfg.mood, true);
    this.resize();
    this._ro = new ResizeObserver(() => this.resize()); this._ro.observe(canvas);
  }
  room() {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), M.floor()); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; this.scene.add(floor);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.2), M.wall()); back.position.set(0, 1.6, -0.001); back.receiveShadow = true; this.scene.add(back);
    this.left = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.2), M.wall2()); this.left.rotation.y = Math.PI / 2; this.left.position.set(-2.4, 1.6, 7); this.left.receiveShadow = true; this.scene.add(this.left);
    this.right = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.2), M.wall2()); this.right.rotation.y = -Math.PI / 2; this.right.position.set(2.4, 1.6, 7); this.right.receiveShadow = true; this.scene.add(this.right);
    // a tall window of soft daylight on the right wall
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), plain("ceil", { color: "#e8e1d6", roughness: 1 })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 3.2, 6.9); if (this.opts.ceiling !== false) this.scene.add(ceil);
    this.win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2), new THREE.MeshBasicMaterial({ color: "#fff6e8" })); this.win.rotation.y = -Math.PI / 2; this.win.position.set(2.39, 1.45, 2.2); this.scene.add(this.win);
  }
  build() {
    // clear the old kitchen
    this.group.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    this.group.clear();
    const K = (this.K = { parts: [], doors: [], drawers: [], wallDoors: [], leds: [], lamps: [], tops: [] });
    const cfg = this.cfg, L = cfg.layout;
    const back = (units, x0, opts = {}) => { const r = run(Object.assign({ units, wall: true, shelfBay: true }, opts), cfg, K); r.position.set(x0, 0, 0); this.group.add(r); return r; };
    const side = (units, at, rotY) => { const r = run({ units, wall: false }, cfg, K); r.rotation.y = rotY; r.position.copy(at); this.group.add(r); return r; };
    this.left.visible = L === "lshape" || L === "ushape";
    this.right.visible = L === "ushape";
    if (L === "straight") back(["tall", "tall", "drawer", "sink", "base", "base", "cook", "drawer"], -2.4);
    if (L === "island") {
      back(["tall", "tall", "drawer", "sink", "base", "base", "cook", "drawer"], -2.4);
      // island: storage faces the cooking wall, the overhang and stools face the room
      const isl = island(cfg, K); isl.rotation.y = Math.PI; isl.position.set(1.2, 0, 2.9); this.group.add(isl);
      [-0.75, 0, 0.75].forEach((x) => { const s = stool(x, 3.4); this.group.add(s); K.parts.push(s); });
      [-0.7, 0, 0.7].forEach((x) => this.group.add(pendant(x, 1.85, 2.6, K)));
      this.group.add(bowl(0.35, BH, 2.6)); this.group.add(vase(-0.55, BH, 2.55, 1.1));
    }
    if (L === "lshape") {
      back(["drawer", "sink", "base", "base", "cook", "drawer", "tall", "tall"], -2.4 + 0.6);
      side(["base", "drawer", "base", "drawer"], new THREE.Vector3(-2.4, 0, 2.4 + 0.6), Math.PI / 2);
      const c = box(0.6, TOP, 0.62, topMat(cfg.top)); c.position.set(-2.1, BH - TOP / 2, 0.31); this.group.add(c); K.tops.push(c);
      const cb = box(0.6, BH - TOP, 0.6, shutterMat(cfg.shutter)); cb.position.set(-2.1, (BH - TOP) / 2, 0.3); this.group.add(cb);
    }
    if (L === "ushape") {
      back(["drawer", "sink", "base", "cook", "drawer", "base"], -1.8);
      side(["base", "drawer", "base"], new THREE.Vector3(-2.4, 0, 2.4), Math.PI / 2);
      side(["tall", "tall", "drawer"], new THREE.Vector3(2.4, 0, 0.6), -Math.PI / 2);
      for (const x of [-2.1, 2.1]) { const c = box(0.6, TOP, 0.62, topMat(cfg.top)); c.position.set(x, BH - TOP / 2, 0.31); this.group.add(c); K.tops.push(c); const cb = box(0.6, BH - TOP, 0.6, shutterMat(cfg.shutter)); cb.position.set(x, (BH - TOP) / 2, 0.3); this.group.add(cb); }
    }
    if (L === "parallel") {
      back(["tall", "tall", "drawer", "sink", "base", "base", "cook", "drawer"], -2.4);
      side(["drawer", "base", "base", "drawer", "base", "drawer"], new THREE.Vector3(1.8, 0, 2.9), Math.PI);
    }
    if (L !== "island") { this.group.add(plant(-1.0 + (L === "ushape" ? 0.6 : 0), BH, 0.3)); }
    this.setMood(cfg.mood, true);
  }
  set(k, v) {
    this.cfg[k] = v;
    if (k === "mood") return this.setMood(v);
    if (k === "top") { const m = topMat(v); this.K.tops.forEach((t) => (t.material = m)); return; }
    this.build();
  }
  /* colour themes: walls and backdrop chosen so the wood, stone and brass glow */
  setTheme(name) {
    const T = (this._theme = THEMES[name] || THEMES.ivory);
    M.wall().color.set(T.wall); M.wall2().color.set(T.wall2);
    this.setMood(this.cfg.mood, true);
  }
  setMood(mood, instant) {
    this.cfg.mood = mood;
    const night = mood === "evening";
    const tgt = { sun: night ? 0.25 : 2.6, hemi: night ? 0.08 : 0.6, env: night ? 0.16 : 0.9, lamp: night ? 9 : 0, led: night ? 5 : 0, bulb: night ? 6 : 0.4, exp: night ? 1.15 : 1 };
    const apply = (t) => {
      this.sun.intensity = t.sun; this.hemi.intensity = t.hemi; this.scene.environmentIntensity = t.env;
      this.K.lamps.forEach((l) => (l.intensity = t.lamp)); M.led().emissiveIntensity = t.led; M.bulb().emissiveIntensity = t.bulb;
      this.renderer.toneMappingExposure = t.exp;
      this.win.material.color.set(night ? "#2a3446" : "#fff6e8");
      const T = this._theme || THEMES.ivory; this.scene.background = new THREE.Color(night ? T.bgN : T.bgD);
    };
    if (instant || !window.gsap) return apply(tgt);
    const cur = { sun: this.sun.intensity, hemi: this.hemi.intensity, env: this.scene.environmentIntensity, lamp: this.K.lamps[0] ? this.K.lamps[0].intensity : 0, led: M.led().emissiveIntensity, bulb: M.bulb().emissiveIntensity, exp: this.renderer.toneMappingExposure };
    gsap.to(cur, Object.assign({}, tgt, { duration: 0.9, ease: "power2.inOut", onUpdate: () => apply(cur) }));
  }
  /* 0..1: how far the cabinetry has dropped into place */
  assemble(p) {
    const n = this.K.parts.length;
    this.K.parts.forEach((o, i) => {
      if (o.userData.y0 === undefined) o.userData.y0 = o.position.y;
      const t = Math.min(1, Math.max(0, (p * 1.6 - (i / n) * 0.6)));
      const e = 1 - Math.pow(1 - t, 3);
      o.position.y = o.userData.y0 + (1 - e) * 2.6;
      o.visible = t > 0.001;
    });
  }
  /* 0..1: doors swing, drawers glide */
  open(p) {
    const e = p * p * (3 - 2 * p);
    this.K.wallDoors.forEach((d, i) => (d.o.rotation.y = -d.dir * e * (1.2 + (i % 3) * 0.2)));
    this.K.doors.forEach((d, i) => (d.o.rotation.y = -d.dir * e * (d.tall ? 0.9 : 1.1)));
    this.K.drawers.forEach((d, i) => (d.o.position.z = d.z0 + e * (0.18 + 0.12 * (d.k % 3))));
  }
  resize() {
    const c = this.renderer.domElement, w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false); this.camera.aspect = w / h;
    // phones see the whole kitchen: widen the lens on tall screens
    this.camera.fov = (this.opts.fov || 38) * (w / h < 1 ? 1.45 : w / h < 1.3 ? 1.15 : 1);
    this.camera.updateProjectionMatrix();
  }
  render() { this.renderer.render(this.scene, this.camera); }
}

/* swatch images for the materials page */
export function swatch(kind, id) {
  if (kind === "shutter") {
    const s = SHUTTERS[id];
    if (s.wood) return wood(s.wood[0], s.wood[1], 7, 512, 512);
    if (s.flute) return fluted(s.flute, 5);
    const [c, x] = cv(256, 256); x.fillStyle = s.color; x.fillRect(0, 0, 256, 256); return c;
  }
  const t = TOPS[id];
  if (t.marble) return marble(t.marble[0], t.marble[1], t.marble[2]);
  if (t.speck) return speckle(t.speck[0], t.speck[1], 3);
  return wood(t.wood[0], t.wood[1], 13);
}
export { THREE, shutterMat, topMat, M };
