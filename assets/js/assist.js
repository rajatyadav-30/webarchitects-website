/* Enquiry assistant for the Tricity Nest demo: the chat window and the owner's view.
   Nothing typed here is sent or saved. Leads live in memory until the page is closed. */
(() => {
if (!window.AssistEngine || !window.TricityNest) return;
const { L, LOCS, art, openP } = window.TricityNest, bot = AssistEngine.create({ listings: L, localities: LOCS });
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e };
const btn = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const leads = []; let busy = false, started = false, back = null, run = 0;

/* ---------- frame ---------- */
const launch = btn('as-launch', '', () => open());
launch.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
launch.append(el('span', '', 'Ask about a home'));
const box = el('section', 'as-box'); box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Enquiry assistant');
const head = el('header', 'as-head'), ttl = el('div', 'as-ttl');
ttl.append(el('strong', '', 'Tricity Nest assistant'), el('span', '', 'Automated · replies at any hour'));
head.append(ttl, btn('as-ic', '↻', () => restart()), btn('as-ic', '✕', () => close()));
head.children[1].setAttribute('aria-label', 'Start again'); head.children[2].setAttribute('aria-label', 'Close assistant');
const tabs = el('div', 'as-tabs'), tC = btn('on', 'Customer chat', () => view('chat')), tO = btn('', 'What the owner gets', () => view('owner'));
tabs.append(tC, tO);
const chat = el('div', 'as-chat'), log = el('div', 'as-log'), chips = el('div', 'as-chips'), bar = el('div', 'as-bar'), input = el('input'), send = btn('as-send', 'Send', () => go(input.value));
log.setAttribute('role', 'log'); log.setAttribute('aria-live', 'polite'); log.tabIndex = 0; log.setAttribute('aria-label', 'Conversation');
input.type = 'text'; input.maxLength = 300; input.placeholder = 'Type your message'; input.setAttribute('aria-label', 'Your message'); input.autocomplete = 'off'; input.enterKeyHint = 'send';
input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(input.value) } });
bar.append(input, send); chat.append(log, chips, bar);
const owner = el('div', 'as-owner'); owner.hidden = true;
box.append(head, tabs, chat, owner, el('p', 'as-note', 'Demo with sample listings. Nothing you type is sent or saved.'));
document.body.append(launch, box);

/* ---------- chat ---------- */
const end = () => { log.scrollTop = log.scrollHeight };
const say = (who, text) => { log.append(el('div', 'as-m ' + who, text)); end() };
function cards(list) {
  const w = el('div', 'as-cards');
  list.forEach(c => {
    const p = L.find(x => x.id === c.id), b = btn('as-card', '', () => { close(); openP(p.id) }), pic = el('span', 'as-pic'), tx = el('span', 'as-ct');
    pic.innerHTML = art(p, 'ext', 'as' + run + log.childElementCount); // drawn by the site's own code, no visitor text
    tx.append(el('b', '', AssistEngine.money(p.price) + (p.deal === 'rent' ? ' a month' : '')), el('span', '', p.t), el('small', '', p.sec + ', ' + p.city));
    if (c.note) tx.append(el('em', '', c.note));
    b.append(pic, tx); w.append(b);
  });
  log.append(w); end();
}
function setChips(a) { chips.replaceChildren(...(a || []).map(x => btn('', x, () => go(x)))); chips.hidden = !(a && a.length); end() }
async function show(r) {
  const id = ++run; busy = true; setChips([]);
  const dots = el('div', 'as-m bot as-dots'); dots.append(el('i'), el('i'), el('i')); dots.setAttribute('aria-hidden', 'true');
  let first = true;
  for (const m of r.m) {
    if (!calm) { log.append(dots); end(); await new Promise(f => setTimeout(f, first ? 450 : 300)); dots.remove(); if (id !== run) return }
    say('bot', m);
    if (first && r.cards && r.cards.length) cards(r.cards);
    first = false;
  }
  if (r.lead) addLead(r.lead);
  setChips(r.chips); busy = false;
}
function go(text) { text = text.trim(); if (!text || busy) return; input.value = ''; say('me', text); show(bot.say(text)) }
function restart() { run++; busy = false; log.replaceChildren(); view('chat'); show(bot.start()) }

/* ---------- what the owner gets ---------- */
function addLead(lead) {
  leads.unshift(Object.assign({ at: new Date() }, lead)); drawOwner(); tO.classList.add('new');
  const b = btn('as-see', 'See what the owner gets', () => view('owner')); log.append(b); end();
}
function drawOwner() {
  owner.replaceChildren();
  if (!leads.length) { owner.append(el('p', 'as-empty', 'Finish a chat as a customer. The lead will appear here, sorted and ready to call.')); return }
  owner.append(el('p', 'as-lede', 'This is the alert the owner would get on their phone as soon as a chat ends.'));
  leads.forEach(d => {
    const c = el('article', 'as-lead'), top = el('div', 'as-ltop'), pr = el('span', 'as-pr ' + d.priority.split(' ')[0].toLowerCase(), d.priority);
    top.append(el('h3', '', d.name), pr); c.append(top, el('p', 'as-ph', '+91 ' + d.phone.replace(/(\d{5})(\d{5})/, '$1 $2')));
    const dl = el('dl');
    [['Wants', d.wants], ['Budget', d.budget], ['When', d.when], ['Visit', d.visit], ['Why ' + d.priority.toLowerCase(), d.why.join('. ') + '.'], ['Homes shown', d.shown.map(i => L.find(p => p.id === i).t).join('; ') || 'None'], ...(d.notes.length ? [['Please check', d.notes.join(' / ')]] : []), ['Language', d.language], ['Received', d.at.toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })]].forEach(([k, v]) => dl.append(el('dt', '', k), el('dd', '', v)));
    const det = el('details'); det.append(el('summary', '', 'Read the full chat')); d.log.forEach(([w, x]) => { const p = el('p'); p.append(el('b', '', w + ': '), document.createTextNode(x)); det.append(p) });
    c.append(dl, det); owner.append(c);
  });
}
function view(v) {
  const o = v === 'owner'; owner.hidden = !o; chat.hidden = o; tC.classList.toggle('on', !o); tO.classList.toggle('on', o);
  tC.setAttribute('aria-pressed', !o); tO.setAttribute('aria-pressed', o);
  if (o) { tO.classList.remove('new'); owner.scrollTop = 0 } else end();
}

/* ---------- open and close ---------- */
function open() {
  if (!box.hidden) return;
  back = document.activeElement; box.hidden = false; launch.hidden = true; document.documentElement.classList.add('as-on');
  if (!started) { started = true; show(bot.start()) }
  if (innerWidth >= 700) input.focus(); else head.children[2].focus({ preventScroll: true });
}
function close() { box.hidden = true; launch.hidden = false; document.documentElement.classList.remove('as-on'); if (location.hash === '#assistant') history.replaceState(null, '', location.pathname + location.search); (back && back.isConnected && back !== document.body ? back : launch).focus({ preventScroll: true }) }
box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); close() } });
drawOwner(); view('chat');
const byHash = () => { if (location.hash === '#assistant') open() };
addEventListener('hashchange', byHash); byHash();
})();
