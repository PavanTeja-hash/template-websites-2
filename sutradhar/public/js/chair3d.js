/* The Aaram lounge chair, modelled part by part so it can come apart and show its joints.
   Used by the home exploded view, the product page and Build your own. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/RoomEnvironment.js";

function rng(s) { s >>>= 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
export function woodCanvas(base, dark, seed = 7, w = 512, h = 512) {
  const [c, x] = cv(w, h), r = rng(seed);
  x.fillStyle = base; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 230; i++) {
    const x0 = r() * w, amp = 3 + r() * 10, f = 0.004 + r() * 0.01, ph = r() * 9;
    x.beginPath();
    for (let py = 0; py <= h; py += 6) x.lineTo(x0 + Math.sin(py * f + ph) * amp + Math.sin(py * f * 2.7) * amp * 0.35, py);
    x.strokeStyle = dark + (r() > 0.86 ? "60" : "22"); x.lineWidth = 0.6 + r() * 2; x.stroke();
  }
  // a few rays and pores
  for (let i = 0; i < 900; i++) { x.fillStyle = dark + "18"; x.fillRect(r() * w, r() * h, 1, 2 + r() * 4); }
  return c;
}
function fabricCanvas(base, kind, seed = 3) {
  const [c, x] = cv(256, 256), r = rng(seed);
  x.fillStyle = base; x.fillRect(0, 0, 256, 256);
  if (kind === "linen") { for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.05})`; x.fillRect(0, i, 256, 1); x.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.05})`; x.fillRect(i, 0, 1, 256); } }
  if (kind === "boucle") { for (let i = 0; i < 2600; i++) { x.beginPath(); x.arc(r() * 256, r() * 256, 1 + r() * 2.4, 0, 7); x.fillStyle = r() > 0.5 ? "rgba(255,255,255,.18)" : "rgba(0,0,0,.08)"; x.fill(); } }
  if (kind === "leather") { for (let i = 0; i < 1600; i++) { x.fillStyle = `rgba(0,0,0,${r() * 0.06})`; x.fillRect(r() * 256, r() * 256, 2, 1); } }
  if (kind === "velvet") { const g = x.createLinearGradient(0, 0, 256, 256); g.addColorStop(0, "rgba(255,255,255,.06)"); g.addColorStop(1, "rgba(0,0,0,.1)"); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
  return c;
}
export function caneCanvas() {
  // the octagonal open weave of Indian cane, drawn with gaps you can see through
  const [c, x] = cv(256, 256);
  x.clearRect(0, 0, 256, 256);
  x.lineCap = "round";
  const strand = (a) => { x.save(); x.translate(128, 128); x.rotate(a); for (let i = -200; i < 200; i += 16) { x.strokeStyle = "#d9b77e"; x.lineWidth = 4.2; x.beginPath(); x.moveTo(-200, i); x.lineTo(200, i); x.stroke(); x.strokeStyle = "rgba(120,80,35,.45)"; x.lineWidth = 1; x.beginPath(); x.moveTo(-200, i + 1.6); x.lineTo(200, i + 1.6); x.stroke(); } x.restore(); };
  strand(0); strand(Math.PI / 2); strand(Math.PI / 4); strand(-Math.PI / 4);
  // punch the octagon holes
  x.globalCompositeOperation = "destination-out";
  for (let i = -16; i < 272; i += 16) for (let j = -16; j < 272; j += 16) { x.beginPath(); x.arc(i + 8, j + 8, 4.6, 0, 7); x.fill(); }
  x.globalCompositeOperation = "source-over";
  return c;
}

export const WOODS = {
  teak:    { name: "Burma teak", c: ["#a8743f", "#4a2a12"] },
  sheesham:{ name: "Sheesham",   c: ["#8b5a35", "#3a1f0e"] },
  walnut:  { name: "Walnut",     c: ["#6b4429", "#24130a"] },
  ash:     { name: "White ash",  c: ["#d8c09c", "#8a6c48"] },
  ebony:   { name: "Ebonised oak", c: ["#2d2724", "#0c0a09"] },
};
export const SEATS = {
  cane:    { name: "Hand woven cane", c: "#d9b77e", kind: "cane" },
  linen:   { name: "Oat linen", c: "#cdbfa6", kind: "linen", rough: 0.95 },
  boucle:  { name: "Ivory bouclé", c: "#ece6da", kind: "boucle", rough: 1 },
  leather: { name: "Tan leather", c: "#9c5f37", kind: "leather", rough: 0.45 },
  velvet:  { name: "Forest velvet", c: "#2f4a3a", kind: "velvet", rough: 0.8, sheen: 1 },
};
export function swatchURL(kind, id) {
  if (kind === "wood") return woodCanvas(WOODS[id].c[0], WOODS[id].c[1], 7, 160, 160).toDataURL("image/jpeg", 0.85);
  const s = SEATS[id];
  if (s.kind === "cane") { const [c, x] = cv(160, 160); x.fillStyle = "#6b4a2a"; x.fillRect(0, 0, 160, 160); x.drawImage(caneCanvas(), 0, 0, 160, 160); return c.toDataURL("image/jpeg", 0.85); }
  return fabricCanvas(s.c, s.kind).toDataURL("image/jpeg", 0.85);
}

const cache = {};
function woodMat(id) {
  if (cache["w" + id]) return cache["w" + id];
  const t = new THREE.CanvasTexture(woodCanvas(WOODS[id].c[0], WOODS[id].c[1], 7)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return (cache["w" + id] = new THREE.MeshPhysicalMaterial({ map: t, roughness: id === "ebony" ? 0.45 : 0.55, clearcoat: 0.25, clearcoatRoughness: 0.4 }));
}
function seatMat(id) {
  if (cache["s" + id]) return cache["s" + id];
  const s = SEATS[id];
  if (s.kind === "cane") return (cache["s" + id] = caneMat());
  const t = new THREE.CanvasTexture(fabricCanvas(s.c, s.kind)); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2);
  const m = new THREE.MeshPhysicalMaterial({ map: t, roughness: s.rough });
  if (s.sheen) { m.sheen = 1; m.sheenColor = new THREE.Color("#7fae92"); m.sheenRoughness = 0.4; }
  return (cache["s" + id] = m);
}
function caneMat() {
  if (cache.cane) return cache.cane;
  const t = new THREE.CanvasTexture(caneCanvas()); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); t.anisotropy = 8;
  return (cache.cane = new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.7 }));
}
const pegMat = new THREE.MeshStandardMaterial({ color: "#2a1a10", roughness: 0.6 });

/* ---------- the chair ---------- */
export class Chair {
  constructor(opts = {}) {
    this.wood = opts.wood || "teak"; this.seat = opts.seat || "linen";
    this.group = new THREE.Group();
    this.parts = []; this.labels = [];
    this.build();
  }
  part(mesh, dir, label) {
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData.home = mesh.position.clone(); mesh.userData.dir = new THREE.Vector3(...dir);
    this.group.add(mesh); this.parts.push(mesh);
    if (label) this.labels.push({ obj: mesh, text: label });
    return mesh;
  }
  build() {
    this.group.clear(); this.parts = []; this.labels = [];
    const W = woodMat(this.wood);
    const bx = (w, h, d, r = 0.006) => new RoundedBoxGeometry(w, h, d, 2, r);
    const X = 0.32;
    for (const s of [-1, 1]) {
      // legs, gently tapered by scaling one end
      const fl = new THREE.Mesh(bx(0.046, 0.56, 0.046), W); fl.position.set(s * X, 0.28, 0.3);
      this.part(fl, [s * 0.9, -0.5, 0.5], s < 0 ? "Solid teak leg" : null);
      const bl = new THREE.Mesh(bx(0.046, 0.42, 0.046), W); bl.position.set(s * X, 0.21, -0.29); bl.rotation.x = 0.08;
      this.part(bl, [s * 0.9, -0.5, -0.5]);
      // side rail
      const sr = new THREE.Mesh(bx(0.034, 0.06, 0.6), W); sr.position.set(s * X, 0.33, 0.005);
      this.part(sr, [s * 1.3, 0, 0], s > 0 ? "Pegged mortise and tenon" : null);
      // pegs that lock each tenon
      for (const z of [0.29, -0.28]) { const pg = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.05, 10), pegMat); pg.rotation.z = Math.PI / 2; pg.position.set(s * (X + 0.003), 0.33, z); this.part(pg, [s * 2.2, 0.2, z > 0 ? 0.6 : -0.6]); }
      // armrest
      const ar = new THREE.Mesh(bx(0.085, 0.03, 0.68, 0.012), W); ar.position.set(s * (X + 0.01), 0.575, 0.0);
      this.part(ar, [s * 0.7, 1.1, 0.1], s > 0 ? "Arm wide enough for chai" : null);
      // back uprights, steam bent and leaning back
      const up = new THREE.Mesh(bx(0.04, 0.42, 0.04), W); up.position.set(s * (X - 0.02), 0.6, -0.36); up.rotation.x = -0.3;
      this.part(up, [s * 0.6, 0.7, -1.1], s < 0 ? "Steam bent back" : null);
    }
    for (const z of [0.3, -0.29]) { const rl = new THREE.Mesh(bx(0.6, 0.06, 0.034), W); rl.position.set(0, 0.33, z); this.part(rl, [0, -0.2, z > 0 ? 1.3 : -1.3]); }
    const top = new THREE.Mesh(bx(0.64, 0.07, 0.036), W); top.position.set(0, 0.795, -0.425); top.rotation.x = -0.3; this.part(top, [0, 1.2, -1]);
    // the cane back panel
    const cane = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.36), caneMat()); cane.position.set(0, 0.6, -0.365); cane.rotation.x = -0.3;
    this.part(cane, [0, 0.55, -1.7], "Hand woven cane");
    // seat: cane deck, or a cushion
    if (this.seat === "cane") {
      const deck = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.58), caneMat()); deck.rotation.x = -Math.PI / 2; deck.position.set(0, 0.36, 0.005);
      this.part(deck, [0, 1.5, 0.2]);
    } else {
      const S = seatMat(this.seat);
      const cu = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.1, 0.6, 4, 0.035), S); cu.position.set(0, 0.41, 0.01);
      this.part(cu, [0, 1.7, 0.35], "Feather wrapped cushion");
      const bc = new THREE.Mesh(new RoundedBoxGeometry(0.54, 0.3, 0.08, 4, 0.03), S); bc.position.set(0, 0.6, -0.31); bc.rotation.x = -0.3;
      this.part(bc, [0, 1.1, 0.9]);
    }
    this.parts.forEach((p) => (p.userData.wood = p.material === W));
  }
  setWood(id) { this.wood = id; const m = woodMat(id); this.parts.forEach((p) => { if (p.userData.wood) p.material = m; }); }
  setSeat(id) { this.seat = id; const t = this.t || 0; this.build(); this.explode(t); }
  /* 0 = assembled, 1 = every part pulled out along its own line */
  explode(t) {
    this.t = t;
    const e = t * t * (3 - 2 * t);
    this.parts.forEach((p) => p.position.copy(p.userData.home).addScaledVector(p.userData.dir, e * 0.28));
  }
}

/* a small stage: soft light, a shadow on the floor, transparent background so the page shows through */
export function stage(canvas, { fov = 32, shadow = true } = {}) {
  const small = matchMedia("(max-width: 860px)").matches;
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  r.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 2));
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.outputColorSpace = THREE.SRGBColorSpace;
  r.shadowMap.enabled = shadow; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.75;
  const cam = new THREE.PerspectiveCamera(fov, 1, 0.05, 30);
  const key = new THREE.DirectionalLight("#fff1de", 2.4); key.position.set(1.6, 3, 2.2); key.castShadow = shadow;
  key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); key.shadow.radius = 6; key.shadow.bias = -0.0005; key.shadow.normalBias = 0.01;
  Object.assign(key.shadow.camera, { left: -1.2, right: 1.2, top: 1.2, bottom: -1.2, near: 0.5, far: 8 });
  scene.add(key, new THREE.HemisphereLight("#ffffff", "#9a8a78", 0.55));
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShadowMaterial({ opacity: 0.2 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.fov = fov * (w / h < 1 ? 1.35 : 1); cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(canvas); size();
  return { renderer: r, scene, cam, size };
}
export { THREE };
