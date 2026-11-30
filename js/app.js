// Shared shell (header, menu, footer), scroll animations, and per-page logic.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const modelUrl = m => `model.html?m=${m.slug}`;
const fine = matchMedia('(pointer: fine)').matches;

// localStorage-backed lists (saved vehicles, recently viewed)
const store = {
  get: k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const HEART = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C1 8.4 3 5 6.4 5c2.1 0 3.6 1.2 4.6 2.6C12 6.2 13.5 5 15.6 5 19 5 21 8.4 19.6 11.7 17.5 16.4 12 21 12 21z"/></svg>`;

let toastTimer;
function toast(msg) {
  let t = $('#toast');
  if (!t) { document.body.insertAdjacentHTML('beforeend', '<div class="toast" id="toast" role="status"></div>'); t = $('#toast'); }
  t.innerHTML = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 2400);
}

function savedCount() {
  const n = store.get('vw-saved').length, c = $('#saved-count');
  if (c) { c.textContent = n; c.classList.toggle('on', n > 0); }
}
function toggleSave(slug, btn) {
  const s = new Set(store.get('vw-saved')), m = bySlug(slug), on = !s.has(slug);
  on ? s.add(slug) : s.delete(slug);
  store.set('vw-saved', [...s]);
  $$(`.save[data-slug="${slug}"]`).forEach(b => b.setAttribute('aria-pressed', on));
  btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
  savedCount();
  toast(on ? `${HEART.replace('fill="none"', 'fill="#E0245E" width="16" height="16"')} ${m.name} saved to your garage` : `${m.name} removed`);
}
// VW roundel (flat 2019 style): V on top, W below, inside a ring. Private learning use only.
const LOGO = `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="miter" stroke-miterlimit="10">
  <circle cx="50" cy="50" r="46"/><path d="M29 12 50 58 71 12"/><path d="M10 33 31 85 50 62 69 85 90 33"/></g></svg>`;

/* ---------- Shell ---------- */
function renderShell() {
  document.body.insertAdjacentHTML('afterbegin', `
  <a class="skip" href="#main">Skip to main content</a>
  <header class="hdr" id="hdr"><div class="wrap">
    <a class="logo" href="index.html" aria-label="Volkswagen home">${LOGO}</a>
    <nav class="nav" aria-label="Primary">
      <a href="models.html">Models</a><a href="index.html#offers">Offers</a><a href="index.html#quiz">Find your VW</a><a href="index.html#owners">Owners</a>
    </nav>
    <div class="hdr-r">
      <button class="icon-btn" id="search-open" aria-label="Search" aria-expanded="false" aria-controls="search">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>
      <a class="icon-btn saved-link" href="models.html?saved=1" aria-label="Saved vehicles"><span style="width:22px;height:22px;display:grid">${HEART}</span><span class="count" id="saved-count">0</span></a>
      <a class="btn btn-ghost hide-sm" style="height:40px;padding:0 18px;font-size:14px" href="models.html">Build yours</a>
      <button class="icon-btn burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
    </div>
  </div></header>
  <div class="menu" id="menu" aria-hidden="true"><div class="wrap menu-grid">
    <div class="menu-models"><h4 class="stag" style="--i:0">Models</h4>
      ${MODELS.map((m, i) => `<a class="stag" style="--i:${i + 1}" href="${modelUrl(m)}">${m.name}<small>from ${money(m.msrp)}</small></a>`).join('')}
    </div>
    ${[
      ['Shop', ['All models|models.html', 'Current offers|index.html#offers', 'Find your VW|index.html#quiz', 'Financing & leasing|#', 'Certified Pre-Owned|#', 'Find a dealer|#']],
      ['Owners', ['Schedule service|#', 'Carefree Coverage|#', 'myVW app|#', 'Recalls|#', 'Owner’s manuals|#', 'Roadside assistance|#']],
      ['About', ['Why VW|index.html#why', 'Shaped by the People|index.html#people', 'Our history|#', 'DriverGear|#', 'Help & support|#']],
    ].map(([h, links], c) => `<div class="menu-col"><h4 class="stag" style="--i:${c * 2}">${h}</h4>${links.map((l, i) => { const [t, u] = l.split('|'); return `<a class="stag" style="--i:${c * 2 + i + 1}" href="${u}">${t}</a>`; }).join('')}</div>`).join('')}
  </div></div>
  <div class="search-scrim" id="search-scrim"></div>
  <div class="search" id="search" role="dialog" aria-label="Search the site"><div class="wrap">
    <form class="search-bar" id="search-form" role="search">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="search-input" type="search" placeholder="Search models, offers, service…" autocomplete="off" aria-label="Search" aria-controls="search-results">
      <button type="button" class="icon-btn" id="search-close" aria-label="Close search">✕</button>
    </form>
    <div id="search-results" aria-live="polite"></div>
  </div></div>`);

  document.body.insertAdjacentHTML('beforeend', `
  <footer class="ftr">
    <div class="ftr-show"><div class="wrap">
      <div class="ftr-big" data-reveal><span>Innovation never stops.</span><span class="lit" aria-hidden="true">Innovation never stops.</span></div>
      <p class="odo">You’ve driven <b id="odo">0.00</b> miles through this site <small>(1 pixel scrolled = 1 foot)</small></p>
    </div></div>
    <div class="ftr-main">
      <nav class="ftr-grid" aria-label="Footer">
        <div><h4>About Volkswagen</h4><a href="index.html#why">Why VW</a><a href="#">Contact Us</a><a href="#">Help Center</a><a href="#">Careers</a><a href="#">Corporate Information</a><a href="#">Newsroom</a><a href="#">US Media Site</a><a href="#">Decarbonization Statements</a></div>
        <div><h4>Shop</h4><a href="models.html">SUVs</a><a href="models.html">EVs</a><a href="models.html">Compacts</a><a href="models.html">Sedans</a><a href="#">Certified Pre-Owned</a><a href="models.html">Build &amp; Price</a><a href="index.html#offers">Current Offers</a><a href="#">Find a Dealer</a><a href="#">Financing &amp; Leasing</a><a href="#">Fleet</a><a href="#">Carefree Shopping</a></div>
        <div><h4>Owners</h4><a href="#">About My Vehicle</a><a href="#">Schedule Service</a><a href="#">Apps &amp; Connected Services</a><a href="#">Ownership Benefits</a><a href="#">Recalls</a><a href="#">Roadside Assistance</a><a href="#">TDI Emissions Modification Lookup</a><a href="#">In-Use Verification Program (IUVP)</a><a href="#">Driver Accessibility Program</a></div>
        <div><h4>Social Media</h4><a href="#">Facebook</a><a href="#">Instagram</a><a href="#">X</a><a href="#">YouTube</a><a href="#">TikTok</a><a href="#">LinkedIn</a></div>
      </nav>
      <div class="ftr-legal">
        <ul><li><a href="#">AdChoices</a></li><li><a href="#">Privacy Statement</a></li><li><a href="#">Website Terms of Use</a></li><li><a href="#">Do Not Sell or Share My Personal Information for Targeted Advertising</a></li><li><a href="#">Cookie Settings</a></li><li><a href="#">California Consumer Notice</a></li><li><a href="#">Electric Vehicle Battery Label</a></li><li><a href="#">How to Disconnect Remote Vehicle Access</a></li><li><a href="#">Industry Guidance for Emergency Responders</a></li></ul>
        <div class="ftr-lang"><a href="#" aria-current="true">English</a><span>|</span><a href="#" lang="es">Español</a></div>
      </div>
      <p class="ftr-copy">© 2026 Recreation project</p>
    </div>
    <div class="ftr-disc">
      <h4>Disclaimer</h4>
      <p>MSRP excludes taxes, title, accessory installation, dealer charges and destination. Dealer sets actual price. EPA estimates for comparison only; your mileage and EV range will vary. Carefree Maintenance covers the first two scheduled services (10k miles/12 months interval). Driver assistance features are not substitutes for attentive driving. Specifications reflect vw.com as of November 2026.</p>
      <p>This is an unofficial learning recreation. Not affiliated with Volkswagen. Computer-generated 3D models; photos via Unsplash.</p>
    </div>
  </footer>`);

  const hdr = $('#hdr'), burger = $('#burger'), menu = $('#menu');
  const hasHero = document.body.classList.contains('has-hero');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('solid', !hasHero || y > 40);
    const hide = y > 500 && y > lastY && !document.body.classList.contains('menu-open');
    hdr.classList.toggle('hide', hide);
    document.body.classList.toggle('hdr-hidden', hide);
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', !open);
    if (open) $('a', menu).focus({ preventScroll: true });
  };
  burger.onclick = () => setMenu(!document.body.classList.contains('menu-open'));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  initSearch(setMenu);
  savedCount();

  // Footer headlights: the beams follow the cursor across "Innovation never stops." (CSS sweeps them until the mouse moves)
  const big = $('.ftr-big');
  big.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = big.getBoundingClientRect();
    big.classList.add('manual');
    big.style.setProperty('--mx', `${e.clientX - r.left}px`);
    big.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  // Odometer: total distance scrolled this visit, across pages
  const odo = $('#odo');
  let feet = +sessionStorage.getItem('vw-odo') || 0, odoY = scrollY, odoTick = 0;
  addEventListener('scroll', () => {
    feet += Math.abs(scrollY - odoY); odoY = scrollY;
    odoTick ||= requestAnimationFrame(() => { odoTick = 0; odo.textContent = (feet / 5280).toFixed(2); });
  }, { passive: true });
  addEventListener('pagehide', () => sessionStorage.setItem('vw-odo', feet));
  odo.textContent = (feet / 5280).toFixed(2);

  // Scroll progress bar
  document.body.insertAdjacentHTML('afterbegin', '<div class="scroll-progress" aria-hidden="true"></div>');
  const bar = $('.scroll-progress');
  addEventListener('scroll', () => bar.style.setProperty('--p', scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)), { passive: true });

  // Intro: logo draws once per session
  if (!reduced && !sessionStorage.getItem('vw-intro')) {
    sessionStorage.setItem('vw-intro', 1);
    document.body.insertAdjacentHTML('afterbegin', `<div class="intro" aria-hidden="true">${LOGO}</div>`);
    const intro = $('.intro');
    setTimeout(() => intro.classList.add('out'), 1500);
    setTimeout(() => intro.remove(), 2700);
  }
}

// Images fade in once loaded instead of popping in
function fadeImages(root = document) {
  $$('img:not(.fade)', root).forEach(im => {
    im.classList.add('fade');
    const done = () => im.classList.add('loaded');
    im.complete && im.naturalWidth ? done() : im.addEventListener('load', done, { once: true });
  });
}

// Buttons gently follow the cursor (mouse only)
function magnetic() {
  if (!fine || reduced) return;
  document.addEventListener('pointermove', e => {
    const b = e.target.closest('.btn, .icon-btn');
    $$('.btn.mag, .icon-btn.mag').forEach(x => x !== b && (x.classList.remove('mag'), (x.style.translate = '')));
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.classList.add('mag');
    b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.2}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
  });
}

/* ---------- Search ---------- */
const PAGES = [
  ['Current offers', 'index.html#offers', 'offers deals lease finance price'],
  ['Find your VW quiz', 'index.html#quiz', 'quiz help choose which car finder'],
  ['Compare all models', 'models.html', 'compare models lineup all build price'],
  ['Electric vehicles', 'models.html', 'ev electric id charging range battery'],
  ['Why VW: safety, value, tech', 'index.html#why', 'why vw safety iq.drive value maintenance tech connected'],
  ['Owners: service, manuals, recalls', 'index.html#owners', 'owners service schedule manuals recalls myvw app warranty carefree roadside'],
  ['Shaped by the People', 'index.html#people', 'history stories bus beetle people community'],
];

function initSearch(setMenu) {
  const panel = $('#search'), scrim = $('#search-scrim'), input = $('#search-input'), out = $('#search-results'), openBtn = $('#search-open');
  const items = [
    ...MODELS.map(m => ({ t: m.name, s: `${m.year} · ${m.body} · from ${money(m.msrp)}`, u: modelUrl(m), img: m.photo, k: `${m.name} ${m.body} ${m.cats.join(' ')} ${m.year}` })),
    ...PAGES.map(([t, u, k]) => ({ t, s: 'Page', u, k: `${t} ${k}` })),
  ];
  const popular = ['Atlas', 'ID. Buzz', 'Golf GTI', 'Electric', 'Service'];
  const row = it => `<a class="sr" href="${it.u}">${it.img ? `<img src="${img(it.img, 160)}" alt="">` : '<span class="sr-ico">→</span>'}<span><b>${it.t}</b><small>${it.s}</small></span></a>`;
  const render = () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      out.innerHTML = `<p class="sr-h">Popular searches</p><div class="chips">${popular.map(p => `<button class="chip" type="button">${p}</button>`).join('')}</div>
        <p class="sr-h">Models</p><div class="sr-grid">${items.filter(i => i.img).slice(0, 4).map(row).join('')}</div>`;
      return;
    }
    const words = q.split(/\s+/);
    const rank = i => { const n = i.t.toLowerCase(); return n === q ? 0 : n.startsWith(q) ? 1 : 2; };
    const hits = items.filter(i => words.every(w => i.k.toLowerCase().includes(w))).sort((a, b) => rank(a) - rank(b));
    out.innerHTML = hits.length
      ? `<p class="sr-h">${hits.length} result${hits.length > 1 ? 's' : ''}</p><div class="sr-grid">${hits.map(row).join('')}</div>`
      : `<p class="sr-h">No results for “${input.value.replace(/[<>&"]/g, '')}”</p><p>Try a model name like “Tiguan”, or “electric”, “offers”, “service”.</p>`;
  };
  const open = on => {
    setMenu(false);
    panel.classList.toggle('on', on); scrim.classList.toggle('on', on);
    openBtn.setAttribute('aria-expanded', on);
    document.body.classList.toggle('search-open', on);
    if (on) { render(); setTimeout(() => input.focus(), 50); } else openBtn.focus({ preventScroll: true });
  };
  openBtn.onclick = () => open(true);
  $('#search-close').onclick = () => open(false);
  scrim.onclick = () => open(false);
  input.oninput = render;
  out.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { input.value = c.textContent; render(); input.focus(); } else if (e.target.closest('a')) open(false); });
  $('#search-form').onsubmit = e => { e.preventDefault(); const first = $('a.sr', out); if (first) location.href = first.href; };
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && panel.classList.contains('on')) open(false);
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); open(true); }
  });
}

/* ---------- Animations ---------- */
function splitWords(el) {
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' ');
}

function countUp(el) {
  const to = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
  if (reduced) return (el.textContent = to.toLocaleString('en-US', { minimumFractionDigits: dec }));
  const t0 = performance.now(), dur = 1600;
  const tick = t => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = (to * e).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function observeReveals(root = document) {
  $$('.words', root).forEach(el => !el.dataset.split && (splitWords(el), (el.dataset.split = 1)));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-count]', e.target).concat(e.target.dataset.count ? [e.target] : []).forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal], .clip, .mask, .words, [data-count]', root).forEach(el => io.observe(el));
}

function dragScroll(el) {
  let down = false, x0, s0, moved;
  el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) { moved = true; el.classList.add('drag'); } el.scrollLeft = s0 - dx; });
  addEventListener('pointerup', () => { down = false; setTimeout(() => el.classList.remove('drag')); });
  el.addEventListener('click', e => moved && e.preventDefault(), true);
}

/* ---------- Shared pieces ---------- */
function modelCard(m, i = 0, opts = {}) {
  const saved = store.get('vw-saved').includes(m.slug);
  return `<article class="mcard" data-cats="${m.cats.join(' ')}" data-slug="${m.slug}" style="--c:${m.color};--d:${i}" data-reveal>
    <button class="save" data-slug="${m.slug}" aria-pressed="${saved}" aria-label="Save ${m.name}">${HEART}</button>
    <a class="ph" href="${modelUrl(m)}" tabindex="-1">${m.badge ? `<span class="badge ${m.badge === 'Electric' ? 'ev' : ''}">${m.badge}</span>` : ''}
      <img loading="lazy" src="${img(m.photo, 800)}" alt="${m.year} Volkswagen ${m.name}"></a>
    <div class="color-bar"></div>
    <div class="body">
      <span class="yr">${m.year} · ${m.body}</span>
      <h3><a href="${modelUrl(m)}">${m.name}</a></h3>
      <span class="price">Starting at <b>${money(m.msrp)}</b></span>
      ${opts.compare ? `<label class="cmp-check"><input type="checkbox" value="${m.slug}"> Compare</label>` : ''}
      <div class="row"><a class="btn btn-dark" href="${modelUrl(m)}">Explore</a><a class="btn btn-ghost" href="${modelUrl(m)}#trims">Build</a></div>
    </div></article>`;
}

function filterChips(container, onChange, extra = []) {
  const cats = [['all', 'All'], ['suv', 'SUV'], ['sedan', 'Sedan'], ['performance', 'Performance'], ['electric', 'Electric'], ...extra];
  container.innerHTML = cats.map(([k, l], i) => `<button class="chip" data-k="${k}" aria-pressed="${i === 0}">${l}</button>`).join('');
  container.onclick = e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip', container).forEach(c => c.setAttribute('aria-pressed', c === b));
    onChange(b.dataset.k);
  };
}

function applyFilter(cards, k) {
  cards.forEach(c => {
    const show = k === 'all' || (k === 'saved' ? store.get('vw-saved').includes(c.dataset.slug) : c.dataset.cats.split(' ').includes(k));
    c.classList.toggle('hidden', !show);
    if (show) c.classList.add('in');
    if (show && !reduced) c.animate([{ opacity: 0, transform: 'translateY(20px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.22,1,.36,1)' });
  });
}

const dash = v => (v == null ? '—' : v);
function compareTable(models) {
  const rows = [
    ['Starting MSRP', m => money(m.msrp)], ['Body', m => m.body], ['Horsepower', m => dash(m.compare.hp)],
    ['Max cargo (cu ft)', m => dash(m.compare.cargo)], ['Seats', m => m.compare.seats], ['Efficiency', m => dash(m.compare.eff)],
  ];
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th></th>${models.map(m => `<th><img src="${img(m.photo, 300)}" alt="">${m.name}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([l, f]) => `<tr><th scope="row">${l}</th>${models.map(m => `<td>${f(m)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

/* ---------- Home ---------- */
function home() {
  // Hero slideshow
  const slides = [
    { m: bySlug('atlas'), photo: PHOTOS.heroAtlas, h: 'Be yourself in the reimagined 2027 Atlas.', p: 'Seat seven (adults, even), with three-zone climate and dual wireless charging. Be your family’s hero. Fancy that.', cta: 'Meet the Atlas' },
    { m: bySlug('golf-gti'), photo: bySlug('golf-gti').photo, h: 'The Golf GTI. Ready when you are.', p: '241 hp and 273 lb-ft of torque. The original hot hatch excites again.', cta: 'Meet the Golf GTI' },
    { m: bySlug('id-buzz'), photo: PHOTOS.heroBuzz, h: 'The bus is back. And it’s electric.', p: 'Room for big adventures, personality for miles, seven spacious seats.', cta: 'Meet the ID. Buzz' },
  ];
  const hero = $('#hero');
  hero.insertAdjacentHTML('afterbegin', slides.map((s, i) => `
    <div class="slide${i === 0 ? ' on' : ''}" aria-hidden="${i !== 0}">
      <img src="${img(s.photo, 2000)}" alt="${s.m.year} Volkswagen ${s.m.name}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
      <div class="hero-copy"><div class="wrap">
        <${i === 0 ? 'h1' : 'h2'} class="words" style="font-size:clamp(44px,7vw,104px)">${s.h}</${i === 0 ? 'h1' : 'h2'}>
        <p>${s.p}</p>
        <div class="ctas"><a class="btn btn-light" href="${modelUrl(s.m)}">${s.cta} <span class="arr">→</span></a><a class="btn btn-ghost" href="${modelUrl(s.m)}#trims">Build yours</a></div>
      </div></div>
    </div>`).join(''));
  $('#bars').innerHTML = slides.map((s, i) => `<button class="bar" aria-label="Show slide ${i + 1}: ${s.m.name}"><i></i></button>`).join('');
  const slideEls = $$('.slide', hero), bars = $$('.bar', hero);
  let cur = 0, timer, paused = reduced;
  const DUR = 7000;
  const show = n => {
    cur = (n + slides.length) % slides.length;
    slideEls.forEach((s, i) => { s.classList.toggle('on', i === cur); s.setAttribute('aria-hidden', i !== cur); });
    bars.forEach((b, i) => { b.classList.remove('on', 'done'); if (i < cur) b.classList.add('done'); });
    void bars[cur].offsetWidth; bars[cur].classList.add('on');
    $$('.words', slideEls[cur]).forEach(w => { w.classList.remove('in'); requestAnimationFrame(() => w.classList.add('in')); });
    schedule();
  };
  const schedule = () => { clearTimeout(timer); if (!paused) timer = setTimeout(() => show(cur + 1), DUR); };
  bars.forEach((b, i) => (b.onclick = () => show(i)));
  const pauseBtn = $('#pause');
  pauseBtn.onclick = () => {
    paused = !paused; hero.classList.toggle('paused', paused);
    pauseBtn.innerHTML = paused ? '▶' : '❚❚'; pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    paused ? clearTimeout(timer) : show(cur + 1);
  };
  if (paused) { hero.classList.add('paused'); pauseBtn.innerHTML = '▶'; }
  hero.style.setProperty('--dur', DUR + 'ms');
  show(0);

  $('#stat-models').dataset.count = MODELS.length;
  $('#stat-from').dataset.count = Math.min(...MODELS.map(m => m.msrp));

  // Drive-by lineup: scroll position inside the pinned section -> horizontal offset
  const drive = $('#drive'), track = $('#drive-track');
  // img/cars/side/: straight side-profile studio renders of Meshy 3D models; img/cars/: background-removed photos (fallback)
  const SIDE = new Set(["taos", "tiguan", "golf-gti", "atlas", "golf-r", "id-buzz"]);
  // Tyres on each side render (image px): [imgW, imgH, front [cx, cy, r], rear [cx, cy, r]].
  // Rear: circle fitted to where the tyre's outline meets the floor (exact). Front: hand-measured hub x, resting
  // on its floor contact, same size as the rear. Meshy builds the front wheels slightly steered (oval), so the
  // render step erased the steered tyre's spill below the car, and the front shows a copy of the straight rear.
  const RIMS = {
    taos: [1800, 670, [358.5, 521.2, 147.8], [1415.1, 521.1, 147.8]], // user-supplied Taos model (models/taos.glb)
    tiguan: [1800, 676, [354.8, 531.6, 144.2], [1442.8, 530.4, 144.2]],
    'golf-gti': [1800, 615, [371.7, 476.2, 138.2], [1483.8, 476.2, 138.2]],
    atlas: [1800, 639, [359.7, 498.8, 138.3], [1418.7, 499.1, 138.3]],
    'golf-r': [1800, 630, [356.2, 491.3, 136.3], [1468.8, 491.9, 136.3]],
    'id-buzz': [1800, 793, [328, 645.7, 145.3], [1485.8, 645.1, 145.3]],
  };
  const pct = v => `${(v * 100).toFixed(3)}%`;
  // Each wheel: a solid dark tyre backing 6% larger than the tyre (hides anything of Meshy's steered front
  // wheel poking out), cut off at the ground line, with a circular crop of the straight REAR wheel + tyre
  // on top that rotates on scroll.
  const rims = slug => {
    if (!RIMS[slug]) return '';
    const [W, H, front, rear] = RIMS[slug], [sx, sy] = rear;
    return [front, rear].map(([cx, cy, R]) => {
      const B = R * 1.06, inset = (B - R) / (2 * B); // backing radius; tyre offset inside it
      return `<span class="rim" aria-hidden="true" style="left:${pct((cx - B) / W)};top:${pct((cy - B) / H)};width:${pct(2 * B / W)};height:${pct(2 * B / H)};--cut:${pct(inset)}"><i></i><b style="inset:${pct(inset)};background-image:url(img/cars/side/${slug}.webp);background-size:${pct(W / (2 * R))} ${pct(H / (2 * R))};background-position:${pct((R - sx) / (2 * R - W))} ${pct((R - sy) / (2 * R - H))}"></b></span>`;
    }).join('');
  };
  // real lengths (m, approximate), so cars keep their true sizes relative to each other, like Rivian's lineup
  const LENGTH = { taos: 4.47, tiguan: 4.54, 'golf-gti': 4.29, atlas: 5.1, 'golf-r': 4.29, 'id-buzz': 4.96 };
  const longest = Math.max(...Object.values(LENGTH));
  const lineup = ['taos', 'tiguan', 'golf-gti', 'atlas', 'golf-r', 'id-buzz'].map(bySlug);
  drive.style.setProperty('--n', lineup.length);
  track.innerHTML = lineup.map((m, i) => `
    <article class="dpanel" data-slug="${m.slug}" style="--len:${m.name.length};--c:${m.color}" aria-label="${m.year} ${m.name}">
      <span class="count">${String(i + 1).padStart(2, '0')} / ${String(lineup.length).padStart(2, '0')} · ${m.body}</span>
      <h2 class="name" aria-hidden="true">${m.name}</h2>
      <div class="stage"><a class="car" href="${modelUrl(m)}" style="--L:${((LENGTH[m.slug] || longest) / longest).toFixed(3)}"><img ${i ? 'loading="lazy"' : ''} src="img/cars/${SIDE.has(m.slug) ? "side/" : ""}${m.slug}.webp" alt="${m.year} Volkswagen ${m.name}">${rims(m.slug)}</a></div>
      <div class="meta">
        <ul class="dspecs">${m.specs.slice(0, 3).map(s => `<li><b>${s.v.toLocaleString('en-US')}<small>${s.u}</small></b><span>${s.l}</span></li>`).join('')}</ul>
        <p>${m.tagline} <span>Starting at ${money(m.msrp)}</span></p>
        <div class="row"><a class="btn btn-dark" href="${modelUrl(m)}">Explore the ${m.name}</a><a class="btn btn-ghost" href="${modelUrl(m)}#trims">Build yours</a></div>
      </div>
    </article>`).join('');
  $('.drive-pin', drive).insertAdjacentHTML('beforeend', `<nav class="drive-nav" aria-label="Jump to model"><i class="drive-bar"></i>${lineup.map((m, i) => `<button data-i="${i}">${m.name}</button>`).join('')}</nav>`);
  const cars = $$('.car', track), navBtns = $$('.drive-nav button', drive), bar = $('.drive-bar', drive);
  const driveSpan = () => drive.offsetHeight - innerHeight;
  navBtns.forEach(b => (b.onclick = () => scrollTo({ top: drive.offsetTop + (b.dataset.i / (lineup.length - 1)) * driveSpan(), behavior: reduced ? 'auto' : 'smooth' })));
  let driveTick = false, active = -1;
  const driveUpdate = () => {
    driveTick = false;
    const r = drive.getBoundingClientRect(), p = Math.min(Math.max(-r.top / driveSpan(), 0), 1);
    const pos = p * (lineup.length - 1);
    // panels are narrower than the screen (--pw), so the next car is already sliding in: no empty white gap
    track.style.transform = `translate3d(calc(${-pos} * var(--pw) + (100vw - var(--pw)) / 2),0,0)`;
    $$('.dpanel', track).forEach((el, i) => el.style.setProperty('--d', Math.min(Math.abs(i - pos), 1).toFixed(3)));
    bar.style.transform = `scaleX(${p})`;
    if (Math.round(pos) !== active) { active = Math.round(pos); navBtns.forEach((b, i) => b.setAttribute('aria-current', i === active)); }
    if (reduced) return;
    const rise = Math.min(Math.max(r.top / innerHeight, 0), 1); // first car climbs in as the section arrives
    // each car runs ahead of its name: offset grows with its distance from centre
    cars.forEach((c, i) => {
      c.style.transform = `translate3d(${(i - pos) * 6}vw,${i ? 0 : rise * 25}vh,0)`;
      // roll the rims by the distance travelled (~0.8 screen widths per car ≈ 3 turns); moving left = anticlockwise
      c.style.setProperty('--spin', `${(i - pos) * 1080 + (i ? 0 : rise * 500)}deg`);
    });
  };
  addEventListener('scroll', () => driveTick || (driveTick = requestAnimationFrame(driveUpdate)), { passive: true });
  addEventListener('resize', driveUpdate);
  driveUpdate();

  // Recently viewed
  const recent = store.get('vw-recent').map(bySlug).filter(Boolean);
  if (recent.length) {
    $('#recent-wrap').hidden = false;
    $('#recent').innerHTML = recent.map((m, i) => `<a href="${modelUrl(m)}" data-reveal style="--d:${i}"><img src="${img(m.photo, 160)}" alt=""><span><b>${m.name}</b><small>from ${money(m.msrp)}</small></span></a>`).join('');
  }

  // Model rail
  const rail = $('#rail');
  rail.innerHTML = MODELS.map((m, i) => modelCard(m, i)).join('');
  filterChips($('#rail-chips'), k => { applyFilter($$('.mcard', rail), k); rail.scrollTo({ left: 0, behavior: 'smooth' }); });
  dragScroll(rail);

  // Quiz
  const answers = {};
  const steps = $$('.quiz .step'), prog = $$('.quiz .progress i');
  const go = n => { steps.forEach((s, i) => s.classList.toggle('on', i === n)); prog.forEach((p, i) => p.classList.toggle('on', i <= n)); };
  $$('.quiz .opt').forEach(b => b.onclick = () => {
    const step = b.closest('.step');
    $$('.opt', step).forEach(o => o.setAttribute('aria-pressed', o === b));
    answers[step.dataset.q] = b.dataset.v;
    const n = steps.indexOf(step);
    setTimeout(() => (n < steps.length - 2 ? go(n + 1) : showResult()), 350);
  });
  $('#quiz-restart').onclick = () => { $$('.quiz .opt').forEach(o => o.setAttribute('aria-pressed', false)); go(0); };
  function showResult() {
    const score = m => {
      let s = 0;
      if (answers.seats === '7') s += m.compare.seats >= 7 ? 5 : -5;
      if (answers.power === 'ev') s += m.cats.includes('electric') ? 5 : -3;
      if (answers.power === 'gas') s += m.cats.includes('electric') ? -5 : 1;
      if (answers.want === 'value') s += (60000 - m.msrp) / 8000;
      if (answers.want === 'fun') s += m.cats.includes('performance') ? 5 : 0;
      if (answers.want === 'space') s += (m.compare.cargo || 40) / 25 + (m.cats.includes('suv') ? 1 : 0);
      return s;
    };
    const top = [...MODELS].sort((a, b) => score(b) - score(a)).slice(0, 2);
    $('#quiz-result').innerHTML = top.map((m, i) => `<a class="result" href="${modelUrl(m)}" style="animation-delay:${i * 120}ms">
      <img src="${img(m.photo, 400)}" alt=""><div><p>${i === 0 ? 'Your best match' : 'Also consider'}</p><h3>${m.name}</h3><p>${m.body} · from ${money(m.msrp)}</p></div></a>`).join('');
    go(steps.length - 1);
  }

  // Sticky chapters: swap image as each chapter enters the middle of the screen
  const chapImgs = $$('.chap-media img');
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const i = +e.target.dataset.i;
    $$('.chap').forEach(c => c.classList.toggle('on', c === e.target));
    chapImgs.forEach((im, j) => im.classList.toggle('on', j === i));
  }), { rootMargin: '-45% 0px -45% 0px' });
  $$('.chap').forEach(c => cio.observe(c));

  // Marquee: duplicate once for a seamless loop
  const mq = $('#marquee');
  mq.insertAdjacentHTML('beforeend', mq.innerHTML.replace(/<figure/g, '<figure aria-hidden="true"'));
}

/* ---------- Models page ---------- */
function modelsPage() {
  const grid = $('#grid'), sortSel = $('#sort');
  let list = [...MODELS];
  const draw = () => { grid.innerHTML = list.map((m, i) => modelCard(m, i % 3, { compare: true })).join(''); observeReveals(grid); restoreChecks(); };
  let current = 'all';
  const empty = $('#empty');
  const filter = k => {
    applyFilter($$('.mcard', grid), (current = k));
    empty.hidden = !(k === 'saved' && !$$('.mcard:not(.hidden)', grid).length);
  };
  filterChips($('#chips'), filter, [['saved', '♥ Saved']]);
  if (new URLSearchParams(location.search).get('saved')) setTimeout(() => $('#chips [data-k="saved"]').click());
  sortSel.onchange = () => {
    const v = sortSel.value;
    list = [...MODELS].sort((a, b) => (v === 'desc' ? b.msrp - a.msrp : v === 'name' ? a.name.localeCompare(b.name) : a.msrp - b.msrp));
    draw(); filter(current);
  };

  // Compare (max 3)
  const picked = new Set();
  const tray = $('#tray'), drawer = $('#drawer'), scrim = $('#scrim');
  function restoreChecks() { $$('.cmp-check input', grid).forEach(c => (c.checked = picked.has(c.value))); }
  grid.addEventListener('change', e => {
    const c = e.target; if (!c.matches('.cmp-check input')) return;
    if (c.checked && picked.size >= 3) { c.checked = false; $('#tray-msg').textContent = 'Compare up to 3 models'; return; }
    c.checked ? picked.add(c.value) : picked.delete(c.value);
    $('#tray-msg').textContent = `${picked.size} selected`;
    tray.classList.toggle('on', picked.size > 0);
  });
  const close = () => { drawer.classList.remove('on'); scrim.classList.remove('on'); };
  $('#tray-go').onclick = () => {
    if (picked.size < 2) { $('#tray-msg').textContent = 'Pick at least 2'; return; }
    $('#drawer-body').innerHTML = compareTable([...picked].map(bySlug));
    drawer.classList.add('on'); scrim.classList.add('on'); $('#drawer-close').focus();
  };
  $('#drawer-close').onclick = close; scrim.onclick = close;
  addEventListener('keydown', e => e.key === 'Escape' && close());
  draw();
}

// Standard amortized loan payment. apr in percent, n in months.
const payment = (principal, apr, n) => {
  const r = apr / 1200;
  return r ? (principal * r) / (1 - Math.pow(1 + r, -n)) : principal / n;
};
console.assert(Math.round(payment(12000, 0, 60)) === 200 && Math.round(payment(30000, 6, 60)) === 580, 'payment() self-check failed');

/* ---------- Model detail page ---------- */
/* ---------- Colour studio: repaint the body panels of a car cutout ---------- */
// How to find the paint on each photo: light (white/silver body), dark (black/grey body), or a hue in degrees.
// ref = typical body brightness in that photo, used to keep the original shading.
// keep = areas never painted (glass, lights, plates, wheels), traced on each cutout in image pixels:
// polygons as [[x,y],...], circles as {c:[x,y,r]}.
const PAINT = {
  taos: { kind: 'light', ref: 0.8, lmin: 0.26, base: '#e9eaec', keep: [[[305, 69], [832, 69], [986, 271], [317, 266]], [[86, 69], [275, 51], [292, 274], [214, 223], [94, 189]], [[789, 583], [1063, 583], [1063, 655], [789, 655]], [[389, 420], [635, 440], [635, 515], [400, 490]], [[1123, 420], [1235, 405], [1235, 497], [1123, 497]]] },
  tiguan: { kind: 'light', ref: 0.82, base: '#eceded', keep: [[[366, 41], [847, 33], [997, 208], [427, 220]], [[98, 65], [212, 41], [345, 46], [355, 212], [244, 195], [90, 187]], [[912, 459], [1148, 459], [1148, 529], [912, 529]], [[489, 329], [774, 358], [765, 420], [537, 394]], [[1202, 329], [1303, 320], [1303, 394], [1202, 394]]] },
  'golf-gti': { kind: 'light', ref: 0.84, base: '#eef0f0', keep: [[[185, 96], [318, 13], [510, 5], [520, 94]], [[559, 103], [589, 20], [687, 30], [731, 108]], [[67, 226], [205, 226], [205, 266], [67, 266]], [[269, 155], [446, 151], [453, 192], [279, 204]], [[28, 148], [55, 148], [55, 200], [28, 200]]] },
  atlas: { kind: 'dark', ref: 0.24, contrast: 0.22, base: '#2b2e35', keep: [[[268, 106], [299, 45], [389, 35], [630, 33], [706, 45], [842, 106], [887, 146], [661, 146], [367, 136], [268, 121]], [[88, 128], [118, 68], [193, 45], [223, 50], [163, 106], [95, 136]], { c: [345, 362, 102] }, { c: [1050, 333, 92] }] },
  'golf-r': { kind: 'hue', hue: 222, wide: true, ref: 0.32, base: '#1f4fb0' },
  'id-buzz': { kind: 'hue', hue: 168, ref: 0.42, base: '#2f8f84' },
};
const SWATCHES = [
  { name: 'Pure White', hex: '#f1f2f0' }, { name: 'Deep Black Pearl', hex: '#16181c' }, { name: 'Pure Grey', hex: '#8b8f93' },
  { name: 'Kings Red', hex: '#b0161f' }, { name: 'Atlantic Blue', hex: '#1d3f80' }, { name: 'Lapiz Blue', hex: '#1f55c4' },
  { name: 'Avocado Green', hex: '#5f6c49' }, { name: 'Copper', hex: '#a5603a' },
];
const smooth = (x, a, b) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };

// Cars with a Meshy 3D model in models/: their colour section is the 3D viewer (js/viewer3d.js) instead
const MODEL3D = new Set(['taos', 'tiguan', 'golf-gti', 'atlas', 'golf-r', 'id-buzz']);

function paintStudio(m) {
  const cfg = PAINT[m.slug], sec = $('#colors');
  if (!cfg || !sec || MODEL3D.has(m.slug)) return;
  const [cA, cB] = $$('.paint', sec), src = $('.studio-src', sec), label = $('.sw-name', sec), btns = $$('.sw', sec);
  let orig, mask, W, H, front = cA, busy = false;
  const ready = () => {
    W = src.naturalWidth; H = src.naturalHeight;
    [cA, cB].forEach(c => { c.width = W; c.height = H; });
    const x = cA.getContext('2d', { willReadFrequently: true });
    x.drawImage(src, 0, 0);
    orig = x.getImageData(0, 0, W, H);
    // rasterise the never-paint areas, softened so their edges blend
    const kc = document.createElement('canvas'); kc.width = W; kc.height = H;
    const kx = kc.getContext('2d', { willReadFrequently: true });
    kx.filter = 'blur(2px)'; kx.fillStyle = '#000';
    (cfg.keep || []).forEach(s => {
      kx.beginPath();
      if (s.c) kx.arc(s.c[0], s.c[1], s.c[2], 0, 7); else s.forEach(([px, py], i) => (i ? kx.lineTo(px, py) : kx.moveTo(px, py)));
      kx.fill();
    });
    const keep = kx.getImageData(0, 0, W, H).data;
    // paint mask (0..1 per pixel), computed once
    const d = orig.data; mask = new Float32Array(W * H);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      if (d[i + 3] < 10) continue;
      const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const l = 0.299 * r + 0.587 * g + 0.114 * b, s = mx ? (mx - mn) / mx : 0;
      let k;
      if (cfg.kind === 'light') k = smooth(l, cfg.lmin ?? 0.3, (cfg.lmin ?? 0.3) + 0.14) * (1 - smooth(s, 0.16, 0.3));
      else if (cfg.kind === 'dark') k = (1 - smooth(l, 0.75, 0.9)) * (1 - smooth(mx - mn, 0.1, 0.2)); // absolute chroma: relative saturation explodes near black
      else {
        let h = 0; const c = mx - mn;
        if (c) h = mx === r ? ((g - b) / c) % 6 : mx === g ? (b - r) / c + 2 : (r - g) / c + 4;
        h = (h * 60 + 360) % 360;
        const dh = Math.min(Math.abs(h - cfg.hue), 360 - Math.abs(h - cfg.hue));
        const [h0, h1, s0, s1] = cfg.wide ? [26, 50, 0.07, 0.18] : [16, 34, 0.14, 0.28]; // wide: catch deep-shadow paint too
        k = (1 - smooth(dh, h0, h1)) * smooth(s, s0, s1) * smooth(l, 0.03, 0.08);
      }
      mask[p] = k * (d[i + 3] / 255) * (1 - keep[i + 3] / 255);
    }
    // soften the mask so stray unpainted pixels don't speckle the paint
    const mi = new ImageData(W, H);
    for (let p = 0; p < mask.length; p++) mi.data[p * 4 + 3] = mask[p] * 255;
    const m1 = document.createElement('canvas'), m2 = document.createElement('canvas');
    m1.width = m2.width = W; m1.height = m2.height = H;
    m1.getContext('2d').putImageData(mi, 0, 0);
    const mx2 = m2.getContext('2d', { willReadFrequently: true });
    mx2.filter = 'blur(1.5px)'; mx2.drawImage(m1, 0, 0);
    const soft = mx2.getImageData(0, 0, W, H).data;
    // blur only fills holes inside paint (max), so glass and edges stay crisp
    for (let p = 0; p < mask.length; p++) mask[p] = Math.max(mask[p], soft[p * 4 + 3] / 255 * (d[p * 4 + 3] / 255) * (1 - keep[p * 4 + 3] / 255));
    cA.getContext('2d').putImageData(orig, 0, 0);
    sec.classList.add('ready');
  };
  const render = (canvas, hex) => {
    const ctx = canvas.getContext('2d');
    if (!hex) return ctx.putImageData(orig, 0, 0);
    const T = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const out = new ImageData(new Uint8ClampedArray(orig.data), W, H), d = out.data;
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      const k = mask[p]; if (!k) continue;
      const l = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      // flattened shading: keeps the car's form but drops dark reflections and blotchy shadows
      const shade = 1 + Math.max(Math.min(l / cfg.ref - 1, 1), -0.6) * (cfg.contrast ?? 0.4);
      for (let c = 0; c < 3; c++) {
        // keep the photo's shading; brighter-than-body pixels (reflections) lift toward white
        const v = T[c] * Math.min(shade, 1.1) + (255 - T[c]) * Math.max(shade - 1, 0) * 0.5;
        d[i + c] = d[i + c] + (v - d[i + c]) * k;
      }
    }
    ctx.putImageData(out, 0, 0);
  };
  btns.forEach(b => b.addEventListener('click', () => {
    if (!orig || busy || b.getAttribute('aria-checked') === 'true') return;
    const s = SWATCHES[+b.dataset.i];
    btns.forEach(x => x.setAttribute('aria-checked', x === b));
    label.textContent = s ? s.name : 'As photographed';
    // paint the hidden canvas, then wipe it across the visible one
    const back = front === cA ? cB : cA;
    render(back, s?.hex);
    busy = true;
    back.classList.remove('wipe'); void back.offsetWidth;
    back.style.zIndex = 2; front.style.zIndex = 1;
    back.classList.add('wipe');
    setTimeout(() => { front = back; busy = false; }, reduced ? 0 : 900);
  }));
  src.complete && src.naturalWidth ? ready() : src.addEventListener('load', ready, { once: true });
}

function modelPage() {
  const m = bySlug(new URLSearchParams(location.search).get('m')) || bySlug('atlas');
  document.title = `${m.year} VW ${m.name}: ${m.body} | Volkswagen`;
  store.set('vw-recent', [m.slug, ...store.get('vw-recent').filter(s => s !== m.slug)].slice(0, 4));
  const isSaved = store.get('vw-saved').includes(m.slug);
  document.documentElement.style.setProperty('--c', m.color);
  // Closest siblings: same category first, then nearest price
  const dist = x => (x.cats.some(c => m.cats.includes(c)) ? 0 : 1e6) + Math.abs(x.msrp - m.msrp);
  const siblings = MODELS.filter(x => x !== m).sort((a, b) => dist(a) - dist(b)).slice(0, 2);
  const storyPhotos = [m.heroPhoto || PHOTOS.steering, PHOTOS.interior, PHOTOS.family];
  const nextIdx = (MODELS.indexOf(m) + 1) % MODELS.length;

  $('#main').innerHTML = `
  <section class="mhero" id="overview">
    <img id="mhero-img" src="${img(m.heroPhoto || m.photo, 2000)}" alt="${m.year} Volkswagen ${m.name}" fetchpriority="high">
    <div class="hero-copy" style="position:absolute;z-index:2"><div class="wrap">
      <div class="yr" data-reveal>${m.year} · ${m.body}</div>
      <h1 class="name words">${m.name}</h1>
      <p data-reveal style="--d:4">${m.tagline}</p>
      <div class="ctas" data-reveal style="--d:6;display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn-light" href="#trims">Build yours <span class="arr">→</span></a>
        <a class="btn btn-ghost" href="#payment">Estimate payment</a>
        <button class="save" data-slug="${m.slug}" aria-pressed="${isSaved}" aria-label="Save ${m.name}" style="position:static;width:52px;height:52px">${HEART}</button></div>
    </div></div>
  </section>

  <nav class="chapnav" aria-label="On this page"><div class="wrap">
    ${[['overview', 'Overview'], ['specs', 'Specs'], ...(PAINT[m.slug] ? [['colors', 'Colours']] : []), ['stories', 'Highlights'], ['features', 'Features'], ['trims', 'Trims'], ['payment', 'Payment'], ['compare', 'Compare'], ['next', 'Next steps']].map(([id, l]) => `<a href="#${id}">${l}</a>`).join('')}
  </div></nav>

  <section class="section" id="specs" style="padding-bottom:40px"><div class="wrap">
    <p class="eyebrow" data-reveal>Starting MSRP ${money(m.msrp)}</p>
    <h2 class="words" style="max-width:900px;margin-bottom:28px">${m.intro.split('.')[0]}.</h2>
    <p class="lead" data-reveal>${m.intro.split('.').slice(1).join('.').trim()}</p>
    <div class="specs" style="margin-top:70px">${m.specs.map((s, i) => `
      <div class="spec" data-reveal style="--d:${i}"><div class="v"><span data-count="${s.v}">0</span><small>${s.u}</small></div><div class="l">${s.l}</div></div>`).join('')}
    </div>
  </div></section>

  ${PAINT[m.slug] ? `<section class="section studio" id="colors"><div class="wrap">
    ${MODEL3D.has(m.slug) ? `
    <p class="eyebrow" data-reveal>360° · Colours</p>
    <h2 class="words">Spin it. Paint it.</h2>
    <div class="v3d" data-model="models/${m.slug}.glb" data-slug="${m.slug}">
      <canvas role="img" aria-label="3D model of the ${m.year} Volkswagen ${m.name}. Drag to rotate."></canvas>
      <div class="v3d-load"><i></i><span>Loading 3D model…</span></div>
      <p class="v3d-hint">Drag to rotate 360°</p>
    </div>` : `
    <p class="eyebrow" data-reveal>Colours</p>
    <h2 class="words">Choose your colour.</h2>
    <div class="studio-stage" data-reveal="zoom">
      <canvas class="paint" aria-hidden="true"></canvas><canvas class="paint next" aria-hidden="true"></canvas>
      <img class="studio-src" src="img/cars/${m.slug}.webp" alt="${m.year} Volkswagen ${m.name} in the selected colour">
    </div>`}
    <div class="swatches" role="radiogroup" aria-label="Paint colour">
      <button class="sw" role="radio" aria-checked="true" data-i="-1" style="--sw:${PAINT[m.slug].base}" title="As photographed"><span class="sr-only">As photographed</span></button>
      ${SWATCHES.map((s, i) => `<button class="sw" role="radio" aria-checked="false" data-i="${i}" style="--sw:${s.hex}" title="${s.name}"><span class="sr-only">${s.name}</span></button>`).join('')}
    </div>
    <p class="sw-name" aria-live="polite">As photographed</p>
    <p class="sw-note">Colour preview. Availability varies by trim and model year.</p>
  </div></section>` : ''}

  <section class="section" id="stories"><div class="wrap">
    ${m.stories.map((s, i) => `<div class="story">
      <div class="ph clip"><img loading="lazy" src="${img(i === 0 ? m.photo : storyPhotos[i], 1400)}" alt=""></div>
      <div data-reveal><p class="eyebrow">0${i + 1}</p><h2>${s.t}</h2><p class="lead">${s.d}</p></div>
    </div>`).join('')}
  </div></section>

  <section class="section" id="features" style="background:var(--surface)"><div class="wrap">
    <p class="eyebrow" data-reveal>Feature by feature</p>
    <h2 class="words" style="margin-bottom:48px">Made to make life a little nicer.</h2>
    <div class="feat">${m.features.map((f, i) => `<div data-reveal style="--d:${i % 4}"><i></i>${f}</div>`).join('')}</div>
  </div></section>

  <section class="section" id="trims"><div class="wrap">
    <p class="eyebrow" data-reveal>Build yours</p>
    <h2 class="words" style="margin-bottom:48px">${m.trims ? 'Pick your trim.' : `The ${m.name}, your way.`}</h2>
    ${m.trims
      ? `<div class="trims">${m.trims.map(([n, p], i) => `<button class="trim" data-reveal style="--d:${i}" data-p="${p}" data-n="${n}" aria-pressed="${i === 0}"><h3>${n}</h3><div class="p">${money(p)}</div><p style="font-size:14px;color:var(--muted);margin-top:6px">Starting MSRP</p></button>`).join('')}</div>`
      : `<p class="lead" data-reveal>Starting at <b>${money(m.msrp)}</b>. Choose your trim, colour, wheels and packages with your dealer, with prices shown up front and no ZIP code needed.</p>`}
  </div></section>

  <section class="section" id="payment" style="padding-top:0"><div class="wrap">
    <p class="eyebrow" data-reveal>Payment estimator</p>
    <h2 class="words" style="margin-bottom:48px">What would it cost per month?</h2>
    <div class="est" data-reveal>
      <div>
        <label><span class="lbl-row">Vehicle price <b id="e-price-o"></b></span>
          <input type="range" id="e-price" min="${m.msrp}" max="${m.trims ? m.trims.at(-1)[1] + 8000 : m.msrp + 15000}" step="500" value="${m.msrp}"></label>
        <label><span class="lbl-row">Down payment <b id="e-down-o"></b></span>
          <input type="range" id="e-down" min="0" max="20000" step="500" value="${Math.round(m.msrp * 0.1 / 500) * 500}"></label>
        <div style="margin-bottom:30px"><span class="lbl-row">Term</span>
          <div class="seg" id="e-term">${[36, 48, 60, 72].map(t => `<button type="button" data-t="${t}" aria-pressed="${t === 60}">${t} mo</button>`).join('')}</div></div>
        <label><span class="lbl-row">APR <b id="e-apr-o"></b></span>
          <input type="range" id="e-apr" min="0" max="12" step="0.1" value="6.9"></label>
      </div>
      <div class="est-card" aria-live="polite">
        <p class="eyebrow" style="color:#fff;opacity:.6">Estimated monthly</p>
        <div class="est-out">$<span id="e-out">0</span><small>/mo</small></div>
        <dl><dt>Amount financed</dt><dd id="e-fin"></dd><dt>Total interest</dt><dd id="e-int"></dd><dt>Total cost</dt><dd id="e-tot"></dd></dl>
        <p style="font-size:12px;opacity:.55;margin-top:24px">Illustrative estimate only. Excludes taxes, fees and incentives. Actual rates set by your lender.</p>
      </div>
    </div>
  </div></section>

  <section class="section" id="compare" style="background:var(--surface)"><div class="wrap">
    <p class="eyebrow" data-reveal>${m.rivals ? 'Versus the competition' : 'Versus the family'}</p>
    <h2 class="words" style="margin-bottom:48px">${m.rivals ? 'See how it stacks up.' : 'Compare with its closest siblings.'}</h2>
    <div data-reveal>${m.rivals
      ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th></th>${m.rivals.cols.map((c, i) => `<th class="${i ? '' : 'us'}">${c}</th>`).join('')}</tr></thead><tbody>${m.rivals.rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td class="${i ? '' : 'us'}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
      : compareTable([m, ...siblings])}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="carefree clip"><img loading="lazy" src="${img(PHOTOS.vanRoad, 1800)}" alt="">
      <p class="eyebrow" style="color:#fff;opacity:.7">Carefree Coverage, standard</p>
      <h2 class="words">Maintenance, covered.</h2>
      <div class="cover">
        <div><b><span data-count="2">0</span> yrs</b>Scheduled maintenance</div>
        <div><b><span data-count="4">0</span> yrs</b>/ 50k mi warranty</div>
        <div><b><span data-count="3">0</span> yrs</b>/ 36k mi roadside</div>
      </div>
    </div>
  </div></section>

  <section class="section" id="next" style="padding-top:0"><div class="wrap">
    <h2 class="words" style="margin-bottom:40px">Here’s what’s next.</h2>
    <div class="next">
      <a href="#trims" data-reveal><p class="eyebrow">Build</p><h3>Build your ${m.name}</h3><span>→</span></a>
      <a href="#" data-reveal style="--d:1"><p class="eyebrow">Dealers</p><h3>Find your ${m.name} dealer</h3><span>→</span></a>
      <a href="${modelUrl(MODELS[nextIdx])}" data-reveal style="--d:2"><p class="eyebrow">Next model</p><h3>${MODELS[nextIdx].name}</h3><span>→</span></a>
    </div>
  </div></section>

  <div class="buildbar" id="buildbar"><span class="lbl">${m.year} ${m.name}</span><span><span id="bb-trim">${m.trims ? m.trims[0][0] + ' · ' : 'From '}</span><b id="bb-price">${money(m.msrp)}</b></span><a class="btn btn-light" href="#trims">Build</a></div>`;

  paintStudio(m);

  // Payment estimator
  const ePrice = $('#e-price'), eDown = $('#e-down'), eApr = $('#e-apr');
  let term = 60, shown = 0, raf;
  const calc = () => {
    const price = +ePrice.value, down = Math.min(+eDown.value, price), fin = price - down;
    const mo = payment(fin, +eApr.value, term), total = mo * term + down;
    $('#e-price-o').textContent = money(price); $('#e-down-o').textContent = money(down); $('#e-apr-o').textContent = (+eApr.value).toFixed(1) + '%';
    $('#e-fin').textContent = money(fin); $('#e-int').textContent = money(Math.round(mo * term - fin)); $('#e-tot').textContent = money(Math.round(total));
    // Tween the big number toward the new value
    cancelAnimationFrame(raf);
    const from = shown, to = Math.round(mo), t0 = performance.now();
    const tick = t => { const p = Math.min(1, (t - t0) / 500); shown = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))); $('#e-out').textContent = shown.toLocaleString('en-US'); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
  };
  [ePrice, eDown, eApr].forEach(i => (i.oninput = calc));
  $('#e-term').onclick = e => { const b = e.target.closest('button'); if (!b) return; term = +b.dataset.t; $$('#e-term button').forEach(x => x.setAttribute('aria-pressed', x === b)); calc(); };
  calc();

  // Trim select updates the floating build bar and the estimator price
  $$('.trim').forEach(t => t.onclick = () => {
    ePrice.value = t.dataset.p; calc();
    $$('.trim').forEach(x => x.setAttribute('aria-pressed', x === t));
    $('#bb-trim').textContent = t.dataset.n + ' · ';
    $('#bb-price').textContent = money(+t.dataset.p);
    $('#bb-price').animate([{ transform: 'scale(1.25)' }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' });
  });

  // Hero parallax + build bar visibility
  const heroImg = $('#mhero-img'), bar = $('#buildbar'), ftr = $('.ftr');
  const onScroll = () => {
    const y = scrollY;
    if (!reduced && y < innerHeight) heroImg.style.transform = `translateY(${y * 0.3}px) scale(${1 + y / 4000})`;
    const nearEnd = ftr.getBoundingClientRect().top < innerHeight;
    bar.classList.toggle('on', y > innerHeight * 0.8 && !nearEnd);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Active chapter in sticky nav
  const links = $$('.chapnav a');
  const nio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
    const on = links.find(a => a.hash === '#' + e.target.id);
    if (on) on.parentElement.scrollTo({ left: on.offsetLeft - on.parentElement.clientWidth / 2 + on.clientWidth / 2, behavior: 'smooth' });
  }), { rootMargin: '-40% 0px -55% 0px' });
  links.forEach(a => { const s = $(a.hash); s && nio.observe(s); });
}

/* ---------- Boot ---------- */
renderShell();
({ home, models: modelsPage, model: modelPage })[document.body.dataset.page]?.();
observeReveals();
fadeImages();
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && fadeImages(n.tagName === 'IMG' ? n.parentNode : n)))).observe(document.body, { childList: true, subtree: true });
magnetic();
document.addEventListener('click', e => {
  const b = e.target.closest('.save');
  if (!b) return;
  e.preventDefault();
  toggleSave(b.dataset.slug, b);
  const savedChip = $('#chips [data-k="saved"][aria-pressed="true"]');
  if (savedChip) savedChip.click(); // refresh the Saved filter on the models page
});
