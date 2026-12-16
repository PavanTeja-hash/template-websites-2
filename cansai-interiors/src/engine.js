// Aangan Studio 3D engine: a whole apartment built in code. Four styles, day and night, build-up animation, camera tours.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* ---------------- styles ---------------- */
export const STYLES = {
  scandi: { name: 'Nordic calm', wall: '#f2eee8', accent: '#d6dfdb', floor: '#caa47a', wood: '#d8b98f', fabric: '#e4ded3', fabric2: '#8fa39a', metal: '#222222', cab: '#f0ede7', counter: '#ece9e4', rug: ['#efe9df', '#c9c2b5', '#8fa39a'], art: ['#8fa39a', '#e3c9a8', '#2b2b2b'], pot: '#ebe6de', duvet: '#f4f1ec', books: ['#d9cbb3', '#8fa39a', '#ece6db', '#b9a58a', '#5f6f68'], glow: '#ffd9a0' },
  indian: { name: 'Indian modern', wall: '#f0e4d2', accent: '#b8552f', floor: '#8a5a33', wood: '#6e4527', fabric: '#2f4a6b', fabric2: '#d9a441', metal: '#b8913e', cab: '#2f4a6b', counter: '#e9e1d3', rug: ['#9e2f22', '#2f4a6b', '#e6c27a'], art: ['#b8552f', '#d9a441', '#2f4a6b'], pot: '#b8552f', duvet: '#f3e9da', books: ['#9e2f22', '#d9a441', '#2f4a6b', '#e9dcc5', '#6e4527'], glow: '#ffc27a' },
  japandi: { name: 'Japandi', wall: '#e9e3d9', accent: '#cbc2b3', floor: '#b79e7f', wood: '#5a4535', fabric: '#d8cfc0', fabric2: '#3e3a35', metal: '#3a3633', cab: '#d8cfc1', counter: '#c8c0b2', rug: ['#ddd5c7', '#bfb4a2', '#3e3a35'], art: ['#3e3a35', '#cbc2b3', '#9b7b5c'], pot: '#3e3a35', duvet: '#ede7dd', books: ['#3e3a35', '#cbc2b3', '#9b7b5c', '#e5ddd0', '#6b5d4f'], glow: '#ffe2b8' },
  industrial: { name: 'Urban loft', wall: '#d6d3ce', accent: '#3b3f42', floor: '#6b5a4a', wood: '#4a3a2c', fabric: '#7a4e35', fabric2: '#4e5a5f', metal: '#1c1c1c', cab: '#2e3336', counter: '#a9a9a6', rug: ['#5d5a55', '#8a7a68', '#2d2b28'], art: ['#c2622d', '#2d2b28', '#d6d3ce'], pot: '#2d2b28', duvet: '#cfcac2', books: ['#7a4e35', '#2d2b28', '#c2622d', '#9a958c', '#4e5a5f'], glow: '#ffb86b' },
};
export const ROOMS = {
  overview: { pos: [9.5, 11.5, 12.5], tgt: [0.3, -0.2, 0.4] },
  living: { pos: [-0.55, 1.85, -0.35], tgt: [-3.7, 0.95, -3.3] },
  kitchen: { pos: [5.5, 2.15, -0.25], tgt: [2.4, 0.95, -3.4] },
  bedroom: { pos: [-0.45, 2.0, 3.75], tgt: [-4.2, 0.6, 1.7] },
  study: { pos: [5.55, 2.0, 3.7], tgt: [2.3, 0.85, 0.9] },
  dollhouse: { pos: [-10, 9, 11], tgt: [0, 0.2, 0] },
};
export const HOTSPOTS = [
  { room: 'living', id: 'sofa', pos: [-3.3, 0.85, -3.35], t: 'Three-seat sofa', d: 'Deep seats, removable covers, legs that clear a robot vacuum.' },
  { room: 'living', id: 'lamp', pos: [-5.35, 1.65, -3.45], t: 'Arc floor lamp', d: 'Warm 2700K light for evenings, on a dimmer.' },
  { room: 'living', id: 'shelf', pos: [-5.8, 1.3, -1.0], t: 'Open shelving', d: 'Display and storage in one wall, fixed into the masonry.' },
  { room: 'living', id: 'rug', pos: [-2.2, 0.05, -1.6], t: 'Hand-tufted rug', d: 'Zones the seating area and softens echo.' },
  { room: 'kitchen', id: 'island', pos: [3.4, 1.0, -2.2], t: 'Island with seating', d: 'Prep space, storage below and breakfast for three.' },
  { room: 'kitchen', id: 'pendants', pos: [3.4, 2.05, -2.2], t: 'Pendant lights', d: 'Task light over the island on a separate circuit.' },
  { room: 'kitchen', id: 'counter', pos: [2.2, 0.98, -3.7], t: 'Quartz worktop', d: 'Heat and stain resistant, easy to keep clean.' },
  { room: 'bedroom', id: 'bed', pos: [-4.6, 0.75, 2.0], t: 'Upholstered bed', d: 'Queen size with hydraulic storage underneath.' },
  { room: 'bedroom', id: 'wardrobe', pos: [-2.65, 1.6, 0.35], t: 'Built-in wardrobe', d: 'Floor to ceiling, soft-close shutters, loft above.' },
  { room: 'bedroom', id: 'side', pos: [-5.6, 0.9, 3.25], t: 'Bedside lamp', d: 'Reading light that does not wake your partner.' },
  { room: 'study', id: 'desk', pos: [3.2, 0.8, 0.45], t: 'Work desk', d: 'Cable tray, 75 cm depth for a large monitor.' },
  { room: 'study', id: 'shelves', pos: [0.15, 1.5, 2.6], t: 'Book wall', d: 'Adjustable shelves with hidden brackets.' },
  { room: 'study', id: 'reading', pos: [1.25, 0.8, 3.2], t: 'Reading corner', d: 'A lounge chair and lamp away from the screen.' },
];

/* ---------------- procedural textures ---------------- */
const rand = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}
// grey plank texture; tinted by the material colour so styles can swap wood tone
function planks() {
  return canvasTex(1024, 1024, (g, w, h) => {
    const rows = 8, ph = h / rows;
    for (let r = 0; r < rows; r++) {
      let x = -rand() * 400;
      while (x < w) {
        const len = 300 + rand() * 260, v = 215 + rand() * 40;
        g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, r * ph, len, ph);
        for (let k = 0; k < 26; k++) { const yy = r * ph + rand() * ph; g.strokeStyle = `rgba(80,60,40,${0.04 + rand() * 0.07})`; g.lineWidth = 0.6 + rand() * 1.6; g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + len * .3, yy + (rand() - .5) * 8, x + len * .7, yy + (rand() - .5) * 8, x + len, yy + (rand() - .5) * 4); g.stroke(); }
        g.fillStyle = 'rgba(40,30,20,.35)'; g.fillRect(x, r * ph, 2, ph); x += len;
      }
      g.fillStyle = 'rgba(40,30,20,.3)'; g.fillRect(0, r * ph, w, 2);
    }
  }, [2, 2]);
}
function grain() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = 'rgb(232,232,232)'; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 140; k++) { const y = rand() * h; g.strokeStyle = `rgba(70,50,30,${0.03 + rand() * 0.07})`; g.lineWidth = 0.5 + rand() * 2.2; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * .3, y + (rand() - .5) * 14, w * .7, y + (rand() - .5) * 14, w, y + (rand() - .5) * 6); g.stroke(); }
  }, [1, 1]);
}
function tiles() {
  return canvasTex(512, 512, (g, w, h) => {
    const n = 4, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = 228 + rand() * 18; g.fillStyle = `rgb(${v},${v - 2},${v - 6})`; g.fillRect(i * s, j * s, s, s); }
    g.strokeStyle = 'rgba(120,110,100,.55)'; g.lineWidth = 4; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
  }, [3, 2]);
}
function fabricNoise() {
  return canvasTex(256, 256, (g, w, h) => {
    const d = g.createImageData(w, h);
    for (let i = 0; i < d.data.length; i += 4) { const x = (i / 4) % w, y = Math.floor(i / 4 / w); const v = 200 + ((x + y) % 3 === 0 ? 30 : 0) + rand() * 25; d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.min(255, v); d.data[i + 3] = 255; }
    g.putImageData(d, 0, 0);
  }, [4, 4]);
}
function rugTex(cols) {
  return canvasTex(1024, 768, (g, w, h) => {
    g.fillStyle = cols[0]; g.fillRect(0, 0, w, h);
    g.strokeStyle = cols[1]; g.lineWidth = 26; g.strokeRect(40, 40, w - 80, h - 80);
    g.lineWidth = 8; g.strokeStyle = cols[2]; g.strokeRect(90, 90, w - 180, h - 180);
    g.fillStyle = cols[1];
    for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { const x = 170 + i * 115, y = 170 + j * 105; g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-16, -16, 32, 32); g.restore(); }
    g.fillStyle = cols[2]; for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(170 + i * 115, 170 + j * 105, 6, 0, 7); g.fill(); }
    const d = g.getImageData(0, 0, w, h); for (let i = 0; i < d.data.length; i += 4) { const n = (rand() - .5) * 18; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n; } g.putImageData(d, 0, 0);
  });
}
function artTex(cols, seed) {
  return canvasTex(512, 640, (g, w, h) => {
    g.fillStyle = '#f4f0e8'; g.fillRect(0, 0, w, h);
    if (seed === 0) { g.fillStyle = cols[0]; g.beginPath(); g.arc(w * .42, h * .45, w * .3, 0, 7); g.fill(); g.fillStyle = cols[1]; g.fillRect(w * .48, h * .3, w * .34, h * .5); g.strokeStyle = cols[2]; g.lineWidth = 6; g.beginPath(); g.moveTo(w * .1, h * .82); g.bezierCurveTo(w * .4, h * .6, w * .6, h * .95, w * .9, h * .7); g.stroke(); }
    else if (seed === 1) { for (let i = 0; i < 6; i++) { g.fillStyle = cols[i % 3]; g.beginPath(); g.arc(w / 2, h * .95, w * (.85 - i * .13), Math.PI, 0); g.fill(); } }
    else { g.fillStyle = cols[1]; g.fillRect(0, h * .55, w, h * .45); g.fillStyle = cols[0]; g.beginPath(); g.arc(w * .65, h * .35, w * .14, 0, 7); g.fill(); g.fillStyle = cols[2]; g.beginPath(); g.moveTo(0, h * .62); g.lineTo(w * .35, h * .4); g.lineTo(w * .7, h * .62); g.fill(); }
  });
}

/* ---------------- builder ---------------- */
export function create(canvas, opt = {}) {
  const o = Object.assign({ style: 'scandi', night: false, view: 'overview', orbit: false, quality: 'high', parallax: true, assembled: true }, opt);
  const low = o.quality === 'low';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.snap });
  const prMax = Math.min(devicePixelRatio || 1, low ? 1.25 : 1.75), prMin = Math.min(prMax, low ? 0.8 : 1); let prNow = prMax; renderer.setPixelRatio(prNow);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene();
  const BG_D = o.bg ? new THREE.Color(o.bg) : null, BG_N = o.bg ? new THREE.Color(o.bgNight || '#1c2230') : null; if (BG_D) scene.background = BG_D.clone();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 200);

  // lights
  const hemi = new THREE.HemisphereLight('#fff8ee', '#b9a990', 0.9); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff1dc', 2.6); sun.position.set(-9, 13, 7); sun.castShadow = true;
  sun.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048); const sc = sun.shadow.camera; sc.left = -9; sc.right = 9; sc.top = 9; sc.bottom = -9; sc.near = 1; sc.far = 40; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = 4;
  scene.add(sun); scene.add(sun.target);

  // materials by role, so a style swap is just a colour change
  const plank = planks(), tile = tiles(), fab = fabricNoise(), wgrain = grain();
  const M = {
    floor: new THREE.MeshStandardMaterial({ map: plank, roughness: 0.55, metalness: 0 }),
    tile: new THREE.MeshStandardMaterial({ map: tile, roughness: 0.35 }),
    wall: new THREE.MeshStandardMaterial({ roughness: 0.92 }),
    accent: new THREE.MeshStandardMaterial({ roughness: 0.9 }),
    wood: new THREE.MeshStandardMaterial({ map: wgrain, roughness: 0.5 }),
    fabric: new THREE.MeshStandardMaterial({ map: fab, roughness: 0.95 }),
    fabric2: new THREE.MeshStandardMaterial({ map: fab, roughness: 0.95 }),
    metal: new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.85 }),
    cab: new THREE.MeshStandardMaterial({ roughness: 0.45 }),
    counter: new THREE.MeshPhysicalMaterial({ roughness: 0.18, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
    pot: new THREE.MeshStandardMaterial({ roughness: 0.7 }),
    duvet: new THREE.MeshStandardMaterial({ map: fab, roughness: 1 }),
    leaf: new THREE.MeshStandardMaterial({ color: '#4f6b3a', roughness: 0.6, side: THREE.DoubleSide }),
    leaf2: new THREE.MeshStandardMaterial({ color: '#6c8a4a', roughness: 0.6, side: THREE.DoubleSide }),
    white: new THREE.MeshStandardMaterial({ color: '#f5f3ef', roughness: 0.4 }),
    dark: new THREE.MeshStandardMaterial({ color: '#1d1d1f', roughness: 0.25, metalness: 0.2 }),
    screen: new THREE.MeshStandardMaterial({ color: '#0d1116', emissive: '#3a5a7a', emissiveIntensity: 0.35, roughness: 0.1 }),
    glass: new THREE.MeshStandardMaterial({ color: '#cfe6f2', emissive: '#bfe1f5', emissiveIntensity: 1.1, roughness: 0.05 }),
    shade: new THREE.MeshStandardMaterial({ color: '#f3ead8', emissive: '#ffd9a0', emissiveIntensity: 0.0, roughness: 0.8, side: THREE.DoubleSide }),
    bulb: new THREE.MeshStandardMaterial({ color: '#fff3dc', emissive: '#ffd9a0', emissiveIntensity: 0.2 }),
    base: new THREE.MeshStandardMaterial({ color: '#e9e3d8', roughness: 1 }),
    steel: new THREE.MeshStandardMaterial({ color: '#c9ccd0', roughness: 0.25, metalness: 0.9 }),
    book: new THREE.MeshStandardMaterial({ roughness: 0.7, vertexColors: false }),
  };
  const rugMats = {}; for (const k in STYLES) rugMats[k] = rugTex(STYLES[k].rug);
  const artMats = {}; for (const k in STYLES) artMats[k] = [0, 1, 2].map((i) => artTex(STYLES[k].art, i));
  M.rug = new THREE.MeshStandardMaterial({ map: rugMats[o.style], roughness: 1 });
  M.art = [0, 1, 2].map((i) => new THREE.MeshStandardMaterial({ map: artMats[o.style][i], roughness: 0.9 }));

  const world = new THREE.Group(); scene.add(world);
  const pieces = []; // things that drop in during the build-up
  const lamps = []; // point lights that come on at night
  const RB = (w, h, d, r = 0.03, s = 3) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
  function mesh(geo, mat, x, y, z, parent = world, sh = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = sh; m.receiveShadow = true; parent.add(m); return m; }
  function piece(x, y, z, ry = 0, delay = 0, kind = 'drop') { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; world.add(g); pieces.push({ g, delay, kind, home: g.position.clone() }); return g; }

  /* shell */
  const H = 2.7, T = 0.14;
  const floorL = mesh(new THREE.BoxGeometry(12, 0.12, 8), M.floor, 0, -0.06, 0, world, false);
  plank.repeat.set(3, 2);
  const kitchenFloor = mesh(new THREE.BoxGeometry(5.86, 0.01, 3.86), M.tile, 3, 0.006, -2, world, false);
  const base = mesh(new THREE.BoxGeometry(12.6, 0.5, 8.6), M.base, 0, -0.37, 0, world, false); base.castShadow = false;
  const walls = [];
  function wall(x1, z1, x2, z2, h = H, mat = M.wall, holes = []) {
    // a straight wall, with rectangular openings (doors, windows) cut by splitting into boxes
    const len = Math.hypot(x2 - x1, z2 - z1), ang = Math.atan2(z2 - z1, x2 - x1), g = new THREE.Group();
    g.position.set(x1, 0, z1); g.rotation.y = -ang; world.add(g);
    const segs = []; let a = 0;
    holes.sort((p, q) => p.a - q.a).forEach((hh) => { if (hh.a > a) segs.push([a, hh.a, 0, h]); if (hh.bottom > 0) segs.push([hh.a, hh.b, 0, hh.bottom]); if (hh.top < h) segs.push([hh.a, hh.b, hh.top, h]); a = hh.b; });
    if (a < len) segs.push([a, len, 0, h]);
    segs.forEach(([s, e, y0, y1]) => mesh(new THREE.BoxGeometry(e - s, y1 - y0, T), mat, (s + e) / 2, (y0 + y1) / 2, 0, g));
    holes.filter((hh) => hh.win).forEach((hh) => {
      const w = hh.b - hh.a, hgt = hh.top - hh.bottom, cx = (hh.a + hh.b) / 2, cy = (hh.bottom + hh.top) / 2;
      mesh(new THREE.BoxGeometry(w, hgt, 0.02), M.glass, cx, cy, 0, g, false);
      [[w + 0.08, 0.06, 0, hgt / 2], [w + 0.08, 0.06, 0, -hgt / 2], [0.06, hgt, -w / 2, 0], [0.06, hgt, w / 2, 0], [0.04, hgt, 0, 0]].forEach(([fw, fh, dx, dy]) => mesh(new THREE.BoxGeometry(fw, fh, 0.12), M.metal, cx + dx, cy + dy, 0, g));
      mesh(new THREE.BoxGeometry(w + 0.2, 0.04, 0.26), M.white, cx, hh.bottom - 0.02, 0.06, g);
    });
    walls.push({ g, h }); return g;
  }
  // outer walls: back and left full height, front and right cut low so we can look in
  wall(-6, -4, 6, -4, H, M.wall, [{ a: 9.0, b: 10.2, bottom: 1.45, top: 2.3, win: true }]);
  wall(-6, 4, -6, -4, H, M.wall, [{ a: 5.0, b: 6.6, bottom: 0.5, top: 2.25, win: true }]);
  wall(-6, 4, 6, 4, 0.18); wall(6, 4, 6, -4, 0.18);
  // inside walls
  wall(-6, 0, 0, 0, H, M.wall, [{ a: 4.4, b: 5.4, bottom: 0, top: 2.1 }]);
  wall(0, 0, 6, 0, H, M.wall, [{ a: 0.6, b: 1.6, bottom: 0, top: 2.1 }]);
  wall(0, 4, 0, 0, H, M.accent);
  // a tall accent panel behind the sofa and the bed
  mesh(new THREE.BoxGeometry(3.4, 2.4, 0.03), M.accent, -3.3, 1.2, -3.92);
  mesh(new THREE.BoxGeometry(0.03, 2.4, 2.6), M.accent, -5.92, 1.2, 2.0);
  // skirting
  [[0, -3.92, 12, 0], [-5.92, 0, 8, 1]].forEach(([x, z, l, r]) => { const s = mesh(new THREE.BoxGeometry(l, 0.08, 0.02), M.white, x, 0.04, z); s.rotation.y = r ? Math.PI / 2 : 0; });

  /* furniture */
  function sofa(x, z, ry, d) {
    const g = piece(x, 0, z, ry, d);
    mesh(RB(2.3, 0.22, 0.95, 0.05), M.fabric, 0, 0.3, 0, g);
    [-0.55, 0.55].forEach((sx) => mesh(RB(1.08, 0.16, 0.8, 0.07, 4), M.fabric, sx, 0.49, 0.06, g));
    [-0.55, 0.55].forEach((sx) => { const b = mesh(RB(1.06, 0.48, 0.2, 0.08, 4), M.fabric, sx, 0.78, -0.33, g); b.rotation.x = -0.12; });
    [-1.08, 1.08].forEach((sx) => mesh(RB(0.18, 0.56, 0.95, 0.07, 4), M.fabric, sx, 0.47, 0, g));
    [[-1.05, -0.38], [1.05, -0.38], [-1.05, 0.38], [1.05, 0.38]].forEach(([lx, lz]) => mesh(new THREE.CylinderGeometry(0.025, 0.018, 0.2, 10), M.wood, lx, 0.1, lz, g));
    [[-0.75, 0.3], [0.8, -0.25]].forEach(([cx, rr], i) => { const c = mesh(RB(0.42, 0.42, 0.13, 0.06, 4), i ? M.fabric2 : M.accent, cx, 0.77, -0.15, g); c.rotation.set(-0.25, rr, 0); });
    return g;
  }
  function armchair(x, z, ry, d) {
    const g = piece(x, 0, z, ry, d);
    mesh(RB(0.82, 0.2, 0.8, 0.06), M.fabric2, 0, 0.32, 0, g); mesh(RB(0.7, 0.14, 0.66, 0.06, 4), M.fabric2, 0, 0.47, 0.04, g);
    const b = mesh(RB(0.8, 0.55, 0.16, 0.07, 4), M.fabric2, 0, 0.72, -0.33, g); b.rotation.x = -0.15;
    [[-0.34, -0.32], [0.34, -0.32], [-0.34, 0.32], [0.34, 0.32]].forEach(([lx, lz]) => { const l = mesh(new THREE.CylinderGeometry(0.022, 0.015, 0.24, 8), M.wood, lx, 0.12, lz, g); l.rotation.z = lx > 0 ? -0.12 : 0.12; });
    return g;
  }
  function table(x, z, w, dd, h, d, round, mat = M.wood) {
    const g = piece(x, 0, z, 0, d);
    if (round) { mesh(new THREE.CylinderGeometry(w / 2, w / 2, 0.05, 48), mat, 0, h, 0, g); mesh(new THREE.CylinderGeometry(0.05, 0.08, h, 16), M.metal, 0, h / 2, 0, g); mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.03, 32), M.metal, 0, 0.015, 0, g); }
    else { mesh(RB(w, 0.05, dd, 0.015), mat, 0, h, 0, g); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => mesh(new THREE.BoxGeometry(0.045, h, 0.045), M.metal, sx * (w / 2 - 0.08), h / 2, sz * (dd / 2 - 0.08), g)); }
    return g;
  }
  function plant(x, z, s, d, tall) {
    const g = piece(x, 0, z, rand() * 6, d);
    const pot = new THREE.LatheGeometry([[0, 0], [0.13 * s, 0], [0.17 * s, 0.05 * s], [0.19 * s, 0.32 * s], [0.18 * s, 0.34 * s], [0, 0.34 * s]].map((p) => new THREE.Vector2(p[0], p[1])), 28);
    mesh(pot, M.pot, 0, 0, 0, g);
    const leaf = new THREE.SphereGeometry(1, 10, 8);
    const n = tall ? 16 : 11;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rand(), r = 0.05 + rand() * 0.12, hgt = (tall ? 0.6 : 0.35) * s + rand() * (tall ? 0.9 : 0.35) * s;
      const stem = mesh(new THREE.CylinderGeometry(0.006, 0.008, hgt, 5), M.leaf, Math.cos(a) * r * 0.5, 0.3 * s + hgt / 2, Math.sin(a) * r * 0.5, g, false);
      stem.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35);
      const l = mesh(leaf, i % 2 ? M.leaf : M.leaf2, Math.cos(a) * (r + 0.12 * s), 0.3 * s + hgt, Math.sin(a) * (r + 0.12 * s), g);
      l.scale.set(0.16 * s, 0.025 * s, 0.07 * s); l.rotation.set(0.3, -a, 0.5 + rand() * 0.4);
    }
    return g;
  }
  function floorLamp(x, z, d, glowAt) {
    const g = piece(x, 0, z, 0, d);
    mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.03, 32), M.metal, 0, 0.015, 0, g);
    mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.45, 8), M.metal, 0, 0.74, 0, g);
    const sh = mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.3, 32, 1, true), M.shade, 0, 1.55, 0, g);
    lamp(g, 0, 1.45, 0, 1.4, 4);
    return g;
  }
  function lamp(parent, x, y, z, i, dist) {
    if (!low) { const L = new THREE.PointLight(STYLES[o.style].glow, 0, dist, 2); L.position.set(x, y, z); parent.add(L); lamps.push({ L, i }); }
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), M.bulb); b.position.set(x, y + 0.04, z); parent.add(b);
  }
  const bookMats = [];
  function bookMat(i) { if (!bookMats[i]) { const m = new THREE.MeshStandardMaterial({ color: STYLES[o.style].books[i % STYLES[o.style].books.length], roughness: 0.75 }); m.userData.book = true; m.userData.bi = i; bookMats[i] = m; } return bookMats[i]; }
  function books(g, x0, y, z, width, depth, dir = 1) {
    const cols = STYLES[o.style].books; let x = x0;
    while (x < x0 + width - 0.05) {
      const w = 0.025 + rand() * 0.035, h = 0.18 + rand() * 0.12, m = bookMat(Math.floor(rand() * cols.length));
      const b = mesh(new THREE.BoxGeometry(w, h, depth * (0.75 + rand() * 0.2)), m, x + w / 2, y + h / 2, z, g);
      if (rand() < 0.12) { b.rotation.z = 0.25 * dir; b.position.x += 0.03; }
      x += w + 0.004;
      if (rand() < 0.08) x += 0.12;
    }
  }
  function shelfUnit(x, z, ry, w, h, d) {
    const g = piece(x, 0, z, ry, d);
    const n = 5; for (let i = 0; i < n; i++) { mesh(new THREE.BoxGeometry(w, 0.03, 0.3), M.wood, 0, 0.35 + i * ((h - 0.4) / (n - 1)), 0, g); if (i < n - 1) books(g, -w / 2 + 0.06, 0.365 + i * ((h - 0.4) / (n - 1)), 0, w * (0.5 + rand() * 0.4), 0.22); }
    [-w / 2, w / 2].forEach((sx) => mesh(new THREE.BoxGeometry(0.03, h, 0.3), M.wood, sx, h / 2, 0, g));
    return g;
  }
  function art(x, y, z, ry, w, h, i, d) {
    const g = piece(x, y, z, ry, d, 'fade');
    mesh(new THREE.BoxGeometry(w + 0.06, h + 0.06, 0.035), M.wood, 0, 0, 0, g);
    mesh(new THREE.PlaneGeometry(w, h), M.art[i], 0, 0, 0.019, g, false);
    return g;
  }

  // living
  const rugL = piece(-3.3, 0.006, -2.05, 0, 0.35); mesh(new THREE.BoxGeometry(3.2, 0.012, 2.3), M.rug, 0, 0, 0, rugL, false);
  sofa(-3.3, -3.32, 0, 0.5);
  armchair(-5.15, -1.55, Math.PI / 2 - 0.45, 0.62);
  const ct = table(-3.3, -2.05, 1.0, 0, 0.36, 0.7, true);
  const vase = mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.22, 20), M.pot, 0.2, 0.49, 0.05, ct); mesh(RB(0.28, 0.04, 0.2, 0.01), M.fabric2, -0.18, 0.4, -0.05, ct);
  floorLamp(-5.35, -3.45, 0.78);
  plant(-0.7, -3.5, 1.15, 0.84, true);
  shelfUnit(-5.82, -0.95, Math.PI / 2, 1.5, 2.0, 0.7);
  art(-3.9, 1.72, -3.88, 0, 0.62, 0.8, 0, 1.0); art(-2.95, 1.6, -3.88, 0, 0.5, 0.62, 1, 1.05);
  // tv console on the partition wall
  const tv = piece(-3.3, 0, -0.32, Math.PI, 0.66);
  mesh(RB(1.9, 0.42, 0.42, 0.02), M.wood, 0, 0.32, 0, tv); mesh(new THREE.BoxGeometry(1.25, 0.72, 0.04), M.dark, 0, 1.28, 0.16, tv); mesh(new THREE.PlaneGeometry(1.2, 0.67), M.screen, 0, 1.28, 0.181, tv);
  [-0.6, 0.6].forEach((sx) => mesh(new THREE.BoxGeometry(0.03, 0.12, 0.03), M.metal, sx, 0.06, 0.15, tv));

  // kitchen
  const run = piece(3.5, 0, -3.62, 0, 0.5);
  mesh(RB(4.6, 0.86, 0.6, 0.01), M.cab, 0, 0.43, 0, run); mesh(RB(4.66, 0.04, 0.64, 0.01), M.counter, 0, 0.88, 0.02, run);
  for (let i = 0; i < 8; i++) mesh(new THREE.BoxGeometry(0.005, 0.8, 0.005), M.dark, -2.3 + (i + 1) * 0.575, 0.43, 0.302, run);
  for (let i = 0; i < 8; i++) mesh(new THREE.BoxGeometry(0.22, 0.015, 0.02), M.metal, -2.3 + (i + 0.5) * 0.575, 0.78, 0.31, run);
  mesh(new THREE.BoxGeometry(0.6, 0.02, 0.42), M.steel, 0.1, 0.9, 0.02, run); // sink
  const tap = mesh(new THREE.TorusGeometry(0.12, 0.012, 8, 20, Math.PI), M.metal, 0.1, 1.02, -0.18, run); tap.rotation.y = Math.PI / 2;
  mesh(new THREE.BoxGeometry(0.6, 0.012, 0.5), M.dark, -1.3, 0.905, 0.03, run); // hob
  [[-1.45, -0.08], [-1.15, -0.08], [-1.45, 0.12], [-1.15, 0.12]].forEach(([hx, hz]) => mesh(new THREE.TorusGeometry(0.07, 0.006, 6, 24), M.steel, hx, 0.913, hz, run).rotation.x = Math.PI / 2);
  [[-1.45, 0.75], [1.45, 0.75]].forEach(([ux, uw]) => { mesh(RB(1.55, uw, 0.36, 0.01), M.cab, ux, 1.95, -0.12, run); });
  mesh(RB(0.8, 0.5, 0.5, 0.02), M.steel, -1.3, 2.05, -0.05, run); // hood
  const fridge = piece(0.55, 0, -3.6, 0, 0.6); mesh(RB(0.8, 2.2, 0.66, 0.03), M.cab, 0, 1.1, 0, fridge); mesh(new THREE.BoxGeometry(0.02, 0.9, 0.03), M.metal, 0.3, 1.25, 0.34, fridge);
  const island = piece(3.4, 0, -2.15, 0, 0.7);
  mesh(RB(2.4, 0.86, 0.9, 0.01), M.cab, 0, 0.43, 0, island); mesh(RB(2.6, 0.05, 1.05, 0.015), M.counter, 0, 0.885, 0.05, island);
  const fruit = new THREE.MeshStandardMaterial({ color: '#e0812f', roughness: 0.5 }); const bowl = mesh(new THREE.SphereGeometry(0.16, 24, 12, 0, 6.3, Math.PI / 2, Math.PI / 2), M.pot, -0.6, 1.07, 0, island);
  [[-0.65, 0.02], [-0.55, -0.04], [-0.6, 0.08]].forEach(([fx, fz]) => mesh(new THREE.SphereGeometry(0.05, 14, 10), fruit, fx, 0.96, fz, island));
  [-0.75, 0, 0.75].forEach((sx, i) => { const s = piece(3.4 + sx, 0, -1.35, 0, 0.8 + i * 0.05); mesh(new THREE.CylinderGeometry(0.19, 0.18, 0.06, 28), M.fabric, 0, 0.66, 0, s); [0, 1, 2, 3].forEach((k) => { const l = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.66, 6), M.metal, Math.cos(k * 1.57 + .78) * 0.13, 0.33, Math.sin(k * 1.57 + .78) * 0.13, s); l.rotation.set(Math.sin(k * 1.57 + .78) * 0.12, 0, -Math.cos(k * 1.57 + .78) * 0.12); }); mesh(new THREE.TorusGeometry(0.13, 0.008, 6, 24), M.metal, 0, 0.25, 0, s).rotation.x = Math.PI / 2; });
  [-0.8, 0, 0.8].forEach((px, i) => { const p = piece(3.4 + px, 0, -2.15, 0, 1.0 + i * 0.06, 'fade'); mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.75, 4), M.dark, 0, 2.32, 0, p, false); const sh = mesh(new THREE.SphereGeometry(0.17, 28, 14, 0, 6.3, 0, Math.PI / 2), M.metal, 0, 1.85, 0, p); sh.material = M.metal; mesh(new THREE.CircleGeometry(0.165, 28), M.shade, 0, 1.851, 0, p, false).rotation.x = Math.PI / 2; lamp(p, 0, 1.78, 0, 1.1, 3.2); });
  plant(0.35, -0.4, 1.25, 0.9, true);

  // bedroom
  const rugB = piece(-4.35, 0.006, 2.0, 0, 0.35); mesh(new THREE.BoxGeometry(2.9, 0.012, 2.6), M.rug, 0, 0, 0, rugB, false);
  const bed = piece(-4.75, 0, 2.0, Math.PI / 2, 0.5);
  mesh(RB(1.75, 0.34, 2.15, 0.05), M.wood, 0, 0.22, 0, bed); mesh(RB(1.65, 0.24, 2.0, 0.08, 4), M.white, 0, 0.5, 0.02, bed);
  mesh(RB(1.95, 1.1, 0.14, 0.06, 4), M.fabric, 0, 0.75, -1.08, bed);
  const duv = mesh(RB(1.72, 0.1, 1.4, 0.05, 4), M.duvet, 0, 0.66, 0.35, bed); mesh(RB(1.74, 0.06, 0.45, 0.03, 4), M.fabric2, 0, 0.69, 0.8, bed);
  [-0.42, 0.42].forEach((px) => { const p = mesh(RB(0.62, 0.16, 0.36, 0.08, 4), M.white, px, 0.74, -0.75, bed); p.rotation.x = -0.4; });
  [-0.35, 0.35].forEach((px, i) => { const p = mesh(RB(0.42, 0.13, 0.3, 0.06, 4), i ? M.accent : M.fabric2, px, 0.78, -0.55, bed); p.rotation.x = -0.25; });
  [[-5.55, 0.82], [-5.55, 3.18]].forEach(([sx, sz], i) => { const s = piece(sx, 0, sz, 0, 0.62 + i * 0.05); mesh(RB(0.48, 0.5, 0.42, 0.02), M.wood, 0, 0.25, 0, s); mesh(new THREE.BoxGeometry(0.2, 0.01, 0.01), M.metal, 0, 0.36, 0.215, s); const lb = mesh(new THREE.SphereGeometry(0.07, 16, 10), M.pot, 0, 0.57, 0, s); mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.17, 24, 1, true), M.shade, 0, 0.72, 0, s); lamp(s, 0, 0.68, 0, 0.9, 2.5); });
  const ward = piece(-2.65, 0, 0.38, 0, 0.7);
  mesh(RB(1.5, 2.45, 0.6, 0.01), M.cab, 0, 1.225, 0, ward); mesh(new THREE.BoxGeometry(0.004, 2.35, 0.01), M.dark, 0, 1.225, 0.302, ward);
  [-0.06, 0.06].forEach((hx) => mesh(new THREE.BoxGeometry(0.015, 0.4, 0.02), M.metal, hx, 1.2, 0.31, ward));
  const bench = piece(-3.35, 0, 2.0, Math.PI / 2, 0.75); mesh(RB(1.3, 0.12, 0.4, 0.04, 4), M.fabric2, 0, 0.44, 0, bench); [-0.55, 0.55].forEach((bx) => mesh(new THREE.BoxGeometry(0.04, 0.38, 0.36), M.wood, bx, 0.19, 0, bench));
  art(-5.88, 1.75, 2.0, Math.PI / 2, 1.1, 0.7, 2, 1.0);
  plant(-0.6, 3.5, 1.0, 0.9, false);

  // study
  const rugS = piece(3.0, 0.006, 2.2, 0, 0.35); mesh(new THREE.BoxGeometry(2.6, 0.012, 2.0), M.rug, 0, 0, 0, rugS, false);
  const desk = piece(3.2, 0, 0.47, 0, 0.5);
  mesh(RB(1.6, 0.04, 0.7, 0.012), M.wood, 0, 0.75, 0, desk); [-0.74, 0.74].forEach((dx) => mesh(new THREE.BoxGeometry(0.05, 0.75, 0.62), M.metal, dx, 0.375, 0, desk));
  mesh(new THREE.BoxGeometry(0.75, 0.42, 0.03), M.dark, 0, 1.12, -0.18, desk); mesh(new THREE.PlaneGeometry(0.71, 0.38), M.screen, 0, 1.12, -0.164, desk);
  mesh(new THREE.BoxGeometry(0.06, 0.18, 0.06), M.metal, 0, 0.86, -0.2, desk); mesh(new THREE.BoxGeometry(0.42, 0.012, 0.14), M.white, 0, 0.776, 0.12, desk);
  const dl = new THREE.Group(); dl.position.set(0.6, 0.77, -0.15); desk.add(dl); mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.02, 20), M.metal, 0, 0, 0, dl); const arm = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 6), M.metal, -0.05, 0.2, 0, dl); arm.rotation.z = 0.3; mesh(new THREE.ConeGeometry(0.07, 0.11, 20, 1, true), M.metal, -0.13, 0.4, 0, dl).rotation.z = 0.9; lamp(dl, -0.15, 0.36, 0, 0.6, 2);
  const chair = piece(3.2, 0, 1.15, Math.PI, 0.62);
  mesh(RB(0.5, 0.08, 0.48, 0.03), M.fabric2, 0, 0.47, 0, chair); const cb = mesh(RB(0.48, 0.5, 0.06, 0.03), M.fabric2, 0, 0.8, -0.24, chair); cb.rotation.x = -0.12;
  mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.38, 8), M.metal, 0, 0.24, 0, chair);
  for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2, s = mesh(new THREE.BoxGeometry(0.3, 0.025, 0.04), M.metal, Math.cos(a) * 0.15, 0.04, Math.sin(a) * 0.15, chair); s.rotation.y = -a; }
  shelfUnit(0.2, 2.6, Math.PI / 2, 1.8, 2.3, 0.7);
  const lounge = armchair(1.3, 3.25, Math.PI * 0.75, 0.75);
  floorLamp(0.55, 3.55, 0.84);
  plant(5.45, 0.45, 1.15, 0.9, true);
  art(3.2, 1.75, 0.09, 0, 0.9, 0.55, 1, 1.05);

  /* ---------------- style / mood ---------------- */
  let cur = o.style; const colorTargets = {};
  const roleColor = (s) => ({ wall: s.wall, accent: s.accent, floor: s.floor, wood: s.wood, fabric: s.fabric, fabric2: s.fabric2, metal: s.metal, cab: s.cab, counter: s.counter, pot: s.pot, duvet: s.duvet });
  const setRole = (k, hex) => { M[k].color.set(hex); };
  function applyStyleNow(name) { const s = STYLES[name]; Object.entries(roleColor(s)).forEach(([k, v]) => setRole(k, v)); M.rug.map = rugMats[name]; M.art.forEach((m, i) => (m.map = artMats[name][i])); M.rug.needsUpdate = true; M.art.forEach((m) => (m.needsUpdate = true)); world.traverse((m) => { if (m.material && m.material.userData && m.material.userData.book) m.material.color.set(s.books[m.material.userData.bi % s.books.length]); }); lamps.forEach(({ L }) => L.color.set(s.glow)); cur = name; }
  applyStyleNow(cur);
  let styleAnim = null;
  function setStyle(name, dur = 1.1) {
    if (!STYLES[name] || name === cur) return;
    const s = STYLES[name], from = {}, to = roleColor(s);
    for (const k in to) from[k] = M[k].color.clone();
    styleAnim = { t: 0, dur, from, to: Object.fromEntries(Object.entries(to).map(([k, v]) => [k, new THREE.Color(v)])), name, swapped: false };
    pulse = 1; // a soft ripple through the pieces
  }
  // custom overrides from the planner
  function setRoleColor(role, hex) { if (M[role]) { styleAnim = null; const f = M[role].color.clone(), t = new THREE.Color(hex); colorTween.push({ m: M[role], f, t, k: 0 }); } }
  const colorTween = [];
  let nightK = o.night ? 1 : 0, nightT = nightK;
  function setNight(v) { nightT = v ? 1 : 0; }
  let mood = 0.5; function setWarmth(v) { mood = v; force = 2; }

  /* ---------------- camera ---------------- */
  const camPos = new THREE.Vector3(...ROOMS[o.view].pos), camTgt = new THREE.Vector3(...ROOMS[o.view].tgt);
  const wantPos = camPos.clone(), wantTgt = camTgt.clone();
  camera.position.copy(camPos); camera.lookAt(camTgt);
  let controls = null;
  if (o.orbit) {
    controls = new OrbitControls(camera, canvas); controls.enableDamping = true; controls.dampingFactor = 0.07; controls.target.copy(camTgt);
    controls.minDistance = 1.2; controls.maxDistance = 26; controls.maxPolarAngle = Math.PI * 0.46; controls.enablePan = false; controls.rotateSpeed = 0.6;
    controls.autoRotate = !!o.autoRotate; controls.autoRotateSpeed = 0.5; controls.addEventListener('start', () => { flying = 0; });
  }
  let lift = 0;
  function flyTo(name, instant) { lift = 1; const r = typeof name === 'string' ? ROOMS[name] : name; wantPos.set(...r.pos); wantTgt.set(...r.tgt); if (instant) { camPos.copy(wantPos); camTgt.copy(wantTgt); } if (controls) { flying = 1; } }
  let flying = 0;
  // scroll-driven path through a list of presets, t from 0 to 1
  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
  function pathAt(list, t) { lift = 0;
    const n = list.length - 1, f = Math.min(n - 1e-6, Math.max(0, t * n)), i = Math.floor(f), k = f - i, e = k * k * (3 - 2 * k);
    const A = ROOMS[list[i]], B = ROOMS[list[i + 1]];
    // arc upwards between rooms so the camera lifts over the walls
    tmpA.set(...A.pos).lerp(tmpB.set(...B.pos), e); tmpA.y += Math.sin(e * Math.PI) * (A === ROOMS.overview || B === ROOMS.overview ? 0 : 3.2);
    wantPos.copy(tmpA); wantTgt.set(...A.tgt).lerp(tmpB.set(...B.tgt), e);
  }
  const pointer = new THREE.Vector2(); let pTarget = new THREE.Vector2();
  if (o.parallax) addEventListener('pointermove', (e) => { pTarget.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); }, { passive: true });

  /* ---------------- fewer draw calls: merge meshes per container and material ---------------- */
  const _inv = new THREE.Matrix4(), _m = new THREE.Matrix4();
  function mergeIn(root) {
    root.updateMatrixWorld(true); _inv.copy(root.matrixWorld).invert();
    const groups = new Map();
    root.traverse((m) => { if (!m.isMesh || Array.isArray(m.material) || !m.visible) return; let a = m.parent, ok = true; while (a && a !== root) { if (!a.visible) ok = false; a = a.parent; } if (!ok) return; const k = m.material.uuid + (m.castShadow ? 1 : 0) + (m.receiveShadow ? 1 : 0); (groups.get(k) || groups.set(k, []).get(k)).push(m); });
    groups.forEach((list) => {
      if (list.length < 2) return;
      const geos = list.map((m) => { let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); for (const n in g.attributes) if (n !== 'position' && n !== 'normal' && n !== 'uv') g.deleteAttribute(n); g.clearGroups(); g.morphAttributes = {}; _m.multiplyMatrices(_inv, m.matrixWorld); g.applyMatrix4(_m); return g; });
      if (geos.some((g) => !g.attributes.uv || !g.attributes.normal)) return;
      const merged = mergeGeometries(geos, false); geos.forEach((g) => g.dispose()); if (!merged) return;
      const mm = new THREE.Mesh(merged, list[0].material); mm.castShadow = list[0].castShadow; mm.receiveShadow = list[0].receiveShadow; root.add(mm);
      list.forEach((m) => { m.parent.remove(m); });
    });
  }
  pieces.forEach((p) => mergeIn(p.g)); walls.forEach((w) => mergeIn(w.g));

  /* ---------------- build-up animation ---------------- */
  let buildT = o.assembled ? 99 : -1, building = false;
  function hidePieces() { walls.forEach((w) => (w.g.scale.y = 0.001)); floorL.scale.set(0.001, 1, 0.001); kitchenFloor.visible = false; pieces.forEach((p) => { p.g.visible = false; }); }
  if (!o.assembled) hidePieces();
  function assemble() { buildT = 0; building = true; return new Promise((r) => (buildDone = r)); }
  let buildDone = null;
  const easeOutBack = (x, s = 1.6) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
  const easeOut = (x) => 1 - Math.pow(1 - x, 3);
  let pulse = 0;
  function stepBuild(dt) {
    if (buildT > 50) return; buildT += dt;
    const t = buildT;
    const f = easeOut(Math.min(1, t / 0.7)); floorL.scale.set(Math.max(0.001, f), 1, Math.max(0.001, f)); base.scale.set(Math.max(0.001, f), 1, Math.max(0.001, f));
    kitchenFloor.visible = t > 0.6;
    walls.forEach((w, i) => { const k = Math.min(1, Math.max(0, (t - 0.45 - i * 0.07) / 0.6)); w.g.scale.y = Math.max(0.001, easeOutBack(k, 1.2)); });
    pieces.forEach((p) => {
      const k = Math.min(1, Math.max(0, (t - 0.9 - p.delay * 1.6) / 0.55));
      p.g.visible = k > 0;
      if (p.kind === 'fade') { p.g.scale.setScalar(Math.max(0.001, easeOutBack(k, 2))); }
      else { p.g.position.y = p.home.y + (1 - easeOut(k)) * 2.6; const sq = k < 1 ? 1 + Math.sin(k * Math.PI) * 0.08 : 1; p.g.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); }
    });
    if (t > 3.6 && building) { building = false; buildT = 99; walls.forEach((w) => (w.g.scale.y = 1)); pieces.forEach((p) => { p.g.visible = true; p.g.position.copy(p.home); p.g.scale.set(1, 1, 1); }); buildDone && buildDone(); }
  }

  /* ---------------- loop ---------------- */
  let fAvg = 0.016, fN = 0, lastKey = '', force = 3, w = 0, h = 0, running = true, visible = true, raf = 0, last = performance.now(), frameCbs = [];
  function resize() { const r = canvas.getBoundingClientRect(); if (r.width === w && r.height === h) return; w = r.width; h = r.height; renderer.setSize(w, h, false); camera.aspect = w / Math.max(1, h); camera.fov = camera.aspect < 0.8 ? 52 : camera.aspect < 1.2 ? 44 : 36; camera.updateProjectionMatrix(); }
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible && running && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }, { rootMargin: '100px' }); io.observe(canvas);
  const SKY_D = new THREE.Color('#cfe6f2'), SKY_N = new THREE.Color('#1b2a44'), HEMI_D = new THREE.Color('#fff8ee'), HEMI_N = new THREE.Color('#6d7aa0'), SUN_D = new THREE.Color('#fff1dc'), SUN_N = new THREE.Color('#9fb2e0');
  const tc = new THREE.Color();
  function loop(now) {
    raf = 0; if (!running || !visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    resize(); stepBuild(dt);
    if (styleAnim) { styleAnim.t += dt; const k = Math.min(1, styleAnim.t / styleAnim.dur), e = k * k * (3 - 2 * k); for (const r in styleAnim.to) M[r].color.copy(styleAnim.from[r]).lerp(styleAnim.to[r], e); if (k > 0.5 && !styleAnim.swapped) { styleAnim.swapped = true; const nm = styleAnim.name; M.rug.map = rugMats[nm]; M.art.forEach((m, i) => (m.map = artMats[nm][i])); M.rug.needsUpdate = true; M.art.forEach((m) => (m.needsUpdate = true)); const s = STYLES[nm]; world.traverse((m) => { if (m.material && m.material.userData && m.material.userData.book) m.material.color.set(s.books[m.material.userData.bi % s.books.length]); }); lamps.forEach(({ L }) => L.color.set(s.glow)); cur = nm; } if (k >= 1) styleAnim = null; }
    for (let i = colorTween.length - 1; i >= 0; i--) { const c = colorTween[i]; c.k = Math.min(1, c.k + dt / 0.7); c.m.color.copy(c.f).lerp(c.t, c.k * c.k * (3 - 2 * c.k)); if (c.k >= 1) colorTween.splice(i, 1); }
    if (pulse > 0) { pulse = Math.max(0, pulse - dt * 1.1); pieces.forEach((p, i) => { if (p.kind !== 'fade' && buildT > 50) { const ph = Math.max(0, Math.sin((1 - pulse) * Math.PI * 2 - i * 0.18)); p.g.position.y = p.home.y + ph * pulse * 0.12; } }); if (pulse === 0) pieces.forEach((p) => buildT > 50 && p.kind !== 'fade' && (p.g.position.y = p.home.y)); }
    // day and night
    nightK += (nightT - nightK) * Math.min(1, dt * 2.2); const n = nightK;
    hemi.color.copy(HEMI_D).lerp(HEMI_N, n); hemi.intensity = 0.9 - n * 0.68; sun.color.copy(SUN_D).lerp(SUN_N, n); sun.intensity = 2.6 - n * 2.35;
    M.glass.emissive.copy(SKY_D).lerp(SKY_N, n); M.glass.color.copy(M.glass.emissive); M.glass.emissiveIntensity = 1.1 - n * 0.6;
    M.shade.emissiveIntensity = n * 1.4; M.bulb.emissiveIntensity = 0.2 + n * 3; M.screen.emissiveIntensity = 0.35 + n * 0.5;
    lamps.forEach(({ L, i }) => (L.intensity = n * i * (0.7 + mood * 0.6)));
    scene.environmentIntensity = 0.55 - n * 0.4; if (BG_D) scene.background.copy(BG_D).lerp(BG_N, n); renderer.toneMappingExposure = 1.05 + n * 0.12 + (mood - 0.5) * 0.15;
    // camera
    pointer.lerp(pTarget, Math.min(1, dt * 3));
    if (controls) {
      if (flying > 0) { const k = Math.min(1, dt * 3.2); camera.position.lerp(wantPos, k); controls.target.lerp(wantTgt, k); if (camera.position.distanceTo(wantPos) < 0.03 && controls.target.distanceTo(wantTgt) < 0.03) flying = 0; }
      controls.update();
    } else {
      const k = Math.min(1, dt * 3.2); camPos.lerp(wantPos, k); camTgt.lerp(wantTgt, k);
      const d = camPos.distanceTo(camTgt), px = o.parallax ? 0.035 * d : 0, rem = camPos.distanceTo(wantPos), up = lift ? Math.min(3.6, rem * 0.55) : 0;
      if (rem < 0.02) lift = 0;
      camera.position.set(camPos.x + pointer.x * px, camPos.y + up - pointer.y * px * 0.5, camPos.z); camera.lookAt(camTgt);
    }
    const key = camera.position.x.toFixed(4) + camera.position.y.toFixed(4) + camera.position.z.toFixed(4) + camera.quaternion.x.toFixed(5) + camera.quaternion.y.toFixed(5) + camera.quaternion.w.toFixed(5) + w + 'x' + h;
    const busy = buildT < 50 || styleAnim || colorTween.length || pulse > 0 || Math.abs(nightT - nightK) > 0.002 || force > 0;
    if (busy || key !== lastKey) {
      if (buildT < 50 || pulse > 0 || force > 0) renderer.shadowMap.needsUpdate = true;
      renderer.render(scene, camera); frameCbs.forEach((f) => f(dt)); lastKey = key; if (force > 0) force--;
      // adaptive resolution: if frames are slow, render fewer pixels; recover slowly when fast
      if (dt > 0 && dt < 0.25) { fAvg = fAvg * 0.9 + dt * 0.1; fN++; }
      if (fN > 24) { fN = 0; if (fAvg > 0.028 && prNow > prMin) { prNow = Math.max(prMin, prNow - 0.25); renderer.setPixelRatio(prNow); w = 0; resize(); force = 1; } else if (fAvg < 0.012 && prNow < prMax) { prNow = Math.min(prMax, prNow + 0.25); renderer.setPixelRatio(prNow); w = 0; resize(); force = 1; } }
    } else fN = 0;
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);

  const v = new THREE.Vector3();
  return {
    THREE, scene, camera, renderer, controls, STYLES, ROOMS, HOTSPOTS,
    setStyle, get style() { return cur; }, setNight, get night() { return nightT === 1; }, setWarmth, setRoleColor, flyTo, pathAt, assemble, hidePieces,
    project(p) { v.set(p[0], p[1], p[2]).project(camera); const r = canvas.getBoundingClientRect(); const behind = v.z > 1; const toCam = camera.position.distanceTo(tmpA.set(p[0], p[1], p[2])); return { x: (v.x * 0.5 + 0.5) * r.width, y: (-v.y * 0.5 + 0.5) * r.height, on: !behind && v.x > -1.05 && v.x < 1.05 && v.y > -1.05 && v.y < 1.05, d: toCam }; },
    onFrame(f) { frameCbs.push(f); },
    info() { let n = 0, mats = new Set(); scene.traverse((m) => { if (m.isMesh) { n++; mats.add(m.material); } }); return { meshes: n, mats: mats.size, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, tex: renderer.info.memory.textures, geos: renderer.info.memory.geometries, pr: renderer.getPixelRatio(), progs: renderer.info.programs.length }; },
    // offline frame capture: set the whole state instantly and render one image
    frame(f) {
      running = false; cancelAnimationFrame(raf); raf = 0;
      if (f.w) { renderer.setPixelRatio(1); renderer.setSize(f.w, f.h, false); camera.aspect = f.w / f.h; camera.fov = f.fov || 40; camera.updateProjectionMatrix(); }
      if (f.style && f.style !== cur) applyStyleNow(f.style);
      if (f.build != null) { if (f.build < 3.6) { building = true; buildT = f.build; stepBuild(0); } else if (buildT < 50) { building = true; buildT = 3.7; stepBuild(0); } }
      if (f.list) { pathAt(f.list, f.t); camPos.copy(wantPos); camTgt.copy(wantTgt); }
      if (f.orbit != null) { const O = ROOMS.overview, tg = new THREE.Vector3(...O.tgt), r = new THREE.Vector3(...O.pos).sub(tg); r.applyAxisAngle(new THREE.Vector3(0, 1, 0), f.orbit); camPos.copy(tg).add(r); camTgt.copy(tg); }
      camera.position.copy(camPos); camera.lookAt(camTgt);
      const n = f.night || 0; nightK = nightT = n;
      hemi.color.copy(HEMI_D).lerp(HEMI_N, n); hemi.intensity = 0.9 - n * 0.68; sun.color.copy(SUN_D).lerp(SUN_N, n); sun.intensity = 2.6 - n * 2.35;
      M.glass.emissive.copy(SKY_D).lerp(SKY_N, n); M.glass.color.copy(M.glass.emissive); M.glass.emissiveIntensity = 1.1 - n * 0.6;
      M.shade.emissiveIntensity = n * 1.4; M.bulb.emissiveIntensity = 0.2 + n * 3; M.screen.emissiveIntensity = 0.35 + n * 0.5;
      lamps.forEach(({ L, i }) => (L.intensity = n * i * (0.7 + mood * 0.6)));
      scene.environmentIntensity = 0.55 - n * 0.4; if (BG_D) scene.background.copy(BG_D).lerp(BG_N, n); renderer.toneMappingExposure = 1.05 + n * 0.12 + (mood - 0.5) * 0.15;
      renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera);
      const out = { hots: HOTSPOTS.map((hh) => { v.set(hh.pos[0], hh.pos[1], hh.pos[2]).project(camera); return [+(v.x * 0.5 + 0.5).toFixed(4), +(-v.y * 0.5 + 0.5).toFixed(4), v.z < 1 ? 1 : 0]; }) };
      return out;
    },
    redraw() { force = 2; }, snapshot() { renderer.render(scene, camera); return canvas.toDataURL('image/jpeg', 0.92); },
    pause() { running = false; }, resume() { if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(loop); } },
    dispose() { running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); controls && controls.dispose(); renderer.dispose(); scene.traverse((m) => { m.geometry && m.geometry.dispose(); }); renderer.forceContextLoss && renderer.forceContextLoss(); },
  };
}
