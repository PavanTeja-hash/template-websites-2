/* Devprayag: real-time walkthrough (illustrative, not to scale).
   Six spaces laid out from the venue's own photos and descriptions: Courtyard, Central Lawn with glass gazebo,
   Grand Stage (30 x 15 ft) under a curved roof, the stepped Kalyani, the Amphitheatre and the Dining hall.
   Assets: Poly Haven HDRIs (CC0), ez-tree (MIT) with Poly Haven / TextureCan bark (CC0),
   three.js example textures (MIT), procedurally generated stone/plaster/tile/mural maps. */
import * as THREE from "three";
import { HDRLoader } from "../vendor/three-addons/HDRLoader.js";
import { RoundedBoxGeometry } from "../vendor/three-addons/RoundedBoxGeometry.js";
import {
  EffectComposer, RenderPass, EffectPass, BloomEffect, SMAAEffect, SMAAPreset,
  VignetteEffect, ToneMappingEffect, ToneMappingMode, DepthOfFieldEffect,
} from "postprocessing";
import { N8AOPostPass } from "n8ao";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

/* ------------------------------------------------------------------ */
/* Story stops: camera rail + hotspots (facts verified, see README)    */
/* ------------------------------------------------------------------ */
import { STOPS } from "./walk3d-stops.js";
export { STOPS };

// camera rail (position, look-at). Checked against every collider with a clearance margin.
const RAIL = [
  { p: [0.0, 1.65, 31.0], l: [0.0, 2.0, 22.0] },   // outside, facing the courtyard pavilion
  { p: [0.0, 1.7, 25.5], l: [0.0, 1.9, 18.0] },
  { p: [0.0, 1.75, 19.6], l: [0.0, 1.6, 8.0] },    // under the courtyard roof
  { p: [0.0, 2.0, 11.0], l: [0.0, 2.2, -8.0] },    // the lawn, facing the Grand Stage
  { p: [6.5, 2.6, 9.8], l: [16.0, -0.6, 8.0] },    // turn to the Kalyani
  { p: [10.5, 2.4, 1.0], l: [17.0, 1.6, -6.0] },   // the dining hall
  { p: [-4.0, 2.8, 0.5], l: [-16.0, 0.2, -1.0] },  // across to the amphitheatre
  { p: [4.0, 15.0, 30.0], l: [0.0, 0.0, -2.0] },   // rise over the whole venue at night
];

/* ------------------------------------------------------------------ */
export async function mount(root, opts = {}) {
  const tier = opts.tier || "high";       // "high" | "medium" | "low"
  const hi = tier === "high", lo = tier === "low";
  const canvas = root.querySelector(".walk__canvas");
  const loaderEl = root.querySelector(".walk__loader");
  const setProgress = (v) => { if (loaderEl) loaderEl.style.setProperty("--p", String(clamp(v))); const n = loaderEl && loaderEl.querySelector("[data-pct]"); if (n) n.textContent = Math.round(clamp(v) * 100); };

  const disposables = new Set();
  const track = (o) => { disposables.add(o); return o; };

  /* renderer */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", stencil: false, depth: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, hi ? 1.75 : tier === "medium" ? 1.3 : 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping; // tone mapping is done in the post chain (ACES)
  renderer.shadowMap.enabled = !lo;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.08, 260);
  const bulbs = [];
  camera.position.set(...RAIL[0].p);

  /* loading */
  const manager = new THREE.LoadingManager();
  let loadFrac = 0;
  manager.onProgress = (_u, done, total) => { loadFrac = done / total; setProgress(loadFrac * 0.7); };
  const tl = new THREE.TextureLoader(manager);
  const res = lo ? "512" : "1k";
  const tex = (name, srgb, repeat) => {
    const t = track(tl.load(`assets/tex/${name}.webp`));
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    if (repeat) t.repeat.set(repeat[0], repeat[1]);
    t.anisotropy = hi ? 8 : 4;
    return t;
  };
  const hdr = new HDRLoader(manager);
  const loadHDR = (n) => new Promise((ok, bad) => hdr.load(`assets/hdri/${n}_${lo ? "512" : "1k"}.hdr`, ok, undefined, bad));

  const [hdrSunset, hdrNight] = await Promise.all([loadHDR("sunset"), loadHDR("night")]);
  track(hdrSunset); track(hdrNight);

  /* ---------------- sky: blend of two Poly Haven HDRIs -------------- */
  const skyMat = track(new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { tA: { value: hdrSunset }, tB: { value: hdrNight }, mixT: { value: 0 }, gainA: { value: 1.0 }, gainB: { value: 1.6 } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform sampler2D tA; uniform sampler2D tB; uniform float mixT, gainA, gainB; varying vec3 vDir;
      vec2 eq(vec3 d){ return vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y,-1.0,1.0)) * 0.31830989 + 0.5); }
      void main(){ vec3 d = normalize(vDir); vec2 uv = eq(d);
        vec3 a = texture2D(tA, uv).rgb * gainA; vec3 b = texture2D(tB, uv).rgb * gainB;
        gl_FragColor = vec4(mix(a, b, mixT), 1.0); }`,
  }));
  const skyGeo = track(new THREE.SphereGeometry(100, 48, 24));
  const skyScene = new THREE.Scene();
  skyScene.add(new THREE.Mesh(skyGeo, skyMat));
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null, envT = -1;
  function updateEnv(t) {
    if (Math.abs(t - envT) < (lo ? 0.1 : 0.045)) return;
    envT = t;
    skyMat.uniforms.mixT.value = t;
    const rt = pmrem.fromScene(skyScene, 0, 0.1, 200, { size: lo ? 128 : 256 });
    scene.environment = rt.texture;
    scene.background = rt.texture;
    if (envRT) envRT.dispose();
    envRT = rt;
  }
  scene.backgroundBlurriness = 0.12;
  scene.backgroundIntensity = 1.0;
  scene.fog = new THREE.FogExp2(0x8a6a52, 0.012);

  /* ---------------- lights ---------------- */
  const hemi = new THREE.HemisphereLight(0xffd9b0, 0x223018, 0.35); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffb06a, 3.2);
  sun.position.set(-26, 14, -22);
  sun.target.position.set(0, 0, 2);
  scene.add(sun, sun.target);
  if (!lo) {
    sun.castShadow = true;
    sun.shadow.mapSize.set(hi ? 2048 : 1024, hi ? 2048 : 1024);
    Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 100 });
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  }
  const moon = new THREE.DirectionalLight(0x9db4ff, 0); moon.position.set(14, 22, 10); scene.add(moon);
  const warmLights = [];
  [[0, 3.2, 20], [0, 3.6, 6], [0, 4.2, -9.5], [16, 0.6, 8], [-17.5, 2.6, -1.5], [17, 3.6, -6]].forEach(([x, y, z], i) => {
    if (lo && i % 2) return;
    const L = new THREE.PointLight(0xffb45e, 0, 11, 1.8); L.position.set(x, y, z); scene.add(L); warmLights.push(L);
  });

  /* ---------------- materials ---------------- */
  const M = {
    turf: track(new THREE.MeshStandardMaterial({ map: tex(`grass_color_${res}`, true, [18, 26]), normalMap: lo ? null : tex("grass_normal_1k", false, [18, 26]), normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.92, color: 0xdfffd0 })),
    stone: track(new THREE.MeshStandardMaterial({ map: tex(`stone_color_${res}`, true, [0.6, 0.6]), normalMap: tex("stone_normal_1k", false, [0.6, 0.6]), roughnessMap: tex("stone_rough_1k", false, [0.6, 0.6]), roughness: 1, color: 0xf2e6d6 })),
    kerb: track(new THREE.MeshStandardMaterial({ color: 0xf1efe8, roughness: 0.85, normalMap: tex("plaster_normal_512", false, [6, 0.4]), normalScale: new THREE.Vector2(0.5, 0.5) })),
    plaster: track(new THREE.MeshStandardMaterial({ color: 0xf3f1ea, roughness: 0.9, normalMap: tex("plaster_normal_512", false, [6, 2]), normalScale: new THREE.Vector2(0.7, 0.7) })),
    yellowWood: track(new THREE.MeshStandardMaterial({ map: tex("yellowwood_color_1k", true, [3, 1]), normalMap: tex("yellowwood_normal_1k", false, [3, 1]), roughness: 0.62 })),
    doorWood: track(new THREE.MeshStandardMaterial({ map: tex("yellowwood_color_1k", true, [0.8, 1]), normalMap: tex("yellowwood_normal_1k", false, [0.8, 1]), roughness: 0.5 })),
    roof: track(new THREE.MeshStandardMaterial({ map: tex("rooftile_color_1k", true, [2.5, 1.6]), normalMap: tex("rooftile_normal_1k", false, [2.5, 1.6]), roughness: 0.75 })),
    terracotta: track(new THREE.MeshStandardMaterial({ color: 0xb4542d, roughness: 0.78, normalMap: tex("plaster_normal_512", false, [3, 1]), normalScale: new THREE.Vector2(0.3, 0.3) })),
    water: track(new THREE.MeshPhysicalMaterial({ color: 0x1c2a1a, roughness: 0.04, metalness: 0, normalMap: tex("water_normal_1k", false, [1, 1]), normalScale: new THREE.Vector2(0.35, 0.35), envMapIntensity: 1.4 })),
    pad: track(new THREE.MeshStandardMaterial({ color: 0x3f6d26, roughness: 0.55, side: THREE.DoubleSide })),
    bollard: track(new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.45, metalness: 0.6 })),
    opal: track(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, emissive: 0xffe2b0, emissiveIntensity: 0 })),
    bulb: track(new THREE.MeshStandardMaterial({ color: 0xfff1d0, emissive: 0xffc46b, emissiveIntensity: 0, roughness: 0.2 })),
    wire: track(new THREE.MeshBasicMaterial({ color: 0x141414 })),
    fence: track(new THREE.MeshStandardMaterial({ color: 0xf7f5ee, roughness: 0.55 })),
    glassWarm: track(new THREE.MeshStandardMaterial({ color: 0x20262a, roughness: 0.1, metalness: 0.2, emissive: 0xffb866, emissiveIntensity: 0 })),
    asphalt: track(new THREE.MeshStandardMaterial({ color: 0x2e2c29, roughness: 0.96, normalMap: tex("stone_normal_1k", false, [30, 10]), normalScale: new THREE.Vector2(0.8, 0.8) })),
    sign: null,
  };
  M.yellowWood.color.set(0xffffff);

  /* ================= DEVPRAYAG SCENE (illustrative, not to scale) ================= */
  const colliders = []; // AABBs the camera must stay clear of
  const addCollider = (obj, pad = 0) => { obj.updateWorldMatrix(true, true); const b = new THREE.Box3().setFromObject(obj); b.expandByScalar(pad); colliders.push(b); return b; };
  const dm = new THREE.Object3D();
  const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  const add = (geo, mat, x, y, z, { rx = 0, ry = 0, rz = 0, cast = true, recv = true, col = false, pad = 0 } = {}) => {
    const m = new THREE.Mesh(track(geo), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
    m.castShadow = cast && !lo; m.receiveShadow = recv; scene.add(m); if (col) addCollider(m, pad); return m;
  };
  const box = (w, h, d, mat, x, y, z, o) => add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, o);
  const canvasTex = (w, h, draw, srgb = true, rep) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = track(new THREE.CanvasTexture(c)); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]); t.anisotropy = 4; return t;
  };

  /* materials specific to Devprayag */
  const brickMap = tex("brick_color_1k", true, [2, 1]), brickBump = tex("brick_bump_1k", false, [2, 1]), brickRough = tex("brick_rough_1k", false, [2, 1]);
  M.brick = track(new THREE.MeshStandardMaterial({ map: brickMap, bumpMap: brickBump, bumpScale: 2.2, roughnessMap: brickRough, color: 0xd88a6a, roughness: 1 }));
  M.teal = track(new THREE.MeshStandardMaterial({ color: 0x2c7c7a, roughness: 0.55 }));
  M.beige = track(new THREE.MeshStandardMaterial({ color: 0xe6d3b0, roughness: 0.9, normalMap: tex("plaster_normal_512", false, [4, 2]), normalScale: new THREE.Vector2(0.6, 0.6) }));
  M.rubble = track(new THREE.MeshStandardMaterial({ map: tex(`stone_color_${res}`, true, [1.2, 0.5]), normalMap: tex("stone_normal_1k", false, [1.2, 0.5]), roughness: 1, color: 0xb9b3ab }));
  M.steps = track(new THREE.MeshStandardMaterial({ map: tex(`stone_color_${res}`, true, [3, 0.3]), normalMap: tex("stone_normal_1k", false, [3, 0.3]), roughness: 0.95, color: 0xd8c8b0 }));
  M.metal = track(new THREE.MeshStandardMaterial({ color: 0x8c9196, roughness: 0.42, metalness: 0.75, side: THREE.DoubleSide }));
  M.steel = track(new THREE.MeshStandardMaterial({ color: 0x2a2c30, roughness: 0.5, metalness: 0.7 }));
  M.brass = track(new THREE.MeshStandardMaterial({ color: 0xd6a443, roughness: 0.28, metalness: 1 }));
  M.marigold = track(new THREE.MeshStandardMaterial({ color: 0xff9a1a, roughness: 0.7, emissive: 0x6a2a00, emissiveIntensity: 0.15 }));
  M.cloth = track(new THREE.MeshStandardMaterial({ color: 0xf4ead8, roughness: 0.85 }));
  M.glass = track(new THREE.MeshStandardMaterial({ color: 0xcfe7ea, roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }));
  M.wood = M.yellowWood; M.wood.color.set(0x9a6a40);
  M.turf.map.repeat.set(0.45, 0.45); if (M.turf.normalMap) M.turf.normalMap.repeat.set(0.45, 0.45);

  /* ---------------- ground with the Kalyani cut into it ---------------- */
  const KX = 16, KZ = 8, KS = 12; // Kalyani centre and outer size (m)
  const gShape = new THREE.Shape(); gShape.moveTo(-32, -38); gShape.lineTo(29, -38); gShape.lineTo(29, 21); gShape.lineTo(-32, 21); gShape.lineTo(-32, -38);
  const hole = new THREE.Path(); const hx0 = KX - KS / 2, hx1 = KX + KS / 2, hy0 = -(KZ + KS / 2), hy1 = -(KZ - KS / 2);
  hole.moveTo(hx0, hy0); hole.lineTo(hx0, hy1); hole.lineTo(hx1, hy1); hole.lineTo(hx1, hy0); hole.lineTo(hx0, hy0); gShape.holes.push(hole);
  add(new THREE.ShapeGeometry(gShape), M.turf, 0, 0, 0, { rx: -Math.PI / 2, cast: false });

  // approach path + courtyard floor (stone slabs)
  box(3.2, 0.06, 10, M.steps, 0, 0.03, 29, { cast: false });
  box(10, 0.08, 8.2, M.stone, 0, 0.04, 20, { cast: false });

  // compound walls (rubble stone)
  [[0, -19, 61, 0.5], [0, 36, 61, 0.5]].forEach(([x, z, w, d]) => box(w, 2.4, d, M.rubble, x - 1.5, 1.2, z, { cast: false }));
  [[-32, 8.5], [29, 8.5]].forEach(([x, z]) => box(0.5, 2.4, 55, M.rubble, x, 1.2, z, { cast: false }));

  /* ---------------- 1. THE COURTYARD (arrival pavilion) ---------------- */
  const CZ = 20;
  // turned wooden pillars on stone bases
  const prof = []; [[0.19, 0], [0.19, 0.14], [0.13, 0.2], [0.12, 0.5], [0.16, 0.62], [0.11, 0.78], [0.1, 2.3], [0.15, 2.45], [0.12, 2.6], [0.12, 3.05], [0.2, 3.15], [0.2, 3.3]].forEach(([r, y]) => prof.push(new THREE.Vector2(r, y)));
  const pillarGeo = track(new THREE.LatheGeometry(prof, lo ? 10 : 18));
  const baseGeo = track(new THREE.BoxGeometry(0.5, 0.3, 0.5));
  [-3.3, 3.3].forEach((x) => [17, 20, 23].forEach((z) => {
    const b = new THREE.Mesh(baseGeo, M.stone); b.position.set(x, 0.15, z); b.castShadow = !lo; scene.add(b);
    const p = new THREE.Mesh(pillarGeo, M.wood); p.position.set(x, 0.3, z); p.castShadow = !lo; scene.add(p); addCollider(b, 0.2); addCollider(p, 0.2);
  }));
  // beams
  [-3.3, 3.3].forEach((x) => box(0.32, 0.32, 8.6, M.wood, x, 3.75, CZ));
  [16.8, 23.2].forEach((z) => box(7.2, 0.3, 0.3, M.wood, 0, 3.75, z));
  // tiled gable roof on a steel frame, ridge along x
  const gable = (cx, cz, w, d, eaveY, ridgeY) => {
    const half = d / 2, rise = ridgeY - eaveY, a = Math.atan2(rise, half), L = Math.hypot(rise, half) + 0.9;
    [1, -1].forEach((s) => box(w + 1.2, 0.14, L, M.roof, cx, (eaveY + ridgeY) / 2 - 0.15, cz + s * (half / 2 + 0.2), { rx: s * a }));
    box(w + 1.3, 0.22, 0.3, M.terracotta, cx, ridgeY + 0.02, cz);
  };
  gable(0, CZ, 10.6, 9, 3.9, 6.1);
  // side walls: rubble stone below, terracotta jali screens above
  const jaliTex = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.fillStyle = "#000";
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.beginPath(); g.ellipse(32 + x * 64, 32 + y * 64, 20, 26, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(x * 64, y * 64, 7, 0, Math.PI * 2); g.fill(); }
  }, false, [6, 3]);
  const jaliMat = track(new THREE.MeshStandardMaterial({ color: 0xb5562f, roughness: 0.8, alphaMap: jaliTex, alphaTest: 0.5, side: THREE.DoubleSide }));
  [-5.1, 5.1].forEach((x) => {
    box(0.45, 1.1, 8.4, M.rubble, x, 0.55, CZ, { col: true, pad: 0.1 });
    const j = add(new THREE.PlaneGeometry(8.4, 2.4), jaliMat, x, 2.35, CZ, { ry: Math.PI / 2 }); j.castShadow = !lo;
    box(0.5, 0.25, 8.6, M.rubble, x, 3.62, CZ);
  });
  // brass lamp stacks either side of the walkway
  const lampStack = (x, z) => {
    add(new THREE.CylinderGeometry(0.05, 0.08, 1.7, 12), M.brass, x, 0.85, z, { col: true, pad: 0.2 });
    add(new THREE.CylinderGeometry(0.28, 0.32, 0.08, 20), M.brass, x, 0.05, z);
    [0.6, 0.95, 1.3, 1.62].forEach((y, i) => add(new THREE.CylinderGeometry(0.26 - i * 0.05, 0.2 - i * 0.04, 0.05, 16), M.brass, x, y, z));
    [0.66, 1.0, 1.35, 1.67].forEach((y, i) => { for (let k = 0; k < 6 - i; k++) { const a = (k / (6 - i)) * Math.PI * 2; bulbs.push([x + Math.cos(a) * (0.22 - i * 0.045), y, z + Math.sin(a) * (0.22 - i * 0.045), 0.55]); } });
  };
  // reflective water bodies flanking the pavilion
  [-8.2, 8.2].forEach((x) => { box(4.2, 0.35, 6.2, M.stone, x, 0.17, CZ, { cast: false }); add(new THREE.PlaneGeometry(3.6, 5.6), M.water, x, 0.36, CZ, { rx: -Math.PI / 2, cast: false }); });
  // marigold strings along the front beam
  const mg = []; for (let x = -3.0; x <= 3.01; x += 0.32) { const n = 6 + Math.round(rnd() * 3); for (let k = 0; k < n; k++) mg.push([x, 3.55 - k * 0.11, 23.2]); }
  for (let x = -3.0; x <= 3.01; x += 0.32) { const n = 6 + Math.round(rnd() * 3); for (let k = 0; k < n; k++) mg.push([x, 3.55 - k * 0.11, 16.8]); }
  const mgGeo = track(new THREE.IcosahedronGeometry(0.055, 1));
  const mgMesh = new THREE.InstancedMesh(mgGeo, M.marigold, mg.length);
  mg.forEach(([x, y, z], i) => { dm.position.set(x, y, z); dm.scale.setScalar(0.8 + rnd() * 0.5); dm.updateMatrix(); mgMesh.setMatrixAt(i, dm.matrix); }); scene.add(mgMesh);
  // the venue name on a stone plinth by the approach
  const signTex = canvasTex(1024, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = "#f2c46b"; g.font = "600 128px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("DEVPRAYAG", w / 2, h / 2 + 6);
  });
  M.sign = track(new THREE.MeshStandardMaterial({ map: signTex, transparent: true, roughness: 0.4, metalness: 0.5, emissive: 0xf2b54a, emissiveMap: signTex, emissiveIntensity: 0 }));
  box(3.4, 1.0, 0.5, M.rubble, -4.4, 0.5, 27.6, { col: true });
  add(new THREE.PlaneGeometry(3.0, 0.75), M.sign, -4.4, 0.55, 27.86, { cast: false });

  /* ---------------- 2. THE GRAND STAGE (30 x 15 ft, brick + teal band, curved roof) ---------------- */
  const SZ = -10.3;
  box(9.1, 0.9, 4.6, M.brick, 0, 0.45, SZ, { col: true });                    // platform
  box(9.3, 0.08, 4.8, M.steps, 0, 0.94, SZ, { cast: false });
  [0.15, 0.45].forEach((y, i) => box(3.2, 0.3, 0.5, M.steps, 0, y, SZ + 2.55 + (1 - i) * 0.45, { cast: false })); // front steps
  box(11.2, 5.2, 0.45, M.brick, 0, 2.6, -12.85, { col: true });             // back wall
  box(11.25, 0.55, 0.5, M.teal, 0, 4.45, -12.85);                           // teal band
  [-5.4, 5.4].forEach((x) => { box(0.6, 5.2, 1.6, M.brick, x, 2.6, -12.1, { col: true }); box(0.65, 0.55, 1.65, M.teal, x, 4.45, -12.1); });
  // two furnished rooms behind the stage
  box(11.2, 3.3, 3.2, M.beige, 0, 1.65, -14.7, { col: true });
  box(11.4, 0.2, 3.4, M.terracotta, 0, 3.4, -14.7);
  // curved metal roof on steel trusses
  const R = 6.4, th = 1.15;
  const roofGeo = new THREE.CylinderGeometry(R, R, 12.2, lo ? 18 : 36, 1, true, -th / 2, th);
  const roof = add(roofGeo, M.metal, 0, 6.6 - R, -10.3);
  roof.rotation.set(-Math.PI / 2, 0, -Math.PI / 2, "XYZ");
  [-5.9, 5.9].forEach((x) => [-7.4, -13.3].forEach((z) => box(0.22, 5.7, 0.22, M.steel, x, 2.85, z, { col: true, pad: 0.2 })));
  for (let i = 0; i <= 4; i++) { const z = -7.4 - i * 1.475; const y = 6.6 - R + Math.sqrt(R * R - (z + 10.3) ** 2) - 0.12; box(11.9, 0.12, 0.12, M.steel, 0, y, z); }
  // petal pedestal in front of the stage
  add(new THREE.CylinderGeometry(0.45, 0.55, 0.6, 24), M.steps, 0, 0.3, -6.9, { col: true });
  add(new THREE.SphereGeometry(0.38, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), M.brass, 0, 0.6, -6.9, { rx: Math.PI });

  /* ---------------- 3. THE CENTRAL LAWN (stone benches, glass gazebo) ---------------- */
  const benchGeo = track(new RoundedBoxGeometry(1.8, 0.45, 0.55, 2, 0.05));
  const benchPos = []; for (let z = -4; z <= 12; z += 3.2) { benchPos.push([-8.6, z, Math.PI / 2], [8.2, z, Math.PI / 2]); }
  [-2.5, 2.5].forEach((x) => benchPos.push([x, 14.4, 0]));
  const benches = new THREE.InstancedMesh(benchGeo, M.rubble, benchPos.length);
  benchPos.forEach(([x, z, r], i) => { dm.position.set(x, 0.23, z); dm.rotation.set(0, r, 0); dm.scale.setScalar(1); dm.updateMatrix(); benches.setMatrixAt(i, dm.matrix); });
  benches.castShadow = !lo; benches.receiveShadow = true; scene.add(benches);
  // glass gazebo
  const GX = -5.8, GZ = 9.6, GR = 1.9;
  add(new THREE.CylinderGeometry(GR + 0.25, GR + 0.35, 0.22, 6), M.stone, GX, 0.11, GZ, { cast: false });
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2, a2 = ((k + 0.5) / 6) * Math.PI * 2;
    box(0.08, 2.6, 0.08, M.steel, GX + Math.cos(a) * GR, 1.5, GZ + Math.sin(a) * GR);
    const pw = 2 * GR * Math.sin(Math.PI / 6);
    add(new THREE.PlaneGeometry(pw, 2.5), M.glass, GX + Math.cos(a2) * GR * 0.866, 1.47, GZ + Math.sin(a2) * GR * 0.866, { ry: -a2 + Math.PI / 2, cast: false });
  }
  add(new THREE.ConeGeometry(GR + 0.3, 1.2, 6), M.steel, GX, 3.4, GZ);
  colliders.push(new THREE.Box3(new THREE.Vector3(GX - GR - 0.5, 0, GZ - GR - 0.5), new THREE.Vector3(GX + GR + 0.5, 4.2, GZ + GR + 0.5)));

  /* ---------------- 4. THE KALYANI (stepped water body, petals, central stage, brass urli) ---------------- */
  const steps = 5, stepW = 0.6, stepH = 0.33, bottom = -2.4;
  for (let k = 0; k < steps; k++) {
    const s = KS - k * 2 * stepW, top = -k * stepH, h = top - bottom, c = (top + bottom) / 2;
    box(s, h, stepW, M.steps, KX, c, KZ - s / 2 + stepW / 2, { cast: false });
    box(s, h, stepW, M.steps, KX, c, KZ + s / 2 - stepW / 2, { cast: false });
    box(stepW, h, s - 2 * stepW, M.steps, KX - s / 2 + stepW / 2, c, KZ, { cast: false });
    box(stepW, h, s - 2 * stepW, M.steps, KX + s / 2 - stepW / 2, c, KZ, { cast: false });
  }
  const inner = KS - steps * 2 * stepW, waterY = -steps * stepH + 0.08;
  box(inner, 0.2, inner, M.rubble, KX, bottom, KZ, { cast: false });
  add(new THREE.PlaneGeometry(inner, inner), M.water, KX, waterY, KZ, { rx: -Math.PI / 2, cast: false });
  const petalTex = canvasTex(1024, 1024, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const x = rnd() * w, y = rnd() * h, r = 7 + rnd() * 9, a = rnd() * Math.PI;
      const pick = rnd(); g.fillStyle = pick < 0.82 ? `hsl(${335 + rnd() * 18},${70 + rnd() * 20}%,${62 + rnd() * 16}%)` : pick < 0.93 ? `hsl(${30 + rnd() * 12},95%,55%)` : "#fff4f0";
      g.beginPath(); g.ellipse(x, y, r, r * 0.6, a, 0, Math.PI * 2); g.fill();
    }
  });
  const petalMat = track(new THREE.MeshStandardMaterial({ map: petalTex, transparent: true, depthWrite: false, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -1 }));
  add(new THREE.PlaneGeometry(inner, inner), petalMat, KX, waterY + 0.01, KZ, { rx: -Math.PI / 2, cast: false });
  // the raised central stage and brass urli
  box(2.0, waterY + 0.3 - bottom, 2.0, M.steps, KX, (waterY + 0.3 + bottom) / 2, KZ);
  const urli = add(new THREE.SphereGeometry(0.55, 28, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.brass, KX, waterY + 0.82, KZ, { cast: true });
  urli.scale.y = 0.55;
  add(new THREE.CircleGeometry(0.5, 28), petalMat, KX, waterY + 0.8, KZ, { rx: -Math.PI / 2, cast: false });
  // beige and rubble walls on two sides
  box(KS + 1.4, 2.6, 0.4, M.beige, KX, 1.3, KZ + KS / 2 + 0.9, { col: true });
  box(0.4, 2.6, KS + 1.4, M.beige, KX + KS / 2 + 0.9, 1.3, KZ, { col: true });
  box(KS + 1.5, 0.18, 0.5, M.rubble, KX, 2.66, KZ + KS / 2 + 0.9); box(0.5, 0.18, KS + 1.5, M.rubble, KX + KS / 2 + 0.9, 2.66, KZ);
  colliders.push(new THREE.Box3(new THREE.Vector3(KX - KS / 2, bottom, KZ - KS / 2), new THREE.Vector3(KX + KS / 2, 0.4, KZ + KS / 2)));
  // diyas along the top step
  for (let k = 0; k < 28; k++) { const t = k / 28 * 4, side = Math.floor(t), f = t - side, e = KS / 2 - 0.25;
    const pts = [[-e + f * 2 * e, -e], [e, -e + f * 2 * e], [e - f * 2 * e, e], [-e, e - f * 2 * e]][side]; bulbs.push([KX + pts[0], 0.08, KZ + pts[1], 0.9]); }

  /* ---------------- 5. DINING (open sides, high tiled roof on steel) ---------------- */
  const DX = 17, DZ = -6.2;
  box(10, 0.12, 8, M.stone, DX, 0.06, DZ, { cast: false });
  [DX - 4.8, DX, DX + 4.8].forEach((x) => [DZ - 3.8, DZ + 3.8].forEach((z) => box(0.24, 4.4, 0.24, M.steel, x, 2.2, z, { col: true, pad: 0.15 })));
  [DZ - 3.8, DZ + 3.8].forEach((z) => box(10.2, 0.25, 0.25, M.steel, DX, 4.4, z));
  // roof ridge along x, slopes toward the open sides
  const dRise = 2.3, dHalf = 4, dA = Math.atan2(dRise, dHalf), dL = Math.hypot(dRise, dHalf) + 0.9;
  [1, -1].forEach((s) => box(11.2, 0.14, dL, M.roof, DX, 4.4 + dRise / 2 - 0.1, DZ + s * (dHalf / 2 + 0.2), { rx: s * dA }));
  box(11.3, 0.22, 0.3, M.terracotta, DX, 4.4 + dRise, DZ);
  // round tables with cream cloths
  const tblGeo = track(new THREE.CylinderGeometry(0.75, 0.8, 0.76, 24));
  const tbls = []; [-3.2, 0, 3.2].forEach((dx) => [-1.7, 1.7].forEach((dz) => tbls.push([DX + dx, DZ + dz])));
  const tblMesh = new THREE.InstancedMesh(tblGeo, M.cloth, tbls.length);
  tbls.forEach(([x, z], i) => { dm.position.set(x, 0.5, z); dm.rotation.set(0, 0, 0); dm.scale.setScalar(1); dm.updateMatrix(); tblMesh.setMatrixAt(i, dm.matrix); });
  tblMesh.castShadow = !lo; tblMesh.receiveShadow = true; scene.add(tblMesh);
  tbls.forEach(([x, z]) => bulbs.push([x, 0.97, z, 1.1]));
  // kitchen block behind
  box(10, 3.0, 2.6, M.beige, DX, 1.5, DZ - 5.4, { col: true });
  box(10.3, 0.2, 2.9, M.terracotta, DX, 3.1, DZ - 5.4);

  /* ---------------- 6. THE AMPHITHEATRE (tiered stone around a central stage, mural wall) ---------------- */
  const AX = -19.5, AZ = -1.5;
  const sector = (r0, r1, a0, a1) => { const s = new THREE.Shape(); const n = 28;
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; const v = [Math.cos(a) * r1, Math.sin(a) * r1]; i ? s.lineTo(...v) : s.moveTo(...v); }
    for (let i = n; i >= 0; i--) { const a = a0 + (a1 - a0) * i / n; s.lineTo(Math.cos(a) * r0, Math.sin(a) * r0); } return s; };
  for (let k = 0; k < 4; k++) {
    const r0 = 3.4 + k * 1.15, h = 0.42 * (k + 1);
    const g = new THREE.ExtrudeGeometry(sector(r0, r0 + 1.15, Math.PI / 2 + 0.05, Math.PI * 1.5 - 0.05), { depth: h, bevelEnabled: false, curveSegments: 1 });
    const mat = k % 2 ? M.brick : M.steps;
    add(g, mat, AX, 0, AZ, { rx: -Math.PI / 2 });
  }
  colliders.push(new THREE.Box3(new THREE.Vector3(AX - 8.2, 0, AZ - 8.2), new THREE.Vector3(AX - 0.2, 1.8, AZ + 8.2)));
  add(new THREE.CylinderGeometry(2.2, 2.3, 0.36, 40), M.steps, AX, 0.18, AZ, { col: true });
  // mural wall behind the tiers (Warli-style: white figures, trees and a peacock on terracotta)
  const muralTex = canvasTex(2048, 512, (g, w, h) => {
    g.fillStyle = "#8e3b22"; g.fillRect(0, 0, w, h); g.strokeStyle = g.fillStyle = "#f3eadb"; g.lineWidth = 4;
    const fig = (x, y, s, arm) => { g.beginPath(); g.arc(x, y - 46 * s, 9 * s, 0, 7); g.fill();
      g.beginPath(); g.moveTo(x - 14 * s, y - 34 * s); g.lineTo(x + 14 * s, y - 34 * s); g.lineTo(x, y - 18 * s); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(x - 14 * s, y); g.lineTo(x + 14 * s, y); g.lineTo(x, y - 18 * s); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(x - 12 * s, y - 32 * s); g.lineTo(x - 22 * s, y - 20 * s + arm); g.moveTo(x + 12 * s, y - 32 * s); g.lineTo(x + 22 * s, y - 20 * s - arm);
      g.moveTo(x - 7 * s, y); g.lineTo(x - 12 * s, y + 16 * s); g.moveTo(x + 7 * s, y); g.lineTo(x + 12 * s, y + 16 * s); g.stroke(); };
    // dancers in a ring
    for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; fig(1024 + Math.cos(a) * 260, 270 + Math.sin(a) * 130, 1.1, Math.sin(i) * 8); }
    // trees
    const tree = (x, y, s) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 200 * s); g.stroke();
      for (let b = 0; b < 12; b++) { const by = y - 60 * s - b * 12 * s, l = (90 - b * 6) * s; g.beginPath(); g.moveTo(x, by); g.lineTo(x - l, by - 26 * s); g.moveTo(x, by); g.lineTo(x + l, by - 26 * s); g.stroke();
        for (let q = 0; q < 4; q++) { g.beginPath(); g.ellipse(x - l * q / 4, by - 26 * s * q / 4 - 6, 5 * s, 3 * s, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + l * q / 4, by - 26 * s * q / 4 - 6, 5 * s, 3 * s, 0, 0, 7); g.fill(); } } };
    tree(230, 470, 1.6); tree(1820, 470, 1.6); tree(560, 470, 1.0);
    // peacock
    const px = 1500, py = 330; g.beginPath(); g.ellipse(px, py, 30, 52, 0.2, 0, 7); g.fill();
    g.beginPath(); g.moveTo(px + 6, py - 48); g.quadraticCurveTo(px + 30, py - 110, px + 8, py - 130); g.stroke(); g.beginPath(); g.arc(px + 8, py - 134, 10, 0, 7); g.fill();
    for (let f = 0; f < 15; f++) { const a = Math.PI * 0.55 + f / 14 * Math.PI * 0.9; g.beginPath(); g.moveTo(px - 10, py + 20); g.lineTo(px - 10 + Math.cos(a) * 170, py + 20 + Math.sin(a) * -150); g.stroke();
      g.beginPath(); g.arc(px - 10 + Math.cos(a) * 170, py + 20 + Math.sin(a) * -150, 11, 0, 7); g.fill(); }
    // border
    for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, 30); g.lineTo(x + 20, 10); g.lineTo(x + 40, 30); g.stroke(); g.beginPath(); g.moveTo(x, h - 30); g.lineTo(x + 20, h - 10); g.lineTo(x + 40, h - 30); g.stroke(); }
  });
  box(0.5, 4.2, 15, M.brick, AX - 8.9, 2.1, AZ, { col: true });
  add(new THREE.PlaneGeometry(14, 3.5), track(new THREE.MeshStandardMaterial({ map: muralTex, roughness: 0.85 })), AX - 8.62, 2.15, AZ, { ry: Math.PI / 2, cast: false });
  box(3, 2.6, 2.4, M.beige, AX - 6.5, 1.3, AZ - 9.2, { col: true });      // small pantry
  box(3.3, 0.18, 2.7, M.terracotta, AX - 6.5, 2.65, AZ - 9.2);

  /* ---------------- string lights over the lawn ---------------- */
  const bulbGeo = track(new THREE.SphereGeometry(lo ? 0.045 : 0.05, 10, 8));
  const wires = new THREE.Group(); scene.add(wires);
  const catenary = (a, b, sag, n, drop = 0.14) => {
    const pts = [];
    for (let i = 0; i <= n; i++) { const t = i / n; const p = new THREE.Vector3().lerpVectors(a, b, t); p.y -= Math.sin(t * Math.PI) * sag; pts.push(p); }
    const curve = new THREE.CatmullRomCurve3(pts);
    wires.add(new THREE.Mesh(track(new THREE.TubeGeometry(curve, n * 2, 0.007, 4)), M.wire));
    for (let i = 1; i < n; i++) { const p = curve.getPoint(i / n); bulbs.push([p.x, p.y - drop, p.z, 1]); }
  };
  const poleGeo = track(new THREE.CylinderGeometry(0.05, 0.07, 5.2, 8));
  const poles = [[-9.6, 13.5], [9.2, 13.5], [-9.6, 5], [9.2, 5], [-9.6, -3.5], [9.2, -3.5]];
  poles.forEach(([x, z]) => { const p = new THREE.Mesh(poleGeo, M.steel); p.position.set(x, 2.6, z); p.castShadow = !lo; scene.add(p); addCollider(p, 0.25); });
  const nn = lo ? 10 : 18;
  catenary(new THREE.Vector3(-9.6, 5.1, 13.5), new THREE.Vector3(9.2, 5.1, -3.5), 1.1, nn);
  catenary(new THREE.Vector3(9.2, 5.1, 13.5), new THREE.Vector3(-9.6, 5.1, -3.5), 1.1, nn);
  [13.5, 5, -3.5].forEach((z) => catenary(new THREE.Vector3(-9.6, 5.1, z), new THREE.Vector3(9.2, 5.1, z), 0.9, nn));
  catenary(new THREE.Vector3(-9.6, 5.1, 13.5), new THREE.Vector3(-9.6, 5.1, -3.5), 0.8, nn); catenary(new THREE.Vector3(9.2, 5.1, 13.5), new THREE.Vector3(9.2, 5.1, -3.5), 0.8, nn);
  // eave strings on the dining hall and courtyard
  catenary(new THREE.Vector3(DX - 5.4, 4.2, DZ + 4.3), new THREE.Vector3(DX + 5.4, 4.2, DZ + 4.3), 0.15, lo ? 10 : 20, 0.05);
  catenary(new THREE.Vector3(-5.2, 3.75, 24.6), new THREE.Vector3(5.2, 3.75, 24.6), 0.12, lo ? 10 : 20, 0.05);
  [[-1.9, 26], [1.9, 26]].forEach(([x, z]) => lampStack(x, z));

  const poolMat = track(new THREE.MeshBasicMaterial({ color: 0xffb060, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  const leaves = []; // (no doors in this scene)
  /* ---------------- trees (ez-tree, real bark + alpha leaves, wind) ---------------- */
  setProgress(0.72);
  const { Tree } = await import("../assets/trees/ez-tree.js");
  const treeDefs = lo
    ? [["Oak Medium", 1.15], ["Pine Small", 1.0], ["Ash Small", 1.0], ["Bush 1", 1.0]]
    : [["Oak Large", 0.62], ["Oak Medium", 1.0], ["Pine Small", 1.0], ["Ash Medium", 0.8], ["Bush 1", 1.0], ["Bush 2", 1.0]];
  const protos = {};
  for (let i = 0; i < treeDefs.length; i++) {
    const [name] = treeDefs[i];
    const t = new Tree(); t.options.seed = 1200 + i * 37; t.loadPreset(name);
    t.traverse((o) => { if (o.isMesh) { o.castShadow = !lo; o.receiveShadow = true; track(o.geometry); track(o.material); } });
    protos[name] = t;
    setProgress(0.72 + 0.22 * ((i + 1) / treeDefs.length));
    await new Promise((r) => setTimeout(r, 0)); // keep the loader animating
  }
  const TREE_K = { "Oak Large": 0.42, "Oak Medium": 0.36, "Pine Small": 0.55, "Ash Medium": 0.4, "Ash Small": 0.45, "Bush 1": 0.14, "Bush 2": 0.14 };
  const big = lo ? "Oak Medium" : "Oak Large";
  const place = (name, x, z, s = 1, ry = 0) => {
    const p = protos[name]; if (!p) return null;
    const def = treeDefs.find((d) => d[0] === name); const base = def ? def[1] : 1;
    const c = p.clone(true); c.position.set(x, 0, z); c.scale.setScalar(base * s * (TREE_K[name] || 1)); c.rotation.y = ry; scene.add(c);
    // trunk collider (a narrow column, the canopy sits well above head height)
    const r0 = name.startsWith("Oak") ? 0.9 : name.startsWith("Bush") ? 0.8 : 0.45; colliders.push(new THREE.Box3(new THREE.Vector3(x - r0 * s, 0, z - r0 * s), new THREE.Vector3(x + r0 * s, 4.5, z + r0 * s)));
    return c;
  };
  const LTX = -12.0, LTZ = -12.5;
  place("Oak Medium", LTX, LTZ, 0.8, 0.4);        // the tree by the amphitheatre hung with light strands
  place(big, -27, 29, 0.9, 2.1);
  place(big, 25, 29, 0.85, 1.2);
  place(big, -27, -15, 0.85, 4.0);
  place("Oak Medium", 25, -16, 0.9, 0.7);
  const pine = "Pine Small";
  [[-13, 31], [13, 32], [-28.5, 18], [27, 15], [5, -17.5], [-5.5, -17.5], [27, -4], [-29, 2]].forEach(([x, z], i) => place(pine, x, z, 0.5 + (i % 3) * 0.06, i * 1.3));
  if (!lo) {
    [[-12.2, 13], [-12.2, 0], [11.2, -14], [-9.5, 29], [9.5, 30.5], [26, 20], [-28.5, 9], [6, 33]].forEach(([x, z], i) => place(i % 2 ? "Bush 2" : "Bush 1", x, z, 0.9 + (i % 3) * 0.12, i));
  } else {
    [[-12.2, 13], [-9.5, 29], [9.5, 30.5]].forEach(([x, z], i) => place("Bush 1", x, z, 1, i));
  }
  // vertical strands of light falling from the big tree's canopy (photo: "rain" curtain)
  const strands = lo ? 14 : 26;
  for (let i = 0; i < strands; i++) {
    const a = (i / strands) * Math.PI * 2 + rnd() * 0.2, r = 1.2 + rnd() * 1.8;
    const x = LTX + Math.cos(a) * r, z = LTZ + Math.sin(a) * r, top = 5.2 + rnd() * 0.6, len = 1.8 + rnd() * 1.4;
    const pts = [new THREE.Vector3(x, top, z), new THREE.Vector3(x, top - len, z)];
    wires.add(new THREE.Mesh(track(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 2, 0.004, 3)), M.wire));
    const n = lo ? 5 : 9;
    for (let k = 1; k <= n; k++) bulbs.push([x, top - (k / n) * len, z, k === n ? 2.2 : 0.7]);
  }
  const bulbMesh = new THREE.InstancedMesh(bulbGeo, M.bulb, bulbs.length);
  bulbs.forEach(([x, y, z, s], i) => { dm.position.set(x, y, z); dm.rotation.set(0, 0, 0); dm.scale.setScalar(s); dm.updateMatrix(); bulbMesh.setMatrixAt(i, dm.matrix); });
  scene.add(bulbMesh);

  setProgress(0.97);

  /* ---------------- post processing ---------------- */
  const composer = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType, multisampling: 0 });
  composer.addPass(new RenderPass(scene, camera));
  let ao = null;
  if (!lo) {
    ao = new N8AOPostPass(scene, camera, 1, 1);
    ao.configuration.aoRadius = 1.6; ao.configuration.distanceFalloff = 0.8; ao.configuration.intensity = 2.6;
    ao.configuration.halfRes = !hi; ao.configuration.gammaCorrection = false;
    ao.setQualityMode(hi ? "Medium" : "Performance");
    composer.addPass(ao);
  }
  const lookTarget = new THREE.Vector3();
  let dof = null;
  if (hi) {
    dof = new DepthOfFieldEffect(camera, { worldFocusDistance: 6, worldFocusRange: 5, bokehScale: 0, resolutionScale: 0.5 });
    dof.target = lookTarget;
    composer.addPass(new EffectPass(camera, dof));
  }
  const bloom = new BloomEffect({ mipmapBlur: true, luminanceThreshold: 0.85, luminanceSmoothing: 0.25, intensity: 0.8, radius: 0.68, levels: lo ? 5 : 8 });
  const tone = new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC });
  const vignette = new VignetteEffect({ offset: 0.32, darkness: 0.5 });
  composer.addPass(new EffectPass(camera, bloom, tone, vignette));
  if (!lo) composer.addPass(new EffectPass(camera, new SMAAEffect({ preset: hi ? SMAAPreset.HIGH : SMAAPreset.MEDIUM })));

  /* ---------------- camera rail ---------------- */
  const posCurve = new THREE.CatmullRomCurve3(RAIL.map((r) => new THREE.Vector3(...r.p)), false, "centripetal", 0.5);
  const lookCurve = new THREE.CatmullRomCurve3(RAIL.map((r) => new THREE.Vector3(...r.l)), false, "centripetal", 0.5);

  // clearance check: every sample along the rail must stay outside all colliders
  function railClearance(samples = 600) {
    let min = Infinity, worst = null; const v = new THREE.Vector3();
    for (let i = 0; i <= samples; i++) {
      posCurve.getPoint(i / samples, v);
      for (const b of colliders) {
        const d = b.distanceToPoint(v);
        if (d < min) { min = d; worst = { t: i / samples, at: v.toArray().map((n) => +n.toFixed(2)), box: [b.min.toArray().map((n) => +n.toFixed(2)), b.max.toArray().map((n) => +n.toFixed(2))] }; }
      }
    }
    return { min: +min.toFixed(3), worst };
  }
  const clearance = railClearance();

  /* resize */
  function resize() {
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.75 ? 68 : camera.aspect < 1.2 ? 58 : 50;
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(resize); ro.observe(canvas);

  /* state */
  let target = 0, prog = 0, lastMove = performance.now(), visible = true, running = true, raf = 0;
  let mouseX = 0, mouseY = 0, mx = 0, my = 0;
  const onPointer = (e) => { mouseX = e.clientX / window.innerWidth - 0.5; mouseY = e.clientY / window.innerHeight - 0.5; };
  window.addEventListener("pointermove", onPointer, { passive: true });
  const tmpV = new THREE.Vector3();
  const clock = new THREE.Timer(); clock.connect && clock.connect(document);

  // frame-time watchdog: downgrade if we cannot keep up
  let slowFrames = 0, scaleDown = 1;

  function applyTime(p) {
    const night = smooth(0.18, 0.82, p);
    updateEnv(night);
    scene.environmentIntensity = lerp(0.95, 0.55, night);
    scene.backgroundIntensity = lerp(0.85, 0.7, night);
    skyMat.uniforms.gainB.value = 1.6;
    sun.intensity = lerp(3.2, 0.0, smooth(0.0, 0.6, night));
    sun.position.y = lerp(10, 2, night);
    moon.intensity = lerp(0, 0.35, night);
    hemi.intensity = lerp(0.35, 0.08, night);
    const lit = smooth(0.25, 0.7, night);
    M.bulb.emissiveIntensity = lerp(0.15, 9, lit);
    M.opal.emissiveIntensity = lerp(0.0, 6, lit);
    poolMat.opacity = lerp(0, 0.65, lit);
    M.glassWarm.emissiveIntensity = lerp(0.05, 2.2, lit);
    M.sign.emissiveIntensity = lerp(0, 0.6, lit);
    warmLights.forEach((L, i) => (L.intensity = lerp(0, lo ? 9 : 6, smooth(0.2 + i * 0.05, 0.75, night))));
    bloom.luminanceMaterial.threshold = lerp(0.9, 0.55, lit);
    bloom.intensity = lerp(0.5, 1.05, lit);
    scene.fog.color.setRGB(lerp(0.54, 0.05, night), lerp(0.42, 0.065, night), lerp(0.32, 0.08, night));
    scene.fog.density = lerp(0.010, 0.018, night);
    return night;
  }

  function poseAt(p, t, ox = 0, oy = 0) {
    posCurve.getPoint(p, camera.position);
    lookCurve.getPoint(p, lookTarget);
    camera.position.x += ox * 0.35; camera.position.y -= oy * 0.18;
    camera.lookAt(lookTarget);
    const night = applyTime(p);
    for (const k in protos) protos[k].update(t); // wind in the leaves
    M.water.normalMap.offset.set(t * 0.01, t * 0.007);
    return night;
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!visible || !running) return;
    clock.update(); const dt = Math.min(0.05, clock.getDelta());
    const t = clock.getElapsed();
    if (Math.abs(target - prog) > 0.3) prog = target; else prog += (target - prog) * (1 - Math.exp(-dt * 5));
    const p = clamp(prog, 0, 0.9999);
    const moving = Math.abs(target - prog) > 0.0005;
    if (moving) lastMove = performance.now();

    mx += (mouseX - mx) * 0.05; my += (mouseY - my) * 0.05;
    const night = poseAt(p, t, mx, my);
    // DOF only while resting
    if (dof) {
      const resting = performance.now() - lastMove > 650;
      const want = resting ? 2.4 : 0;
      dof.bokehScale += (want - dof.bokehScale) * 0.08;
      dof.cocMaterial.worldFocusRange = lerp(5, 8, night);
    }

    composer.render(dt);

    // hotspots
    if (opts.onHotspots) {
      const w = canvas.clientWidth, h = canvas.clientHeight; const out = [];
      STOPS.forEach((s, i) => {
        tmpV.set(...s.anchor);
        const dist = tmpV.distanceTo(camera.position);
        tmpV.project(camera);
        const vis = tmpV.z < 1 && Math.abs(tmpV.x) < 0.92 && Math.abs(tmpV.y) < 0.86 && dist < 24;
        out.push({ i, vis, x: ((tmpV.x + 1) / 2) * w, y: ((1 - tmpV.y) / 2) * h, dist });
      });
      opts.onHotspots(out, p, night);
    }

    // performance watchdog: lower pixel ratio if frames stay slow
    if (dt > 0.034) slowFrames++; else slowFrames = Math.max(0, slowFrames - 1);
    if (slowFrames > 90 && scaleDown > 0.6) {
      scaleDown -= 0.15; slowFrames = 0;
      renderer.setPixelRatio(Math.max(0.75, renderer.getPixelRatio() * 0.85)); resize();
    }
  }
  setProgress(1);
  raf = requestAnimationFrame(frame);

  // expose for QA
  window.__walk = { clearance, colliders: colliders.length, tier, get fps() { return 0; } };

  return {
    setProgress(v) { target = clamp(v); },
    setVisible(v) { visible = v; if (v) clock.update(); },
    /** deterministic single frame, used to pre-render the phone flythrough video */
    renderAt(p, t) { running = false; target = prog = p; poseAt(clamp(p, 0, 0.9999), t); composer.render(1 / 30); },
    clearance,
    stops: STOPS,
    dispose() {
      running = false; cancelAnimationFrame(raf);
      ro.disconnect(); window.removeEventListener("pointermove", onPointer);
      scene.traverse((o) => { if (o.isMesh || o.isInstancedMesh) { o.geometry && o.geometry.dispose(); } });
      disposables.forEach((d) => { try { d.dispose(); } catch (e) {} });
      if (envRT) envRT.dispose();
      pmrem.dispose(); composer.dispose(); renderer.dispose();
      try { renderer.forceContextLoss(); } catch (e) {}
    },
  };
}
