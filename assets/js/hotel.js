/* Amaraya Haveli · heritage hotel demo (WebArchitects) */
(() => {
  'use strict';
  const WA = '918127680316';
  const IMG = '../assets/img/demos/';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const OTA = 1.18; // travel-site price is ~18% higher
  const PICKUP = 1200;

  const ROOMS = [
    { id: 'heritage', name: 'Heritage Room', type: 'room', img: 'room-heritage', price: 5800, size: 280, max: 2, bed: 'King bed', view: 'Courtyard view', left: 4,
      desc: 'Warm teak furniture, a carved headboard and soft lamplight. Quiet, cosy and right above the inner courtyard.',
      amen: ['Free breakfast', 'Air conditioning', 'Rain shower', 'Smart TV', 'Free Wi-Fi', 'Tea & coffee'] },
    { id: 'classic', name: 'Classic Jharokha Room', type: 'room', img: 'room-classic', price: 6900, size: 320, max: 2, bed: 'King bed', view: 'Old city view', left: 3,
      desc: 'Sit in your own carved window seat and watch the old city. Linen in sand and cream, with brass details.',
      amen: ['Free breakfast', 'Jharokha window seat', 'Bathtub', 'Minibar', 'Free Wi-Fi', 'Daily housekeeping'] },
    { id: 'twin', name: 'Deluxe Twin Room', type: 'room family', img: 'room-twin', price: 7400, size: 360, max: 3, bed: 'Two queen beds', view: 'Garden view', left: 5,
      desc: 'Two queen beds and a sitting corner. Good for friends, or a family with one child.',
      amen: ['Free breakfast', 'Two queen beds', 'Sofa corner', 'Rain shower', 'Free Wi-Fi', 'Extra bed on request'] },
    { id: 'garden', name: 'Garden Haveli Room', type: 'room', img: 'room-garden', price: 6200, size: 300, max: 2, bed: 'Queen bed', view: 'Garden & pool', left: 2,
      desc: 'A ground-floor room that opens onto the garden. Pets welcome in this room.',
      amen: ['Free breakfast', 'Garden sit-out', 'Pet friendly', 'Rain shower', 'Free Wi-Fi', 'Tea & coffee'] },
    { id: 'lake', name: 'Lake View Suite', type: 'suite', img: 'room-suite', price: 11500, size: 520, max: 3, bed: 'King bed', view: 'Lake Pichola view', left: 2,
      desc: 'Lake views from your bed. A separate lounge, a sculpted headboard and a deep soaking tub.',
      amen: ['Free breakfast', 'Lake view', 'Separate lounge', 'Soaking tub', 'Evening snacks', 'Butler on call'] },
    { id: 'royal', name: 'Royal Jharokha Suite', type: 'suite family', img: 'room-royal', price: 16800, size: 780, max: 4, bed: 'King bed + sofa bed', view: 'Lake & palace view', left: 1,
      desc: 'Our largest suite, with a private terrace for sunset over the palace. Sleeps a family of four.',
      amen: ['Free breakfast', 'Private terrace', 'Living room', 'Bathtub & shower', 'Airport pickup included', 'Butler service'] }
  ];
  const PROMOS = {
    DIRECT10: { label: 'DIRECT10: 10% off', calc: (sub) => sub * 0.10 },
    STAY3: { label: 'STAY3: half of the 3rd night free', calc: (sub, n, rate) => n >= 3 ? rate * 0.5 : 0, need: n => n >= 3 ? '' : 'STAY3 needs a stay of 3 nights or more.' },
    LOVE: { label: 'LOVE: honeymoon package', calc: () => 0, perk: 'Flower decoration, cake and sunset boat ride included' }
  };

  /* ---------- helpers ---------- */
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600); };
  const iso = d => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); };
  const addDays = (s, n) => { const d = new Date(s + 'T00:00'); d.setDate(d.getDate() + n); return iso(d); };
  const nights = (a, b) => (a && b) ? Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 864e5) : 0;
  const nice = s => new Date(s + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const gstRate = rate => rate <= 7500 ? 0.05 : 0.18; // GST on room tariff (India)
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const phoneOk = v => /^[+]?[0-9 ]{10,15}$/.test(v.trim()) && v.replace(/\D/g, '').length >= 10;
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  const showErr = (el, msg) => { el.textContent = msg; el.hidden = !msg; };

  const today = iso(new Date());
  const state = { in: addDays(today, 7), out: addDays(today, 9), ad: 2, ch: 0, promo: '', room: 'heritage', pickup: false };

  /* ---------- nav ---------- */
  const nav = $('#nav'), burger = $('#burger'), links = $('#links');
  const closeMenu = () => { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o)); });
  links.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  const secs = $$('main section[id]');
  const onScroll = () => {
    nav.classList.toggle('scrolled', scrollY > 20);
    $('#toTop').classList.toggle('show', scrollY > 700);
    let cur = '';
    secs.forEach(s => { if (s.getBoundingClientRect().top < 120) cur = s.id; });
    $$('#links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#toTop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- search bar ---------- */
  const sIn = $('#sIn'), sOut = $('#sOut');
  sIn.min = today; sOut.min = addDays(today, 1);
  sIn.value = state.in; sOut.value = state.out;
  sIn.addEventListener('change', () => {
    if (!sIn.value) return;
    sOut.min = addDays(sIn.value, 1);
    if (!sOut.value || sOut.value <= sIn.value) sOut.value = addDays(sIn.value, 1);
  });
  $('#search').addEventListener('submit', e => {
    e.preventDefault();
    const err = $('#sErr');
    if (!sIn.value || !sOut.value) return showErr(err, 'Please choose check-in and check-out dates.');
    if (sIn.value < today) return showErr(err, 'Check-in can’t be in the past.');
    const n = nights(sIn.value, sOut.value);
    if (n < 1) return showErr(err, 'Check-out must be after check-in.');
    if (n > 30) return showErr(err, 'For stays over 30 nights, please message us on WhatsApp.');
    const code = $('#sPromo').value.trim().toUpperCase();
    if (code && !PROMOS[code]) return showErr(err, `“${code}” isn’t a valid code. Try DIRECT10, STAY3 or LOVE.`);
    showErr(err, '');
    Object.assign(state, { in: sIn.value, out: sOut.value, ad: +$('#sAd').value, ch: +$('#sCh').value, promo: code });
    state.searched = true;
    drawRooms();
    $('#rooms').scrollIntoView({ behavior: 'smooth' });
    toast(`${n} night${n > 1 ? 's' : ''} · showing rooms for ${state.ad + state.ch} guest${state.ad + state.ch > 1 ? 's' : ''}`);
  });

  /* ---------- rooms ---------- */
  let roomFilter = 'all';
  const drawRooms = () => {
    const n = nights(state.in, state.out), guests = state.ad + state.ch;
    const list = ROOMS.filter(r => roomFilter === 'all' || r.type.split(' ').includes(roomFilter));
    $('#stayLine').innerHTML = state.searched
      ? `Showing prices for <b>${nice(state.in)} → ${nice(state.out)}</b> · ${n} night${n > 1 ? 's' : ''} · ${guests} guest${guests > 1 ? 's' : ''}. <button type="button" class="chip" id="changeDates">Change dates</button>`
      : 'Prices are per night, before taxes. Pick your dates above to see the total for your stay.';
    const cd = $('#changeDates'); if (cd) cd.addEventListener('click', () => { $('#home').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => sIn.focus(), 500); });
    $('#roomGrid').innerHTML = list.length ? list.map(r => {
      const fits = guests <= r.max;
      return `<article class="room${fits ? '' : ' soldout'}">
        <button class="ph" type="button" data-view="${r.id}" aria-label="View ${esc(r.name)} details"><img src="${IMG}hotel-${r.img}-s.webp" alt="${esc(r.name)}" loading="lazy"><span class="badge">${r.left <= 2 ? `Only ${r.left} left` : esc(r.view)}</span></button>
        <div class="body">
          <h3>${esc(r.name)}</h3>
          <div class="meta"><span>${r.size} sq ft</span><span>${esc(r.bed)}</span><span>Up to ${r.max} guests</span></div>
          <ul>${r.amen.slice(0, 3).map(a => `<li>${esc(a)}</li>`).join('')}</ul>
          <div class="price"><span class="ota" title="Price on travel sites">${inr(r.price * OTA)}</span><b>${inr(r.price)}</b><small>/ night</small>
            ${state.searched && fits ? `<span class="tot">${inr(r.price * n)} for ${n} night${n > 1 ? 's' : ''} + taxes</span>` : ''}
            ${!fits ? `<span class="tot" style="color:var(--err)">Fits up to ${r.max} guests</span>` : ''}</div>
          <div class="acts"><button class="btn line" type="button" data-view="${r.id}">Details</button><button class="btn solid" type="button" data-bookroom="${r.id}" ${fits ? '' : 'disabled aria-disabled="true"'}>Book now</button></div>
        </div></article>`;
    }).join('') : '<p class="empty">No rooms match this filter.</p>';
  };
  $('#roomFilters').addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    roomFilter = b.dataset.f;
    $$('#roomFilters .chip').forEach(c => c.classList.toggle('on', c === b));
    drawRooms();
  });
  $('#roomGrid').addEventListener('click', e => {
    const v = e.target.closest('[data-view]'); if (v) return openRoom(v.dataset.view);
    const b = e.target.closest('[data-bookroom]'); if (b && !b.disabled) openBooking(b.dataset.bookroom);
  });
  drawRooms();
  $('#mbookTxt').textContent = `From ${inr(Math.min(...ROOMS.map(r => r.price)))} / night`;

  /* ---------- modals ---------- */
  let lastFocus = null;
  const openModal = id => {
    lastFocus = document.activeElement;
    const m = $('#' + id); m.hidden = false; document.body.style.overflow = 'hidden';
    const f = m.querySelector('input:not([type=hidden]),select,button:not(.mx)'); setTimeout(() => (f || m.querySelector('.mx')).focus(), 30);
  };
  const closeModal = m => { m.hidden = true; if (!$$('.modal').some(x => !x.hidden) && $('#lb').hidden) document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
  $$('.modal').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(m); });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!$('#lb').hidden) return closeLb(); const m = $$('.modal').find(x => !x.hidden); if (m) closeModal(m); closeMenu(); }
    if (e.key === 'Tab') { // keep focus inside open modal
      const m = $$('.modal').find(x => !x.hidden); if (!m) return;
      const f = $$('button,a[href],input,select,textarea', m).filter(x => !x.disabled && x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* room details */
  let viewing = null;
  const openRoom = id => {
    const r = ROOMS.find(x => x.id === id); viewing = r;
    $('#rmImg').src = `${IMG}hotel-${r.img}-l.webp`; $('#rmImg').alt = r.name;
    $('#rmTitle').textContent = r.name;
    $('#rmMeta').textContent = `${r.size} sq ft · ${r.bed} · Up to ${r.max} guests · ${r.view}`;
    $('#rmDesc').textContent = r.desc;
    $('#rmAmen').innerHTML = r.amen.map(a => `<li>${esc(a)}</li>`).join('');
    $('#rmOta').textContent = inr(r.price * OTA) + ' on travel sites';
    $('#rmPrice').textContent = inr(r.price);
    openModal('roomModal');
  };
  $('#rmBook').addEventListener('click', () => { closeModal($('#roomModal')); openBooking(viewing.id); });

  /* ---------- booking ---------- */
  const bIn = $('#bIn'), bOut = $('#bOut'), bRoom = $('#bRoom');
  bRoom.innerHTML = ROOMS.map(r => `<option value="${r.id}">${esc(r.name)} · ${inr(r.price)}/night</option>`).join('');
  bIn.min = today;
  const quote = () => {
    const r = ROOMS.find(x => x.id === state.room), n = nights(state.in, state.out);
    const sub = r.price * n;
    const p = PROMOS[state.promo];
    const disc = p && !(p.need && p.need(n)) ? p.calc(sub, n, r.price) : 0;
    const pickup = state.pickup && r.id !== 'royal' ? PICKUP : 0;
    const taxable = sub - disc;
    const tax = taxable * gstRate(r.price);
    const payNow = ($('input[name=pay]:checked') || {}).value || 'Pay at hotel';
    const payDisc = payNow.startsWith('UPI') ? (taxable + tax) * 0.05 : 0;
    const total = taxable + tax + pickup - payDisc;
    const otaTotal = (r.price * OTA * n) * (1 + gstRate(r.price * OTA)) + pickup;
    return { r, n, sub, disc, pickup, tax, total, payDisc, payNow, otaSave: Math.max(0, otaTotal - total), promo: p };
  };
  const sumHTML = (q, withGuest) => {
    const g = withGuest ? `<h4>${esc($('#gName').value.trim())}</h4><div class="l"><span>${esc($('#gPhone').value.trim())}</span><span>${esc($('#gEmail').value.trim())}</span></div>` : '';
    return `${g}<div class="l"><span><b>${esc(q.r.name)}</b></span><span>${state.ad} adult${state.ad > 1 ? 's' : ''}${state.ch ? `, ${state.ch} child${state.ch > 1 ? 'ren' : ''}` : ''}</span></div>
      <div class="l"><span>${nice(state.in)} → ${nice(state.out)}</span><span>${q.n} night${q.n > 1 ? 's' : ''}</span></div>
      <div class="l"><span>${inr(q.r.price)} × ${q.n} night${q.n > 1 ? 's' : ''}</span><span>${inr(q.sub)}</span></div>
      ${q.disc ? `<div class="l disc"><span>${esc(q.promo.label)}</span><span>− ${inr(q.disc)}</span></div>` : ''}
      ${q.promo && q.promo.perk ? `<div class="l disc"><span>${esc(q.promo.perk)}</span><span>Free</span></div>` : ''}
      <div class="l"><span>GST (${Math.round(gstRate(q.r.price) * 100)}%)</span><span>${inr(q.tax)}</span></div>
      ${q.pickup ? `<div class="l"><span>Airport pickup</span><span>${inr(q.pickup)}</span></div>` : (state.pickup && q.r.id === 'royal' ? '<div class="l disc"><span>Airport pickup</span><span>Included</span></div>' : '')}
      ${q.payDisc ? `<div class="l disc"><span>Pay-now discount (5%)</span><span>− ${inr(q.payDisc)}</span></div>` : ''}
      <div class="l disc"><span>Breakfast for all guests</span><span>Included</span></div>
      <div class="l tot"><span>Total</span><span>${inr(q.total)}</span></div>
      <p class="save">You save about ${inr(q.otaSave)} compared with booking on a travel site.</p>`;
  };
  const validStay = () => {
    const n = nights(state.in, state.out), r = ROOMS.find(x => x.id === state.room);
    if (!state.in || !state.out) return 'Please choose your dates.';
    if (state.in < today) return 'Check-in can’t be in the past.';
    if (n < 1) return 'Check-out must be after check-in.';
    if (n > 30) return 'For stays over 30 nights, please message us on WhatsApp.';
    if (state.ad + state.ch > r.max) return `${r.name} fits up to ${r.max} guests. Pick a larger room or fewer guests.`;
    return '';
  };
  const promoMsg = () => {
    const el = $('#promoMsg'), code = state.promo;
    el.className = 'promomsg';
    if (!code) { el.textContent = ''; return; }
    const p = PROMOS[code];
    if (!p) { el.textContent = `“${code}” isn’t a valid code.`; el.classList.add('bad'); return; }
    const need = p.need && p.need(nights(state.in, state.out));
    el.textContent = need || `${p.label} applied.`; el.classList.add(need ? 'bad' : 'ok');
  };
  const refresh1 = () => {
    Object.assign(state, { in: bIn.value, out: bOut.value, ad: +$('#bAd').value, ch: +$('#bCh').value, room: bRoom.value, pickup: $('#bPickup').checked, promo: $('#bPromo').value.trim().toUpperCase() });
    bOut.min = bIn.value ? addDays(bIn.value, 1) : addDays(today, 1);
    promoMsg();
    const err = validStay();
    $('#sum1').innerHTML = err ? `<span style="color:var(--err)">${esc(err)}</span>` : sumHTML(quote());
  };
  ['change', 'input'].forEach(ev => $('#st1').addEventListener(ev, e => {
    if (e.target === bIn && bIn.value && (!bOut.value || bOut.value <= bIn.value)) bOut.value = addDays(bIn.value, 1);
    refresh1();
  }));
  const setStep = k => {
    ['st1', 'st2', 'st3', 'st4'].forEach((id, i) => { $('#' + id).hidden = i !== k - 1; });
    $$('#bkSteps li').forEach((li, i) => li.classList.toggle('on', i < Math.min(k, 3)));
    $('#bkSteps').hidden = k === 4;
    $('#bkTitle').hidden = k === 4;
    $('#bookModal .mbox').scrollTop = 0;
  };
  const openBooking = roomId => {
    if (roomId) state.room = roomId;
    bIn.value = state.in; bOut.value = state.out;
    $('#bAd').value = String(state.ad); $('#bCh').value = String(state.ch);
    bRoom.value = state.room; $('#bPickup').checked = state.pickup; $('#bPromo').value = state.promo;
    showErr($('#e1'), ''); showErr($('#e2'), '');
    setStep(1); refresh1(); openModal('bookModal');
  };
  $$('[data-book]').forEach(b => b.addEventListener('click', () => { closeMenu(); openBooking(); }));
  $('#to2').addEventListener('click', () => {
    refresh1();
    const err = validStay();
    if (!err && state.promo && !PROMOS[state.promo]) return showErr($('#e1'), 'Please fix or remove the promo code.');
    showErr($('#e1'), err);
    if (!err) { setStep(2); setTimeout(() => $('#gName').focus(), 30); }
  });
  $('#back1').addEventListener('click', () => setStep(1));
  $('#st2').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#gName').value.trim(), ph = $('#gPhone').value, em = $('#gEmail').value;
    const msg = name.length < 2 ? 'Please enter your full name.' : !phoneOk(ph) ? 'Please enter a valid 10-digit mobile number.' : !emailOk(em) ? 'Please enter a valid email address.' : '';
    showErr($('#e2'), msg);
    if (msg) return;
    setStep(3); $('#sum3').innerHTML = sumHTML(quote(), true);
  });
  $$('input[name=pay]').forEach(r => r.addEventListener('change', () => { $('#sum3').innerHTML = sumHTML(quote(), true); }));
  $('#back2').addEventListener('click', () => setStep(2));
  let lastBooking = null;
  $('#confirm').addEventListener('click', () => {
    const q = quote();
    const ref = 'AMH-' + Date.now().toString(36).toUpperCase().slice(-6);
    lastBooking = { ref, q, name: $('#gName').value.trim(), phone: $('#gPhone').value.trim(), email: $('#gEmail').value.trim(), time: $('#gTime').value, req: $('#gReq').value.trim() };
    $('#ref').textContent = ref;
    $('#sum4').innerHTML = sumHTML(q, true) + `<div class="l"><span>Payment</span><span>${esc(q.payNow)}</span></div><div class="l"><span>Arrival</span><span>${esc(lastBooking.time)}</span></div>`;
    const text = `New booking request (Amaraya Haveli demo)\nRef: ${ref}\nName: ${lastBooking.name}\nPhone: ${lastBooking.phone}\nRoom: ${q.r.name}\nDates: ${nice(state.in)} to ${nice(state.out)} (${q.n} nights)\nGuests: ${state.ad} adults, ${state.ch} children\nTotal: ${inr(q.total)} (${q.payNow})${lastBooking.req ? '\nRequests: ' + lastBooking.req : ''}`;
    $('#waConfirm').href = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
    try { localStorage.setItem('amh-last', ref); } catch (e) { /* storage off */ }
    setStep(4);
  });
  $('#ics').addEventListener('click', () => {
    if (!lastBooking) return;
    const d = s => s.replace(/-/g, '');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Amaraya Haveli demo//EN', 'BEGIN:VEVENT',
      'UID:' + lastBooking.ref + '@amaraya.demo', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;VALUE=DATE:' + d(state.in), 'DTEND;VALUE=DATE:' + d(state.out),
      'SUMMARY:Stay at Amaraya Haveli (' + lastBooking.ref + ')', 'LOCATION:Gangaur Ghat Road\\, Udaipur',
      'DESCRIPTION:' + lastBooking.q.r.name + ' · ' + inr(lastBooking.q.total).replace('₹', 'Rs ') + ' · Check-in from 2 pm', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = `amaraya-${lastBooking.ref}.ics`; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Calendar file downloaded');
  });
  $('#printBk').addEventListener('click', () => print());

  /* ---------- offers: copy code ---------- */
  $$('.copy').forEach(b => b.addEventListener('click', () => {
    const code = b.dataset.code;
    state.promo = code; $('#sPromo').value = code;
    try { navigator.clipboard.writeText(code).catch(() => {}); } catch (e) { /* clipboard not available */ }
    b.textContent = 'Copied ✓'; setTimeout(() => { b.textContent = 'Copy code'; }, 1800);
    toast(`${code} copied and added to your search`);
  }));

  /* ---------- table reservation ---------- */
  $('#tDate').min = today;
  $('#openTable').addEventListener('click', () => {
    $('#tableForm').hidden = false; $('#tDone').hidden = true; $('#tDate').value = today; showErr($('#tErr'), '');
    openModal('tableModal');
  });
  $('#tableForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#tName').value.trim(), ph = $('#tPhone').value, dt = $('#tDate').value;
    const msg = !dt || dt < today ? 'Please choose today or a later date.' : name.length < 2 ? 'Please enter your name.' : !phoneOk(ph) ? 'Please enter a valid 10-digit mobile number.' : '';
    showErr($('#tErr'), msg); if (msg) return;
    const txt = `Table for ${$('#tGuests').value} on ${nice(dt)} at ${$('#tTime').value}, ${$('#tSeat').value}.`;
    $('#tDoneTxt').textContent = `Thank you, ${name}. ${txt} We’ll confirm on ${ph.trim()}.`;
    $('#tWa').href = `https://wa.me/${WA}?text=${encodeURIComponent('Table reservation (Amaraya Haveli demo): ' + name + ', ' + ph.trim() + '. ' + txt)}`;
    $('#tableForm').hidden = true; $('#tDone').hidden = false; $('#tWa').focus();
  });

  /* ---------- airport pickup ---------- */
  $('#pDate').min = today;
  $('#airport').addEventListener('click', () => {
    $('#pickForm').hidden = false; $('#pDone').hidden = true; $('#pDate').value = state.in; showErr($('#pErr'), '');
    openModal('pickModal');
  });
  $('#pickForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#pName').value.trim(), ph = $('#pPhone').value, dt = $('#pDate').value, tm = $('#pTime').value;
    const msg = !dt || dt < today ? 'Please choose today or a later date.' : !tm ? 'Please add your arrival time.' : name.length < 2 ? 'Please enter your name.' : !phoneOk(ph) ? 'Please enter a valid 10-digit mobile number.' : '';
    showErr($('#pErr'), msg); if (msg) return;
    const [from, cost] = $('#pFrom').value.split('|');
    const no = $('#pNo').value.trim();
    const txt = `Pickup from ${from} on ${nice(dt)} at ${tm}${no ? ' (' + no + ')' : ''}. Fare ${inr(+cost)}.`;
    $('#pDoneTxt').textContent = `Done, ${name}. ${txt} The driver will call ${ph.trim()} on arrival.`;
    $('#pWa').href = `https://wa.me/${WA}?text=${encodeURIComponent('Pickup request (Amaraya Haveli demo): ' + name + ', ' + ph.trim() + '. ' + txt)}`;
    $('#pickForm').hidden = true; $('#pDone').hidden = false; $('#pWa').focus();
  });

  /* ---------- contact & newsletter ---------- */
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#cName').value.trim(), ph = $('#cPhone').value, em = $('#cEmail').value.trim(), m = $('#cMsg').value.trim();
    const msg = name.length < 2 ? 'Please enter your name.' : !phoneOk(ph) ? 'Please enter a valid 10-digit mobile number.' : em && !emailOk(em) ? 'Please check your email address.' : m.length < 5 ? 'Please write a short message.' : '';
    showErr($('#cErr'), msg); if (msg) return;
    e.target.reset();
    toast(`Thanks ${name}, we’ll reply within 2 hours.`);
  });
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    const em = $('#nEmail').value.trim();
    if (!emailOk(em)) return showErr($('#nErr'), 'Please enter a valid email.');
    showErr($('#nErr'), ''); e.target.reset(); toast('You’re on the list. Offers once a month.');
  });

  /* ---------- gallery + lightbox ---------- */
  const GAL = [
    ['hero', 'pool', 'Rooftop pool at sunset'], ['room-suite', 'rooms', 'Lake View Suite'], ['courtyard', 'haveli', 'The water courtyard'],
    ['room-heritage', 'rooms', 'Heritage Room'], ['fresco', 'haveli', 'Hand-painted frescoes'], ['pool', 'pool', 'Pool terrace'],
    ['room-royal', 'rooms', 'Royal Jharokha Suite'], ['exterior', 'haveli', 'The haveli at sunrise'], ['lounge', 'rooms', 'Suite lounge'],
    ['door', 'haveli', 'Original carved doors'], ['dine', 'pool', 'Jharokha restaurant'], ['room-classic', 'rooms', 'Classic Jharokha Room'],
    ['arches', 'haveli', 'Stepwell courtyard'], ['window', 'rooms', 'Morning light'], ['lawn', 'haveli', 'The front lawns']
  ];
  const src = (k, s) => k === 'dine' ? `${IMG}1776763255189-3c8237aec808-${s}.webp` : `${IMG}hotel-${k}-${s}.webp`;
  let galList = GAL, lbI = 0;
  const drawGal = f => {
    galList = GAL.filter(g => f === 'all' || g[1] === f);
    $('#galGrid').innerHTML = galList.map((g, i) => `<button type="button" data-i="${i}" aria-label="Open photo: ${esc(g[2])}"><img src="${src(g[0], 's')}" alt="${esc(g[2])}" loading="lazy"></button>`).join('');
  };
  $('#galFilters').addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    $$('#galFilters .chip').forEach(c => c.classList.toggle('on', c === b)); drawGal(b.dataset.g);
  });
  const lb = $('#lb');
  const showLb = i => { lbI = (i + galList.length) % galList.length; const g = galList[lbI]; $('#lbi').src = src(g[0], 'l'); $('#lbi').alt = g[2]; $('#lbc').textContent = `${g[2]} · ${lbI + 1} / ${galList.length}`; };
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
  $('#galGrid').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; lastFocus = b; showLb(+b.dataset.i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbx').focus(); });
  $('#lbx').addEventListener('click', closeLb);
  $('#lbp').addEventListener('click', () => showLb(lbI - 1));
  $('#lbn').addEventListener('click', () => showLb(lbI + 1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'ArrowLeft') showLb(lbI - 1); if (e.key === 'ArrowRight') showLb(lbI + 1); });
  let tx = 0; lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) showLb(lbI + (d < 0 ? 1 : -1)); });
  drawGal('all');

  /* ---------- reviews ---------- */
  const REV = [
    ['The jharokha room was like sleeping inside a painting. Staff remembered our names from day one, and the rooftop dinner was the best meal of our Rajasthan trip.', 'Ananya & Rohit', 'Bengaluru · Honeymoon, Nov 2026'],
    ['We booked direct after comparing with a travel site. It was cheaper, breakfast was included, and they gave us a free late checkout.', 'Gurpreet Singh', 'Chandigarh · Family trip, Oct 2026'],
    ['A real haveli, not a themed hotel. The heritage walk with the in-house historian was the highlight. Five minutes from City Palace.', 'Claire M.', 'London · Solo traveller, Sep 2026'],
    ['Airport pickup was on time, the pool view at sunset is unreal, and the Lake View Suite was spotless. We are coming back for Diwali.', 'Mehta family', 'Ahmedabad · Family of four, Aug 2026']
  ];
  let rI = 0, rTimer;
  const drawRev = () => {
    const [q, n, m] = REV[rI];
    $('#rev').innerHTML = `<div class="stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“${esc(q)}”</blockquote><figcaption><b>${esc(n)}</b> · ${esc(m)}</figcaption>`;
    $('#revDots').innerHTML = REV.map((_, i) => `<button type="button" class="${i === rI ? 'on' : ''}" data-r="${i}" aria-label="Review ${i + 1}"${i === rI ? ' aria-current="true"' : ''}></button>`).join('');
  };
  const goRev = i => { rI = (i + REV.length) % REV.length; drawRev(); clearInterval(rTimer); rTimer = setInterval(() => goRev(rI + 1), 7000); };
  $('#revPrev').addEventListener('click', () => goRev(rI - 1));
  $('#revNext').addEventListener('click', () => goRev(rI + 1));
  $('#revDots').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) goRev(+b.dataset.r); });
  goRev(0);

  /* ---------- savings calculator (for hotel owners) ---------- */
  const calc = () => {
    const v = id => +$('#' + id).value;
    const rooms = v('cRooms'), rate = v('cRate'), occ = v('cOcc') / 100, share = v('cShare') / 100, com = v('cCom') / 100, move = v('cMove') / 100;
    $('#oRooms').textContent = rooms; $('#oRate').textContent = rate.toLocaleString('en-IN');
    $('#oOcc').textContent = v('cOcc') + '%'; $('#oShare').textContent = v('cShare') + '%'; $('#oCom').textContent = v('cCom') + '%'; $('#oMove').textContent = v('cMove') + '%';
    const revenue = rooms * rate * occ * 30;
    const paid = revenue * share * com;
    const month = paid * move;
    $('#rPaid').textContent = inr(paid) + ' / month';
    $('#rMonth').textContent = inr(month);
    $('#rYear').textContent = inr(month * 12);
    $('#ownerWa').href = `https://wa.me/${WA}?text=${encodeURIComponent(`Hi WebArchitects, I saw the Amaraya Haveli demo. My hotel has ${rooms} rooms at about ₹${rate.toLocaleString('en-IN')}. The calculator says I could save ${inr(month * 12)} a year. I'd like a website like this.`)}`;
  };
  $$('.sliders input').forEach(i => i.addEventListener('input', calc)); calc();

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.intro>*, .offer, .expgrid article, .dingrid>*, .savgrid>*, .contact>*, .faqlist').forEach(el => { el.classList.add('rv'); io.observe(el); });
  }
})();
