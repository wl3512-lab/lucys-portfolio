/* The site footer on every page (plain JS, window.SiteFooter; mounts itself on [data-site-footer]). Lucy, 2026-10-31,
   from user testing: "headers and footers dpnt match about all work etc and build w ai page": one shared footer on
   every page. Restyled 2026-11-28 after a reference she sent (a dark band: one centred line, then four columns of
   muted links under small grey labels): a short hello, then Pages, Selected work, Off hours and Let's connect, and
   "Lucy Liu · New York" at the bottom. No emoji (the site has none), no link back up (Lucy removed it, Nov 18). The CV
   is reached only from About, so it is not here. Arrows follow the site's rule: ↗ only on a link that opens a new tab.
   Off hours, the page itself, joined Pages on 2026-12-01 (Lucy's pick): Other work stopped listing the live visuals and
   art that day, so the four art pieces are reached only through off-hours.html.

   It brings its own styles (built on the tokens in colors_and_type.css), so it looks the same whichever stylesheets a
   page loads. On the home page it sits under the last screen, Lights out, which stays one screen: index.html renders
   the host after <main> and mounts it from a ref. Under a loading screen the footer is inert with the rest of the page:
   page-loader.js holds every element of <body>, and home's lifecycle holds #root. Print hides it. */
(function () {
  'use strict';

  var HELLO = 'Thanks for stopping by. Here\u2019s more of me if you\u2019re curious.';
  var SIGN = 'Lucy Liu \u00b7 New York';

  // ext: opens in a new tab (and takes the arrow). The socials, email and resume match site-header.js and Nav.jsx.
  var GROUPS = [
    { label: 'Pages', links: [
      { text: 'Home', href: 'index.html' },
      { text: 'All work', href: 'work.html' },
      { text: 'With AI', href: 'with-ai.html' },
      { text: 'About', href: 'index.html#about' },
      { text: 'Other work', href: 'other-work.html' },
      { text: 'Off hours', href: 'off-hours.html' },
      { text: 'How I made this site', href: 'portfolio-pet.html' }
    ] },
    { label: 'Selected work', links: [
      { text: 'Chance AI', href: 'chance-ai.html' },
      { text: 'Driftwood', href: 'case-study.html' },
      { text: 'HabitaBull Lifting', href: 'habitabull.html' },
      { text: 'Magnet Fishing', href: 'magnet-fishing.html' },
      { text: 'rep.tools', href: 'reptools.html' },
      { text: 'Portfolio Pet', href: 'portfolio-pet.html' }
    ] },
    { label: 'Off hours', links: [
      { text: 'Demon Nights', href: 'live-visuals-nyc.html' },
      { text: 'Audio Reactive', href: 'audio-reactive.html' },
      { text: 'sompednyc', href: 'https://s0mped.xyz', ext: true }
    ] },
    { label: 'Let\u2019s connect', links: [
      { text: 'LinkedIn', href: 'https://www.linkedin.com/in/lucyliuxyz/', ext: true },
      { text: 'GitHub', href: 'https://github.com/wl3512-lab', ext: true },
      { text: 'Instagram', href: 'https://www.instagram.com/lucyliuxyz/', ext: true },
      { text: 'Email', href: 'mailto:wl3512@nyu.edu' },
      { text: 'Resume (PDF)', href: 'assets/Lucy_Liu_Resume.pdf', ext: true }
    ] }
  ];

  var api = { hello: HELLO, sign: SIGN, groups: GROUPS };
  if (typeof window !== 'undefined') window.SiteFooter = api;
  if (typeof document === 'undefined') return;

  // A dark band (the page's own ground), one centred line, four columns centred as a row; two by two on a phone.
  var CSS =
    '.site-footer{position:relative;z-index:2;box-sizing:border-box;margin:0;' +
    'padding:clamp(56px,9vw,112px) clamp(20px,5vw,48px) calc(28px + env(safe-area-inset-bottom,0px));' +
    'border-top:1px solid var(--border);background:var(--bg);color:var(--fg3);text-align:left}' +
    '.sf-in{display:flex;flex-direction:column;align-items:center;gap:clamp(44px,6vw,80px);margin:0 auto;max-width:1200px}' +
    '.sf-hello{margin:0;max-width:62ch;text-align:center;text-wrap:balance;font:500 clamp(18px,2vw,24px)/1.4 var(--font-ui);color:var(--fg1)}' +
    '.sf-cols{display:grid;grid-template-columns:repeat(4,auto);justify-content:center;column-gap:clamp(32px,6.5vw,104px);row-gap:40px;width:100%}' +
    '.sf-col{min-width:0}' +
    '.sf-h{margin:0 0 18px;font:var(--type-label);letter-spacing:.12em;text-transform:uppercase;color:var(--fg3)}' +
    '.sf-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px}' +
    '.sf-a{display:inline-block;font:400 clamp(16px,1.4vw,20px)/1.35 var(--font-ui);color:var(--fg2);text-decoration:none;transition:color .2s ease}' +
    '.sf-a:hover{color:var(--fg1)}' +
    '.sf-a:focus-visible{color:var(--fg1);outline:2px solid var(--fg-accent);outline-offset:3px;border-radius:2px}' +
    '.sf-ar{margin-left:.3em;font-size:.85em;color:var(--fg3)}' +
    '.sf-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}' +
    '.sf-sign{margin:0;font:var(--type-label);letter-spacing:var(--track-label);color:var(--fg3);text-align:center}' +
    '@media (max-width:760px){' +
      '.sf-in{align-items:stretch}' +
      '.sf-cols{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:24px;row-gap:36px}' +
      '.sf-list{gap:0}' +
      '.sf-a{display:flex;align-items:center;min-height:44px;font-size:17px}' +
    '}' +
    '@media (prefers-reduced-motion:reduce){.sf-a{transition:none}}' +
    '@media print{.site-footer{display:none!important}}';

  function injectStyles() {
    if (document.getElementById('site-footer-styles')) return;
    var st = document.createElement('style');
    st.id = 'site-footer-styles';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  function link(l) {
    var ext = l.ext ? ' target="_blank" rel="noopener noreferrer"' : '';
    var tail = l.ext ? '<span class="sf-ar" aria-hidden="true">\u2197</span><span class="sf-sr"> (opens in a new tab)</span>' : '';
    return '<li><a class="sf-a" href="' + esc(l.href) + '"' + ext + '>' + esc(l.text) + tail + '</a></li>';
  }

  function mount(host) {
    if (!host || host.__siteFooter) return;
    host.__siteFooter = true;
    injectStyles();
    host.classList.add('site-footer');
    var cols = GROUPS.map(function (g, i) {
      return '<div class="sf-col">' +
        '<p class="sf-h" id="sf-h' + i + '">' + esc(g.label) + '</p>' +
        '<ul class="sf-list" aria-labelledby="sf-h' + i + '">' + g.links.map(link).join('') + '</ul>' +
      '</div>';
    }).join('');
    host.innerHTML =
      '<div class="sf-in">' +
        '<p class="sf-hello">' + esc(HELLO) + '</p>' +
        '<nav class="sf-cols" aria-label="Footer">' + cols + '</nav>' +
        '<p class="sf-sign">' + esc(SIGN) + '</p>' +
      '</div>';
  }

  api.mount = mount;
  function auto() { [].forEach.call(document.querySelectorAll('[data-site-footer]'), mount); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto);
  else auto();
})();
