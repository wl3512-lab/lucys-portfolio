// UX/UI hover demos (Lucy, 2026-12-03: Chance AI and HabitaBull "should be shown as ux ui projects", Driftwood as a
// game; no glitch cuts). One phone plays the final design the way a person uses it: a tap, the next screen pushes in.
// Opens and ends on the hero's still cover with a crossfade. render(t) is a pure function of time for cover-reel.mjs.
(function () {
  const D = window.DEMO, FPS = 30, OPEN = 0.7, STEP = D.step || 1.9, PUSH = D.push || 0.42, TAP = 0.5, CLOSE = 0.7;
  const n = D.steps.length, L = OPEN + n * STEP + CLOSE;
  const stage = document.getElementById('stage');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (x) => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const out = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  stage.style.background = D.bg; stage.style.color = D.ink;

  const scene = el('div', 'scene'); stage.appendChild(scene);
  const side = el('div', 'side', `<div class="kick">${D.kick}</div><div class="name">${D.name}</div>`);
  const caps = el('div', 'caps'); side.appendChild(caps); scene.appendChild(side);
  const phone = el('div', 'phone'), screen = el('div', 'screen'); phone.appendChild(screen); scene.appendChild(phone);
  const dot = el('div', 'tap'); screen.appendChild(dot);
  const shots = D.steps.map((s) => { const im = el('img'); im.src = s.src; screen.insertBefore(im, dot); return im; });
  const capEls = D.steps.map((s) => { const c = el('div', 'cap', s.cap); caps.appendChild(c); return c; });
  const bar = el('div', 'bar'); scene.appendChild(bar);
  const cover = el('img', 'cover'); cover.src = D.cover; stage.appendChild(cover);

  function render(t) {
    t = ((t % L) + L) % L;
    // cover crossfades out at the start and back in at the end
    const cv = t < OPEN ? 1 - ease((t - 0.25) / (OPEN - 0.25)) : t > L - CLOSE ? ease((t - (L - CLOSE)) / (CLOSE - 0.1)) : 0;
    cover.style.opacity = cv.toFixed(3);
    cover.style.transform = `scale(${(1 + 0.03 * (t < OPEN ? t / OPEN : 0)).toFixed(4)})`;
    const u = clamp(t - OPEN, 0, n * STEP - 0.0001);
    const i = Math.min(n - 1, Math.floor(u / STEP)), v = u - i * STEP;
    // the push: the last PUSH seconds of a step slide the next screen in from the right
    const last = i === n - 1;
    const p = last ? 0 : ease((v - (STEP - PUSH)) / PUSH);
    // how the next screen arrives: steps[i+1].in = push (default) | expand (grows from the tap) | pop | drop (this one
    // is dismissed downward, the next is under it). steps[j].after = bounce: a small settle once it has landed.
    const nx = last ? null : D.steps[i + 1], kind = (nx && nx.in) || 'push', tp = D.steps[i].tap || [.5, .5];
    shots.forEach((im, j) => {
      let tf = 'translateX(100%)', cl = '', fl = '', op = 1, z = 1, vis = false;
      if (j === i) {
        vis = true;
        if (kind === 'push') tf = `translateX(${(-30 * p).toFixed(2)}%)`;
        else if (kind === 'drop') { tf = `translateY(${(104 * p).toFixed(2)}%)`; z = 3; }
        else tf = `scale(${(1 - 0.05 * p).toFixed(4)})`;
        if (p > 0 && kind !== 'drop') fl = `brightness(${(1 - 0.3 * p).toFixed(3)})`;
        const a = D.steps[j].after, w = v - 0.0;
        if (a === 'bounce' && w < 0.7 && i > 0) tf = `scale(${(1 + 0.05 * Math.sin(w / 0.7 * Math.PI * 2.5) * (1 - w / 0.7)).toFixed(4)})`;
      } else if (j === i + 1 && p > 0) {
        vis = true; z = 2;
        if (kind === 'push') tf = `translateX(${(100 * (1 - p)).toFixed(2)}%)`;
        else if (kind === 'expand') { tf = 'none'; cl = `circle(${(p * 130).toFixed(2)}% at ${tp[0] * 100}% ${tp[1] * 100}%)`; }
        else if (kind === 'pop') { const b = 1 - Math.pow(1 - p, 3) * Math.cos(p * Math.PI * 1.5); tf = `scale(${(0.86 + 0.14 * b).toFixed(4)})`; op = clamp(p * 1.8); }
        else if (kind === 'drop') { tf = `scale(${(0.95 + 0.05 * p).toFixed(4)})`; fl = `brightness(${(0.7 + 0.3 * p).toFixed(3)})`; z = 1; }
      }
      im.style.transform = tf; im.style.clipPath = cl; im.style.filter = fl; im.style.opacity = op;
      im.style.zIndex = z; im.style.visibility = vis ? 'visible' : 'hidden';
    });
    // the tap: a soft dot lands on the control, presses, lifts as the push starts
    const tap = D.steps[i].tap;
    if (tap && !last) {
      const k = v - (STEP - PUSH - TAP);
      const a = k < 0 ? 0 : k < 0.15 ? k / 0.15 : k < TAP ? 1 : 1 - (k - TAP) / 0.2;
      const s = k < 0.15 ? 1.3 - 0.3 * (k / 0.15) : k < 0.3 ? 1 - 0.18 * Math.sin(((k - 0.15) / 0.15) * Math.PI) : 1;
      dot.style.left = tap[0] * 100 + '%'; dot.style.top = tap[1] * 100 + '%';
      dot.style.opacity = clamp(a).toFixed(3); dot.style.transform = `translate(-50%,-50%) scale(${s.toFixed(3)})`;
    } else dot.style.opacity = 0;
    // captions crossfade with the screens
    capEls.forEach((c, j) => {
      const on = j === i ? 1 - p : j === i + 1 ? p : 0;
      c.style.opacity = on.toFixed(3); c.style.transform = `translateY(${((1 - on) * (j === i ? -10 : 10)).toFixed(1)}px)`;
    });
    bar.style.transform = `scaleX(${(u / (n * STEP)).toFixed(4)})`;
    phone.style.transform = `translateY(${(-6 * u / (n * STEP)).toFixed(1)}px)`;
  }

  const imgs = [...document.images].map((im) => im.decode ? im.decode().catch(() => {}) : Promise.resolve());
  const ready = Promise.all(imgs).then(() => document.fonts.ready).then(() => { render(0); return true; });
  window.__reel = { render, duration: L, fps: FPS, fonts: [], ready };
  if (!/[?&]export\b/.test(location.search)) ready.then(() => { const t0 = performance.now(); const tick = (x) => { render((x - t0) / 1000); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
  else render(0);
})();
