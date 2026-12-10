/* Privacy choices banner and form consent checkboxes (DPDP Act, 2023).
   The site sets no cookies and uses no trackers. This asks before storing anything optional,
   and makes every form that collects personal details ask for consent first. */
(() => {
  const KEY = 'wa-consent', VERSION = 1;
  const inDemo = location.pathname.includes('/demos/');
  const root = inDemo ? '../' : '/';

  const read = () => { try { const c = JSON.parse(localStorage.getItem(KEY)); return c && c.v === VERSION ? c : null } catch (e) { return null } };
  const save = level => { try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, level, at: new Date().toISOString() })) } catch (e) {} };
  // other scripts ask this before saving optional data
  window.waConsent = () => (read() || {}).level || null;

  /* ---------- banner ---------- */
  let box;
  const close = () => { if (box) { box.remove(); box = null } };
  const open = () => {
    close();
    box = document.createElement('section');
    box.className = 'wac';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Privacy choices');
    box.innerHTML = `<p><b>Your privacy choices.</b> We do not use advertising or tracking cookies, and no other company sees your visit.
      ${inDemo ? 'This demo saves what you add (cart, bookings, bills) only in your browser so it works.' : 'We store a few things only in your browser so the site works.'}
      You can also let us remember an unfinished form for you. <a href="${root}privacy.html">Learn more</a></p>
      <div class="wac-btns"><button type="button" data-level="essential">Essential only</button><button type="button" class="wac-yes" data-level="all">Allow all</button></div>`;
    box.addEventListener('click', e => {
      const b = e.target.closest('button[data-level]');
      if (!b) return;
      save(b.dataset.level);
      if (b.dataset.level === 'essential') { try { localStorage.removeItem('studio-enquiry-draft') } catch (x) {} }
      close();
    });
    document.body.appendChild(box);
  };
  document.addEventListener('click', e => { if (e.target.closest('[data-consent-open]')) { e.preventDefault(); open() } });
  const start = () => { if (!read()) open() };

  /* ---------- consent checkbox on every form that asks for personal details ---------- */
  const PERSONAL = 'input[type=email],input[type=tel],input[autocomplete=name],input[autocomplete=email],input[autocomplete=tel],input[name*=name i],input[id*=phone i],input[id*=mobile i]';
  const text = inDemo
    ? 'I agree to the use of these details for this request. <small>(Demo: nothing is sent anywhere. Details stay in this browser.)</small>'
    : `I agree that WebArchitects may use these details to reply to my request, as set out in the <a href="${root}privacy.html">privacy policy</a>.`;
  let n = 0;
  const addBox = form => {
    if (form.dataset.consent || !form.querySelector(PERSONAL)) return;
    form.dataset.consent = 'auto';
    const id = 'wac-ok-' + (++n);
    const wrap = document.createElement('div');
    wrap.className = 'wac-check';
    wrap.innerHTML = `<label for="${id}"><input type="checkbox" id="${id}" name="consent" value="yes" data-consent-box> <span>${text}</span></label><p class="wac-err" role="alert" hidden>Please tick the box to agree before sending.</p>`;
    const submit = form.querySelector('[type=submit]') || form.querySelector('button:last-of-type');
    (submit && submit.parentElement === form ? form.insertBefore(wrap, submit) : form.appendChild(wrap));
  };
  const scan = () => document.querySelectorAll('form').forEach(addBox);

  // block sending until the box is ticked (runs before the page's own submit code)
  document.addEventListener('submit', e => {
    const form = e.target, cb = form.querySelector('[data-consent-box]');
    if (!cb) return;
    const err = cb.closest('.wac-check, .ck-consent')?.querySelector('.wac-err');
    if (!cb.checked) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (err) err.hidden = false;
      cb.focus();
    } else if (err) err.hidden = true;
  }, true);
  document.addEventListener('change', e => {
    if (e.target.matches('[data-consent-box]') && e.target.checked) {
      const err = e.target.closest('.wac-check, .ck-consent')?.querySelector('.wac-err');
      if (err) err.hidden = true;
    }
  });

  const ready = () => {
    start();
    scan();
    // demo pages draw some forms later (checkout, booking steps)
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ready) : ready();
})();
