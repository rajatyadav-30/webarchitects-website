{
const CONTACT={name:'WebArchitects',phone:'+91 81276 80316',whatsapp:'918127680316',email:'webarchitects30@gmail.com'};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.querySelectorAll('.sname').forEach(e=>e.textContent=CONTACT.name);
$('#wa').textContent=CONTACT.phone;$('#wa').href='https://wa.me/'+CONTACT.whatsapp;
$('#em').textContent=CONTACT.email;$('#em').href='mailto:'+CONTACT.email;
const CATS=[['web','Websites'],['mkt','Marketing'],['bill','Billing & software']];
const catName=k=>CATS.find(c=>c[0]===k)[1];
const pick=k=>({web:'Website',shop:'Online store',app:'Mobile app',mkt:'Marketing',wa:'WhatsApp automation',brand:'Branding and design',bill:'Billing system',soft:'Management software',care:'Website care plan'}[k]);

const SVC={
 web:{h:'Websites that <em>bring customers</em>',t:'Website development',l:'Fast, polished websites that work on every phone and turn visitors into calls, bookings and orders.',i:['Business and company websites','Hindi and English versions','Landing pages for offers and ads','Booking and appointment sites','Restaurant menus with QR codes','Real estate websites with listings and site-visit booking','Architect and interior designer portfolios','Portfolio websites','SEO-ready structure','Hosting, domain and business email']},
 mkt:{h:'Marketing that <em>gets you noticed</em>',t:'Digital marketing',l:'Get found by the right customers and keep them coming back, with a clear monthly report on what works.',i:['Instagram and Facebook management','Google Business Profile and reviews','Local SEO','Google and Meta ad campaigns','Content calendar and reel scripts','Festival and offer campaigns','Monthly performance reports','Launch plans for new products']},
 shop:{h:'Online stores that <em>sell all day</em>',t:'Online store (e-commerce)',l:'Your own shop online, with your products, your prices and payments straight to your bank account.',i:['Product catalogue with photos, sizes and variants','Cart and checkout on mobile','UPI, cards and net banking through Razorpay','Cash on delivery option','Order tracking and status messages','Courier booking through Shiprocket or Delhivery','GST invoices for every order','Stock synced with your billing software']},
 app:{h:'Mobile apps your <em>customers keep</em>',t:'Mobile apps',l:'Android apps and installable web apps for ordering, booking and loyalty, with an admin panel you control.',i:['Android app published on Google Play','Installable web app (works on iPhone too)','Ordering, booking or membership features','Push notifications for offers and reminders','Loyalty points and referral codes','Admin panel for orders and customers','Login with mobile number and OTP','Updates and support after launch']},
 wa:{h:'WhatsApp that <em>works for you</em>',t:'WhatsApp automation',l:'Answer customers faster on the app they already use, with automatic replies, catalogues and updates.',i:['WhatsApp Business profile and catalogue setup','Greeting, away and quick replies','Order and appointment confirmations','Payment and due reminders','Official WhatsApp Business API through an approved provider','Chatbot for common questions','Broadcasts only to customers who opted in','Click-to-WhatsApp ads setup']},
 brand:{h:'A brand people <em>remember</em>',t:'Branding and design',l:'A clear, consistent look for your business, online and offline, ready to use everywhere.',i:['Logo design with variations','Brand colours and fonts','Visiting cards and letterheads','Invoice and bill designs','Social media post templates','Shop signboard and banner designs','Menu cards, flyers and labels','Brand guide you can share with printers']},
 bill:{h:'Billing that <em>keeps you in control</em>',t:'Billing and business software',l:'Replace paper bills and messy spreadsheets with software shaped around how your business runs.',i:['GST-ready invoices, printed or on WhatsApp','Stock and inventory tracking','Customer dues and reminders','Counter billing (POS)','Owner dashboard for sales and profit','Daily, monthly and yearly reports','Staff logins with access control','Backups and data safety']},
 soft:{h:'Software that <em>runs your business</em>',t:'Management software',l:'Custom systems for schools, clinics, gyms and offices, built around how you already work.',i:['School and coaching: admissions, fees, attendance','Clinics: appointments, patient records, prescriptions','Gyms: memberships, renewals and attendance','CRM for leads and follow-ups','Staff attendance and salary records','Restaurant KOT and table management','Reports and exports to Excel','Role-based logins and daily backups']},
 care:{h:'Care that <em>keeps you online</em>',t:'Website care plan (AMC)',l:'A monthly plan that keeps your website fast, safe and up to date, even if someone else built it.',i:['Hosting on fast servers','Daily backups','Security updates and SSL certificate','Uptime monitoring with alerts','Small text and photo changes every month','Speed and SEO health checks','Domain and email renewal reminders','Monthly report on WhatsApp or email']}
};
const SNAME={web:'Websites',shop:'Online stores',app:'Mobile apps',mkt:'Digital marketing',wa:'WhatsApp automation',brand:'Branding and design',bill:'GST billing software',soft:'Business software',care:'Website care plans'};
const SICO={web:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8M12 18v3"/>',shop:'<path d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 7a3 3 0 0 1 6 0"/>',app:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',mkt:'<path d="M4 15V9l11-5v16L4 15z"/><path d="M15 9a3 3 0 0 1 0 6M7 15.5l1.5 4.5"/>',wa:'<path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.7z"/><path d="M9 10.5c.5 2 2 3.5 4.5 4.5"/>',brand:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',bill:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',soft:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 13l-2 2 2 2M16 13l2 2-2 2"/>',care:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'};
const SPOP={web:'Most popular',bill:'Best seller'};
$('#rows').className='svcgrid';
$('#rows').innerHTML=['web','shop','app','mkt','wa','brand','bill','soft','care'].map(k=>[k,SVC[k]]).map(([k,s])=>`<button type="button" class="svc" data-svc="${k}">${SPOP[k]?`<span class="pop">${SPOP[k]}</span>`:''}<span class="sico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SICO[k]}</svg></span><h3>${SNAME[k]}</h3><p>${s.l}</p><span class="more">What's included <i>→</i></span></button>`).join('');

const PROJ=[
  {k:'web',live:'demos/hotel.html',t:'Amaraya Haveli hotel',s:'Heritage hotel website with direct booking, no OTA commission',type:'Hotels, resorts and homestays',time:'2 to 4 weeks',tech:'HTML, CSS, JavaScript',d:'Travel sites take 15-25% of every booking. A hotel needs a website that shows its rooms beautifully and lets guests book direct, so the commission stays with the owner.',f:['Date search with live room prices and GST','3-step booking that arrives on WhatsApp','Promo codes, offers and pay-at-hotel or UPI','Table booking, airport pickup and gallery','Commission-savings calculator for owners','Mobile-first with sticky Book now bar']},
 {k:'web',live:'demos/jewellery.html',t:'Swarnika Jewellers',s:'Full jewellery online store with live gold-rate pricing',type:'Jewellery shop',time:'3 to 4 weeks',tech:'HTML, CSS, JavaScript',d:'A jeweller needs a website that feels as premium as the showroom, sells online and brings families in for bridal shopping.',f:['Shop with filters, search and sorting','Product pages with gold-rate price breakup','Wishlist, bag and 3-step checkout','Gold rate page with price calculator','Bridal edit, custom design and store visit booking','3D photo carousel and tilt effects']},
 {k:'web',live:'demos/restaurant.html',t:'Saffron Table restaurant',s:'Restaurant website with online ordering and table booking',type:'Restaurant',time:'2 to 3 weeks',tech:'HTML, CSS, JavaScript',d:'Guests want to see the menu, order food and book a table without calling. Owners want more orders and fewer phone calls.',f:['Menu with categories, search and veg filter','Cart with coupons, GST and delivery or takeaway','Order tracking after checkout','Table booking with live time slots','Catering packages with cost estimate','Photo gallery with lightbox']},
 {k:'web',live:'demos/realestate.html',t:'Tricity Nest Realty',s:'Property website with search, shortlist, compare and site-visit booking',type:'Real estate agency or builder',time:'3 to 4 weeks',tech:'HTML, CSS, JavaScript',d:'Home buyers compare dozens of listings before calling anyone. An agency or builder needs a site that shows every property clearly and turns browsing into site visits.',f:['Search and filters by city, type, BHK and budget','Property pages with floor plan and RERA details','Shortlist and side-by-side compare','Site-visit booking with day and time slots','Home loan EMI calculator','Locality guide with average prices']},
 {k:'web',live:'demos/architects.html',t:'Atelier Rekha Architects',s:'Architecture portfolio with live 3D building models and real interior photos',type:'Architects and interior designers',time:'2 to 3 weeks',tech:'HTML, CSS, JavaScript',d:'Clients choose an architect by their work. A studio needs a portfolio that feels like their design, explains the process and brings in serious enquiries.',f:['Live 3D models you can rotate and zoom','Real-time sun and shadows by time of day','Textured render or white architectural model','Interior projects with real photo galleries','Design fee and construction budget estimator','Consultation booking form']},
 {k:'bill',live:'demos/hospital.html',t:'Sanjeevani Hospital',s:'Hospital website with booking, patient portal and admin dashboard',type:'Hospital or clinic',time:'6 to 10 weeks',tech:'React, Node.js, PostgreSQL',d:'Patients want to find the right doctor and book quickly. The hospital needs one system for OPD, beds, pharmacy and reports.',f:['Departments and doctor profiles with filters','4-step appointment booking with token number','Patient login with reports and bills','Admin dashboard with live bed map and OPD queue','Insurance and cashless help','Health checkup packages']},
 {k:'bill',live:'demos/billing.html',t:'Hisaab Pro billing software',s:'Premium billing app for an ethnic wear boutique',type:'Boutiques and showrooms',time:'4 to 6 weeks',tech:'React, Node.js, PostgreSQL',d:'Showrooms need fast GST bills, size-wise stock and loyal customers, without learning accounting.',f:['Billing counter with photos, sizes and SKU search','GST invoices with HSN, print and WhatsApp','Dashboard with sales chart and best sellers','Stock by size with low-stock alerts','Customers with loyalty points','Reports with GST summary']},
 {k:'mkt',t:'Salon Instagram launch kit',s:'Brand look, post templates and a month of content',type:'Salon',time:'1 week, then monthly',tech:'Canva, Meta Business Suite',d:'A new salon needs to look established online and bring in first-time visitors nearby.',f:['Brand colours and post templates','12 posts and reels planned for the month','Google Business Profile setup','First-visit offer campaign']},
 {k:'mkt',t:'Clinic local search campaign',s:'Google listing, landing page and nearby ads',type:'Healthcare',time:'3 months',tech:'Google Ads, Google Business Profile',d:'Patients nearby search on Google first. The clinic needs to show up there and make booking easy.',f:['Optimised Google Maps listing','Landing page for appointments','Search ads limited to nearby areas','Monthly report of calls and bookings']}
];
let pf='all';
const chipRow=(el,cur,fn)=>{el.innerHTML=[['all','All'],...CATS].map(([k,t])=>`<button type="button" class="chip" data-k="${k}" aria-pressed="${k===cur}">${t}</button>`).join('');el.onclick=e=>{const b=e.target.closest('.chip');if(b)fn(b.dataset.k)}};
const drawProj=()=>{chipRow($('#projf'),pf,k=>{pf=k;drawProj()});$('#projs').innerHTML=PROJ.map((p,i)=>[p,i]).filter(([p])=>pf==='all'||p.k===pf).map(([p,i])=>`<article class="card${p.live?' live':''}" data-proj="${i}" tabindex="0"><div class="ctop"><span class="tag">${catName(p.k)} · ${p.live?'Live demo':'Demo'}</span><span class="circ"><span>↗</span></span></div><h3>${esc(p.t)}</h3><p>${esc(p.s)}</p><ul class="pt">${p.f.slice(0,3).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${p.live?`<div class="cacts"><a class="btn cream" href="${p.live}">Open live demo</a><span class="mute" style="font-size:14px">or tap the card for details</span></div>`:''}</article>`).join('')};
$('#mqt').innerHTML=[...PROJ,...PROJ].map(p=>`<span>${esc(p.t)}</span><span class="sep" aria-hidden="true">/</span>`).join('');
drawProj();

const PACKS=[
 {t:'Starter website',k:'web',d:'A polished online presence that brings in calls and enquiries.',f:['3 to 5 pages, mobile friendly','WhatsApp button and contact form','Google Maps and basic SEO','Ready in 1 to 2 weeks'],w:'Shops, clinics, consultants'},
 {t:'Shop combo',k:'web',hot:true,d:'Website, Google listing and billing software, set up together.',f:['Starter website','Google Business Profile setup','GST billing software','Hosting, backups and support'],w:'Local shops and restaurants'},
 {t:'Billing + inventory',k:'bill',d:'Software shaped around how your counter and stock really work.',f:['GST invoices and reports','Stock, purchases and suppliers','Customer dues and reminders','Staff logins'],w:'Retail, wholesale, pharmacy'},
 {t:'Social media',k:'mkt',d:'A steady, professional presence that keeps customers coming back.',f:['12 posts and reels a month','Captions and page handling','Monthly performance report','Ads on request'],w:'Any business that sells locally'}
];
$('#packs').innerHTML=PACKS.map((p,i)=>`<button type="button" class="pack${p.hot?' hot':''}" data-pack="${i}"><h3>${p.t}</h3><p>${p.d}</p><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul></button>`).join('');

const FAQ=[
 ['Can you take care of a website someone else built?','Yes. With a website care plan we take over hosting, backups, security updates and small changes, after a free check of the current site.'],
 ['Do you make mobile apps?','Yes: Android apps published on Google Play, and installable web apps that also work on iPhone. Most small businesses start with a web app because it costs less and needs no app store.'],
 ['How long does a project take?','A starter website takes 1 to 2 weeks. Online stores and billing software take 3 to 8 weeks depending on features. You get the exact timeline in your quote.'],
 ['Will I own my website and data?','Yes. The domain, hosting account, code and your business data are in your name. You are never locked in.'],
 ['What do I need to provide?','Your logo if you have one, photos of your products or shop, and a short description of your business. We help with everything else, including writing.'],
 ['How does payment work?','An advance to start and the rest before handover. Larger software projects are split into milestones. UPI and bank transfer are accepted.'],
 ['What happens after launch?','You can choose a monthly plan for hosting, backups, updates and small changes, with support on WhatsApp.']
];
$('#faqs').innerHTML=FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');

const ids=['nm','biz','ph','bud','msg','n1','n2','n3','n4','n5','n6','n7','n8','n9','n10'];
const KEY='studio-enquiry-draft';
const save=()=>{if(!window.waConsent||window.waConsent()!=='all')return;try{localStorage.setItem(KEY,JSON.stringify(Object.fromEntries(ids.map(i=>{const el=$('#'+i);return[i,el.type==='checkbox'?el.checked:el.value]}))))}catch(e){}};

const dlg=$('#dlg');
const list=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const open=(html,k,msg)=>{
 $('#dlgb').innerHTML=`<button type="button" class="x" id="cls" aria-label="Close">✕</button>${html}<div class="acts" style="margin-top:28px"><button type="button" class="btn cream" id="want">Let's talk</button><button type="button" class="btn plain" id="cls2">Close</button></div>`;
 if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
 $('#cls').onclick=$('#cls2').onclick=()=>dlg.close();
 $('#want').onclick=()=>{dlg.close();const m=$('#msg');if(!m.value)m.value=msg;const box=document.querySelector(`#enq input[value="${pick(k)}"]`);if(box)box.checked=true;save();$('#contact').scrollIntoView();setTimeout(()=>$('#nm').focus({preventScroll:true}),450)};
};
const openSvc=k=>{const s=SVC[k];open(`<span class="tag">Service</span><h2>${s.h}</h2><p class="mute">${s.l}</p><h3>What's included</h3>${list(s.i)}`,k,'I am interested in '+s.t.toLowerCase()+'.')};
const openProj=i=>{const p=PROJ[i];open(`<span class="tag">${catName(p.k)} · ${p.live?'Live demo':'Demo project'}</span><h2>${esc(p.t)}</h2><p class="mute">${esc(p.s)}.</p>${p.live?`<p style="margin:18px 0 0"><a class="btn cream" href="${p.live}">Open live demo</a></p>`:''}<div class="meta"><div><b>Made for</b>${esc(p.type)}</div><div><b>Timeline</b>${esc(p.time)}</div><div><b>Built with</b>${esc(p.tech)}</div></div><h3>The problem</h3><p>${esc(p.d)}</p><h3>What it includes</h3>${list(p.f)}`,p.k,'I would like something like the '+p.t+'.')};
const openPack=i=>{const p=PACKS[i];open(`<span class="tag">Package</span><h2>${p.t}</h2><p class="mute">${p.d}</p><div class="meta"><div><b>Ideal for</b>${p.w}</div><div><b>Pricing</b>Fixed quote after a free call</div></div><h3>What you get</h3>${list(p.f)}`,p.k,'I am interested in the '+p.t+' package.')};
const nav=$('#nav'),burger=$('#burger');
const closeMenu=()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.textContent='☰'};
burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'✕':'☰'};
document.addEventListener('click',e=>{
 if(e.target.closest('.menu a'))closeMenu();
 if(e.target.closest('a[href]:not([href^="#"])'))return;
 const c=e.target.closest('[data-svc],[data-proj],[data-pack]');if(!c)return;
 if(c.dataset.svc)openSvc(c.dataset.svc);else if(c.dataset.proj)openProj(+c.dataset.proj);else openPack(+c.dataset.pack);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('article[data-proj]')){e.preventDefault();openProj(+e.target.dataset.proj)}});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');ids.forEach(i=>{if(i in d){const el=$('#'+i);if(el.type==='checkbox')el.checked=!!d[i];else if(el.tagName!=='SELECT'||[...el.options].some(o=>o.text===d[i]))el.value=d[i]}})}catch(e){}
$('#enq').addEventListener('input',save);
const loadT=performance.now();
const okContact=s=>/^[^@\s<>]{1,64}@[^@\s<>]{1,190}\.[A-Za-z]{2,24}$/.test(s)||/^\+?[0-9][0-9 \-]{8,16}$/.test(s);
$('#enq').addEventListener('submit',async e=>{e.preventDefault();
 const v=i=>$('#'+i).value.trim();const needs=['n1','n2','n3','n4','n5','n6','n7','n8','n9','n10'].filter(i=>$('#'+i).checked).map(i=>$('#'+i).value);
 const err=$('#err'),okm=$('#okm'),btn=$('#sendb');okm.hidden=true;
 const fail=m=>{err.textContent=m;err.hidden=false};
 if(v('nm').length<2){$('#nm').focus();return fail('Please add your name.')}
 if(!okContact(v('ph'))){$('#ph').focus();return fail('Please add a valid phone number or email so we can reply.')}
 err.hidden=true;
 const txt=`Hello,\n\nMy name is ${v('nm')}${v('biz')?' from '+v('biz'):''}.\nI'm interested in: ${needs.length?needs.join(', '):'not sure yet, happy to discuss'}.\nProject size: ${v('bud')}.\n\n${v('msg')||'I would like to talk about a project.'}\n\nYou can reach me at ${v('ph')}.`;
 const showWhatsApp=lead=>{$('#sum').textContent=txt;$('#out').classList.add('on');$('#wsend').href='https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(txt);$('#cpn').textContent=lead};
 const waUrl='https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(txt);
 const waWin=window.open(waUrl,'_blank','noopener');
 window.waTrack&&waTrack('generate_lead',{method:'enquiry_form',project_size:v('bud'),services:needs.join(', ')});
 btn.disabled=true;btn.textContent='Sending…';
 try{
  /* bots fill the hidden field or submit instantly: skip saving for them */
  if(v('website_url')||performance.now()-loadT<2500)throw new Error('skip');
  /* save a copy by email (FormSubmit), so no enquiry is lost if WhatsApp is not sent */
  const r=await fetch('https://formsubmit.co/ajax/'+CONTACT.email,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({_subject:'New website enquiry: '+v('nm'),_template:'table',_captcha:'false',Name:v('nm'),Business:v('biz')||'-',Contact:v('ph'),'Project size':v('bud'),Interested_in:needs.join(', ')||'Not sure yet',Message:v('msg')||'-',Consent:$('#consent').checked?'Yes':'No',Page:location.href})});
  const d=await r.json().catch(()=>({}));
  if(r.ok&&String(d.success)==='true'){okm.textContent=`Thank you, ${v('nm').split(' ')[0]}. Your enquiry is saved${d.ref?' (reference #'+d.ref+')':''}. WhatsApp has opened with your message: just tap send. We reply within one working day.`;okm.hidden=false;
   try{localStorage.removeItem(KEY)}catch(x){}showWhatsApp('If WhatsApp did not open, tap the button below to send your message.');$('#enq').reset()}
  else if(r.status===422||r.status===429){fail(d.error||'Please check the form and try again.')}
  else throw new Error('offline');
 }catch(x){okm.textContent=`Thank you, ${v('nm').split(' ')[0]}. WhatsApp has opened with your message: just tap send to reach us. We reply within one working day.`;okm.hidden=false;showWhatsApp('If WhatsApp did not open, tap the button below, or email '+CONTACT.email+'.')}
 finally{btn.disabled=false;btn.textContent='Send on WhatsApp'}
});
$('#cp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#sum').textContent);$('#cpn').textContent='Copied. Paste it into WhatsApp or an email.'}catch(e){$('#cpn').textContent='Copy was blocked here. Select the text above and copy it.'}});

/* floating whatsapp */
$('#wafloat').href='https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent('Hi, I would like to know more about your services.');

/* industries */
const IND=[
 ['Restaurants and cafes','web','More bookings and fewer phone calls.',['Website with a digital menu','QR codes for every table','Table booking on WhatsApp','Instagram food posts and reels']],
 ['Retail shops','bill','Faster billing and no guesswork on stock.',['GST billing software','Stock and low-stock alerts','Google Maps listing','WhatsApp offers to regular customers']],
 ['Clinics and doctors','web','Patients nearby find you and book easily.',['Clinic website with timings','Appointment booking','Google listing and reviews','Patient reminder messages']],
 ['Salons and spas','mkt','A beautiful brand that fills your calendar.',['Instagram management','Online booking','Brand kit and post templates','First-visit offer campaigns']],
 ['Gyms and fitness','bill','Never miss a membership renewal again.',['Membership and fee manager','Fee reminders on WhatsApp','Website with plans and trainers','Transformation posts']],
 ['Coaching and tuition','web','More admissions every season.',['Website with courses and results','Admission enquiry form','Fee tracking','Ads during admission season']],
 ['Wholesalers and distributors','bill','Know who owes what, every single day.',['Billing with credit and dues','Party-wise ledger','Payment reminders','Owner dashboard']],
 ['Real estate agents and builders','web','More site visits from serious buyers.',['Property website with search and filters','Project pages with floor plans and RERA details','Site-visit booking and EMI calculator','Lead ads for new launches']],
 ['Architects and interior designers','web','A portfolio that wins the right clients.',['Portfolio website with project stories','Before and after or sketch-to-built sliders','Fee estimator and consultation booking','Instagram content from your projects']],
 ['Startups and companies','web','A professional presence and custom tools.',['Company website','Custom dashboards and web apps','SEO and ad campaigns','Ongoing support']]
];
$('#inds').innerHTML=IND.map(([t,k,d],i)=>`<button type="button" class="ind" data-ind="${i}"><h3>${t}</h3><p>${d}</p><span class="go">See what we build ↗</span></button>`).join('');
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-ind]');
 if(b){const [t,k,d,f]=IND[+b.dataset.ind];open(`<span class="tag">Industry</span><h2>${t}</h2><p class="mute">${d}</p><h3>What we usually build</h3>${list(f)}`,k,'I run a business in '+t.toLowerCase()+' and would like to talk about what you can build for me.');return}
 const fr=e.target.closest('[data-free]');
 if(fr){const m=$('#msg');m.value=fr.dataset.free;save();$('#contact').scrollIntoView();setTimeout(()=>$('#nm').focus({preventScroll:true}),450)}
});



}
