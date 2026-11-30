// Lights on: scroll progress through the pinned section drives the headlight start-up sequence.
// Dark → DRL fangs flicker on → amber welcome sweep → LED matrix outside-in → light bar + logo
// → projectors ignite with a flash and lens flare → beams flood → car lines catch the light → launch revealed.
// The markup has the left headlight only; the right one is a mirrored clone made here.
(() => {
  const sec = document.getElementById('lights');
  if (!sec) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const leds = sec.querySelector('.leds');
  // 9 matrix segments along the lower edge of the housing, slanted like the housing
  const segs = [];
  for (let i = 0; i < 9; i++) {
    const t = i / 8, x = 132 + t * 222, y = 176 + t * 13;
    const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', 17); r.setAttribute('height', 5);
    r.setAttribute('transform', `rotate(9 ${x} ${y})`);
    leds.appendChild(r);
  }
  sec.querySelectorAll('.sig .hl').forEach(g => {
    const m = g.cloneNode(true);
    m.removeAttribute('id');
    m.setAttribute('transform', 'translate(1000 0) scale(-1 1)');
    g.after(m);
  });
  // both sides' segments, in the same outer-to-inner order (index 0 = outer)
  sec.querySelectorAll('.leds').forEach(g => segs.push(...g.children));
  const seg = (p, a, b) => Math.min(Math.max((p - a) / (b - a), 0), 1);
  let tick = 0;
  const update = () => {
    tick = 0;
    const r = sec.getBoundingClientRect();
    const p = Math.min(Math.max(-r.top / (r.height - innerHeight), 0), 1);
    const set = (k, v) => sec.style.setProperty(k, v.toFixed(3));
    set('--hint', 1 - seg(p, 0.03, 0.1));
    const drl = seg(p, 0.08, 0.2);
    set('--drl', drl);
    // ignition flicker while the DRL is drawing in, steady once it's on
    set('--drlo', reduced || drl === 0 || drl > 0.6 ? Math.min(drl * 4, 1) : (Math.sin(drl * 70) > -0.2 ? 1 : 0.15));
    const amber = seg(p, 0.16, 0.3);
    set('--amber', amber);
    set('--ambero', amber > 0 && amber < 1 ? 1 : 0);
    segs.forEach((s, n) => { const i = n % 9; s.style.opacity = 0.05 + 0.95 * seg(p, 0.28 + i * 0.018, 0.31 + i * 0.018); }); // outer first
    set('--bar', seg(p, 0.46, 0.55));
    set('--logo', seg(p, 0.5, 0.58));
    const proj = seg(p, 0.58, 0.62);
    set('--proj', proj);
    set('--flash', reduced ? 0 : 0.55 * (seg(p, 0.585, 0.6) - seg(p, 0.6, 0.68))); // brief flare-out as the projectors fire
    set('--beam', seg(p, 0.6, 0.78));
    set('--lines', seg(p, 0.66, 0.86));
    set('--copy', seg(p, 0.8, 0.93));
  };
  addEventListener('scroll', () => tick || (tick = requestAnimationFrame(update)), { passive: true });
  addEventListener('resize', update);
  update();
})();
