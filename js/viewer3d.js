// 360° viewer + live paint for the Meshy car models (model pages). Loads after app.js has rendered #colors.
// Paint change: the model's colour texture is repainted on a canvas (body paint only, found by colour),
// keeping its baked shading, so glass, tyres and lights stay as they are.
import * as THREE from 'https://esm.sh/three@0.170.0';
import { GLTFLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/DRACOLoader.js';
import { OrbitControls } from 'https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js';

// How to find the paint on each model's texture (texture colours differ from the photos, so these are separate)
// wheels: tyre circles on the side renders img/cars/side/<slug>.webp as [imgW, imgH, [cx, cy, tyreR]...]
// (same data as RIMS in app.js); the renders are trimmed to the car's side silhouette, so they map
// straight onto the model's x/y extents.
const TEX_PAINT = {
  // user-supplied Taos model: mid-grey paint, so a lower brightness floor than the white cars
  taos: { kind: 'light', lmin: 0.26, wheels: [1800, 670, [358.5, 521.2, 147.8], [1415.1, 521.1, 147.8]] },
  tiguan: { kind: 'light', lmin: 0.5, wheels: [1800, 676, [354.8, 531.6, 144.2], [1442.8, 530.4, 144.2]] },
  'golf-gti': { kind: 'light', lmin: 0.5, wheels: [1800, 615, [371.7, 476.2, 138.2], [1483.8, 476.2, 138.2]] },
  atlas: { kind: 'dark', wheels: [1800, 639, [359.7, 498.8, 138.3], [1418.7, 499.1, 138.3]] },
  'golf-r': { kind: 'hue', hue: 222, wheels: [1800, 630, [356.2, 491.3, 136.3], [1468.8, 491.9, 136.3]] },
  'id-buzz': { kind: 'hue', hue: 172, wheels: [1800, 793, [328, 645, 146], [1485.8, 644.3, 146]] },
};

// Texture-space mask of everything inside the wheels (rims, tyres, brakes): rasterise the UVs of every
// triangle whose centre lies within a wheel's cylinder, so paint never lands on them.
function wheelKeep(mesh, size, cfg, W, H) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (!cfg.wheels) return null;
  const [iw, ih, ...ws] = cfg.wheels;
  // r is already the tyre's outer radius; any larger and the wheel-arch bodywork stops taking paint
  const wheels = ws.map(([cx, cy, r]) => [(cx / iw - 0.5) * size.x, (1 - cy / ih) * size.y, (r / iw) * size.x * 1.02]);
  const pos = mesh.geometry.attributes.position, uv = mesh.geometry.attributes.uv, idx = mesh.geometry.index;
  const m = mesh.matrixWorld.elements, v = [0, 0, 0];
  const world = i => { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    v[0] = m[0] * x + m[4] * y + m[8] * z + m[12]; v[1] = m[1] * x + m[5] * y + m[9] * z + m[13]; return v; };
  const tri = idx ? (t, k) => idx.getX(t * 3 + k) : (t, k) => t * 3 + k;
  const count = (idx ? idx.count : pos.count) / 3;
  g.fillStyle = '#000'; g.beginPath();
  let inPath = 0;
  for (let t = 0; t < count; t++) {
    let sx = 0, sy = 0;
    for (let k = 0; k < 3; k++) { const p = world(tri(t, k)); sx += p[0]; sy += p[1]; }
    sx /= 3; sy /= 3;
    if (!wheels.some(([wx, wy, wr]) => (sx - wx) ** 2 + (sy - wy) ** 2 < wr * wr)) continue;
    for (let k = 0; k < 3; k++) { const i = tri(t, k), x = uv.getX(i) * W, y = uv.getY(i) * H; k ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.closePath();
    if (++inPath === 4000) { g.fill(); g.beginPath(); inPath = 0; } // small batches: one giant path is very slow
  }
  g.fill();
  // widen by 1px so hairline seams between UV triangles are covered
  const d2 = document.createElement('canvas'); d2.width = W; d2.height = H;
  const g2 = d2.getContext('2d', { willReadFrequently: true });
  for (const [ox, oy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) g2.drawImage(c, ox, oy);
  return g2.getImageData(0, 0, W, H).data;
}
const smooth = (x, a, b) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };

const box = document.querySelector('#colors .v3d');
if (box) init(box);

function studioEnv(renderer) {
  // dark studio with long softboxes: gives dark glass and crisp paint highlights (a white room washes the glass out)
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: 0x1a1c21, side: THREE.BackSide })));
  const panel = (w, h, pos, rot, k) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide })); p.position.set(...pos); p.rotation.set(...rot); s.add(p); };
  panel(14, 3, [0, 9, 0], [Math.PI / 2, 0, 0], 3.2);
  panel(10, 2.2, [0, 3, 9], [0, 0, 0], 1.6);
  panel(10, 2.2, [0, 3, -9], [0, 0, 0], 1.2);
  panel(4, 6, [-9, 2, 2], [0, Math.PI / 2, 0], 1);
  panel(4, 6, [9, 2, 2], [0, -Math.PI / 2, 0], 1);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({ color: 0x6b6e73 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.2; s.add(floor);
  return new THREE.PMREMGenerator(renderer).fromScene(s, 0.02).texture;
}

function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), grd = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  grd.addColorStop(0, 'rgba(20,24,36,.55)'); grd.addColorStop(0.55, 'rgba(20,24,36,.22)'); grd.addColorStop(1, 'rgba(20,24,36,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

async function init(box) {
  const canvas = box.querySelector('canvas'), load = box.querySelector('.v3d-load'), bar = load.querySelector('i');
  const sec = box.closest('#colors'), label = sec.querySelector('.sw-name'), btns = [...sec.querySelectorAll('.sw')];
  const cfg = TEX_PAINT[box.dataset.slug] || { kind: 'light', lmin: 0.5 };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  label.textContent = 'Original colour';
  btns[0].title = 'Original colour';

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.environment = studioEnv(renderer);
  const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(2, 6, 4);
  scene.add(key, new THREE.AmbientLight(0xffffff, 0.45));

  const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 50);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.08, enablePan: false, autoRotate: !reduced, autoRotateSpeed: 0.9,
    minPolarAngle: Math.PI * 0.28, maxPolarAngle: Math.PI * 0.49, rotateSpeed: 0.7 });
  controls.addEventListener('start', () => { controls.autoRotate = false; box.classList.add('touched'); });

  const resize = () => {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(box); resize();

  // load with progress (the raw Meshy files are large)
  const gltf = await new GLTFLoader().setDRACOLoader(new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/')).loadAsync(box.dataset.model, e => { if (e.total) bar.style.transform = `scaleX(${e.loaded / e.total})`; })
    .catch(() => null);
  if (!gltf) { load.querySelector('span').textContent = '3D model unavailable'; return; }
  const car = gltf.scene;
  const b = new THREE.Box3().setFromObject(car), size = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
  car.position.set(-c.x, -b.min.y, -c.z); // centred, wheels on y = 0
  scene.add(car);
  const len = Math.max(size.x, size.z);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.scale.set(size.x * 1.35, size.z * 1.6, 1); shadow.position.y = 0.002;
  scene.add(shadow);
  // Fit the camera so the whole car stays in frame from every angle: a car seen side-on spans its full length,
  // and its nearest corner sits up to half a length closer than the target, so add that depth too.
  const fitDistance = () => {
    const vHalf = THREE.MathUtils.degToRad(camera.fov / 2), hHalfTan = Math.tan(vHalf) * camera.aspect;
    const across = (len * 0.56) / hHalfTan, tall = (size.y * 0.75) / Math.tan(vHalf);
    return Math.max(across, tall) + len * 0.5;
  };
  const place = () => {
    const d = fitDistance(), dir = camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(controls.target).addScaledVector(dir, d);
    controls.minDistance = d * 0.9; controls.maxDistance = d * 1.8;
    controls.update();
  };
  // start at a front three-quarter view
  controls.target.set(0, size.y * 0.42, 0);
  camera.position.set(-len * 0.95, size.y * 0.75, len * 1.15);
  place();
  new ResizeObserver(place).observe(box); // narrower screens need the camera further back
  load.classList.add('done');

  // paint: work on the colour texture
  let mat, mesh; car.traverse(o => { if (o.isMesh && o.material?.map && !mat) { mat = o.material; mesh = o; } });
  car.updateMatrixWorld(true);
  const origTex = mat.map, img = origTex.image;
  const W = img.width, H = img.height, tc = document.createElement('canvas'); tc.width = W; tc.height = H;
  const tx = tc.getContext('2d', { willReadFrequently: true }); tx.drawImage(img, 0, 0);
  const orig = tx.getImageData(0, 0, W, H), d = orig.data, mask = new Float32Array(W * H);
  for (let i = 0, p = 0; i < d.length; i += 4, p++) {
    const r = d[i] / 255, g = d[i + 1] / 255, bb = d[i + 2] / 255, mx = Math.max(r, g, bb), mn = Math.min(r, g, bb);
    const l = 0.299 * r + 0.587 * g + 0.114 * bb, s = mx ? (mx - mn) / mx : 0;
    let k;
    if (cfg.kind === 'light') k = smooth(l, cfg.lmin, cfg.lmin + 0.15) * (1 - smooth(s, 0.14, 0.28));
    else if (cfg.kind === 'dark') k = smooth(l, 0.07, 0.11) * (1 - smooth(l, 0.6, 0.75)) * (1 - smooth(mx - mn, 0.08, 0.16));
    else {
      let h = 0; const cc = mx - mn;
      if (cc) h = mx === r ? ((g - bb) / cc) % 6 : mx === g ? (bb - r) / cc + 2 : (r - g) / cc + 4;
      h = (h * 60 + 360) % 360;
      const dh = Math.min(Math.abs(h - cfg.hue), 360 - Math.abs(h - cfg.hue));
      k = (1 - smooth(dh, 26, 50)) * smooth(s, 0.1, 0.22) * smooth(l, 0.04, 0.08);
    }
    mask[p] = k;
  }
  const keep = wheelKeep(mesh, size, cfg, W, H);
  if (keep) for (let p = 0; p < mask.length; p++) mask[p] *= 1 - keep[p * 4 + 3] / 255;
  // brightness the paint has in the texture, so the new colour keeps the same light and shade
  let sum = 0, n = 0;
  for (let i = 0, p = 0; i < d.length; i += 4, p++) if (mask[p] > 0.8) { sum += (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255; n++; }
  const ref = n ? sum / n : 0.5;

  const paint = hex => {
    if (!hex) { swap(origTex); return; }
    const T = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const out = new ImageData(new Uint8ClampedArray(d), W, H), o = out.data;
    for (let i = 0, p = 0; i < o.length; i += 4, p++) {
      const k = mask[p]; if (!k) continue;
      const l = (0.299 * o[i] + 0.587 * o[i + 1] + 0.114 * o[i + 2]) / 255;
      const shade = 1 + Math.max(Math.min(l / ref - 1, 1), -0.6) * 0.45;
      for (let ch = 0; ch < 3; ch++) {
        const v = T[ch] * Math.min(shade, 1.1) + (255 - T[ch]) * Math.max(shade - 1, 0) * 0.5;
        o[i + ch] += (v - o[i + ch]) * k;
      }
    }
    tx.putImageData(out, 0, 0);
    const t = new THREE.CanvasTexture(tc);
    Object.assign(t, { flipY: origTex.flipY, colorSpace: THREE.SRGBColorSpace, wrapS: origTex.wrapS, wrapT: origTex.wrapT, channel: origTex.channel, anisotropy: 8 });
    swap(t);
  };
  let current = origTex;
  // (no CSS filter effects on this canvas: a filter on a WebGL canvas blanks it in Chromium)
  const swap = t => { mat.map = t; mat.needsUpdate = true; if (current !== origTex && current !== t) current.dispose(); current = t; };

  btns.forEach((btn, i) => btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-checked') === 'true') return;
    btns.forEach(x => x.setAttribute('aria-checked', x === btn));
    const s = SWATCHES[+btn.dataset.i];
    label.textContent = s ? s.name : 'Original colour';
    paint(s?.hex);
  }));

  // render only while on screen
  let visible = false;
  new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) requestAnimationFrame(loop); }).observe(box);
  function loop() { if (!visible) return; controls.update(); renderer.render(scene, camera); requestAnimationFrame(loop); }
}
