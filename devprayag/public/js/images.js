/* Devprayag photo map. Source: the venue's own website, devprayagblr.com (assets/images/...).
   Hotlinked with referrerPolicy="no-referrer"; a local tonal fallback is used if a photo fails.
   Swap any src for a local file (e.g. "img/kalyani.jpg") once the client sends originals. */
(function () {
  // LOCAL = true once `node tools/fetch-photos.mjs` has copied the photos into public/img/dp/
  var LOCAL = true;
  var B = LOCAL ? "img/dp/" : "https://devprayagblr.com/assets/images/";
  function p(path, w, h, alt, fb) { return { src: B + path, w: w, h: h, alt: alt, fallback: "img/fallback-" + (fb || "day") + ".jpg", url: function () { return B + path; } }; }
  var P = {
    courtyard:  p("cover-img/1.jpg", 1485, 1485, "The courtyard: turned wooden pillars, brass lamp stacks, jali screens and stone walls under a tiled roof"),
    courtyard2: p("venue/courtyard/C1.jpg", 1050, 700, "The courtyard entrance framed by wooden pillars and marigold strings"),
    court3:     p("venue/courtyard/C3.jpg", 1050, 700, "Courtyard detail"),
    stage:      p("venue/f1.jpg", 1050, 700, "The Grand Stage under its curved roof, with the lawn set for a ceremony"),
    stage2:     p("venue/f3.jpg", 1050, 700, "The Grand Stage dressed for an event"),
    lawn:       p("venue/12.jpg", 1200, 800, "The central lawn under a draped tent with gold chairs"),
    lawn2:      p("venue/10.jpg", 1200, 800, "The central open lawn"),
    lawn3:      p("venue/14.jpg", 1200, 800, "The lawn and its stone benches"),
    amphi:      p("venue/amphitheatre/16.jpg", 1125, 750, "The amphitheatre at night under a tree hung with light strands, beside a painted mural wall", "night"),
    amphi2:     p("venue/amphitheatre/15.jpg", 1125, 750, "The stone-tiered amphitheatre"),
    dining:     p("venue/t3.jpg", 1125, 750, "The open-sided dining hall under a high tiled roof"),
    dining2:    p("venue/t5.jpg", 1125, 750, "Dining hall"),
    kalyani:    p("venue/26.jpg", 1125, 750, "The Kalyani, its water covered in pink petals, with stone steps and a brass urli on the central stage"),
    kalyani2:   p("venue/25.jpg", 1125, 750, "The stepped Kalyani dressed for a haldi"),
    kalyani3:   p("venue/28.jpg", 1125, 750, "The Kalyani"),
    kalyani4:   p("venue/30.jpg", 1125, 750, "The Kalyani lit for the evening", "night"),
  };
  function pick(key) { var d = P[key]; return d ? d.src : "img/fallback-day.jpg"; }
  function setImage(img, key, opts) {
    var d = P[key]; opts = opts || {};
    img.referrerPolicy = "no-referrer"; img.decoding = "async"; img.loading = opts.eager ? "eager" : "lazy";
    if (opts.eager) img.fetchPriority = "high";
    if (!d) { img.src = "img/fallback-day.jpg"; return img; }
    if (!img.alt) img.alt = d.alt;
    img.width = d.w; img.height = d.h;
    img.onerror = function () { img.onerror = null; img.src = d.fallback; };
    img.src = d.src; return img;
  }
  function hydrate(root) {
    (root || document).querySelectorAll("img[data-img]").forEach(function (img) {
      if (img.dataset.h) return; img.dataset.h = "1"; setImage(img, img.dataset.img, { eager: img.hasAttribute("data-eager") });
    });
  }
  window.EC_PHOTOS = P; window.ecPick = pick; window.ecSetImage = setImage; window.ecHydrate = hydrate;
})();
