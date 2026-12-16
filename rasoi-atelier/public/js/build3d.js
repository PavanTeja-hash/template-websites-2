/* Home: the 3D build scene below the statement, as pre-rendered HD frames.
   Rendered once from the same three.js kitchen, so it plays smoothly on any phone or laptop.
   Laptops: pinned, scroll drives the assembly, the camera walk and the doors.
   Phones and tablets: plays by itself when it comes into view. */
const sec = document.getElementById("build");
const canvas = document.getElementById("buildCanvas");
const bar = document.getElementById("buildBar");
const caps = [...document.querySelectorAll(".build__cap p")];
const desk = matchMedia("(min-width: 861px) and (hover: hover) and (pointer: fine)").matches;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (sec && canvas) {
  const N = 90, ctx = canvas.getContext("2d");
  const set = () => (canvas.clientWidth / Math.max(1, canvas.clientHeight) < 1 ? "p" : "l");
  const theme = () => document.documentElement.dataset.theme || "ivory";
  let cur = set(), want = 0, target = 0, lastSeek = 0, raf = 0, visible = false;
  const cache = {};
  function load(s) {
    const key = theme() + "/" + s; if (cache[key]) return cache[key];
    const arr = (cache[key] = new Array(N)), order = [], seen = new Set();
    [10, 5, 2, 1].forEach((step) => { for (let i = 0; i < N; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); } });
    let k = 0; const next = () => { if (k >= order.length) return; const i = order[k++], im = new Image(); im.decoding = "async"; im.onload = () => { arr[i] = im; if (Math.abs(i - want) < 4) req(); next(); }; im.onerror = next; im.src = `frames/build/${key}/${String(i).padStart(3, "0")}.webp`; };
    for (let c = 0; c < 4; c++) next();
    return arr;
  }
  const pick = (arr, i) => { if (arr[i]) return [arr[i], i]; for (let d = 1; d < N; d++) { if (arr[i - d]) return [arr[i - d], i - d]; if (arr[i + d]) return [arr[i + d], i + d]; } return [null, -1]; };
  function draw() {
    const arr = load(cur), dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(canvas.clientWidth * dpr), H = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const i0 = Math.floor(want), a = want - i0, [im, j] = pick(arr, i0); if (!im) return;
    const s = Math.max(W / im.width, H / im.height), w = im.width * s, h = im.height * s, x = (W - w) / 2, y = (H - h) / 2;
    ctx.drawImage(im, x, y, w, h);
    if (j === i0 && arr[i0 + 1] && a > 0.02) { ctx.globalAlpha = a; ctx.drawImage(arr[i0 + 1], x, y, w, h); ctx.globalAlpha = 1; }
  }
  // ease towards the target frame, then settle on a whole frame so it is crisp
  const tick = () => {
    raf = 0; if (performance.now() - lastSeek > 140) target = Math.round(target);
    const d = target - want; want = Math.abs(d) < 0.01 ? target : want + d * 0.3;
    draw(); if (want !== target) req();
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const seek = (f) => { target = Math.max(0, Math.min(N - 1, f)); lastSeek = performance.now(); req(); setTimeout(req, 160); };
  const showCaps = (p) => caps.forEach((c, i) => { const c0 = 0.2 + i * 0.28, v = Math.max(0, 1 - Math.abs((p - c0) / 0.13)); c.style.opacity = Math.min(1, v * 1.6); c.style.transform = `translateY(${(1 - v) * 20}px)`; });
  addEventListener("ra:theme", () => { load(cur); req(); });
  new ResizeObserver(() => { const s = set(); if (s !== cur) cur = s; req(); }).observe(canvas);
  new IntersectionObserver((en) => { if (en[0].isIntersecting) load(cur); }, { rootMargin: "150% 0px" }).observe(sec);
  new IntersectionObserver((en) => (visible = en[0].isIntersecting)).observe(sec);

  if (desk && !reduce) {
    ScrollTrigger.create({
      trigger: sec, start: "top top", end: "+=200%", pin: true, scrub: 0.8, anticipatePin: 1, refreshPriority: 2,
      onUpdate: (self) => { const p = self.progress; seek(p * (N - 1)); bar.style.transform = `scaleX(${p})`; showCaps(p); },
    });
  } else {
    // plays by itself: builds once, then the doors open and close slowly
    let t = 0, last = performance.now(), ci = 0; showCaps(0.2);
    setInterval(() => { if (!visible) return; ci = (ci + 1) % 3; showCaps(0.2 + ci * 0.28); bar.style.transform = `scaleX(${(ci + 1) / 3})`; }, 3200);
    (function loop(now) {
      requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!visible) return;
      t += dt * (reduce ? 10 : 1);
      const p = t < 6 ? t / 6 : 0.72 + 0.28 * Math.cos((t - 6) * 0.45);
      target = want = Math.max(0, Math.min(N - 1, p * (N - 1))); draw();
    })(performance.now());
  }
  ScrollTrigger.sort(); ScrollTrigger.refresh();
}
