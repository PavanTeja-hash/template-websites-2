(function () {
  'use strict';

  // Sakhi Homes WhatsApp number: country code + mobile, digits only. Replace before going live.
  // The floating button, the hero finder and the visit form all use this.
  var WHATSAPP_NUMBER = '919849026314';

  var doc = document, root = doc.documentElement;
  var $ = function (s) { return doc.querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var waUrl = function (text) { return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text); };
  var openWa = function (text) {
    var w = window.open(waUrl(text), '_blank', 'noopener');
    if (!w) window.location.href = waUrl(text);
  };
  clearTimeout(window.pcFallback);

  var yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();

  $$('.wa-link').forEach(function (a) {
    a.href = a.href.replace(/wa\.me\/\d+/, 'wa.me/' + WHATSAPP_NUMBER);
  });

  var CK = '<svg viewBox="0 0 24 24" class="ic" stroke-width="2.4" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  /* mobile menu */
  var nl = $('#nl'), burg = $('#burg');
  function setMenu(open) {
    nl.classList.toggle('on', open);
    burg.setAttribute('aria-expanded', open ? 'true' : 'false');
    burg.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burg.addEventListener('click', function () { setMenu(!nl.classList.contains('on')); });
  $$('a', nl).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nl.classList.contains('on')) { setMenu(false); burg.focus(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 860) setMenu(false); });

  function pressGroup(btns, active) {
    btns.forEach(function (x) {
      var on = x === active;
      x.classList.toggle('on', on);
      x.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* rooms */
  var RM = [
    { n: 'Solo Room', t: 'MOST PRIVATE', f: 'For working women who want a door of their own.', p: 15900, img: '/images/room-solo.jpg', alt: 'Private room with a cushioned sofa beside a large window, sheer curtains and potted plants', li: ['Attached washroom', 'AC with separate meter', 'Queen bed, study desk', 'Full-length wardrobe', '3 meals daily', 'Window with grills'] },
    { n: 'Twin Sharing', t: 'MOST BOOKED', f: 'Split the rent with one roommate matched by work hours.', p: 10900, img: null, li: ['Two separate beds', 'Personal wardrobe each', 'Roommate matched by shift', 'Attached washroom', '3 meals daily', 'Reading lamp per bed'] },
    { n: 'Triple Sharing', t: 'BEST VALUE', f: 'For students and interns watching every rupee.', p: 8200, img: '/images/room-triple.jpg', alt: 'Young woman reading on the lower bunk of a blue metal bunk bed in a bright room', li: ['Locker per resident', 'Shared washroom (1 per 3)', 'Study table each', 'Cooler or ceiling fan', '3 meals daily', 'Curtained bunks'] },
    { n: 'Studio', t: 'FOR LONG STAYS', f: 'Your own small apartment inside a safe, staffed home.', p: 19500, img: '/images/room-studio.jpg', alt: 'Bright modern bedroom with a double bed, wooden accent wall and floor-length curtains', li: ['Double bed, sofa chair', 'Kitchenette with fridge', 'Attached washroom', 'AC and smart TV', 'Meals optional', 'Weekly linen change'] }
  ];
  var rpI = 0, roomAnim = false;
  var rimg = $('#rimg'), ric = $('#ric'), frSel = $('#fr');
  function fmt(n) { return '₹' + n.toLocaleString('en-IN'); }
  function setRoom(i) {
    var r = RM[i]; rpI = i;
    var apply = function () {
      $('#rname').textContent = r.n;
      $('#rtag').textContent = r.t;
      $('#rfor').textContent = r.f;
      $('#rpr').innerHTML = fmt(r.p) + '<small> /month</small>';
      $('#rdep').textContent = 'Deposit ' + fmt(r.p) + ', fully refundable';
      if (r.img) { rimg.src = r.img; rimg.alt = r.alt; rimg.hidden = false; ric.hidden = true; }
      else { rimg.hidden = true; ric.hidden = false; }
      $('#rli').innerHTML = r.li.map(function (x) { return '<li>' + CK + x + '</li>'; }).join('');
    };
    var media = r.img ? '#rimg' : '#ric';
    if (window.gsap && roomAnim) {
      gsap.to(['#rp .in>*', '#rimg', '#ric'], {
        opacity: 0, y: 12, duration: 0.22, stagger: 0.02, onComplete: function () {
          apply();
          gsap.fromTo('#rp .in>*', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.04, ease: 'power3.out' });
          gsap.fromTo(media, { opacity: 0, scale: 1.08, y: 0 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out' });
        }
      });
    } else apply();
  }
  var rtb = $$('.rt button');
  rtb.forEach(function (b) {
    b.addEventListener('click', function () { pressGroup(rtb, b); setRoom(+b.dataset.i); });
  });
  setRoom(0);
  roomAnim = true;
  $('#rbtn').addEventListener('click', function () { frSel.value = RM[rpI].n; });

  /* food */
  var FD = [
    [['Breakfast', 'Idli, vada, coconut chutney (Mon) · Pesarattu with ginger chutney (Wed) · Upma (Fri)'], ['Lunch', 'Rice, tomato pappu, bendakaya fry, rasam, curd'], ['Dinner', 'Chapati, mixed veg kurma, lemon rice']],
    [['Breakfast', 'Aloo paratha with curd (Tue) · Poha (Thu) · Chole kulche (Sat)'], ['Lunch', 'Rajma chawal, jeera aloo, salad, chaas'], ['Dinner', 'Phulka, dal makhani, paneer bhurji, rice']],
    [['Breakfast', 'Kerala appam with veg stew'], ['Lunch', 'Hyderabadi chicken or veg dum biryani, mirchi ka salan, raita'], ['Dinner', 'Light khichdi, kadhi, papad, double ka meetha']]
  ];
  var foodAnim = false;
  function setFood(i) {
    $('#dish').innerHTML = FD[i].map(function (d) { return '<div><small>' + d[0] + '</small><span>' + d[1] + '</span></div>'; }).join('');
    if (window.gsap && foodAnim) gsap.from('#dish>div', { x: 40, opacity: 0, stagger: 0.08, duration: 0.5, ease: 'power3.out' });
  }
  var ftb = $$('.ft button');
  ftb.forEach(function (b) {
    b.addEventListener('click', function () { pressGroup(ftb, b); setFood(+b.dataset.f); });
  });
  setFood(0);
  foodAnim = true;

  /* hero finder -> WhatsApp */
  $('#qgo').addEventListener('click', function () {
    openWa('Hi Sakhi Homes, I am looking for a room.\nArea: ' + $('#qa').value + '\nBudget: ' + $('#qb').value + '\nMoving in: ' + $('#qm').value + '\nPlease share available beds.');
  });

  /* visit form -> WhatsApp, with validation */
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var now = new Date();
  var today = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  var fdIn = $('#fd');
  fdIn.min = today;

  function setErr(input, msg) {
    var e = doc.getElementById(input.id + '-err');
    e.textContent = msg || '';
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    return !msg;
  }
  function cleanPhone(v) {
    var d = v.replace(/\D/g, '');
    if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
    else if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
    return d;
  }
  var fn = $('#fn'), fp = $('#fp');
  var checks = {
    fn: function () { return setErr(fn, fn.value.trim().length < 2 ? 'Please enter your name.' : ''); },
    fp: function () { return setErr(fp, /^[6-9]\d{9}$/.test(cleanPhone(fp.value)) ? '' : 'Enter a 10-digit Indian mobile number.'); },
    fd: function () {
      var v = fdIn.value;
      return setErr(fdIn, !v ? 'Pick a visit date.' : (v < today ? 'Pick today or a later date.' : ''));
    }
  };
  Object.keys(checks).forEach(function (k) {
    var el = doc.getElementById(k);
    el.addEventListener('blur', function () { if (el.value) checks[k](); });
    el.addEventListener('input', function () { if (el.getAttribute('aria-invalid')) checks[k](); });
  });

  $('#bf').addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(checks).filter(function (k) { return !checks[k](); });
    if (bad.length) { doc.getElementById(bad[0]).focus(); return; }
    var v = function (id) { return doc.getElementById(id).value; };
    openWa('Hi Sakhi Homes, I want to book a visit.\nName: ' + fn.value.trim() + '\nPhone: ' + cleanPhone(fp.value) + '\nHome: ' + v('fh') + '\nRoom: ' + v('fr') + '\nDate: ' + v('fd') + '\nTime: ' + v('ft') + '\nI am a: ' + v('fw'));
  });

  /* ---------- motion (GSAP + ScrollTrigger + Lenis, all served locally) ---------- */
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!window.gsap || !window.ScrollTrigger || reduce) {
    root.classList.remove('js');
    var nav0 = $('#nav');
    var onS0 = function () { nav0.classList.toggle('sc', window.scrollY > 40); };
    window.addEventListener('scroll', onS0, { passive: true });
    onS0();
    return;
  }
  // Remove the pre-hide class before building tweens so GSAP reads the real end values.
  root.classList.remove('js');
  gsap.registerPlugin(ScrollTrigger);
  root.style.scrollBehavior = 'auto';

  /* smooth scroll */
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href'), t = id.length > 1 && $(id);
        if (!t) return;
        e.preventDefault();
        lenis.scrollTo(t, { offset: -70, duration: 1.4 });
        if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
        t.focus({ preventScroll: true });
      });
    });
  }

  /* nav: hide on scroll down, show on scroll up, never while focus is inside it */
  var nav = $('#nav'), ly = 0;
  function onS(y) {
    nav.classList.toggle('sc', y > 40);
    if (y > 500 && y > ly + 3 && !nav.contains(doc.activeElement) && !nl.classList.contains('on')) nav.classList.add('hid');
    else if (y < ly - 3) nav.classList.remove('hid');
    ly = y;
  }
  if (lenis) lenis.on('scroll', function (l) { onS(l.scroll); });
  else window.addEventListener('scroll', function () { onS(window.scrollY); }, { passive: true });
  nav.addEventListener('focusin', function () { nav.classList.remove('hid'); });

  function split(el) {
    if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    (function walk(n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var f = doc.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { f.appendChild(doc.createTextNode(' ')); return; }
            var o = doc.createElement('span'), i = doc.createElement('span');
            o.className = 'sw'; o.setAttribute('aria-hidden', 'true'); i.textContent = t; o.appendChild(i); f.appendChild(o);
          });
          n.replaceChild(f, c);
        } else if (c.nodeType === 1 && !c.classList.contains('hl')) walk(c);
        else if (c.nodeType === 1) {
          var o = doc.createElement('span'); o.className = 'sw'; o.setAttribute('aria-hidden', 'true');
          var i = doc.createElement('span'); n.replaceChild(o, c); i.appendChild(c); o.appendChild(i);
        }
      });
    })(el);
    return el.querySelectorAll('.sw>span');
  }
  function rev(sel, from) {
    var els = typeof sel === 'string' ? $$(sel) : sel;
    if (!els.length) return;
    gsap.set(els, from);
    ScrollTrigger.batch(els, {
      start: 'top 90%', once: true, onEnter: function (b) {
        gsap.to(b, { x: 0, y: 0, opacity: 1, scale: 1, rotation: 0, duration: 1, stagger: 0.1, ease: 'power3.out', overwrite: 'auto' });
      }
    });
  }

  /* hero intro */
  var hw = split($('#h1'));
  gsap.timeline({ delay: 0.15 })
    .from(hw, { yPercent: 110, duration: 1, stagger: 0.06, ease: 'power4.out' })
    .from('.hx', { y: 24, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=.6')
    .from('.col .a', { y: 120, rotation: -10, opacity: 0, duration: 1.1, ease: 'power3.out' }, '-=.6')
    .from('.col .b', { y: 140, opacity: 0, duration: 1.1, ease: 'power3.out' }, '<.08')
    .from('.col .c', { y: 120, rotation: 10, opacity: 0, duration: 1.1, ease: 'power3.out' }, '<.08');
  gsap.to('.col .a', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.col', start: 'top 80%', end: 'bottom top', scrub: true } });
  gsap.to('.col .c', { yPercent: -16, ease: 'none', scrollTrigger: { trigger: '.col', start: 'top 80%', end: 'bottom top', scrub: true } });

  /* counters */
  $$('[data-c]').forEach(function (b) {
    var to = +b.dataset.c, d = +(b.dataset.d || 0), s = b.dataset.s || '', o = { v: 0 };
    ScrollTrigger.create({
      trigger: b, start: 'top 92%', once: true, onEnter: function () {
        gsap.to(o, { v: to, duration: 1.8, ease: 'power2.out', onUpdate: function () {
          b.textContent = (d ? o.v.toFixed(d) : Math.round(o.v).toLocaleString('en-IN')) + s;
        } });
      }
    });
  });

  /* section headings */
  $$('section h2').forEach(function (h) {
    var w = split(h);
    if (!w.length) return;
    gsap.from(w, { yPercent: 110, duration: 1, stagger: 0.05, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
  });

  /* safety stack: cards shrink and dim as the next one slides over */
  var lys = $$('.ly');
  ScrollTrigger.matchMedia({
    '(min-width:861px)': function () {
      lys.forEach(function (c, i) {
        if (i === lys.length - 1) return;
        gsap.to(c, { scale: 0.92, opacity: 0.55, ease: 'none', scrollTrigger: { trigger: lys[i + 1], start: 'top 85%', end: 'top 30%', scrub: true } });
      });
    }
  });

  /* reveals */
  rev($$('.rv').filter(function (e) { return !e.querySelector('h2'); }), { y: 50, opacity: 0 });
  rev('.bi', { y: 70, opacity: 0, scale: 0.96 });
  rev('.cr:not(.hd)', { x: -30, opacity: 0 });
  $$('.bx img,.px').forEach(function (i) {
    gsap.fromTo(i, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: i.parentElement, scrub: true } });
  });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
