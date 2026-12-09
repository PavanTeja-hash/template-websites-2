/* Little Banyan · 3D name train (three.js). Type a name, the letter blocks ride the train around a toy world. */
import * as THREE from "./vendor/three.module.min.js";
import { RoomEnvironment } from "./vendor/RoomEnvironment.js";

const canvas = document.getElementById("nt-canvas");
const input = document.getElementById("kidname");
if (canvas && input) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .92;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 4 / 3, .1, 200);
  camera.position.set(0, 10.5, 17);
  camera.lookAt(0, .4, 0);

  // cartoon shading: three flat tones
  const tones = new Uint8Array([90, 170, 255]);
  const grad = new THREE.DataTexture(tones, 3, 1, THREE.RedFormat);
  grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
  // glossy painted-toy materials with soft studio reflections
  const toon = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .42, metalness: 0, clearcoat: .5, clearcoatRoughness: .35 });
  const matte = (c, flat) => new THREE.MeshStandardMaterial({ color: c, roughness: .9, metalness: 0, flatShading: !!flat });
  const metal = c => new THREE.MeshStandardMaterial({ color: c, roughness: .28, metalness: .85 });
  const INK = 0x2B2140;
  const outline = m => m;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .3;

  scene.add(new THREE.HemisphereLight(0xeaf6ff, 0x6f9f5a, .6));
  const sun = new THREE.DirectionalLight(0xfff3dd, 2.6);
  sun.position.set(6, 14, 8); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 4; sun.shadow.bias = -.0005;
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 40 });
  scene.add(sun);

  const world = new THREE.Group();
  scene.add(world);

  // ground island
  const ground = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 9.6, 1, 64), matte(0x6CC77C));
  ground.position.y = -.5; ground.receiveShadow = true; world.add(outline(ground, 1.012));
  const dirt = new THREE.Mesh(new THREE.CylinderGeometry(9.62, 8.6, 1.6, 64), matte(0xA9744A));
  dirt.position.y = -1.6; world.add(dirt);

  // the oval track
  const RX = 6.4, RZ = 4.2;
  const pt = t => new THREE.Vector3(Math.cos(t * Math.PI * 2) * RX, 0, Math.sin(t * Math.PI * 2) * RZ);
  const curvePts = []; for (let i = 0; i < 200; i++) curvePts.push(pt(i / 200));
  const curve = new THREE.CatmullRomCurve3(curvePts, true);
  const railMat = metal(0xB8BCC8);
  [-.32, .32].forEach(off => {
    const pts = []; for (let i = 0; i <= 200; i++) { const t = i / 200, p = curve.getPointAt(t), tg = curve.getTangentAt(t); const n = new THREE.Vector3(-tg.z, 0, tg.x).normalize(); pts.push(p.clone().addScaledVector(n, off).setY(.12)); }
    const rail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 300, .06, 6, true), railMat);
    world.add(rail);
  });
  const sleeperGeo = new THREE.BoxGeometry(.95, .08, .18), sleeperMat = matte(0x7A4E2C);
  for (let i = 0; i < 70; i++) {
    const t = i / 70, p = curve.getPointAt(t), tg = curve.getTangentAt(t);
    const s = new THREE.Mesh(sleeperGeo, sleeperMat);
    s.position.copy(p).setY(.04); s.lookAt(p.clone().add(tg).setY(.04));
    s.receiveShadow = true; world.add(s);
  }

  // scenery: trees, flowers, a little schoolhouse, a pond
  const tree = (x, z, s = 1, c = 0x3BA55C) => {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.14 * s, .2 * s, 1 * s, 8), matte(0x8B5A33)); trunk.position.y = .5 * s; trunk.castShadow = true; g.add(trunk);
    [[0, 1.3, 0, .75], [.35, 1.05, .1, .5], [-.3, 1.1, -.1, .55]].forEach(([a, b, c2, r]) => {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), matte(c, true)); m.position.set(a * s, b * s, c2 * s); m.castShadow = true; g.add(outline(m, 1.06));
    });
    g.position.set(x, 0, z); world.add(g); return g;
  };
  tree(-7.4, -2.6, 1.15); tree(7.6, 2.4, 1.05, 0x57C26A); tree(-2.2, -7.2, .9, 0x57C26A); tree(3.4, -7, 1.2); tree(-6, 4.8, .85); tree(1.4, 7.4, .9, 0x57C26A);
  tree(0, 0, 1.5); tree(-2.2, .6, .8, 0x57C26A); tree(2.4, -.4, .9, 0x57C26A);

  const school = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(2, 1.2, 1.3), toon(0xFF9F1C)); body.position.y = .6; body.castShadow = true; school.add(outline(body, 1.03));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.6, .9, 4), toon(0xFF5A5F)); roof.position.y = 1.65; roof.rotation.y = Math.PI / 4; roof.scale.z = .75; roof.castShadow = true; school.add(outline(roof, 1.04));
  const door = new THREE.Mesh(new THREE.BoxGeometry(.4, .6, .05), toon(0x8338EC)); door.position.set(0, .3, .67); school.add(door);
  school.position.set(7.2, 0, -5.4); school.rotation.y = -.7; world.add(school);

  const pond = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, .06, 40), new THREE.MeshPhysicalMaterial({ color: 0x5DB8F2, roughness: .05, metalness: .1, clearcoat: 1, transmission: 0 }));
  pond.position.set(-4.6, .02, -6); pond.scale.z = .6; world.add(pond);

  const flowerCols = [0xFF5A5F, 0xFFD23F, 0xFF6FB5, 0x8338EC, 0xffffff];
  const fGeo = new THREE.SphereGeometry(.11, 10, 8);
  for (let i = 0; i < 60; i++) {
    const a = Math.random() * Math.PI * 2, r = 7.6 + Math.random() * 1.4;
    const f = new THREE.Mesh(fGeo, toon(flowerCols[i % flowerCols.length])); f.position.set(Math.cos(a) * r, .1, Math.sin(a) * r); world.add(f);
  }
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.random() * 2.6;
    const f = new THREE.Mesh(fGeo, toon(flowerCols[(i + 2) % flowerCols.length])); f.position.set(Math.cos(a) * r * 1.6, .1, Math.sin(a) * r); if (f.position.length() > 1.2) world.add(f);
  }

  // floating clouds
  const clouds = [];
  const cMat = matte(0xffffff);
  [[-6, 5.5, -4], [5, 6.2, -6], [0, 6.8, -9]].forEach(([x, y, z], k) => {
    const g = new THREE.Group();
    [[0, 0, 0, .9], [.9, -.1, 0, .7], [-.9, -.15, 0, .65], [.4, .4, 0, .6]].forEach(([a, b, c, r]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), cMat); m.position.set(a, b, c); g.add(m); });
    g.position.set(x, y, z); scene.add(g); clouds.push({ g, base: x, k });
  });

  // ---- the train ----
  const COLS = [0xFF5A5F, 0xFF9F1C, 0xFFD23F, 0x3BC47A, 0x3A86FF, 0x8338EC, 0xFF6FB5];
  const HEX = ["#FF5A5F", "#FF9F1C", "#FFC300", "#3BC47A", "#3A86FF", "#8338EC", "#FF6FB5"];
  const wheelGeo = new THREE.CylinderGeometry(.22, .22, .12, 20), wheelMat = metal(0x2E2A38);
  const addWheels = (g, xs, y = .22, z = .36) => xs.forEach(x => [-z, z].forEach(zz => { const w = new THREE.Mesh(wheelGeo, wheelMat); w.rotation.x = Math.PI / 2; w.position.set(x, y, zz); w.userData.wheel = true; g.add(w); }));

  const engine = new THREE.Group();
  {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.7, .25, .8), metal(0x2E2A38)); base.position.y = .32; engine.add(base);
    const boiler = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, 1.1, 20), toon(0xFF5A5F)); boiler.rotation.z = Math.PI / 2; boiler.position.set(.3, .78, 0); boiler.castShadow = true; engine.add(outline(boiler, 1.04));
    const cab = new THREE.Mesh(new THREE.BoxGeometry(.65, .9, .8), toon(0xFF5A5F)); cab.position.set(-.5, .9, 0); cab.castShadow = true; engine.add(outline(cab, 1.03));
    const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(.85, .12, .95), metal(0x2E2A38)); cabRoof.position.set(-.5, 1.41, 0); engine.add(cabRoof);
    const win = new THREE.Mesh(new THREE.BoxGeometry(.35, .3, .82), new THREE.MeshPhysicalMaterial({ color: 0xBDE7FF, roughness: .05, metalness: .2, clearcoat: 1 })); win.position.set(-.5, 1.05, 0); engine.add(win);
    const chim = new THREE.Mesh(new THREE.CylinderGeometry(.13, .09, .45, 16), metal(0x2E2A38)); chim.position.set(.62, 1.25, 0); engine.add(chim);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 10), new THREE.MeshBasicMaterial({ color: 0xFFF3B0 })); lamp.position.set(.9, .8, 0); engine.add(lamp);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(.14, 16, 12), metal(0xE8B93A));
    [.0, .3, .6].forEach(x => { const band = new THREE.Mesh(new THREE.TorusGeometry(.37, .025, 8, 28), metal(0xE8B93A)); band.rotation.y = Math.PI / 2; band.position.set(x, .78, 0); engine.add(band); }); dome.position.set(.15, 1.15, 0); engine.add(dome);
    addWheels(engine, [-.55, .05, .6]);
  }
  engine.traverse(o => { if (o.isMesh) o.castShadow = true; });
  world.add(engine);

  let fontReady = false;
  const letterTex = (ch, hex) => {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
    // painted-wood grain
    x.globalAlpha = .08; x.strokeStyle = "#000"; x.lineWidth = 2;
    for (let i = 0; i < 18; i++) { x.beginPath(); x.moveTo(0, i * 15 + Math.random() * 6); x.bezierCurveTo(80, i * 15 + 8, 170, i * 15 - 6, 256, i * 15 + Math.random() * 6); x.stroke(); }
    x.globalAlpha = 1;
    x.strokeStyle = "rgba(255,255,255,.9)"; x.lineWidth = 12; x.strokeRect(26, 26, 204, 204);
    x.fillStyle = "#ffffff"; x.strokeStyle = "#2B2140"; x.lineWidth = 10; x.lineJoin = "round";
    x.font = `800 170px ${fontReady ? '"Baloo 2"' : "Arial Black, sans-serif"}`;
    x.textAlign = "center"; x.textBaseline = "middle";
    x.strokeText(ch, 128, 140); x.fillText(ch, 128, 140);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  };
  let cars = [];
  const cubeGeo = (() => {
    const r = .12, h = .5 - r, sh = new THREE.Shape();
    sh.moveTo(-h, -.5); sh.lineTo(h, -.5); sh.quadraticCurveTo(.5, -.5, .5, -h); sh.lineTo(.5, h); sh.quadraticCurveTo(.5, .5, h, .5);
    sh.lineTo(-h, .5); sh.quadraticCurveTo(-.5, .5, -.5, h); sh.lineTo(-.5, -h); sh.quadraticCurveTo(-.5, -.5, -h, -.5);
    const g = new THREE.ExtrudeGeometry(sh, { depth: .84, bevelEnabled: true, bevelThickness: .08, bevelSize: .0, bevelSegments: 3, curveSegments: 6 });
    g.translate(0, 0, -.42); g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const nz = n.getZ(i);
      if (nz > .5) uv.setXY(i, p.getX(i) + .5, p.getY(i) + .5);
      else if (nz < -.5) uv.setXY(i, .5 - p.getX(i), p.getY(i) + .5);
    }
    uv.needsUpdate = true; return g;
  })();
  function buildCars(name) {
    cars.forEach(c => { world.remove(c.g); c.mats.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
    cars = [];
    [...name].forEach((ch, i) => {
      const g = new THREE.Group();
      const bed = new THREE.Mesh(new THREE.BoxGeometry(1.15, .22, .8), metal(0x2E2A38)); bed.position.y = .32; g.add(bed);
      const tray = new THREE.Mesh(new THREE.BoxGeometry(1.2, .14, .9), toon(COLS[(i + 3) % COLS.length])); tray.position.y = .48; g.add(tray);
      addWheels(g, [-.32, .32]);
      const hex = HEX[i % HEX.length];
      const side = new THREE.MeshPhysicalMaterial({ map: letterTex(ch, hex), roughness: .5, clearcoat: .4, clearcoatRoughness: .3 });
      const top = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(hex), roughness: .5, clearcoat: .4, clearcoatRoughness: .3 });
      const cube = new THREE.Mesh(cubeGeo, [side, top]); cube.position.y = .96; cube.castShadow = true;
      g.add(cube);
      g.traverse(o => { if (o.isMesh) o.castShadow = true; });
      world.add(g);
      cars.push({ g, cube, mats: [side, top], phase: Math.random() * 6 });
      // drop the block in
      cube.position.y = 4; cube.userData.drop = .03 * i;
    });
  }
  const clean = v => (v.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10)) || "HELLO";
  let current = "";
  const rebuild = () => { const n = clean(input.value); if (n !== current) { current = n; buildCars(n); } };
  (document.fonts ? document.fonts.load('800 170px "Baloo 2"').then(() => { fontReady = true; }).catch(() => {}) : Promise.resolve()).finally(() => { current = ""; rebuild(); });
  let deb = 0;
  input.addEventListener("input", () => { clearTimeout(deb); deb = setTimeout(rebuild, 180); });

  // smoke
  const puffs = [], puffGeo = new THREE.SphereGeometry(.2, 12, 10);
  const puffMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true });
  const chimneyWorld = new THREE.Vector3();
  function puff(n = 1) {
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(puffGeo, puffMat.clone());
      engine.localToWorld(chimneyWorld.set(.62, 1.5, 0)); world.worldToLocal(chimneyWorld);
      m.position.copy(chimneyWorld); m.userData = { life: 0, vx: (Math.random() - .5) * .01, vy: .025 + Math.random() * .015 };
      world.add(m); puffs.push(m);
    }
  }

  // drag to spin the world
  let rotY = -.35, vel = 0, dragging = false, lx = 0, tilt = 0;
  canvas.addEventListener("pointerdown", e => { dragging = true; lx = e.clientX; vel = 0; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", e => { if (!dragging) return; const dx = Math.max(-60, Math.min(60, e.clientX - lx)); lx = e.clientX; vel = dx * .006; rotY += vel; });
  const up = () => { dragging = false; };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);

  // buttons
  let speed = .028, fast = false, bounce = 0;
  const speedBtn = document.getElementById("nt-speed");
  speedBtn && speedBtn.addEventListener("click", () => { fast = !fast; speed = fast ? .06 : .028; speedBtn.textContent = fast ? "Slow down" : "Go faster"; });
  let ac = null;
  const whistle = () => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .05); g.gain.setValueAtTime(.12, t + .5); g.gain.linearRampToValueAtTime(0, t + .75);
      [523, 659, 784].forEach(f => { const o = ac.createOscillator(); o.type = "triangle"; o.frequency.setValueAtTime(f, t); o.connect(g); o.start(t); o.stop(t + .8); });
    } catch (e) { }
  };
  const toot = document.getElementById("nt-toot");
  toot && toot.addEventListener("click", () => { whistle(); puff(8); bounce = 1; });

  // size
  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(0, w < 500 ? 14 : 11.2, w < 500 ? 23.5 : 18.8);
    camera.lookAt(0, -.9, 0);
    camera.updateProjectionMatrix();
  }
  size(); addEventListener("resize", size);

  // loop, only while visible
  let visible = false, t0 = 0, last = performance.now(), smokeT = 0;
  let running = false;
  const kickLoop = () => { if (running || !visible || document.hidden) return; running = true; last = performance.now(); requestAnimationFrame(loop); };
  new IntersectionObserver(es => { visible = es[0].isIntersecting; kickLoop(); }, { rootMargin: "100px" }).observe(canvas);
  document.addEventListener("visibilitychange", kickLoop);
  const tmp = new THREE.Vector3(), ahead = new THREE.Vector3();
  function place(obj, t) {
    t = ((t % 1) + 1) % 1;
    curve.getPointAt(t, tmp); curve.getPointAt((t + .002) % 1, ahead);
    obj.position.set(tmp.x, obj === engine ? obj.position.y : 0, tmp.z);
    // point the model's nose (+X) along the track, in the world group's own space
    obj.rotation.set(0, Math.atan2(-(ahead.z - tmp.z), ahead.x - tmp.x), 0);
  }
  function loop(now) {
    if (!visible || document.hidden) { running = false; return; }
    const dt = Math.min(.033, (now - last) / 1000); last = now;
    if (!reduce) t0 += speed * dt * 2;
    if (!dragging) { vel *= .95; rotY += vel; if (Math.abs(vel) < .0002) rotY += .0012; }
    world.rotation.y = rotY;

    bounce *= .9; engine.position.y = Math.abs(Math.sin(now * .03)) * .2 * bounce;
    place(engine, t0);
    cars.forEach((c, i) => {
      place(c.g, t0 - .062 - .041 * i);
      if (c.cube.userData.drop >= 0) {
        c.cube.userData.drop -= dt;
        if (c.cube.userData.drop < 0) { c.cube.userData.v = 0; c.cube.userData.drop = -1; }
      } else {
        const target = 1.06 + Math.sin(now * .004 + c.phase) * .05;
        if (c.cube.position.y > target + .02) { c.cube.userData.v = (c.cube.userData.v || 0) - dt * 18; c.cube.position.y = Math.max(target, c.cube.position.y + c.cube.userData.v * dt); if (c.cube.position.y === target) c.cube.userData.v = 0; }
        else { c.cube.position.y = target; c.cube.userData.v = 0; }
        c.cube.rotation.y = Math.sin(now * .002 + c.phase) * .12;
      }
    });
    [engine, ...cars.map(c => c.g)].forEach(g => g.children.forEach(m => { if (m.userData.wheel) m.rotation.y -= speed * 9; }));
    smokeT += dt; if (smokeT > (fast ? .14 : .26)) { smokeT = 0; puff(1); }
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i], u = p.userData; u.life += dt;
      p.position.x += u.vx; p.position.y += u.vy; p.scale.setScalar(1 + u.life * 2.2); p.material.opacity = Math.max(0, 1 - u.life / 1.6);
      if (u.life > 1.6) { world.remove(p); p.material.dispose(); puffs.splice(i, 1); }
    }
    clouds.forEach(c => { c.g.position.x = c.base + Math.sin(now * .0002 + c.k) * 1.5; });
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }
}
