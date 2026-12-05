// Hero cover recaps (Lucy, 2026-12-03: covers that "play quick recap on hover", then "show the final iteration and
// design/outcome of each standout project, more descriptive and informational but not overbearing"). Each reel opens
// and ends on the hero's still cover (the poster is the cover, the loop seam exact), walks the final design one screen
// at a time with a numbered caption, and ends on the outcome. Every cut is a short glitch, her pick for the covers.
// render(t) is a pure function of time for scripts/cover-reel.mjs.
(function () {
  const R = window.RECAP, FPS = 30, OPEN = 0.6, SHOT = R.shot || 2.3, OUT = 2.2, CLOSE = 0.5;
  const L = OPEN + R.shots.length * SHOT + OUT + CLOSE;
  const stage = document.getElementById('stage');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  stage.style.background = R.bg; stage.style.color = R.ink;

  const cover = el('img', 'cover'); cover.src = R.cover; stage.appendChild(cover);
  const n = R.shots.length;
  const shots = R.shots.map((s, i) => {
    const box = el('div', 'shot ' + (s.wide ? 'is-wide' : 'is-phones'));
    const media = el('div', 'media');
    s.items = (s.wide ? [s.wide] : s.phones).map((src) => {
      const f = el('div', s.wide ? 'wide' : 'phone'); const im = el('img'); im.src = src; f.appendChild(im); media.appendChild(f); return f;
    });
    const text = el('div', 'text', `<div class="ttl">${s.title}</div><div class="ln">${s.line}</div>`);
    box.appendChild(media); box.appendChild(text); stage.appendChild(box);
    s.from = OPEN + i * SHOT; s.to = s.from + SHOT; s.box = box; s.text = text; return s;
  });
  const out = el('div', 'shot is-out', `<div class="kick">${R.out.kick}</div><div class="big">${R.out.big}</div><div class="ln">${R.out.line}</div>`);
  stage.appendChild(out);
  const outFrom = OPEN + n * SHOT, outTo = outFrom + OUT;
  const bar = el('div', 'bar'); stage.appendChild(bar);
  const GL = 0.16;

  function glitch(k, seed) {
    if (k <= 0) { stage.style.filter = ''; stage.style.clipPath = ''; return 0; }
    const f = Math.floor(k * 5 + seed) % 4;
    stage.style.filter = ['hue-rotate(90deg) saturate(3)', 'invert(1)', 'hue-rotate(-60deg)', 'contrast(1.6)'][f];
    stage.style.clipPath = ['inset(10% 0 45% 0)', 'inset(40% 0 15% 0)', 'inset(0 0 60% 0)', 'inset(25% 0 0 0)'][f];
    return [-14, 10, -6, 4][f];
  }
  function rise(node, k, d = 14) { node.style.opacity = k.toFixed(3); node.style.transform = `translateY(${((1 - k) * d).toFixed(1)}px)`; }

  function render(t) {
    t = ((t % L) + L) % L;
    const end = outTo;
    const coverOn = t < OPEN || t >= end;
    cover.style.visibility = coverOn ? 'visible' : 'hidden';
    cover.style.transform = t < OPEN ? `scale(${(1 + 0.04 * t / OPEN).toFixed(4)})` : '';
    let gk = 0;
    shots.forEach((s, i) => {
      const on = t >= s.from && t < s.to;
      s.box.style.visibility = on ? 'visible' : 'hidden';
      if (!on) return;
      const u = t - s.from;
      s.items.forEach((it, j) => {
        const k = ease((u - j * 0.1) / 0.5);
        it.style.opacity = k.toFixed(3);
        const tilt = ((s.tilt || [])[j] || 0);
        it.style.transform = `translateY(${((1 - k) * 40 - 6 * u / SHOT).toFixed(1)}px) rotate(${tilt}deg)`;
      });
      const kids = s.text.children;
      for (let j = 0; j < kids.length; j++) rise(kids[j], ease((u - 0.15 - j * 0.1) / 0.45));
      if (u < GL) gk = 1 - u / GL;
    });
    const oOn = t >= outFrom && t < outTo;
    out.style.visibility = oOn ? 'visible' : 'hidden';
    if (oOn) { const u = t - outFrom; [...out.children].forEach((c, j) => rise(c, ease((u - 0.1 - j * 0.14) / 0.5), 18)); if (u < GL) gk = 1 - u / GL; }
    if (t >= end && t - end < GL) gk = 1 - (t - end) / GL;
    // a thin progress line along the bottom while the recap runs
    const p = t >= OPEN && t < end ? (t - OPEN) / (end - OPEN) : 0;
    bar.style.transform = `scaleX(${p.toFixed(4)})`; bar.style.opacity = p ? 1 : 0;
    const dx = glitch(gk, Math.floor(t * FPS));
    stage.style.transform = dx ? `translateX(${dx}px)` : '';
  }

  const imgs = [...document.images].map((im) => im.decode ? im.decode().catch(() => {}) : Promise.resolve());
  const ready = Promise.all(imgs).then(() => document.fonts.ready).then(() => { render(0); return true; });
  window.__reel = { render, duration: L, fps: FPS, fonts: [], ready };
  if (!/[?&]export\b/.test(location.search)) ready.then(() => { const t0 = performance.now(); const tick = (x) => { render((x - t0) / 1000); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
  else render(0);
})();
