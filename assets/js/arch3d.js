/* Atelier Rekha demo: real-time 3D building models (three.js r128).
   Textures are CC0 photos from Wikimedia Commons. */
window.Arch3D = (() => {
const T = window.THREE;
if (!T) return null;
const ok = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl') || c.getContext('experimental-webgl')) } catch (e) { return false } })();
if (!ok) return null;
const BASE = '../assets/img/arch/';
const small = matchMedia('(max-width: 760px)').matches;

/* ---------- textures ---------- */
const loader = new T.TextureLoader();
const texCache = {};
const tex = name => texCache[name] || (texCache[name] = new Promise(res => loader.load(BASE + 'tex-' + name + '.webp', t => { t.wrapS = t.wrapT = T.RepeatWrapping; t.encoding = T.sRGBEncoding; t.anisotropy = 4; res(t) }, undefined, () => res(null))));
const jaaliTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#a4552f'; g.fillRect(0, 0, 128, 128); g.clearRect(0, 0, 0, 0); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) g.clearRect(x * 32 + 9, y * 32 + 9, 14, 14); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.encoding = T.sRGBEncoding; return t })();

async function materials() {
 const [brick, conc, wood, grass] = await Promise.all(['brick', 'concrete', 'wood', 'grass'].map(tex));
 const M = (o) => { const m = new T.MeshStandardMaterial(Object.assign({ envMapIntensity: .28 }, o)); m.color.convertSRGBToLinear(); return m };
 return {
  brick: M({ map: brick, roughness: .92, color: 0xd9c9bd }),
  concrete: M({ map: conc, roughness: .85, color: 0xb9b3a8 }),
  plaster: M({ map: conc, roughness: .95, color: 0xe2d9c9 }),
  wood: M({ map: wood, roughness: .7, color: 0xffffff }),
  roof: M({ map: conc, roughness: .9, color: 0x6b5446 }),
  grass: M({ map: grass, roughness: 1, color: 0xd6e6c4 }),
  paving: M({ map: conc, roughness: .9, color: 0xa89f90 }),
  glass: M({ color: 0x5f7781, roughness: .06, metalness: .55, envMapIntensity: .9 }),
  water: M({ color: 0x5aa1b4, roughness: .04, metalness: .3, envMapIntensity: 1 }),
  leaf: M({ color: 0x3f6a34, roughness: .85, flatShading: true }),
  leaf2: M({ color: 0x55803f, roughness: .85, flatShading: true }),
  trunk: M({ color: 0x5a4030, roughness: .9 }),
  jaali: M({ map: jaaliTex, roughness: .9, transparent: true, alphaTest: .5, side: T.DoubleSide }),
  steel: M({ color: 0x2f302e, roughness: .5, metalness: .6 })
 };
}
/* texture coordinates in metres, so brick and planks keep their real size on every face */
const SCALE = { brick: 1.4, concrete: 3, plaster: 3, wood: 1.6, roof: 2.5, grass: 4, paving: 2.2 };
function worldUV(g, s) {
 const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
 for (let i = 0; i < p.count; i++) {
  const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
  const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
  if (ax >= ay && ax >= az) uv.setXY(i, z / s, y / s); else if (ay >= az) uv.setXY(i, x / s, z / s); else uv.setXY(i, x / s, y / s);
 }
 uv.needsUpdate = true; return g;
}

/* ---------- building blocks ---------- */
function kit(M, root) {
 const add = (g, m) => { if (SCALE[m] && g.attributes.uv) worldUV(g, SCALE[m]); const o = new T.Mesh(g, M[m]); o.castShadow = m !== 'grass'; o.receiveShadow = true; o.userData.m = m; root.add(o); return o };
 const box = (w, h, d, x, y, z, m) => add(new T.BoxGeometry(w, h, d).translate(x, y, z), m);
 const cyl = (r, h, x, y, z, m, seg = 10) => add(new T.CylinderGeometry(r, r, h, seg).translate(x, y, z), m);
 const tree = (x, z, s = 1) => { cyl(.18 * s, 2.6 * s, x, 1.3 * s, z, 'trunk', 7); const a = add(new T.IcosahedronGeometry(1.9 * s, 1).translate(x, 3.6 * s, z), 'leaf'); add(new T.IcosahedronGeometry(1.2 * s, 1).translate(x + .9 * s, 3.1 * s, z + .5 * s), 'leaf2'); return a };
 const vault = (span, len, x, y, z, m, t = .25) => { const r = span / 2, s = new T.Shape(); s.absarc(0, 0, r, 0, Math.PI, false); s.lineTo(-r + t, 0); s.absarc(0, 0, r - t, Math.PI, 0, true); s.lineTo(r, 0); const g = new T.ExtrudeGeometry(s, { depth: len, bevelEnabled: false, curveSegments: 24 }); g.translate(x, y, z - len / 2); return add(g, m) };
 const gable = (span, h, len, x, y, z, m) => { const s = new T.Shape(); s.moveTo(-span / 2, 0); s.lineTo(0, h); s.lineTo(span / 2, 0); s.lineTo(-span / 2, 0); const g = new T.ExtrudeGeometry(s, { depth: len, bevelEnabled: false }); g.rotateY(Math.PI / 2); g.translate(x - len / 2, y, z); return add(g, m) };
 const ground = (w = 90) => { const g = new T.PlaneGeometry(w, w).rotateX(-Math.PI / 2); add(g, 'grass').castShadow = false };
 return { box, cyl, tree, vault, gable, ground, add };
}
const B = {
 house(k) {
  k.ground(); k.box(26, .08, 7, 0, .04, 12, 'paving');
  k.box(22, .45, 15, 0, .22, 0, 'concrete');
  k.box(7, 3.4, 12, -5.5, 2.15, 0, 'brick'); k.box(5, 3.4, 12, 6.5, 2.15, 0, 'brick'); k.box(6, 3.2, 9, 1, 2.05, -1.2, 'glass');
  k.box(3.2, 2.1, .08, -6.6, 2.1, 6.04, 'glass'); k.box(1.3, 2.7, .1, -3.3, 1.8, 6.05, 'wood');
  k.box(23, .35, 15.5, 0, 4.03, .6, 'concrete');
  [[-11.2, 8], [-3.7, 8], [3.7, 8], [11.2, 8]].forEach(([x, z]) => k.box(.35, 3.6, .35, x, 2.25, z, 'concrete'));
  k.box(13, 3, 9, 2, 5.7, -1.4, 'plaster'); k.box(6.5, 2, .08, .2, 5.6, 3.12, 'glass'); k.box(3.4, 2.8, .25, 6.3, 5.6, 3.2, 'jaali');
  k.box(14, .3, 10, 2, 7.35, -1.4, 'concrete'); k.box(2.5, 1.2, 2.5, -2.5, 8.1, -3, 'plaster');
  k.tree(-14, 6, 1.1); k.tree(14.5, 4, .9); k.tree(-12, -9, 1.3); k.tree(12, -10, 1);
  k.box(4, .5, 2, 10, .25, 11, 'concrete');
 },
 office(k) {
  k.ground(); k.box(30, .08, 8, 0, .04, 13, 'paving');
  k.box(26, 1, 18, 0, .5, 0, 'concrete'); k.box(20, 16, 14, 0, 9, 0, 'glass');
  for (let x = -9.5; x <= 9.51; x += 1) { k.box(.28, 16, .9, x, 9, 7.45, 'concrete'); k.box(.28, 16, .9, x, 9, -7.45, 'concrete') }
  for (let z = -6.5; z <= 6.51; z += 1) { k.box(.9, 16, .28, 10.45, 9, z, 'concrete'); k.box(.9, 16, .28, -10.45, 9, z, 'concrete') }
  k.box(21.5, .6, 15.5, 0, 17.3, 0, 'concrete'); k.box(9, .35, 3.5, 0, 4.2, 9.2, 'concrete'); k.box(.3, 3.4, .3, -4.2, 2.6, 10.6, 'steel'); k.box(.3, 3.4, .3, 4.2, 2.6, 10.6, 'steel');
  k.box(8, 6, 6, 17, 3, -2, 'brick'); k.box(5, 2, .08, 17, 3.5, 1.05, 'glass');
  k.tree(-16, 8, 1.2); k.tree(-15, -6, 1); k.tree(15, 9, 1.1);
 },
 pavilion(k) {
  k.ground(); k.box(34, .4, 14, 0, .2, 0, 'concrete'); k.box(34, .06, 6, 0, .03, 10, 'paving');
  [-14, -7, 0, 7, 14].forEach(x => { k.box(.45, 4, .45, x, 2.4, 6.2, 'concrete'); k.box(.45, 4, .45, x, 2.4, -6.2, 'concrete') });
  k.box(28.6, .5, .5, 0, 4.6, 6.2, 'concrete'); k.box(28.6, .5, .5, 0, 4.6, -6.2, 'concrete');
  [-10.5, -3.5, 3.5, 10.5].forEach(x => k.vault(7, 13, x, 4.85, 0, 'concrete'));
  k.box(27, 3.6, .08, 0, 2.2, 4.8, 'glass'); k.box(28, 4.2, .4, 0, 2.5, -5.9, 'brick');
  k.box(4, 2.6, .1, -7, 1.7, 4.86, 'wood');
  k.tree(-19, 6, 1.2); k.tree(19, 4, 1.3); k.tree(-18, -9, 1); k.tree(17, -10, 1.1);
 },
 farm(k) {
  k.ground(); k.box(30, .5, 13, 0, .25, 0, 'concrete');
  k.box(24, 3, 8, 0, 2, -1.5, 'plaster'); k.box(10, 2.5, .08, -5, 1.85, 2.55, 'glass'); k.box(1.4, 2.6, .1, 2.5, 1.85, 2.56, 'wood'); k.box(6, 2.2, .08, 8, 1.9, 2.55, 'glass');
  k.gable(14, 3.4, 28, 0, 3.5, 0, 'roof');
  for (let x = -12; x <= 12.1; x += 3) k.box(.28, 3, .28, x, 2, 5.6, 'wood');
  k.box(28, .25, .3, 0, 3.45, 5.6, 'wood');
  k.box(16, .3, 6, -2, .15, 11, 'concrete'); k.box(14, .1, 4, -2, .32, 11, 'water');
  for (let i = 0; i < 6; i++) k.tree(-20 + i * 8 + (i % 2) * 2, -12 - (i % 2) * 3, .9 + (i % 3) * .15);
  k.tree(15, 9, 1.2);
 },
 villas(k) {
  k.ground(); k.box(40, .08, 6, 0, .04, 12, 'paving');
  [-1, 1].forEach(s => {
   const x = s * 9;
   k.box(13, .4, 11, x, .2, 0, 'concrete'); k.box(11, 3.2, 8, x - s * .5, 2, -1, 'brick'); k.box(4, 2.4, .08, x + s * 2, 1.8, 3.05, 'glass'); k.box(1.2, 2.6, .1, x - s * 3, 1.7, 3.06, 'wood');
   k.box(12, .3, 10, x, 3.75, 0, 'concrete'); k.box(8, 2.8, 7, x - s * 1.5, 5.3, -1.5, 'plaster'); k.box(4.5, 1.8, .08, x - s * 2, 5.3, 2.05, 'glass'); k.box(2, 2.4, .25, x + s * 1.5, 5.3, 2.1, 'jaali');
   k.box(8.6, .3, 7.6, x - s * 1.5, 6.85, -1.5, 'concrete');
  });
  k.tree(0, 4, 1.3); k.tree(-19, -6, 1); k.tree(19, -5, 1.1); k.tree(0, -10, 1.2);
 },
 market(k) {
  k.ground(); k.box(40, .3, 26, 0, .15, 0, 'paving');
  [-12, -4, 4, 12].forEach(x => [-11, -5.5, 0, 5.5, 11].forEach(z => k.box(.5, 5.5, .5, x, 3, z, 'concrete')));
  [-12, -4, 4, 12].forEach(x => k.box(.6, .6, 23, x, 6, 0, 'concrete'));
  [-8, 0, 8].forEach(x => k.vault(8, 23, x, 6.3, 0, 'concrete', .3));
  k.box(7, 3.2, .4, -8, 1.9, -11.4, 'brick'); k.box(7, 3.2, .4, 8, 1.9, -11.4, 'brick');
  for (let i = 0; i < 6; i++) k.box(2.4, .9, 1.2, -10 + i * 4, .75, 2, 'wood');
  k.tree(-24, 8, 1.3); k.tree(24, 6, 1.2); k.tree(-23, -12, 1); k.tree(22, -13, 1.1);
 }
};
const VIEW = { house: [58, 12, 1.0], office: [78, 20, 1.0], pavilion: [66, 10, 1.0], farm: [64, 10, 1.0], villas: [68, 12, 1.0], market: [80, 14, 1.0] };

/* ---------- scene ---------- */
function envMap(renderer) {
 const pm = new T.PMREMGenerator(renderer), s = new T.Scene(), c = document.createElement('canvas');
 c.width = 16; c.height = 256; const g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 256);
 l.addColorStop(0, '#9fc2d8'); l.addColorStop(.48, '#f1ece1'); l.addColorStop(.52, '#8c9b79'); l.addColorStop(1, '#5b6650'); g.fillStyle = l; g.fillRect(0, 0, 16, 256);
 const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding;
 s.add(new T.Mesh(new T.SphereGeometry(50, 32, 16), new T.MeshBasicMaterial({ map: t, side: T.BackSide })));
 const e = pm.fromScene(s).texture; pm.dispose(); return e;
}
const WHITE = new T.MeshStandardMaterial({ color: 0xf3f0ea, roughness: .95 });
const WHITE_GLASS = new T.MeshStandardMaterial({ color: 0xd9dee0, roughness: .4, transparent: true, opacity: .55 });
WHITE.color.convertSRGBToLinear(); WHITE_GLASS.color.convertSRGBToLinear();
const EDGE = new T.LineBasicMaterial({ color: 0x2b2a27, transparent: true, opacity: .75 });

async function build(kind) {
 const M = await materials(), root = new T.Group();
 B[kind](kit(M, root));
 const edges = new T.Group(); edges.visible = false;
 root.children.forEach(o => { if (o.isMesh && o.userData.m !== 'grass' && o.userData.m !== 'leaf' && o.userData.m !== 'leaf2') { const e = new T.LineSegments(new T.EdgesGeometry(o.geometry, 25), EDGE); edges.add(e) } });
 root.add(edges); root.userData.edges = edges; root.userData.M = M;
 return root;
}
function setMode(root, mode) {
 root.userData.edges.visible = mode === 'model';
 root.traverse(o => { if (!o.isMesh) return; if (!o.userData.orig) o.userData.orig = o.material; o.material = mode === 'model' ? (o.userData.m === 'glass' || o.userData.m === 'water' ? WHITE_GLASS : o.userData.m === 'grass' ? new T.MeshStandardMaterial({ color: 0xe7e3da, roughness: 1 }) : o.userData.m === 'jaali' ? o.userData.orig : WHITE) : o.userData.orig });
}
function lights(scene, big) {
 const hemi = new T.HemisphereLight(0xdbe8f2, 0x6f7a5d, .4); scene.add(hemi);
 const sun = new T.DirectionalLight(0xfff1dc, 2.4); sun.castShadow = true;
 const n = big ? 2048 : 1024; sun.shadow.mapSize.set(n, n); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
 const c = sun.shadow.camera; c.left = c.bottom = -40; c.right = c.top = 40; c.near = 1; c.far = 200;
 scene.add(sun, sun.target); return { hemi, sun };
}
function placeSun(L, scene, hour) {
 const t = (hour - 6) / 12, az = Math.PI * (1 - t) - Math.PI / 2, el = Math.max(.08, Math.sin(Math.PI * t)) * 1.05;
 L.sun.position.set(Math.cos(az) * 60 * Math.cos(el) + 10, Math.sin(el) * 60, Math.sin(az) * -40 + 30);
 const warm = 1 - Math.min(1, el / .6);
 L.sun.color.setRGB(1, .95 - warm * .25, .86 - warm * .45);
 L.sun.intensity = 1.1 + Math.min(1, el) * 1.3;
 L.hemi.intensity = .25 + Math.min(1, el) * .25;
 const top = new T.Color(0x9fc2d8).lerp(new T.Color(0xf0b88c), warm * .8);
 scene.background = top; scene.fog = new T.Fog(top, 140, 320);
}

/* ---------- live viewer ---------- */
function mount(el, kind, opt = {}) {
 const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
 renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 2));
 renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = .82;
 renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
 el.appendChild(renderer.domElement);
 const scene = new T.Scene(); scene.environment = envMap(renderer);
 const L = lights(scene, !small), cam = new T.PerspectiveCamera(32, 1, .5, 600);
 let root = null, mode = 'render', hour = opt.hour || 15.5, dirty = true, alive = true, visible = true;
 const [R0, H0, sc] = VIEW[kind]; let theta = opt.theta ?? .65, phi = 1.24, R = R0, target = new T.Vector3(0, H0 * .32, 0), auto = !matchMedia('(prefers-reduced-motion: reduce)').matches && opt.auto !== false, lastUser = 0;
 placeSun(L, scene, hour);
 build(kind).then(r => { if (!alive) return; root = r; root.scale.setScalar(sc); scene.add(root); setMode(root, mode); dirty = true; el.classList.add('ready') });
 const size = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / Math.max(1, h); cam.updateProjectionMatrix(); dirty = true };
 const ro = new ResizeObserver(size); ro.observe(el); size();
 const io = new IntersectionObserver(e => { visible = e[0].isIntersecting }); io.observe(el);
 /* orbit with mouse, touch and wheel */
 let drag = null, pinch = null;
 const cv = renderer.domElement; cv.style.touchAction = 'pan-y'; cv.setAttribute('aria-hidden', 'true');
 cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, t: theta, p: phi }; cv.setPointerCapture(e.pointerId); lastUser = performance.now() });
 cv.addEventListener('pointermove', e => { if (!drag) return; theta = drag.t - (e.clientX - drag.x) * .008; phi = Math.min(1.45, Math.max(.45, drag.p - (e.clientY - drag.y) * .006)); dirty = true; lastUser = performance.now() });
 const up = () => { drag = null }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
 cv.addEventListener('wheel', e => { if (!opt.zoom) return; e.preventDefault(); R = Math.min(R0 * 1.6, Math.max(R0 * .55, R * (1 + Math.sign(e.deltaY) * .08))); dirty = true; lastUser = performance.now() }, { passive: false });
 cv.addEventListener('touchstart', e => { if (e.touches.length === 2) pinch = { d: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), R } }, { passive: true });
 cv.addEventListener('touchmove', e => { if (pinch && e.touches.length === 2 && opt.zoom) { const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); R = Math.min(R0 * 1.6, Math.max(R0 * .55, pinch.R * pinch.d / d)); dirty = true } }, { passive: true });
 cv.addEventListener('touchend', () => { pinch = null });
 const loop = now => {
  if (!alive) return;
  requestAnimationFrame(loop);
  if (!visible || document.hidden) return;
  if (auto && now - lastUser > 2500 && !drag) { theta += .0016; dirty = true }
  if (!dirty) return;
  cam.position.set(target.x + R * Math.sin(phi) * Math.sin(theta), target.y + R * Math.cos(phi), target.z + R * Math.sin(phi) * Math.cos(theta));
  cam.lookAt(target); renderer.render(scene, cam); dirty = false;
 };
 requestAnimationFrame(loop);
 return {
  mode(m) { mode = m; if (root) setMode(root, m); dirty = true },
  sun(h) { hour = h; placeSun(L, scene, h); dirty = true },
  view(t) { theta = t; lastUser = performance.now(); dirty = true },
  dispose() { alive = false; ro.disconnect(); io.disconnect(); scene.traverse(o => { if (o.geometry) o.geometry.dispose() }); renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); cv.remove() }
 };
}

/* ---------- still images for the project cards ---------- */
let shot = null;
async function snapshot(kind, w = 800, h = 600, o = {}) {
 if (!shot) {
  const r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = .82; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  shot = { r, env: envMap(r) };
 }
 const { r, env } = shot; r.setPixelRatio(1); r.setSize(w, h, false);
 const scene = new T.Scene(); scene.environment = env;
 const L = lights(scene, true); placeSun(L, scene, o.hour || 15.5);
 const root = await build(kind), [R0, H0, sc] = VIEW[kind]; root.scale.setScalar(sc); scene.add(root);
 if (o.mode) setMode(root, o.mode);
 const cam = new T.PerspectiveCamera(32, w / h, .5, 600), th = o.theta ?? .65, ph = 1.24, tg = new T.Vector3(0, H0 * .32, 0);
 cam.position.set(R0 * .88 * Math.sin(ph) * Math.sin(th), tg.y + R0 * .88 * Math.cos(ph), R0 * .88 * Math.sin(ph) * Math.cos(th)); cam.lookAt(tg);
 r.render(scene, cam);
 const url = r.domElement.toDataURL('image/jpeg', .86);
 scene.traverse(x => { if (x.geometry) x.geometry.dispose() });
 return url;
}
return { mount, snapshot, kinds: Object.keys(B) };
})();
