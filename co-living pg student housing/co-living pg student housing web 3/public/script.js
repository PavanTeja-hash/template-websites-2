(function () {
  'use strict';

  // Nestora WhatsApp number: country code + mobile, digits only. Replace before going live.
  // Every .wa-link and both WhatsApp forms use this.
  var WHATSAPP_NUMBER = '919822041870';

  var doc = document;
  var $ = function (id) { return doc.getElementById(id); };
  var all = function (sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); };
  var fmt = function (n) { return '₹' + n.toLocaleString('en-IN'); };
  var waUrl = function (text) { return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text); };
  clearTimeout(window.pcFallback);

  var yr = $('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  all('.wa-link').forEach(function (a) {
    a.href = a.href.replace(/wa\.me\/\d+/, 'wa.me/' + WHATSAPP_NUMBER);
  });

  // Nav background on scroll
  var nav = $('nav');
  var onScroll = function () { nav.classList.toggle('sc', window.scrollY > 30); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var nl = $('nl'), burg = $('burg');
  function setMenu(open) {
    nl.classList.toggle('on', open);
    burg.setAttribute('aria-expanded', open ? 'true' : 'false');
    burg.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burg.addEventListener('click', function () { setMenu(!nl.classList.contains('on')); });
  all('a, button', nl).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  window.addEventListener('resize', function () { if (window.innerWidth > 860) setMenu(false); });

  // Reveal on scroll
  var rv = all('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (e) { io.observe(e); });
  } else {
    rv.forEach(function (e) { e.classList.add('in'); });
  }

  // Monthly / semester price toggle
  var tog = all('.tog button');
  tog.forEach(function (b) {
    b.addEventListener('click', function () {
      tog.forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
      var p = b.dataset.plan;
      all('.pr').forEach(function (el) {
        el.innerHTML = fmt(+el.dataset[p]) + '<small> /month' + (p === 's' ? ', billed per semester' : '') + '</small>';
      });
    });
  });

  // Rent estimator
  var st = { who: 'Student', room: 11200, meal: 0, add: {} };
  var dur = $('dur');
  all('.ch').forEach(function (g) {
    var k = g.dataset.g, multi = g.hasAttribute('data-multi'), btns = all('button', g);
    btns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.classList.contains('on') ? 'true' : 'false');
      b.addEventListener('click', function () {
        if (multi) {
          var on = b.classList.toggle('on');
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
          if (on) st.add[b.textContent] = +b.dataset.v; else delete st.add[b.textContent];
        } else {
          btns.forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
          b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
          st[k] = k === 'who' ? b.dataset.v : +b.dataset.v;
        }
        calc();
      });
    });
  });
  dur.addEventListener('input', calc);
  function calc() {
    var m = +dur.value, ad = 0;
    for (var k in st.add) ad += st.add[k];
    var base = st.room + st.meal + ad, d = m >= 12 ? 0.08 : m >= 6 ? 0.05 : 0, t = Math.round(base * (1 - d) / 10) * 10;
    var label = m + (m > 1 ? ' months' : ' month');
    $('durv').textContent = label;
    dur.setAttribute('aria-valuetext', label);
    $('tot').textContent = fmt(t);
    $('disc').textContent = d ? 'Includes ' + (d * 100) + '% discount for ' + (m >= 12 ? '12' : '6') + '+ months' : 'Stay 6+ months to save 5%';
    $('b1').textContent = fmt(st.room);
    $('b2').textContent = (st.meal < 0 ? '- ' : '') + fmt(Math.abs(st.meal));
    $('b3').textContent = fmt(ad);
    $('b4').textContent = fmt(st.room);
    st.total = t; st.m = m;
  }
  calc();
  $('estbook').addEventListener('click', function () {
    var rn = doc.querySelector('[data-g=room] .on').textContent,
        mn = doc.querySelector('[data-g=meal] .on').textContent,
        ad = Object.keys(st.add).join(', ') || 'None';
    window.open(waUrl('Hi Nestora, I used the rent estimator.\nI am a: ' + st.who + '\nRoom: ' + rn + '\nMeals: ' + mn +
      '\nAdd-ons: ' + ad + '\nStay: ' + st.m + ' months\nEstimated rent: ' + fmt(st.total) + '/month\nPlease lock this price for me.'), '_blank', 'noopener');
  });

  // Weekly menu
  var M = [
    ['Kanda poha, chai', 'Chapati, dal tadka, aloo gobi, rice', 'Masala dosa, sambar, chutney'],
    ['Idli, sambar', 'Rajma chawal, salad, curd', 'Pav bhaji, pulao'],
    ['Upma, banana', 'Chicken curry or paneer, roti, rice', 'Veg biryani, raita'],
    ['Aloo paratha, curd', 'Varan bhaat, bhindi, papad', 'Chole, puri, jeera rice'],
    ['Misal pav', 'Kadhi pakora, roti, rice', 'Egg curry or mushroom masala, roti'],
    ['Sabudana khichdi', 'Puran poli, amti, rice (special thali)', 'Pasta night, garlic bread'],
    ['Chole bhature', 'Chicken or veg biryani, gulab jamun', 'Light khichdi, kadhi, papad']
  ];
  var T = ['7:30 to 9:30 am', '12:30 to 2:30 pm', '8:00 to 10:30 pm'], N = ['Breakfast', 'Lunch', 'Dinner'], menu = $('menu');
  function show(i) {
    menu.innerHTML = M[i].map(function (d, j) {
      return '<div class="ml"><span class="t">' + N[j] + '</span><span class="d">' + d + '</span><span class="tm">' + T[j] + '</span></div>';
    }).join('');
  }
  var days = all('#days button');
  days.forEach(function (b, i) {
    b.addEventListener('click', function () {
      days.forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
      show(i);
    });
  });
  // Open on today's menu (Mon = 0)
  var today = (new Date().getDay() + 6) % 7;
  days[today].click();

  // Booking drawer
  var dr = $('dr'), ov = $('ov'), fr = $('fr'), fd = $('fd'), form = $('bf'), lastFocus = null;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var now = new Date();
  fd.min = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  function focusables() { return all('button, input, select, a[href]', dr).filter(function (e) { return !e.disabled; }); }
  function op(room) {
    lastFocus = doc.activeElement;
    if (room) fr.value = room;
    dr.classList.add('on'); ov.classList.add('on');
    dr.setAttribute('aria-hidden', 'false');
    doc.body.style.overflow = 'hidden';
    setTimeout(function () { $('fn').focus(); }, 50);
  }
  function cl() {
    if (!dr.classList.contains('on')) return;
    dr.classList.remove('on'); ov.classList.remove('on');
    dr.setAttribute('aria-hidden', 'true');
    doc.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  all('[data-open]').forEach(function (b) { b.addEventListener('click', function () { op(b.dataset.room); }); });
  ov.addEventListener('click', cl);
  $('x').addEventListener('click', cl);
  doc.addEventListener('keydown', function (e) {
    if (!dr.classList.contains('on')) return;
    if (e.key === 'Escape') { cl(); return; }
    if (e.key === 'Tab') {
      var f = focusables(), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  function setErr(input, msg) {
    var el = $(input.id + '-err');
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    el.textContent = msg || '';
    return !msg;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fn = $('fn'), fp = $('fp');
    var name = fn.value.trim();
    var phone = fp.value.replace(/[\s-]/g, '').replace(/^(\+?91|0)(?=\d{10}$)/, '');
    var ok = setErr(fn, name.length < 2 ? 'Please enter your name.' : '');
    ok = setErr(fp, /^[6-9]\d{9}$/.test(phone) ? '' : 'Enter a 10-digit Indian mobile number.') && ok;
    ok = setErr(fd, !fd.value ? 'Pick a visit date.' : fd.value < fd.min ? 'Pick today or a later date.' : '') && ok;
    if (!ok) { form.querySelector('[aria-invalid=true]').focus(); return; }
    var v = function (id) { return $(id).value.trim(); };
    var msg = 'Hi Nestora, I want to book a free visit.\nName: ' + name + '\nPhone: ' + phone + '\nLocation: ' + v('fl') +
      '\nRoom: ' + v('fr') + '\nFor: ' + v('fg') + '\nDate: ' + v('fd') + (v('fc') ? '\nCollege/Company: ' + v('fc') : '');
    window.open(waUrl(msg), '_blank', 'noopener');
    cl();
  });
})();
