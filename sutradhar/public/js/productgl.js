/* Product page: the Aaram in 3D, turn it with a finger or a mouse */
import { Chair, stage } from "./chair3d.js";
import { OrbitControls } from "three/addons/OrbitControls.js";
const canvas = document.getElementById("pdGL");
if (canvas) {
  try {
    const S = stage(canvas, { fov: 28 });
    const chair = new Chair({ wood: "teak", seat: "cane" }); S.scene.add(chair.group);
    S.cam.position.set(1.5, 1.0, 1.9);
    const c = new OrbitControls(S.cam, canvas); c.target.set(0, 0.38, 0); c.enableDamping = true; c.enablePan = false; c.enableZoom = false; c.autoRotate = true; c.autoRotateSpeed = 1.2; c.minPolarAngle = 0.6; c.maxPolarAngle = 1.45; c.update();
    canvas.addEventListener("pointerdown", () => (c.autoRotate = false));
    let vis = true; new IntersectionObserver((e) => (vis = e[0].isIntersecting)).observe(canvas);
    (function loop() { requestAnimationFrame(loop); if (!vis || (window.ST && ST.leaving)) return; c.update(); S.renderer.render(S.scene, S.cam); })();
  } catch (e) { canvas.parentElement.style.display = "none"; }
}
