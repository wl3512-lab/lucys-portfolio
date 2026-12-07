/* Dither field: the live background behind the home page's Selected work band (Lucy, 2026-12-07: of the four
   moving backgrounds in docs/projects/standout-layouts/round3.html "i love 2", then of round4.html's extras
   "i liek it all on"). A Bayer-dithered pixel glow over a dithered night, plus: flowing clouds (domain-warped value
   noise), a smoky trail behind the cursor, click/tap ripples, the light taking a project's colours while its cover
   is pointed at, chunky pixels that turn fine near the cursor, and (in CSS, from --lx/--ly/--rx/--ry set here) light
   on the covers' edges and a small tilt. Plain JS, window.DitherField.mount(band, canvas, { covers: [{ el, ramp, glow }] }).
   Draws only while the band is on screen and the tab visible; touch screens get a drifting glow and taps for
   ripples, no tilt; reduced motion draws one still frame. */
(function () {
  'use strict';
  var BASE = [[5, 7, 15], [16, 20, 52], [44, 48, 110], [96, 86, 190], [185, 168, 255]];
  var BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(function (v) { return (v + .5) / 16; });
  var N = 64, R = new Float32Array(N * N);
  for (var i = 0; i < R.length; i++) R[i] = Math.random();
  function sm(t) { return t * t * (3 - 2 * t); }
  function noise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = sm(x - xi), yf = sm(y - yi);
    var a = R[(yi & 63) * N + (xi & 63)], b = R[(yi & 63) * N + ((xi + 1) & 63)], c = R[((yi + 1) & 63) * N + (xi & 63)], d = R[((yi + 1) & 63) * N + ((xi + 1) & 63)];
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  }

  function mount(band, cv, opts) {
    opts = opts || {};
    var covers = opts.covers || [];
    var g = cv.getContext('2d');
    var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = window.matchMedia && matchMedia('(pointer: fine)').matches;
    var S, w, h, img, buf;
    var st = { x: 0, y: 0, on: false, px: 0, py: 0 };
    var gx, gy, trail = [], ripples = [], ramp = BASE.map(function (c) { return c.slice(); }), target = BASE;
    var vis = false, raf = 0, dead = false;

    function size() {
      var bw = cv.clientWidth || band.clientWidth || 1, bh = cv.clientHeight || band.clientHeight || 1;
      S = Math.max(4, Math.ceil(bw / 380));
      w = cv.width = Math.ceil(bw / S); h = cv.height = Math.ceil(bh / S);
      img = g.createImageData(w, h); buf = new Float32Array(w * h);
      if (gx == null) { gx = w / 2; gy = h / 2; }
    }
    size();

    function local(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function onMove(e) {
      var p = local(e); st.x = p.x / S; st.y = p.y / S; st.on = true;
      for (var i = 0; i < covers.length; i++) {
        var el = covers[i].el, tr = el.getBoundingClientRect();
        el.style.setProperty('--lx', (e.clientX - tr.left) + 'px'); el.style.setProperty('--ly', (e.clientY - tr.top) + 'px');
        if (fine) {
          var inside = e.clientX > tr.left && e.clientX < tr.right && e.clientY > tr.top && e.clientY < tr.bottom;
          el.style.setProperty('--ry', inside ? (((e.clientX - tr.left) / tr.width - .5) * 8).toFixed(2) + 'deg' : '0deg');
          el.style.setProperty('--rx', inside ? (-((e.clientY - tr.top) / tr.height - .5) * 8).toFixed(2) + 'deg' : '0deg');
        }
      }
    }
    function onLeave() {
      st.on = false; target = BASE;
      covers.forEach(function (c) { c.el.style.setProperty('--rx', '0deg'); c.el.style.setProperty('--ry', '0deg'); });
    }
    function onDown(e) { var p = local(e); ripples.push({ x: p.x / S, y: p.y / S, t0: performance.now() }); }
    var offs = [];
    function on(el, ev, fn, o) { el.addEventListener(ev, fn, o); offs.push(function () { el.removeEventListener(ev, fn, o); }); }

    function frame(t) {
      for (var k = 0; k < 5; k++) for (var j = 0; j < 3; j++) ramp[k][j] += (target[k][j] - ramp[k][j]) * .06;
      var tx = st.on ? st.x : w / 2 + Math.sin(t * .0004) * w * .3, ty = st.on ? st.y : h / 2 + Math.cos(t * .0005) * h * .2;
      gx += (tx - gx) * .08; gy += (ty - gy) * .08;
      var speed = Math.hypot(st.x - st.px, st.y - st.py); st.px = st.x; st.py = st.y;
      if (st.on) trail.push({ x: st.x, y: st.y, r: 6 + Math.min(18, speed * 1.4), life: 1 });
      trail = trail.filter(function (p) { return (p.life -= .028) > 0; }).slice(-40);
      ripples = ripples.filter(function (r) { return t - r.t0 < 1600; });
      // the trail and ripples go into a buffer, each touching only the pixels near it
      buf.fill(0);
      trail.forEach(function (p) {
        var rr = p.r * p.r, ext = p.r * 2, x0 = Math.max(0, p.x - ext | 0), x1 = Math.min(w - 1, p.x + ext | 0), y0 = Math.max(0, p.y - ext | 0), y1 = Math.min(h - 1, p.y + ext | 0);
        for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) { var dx = x - p.x, dy = y - p.y; buf[y * w + x] += Math.exp(-(dx * dx + dy * dy) / rr) * p.life * .55; }
      });
      ripples.forEach(function (r) {
        var age = (t - r.t0) / 1600, rad = age * 140, ext = rad + 12, amp = (1 - age) * .9;
        var x0 = Math.max(0, r.x - ext | 0), x1 = Math.min(w - 1, r.x + ext | 0), y0 = Math.max(0, r.y - ext | 0), y1 = Math.min(h - 1, r.y + ext | 0);
        for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) { var q = (Math.hypot(x - r.x, y - r.y) - rad) / 5; buf[y * w + x] += Math.exp(-q * q) * amp; }
      });
      var rad = Math.min(w, h) * (.5 + .06 * Math.sin(t * .002)), d = img.data, ts = t * .00012;
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var v = Math.max(0, 1 - Math.hypot((x - gx) * .8, y - gy) / rad);
        v = Math.pow(v, 1.6) + (y / h) * .2;
        var wx = noise(x * .02 + ts, y * .02) * 4, wy = noise(x * .02, y * .02 - ts) * 4;
        v += (noise(x * .03 + wx + ts * 3, y * .035 + wy) - .45) * .55 + buf[y * w + x];
        v = Math.min(.999, Math.max(0, v)) * 4;
        var bx = x, by = y;
        if (!st.on || Math.hypot(x - st.x, y - st.y) > 30) { bx = x >> 1; by = y >> 1; }
        var kk = v | 0, f = v - kk, c = ramp[Math.min(4, kk + (f > BAY[(by & 3) * 4 + (bx & 3)] ? 1 : 0))], o = (y * w + x) * 4;
        d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255;
      }
      g.putImageData(img, 0, 0);
    }

    if (reduced) { frame(0); var ro0 = new ResizeObserver(function () { size(); frame(0); }); ro0.observe(band); return { destroy: function () { ro0.disconnect(); } }; }

    covers.forEach(function (c) {
      on(c.el, 'pointerenter', function () { target = c.ramp || BASE; band.style.setProperty('--dither-glow', c.glow || '#b9a8ff'); });
      on(c.el, 'pointerleave', function () { target = BASE; band.style.setProperty('--dither-glow', '#b9a8ff'); });
    });
    if (fine) { on(band, 'pointermove', onMove, { passive: true }); on(band, 'pointerleave', onLeave); }
    on(band, 'pointerdown', onDown, { passive: true });
    var ro = new ResizeObserver(size); ro.observe(band);
    var io = new IntersectionObserver(function (es) { vis = es[0].isIntersecting; tick(); }); io.observe(band);
    on(document, 'visibilitychange', tick);
    function tick() { if (!raf && vis && !document.hidden && !dead) raf = requestAnimationFrame(loop); }
    function loop(t) { raf = 0; if (!vis || document.hidden || dead) return; frame(t); raf = requestAnimationFrame(loop); }
    frame(0);
    return { destroy: function () { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); offs.forEach(function (f) { f(); }); } };
  }
  window.DitherField = { mount: mount, BASE: BASE };
})();
