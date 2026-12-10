/* Atelier Rekha demo: sample projects. Nothing typed here is sent anywhere. */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3400) };
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const cr = n => n < 1e5 ? inr(n) : n >= 1e7 ? '₹' + (n / 1e7).toFixed(2).replace(/\.?0+$/, '') + ' Cr' : '₹' + (n / 1e5).toFixed(1).replace(/\.0$/, '') + ' L';

/* ---------- geometry: one set of shapes, drawn as a sketch or as a render ---------- */
const MAT = { brick: '#b0623a', plaster: '#ece6da', glass: '#7f9aa3', concrete: '#c9c3b6', wood: '#8a5a3b', green: '#6f8f62', water: '#8fb6bf', steel: '#3a3a36', dark: '#2b2a27', sand: '#d8c7a3', light: '#f6d79a' };
const G = 470;
const SHAPES = {
 house: () => [
  ['r', 90, 300, 520, 170, 'brick'], ['r', 250, 150, 400, 150, 'plaster'], ['r', 60, 288, 600, 14, 'concrete'], ['r', 230, 140, 440, 12, 'concrete'],
  ['r', 120, 330, 150, 140, 'glass'], ['r', 300, 340, 80, 130, 'wood'], ['r', 420, 320, 160, 70, 'glass'], ['r', 290, 180, 210, 90, 'glass'], ['r', 530, 170, 90, 110, 'jaali'],
  ['r', 76, 302, 8, 168, 'concrete'], ['r', 636, 302, 8, 168, 'concrete'], ['r', 660, 380, 90, 90, 'green'], ['c', 700, 330, 48, 'green'], ['c', 60, 380, 34, 'green']],
 office: () => [
  ['r', 200, 120, 400, 350, 'glass'], ...[...Array(21)].map((_, i) => ['r', 200 + i * 19.5, 120, 6, 350, 'concrete']), ['r', 180, 104, 440, 18, 'concrete'], ['r', 160, 420, 480, 50, 'concrete'], ['r', 330, 430, 140, 40, 'glass'],
  ['r', 640, 300, 110, 170, 'brick'], ['r', 660, 330, 70, 40, 'glass'], ['c', 100, 400, 44, 'green'], ['c', 720, 260, 30, 'green']],
 pavilion: () => [
  ['r', 80, 340, 640, 130, 'plaster'], ...[0, 1, 2, 3].map(i => ['v', 80 + i * 160, 340, 160, 90, 'concrete']), ...[0, 1, 2, 3, 4].map(i => ['r', 76 + i * 160, 340, 8, 130, 'concrete']),
  ['r', 110, 380, 100, 90, 'glass'], ['r', 270, 380, 100, 90, 'glass'], ['r', 430, 380, 100, 90, 'wood'], ['r', 590, 380, 100, 90, 'glass'], ['r', 0, 455, 800, 15, 'sand'], ['c', 40, 410, 40, 'green'], ['c', 770, 400, 46, 'green']],
 farm: () => [
  ['p', [[70, 300], [420, 210], [770, 300]], 'dark'], ['r', 110, 300, 620, 170, 'plaster'], ['r', 140, 330, 220, 120, 'glass'], ['r', 400, 340, 60, 130, 'wood'], ['r', 500, 330, 190, 90, 'glass'],
  ['r', 110, 300, 620, 10, 'wood'], ...[0, 1, 2, 3, 4, 5].map(i => ['r', 120 + i * 120, 310, 6, 160, 'wood']), ['r', 150, 478, 460, 26, 'water'], ['c', 760, 380, 50, 'green'], ['c', 50, 390, 38, 'green']],
 interior: () => [
  ['p', [[0, 0], [160, 90], [160, 420], [0, 600]], 'plaster'], ['p', [[800, 0], [640, 90], [640, 420], [800, 600]], 'plaster'], ['r', 160, 90, 480, 330, 'plaster'], ['p', [[0, 600], [160, 420], [640, 420], [800, 600]], 'wood'],
  ['r', 340, 120, 260, 220, 'glass'], ['r', 190, 120, 120, 280, 'shelf'], ['r', 300, 370, 230, 50, 'dark'], ['r', 310, 345, 210, 32, 'dark'], ['r', 560, 380, 50, 40, 'brick'], ['c', 620, 330, 26, 'green'], ['r', 380, 440, 140, 14, 'concrete']],
 cafe: () => [
  ['r', 0, 60, 800, 410, 'brick'], ['r', 0, 470, 800, 130, 'wood'], ['r', 120, 120, 240, 220, 'glass'], ['r', 440, 300, 300, 170, 'dark'], ['r', 440, 290, 300, 14, 'concrete'],
  ...[0, 1, 2].map(i => ['pend', 480 + i * 100, 60, 150]), ['r', 480, 120, 220, 110, 'shelf'], ['r', 120, 380, 80, 90, 'wood'], ['r', 240, 380, 80, 90, 'wood'], ['c', 80, 420, 30, 'green']]
};
const uid = (() => { let n = 0; return () => 'a' + (++n) })();
function draw(kind, mode, tint = 0) {
 const id = uid(), sk = mode === 'sketch', ink = '#2b2a27';
 const fill = m => sk ? (m === 'glass' ? `url(#${id}h)` : m === 'brick' ? `url(#${id}b)` : m === 'green' || m === 'water' ? 'none' : '#f6f4ef') : m === 'brick' ? `url(#${id}B)` : m === 'jaali' ? `url(#${id}J)` : m === 'shelf' ? `url(#${id}S)` : MAT[m] || '#ddd';
 const st = sk ? `stroke="${ink}" stroke-width="1.3"` : '';
 const out = SHAPES[kind]().map(s => {
  const [t] = s;
  if (t === 'r') { const [, x, y, w, h, m] = s; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${m === 'jaali' && sk ? `url(#${id}b)` : fill(m)}" ${st}/>` }
  if (t === 'c') { const [, x, y, r, m] = s; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${sk ? 'none' : MAT[m]}" ${sk ? `stroke="${ink}" stroke-width="1.1" stroke-dasharray="3 3"` : ''}/>${sk ? '' : `<circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 2.2}" fill="#86a477" opacity=".7"/>`}<rect x="${x - 3}" y="${y + r - 4}" width="6" height="${G - y - r + 4}" fill="${sk ? 'none' : '#5b4634'}" ${sk ? st : ''}/>` }
  if (t === 'p') { const [, pts, m] = s; return `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill(m)}" ${st}/>` }
  if (t === 'v') { const [, x, y, w, h, m] = s; return `<path d="M${x} ${y} Q${x + w / 2} ${y - h * 1.3} ${x + w} ${y} Z" fill="${fill(m)}" ${st}/>` }
  if (t === 'pend') { const [, x, y, h] = s; return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + h}" stroke="${ink}" stroke-width="1.3"/><path d="M${x - 22} ${y + h + 18} Q${x} ${y + h - 10} ${x + 22} ${y + h + 18} Z" fill="${sk ? '#f6f4ef' : '#2b2a27'}" ${st}/>${sk ? '' : `<ellipse cx="${x}" cy="${y + h + 34}" rx="40" ry="20" fill="#f6d79a" opacity=".45"/>`}` }
  return '';
 }).join('');
 const interiorish = kind === 'interior' || kind === 'cafe';
 const sky = sk ? '' : interiorish ? '' : `<rect width="800" height="${G}" fill="url(#${id}s)"/><circle cx="${640 - tint * 180}" cy="110" r="44" fill="#fbe6bf" opacity=".85"/>`;
 const ground = interiorish ? '' : sk ? `<line x1="0" y1="${G}" x2="800" y2="${G}" stroke="${ink}" stroke-width="2"/><g stroke="${ink}" stroke-width=".8">${[...Array(40)].map((_, i) => `<line x1="${i * 20}" y1="${G + 2}" x2="${i * 20 - 10}" y2="${G + 12}"/>`).join('')}</g>` : `<rect y="${G}" width="800" height="${600 - G}" fill="#a8b593"/><rect y="${G}" width="800" height="8" fill="#8d9b78"/><ellipse cx="400" cy="${G + 4}" rx="360" ry="10" fill="#000" opacity=".08"/>`;
 const dims = sk && !interiorish ? `<g stroke="${ink}" stroke-width=".8" fill="${ink}" font-family="Jost,sans-serif" font-size="13"><line x1="60" y1="540" x2="740" y2="540"/><line x1="60" y1="532" x2="60" y2="548"/><line x1="740" y1="532" x2="740" y2="548"/><text x="400" y="565" text-anchor="middle" stroke="none">${kind === 'office' ? '42.0 m' : '18.6 m'}</text><text x="760" y="${G - 4}" stroke="none">±0.00</text></g>` : '';
 const sk2 = sk ? `<text x="24" y="40" font-family="Cormorant Garamond,serif" font-style="italic" font-size="24" fill="${ink}">${interiorish ? 'Interior study' : 'Front elevation'}</text>` : '';
 return `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
 <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${['#e9dcc6', '#cfdde2', '#efd0b8'][tint]}"/><stop offset="1" stop-color="#f3efe6"/></linearGradient>
 <pattern id="${id}h" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#f6f4ef"/><line x1="0" y1="0" x2="0" y2="10" stroke="${ink}" stroke-width=".6"/></pattern>
 <pattern id="${id}b" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#f6f4ef"/><path d="M0 12h24M12 0v6M0 6h24M6 6v6M18 6v6" stroke="${ink}" stroke-width=".45" fill="none"/></pattern>
 <pattern id="${id}B" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#b0623a"/><path d="M0 12h24M12 0v6M0 6h24M6 6v6M18 6v6" stroke="#8e4b2a" stroke-width="1" fill="none"/></pattern>
 <pattern id="${id}J" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#b0623a"/><rect x="5" y="5" width="8" height="8" fill="#3a2a22"/></pattern>
 <pattern id="${id}S" width="60" height="40" patternUnits="userSpaceOnUse"><rect width="60" height="40" fill="#8a5a3b"/><rect y="36" width="60" height="4" fill="#6a4329"/><rect x="8" y="12" width="10" height="24" fill="#c9a77f"/><rect x="22" y="18" width="8" height="18" fill="#a5532e"/><rect x="36" y="10" width="14" height="26" fill="#e9e5dc"/></pattern>
 </defs><rect width="800" height="600" fill="${sk ? '#f6f4ef' : '#efe9de'}"/>${sky}${out}${ground}${dims}${sk2}</svg>`;
}

/* ---------- projects ---------- */
const W = [
 { t: 'Courtyard House', c: 'Residential', k: 'house', tint: 0, loc: 'Sector 8, Chandigarh', yr: 2024, area: '6,200 sq ft', st: 'Completed', d: 'A brick home for three generations, arranged around a shaded courtyard. A deep concrete verandah and a brick jaali screen keep the west sun off the living rooms, so the house stays cool through June with very little air conditioning.', m: [['Exposed brick', 'brick'], ['Fair-faced concrete', 'concrete'], ['Teak', 'wood']] },
 { t: 'Fin Office, IT City', c: 'Commercial', k: 'office', tint: 1, loc: 'Sector 82, Mohali', yr: 2023, area: '54,000 sq ft', st: 'Completed', d: 'A five-storey software office where 140 slim concrete fins shade the glass and cut cooling loads by about a third. The ground floor opens to a plaza with a café under the trees.', m: [['Precast concrete fins', 'concrete'], ['Double glazing', 'glass'], ['Brick annexe', 'brick']] },
 { t: 'Vault Learning Centre', c: 'Public', k: 'pavilion', tint: 2, loc: 'New Chandigarh', yr: 2025, area: '18,500 sq ft', st: 'Under construction', d: 'Four concrete vaults over open classrooms and a library for a community school. The vaults bring in soft north light, and the colonnade becomes a shaded playground in the monsoon.', m: [['Concrete vaults', 'concrete'], ['Brick back wall', 'brick'], ['Teak doors', 'wood']] },
 { t: 'Long Roof Farmhouse', c: 'Residential', k: 'farm', tint: 1, loc: 'Mullanpur, Punjab', yr: 2022, area: '4,800 sq ft', st: 'Completed', d: 'One long roof gathers a weekend home, a lap pool and a mango orchard. Wide eaves and a timber colonnade frame views of the Shivalik hills.', m: [['Clay tile roof', 'dark'], ['Lime plaster', 'plaster'], ['Sal wood', 'wood'], ['Pool', 'water']] },
 { t: 'Timber Loft Apartment', c: 'Interiors', ph: ['int-loft', 'int-kitchen', 'int-dining'], loc: 'Sector 66, Mohali', yr: 2025, area: '2,400 sq ft', st: 'Completed', d: 'A standard 3 BHK opened up into one bright living, kitchen and dining space under a timber ceiling, with built-in storage and large windows on the garden side.', m: [['Oak', 'wood'], ['White plaster', 'plaster'], ['Quartz worktops', 'concrete']] },
 { t: 'Twin Villas, Panchkula', c: 'Residential', k: 'villas', tint: 2, loc: 'Sector 6, Panchkula', yr: 2026, area: '2 × 3,900 sq ft', st: 'In design', d: 'Two homes for two brothers on a shared plot, mirrored around a common garden. Each has a courtyard, a roof terrace and a brick jaali screen facing west.', m: [['Brick', 'brick'], ['White plaster', 'plaster'], ['Glass', 'glass']] },
 { t: 'Garden Café', c: 'Interiors', ph: ['int-cafe', 'int-restaurant'], loc: 'Sector 7, Chandigarh', yr: 2024, area: '1,600 sq ft', st: 'Completed', d: 'A café built around existing trees, with warm low lighting, timber tables and a glass wall onto a leafy courtyard, so it feels like dining in a garden after dark.', m: [['Reclaimed timber', 'wood'], ['Patterned tiles', 'sand'], ['Glass', 'glass']] },
 { t: 'Shaded Market Hall', c: 'Public', k: 'market', tint: 0, loc: 'Kharar, Punjab', yr: 2023, area: '22,000 sq ft', st: 'Completed', d: 'A covered vegetable market under three tall concrete vaults with open sides. Hot air rises through the vaults, keeping the hall breezy without fans.', m: [['Concrete', 'concrete'], ['Sandstone floor', 'sand'], ['Brick', 'brick']] }
];
const CATS = ['All', 'Residential', 'Commercial', 'Interiors', 'Public'];
let cat = 'All';
const IMG = '../assets/img/arch/';
const shots = {};
const cardImg = (w, i) => w.ph ? `<img src="${IMG}${w.ph[0]}-s.webp" alt="${esc(w.t)}" loading="lazy" width="800" height="533">` : `<img data-shot="${w.k}" data-i="${i}" alt="3D view of ${esc(w.t)}" width="800" height="600" ${shots[w.k] ? `src="${shots[w.k]}"` : ''}>`;
function drawWorks() {
 $('#wf').innerHTML = CATS.map(c => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
 $('#works').innerHTML = W.map((w, i) => [w, i]).filter(([w]) => cat === 'All' || w.c === cat).map(([w, i]) => `<button type="button" class="wk" data-w="${i}" aria-label="${esc(w.t)}, ${w.c}, ${w.yr}"><div class="wimg${w.ph ? ' photo' : ''}">${cardImg(w, i)}<span class="wtag">${w.ph ? 'Photo' : '3D model'}</span></div><div class="wmeta"><div><h3>${esc(w.t)}</h3><span class="mute">${esc(w.loc)} · ${w.c}</span></div><span class="yr">${w.yr}</span></div></button>`).join('');
 fillShots();
}
/* render 3D stills one at a time, only when cards come near the screen */
let shotQ = Promise.resolve();
const shotIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { shotIO.unobserve(e.target); queueShot(e.target) } }), { rootMargin: '300px' }) : null;
function queueShot(img) {
 const k = img.dataset.shot, w = W[+img.dataset.i];
 if (shots[k]) { img.src = shots[k]; return }
 if (!window.Arch3D) { img.replaceWith(Object.assign(document.createElement('div'), { className: 'svgfb', innerHTML: draw(k === 'villas' ? 'house' : k === 'market' ? 'pavilion' : k, 'render', w.tint) })); return }
 shotQ = shotQ.then(() => Arch3D.snapshot(k, 960, 720, { theta: [.65, .5, .75, .6, .45, .7][Arch3D.kinds.indexOf(k)] })).then(u => { shots[k] = u; $$(`img[data-shot="${k}"]`).forEach(x => x.src = u) }).catch(() => {});
}
const fillShots = () => $$('img[data-shot]').forEach(img => shots[img.dataset.shot] ? img.src = shots[img.dataset.shot] : shotIO ? shotIO.observe(img) : queueShot(img));
$('#wf').onclick = e => { const b = e.target.closest('[data-cat]'); if (b) { cat = b.dataset.cat; drawWorks() } };

/* project detail: live 3D model, or photos for interiors */
let viewer = null;
const controls = (id) => `<div class="v3c" id="${id}"><div class="seg" role="group" aria-label="View"><button type="button" data-mode="render" aria-pressed="true">Textured</button><button type="button" data-mode="model" aria-pressed="false">White model</button></div><label class="sunr"><span>☀ <b data-hr>15:30</b></span><input type="range" min="6.5" max="18.5" step=".25" value="15.5" data-sun aria-label="Time of day"></label><span class="hint">Drag to rotate${'ontouchstart' in window ? ', pinch to zoom' : ', scroll to zoom'}</span></div>`;
function wireControls(box, v) {
 box.addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (b) { v.mode(b.dataset.mode); box.querySelectorAll('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x === b)) } });
 const r = box.querySelector('[data-sun]'), hr = box.querySelector('[data-hr]');
 r.addEventListener('input', () => { const h = +r.value; v.sun(h); hr.textContent = `${Math.floor(h)}:${String(Math.round(h % 1 * 60)).padStart(2, '0')}` });
}
function openW(i) {
 const w = W[i];
 const media = w.ph ? `<div class="gal"><img id="galimg" src="${IMG}${w.ph[0]}-l.webp" alt="${esc(w.t)}"></div><div class="gthumbs">${w.ph.map((p, j) => `<button type="button" data-ph="${p}" aria-current="${!j}" aria-label="Photo ${j + 1}"><img src="${IMG}${p}-s.webp" alt=""></button>`).join('')}</div>`
  : window.Arch3D ? `<div class="v3" id="v3m"></div>${controls('v3mc')}` : `<div class="gal">${draw(w.k === 'villas' ? 'house' : w.k === 'market' ? 'pavilion' : w.k, 'render', w.tint)}</div>`;
 $('#wmbox').innerHTML = `<button type="button" class="x" data-close aria-label="Close">✕</button>${media}
 <div class="mgrid"><div><span class="eye">${w.c} · ${w.yr}</span><h2 id="wmt">${esc(w.t)}</h2><p>${esc(w.d)}</p><div class="mats">${w.m.map(([n, k]) => `<span><i style="background:${MAT[k] || '#ccc'}"></i>${esc(n)}</span>`).join('')}</div></div>
 <dl class="facts"><div><dt>Location</dt><dd>${esc(w.loc)}</dd></div><div><dt>Built-up area</dt><dd>${w.area}</dd></div><div><dt>Status</dt><dd>${w.st}</dd></div><div><dt>Year</dt><dd>${w.yr}</dd></div><div><dt>Scope</dt><dd>${w.c === 'Interiors' ? 'Interiors, furniture, lighting' : 'Architecture, landscape, supervision'}</dd></div><div style="border:0;padding-top:20px"><a class="btn dark" href="#contact" data-close data-msg="I liked your ${esc(w.t)} project and would like to discuss something similar.">Start a similar project</a></div></dl></div>`;
 $('#wm').hidden = false; document.body.style.overflow = 'hidden';
 if (!w.ph && window.Arch3D) { viewer = Arch3D.mount($('#v3m'), w.k, { zoom: true }); wireControls($('#v3mc'), viewer) }
 $('#wmbox .x').focus();
}
document.addEventListener('click', e => { const t = e.target.closest('[data-ph]'); if (t) { $('#galimg').src = IMG + t.dataset.ph + '-l.webp'; $$('[data-ph]').forEach(b => b.setAttribute('aria-current', b === t)) } });
const closeW = () => { $('#wm').hidden = true; document.body.style.overflow = ''; if (viewer) { viewer.dispose(); viewer = null } };
$('#works').addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (b) openW(+b.dataset.w) });
document.addEventListener('click', e => {
 const m = e.target.closest('[data-msg]'); if (m) $('#cm').value = m.dataset.msg;
 if (e.target.closest('[data-close]') || e.target === $('#wm')) closeW();
 const t = e.target.closest('[data-toast]'); if (t) { e.preventDefault(); toast(t.dataset.toast) }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#wm').hidden) closeW() });

/* ---------- services + process ---------- */
const ico = d => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4">${d}</svg>`;
$('#svcs').innerHTML = [
 ['Architecture', 'Homes, offices, schools and public buildings designed around climate, budget and the way you live.', ['Concept and 3D massing', 'Working drawings', 'Structure and services coordination'], '<path d="M6 42h36M10 42V18l14-10 14 10v24M18 42V26h12v16"/>'],
 ['Interior design', 'Calm, practical interiors with custom furniture, lighting and materials that last.', ['Space planning', 'Joinery and furniture design', 'Lighting and material boards'], '<rect x="8" y="10" width="32" height="28"/><path d="M8 30h32M20 30v8M14 22h8"/>'],
 ['Landscape', 'Gardens, courtyards and terraces that cool the house and grow better every year.', ['Planting plans with native species', 'Rainwater harvesting', 'Outdoor lighting'], '<circle cx="24" cy="18" r="10"/><path d="M24 28v14M14 42h20"/>'],
 ['Approvals', 'We prepare and follow up building plan approvals with GMADA, the Municipal Corporation and HUDA.', ['Plan sanction drawings', 'Completion and occupancy', 'Revised plan approvals'], '<rect x="12" y="6" width="24" height="36"/><path d="M18 16h12M18 22h12M18 28h8M30 36l4 4 8-10"/>'],
 ['3D visualisation', 'See your home before it is built, with walkthroughs and photo-real renders.', ['Photo-real stills', 'Video walkthroughs', 'Sun and shadow studies'], '<path d="M24 6l16 9v18l-16 9-16-9V15z"/><path d="M8 15l16 9 16-9M24 24v18"/>'],
 ['Turnkey execution', 'Our site team builds what we draw, with weekly updates, photos and a fixed budget.', ['Contractor tendering', 'Weekly site reports', 'Quality and budget control'], '<path d="M6 40h36M12 40V24h8v16M26 40V14h10v26M8 24l8-8 8 8"/>']
].map(([t, d, l, i]) => `<div class="svc">${ico(i)}<h3>${t}</h3><p>${d}</p><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('');
$('#steps').innerHTML = [
 ['Listen', 'Site visit, your brief, budget and the way your family lives.', 'Free'],
 ['Concept', 'Two or three design options with sketches and 3D massing.', '15% of fee'],
 ['Design', 'The chosen option developed with plans, elevations and materials.', '20% of fee'],
 ['Approvals', 'Sanction drawings submitted and followed up until approval.', '10% of fee'],
 ['Drawings', 'Detailed working drawings for every trade on site.', '30% of fee'],
 ['Build', 'Regular site visits until handover, and a snag list before you move in.', '25% of fee']
].map(([t, d, p]) => `<li><h3>${t}</h3><p>${d}</p><span class="pc">${p}</span></li>`).join('');

/* ---------- fee and budget estimator ---------- */
const TYPES = [['Home', 2600, 8], ['Interiors', 1500, 10], ['Office', 3200, 6], ['Farmhouse', 2900, 8], ['Renovation', 1400, 9]];
const FIN = [['Standard', .85], ['Premium', 1], ['Luxury', 1.45]];
const SCOPE = [['Architecture', .55], ['Interiors', .25], ['Landscape', .08], ['Site supervision', .12]];
const E = { t: 0, f: 1, s: [0, 3] };
const opt = (el, arr, key) => { $(el).innerHTML = arr.map(([n], i) => `<button type="button" data-${key}="${i}" aria-pressed="${E[key] === i}">${n}</button>`).join('') };
function est() {
 opt('#etype', TYPES, 't'); opt('#efin', FIN, 'f');
 const [tn, rate, feePct] = TYPES[E.t], a = +$('#ea').value, mul = FIN[E.f][1], cost = a * rate * mul;
 const share = E.s.reduce((x, i) => x + SCOPE[i][1], 0) || .0001, fee = cost * feePct / 100 * share / (SCOPE[0][1] + SCOPE[3][1]);
 const months = Math.round(4 + a / 900 * (E.t === 1 ? .6 : 1) + (E.f === 2 ? 3 : 0));
 $('#eav').textContent = a.toLocaleString('en-IN') + ' sq ft';
 $('#efee').textContent = E.s.length ? `${cr(fee * .9)} – ${cr(fee * 1.1)}` : 'Pick a scope';
 $('#ecost').textContent = `${cr(cost * .9)} – ${cr(cost * 1.12)}`;
 $('#etime').textContent = `${months} – ${months + 3} months`;
 const parts = E.t === 1 ? [['Joinery', .38], ['Finishes', .26], ['Lighting', .14], ['Furniture', .22]] : [['Structure', .36], ['Finishes', .28], ['Services', .2], ['Windows', .16]];
 $('#ebars').innerHTML = parts.map(([n, p]) => `<div class="bar"><span>${n}</span><i style="--w:${p * 100 / .4}%"></i><span>${cr(cost * p)}</span></div>`).join('');
 $('#esend').dataset.msg = `${tn}, about ${a} sq ft, ${FIN[E.f][0].toLowerCase()} finish. Scope: ${E.s.map(i => SCOPE[i][0]).join(', ') || 'not sure yet'}. Your estimate showed a construction budget of ${$('#ecost').textContent}.`;
}
$('#escope').innerHTML = SCOPE.map(([n], i) => `<label><input type="checkbox" data-s="${i}" ${E.s.includes(i) ? 'checked' : ''}> ${n}</label>`).join('');
$('#estf').addEventListener('click', e => { const t = e.target.closest('[data-t]'), f = e.target.closest('[data-f]'); if (t) E.t = +t.dataset.t; if (f) E.f = +f.dataset.f; if (t || f) est() });
$('#estf').addEventListener('change', e => { const c = e.target.closest('[data-s]'); if (c) { const i = +c.dataset.s; E.s = c.checked ? [...E.s, i] : E.s.filter(x => x !== i); est() } });
$('#ea').oninput = est; est();

/* ---------- studio ---------- */
const face = (h, c) => `<svg viewBox="0 0 160 200" aria-hidden="true"><rect width="160" height="200" fill="${c}"/><circle cx="80" cy="82" r="34" fill="#efe1cc"/><path d="M46 78q4-40 34-40t34 40q-6-22-34-22t-34 22z" fill="#2b2a27"/><path d="M22 200q6-62 58-62t58 62z" fill="${h}"/></svg>`;
$('#team').innerHTML = [['Ar. Meera Sandhu', 'Founding principal', '#a5532e', '#e3d6c3'], ['Ar. Kabir Malhotra', 'Partner, architecture', '#2b2a27', '#d8d3c8'], ['Ishita Rao', 'Lead, interiors', '#6f8f62', '#e9e1d2'], ['Er. Harjeet Gill', 'Site and execution', '#7f9aa3', '#dcd6cb']].map(([n, r, h, c]) => `<div class="mem"><div class="pt">${face(h, c)}</div><b>${n}</b><span>${r}</span></div>`).join('');
$('#press').innerHTML = [['Award 2025', 'Courtyard House, best residence in North India (sample)'], ['Featured', 'Fin Office in a national design magazine (sample)'], ['Talk', 'Building for the Punjab climate, Chandigarh College of Architecture (sample)'], ['Green rating', 'Vault Learning Centre, 5-star energy target (sample)']].map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('');

/* ---------- hero: live 3D model (line drawing if WebGL is unavailable) ---------- */
(() => {
 if (window.Arch3D) {
  $('#hdraw').classList.add('is3d');
  $('#hdraw').innerHTML = `<div class="v3" id="v3h"></div>${controls('v3hc')}<span class="v3cap">Courtyard House · live 3D model</span>`;
  const v = Arch3D.mount($('#v3h'), 'house', { auto: true, theta: .55 }); wireControls($('#v3hc'), v);
  return;
 }
 const svg = draw('house', 'sketch', 0);
 $('#hdraw').innerHTML = svg.replace(/<(rect|polygon|path|line|circle)([^>]*?)stroke="#2b2a27"/g, '<$1$2class="ln" stroke="#2b2a27"').replace(/<text /g, '<text class="fl" ');
 $$('#hdraw .ln').forEach((el, i) => { let l = 600; try { l = Math.ceil(el.getTotalLength()) } catch (e) {} el.style.setProperty('--l', l); el.style.animationDelay = (i * .04).toFixed(2) + 's' });
})();

/* ---------- consultation form (demo) ---------- */
const okPhone = v => /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '').replace(/^(\+?91)/, ''));
$('#cform').addEventListener('submit', e => {
 e.preventDefault(); const er = $('#cerr');
 const m = $('#cn').value.trim().length < 2 ? ['#cn', 'Please add your name.'] : !okPhone($('#cp').value) ? ['#cp', 'Please add a 10-digit mobile number.'] : null;
 if (m) { er.textContent = m[1]; er.hidden = false; $(m[0]).focus(); return }
 er.hidden = true; e.target.reset(); toast('Thank you! The studio will call to fix a consultation. (Demo: nothing was sent.)');
});

/* ---------- nav ---------- */
$('#burger').onclick = () => { const o = $('#links').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o) };
$('#links').addEventListener('click', e => { if (e.target.closest('a')) { $('#links').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false') } });
drawWorks();
})();
