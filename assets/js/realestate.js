/* Tricity Nest Realty demo: sample data only. Nothing typed here is sent anywhere. */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200) };

/* ---------- money ---------- */
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const cr = n => n >= 1e7 ? '₹' + (n / 1e7).toFixed(n % 1e7 ? 2 : 0).replace(/\.?0+$/, '') + ' Cr' : n >= 1e5 ? '₹' + (n / 1e5).toFixed(n % 1e5 ? 1 : 0).replace(/\.0$/, '') + ' L' : inr(n);
const priceOf = p => p.deal === 'rent' ? inr(p.price) + '<small>/month</small>' : cr(p.price) + (p.area ? `<small>${inr(p.price / p.area)}/sq ft</small>` : '');

/* ---------- sample listings ---------- */
const L = [
 { id: 1, t: 'Skyline Residences, 3 BHK with park view', city: 'Mohali', sec: 'Sector 82, Airport Road', type: 'Apartment', deal: 'buy', bhk: 3, bath: 3, price: 11500000, area: 1850, ready: true, floor: '9 of 18', face: 'East', age: 'New', kind: 'tower', hue: 0, am: ['Clubhouse', 'Pool', 'Gym', 'Power backup', '2 covered parking', 'Kids play area'], rera: 'PBRERA-SAS80-PR0000 (sample)', d: 'Corner flat on the ninth floor with a large balcony facing the central park. Modular kitchen, wooden flooring in bedrooms and a separate utility area.' },
 { id: 2, t: 'Green Arc Villas, 4 BHK independent villa', city: 'New Chandigarh', sec: 'Eco City 2', type: 'Villa', deal: 'buy', bhk: 4, bath: 5, price: 32500000, area: 3600, ready: false, floor: 'G+2', face: 'North', age: 'Possession Dec 2027', kind: 'villa', hue: 1, am: ['Private lawn', 'Terrace garden', 'Gated community', 'Solar water heater', 'EV charging'], rera: 'PBRERA-SAS79-PR0001 (sample)', d: 'Contemporary villa with double-height living room, a home office and a private lawn backing onto the Shivalik foothills.' },
 { id: 3, t: 'Ready 2 BHK near Chandigarh border', city: 'Zirakpur', sec: 'VIP Road', type: 'Apartment', deal: 'buy', bhk: 2, bath: 2, price: 5400000, area: 1150, ready: true, floor: '4 of 12', face: 'West', age: '2 years', kind: 'tower', hue: 2, am: ['Lift', 'Power backup', 'Covered parking', 'Security', 'Market nearby'], rera: 'PBRERA-SAS81-PR0002 (sample)', d: 'Bright, well-kept flat a few minutes from the Chandigarh border and the airport road. Ideal first home or rental investment.' },
 { id: 4, t: 'Corner plot in a gated township', city: 'Mohali', sec: 'Sector 115', type: 'Plot', deal: 'buy', bhk: 0, bath: 0, price: 8100000, area: 2250, ready: true, floor: '—', face: 'North-East', age: 'GMADA approved (sample)', kind: 'plot', hue: 0, am: ['Corner plot', '40 ft road', 'Park facing', 'Boundary wall'], rera: 'PBRERA-SAS80-PR0003 (sample)', d: '250 sq yd corner plot facing a park in a developed township with roads, street lights and water supply in place.' },
 { id: 5, t: 'SCO showroom on main market road', city: 'Kharar', sec: 'Sunny Enclave', type: 'Commercial', deal: 'buy', bhk: 0, bath: 2, price: 21000000, area: 2700, ready: true, floor: 'G+3', face: 'South', age: '5 years', kind: 'shops', hue: 1, am: ['Main road frontage', 'Parking in front', 'Leased till 2029', 'Lift'], rera: 'Not applicable (resale)', d: 'Four-storey shop-cum-office with an existing tenant on the ground floor and offices above. Steady rental income from day one.' },
 { id: 6, t: 'Furnished 2 BHK for rent', city: 'Chandigarh', sec: 'Sector 49', type: 'Apartment', deal: 'rent', bhk: 2, bath: 2, price: 28000, area: 1100, ready: true, floor: '2 of 4', face: 'East', age: '10 years', kind: 'low', hue: 2, am: ['Fully furnished', 'AC in all rooms', 'Parking', 'Near school'], rera: 'Not applicable (rental)', d: 'Society flat with furniture, appliances and air conditioners. Family preferred. Security deposit two months.' },
 { id: 7, t: 'Modern 3 BHK duplex', city: 'Panchkula', sec: 'Sector 20', type: 'Villa', deal: 'buy', bhk: 3, bath: 4, price: 17500000, area: 2400, ready: true, floor: 'G+1', face: 'East', age: '3 years', kind: 'villa', hue: 2, am: ['Car porch', 'Terrace', 'Servant room', 'Modular kitchen'], rera: 'HRERA-PKL-000 (sample)', d: 'Light-filled duplex in a quiet block with a terrace overlooking the Morni hills. Walking distance to the market and park.' },
 { id: 8, t: '1 BHK studio for working professionals', city: 'Mohali', sec: 'Sector 66, IT City', type: 'Apartment', deal: 'rent', bhk: 1, bath: 1, price: 14500, area: 620, ready: true, floor: '7 of 14', face: 'North', age: 'New', kind: 'tower', hue: 1, am: ['Semi-furnished', 'Gym', 'Lift', 'Near IT City'], rera: 'Not applicable (rental)', d: 'Compact, efficient studio close to IT City and Quark City. Easy commute and a gym in the building.' },
 { id: 9, t: 'Luxury 4 BHK penthouse', city: 'Mohali', sec: 'Sector 66A, Airport Road', type: 'Apartment', deal: 'buy', bhk: 4, bath: 5, price: 42000000, area: 4200, ready: false, floor: '22 of 22', face: 'North-East', age: 'Possession Jun 2027', kind: 'tower', hue: 1, am: ['Private terrace', 'Jacuzzi', 'Concierge', 'Club', '3 parking'], rera: 'PBRERA-SAS80-PR0004 (sample)', d: 'Top-floor penthouse with a wraparound terrace and open views of the Shivaliks. Private lift lobby and smart-home wiring.' },
 { id: 10, t: 'Ground floor office space', city: 'Chandigarh', sec: 'Industrial Area Phase 1', type: 'Commercial', deal: 'rent', bhk: 0, bath: 2, price: 95000, area: 2000, ready: true, floor: 'Ground', face: 'West', age: '8 years', kind: 'shops', hue: 2, am: ['Furnished cabins', '20 workstations', 'Pantry', 'Power backup'], rera: 'Not applicable (rental)', d: 'Ready office with cabins, a conference room and workstations. Move in and start working.' },
 { id: 11, t: 'Affordable 2 BHK in new project', city: 'Kharar', sec: 'Landran Road', type: 'Apartment', deal: 'buy', bhk: 2, bath: 2, price: 3900000, area: 1020, ready: false, floor: '6 of 14', face: 'South', age: 'Possession Mar 2027', kind: 'tower', hue: 0, am: ['Gym', 'Garden', 'Lift', 'Power backup'], rera: 'PBRERA-SAS81-PR0005 (sample)', d: 'Well-planned flat in a new project with bank loans approved. Easy payment plan linked to construction.' },
 { id: 12, t: 'Independent house with garden', city: 'Zirakpur', sec: 'Dhakoli', type: 'Villa', deal: 'rent', bhk: 3, bath: 3, price: 42000, area: 2100, ready: true, floor: 'G+1', face: 'North', age: '6 years', kind: 'villa', hue: 0, am: ['Garden', 'Car parking', 'Semi-furnished', 'Pets allowed'], rera: 'Not applicable (rental)', d: 'Spacious house with a front garden and a large kitchen, in a quiet lane close to schools.' }
];
const CITIES = [...new Set(L.map(p => p.city))].sort();
const LOCS = [
 { c: 'Mohali', psf: 6400, g: 9, d: 'IT City, airport road and new high-rises' },
 { c: 'Chandigarh', psf: 11800, g: 5, d: 'Planned sectors, the highest demand and prices' },
 { c: 'Zirakpur', psf: 4900, g: 11, d: 'Fast-growing, close to the airport and Chandigarh' },
 { c: 'Panchkula', psf: 7300, g: 7, d: 'Green sectors near the hills, calm and family-friendly' },
 { c: 'New Chandigarh', psf: 5800, g: 14, d: 'Villas and townships under the Shivalik foothills' },
 { c: 'Kharar', psf: 4100, g: 10, d: 'Affordable new projects with good connectivity' }
];

/* ---------- drawings (original SVG, made in code) ---------- */
const rnd = seed => () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const SKIES = [['#f6d7b0', '#f3ead9'], ['#bcd7e6', '#eef3ef'], ['#f2c3a7', '#f7e7d6']];
function art(p, view = 'ext', id = '') {
 const r = rnd(p.id * 97 + (view.length * 13)), [s1, s2] = SKIES[p.hue], u = 'g' + p.id + view + id;
 if (view === 'plan') return plan(p, u);
 if (view === 'int') return room(p, u, r);
 let b = '';
 const trees = n => { let t = ''; for (let i = 0; i < n; i++) { const x = r() * 640, h = 40 + r() * 50; t += `<g transform="translate(${x.toFixed(0)},300)"><rect x="-3" y="${-h * .45}" width="6" height="${h * .45}" fill="#6b4f3a"/><ellipse cx="0" cy="${-h * .6}" rx="${h * .32}" ry="${h * .42}" fill="${['#4f7a5a', '#6e9466', '#3f6b52'][i % 3]}"/></g>` } return t };
 if (p.kind === 'tower' || p.kind === 'low') {
  const n = p.kind === 'low' ? 1 : 2;
  for (let k = 0; k < n; k++) {
   const w = 130 + r() * 40, x = 170 + k * 190 + r() * 20, fl = p.kind === 'low' ? 4 : 9 + Math.floor(r() * 5), fh = 18, top = 300 - fl * fh;
   b += `<rect x="${x}" y="${top}" width="${w}" height="${fl * fh}" fill="${k ? '#e9e1d2' : '#f4eee3'}"/><rect x="${x + w}" y="${top + 6}" width="18" height="${fl * fh - 6}" fill="#cfc4b1"/>`;
   for (let f = 0; f < fl; f++) for (let c = 0; c < 4; c++) {
    const wx = x + 10 + c * (w - 20) / 4, wy = top + f * fh + 4;
    b += `<rect x="${wx.toFixed(0)}" y="${wy}" width="${((w - 20) / 4 - 8).toFixed(0)}" height="10" fill="${r() > .78 ? '#f7c873' : '#7d9aa6'}" opacity=".9"/>`;
    if (c === 3 && f % 2) b += `<rect x="${(wx - 4).toFixed(0)}" y="${wy + 11}" width="${((w - 20) / 4).toFixed(0)}" height="3" fill="#8c7f6c"/>`;
   }
   b += `<rect x="${x - 4}" y="${top - 6}" width="${w + 26}" height="6" fill="#bfb39e"/>`;
  }
 } else if (p.kind === 'villa') {
  b = `<rect x="170" y="190" width="300" height="110" fill="#f4eee3"/><rect x="150" y="182" width="230" height="10" fill="#2f3b37"/><rect x="250" y="118" width="250" height="72" fill="#ece4d5"/><rect x="236" y="110" width="280" height="9" fill="#2f3b37"/>
  <rect x="270" y="130" width="120" height="48" fill="#86a3ad"/><rect x="400" y="130" width="80" height="48" fill="#a58363"/><rect x="190" y="210" width="150" height="80" fill="#86a3ad"/><line x1="240" y1="210" x2="240" y2="290" stroke="#f4eee3" stroke-width="3"/><line x1="290" y1="210" x2="290" y2="290" stroke="#f4eee3" stroke-width="3"/>
  <rect x="370" y="222" width="54" height="78" fill="#6b4f3a"/><circle cx="414" cy="262" r="3" fill="#f7c873"/><rect x="440" y="214" width="22" height="86" fill="#c8643b" opacity=".85"/><rect x="0" y="300" width="640" height="10" fill="#8fae7e"/>`;
 } else if (p.kind === 'plot') {
  b = `<path d="M60 300 L240 236 L620 250 L640 300Z" fill="#c9b58c"/><path d="M0 300 L640 300 L640 340 L0 340Z" fill="#8c8c86"/><path d="M0 318h640" stroke="#f2efe7" stroke-width="3" stroke-dasharray="26 18"/>`;
  for (let i = 0; i < 9; i++) b += `<rect x="${80 + i * 60}" y="${238 + (i < 3 ? (3 - i) * 18 : 0)}" width="5" height="${300 - (238 + (i < 3 ? (3 - i) * 18 : 0))}" fill="#7a6a55"/>`;
  b += `<g transform="translate(470,196)"><rect x="-2" y="0" width="4" height="60" fill="#5a4a38"/><rect x="-46" y="-34" width="92" height="40" rx="4" fill="#0f2a24"/><text x="0" y="-9" fill="#fff" font-family="Manrope,sans-serif" font-size="16" font-weight="700" text-anchor="middle">${p.area} sq ft</text></g>`;
 } else {
  for (let k = 0; k < 4; k++) {
   const x = 110 + k * 108;
   b += `<rect x="${x}" y="150" width="104" height="150" fill="${k % 2 ? '#ece4d5' : '#f4eee3'}"/><rect x="${x + 8}" y="160" width="88" height="20" fill="${['#c8643b', '#0f2a24', '#d9a441', '#1f4a3f'][k]}"/><rect x="${x + 10}" y="192" width="84" height="22" fill="#86a3ad"/><rect x="${x + 10}" y="222" width="84" height="22" fill="#86a3ad"/><rect x="${x + 8}" y="252" width="88" height="48" fill="#9fb7bf"/><line x1="${x + 52}" y1="252" x2="${x + 52}" y2="300" stroke="#f4eee3" stroke-width="2"/>`;
  }
 }
 return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of ${esc(p.t)}"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient></defs><rect width="640" height="400" fill="url(#${u})"/><circle cx="${520 - p.hue * 120}" cy="${80 + p.hue * 10}" r="34" fill="#fff6e3" opacity=".9"/><path d="M0 250 Q160 200 320 236 T640 222 V300 H0Z" fill="#b9c8b4" opacity=".7"/>${trees(3)}${b}<rect y="300" width="640" height="100" fill="#a6bf95"/><path d="M0 330 Q320 310 640 336 V400 H0Z" fill="#8fae7e"/>${trees(2)}</svg>`;
}
function room(p, u, r) {
 const wall = ['#efe4d3', '#e6ece6', '#f1dfd2'][p.hue];
 return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Living room illustration"><rect width="640" height="400" fill="${wall}"/><path d="M0 300 L640 300 L640 400 L0 400Z" fill="#c9a77f"/><path d="M0 300 L640 300" stroke="#a88661" stroke-width="2"/>
 <rect x="380" y="70" width="200" height="170" fill="#9cc0cf"/><path d="M380 190 L420 150 L450 170 L490 120 L540 160 L580 140 V240 H380Z" fill="#7e9aa8"/><rect x="380" y="70" width="200" height="170" fill="none" stroke="#fff" stroke-width="8"/><line x1="480" y1="70" x2="480" y2="240" stroke="#fff" stroke-width="5"/>
 <rect x="80" y="90" width="120" height="84" fill="#c8643b"/><circle cx="140" cy="132" r="24" fill="#f6d7b0"/><rect x="80" y="90" width="120" height="84" fill="none" stroke="#3a2c20" stroke-width="5"/>
 <ellipse cx="300" cy="350" rx="230" ry="30" fill="#e8d9c2"/><rect x="90" y="236" width="300" height="70" rx="18" fill="#1f4a3f"/><rect x="100" y="210" width="280" height="44" rx="16" fill="#2c5a4d"/><rect x="118" y="214" width="70" height="36" rx="10" fill="#e58a5f"/><rect x="292" y="214" width="70" height="36" rx="10" fill="#f3ead9"/><rect x="104" y="304" width="10" height="14" fill="#3a2c20"/><rect x="366" y="304" width="10" height="14" fill="#3a2c20"/>
 <rect x="410" y="300" width="120" height="12" rx="6" fill="#6b4f3a"/><rect x="420" y="312" width="6" height="30" fill="#6b4f3a"/><rect x="514" y="312" width="6" height="30" fill="#6b4f3a"/><circle cx="470" cy="292" r="10" fill="#f7c873"/>
 <line x1="600" y1="120" x2="600" y2="300" stroke="#3a2c20" stroke-width="4"/><path d="M576 120 h48 l-10 -34 h-28z" fill="#f7c873"/><path d="M40 300 q10 -70 30 -80 q-4 40 10 80z" fill="#4f7a5a"/><rect x="34" y="286" width="42" height="18" rx="4" fill="#a88661"/></svg>`;
}
function plan(p, u) {
 const n = Math.max(p.bhk, p.type === 'Commercial' ? 2 : 1), lab = (x, y, t, s = '') => `<text x="${x}" y="${y}" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="#0f2a24" text-anchor="middle">${t}</text>${s ? `<text x="${x}" y="${y + 16}" font-family="Manrope,sans-serif" font-size="11" fill="#5d6a64" text-anchor="middle">${s}</text>` : ''}`;
 if (p.type === 'Plot') return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plot layout"><rect width="640" height="400" fill="#f7f3ea"/><rect x="150" y="60" width="340" height="260" fill="#e9dfc8" stroke="#0f2a24" stroke-width="4"/>${lab(320, 190, 'Plot · ' + p.area + ' sq ft', p.face + ' facing')}<rect x="60" y="340" width="520" height="40" fill="#cfcac0"/>${lab(320, 364, '40 ft road')}<rect x="500" y="60" width="90" height="260" fill="#cfe0d3"/>${lab(545, 190, 'Park')}</svg>`;
 let rooms = '', x = 70;
 const w = 500 / (n + 1);
 for (let i = 0; i < n; i++) { rooms += `<rect x="${x}" y="50" width="${w}" height="150" fill="${i ? '#fffdf9' : '#f3ead9'}" stroke="#0f2a24" stroke-width="3"/>${lab(x + w / 2, 120, p.type === 'Commercial' ? 'Hall ' + (i + 1) : i ? 'Bedroom ' + (i + 1) : 'Master bedroom', i ? '11 × 12 ft' : '13 × 15 ft')}<path d="M${x + 18} 200 a22 22 0 0 1 22 -22" fill="none" stroke="#c8643b" stroke-width="2"/>`; x += w }
 rooms += `<rect x="${x}" y="50" width="${w}" height="80" fill="#e6ece6" stroke="#0f2a24" stroke-width="3"/>${lab(x + w / 2, 92, 'Bath')}<rect x="${x}" y="130" width="${w}" height="70" fill="#f1dfd2" stroke="#0f2a24" stroke-width="3"/>${lab(x + w / 2, 168, p.type === 'Commercial' ? 'Pantry' : 'Kitchen')}`;
 return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Floor plan"><rect width="640" height="400" fill="#f7f3ea"/><g>${rooms}<rect x="70" y="200" width="${500 - 140}" height="140" fill="#fffdf9" stroke="#0f2a24" stroke-width="3"/>${lab(70 + 180, 274, p.type === 'Commercial' ? 'Open office' : 'Living and dining', '18 × 22 ft')}<rect x="${570 - 140}" y="200" width="140" height="140" fill="#cfe0d3" stroke="#0f2a24" stroke-width="3"/>${lab(500, 274, p.type === 'Commercial' ? 'Reception' : 'Balcony')}</g><text x="600" y="380" font-family="Manrope" font-size="12" fill="#5d6a64" text-anchor="end">Not to scale · ${p.area} sq ft</text></svg>`;
}

/* ---------- shortlist (saved only in this browser) ---------- */
const SK = 'tn-shortlist';
let short = []; try { short = JSON.parse(localStorage.getItem(SK)) || [] } catch (e) {}
const saveShort = () => { try { localStorage.setItem(SK, JSON.stringify(short)) } catch (e) {} $('#sc').textContent = short.length };
const toggleShort = id => { short = short.includes(id) ? short.filter(x => x !== id) : [...short, id]; saveShort(); toast(short.includes(id) ? 'Saved to your shortlist' : 'Removed from shortlist'); $$(`[data-heart="${id}"]`).forEach(b => b.setAttribute('aria-pressed', short.includes(id))); if (!$('#drawer').hidden) drawShort() };

/* ---------- filters ---------- */
const F = { deal: 'buy', type: '', city: '', bhk: 0, bud: 100, sort: 'new', ready: false };
const BUD = { buy: [2e6, 5e7], rent: [8000, 150000] };
const budVal = () => { if (F.bud >= 100) return Infinity; const [a, b] = BUD[F.deal]; return a * Math.pow(b / a, F.bud / 100) };
const TYPES = ['Apartment', 'Villa', 'Plot', 'Commercial'];
['#hcity', '#fcity', '#sl'].forEach(s => $(s).insertAdjacentHTML('beforeend', CITIES.map(c => `<option>${c}</option>`).join('')));
const card = p => `<article class="pc" tabindex="0" data-open="${p.id}" aria-label="${esc(p.t)}"><div class="pimg">${art(p, 'ext', 'c')}<span class="badge${p.ready ? '' : ' uc'}">${p.deal === 'rent' ? 'For rent' : p.ready ? 'Ready to move' : 'Under construction'}</span><button type="button" class="heart" data-heart="${p.id}" aria-pressed="${short.includes(p.id)}" aria-label="Save to shortlist">♥</button></div><div class="pbody"><div class="price">${priceOf(p)}</div><h3>${esc(p.t)}</h3><div class="ploc">${esc(p.sec)}, ${esc(p.city)}</div><div class="specs">${p.bhk ? `<span>🛏 ${p.bhk} BHK</span><span>🛁 ${p.bath}</span>` : `<span>📐 ${p.type}</span>`}<span>⬚ ${p.area.toLocaleString('en-IN')} sq ft</span><span>🧭 ${p.face}</span></div></div></article>`;
function draw() {
 $('#ftype').innerHTML = [['', 'All'], ...TYPES.map(t => [t, t])].map(([v, t]) => `<button type="button" class="chip" data-type="${v}" aria-pressed="${F.type === v}">${t}</button>`).join('');
 $$('#fdeal button').forEach(b => b.classList.toggle('on', b.dataset.v === F.deal));
 const mx = budVal();
 $('#fbudv').textContent = mx === Infinity ? 'No limit' : cr(mx) + (F.deal === 'rent' ? '/mo' : '');
 let list = L.filter(p => p.deal === F.deal && (!F.type || p.type === F.type) && (!F.city || p.city === F.city) && (!F.bhk || p.bhk >= F.bhk) && p.price <= mx && (!F.ready || p.ready));
 const s = { new: (a, b) => b.id - a.id, lo: (a, b) => a.price - b.price, hi: (a, b) => b.price - a.price, psf: (a, b) => a.price / a.area - b.price / b.area }[F.sort];
 list.sort(s);
 $('#grid').innerHTML = list.map(card).join('');
 $('#empty').hidden = !!list.length;
 $('#count').textContent = `${list.length} ${list.length === 1 ? 'property' : 'properties'} ${F.deal === 'rent' ? 'for rent' : 'for sale'}${F.city ? ' in ' + F.city : ' across the Tricity'}`;
}
const setF = (o, go) => { Object.assign(F, o); ['city', 'sort'].forEach(k => { const el = $('#f' + k); if (el) el.value = F[k] }); $('#fbhk').value = F.bhk || ''; $('#fbud').value = F.bud; $('#fready').checked = F.ready; draw(); if (go) $('#listings').scrollIntoView() };
$('#fdeal').onclick = e => { const b = e.target.closest('button'); if (b) setF({ deal: b.dataset.v, bud: 100 }) };
$('#ftype').onclick = e => { const b = e.target.closest('.chip'); if (b) setF({ type: b.dataset.type }) };
$('#fcity').onchange = e => setF({ city: e.target.value });
$('#fbhk').onchange = e => setF({ bhk: +e.target.value || 0 });
$('#fbud').oninput = e => setF({ bud: +e.target.value });
$('#fsort').onchange = e => setF({ sort: e.target.value });
$('#fready').onchange = e => setF({ ready: e.target.checked });

/* hero search */
let hdeal = 'buy';
$$('[data-hdeal]').forEach(b => b.onclick = () => { hdeal = b.dataset.hdeal; $$('[data-hdeal]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b) }) });
$('#hsearch').onsubmit = e => { e.preventDefault(); setF({ deal: hdeal, city: $('#hcity').value, type: $('#htype').value, bhk: +$('#hbhk').value || 0, bud: 100 }, true) };
document.addEventListener('click', e => {
 const a = e.target.closest('a[data-deal],a[data-city],a[data-type]');
 if (a) { e.preventDefault(); setF({ deal: a.dataset.deal || 'buy', city: a.dataset.city || '', type: a.dataset.type || '', bud: 100 }, true); closeNav() }
});

/* ---------- property detail ---------- */
let cur = null, view = 'ext', day = 0, slot = '';
const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d });
const SLOTS = ['10:30', '12:00', '13:30', '15:00', '16:30', '18:00'];
function openP(id) {
 cur = L.find(p => p.id === id); view = 'ext'; day = 0; slot = '';
 const p = cur;
 $('#pmbox').innerHTML = `<button type="button" class="x" data-close aria-label="Close">✕</button><div class="gal" id="gal">${art(p, 'ext', 'm')}</div>
 <div class="thumbs">${[['ext', 'Outside'], ['int', 'Inside'], ['plan', 'Floor plan']].map(([v, t]) => `<button type="button" data-view="${v}" aria-current="${v === 'ext'}" aria-label="${t}">${art(p, v, 't')}</button>`).join('')}</div>
 <div class="mcontent"><div><span class="eye">${p.deal === 'rent' ? 'For rent' : 'For sale'} · ${p.type}</span><h2 id="pmt">${esc(p.t)}</h2><p class="mute" style="margin-top:6px">${esc(p.sec)}, ${esc(p.city)}</p><div class="price" style="margin-top:14px">${priceOf(p)}</div>
 <div class="kv"><div><span>Area</span><b>${p.area.toLocaleString('en-IN')} sq ft</b></div><div><span>${p.bhk ? 'Bedrooms' : 'Type'}</span><b>${p.bhk ? p.bhk + ' BHK, ' + p.bath + ' bath' : p.type}</b></div><div><span>Floor</span><b>${p.floor}</b></div><div><span>Facing</span><b>${p.face}</b></div><div><span>Status</span><b>${p.ready ? 'Ready to move' : 'Under construction'}</b></div><div><span>Age</span><b>${p.age}</b></div></div>
 <p>${esc(p.d)}</p><div class="ams">${p.am.map(a => `<span>${esc(a)}</span>`).join('')}</div><p class="rera">RERA: ${esc(p.rera)}</p>
 ${p.deal === 'buy' ? `<p style="margin-top:14px">Estimated EMI with 20% down payment: <b>${inr(emi(p.price * .8, 8.5, 20))}/month</b> <a href="#emi" data-emi="${p.price * .8}">Adjust</a></p>` : ''}
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button type="button" class="btn" data-heart="${p.id}" aria-pressed="${short.includes(p.id)}">♥ Shortlist</button><button type="button" class="btn" data-share>Share</button></div></div>
 <div class="visit"><form class="card" id="vform" novalidate><h3>Book a free site visit</h3><div class="days" role="group" aria-label="Pick a day">${days.map((d, i) => `<button type="button" data-day="${i}" aria-pressed="${!i}">${d.toLocaleDateString('en-IN', { weekday: 'short' })}<br>${d.getDate()} ${d.toLocaleDateString('en-IN', { month: 'short' })}</button>`).join('')}</div>
 <div class="slots" role="group" aria-label="Pick a time">${SLOTS.map(s => `<button type="button" data-slot="${s}" aria-pressed="false">${s}</button>`).join('')}</div>
 <div class="f"><label for="vn">Your name</label><input id="vn" autocomplete="name"></div><div class="f"><label for="vp">Phone</label><input id="vp" type="tel" autocomplete="tel"></div><p class="err" id="verr" role="alert" hidden></p><button class="btn solid" type="submit">Confirm visit</button><p class="mini">Our advisor meets you at the site. Free pick-up within Mohali.</p></form></div></div>`;
 $('#pm').hidden = false; document.body.style.overflow = 'hidden'; $('#pmbox [data-close]').focus();
}
const closeP = () => { $('#pm').hidden = true; document.body.style.overflow = ''; cur = null };
$('#grid').addEventListener('click', e => { if (e.target.closest('[data-heart]')) return; const c = e.target.closest('[data-open]'); if (c) openP(+c.dataset.open) });
$('#grid').addEventListener('keydown', e => { const c = e.target.closest('[data-open]'); if (c && e.target === c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openP(+c.dataset.open) } });
document.addEventListener('click', e => {
 const h = e.target.closest('[data-heart]'); if (h) { e.stopPropagation(); toggleShort(+h.dataset.heart); return }
 if (e.target.closest('[data-close]') || e.target === $('#pm')) return closeP();
 const v = e.target.closest('[data-view]'); if (v && cur) { view = v.dataset.view; $('#gal').innerHTML = art(cur, view, 'm'); $$('.thumbs button').forEach(b => b.setAttribute('aria-current', b === v)); return }
 const d = e.target.closest('[data-day]'); if (d) { day = +d.dataset.day; $$('[data-day]').forEach(b => b.setAttribute('aria-pressed', b === d)); return }
 const s = e.target.closest('[data-slot]'); if (s) { slot = s.dataset.slot; $$('[data-slot]').forEach(b => b.setAttribute('aria-pressed', b === s)); return }
 if (e.target.closest('[data-share]')) { toast('Link copied. Share it on WhatsApp with your family (demo).'); return }
 const em = e.target.closest('[data-emi]'); if (em) { $('#la').value = Math.min(3e7, Math.round(+em.dataset.emi / 1e5) * 1e5); calc(); closeP() }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#pm').hidden) closeP(); else if (!$('#drawer').hidden) $('#drawer').hidden = true } });
const okPhone = v => /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '').replace(/^(\+?91)/, ''));
document.addEventListener('submit', e => {
 const f = e.target;
 if (f.id === 'vform') {
  e.preventDefault(); const er = $('#verr');
  const m = !slot ? 'Please pick a time.' : $('#vn').value.trim().length < 2 ? 'Please add your name.' : !okPhone($('#vp').value) ? 'Please add a 10-digit mobile number.' : '';
  if (m) { er.textContent = m; er.hidden = false; return }
  const d = days[day]; closeP(); toast(`Visit booked for ${d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })} at ${slot}. (Demo: nothing was sent.)`);
 }
});

/* ---------- shortlist drawer + compare ---------- */
let cmp = [];
function drawShort() {
 const items = short.map(id => L.find(p => p.id === id)).filter(Boolean);
 cmp = cmp.filter(id => short.includes(id));
 if (!items.length) { $('#dbody').innerHTML = '<p class="mute">Tap ♥ on any home to save it here, then compare up to three side by side.</p>'; return }
 const cp = cmp.map(id => L.find(p => p.id === id));
 const row = (lab, fn, best) => { const vals = cp.map(fn); let bi = -1; if (best && cp.length > 1) { const nums = cp.map(best); bi = nums.indexOf(Math.min(...nums)) } return `<tr><th>${lab}</th>${vals.map((v, i) => `<td class="${i === bi ? 'best' : ''}">${v}</td>`).join('')}</tr>` };
 $('#dbody').innerHTML = items.map(p => `<div class="sitem"><div class="ti">${art(p, 'ext', 's')}</div><div><b>${esc(p.t)}</b><span>${short_(p)} · ${esc(p.city)}</span><br><label><input type="checkbox" data-cmp="${p.id}" ${cmp.includes(p.id) ? 'checked' : ''}> Compare</label></div><button type="button" class="btn sm" data-heart="${p.id}" aria-pressed="true" aria-label="Remove">✕</button></div>`).join('') +
 (cp.length >= 2 ? `<table class="cmp"><tr><th></th>${cp.map(p => `<td><b>${esc(p.t.split(',')[0])}</b></td>`).join('')}</tr>${row('Price', p => short_(p), p => p.price)}${row('Price/sq ft', p => inr(p.price / p.area), p => p.price / p.area)}${row('Area', p => p.area + ' sq ft', p => -p.area)}${row('Bedrooms', p => p.bhk || '—')}${row('Location', p => esc(p.city))}${row('Status', p => p.ready ? 'Ready' : 'Under construction')}${row('Highlights', p => p.am.slice(0, 3).map(esc).join(', '))}</table>` : `<p class="mini">${cp.length ? 'Pick one more to compare.' : 'Tick "Compare" on 2 or 3 homes.'}</p>`);
}
const short_ = p => p.deal === 'rent' ? inr(p.price) + '/mo' : cr(p.price);
$('#shortb').onclick = () => { $('#drawer').hidden = false; drawShort(); $('#dx').focus() };
$('#dx').onclick = () => { $('#drawer').hidden = true };
$('#dbody').addEventListener('change', e => { const c = e.target.closest('[data-cmp]'); if (!c) return; const id = +c.dataset.cmp; if (c.checked) { if (cmp.length >= 3) { c.checked = false; toast('You can compare up to 3 homes'); return } cmp.push(id) } else cmp = cmp.filter(x => x !== id); drawShort() });

/* ---------- localities ---------- */
const maxP = Math.max(...LOCS.map(l => l.psf));
$('#locs').innerHTML = LOCS.map(l => `<button type="button" class="loc" data-loc="${l.c}"><h3>${l.c}</h3><p class="mute">${l.d}</p><div class="bar"><i style="width:${(l.psf / maxP * 100).toFixed(0)}%"></i></div><dl><dt>Average price</dt><dd>${inr(l.psf)}/sq ft</dd><dt>Price growth (1 yr)</dt><dd>+${l.g}%</dd><dt>Homes listed</dt><dd>${L.filter(p => p.city === l.c).length}</dd></dl></button>`).join('');
$('#locs').onclick = e => { const b = e.target.closest('[data-loc]'); if (b) setF({ city: b.dataset.loc, deal: L.some(p => p.city === b.dataset.loc && p.deal === F.deal) ? F.deal : 'buy', type: '', bud: 100 }, true) };

/* ---------- EMI ---------- */
function emi(P, rate, yrs) { const r = rate / 1200, n = yrs * 12; return P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1) }
function calc() {
 const P = +$('#la').value, R = +$('#lr').value, T = +$('#lt').value, m = emi(P, R, T), tot = m * T * 12, int = tot - P, pc = P / tot * 360;
 $('#lav').textContent = cr(P); $('#lrv').textContent = R.toFixed(2) + '%'; $('#ltv').textContent = T + ' years';
 $('#emiv').textContent = inr(m); $('#emip').textContent = cr(P); $('#emii').textContent = cr(int); $('#emit').textContent = cr(tot);
 $('#donut').style.background = `conic-gradient(#cfe0d3 0 ${pc}deg,#e58a5f ${pc}deg 360deg)`;
 $('#donut').setAttribute('aria-label', `Principal ${Math.round(P / tot * 100)}% and interest ${Math.round(int / tot * 100)}% of the total`);
}
['#la', '#lr', '#lt'].forEach(s => $(s).oninput = calc); calc();
document.addEventListener('click', e => { const a = e.target.closest('[data-msg]'); if (a) $('#cm').value = a.dataset.msg });

/* ---------- forms (demo: nothing is sent) ---------- */
const formCheck = (f, errId, fields, done) => f.addEventListener('submit', e => {
 e.preventDefault(); const er = $(errId);
 for (const [id, test, msg] of fields) if (!test($(id).value.trim())) { er.textContent = msg; er.hidden = false; $(id).focus(); return }
 er.hidden = true; f.reset(); toast(done);
});
formCheck($('#sform'), '#serr', [['#sn', v => v.length > 1, 'Please add your name.'], ['#sp', okPhone, 'Please add a 10-digit mobile number.'], ['#sa', v => +v > 100, 'Please add the area in sq ft.']], 'Thanks! An advisor will call with a free price check within a day. (Demo: nothing was sent.)');
formCheck($('#cform'), '#cerr', [['#cn', v => v.length > 1, 'Please add your name.'], ['#cp', okPhone, 'Please add a 10-digit mobile number.']], 'Thanks! An advisor will call you back today. (Demo: nothing was sent.)');

/* ---------- reviews + team ---------- */
$('#revs').innerHTML = [['They showed us only homes that matched our budget, and sat with us at the registry. No pressure at all.', 'Harpreet and Simran, bought in Mohali'], ['Sold our Panchkula flat in five weeks at a fair price. The price check was spot on.', 'Mr. Bansal, sold in Panchkula'], ['Found a furnished flat near IT City in two days, with every paper checked.', 'Ankit, rented in Mohali']].map(([q, w]) => `<div class="rev"><span class="st" aria-label="5 stars">★★★★★</span><q>${q}</q><span>${w}</span></div>`).join('');
$('#team').innerHTML = [['Ritika Sharma', 'Founder, 14 years', '#c8643b'], ['Gurpreet Singh', 'New projects', '#1f4a3f'], ['Neha Kapoor', 'Rentals and resale', '#d9a441'], ['Aman Verma', 'Home loans', '#5d6a64']].map(([n, r, c]) => `<div class="mem"><span class="av" style="background:${c}">${n.split(' ').map(x => x[0]).join('')}</span><div><b>${n}</b><span>${r}</span></div></div>`).join('');

/* ---------- nav + hero ---------- */
const closeNav = () => { $('#links').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false') };
$('#burger').onclick = () => { const o = $('#links').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o) };
$('#links').addEventListener('click', e => { if (e.target.closest('a')) closeNav() });
$('#hart').innerHTML = art(L[1], 'ext', 'h');
saveShort(); draw();
window.TricityNest = { L, LOCS, art, openP }; // used by the enquiry assistant (assist.js)
})();
