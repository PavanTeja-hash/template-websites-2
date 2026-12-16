/* Materials page: one sample door standing on a slab of stone, turning slowly */
import { THREE, shutterMat, topMat, M } from "./kitchen3d.js";
import { RoomEnvironment } from "three/addons/RoomEnvironment.js";
const release = window.RA && window.RA.hold ? window.RA.hold() : () => {};

const canvas = document.getElementById("sampleCanvas");
if (!canvas) release();
if (canvas) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = THREE.ACESFilmicToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.8;
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 20); cam.position.set(0, 0.62, 2.6); cam.lookAt(0, 0.42, 0);
  const sun = new THREE.DirectionalLight("#fff1dd", 2.4); sun.position.set(2, 3, 2.5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; scene.add(sun);
  scene.add(new THREE.HemisphereLight("#fff", "#8a7a6a", 0.5));
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: 0.18 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const rig = new THREE.Group(); scene.add(rig);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.5), topMat("nero")); slab.position.y = 0.025; slab.castShadow = slab.receiveShadow = true; rig.add(slab);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.78, 0.02), shutterMat("sheesham")); door.position.set(0, 0.05 + 0.39, 0); door.castShadow = true; rig.add(door);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.3, 16), M.brass()); bar.position.set(0.19, 0.5, 0.032); bar.castShadow = true; rig.add(bar);
  for (const y of [0.37, 0.63]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.022, 8), M.brass()); s.rotation.x = Math.PI / 2; s.position.set(0.19, y, 0.02); rig.add(s); }
  addEventListener("ra:sample", (e) => {
    const { kind, id } = e.detail;
    gsap.fromTo(rig.rotation, { y: rig.rotation.y }, { y: rig.rotation.y + Math.PI * 2, duration: 1.4, ease: "power3.inOut" });
    setTimeout(() => { if (kind === "shutter") door.material = shutterMat(id); else slab.material = topMat(id); }, 420);
  });
  // drag to turn
  let drag = false, lx = 0, vel = 0.004;
  canvas.addEventListener("pointerdown", (e) => { drag = true; lx = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => { if (!drag) return; vel = (e.clientX - lx) * 0.01; rig.rotation.y += vel; lx = e.clientX; });
  addEventListener("pointerup", () => (drag = false));
  canvas.style.touchAction = "pan-y"; canvas.style.cursor = "grab";
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(canvas); size();
  let vis = true; new IntersectionObserver((en) => (vis = en[0].isIntersecting)).observe(canvas);
  r.render(scene, cam); release();
  (function loop() { requestAnimationFrame(loop); if (!vis) return; if (!drag) { vel += (0.004 - vel) * 0.03; rig.rotation.y += vel; } r.render(scene, cam); })();
}
