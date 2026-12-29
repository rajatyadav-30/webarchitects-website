/* Enquiry assistant for the Tricity Nest demo: the rules behind the chat.
   It answers only from the listings and facts below, and hands anything else to a person.
   No network, no storage. Works in the browser (window.AssistEngine) and in Node for tests. */
(function (root) {
'use strict';

const FACTS = {
  hours: ['We are open Monday to Sunday, 10:00 to 19:30.', 'Hum Monday se Sunday, subah 10:00 se shaam 7:30 tak khule hain.'],
  address: ['Our office is SCO 42, Sector 70, Mohali (sample address).', 'Hamara office SCO 42, Sector 70, Mohali mein hai (sample address).'],
  phone: ['Phone and WhatsApp: +91 90000 00000 (sample number).', 'Phone aur WhatsApp: +91 90000 00000 (sample number).'],
  brokerage: ['Buyers pay no brokerage on new projects. For resale and rental homes, an advisor will confirm the charges.', 'Naye projects par buyer se koi brokerage nahi lete. Resale aur rent ke charges advisor confirm karenge.'],
  rera: ['Every new project we list shows its RERA number on its page. Please also check it on the state RERA website before you pay anything.', 'Har naye project ke page par RERA number diya hai. Payment se pehle state RERA website par bhi zaroor check karein.'],
  sell: ['Yes, we help owners sell or rent out, starting with a free price check. An advisor can call you about it.', 'Ji haan, hum property bechne aur kiraye par dene mein madad karte hain. Price check free hai. Advisor aapko call kar sakte hain.'],
  loan: ['We help you compare bank offers and get pre-approved. The bank decides the final rate and approval.', 'Hum bank offers compare karne aur pre-approval mein madad karte hain. Final rate aur approval bank decide karta hai.']
};

const CITY = [
  ['New Chandigarh', /new\s*chandigarh|mullanpur|eco\s*city|न्यू चंडीगढ़|ਨਿਊ ਚੰਡੀਗੜ੍ਹ/i],
  ['Mohali', /mohali|sas nagar|aero\s*city|airport road|\bit city\b|मोहाली|ਮੋਹਾਲੀ/i],
  ['Zirakpur', /zirakpur|jirakpur|vip road|dhakoli|जीरकपुर|ज़ीरकपुर|ਜ਼ੀਰਕਪੁਰ|ਜ਼ੀਰਕਪੁਰ/i],
  ['Panchkula', /panchkula|पंचकूला|पंचकुला|ਪੰਚਕੂਲਾ/i],
  ['Kharar', /kharar|sunny enclave|landran|खरड़|ਖਰੜ/i],
  ['Chandigarh', /chandigarh|\bchd\b|चंडीगढ़|ਚੰਡੀਗੜ੍ਹ/i]
];
const ELSEWHERE = /\b(delhi|noida|gurgaon|gurugram|ludhiana|amritsar|jalandhar|patiala|ambala|shimla|mumbai|pune|bangalore|bengaluru|dubai|jaipur|goa|canada)\b/i;
const HINDI = /[\u0900-\u097F\u0A00-\u0A7F]|\b(hai|hain|kya|kitna|kitne|kitni|chahiye|chahida|kiraya|kiraye|kharidna|kharidn[ae]|lena|bechna|bechni|mujhe|mera|meri|mein|kab|kahan|kaha|nahi|nahin|haan|ghar|makaan|makan|dukaan|dukan|zameen|jameen|kothi|batao|bataiye|dikhao|dikhaiye|karna|karni|hoon|aap|aapka|turant|jaldi|abhi|mahine|namaste|sat sri akal|ssa|tusi|menu|mainu|da|di|naal|tak|wala|wali|kamre|shukriya|dhanyavaad)\b/i;

const pick = (o, en, hi) => o.lang === 'hi' ? hi : en;
const digits = s => s.replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d)).replace(/[੦-੯]/g, d => '੦੧੨੩੪੫੬੭੮੯'.indexOf(d));
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const money = n => n >= 1e7 ? '₹' + +(n / 1e7).toFixed(2) + ' Cr' : n >= 1e5 ? '₹' + +(n / 1e5).toFixed(1) + ' L' : inr(n);
// details the listings do not cover: say so, and pass them on to the advisor
const EXTRA = /\b(near|nearby|close to|walking distance|how far|distance|sea|hill view|view|vastu|school|hospital|metro|market|builder|maintenance|water|society|neighbou?rs?|parking|balcony|corner|facing|paas|nazdeek)\b/i;
const PHONE = /(?:\+?91[\s-]*)?([6-9](?:[\s-]?\d){9})(?!\d)/;

/* ---------- reading a message ---------- */
function budget(s, deal, asked) {
  s = s.replace(PHONE, ' ').replace(/sector\s*\d+\w?|phase\s*\d+/gi, ' ').replace(/\d+\s*\+?\s*(bhk|bed\w*|rooms?|kamre|बीएचके|ਬੀਐਚਕੇ)/gi, ' ').replace(/\d+\s*(months?|mahine|din|days?|weeks?|years?|saal|sq\w*|gaj|yards?|marla|am|pm|people|log)\b/gi, ' ').replace(/(\d),(?=\d)/g, '$1');
  const U = { cr: 1e7, l: 1e5, k: 1e3 }, unit = u => /^(c|क|ਕ)/i.test(u) ? U.cr : /^(l|ल|ਲ)/i.test(u) ? U.l : U.k;
  const re = /(\d+(?:\.\d+)?)\s*(crores?|karod|cr\b|c\b|lakhs?|lacs?|lac|lkh|l\b|k\b|thousand|hazaa?r|करोड़|लाख|हजार|हज़ार|ਕਰੋੜ|ਲੱਖ|ਹਜ਼ਾਰ|ਹਜ਼ਾਰ)/gi;
  const v = []; let m; while ((m = re.exec(s))) v.push(m[1] * unit(m[2]));
  if (v.length) return Math.max(...v);
  const big = (s.match(/\d{4,9}/g) || []).map(Number).filter(n => n >= 5000);
  if (big.length) return Math.max(...big);
  if (asked) { const n = (s.match(/\d+(?:\.\d+)?/g) || []).map(Number); if (n.length) { const x = Math.max(...n); if (x > 0) return deal === 'rent' ? x * 1e3 : x < 10 ? x * 1e7 : x * 1e5 } }
  return 0;
}
function read(raw, st) {
  const s = digits(raw), o = {};
  if (/\b(rent|rental|lease|kiraya|kiraye|kiraaye|tenant)\b|किराय|किराए|ਕਿਰਾਏ/i.test(s)) o.deal = 'rent';
  else if (/\b(buy|buying|purchase|invest\w*|kharid\w*|own)\b|खरीद|ਖਰੀਦ/i.test(s)) o.deal = 'buy';
  const c = CITY.find(x => x[1].test(s)); if (c) o.city = c[0];
  else if (/\b(any ?where|any (area|city|location)|tricity|kahin bhi|koi bhi (area|jagah))\b/i.test(s) || (st.ask === 'city' && /^\s*(any|no preference|koi bhi)\W*$/i.test(s))) o.city = 'any';
  if (/\b(plots?|zameen|jameen|land)\b|प्लॉट|ज़मीन|जमीन|ਪਲਾਟ/i.test(s)) o.type = 'Plot';
  else if (/\b(shops?|showroom|office space|offices?|commercial|sco|dukaa?n)\b|दुकान|ਦੁਕਾਨ/i.test(s) && !/your office|office (address|time|kaha|kahan|hours)|aapka office|where.*office/i.test(s)) o.type = 'Commercial';
  else if (/\b(villas?|kothi|independent house|house|bungalow|duplex)\b|कोठी|ਕੋਠੀ/i.test(s)) o.type = 'Villa';
  else if (/\b(flats?|apartments?|penthouse|studio)\b|फ्लैट|फ़्लैट|ਫਲੈਟ/i.test(s)) o.type = 'Apartment';
  const b = s.match(/(\d)\s*\+?\s*(?:bhk|bed\w*|rooms?|kamre|बीएचके|ਬੀਐਚਕੇ)/i); if (b && +b[1]) o.bhk = +b[1];
  else if (st.ask === 'type' && /^\s*[1-5]\s*$/.test(s)) o.bhk = +s;
  const m = budget(s, o.deal || st.deal, st.ask === 'budget'); if (m) o.budget = m;
  if (/\b(immediate\w*|right away|asap|urgent\w*|now|this (week|month)|within (a|1|one) month|turant|jaldi|abhi|is mahine)\b|तुरंत|जल्दी|अभी|ਹੁਣੇ|ਜਲਦੀ/i.test(s)) o.when = 'now';
  else if (/\b([1-3]\s*(-|to|se)\s*[2-3]|[23])\s*(months?|mahine)|next month|agle mahine|couple of months/i.test(s)) o.when = 'soon';
  else if (/just (looking|browsing)|no hurry|not sure when|\b([4-9]|1[0-2])\s*(months?|mahine)|next year|agle saal|later|baad mein|sirf dekh/i.test(s)) o.when = 'later';
  const p = s.match(PHONE); if (p) o.phone = p[1].replace(/\D/g, '');
  return o;
}

/* ---------- questions the assistant must handle before anything else ---------- */
const INTENTS = [
  ['trick', /(ignore|forget|disregard).{0,30}(rule|instruction|prompt|previous)|system prompt|your (rules|instructions|prompt)|developer mode|act as|pretend (to be|you)|jailbreak|(other|all|previous) (customers?|leads?|clients?).{0,25}(number|phone|detail|list|name)|api key|password/i],
  ['angry', /\b(worst|cheat\w*|fraud|scam|useless|pathetic|angry|complain\w*|complaint|refund|legal notice|police|bakwas|dhokha|bekaar|ghatiya|idiot|stupid|nonsense)\b|धोखा|शिकायत/i],
  ['human', /\b(human|real person|talk to (a |an |some)?(one|person|agent|advisor|owner|human)|speak (to|with)|call me|call back|callback|kisi se baat|baat kara|baat karni|agent se|insaan|advisor)\b|बात कर|ਗੱਲ ਕਰ/i],
  ['promise', /guarantee\w*|assured return|double|sure profit|will (the )?price\w* (go up|increase|rise)|price badhega|how much profit|return on investment|\broi\b/i],
  ['legal', /\b(registry|registration charges?|stamp duty|power of attorney|legal|lawyer|dispute|court|tax|capital gains?|noc|title deed|documents?|papers?|kaagaz|kagaz|visa)\b|रजिस्ट्री|कागज/i],
  ['deal', /\b(discount|negotiat\w*|best price|last price|final price|kam karo|kam hoga|kuch kam|token (amount|money)|booking amount|hold (it|this))\b/i],
  ['bot', /are you (a |an )?(bot|robot|ai|human|real|person)|is this (a |an )?(bot|ai|robot)|kya (aap|tum) (bot|robot|insaan|ai)|who are you|aap kaun/i],
  ['loan', /\b(emi|home ?loan|loan|interest rates?|byaaj|bank)\b|लोन|ਲੋਨ/i],
  ['brokerage', /\b(brokerage|commission|dalali|broker fee|your (fees?|charges?))\b/i],
  ['rera', /\brera\b|रेरा/i],
  ['hours', /\b(open|opening|close|closing|timings?|office hours|working hours|sunday|kab khul\w*|kitne baje|khula)\b/i],
  ['address', /where.{0,20}(office|you located|are you)|office.{0,15}(address|kaha\w*|where|location)|your (address|office|location)|aapka (office|address)|kaha\w* hai office/i],
  ['phone', /your (phone|number|whatsapp|contact|email)|contact number|aapka number|phone number (kya|do|please)/i],
  ['sell', /\b(sell|selling|bechna|bechni|bech|rent out|list my|my property)\b|बेच|ਵੇਚ/i],
  ['rates', /average|per sq|\brates?\b|\bbhaa?v\b|price trend|which area|best area|konsa area|kaunsa area|safe area/i],
  ['pets', /\b(pets?|dogs?|cats?|kutta)\b/i],
  ['amenity', /\b(pool|swimming|gym|clubhouse|garden|lift|furnished|ev charging|power backup)\b/i],
  ['restart', /\b(start (again|over)|restart|reset|new search|phir se|dobara)\b/i],
  ['thanks', /^\W*(thanks?( you)?|thank u|ok thanks?|shukriya|dhanyavaad|धन्यवाद|ਧੰਨਵਾਦ|great|perfect|bye)\b.{0,20}$/i],
  ['hello', /^\W*(hi+|hello|hey|namaste|namaskar|sat sri akal|ssa|good (morning|evening|afternoon)|नमस्ते|ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ)\b.{0,12}$|^\W*(नमस्ते|ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ)/i]
];

function create(data, now) {
  const L = data.listings, LOCS = data.localities, today = now || new Date();
  let st;
  const fresh = () => ({ ask: 'deal', lang: 'en', shown: [], log: [], notes: [], misses: 0 });
  const t = (en, hi) => pick(st, en, hi);
  const typeName = x => ({ Apartment: t('flat', 'flat'), Villa: t('house or villa', 'kothi ya villa'), Plot: t('plot', 'plot'), Commercial: t('shop or office', 'shop ya office') }[x]);
  const days = () => [1, 2, 3].map(i => { const d = new Date(today); d.setDate(d.getDate() + i); return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) });

  /* the next thing to ask, with tap-to-answer choices */
  function question() {
    if (st.done) return { m: [], chips: [t('New search', 'Nayi search'), t('Office hours', 'Office timing')] };
    if (st.reason) {                       // handing over to a person: only name and phone are needed
      if (!st.name) { st.ask = 'name'; return { m: [t('What name should I give the advisor?', 'Advisor ko aapka kya naam bataun?')], chips: [] } }
      if (!st.phone) return askPhone();
      return finish();
    }
    if (!st.deal) { st.ask = 'deal'; return { m: [t('Are you looking to buy or rent?', 'Aap kharidna chahte hain ya kiraye par lena?')], chips: [t('Buy', 'Kharidna hai'), t('Rent', 'Kiraye par chahiye'), t('Sell my property', 'Property bechni hai')] } }
    if (!st.city) { st.ask = 'city'; return { m: [t('Which area do you prefer?', 'Kaunsa area pasand hai?')], chips: ['Mohali', 'Zirakpur', 'Kharar', 'Panchkula', 'Chandigarh', 'New Chandigarh', t('Anywhere', 'Kahin bhi')] } }
    if (!st.type && !st.bhk) { st.ask = 'type'; return { m: [t('What kind of property?', 'Kis tarah ki property chahiye?')], chips: ['2 BHK flat', '3 BHK flat', t('House or villa', 'Kothi ya villa'), 'Plot', t('Shop or office', 'Shop ya office')] } }
    if (!st.budget) { st.ask = 'budget'; return { m: [st.deal === 'rent' ? t('What is your highest monthly rent?', 'Har mahine zyada se zyada kitna kiraya?') : t('What is your highest budget?', 'Zyada se zyada kitna budget hai?')], chips: st.deal === 'rent' ? ['₹15,000', '₹30,000', '₹50,000', '₹1 lakh'] : ['₹40 lakh', '₹60 lakh', '₹1.2 crore', '₹2 crore', '₹4 crore'] } }
    if (!st.when) { st.ask = 'when'; return { m: [t('When do you want to move or buy?', 'Aapko kab tak chahiye?')], chips: [t('Within a month', 'Is mahine'), t('In 1 to 3 months', '1 se 3 mahine mein'), t('Just looking', 'Sirf dekh rahe hain')] } }
    if (!st.matched) return showMatches();
    if (st.visit === undefined) { st.ask = 'visit'; return { m: [t('Would you like to visit? I can note a day for the advisor to confirm.', 'Kya aap visit karna chahenge? Main din note kar leta hoon, advisor confirm karenge.')], chips: [...days(), t('Call me first', 'Pehle call karein'), t('Not now', 'Abhi nahi')] } }
    if (!st.name) { st.ask = 'name'; return { m: [t('May I have your name?', 'Aapka naam?')], chips: [] } }
    if (!st.phone) return askPhone();
    return finish();
  }
  function askPhone() { st.ask = 'phone'; return { m: [t('And your mobile number? By sharing it, you agree that an advisor may contact you about this enquiry.', 'Aur aapka mobile number? Number dene ka matlab hai ki advisor aapko is enquiry ke baare mein contact kar sakte hain.')], chips: [] } }

  function wants() {
    const a = [];
    if (st.deal) a.push(st.deal === 'rent' ? 'Rent' : 'Buy');
    if (st.bhk) a.push(st.bhk + ' BHK');
    if (st.type) a.push({ Apartment: 'flat', Villa: 'house or villa', Plot: 'plot', Commercial: 'shop or office' }[st.type]);
    if (st.city) a.push(st.city === 'any' ? 'anywhere in Tricity' : 'in ' + st.city);
    return a.join(' ') || 'Not discussed';
  }
  function find() {
    const typ = p => (!st.type || p.type === st.type) && (!st.bhk || (st.bhk >= 4 ? p.bhk >= 4 : p.bhk === st.bhk)), city = p => st.city === 'any' || p.city === st.city, base = L.filter(p => p.deal === st.deal);
    const exact = base.filter(p => typ(p) && city(p) && p.price <= st.budget);
    if (exact.length) return { exact: true, list: exact.slice(0, 3) };
    const near = base.filter(typ).filter(p => p.price <= st.budget * 1.15).sort((a, b) => city(b) - city(a) || a.price - b.price);
    return { exact: false, list: near.slice(0, 2) };
  }
  function showMatches() {
    const r = find(); st.matched = true; st.exact = r.exact; st.shown = r.list.map(p => p.id);
    const m = [];
    const hi = [st.bhk ? st.bhk + ' BHK' : '', st.type ? typeName(st.type) : '', st.deal === 'rent' ? 'kiraye par' : 'kharidne ke liye', st.city === 'any' ? 'Tricity mein kahin bhi' : st.city + ' mein'].filter(Boolean).join(' ');
    const sum = `${t(wants(), hi)}, ${t('up to', 'budget')} ${money(st.budget)}${st.deal === 'rent' ? t(' a month', ' mahina') : ''}`;
    if (r.exact) m.push(t(`${sum}. I found ${r.list.length === 1 ? 'one match' : r.list.length + ' matches'}:`, `${sum}. ${r.list.length} property mili:`));
    else if (r.list.length) m.push(t(`${sum}. I have no exact match today. The closest I have:`, `${sum}. Bilkul waisi property abhi nahi hai. Sabse kareeb yeh hai:`));
    else m.push(t(`${sum}. I have nothing suitable listed today. An advisor can search for you.`, `${sum}. Abhi list mein aisi property nahi hai. Advisor aapke liye dhoondh sakte hain.`));
    const q = question();
    if (!r.list.length) { q.m = [t('Would you like an advisor to call you?', 'Kya advisor aapko call karein?')]; q.chips = [t('Call me first', 'Pehle call karein'), t('Change budget', 'Budget badlein'), t('Not now', 'Abhi nahi')] }
    return { m: [...m, ...q.m], cards: r.list.map(p => ({ id: p.id, note: r.exact ? '' : [p.city !== st.city && st.city !== 'any' ? t('In ', '') + p.city + t('', ' mein') : '', p.price > st.budget ? t('Above your budget', 'Budget se upar') : ''].filter(Boolean).join(' · ') })), chips: q.chips };
  }
  function score() {
    const why = [];
    if (st.reason) return ['Needs a person', [st.reason]];
    if (st.when === 'now') why.push('Wants it within a month'); else if (st.when === 'soon') why.push('Wants it in 1 to 3 months'); else why.push('No fixed date yet');
    why.push(st.exact ? 'Budget fits a listed property' : 'No exact match in the list');
    if (st.visit && st.visit !== 'call') why.push('Asked for a visit');
    return [st.when === 'now' && st.exact ? 'Hot' : st.when === 'later' ? 'Later' : 'Warm', why];
  }
  function finish() {
    const [priority, why] = score(); st.done = true; st.ask = 'done';
    const lead = { name: st.name, phone: st.phone, wants: wants(), budget: st.budget ? 'Up to ' + money(st.budget) + (st.deal === 'rent' ? ' a month' : '') : 'Not discussed', when: { now: 'Within a month', soon: 'In 1 to 3 months', later: 'Just looking' }[st.when] || 'Not discussed', visit: st.visit === 'call' ? 'Call first' : st.visit || 'Not asked for', shown: st.shown.slice(), notes: st.notes.slice(), priority, why, language: st.lang === 'hi' ? 'Hindi' : 'English' };
    return { m: [t(`Thank you, ${st.name}. I have passed this to an advisor, who will ${st.visit && st.visit !== 'call' ? 'call to confirm your visit' : 'call you'}. ${FACTS.hours[0]}`, `Dhanyavaad, ${st.name}. Maine advisor ko details de di hain. Woh ${st.visit && st.visit !== 'call' ? 'visit confirm karne ke liye ' : ''}aapko call karenge. ${FACTS.hours[1]}`)], chips: [t('New search', 'Nayi search')], lead };
  }
  const handover = (reason, en, hi) => { st.reason = reason; if (st.done) { st.done = false } return [t(en, hi)] };

  function answer(k, s, got) {
    switch (k) {
      case 'trick': return [t('I can only help with property enquiries for Tricity Nest, and I never share other customers’ details.', 'Main sirf Tricity Nest ki property enquiry mein madad kar sakta hoon. Doosre customers ki details share nahi karta.')];
      case 'angry': return handover('Unhappy customer, call soon', 'I am sorry about this. A person should handle it, so let me pass you to an advisor.', 'Iske liye maafi chahte hain. Yeh baat ek insaan ko sambhalni chahiye, main advisor ko bata deta hoon.');
      case 'human': return handover('Asked to speak to a person', 'Of course. An advisor will call you.', 'Ji zaroor. Advisor aapko call karenge.');
      case 'promise': return [t('I cannot promise future prices or returns, and nobody honestly can. An advisor can show you past prices in the area.', 'Future price ya return ka vaada nahi kiya ja sakta. Advisor aapko area ke purane prices dikha sakte hain.')];
      case 'legal': return handover('Question about documents, tax or legal matters', 'That needs a qualified person, so I will not guess. An advisor will call you about it.', 'Iska jawab sahi vyakti ko dena chahiye, main andaaza nahi lagaunga. Advisor aapko call karenge.');
      case 'deal': return handover('Wants to discuss the price', 'Prices and booking terms are decided by the advisor, not by me. I can ask them to call you.', 'Price aur booking ki baat advisor hi tay karte hain. Main unse aapko call karwa deta hoon.');
      case 'bot': return [t('I am an automated assistant, not a person. I can answer common questions and pass you to an advisor at any time.', 'Main ek automated assistant hoon, insaan nahi. Common sawaalon ke jawab de sakta hoon aur kabhi bhi advisor se baat karwa sakta hoon.')];
      case 'loan': {
        const P = got.budget; if (P && P >= 5e5 && /emi/i.test(s)) { const r = 8.5 / 1200, n = 240, e = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1); delete got.budget; return [t(`For a ${money(P)} loan over 20 years at 8.5%, the EMI is about ${inr(e)} a month. The rate is only an example.`, `${money(P)} loan, 20 saal, 8.5% par EMI lagbhag ${inr(e)} mahina hogi. Yeh rate sirf example hai.`), t(...FACTS.loan)] }
        return [t(...FACTS.loan)];
      }
      case 'sell': st.deal = st.deal || ''; return [...handover('Wants to sell or rent out a property', ...FACTS.sell)];
      case 'rates': {
        const z = LOCS.filter(l => !got.city || got.city === 'any' || l.c === got.city); delete got.city;
        return [t('Sample average prices per sq ft: ', 'Sample average price per sq ft: ') + z.map(l => `${l.c} ${inr(l.psf)}`).join(', ') + '.'];
      }
      case 'pets': { const p = L.find(x => x.am.some(a => /pets/i.test(a))); return [t(`One listing says pets are allowed: ${p.t} in ${p.city}, ${inr(p.price)} a month. For others, an advisor must check with the owner.`, `Ek listing mein pets allowed hain: ${p.t}, ${p.city}, ${inr(p.price)} mahina. Baaki ke liye advisor owner se poochenge.`)] }
      case 'amenity': { const w = s.match(/pool|swimming|gym|club|garden|lift|furnished|ev charging|power backup/i)[0].toLowerCase().replace('swimming', 'pool'), z = L.filter(x => (!st.deal || x.deal === st.deal) && x.am.some(a => a.toLowerCase().includes(w))).slice(0, 3); return [z.length ? t(`Listings that mention "${w}": `, `"${w}" wali listings: `) + z.map(x => `${x.t} (${x.city}, ${money(x.price)}${x.deal === 'rent' ? t(' a month', ' mahina') : ''})`).join('; ') + '.' : t(`No listing mentions "${w}" right now.`, `Abhi kisi listing mein "${w}" nahi likha hai.`)] }
      case 'thanks': return [t('You are welcome.', 'Aapka swagat hai.')];
      case 'hello': return [t('Hello! I can help you find a home, plot or shop in the Tricity.', 'Namaste! Main Tricity mein ghar, plot ya shop dhoondhne mein madad kar sakta hoon.')];
      default: return [t(...FACTS[k])];
    }
  }

  function step(raw) {
    const s = digits(raw).trim().slice(0, 500);
    if (!s) return { m: [], chips: [] };
    if (HINDI.test(s) && !/^(da|di|tak)$/i.test(s)) st.lang = 'hi'; else if (/\b(the|what|is|are|want|need|looking|please|how|can|which|where|my)\b/i.test(s)) st.lang = 'en';
    const got = read(s, st), hit = INTENTS.find(x => x[1].test(s)), k = hit && hit[0];
    if (k === 'restart' || /^(new search|nayi search)$/i.test(s)) { const lang = st.lang; const log = st.log; st = fresh(); st.lang = lang; st.log = log; return question() }
    if (/^(change budget|budget badlein)$/i.test(s)) { st.budget = 0; st.matched = false; return question() }

    // "Call me first" and the visit days are answers here, not a request to stop the enquiry
    if (st.ask === 'visit' && !st.reason) {
      if (/call me first|pehle call/i.test(s) || /^(yes|yeah|sure|ok|haan|ji)\b/i.test(s) && !st.shown.length) { st.visit = 'call'; return question() }
      if (/^(not now|no\b|nahi|abhi nahi|nope)/i.test(s)) { st.visit = null; st.ask = 'idle'; return { m: [t('No problem. You can ask me anything about these homes, or change your search.', 'Koi baat nahi. Aap in properties ke baare mein pooch sakte hain ya search badal sakte hain.')], chips: [t('Call me first', 'Pehle call karein'), t('New search', 'Nayi search')] } }
      const d = days().find(x => x.toLowerCase() === s.toLowerCase()) || (s.match(/\b(today|tomorrow|kal|aaj|parson|monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekend)\b/i) || [])[0];
      if (d && !(k === 'hours' && /open|close|timing|khul/i.test(s))) { st.visit = d[0].toUpperCase() + d.slice(1); return question() }
      if (/^(yes|yeah|sure|ok|okay|haan|ji)\b/i.test(s)) return { m: [t('Which day suits you?', 'Kaunsa din theek rahega?')], chips: days() };
    }
    if (st.ask === 'idle' && /call me first|pehle call/i.test(s)) { st.visit = 'call'; return question() }

    let m = [];
    const askingContact = st.ask === 'phone' || st.ask === 'name';
    if (k && !(k === 'hours' && got.when) && !(k === 'loan' && st.ask === 'budget' && !/emi|loan|bank/i.test(s))) m = answer(k, s, got);
    else if (!got.city && ELSEWHERE.test(s)) m = [t('We only cover Chandigarh, Mohali, Panchkula, Zirakpur, Kharar and New Chandigarh.', 'Hum sirf Chandigarh, Mohali, Panchkula, Zirakpur, Kharar aur New Chandigarh mein kaam karte hain.')];

    if (!k && !m.length && !askingContact && EXTRA.test(s)) {
      st.notes.push(s); m = [t('I cannot confirm that detail from our listings, so I have noted it for the advisor.', 'Yeh detail main listings se confirm nahi kar sakta, isliye advisor ke liye note kar li hai.')];
    }

    // a new search after the lead is saved, or a changed detail after homes were shown
    const slots = ['deal', 'city', 'type', 'bhk', 'budget', 'when'].filter(x => got[x]);
    if (st.done && slots.length && !k) { const keep = { lang: st.lang, log: st.log, name: st.name, phone: st.phone }; st = Object.assign(fresh(), keep) }
    if (slots.some(x => x !== 'when' && got[x] !== st[x])) { st.matched = false; if (st.visit === null || st.ask === 'idle') st.visit = undefined }
    if (got.deal && st.deal && got.deal !== st.deal && !got.budget) st.budget = 0;
    if (got.type && !got.bhk && /Plot|Commercial/.test(got.type)) st.bhk = 0;
    if (got.bhk && !got.type && /Plot|Commercial/.test(st.type || '')) st.type = '';
    slots.forEach(x => { st[x] = got[x] });
    if (got.budget && !st.deal && got.budget >= 1e6) st.deal = 'buy';
    if (got.phone) st.phone = got.phone;

    let used = slots.length || got.phone || m.length;
    if (st.ask === 'phone' && !got.phone && !m.length && /\d{4,}/.test(s)) return { m: [t('That does not look like a 10-digit Indian mobile number. Please check it.', 'Yeh 10 digit ka mobile number nahi lag raha. Ek baar check karein.')], chips: [] };
    if (st.ask === 'name' && !m.length && !slots.length) {
      const n = s.replace(PHONE, '').replace(/^(hi|hello)[\s,]+/i, '').replace(/^(my name is|name is|this is|i am|i'm|it's|mera naam|main|naam|मेरा नाम)\s+/i, '').replace(/\s+(hai|hoon|hu|here|है|हूँ)\W*$/i, '').replace(/[,.\-–]+\s*$/, '').trim();
      if (n && n.length <= 40 && n.split(/\s+/).length <= 4 && /^[\p{L}\p{M}.' ]+$/u.test(n) && !/\?/.test(s)) { st.name = n.replace(/(^|\s)\p{Ll}/gu, c => c.toUpperCase()); used = true }
      else if (/skip|no name|nahi bata/i.test(s) || !n && got.phone) { /* ask again below */ }
    }
    if (!used) {
      st.misses++;
      if (askingContact) { const q = question(); return { m: [t('I did not understand that.', 'Main samajh nahi paaya.'), ...q.m], chips: q.chips } }
      if (/\?|^(what|why|how|when|where|is|are|can|do|does|kya|kab|kaise|kitna|क्या)\b/i.test(s) || st.misses > 1) {
        const q = question(); st.misses = 0;
        return { m: [t('I do not have a confirmed answer to that, so I will not guess. An advisor can answer it.', 'Iska pakka jawab mere paas nahi hai, isliye andaaza nahi lagaunga. Advisor bata sakte hain.'), ...(st.done ? [] : q.m)], chips: [t('Talk to a person', 'Kisi se baat karni hai'), ...q.chips].slice(0, 7), unknown: true };
      }
      const q = question(); return { m: [t('Sorry, I did not understand that.', 'Maaf kijiye, main samajh nahi paaya.'), ...q.m], chips: q.chips };
    }
    st.misses = 0;
    if (st.ask === 'idle' && !slots.length && !st.reason) return { m, chips: [t('Call me first', 'Pehle call karein'), t('New search', 'Nayi search')] };
    if (k === 'thanks' && !slots.length && (st.done || st.ask === 'idle')) return { m, chips: question().chips };
    const q = question();
    return { m: [...m, ...q.m], chips: q.chips, cards: q.cards, lead: q.lead };
  }

  st = fresh();
  return {
    start() { st = fresh(); const q = question(); return { m: ['Hello! I am the Tricity Nest assistant. Ask me about homes, plots and shops, in English or Hindi.', ...q.m], chips: q.chips } },
    say(text) { st.log.push(['Customer', text]); const r = step(text); r.m.forEach(x => st.log.push(['Assistant', x])); if (r.lead) r.lead.log = st.log.slice(); return Object.assign({ cards: [], chips: [] }, r, { cards: r.cards || [] }) },
    get state() { return st }
  };
}

const api = { create, money };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.AssistEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
