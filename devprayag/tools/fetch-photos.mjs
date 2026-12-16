// Copies the venue photos used by the site into public/img/dp/ and switches images.js to the local copies.
// Run once from the project root:  node tools/fetch-photos.mjs   (Node 18+)
// Local copies load faster, survive changes on devprayagblr.com, and let the WebGL ripple effects run.
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const src = fs.readFileSync(path.join(root, "public/js/images.js"), "utf8");
const files = [...src.matchAll(/p\("([^"]+\.jpg)"/g)].map((m) => m[1]);
let ok = 0;
for (const f of files) {
  const out = path.join(root, "public/img/dp", f);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  try {
    const r = await fetch("https://devprayagblr.com/assets/images/" + f);
    if (!r.ok) throw new Error(r.status);
    fs.writeFileSync(out, Buffer.from(await r.arrayBuffer())); ok++; console.log("ok ", f);
  } catch (e) { console.log("FAIL", f, e.message); }
}
if (ok === files.length) {
  fs.writeFileSync(path.join(root, "public/js/images.js"), src.replace("var LOCAL = false;", "var LOCAL = true;"));
  console.log(`\nAll ${ok} photos saved. images.js now uses the local copies.`);
} else console.log(`\n${ok}/${files.length} saved; images.js left on the live URLs.`);
