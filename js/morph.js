// Particle morph: ~16k particles (7k on phones), each coloured by a pixel of a real car photo, re-form into the next car as you scroll.
// The cursor (or a finger) pushes particles away; springs pull them back into shape.
(() => {
  const section = document.getElementById('morph');
  const canvas = document.getElementById('morph-canvas');
  if (!section || !canvas) return;
  const ctx = canvas.getContext('2d');
  const caps = [...section.querySelectorAll('.morph-cap')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = innerWidth < 700 ? 7000 : 16000;
  const STAGES = [{ logo: true }, { img: 'img/cars/golf-gti.webp' }, { img: 'img/cars/atlas.webp' }, { img: 'img/cars/id-buzz.webp' }];

  let img, pixels, W = 0, H = 0, targets = [], ready = false, visible = false, mouse = { x: -1e4, y: -1e4 };
  const px = new Float32Array(N * 2), vel = new Float32Array(N * 2), col = new Uint8ClampedArray(N * 3);
  // per-particle random direction for the "burst" between stages
  const burst = Float32Array.from({ length: N * 2 }, () => Math.random() * 2 - 1);

  // Sample a stage into N points [x, y, r, g, b], fitted into the middle of the canvas
  function sample(src) {
    const S = 260, off = document.createElement('canvas'); // low-res grid, one sample per cell
    const o = off.getContext('2d', { willReadFrequently: true });
    let w, h;
    if (src.logo) {
      // same paths as the header LOGO in app.js (100×100 viewBox)
      w = h = S; off.width = w; off.height = h;
      o.scale(S / 100, S / 100);
      o.strokeStyle = '#9fb4ff'; o.lineWidth = 6.5; o.lineJoin = 'miter'; o.miterLimit = 10;
      ['M50 4a46 46 0 1 0 0.01 0', 'M29 12 50 58 71 12', 'M10 33 31 85 50 62 69 85 90 33'].forEach(d => o.stroke(new Path2D(d)));
      o.setTransform(1, 0, 0, 1, 0, 0);
    } else {
      const k = S * 1.6 / Math.max(src.img.width, src.img.height);
      w = Math.round(src.img.width * k); h = Math.round(src.img.height * k);
      off.width = w; off.height = h; o.drawImage(src.img, 0, 0, w, h);
    }
    const d = o.getImageData(0, 0, w, h).data, pts = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (d[i + 3] > 140) pts.push([x, y, d[i], d[i + 1], d[i + 2]]);
    }
    // fit: 78% of width / 62% of height, centred a little above middle
    const fit = Math.min(W * 0.78 / w, H * 0.62 / h), ox = (W - w * fit) / 2, oy = (H - h * fit) / 2 - H * 0.04;
    const out = new Float32Array(N * 5);
    for (let n = 0; n < N; n++) {
      const p = pts[(Math.random() * pts.length) | 0];
      // lift dark paint so black cars still read on the dark stage
      const lift = c => Math.min(255, 45 + c * 0.9);
      out.set([ox + (p[0] + Math.random()) * fit, oy + (p[1] + Math.random()) * fit, lift(p[2]), lift(p[3]), lift(p[4])], n * 5);
    }
    return out;
  }

  async function build() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    if (!W || !H) return; // hidden or zero-size (e.g. mid-resize): keep the last good build
    canvas.width = W; canvas.height = H;
    img = ctx.createImageData(W, H); pixels = new Uint32Array(img.data.buffer); // reused every frame
    const srcs = await Promise.all(STAGES.map(s => s.img ? new Promise(r => { const im = new Image(); im.onload = () => r({ img: im }); im.src = s.img; }) : s));
    targets = srcs.map(sample);
    if (!ready) for (let n = 0; n < N; n++) { px[n * 2] = Math.random() * W; px[n * 2 + 1] = Math.random() * H; }
    ready = true;
  }

  const progress = () => {
    const r = section.getBoundingClientRect();
    return Math.min(Math.max(-r.top / (r.height - innerHeight), 0), 1) * (STAGES.length - 1);
  };
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

  function frame(time) {
    if (!visible) return;
    requestAnimationFrame(frame);
    if (!ready) return;
    const p = progress(), a = Math.min(Math.floor(p), STAGES.length - 2), f = p - a;
    const t = reduced ? Math.round(f) : ease(Math.min(Math.max((f - 0.15) / 0.7, 0), 1)); // hold each car, then morph
    const A = targets[a], B = targets[a + 1];
    const scatter = reduced ? 0 : Math.sin(Math.PI * t) * Math.min(W, H) * 0.35; // burst outwards mid-morph
    caps.forEach((c, i) => c.classList.toggle('on', i === Math.round(a + t)));

    pixels.fill(0);
    const wobble = time * 0.0015;
    for (let n = 0; n < N; n++) {
      const j = n * 5, i2 = n * 2;
      let tx = A[j] + (B[j] - A[j]) * t + burst[i2] * scatter;
      let ty = A[j + 1] + (B[j + 1] - A[j + 1]) * t + burst[i2 + 1] * scatter;
      if (!reduced) { tx += Math.sin(wobble + n) * 0.6; ty += Math.cos(wobble + n * 1.3) * 0.6; } // gentle shimmer
      // spring toward target + cursor repulsion
      let vx = vel[i2] + (tx - px[i2]) * 0.06, vy = vel[i2 + 1] + (ty - px[i2 + 1]) * 0.06;
      const dx = px[i2] - mouse.x, dy = px[i2 + 1] - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 14400) { const fz = (1 - d2 / 14400) * 6 / Math.sqrt(d2 + 1); vx += dx * fz; vy += dy * fz; }
      vx *= 0.82; vy *= 0.82;
      vel[i2] = vx; vel[i2 + 1] = vy;
      const x = (px[i2] += vx) | 0, y = (px[i2 + 1] += vy) | 0;
      if (x < 0 || y < 0 || x >= W - 1 || y >= H - 1) continue;
      const r = A[j + 2] + (B[j + 2] - A[j + 2]) * t, g = A[j + 3] + (B[j + 3] - A[j + 3]) * t, b = A[j + 4] + (B[j + 4] - A[j + 4]) * t;
      // 2x2 px particle, written as packed ABGR (little-endian)
      const c = 0xff000000 | (b << 16) | (g << 8) | r, k = y * W + x;
      pixels[k] = pixels[k + 1] = pixels[k + W] = pixels[k + W + 1] = c;
    }
    ctx.putImageData(img, 0, 0);
  }

  const move = e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerleave', () => (mouse.x = mouse.y = -1e4));
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 200); });
  new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) requestAnimationFrame(frame); }).observe(section);
  (document.fonts?.ready || Promise.resolve()).then(build);
})();
