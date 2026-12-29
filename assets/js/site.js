{
const CONTACT={whatsapp:'918127680316',email:'webarchitects30@gmail.com'};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* ---------- enquiry form: draft, prefill, send ---------- */
const KEY='studio-enquiry-draft';
const fields=$$('#enq input[id]:not(#website_url,#consent),#enq select,#enq textarea');
const needBoxes=$$('#enq .ck input');
const save=()=>{if(!window.waConsent||window.waConsent()!=='all')return;try{localStorage.setItem(KEY,JSON.stringify(Object.fromEntries(fields.map(el=>[el.id,el.type==='checkbox'?el.checked:el.value]))))}catch(e){}};
try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');fields.forEach(el=>{if(!(el.id in d))return;if(el.type==='checkbox')el.checked=!!d[el.id];else if(el.tagName!=='SELECT'||[...el.options].some(o=>o.text===d[el.id]))el.value=d[el.id]})}catch(e){}
$('#enq').addEventListener('input',save);

/* buttons with data-ask fill in the form and take the visitor to it */
let filled='';
const ask=(msg,needs)=>{
 const m=$('#msg');
 if(!m.value.trim()||m.value===filled){m.value=msg;filled=msg}else if(!m.value.includes(msg))m.value+='\n\n'+msg;
 needs.forEach(n=>{const b=needBoxes.find(x=>x.value===n);if(b)b.checked=true});
 save();$('#contact').scrollIntoView();setTimeout(()=>$('#nm').focus({preventScroll:true}),500);
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ask]');if(b)ask(b.dataset.ask,(b.dataset.need||'').split('|').filter(Boolean))});

const loadT=performance.now();
const okContact=s=>/^[^@\s<>]{1,64}@[^@\s<>]{1,190}\.[A-Za-z]{2,24}$/.test(s)||/^\+?[0-9][0-9 \-]{8,16}$/.test(s);
$('#enq').addEventListener('submit',async e=>{e.preventDefault();
 const v=i=>$('#'+i).value.trim(),needs=needBoxes.filter(b=>b.checked).map(b=>b.value);
 const err=$('#err'),okm=$('#okm'),btn=$('#sendb');okm.hidden=true;
 const fail=m=>{err.textContent=m;err.hidden=false};
 if(v('nm').length<2){$('#nm').focus();return fail('Please add your name.')}
 if(!okContact(v('ph'))){$('#ph').focus();return fail('Please add a valid phone number or email so we can reply.')}
 err.hidden=true;
 const first=v('nm').split(' ')[0];
 const txt=`Hello,\n\nMy name is ${v('nm')}${v('biz')?' from '+v('biz'):''}.\nI'm interested in: ${needs.length?needs.join(', '):'not sure yet, happy to discuss'}.\nProject size: ${v('bud')}.\n\n${v('msg')||'I would like to talk about a project.'}\n\nYou can reach me at ${v('ph')}.`;
 const waUrl='https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(txt);
 const showWhatsApp=lead=>{$('#sum').textContent=txt;$('#out').classList.add('on');$('#wsend').href=waUrl;$('#msend').href='mailto:'+CONTACT.email+'?subject='+encodeURIComponent('Website enquiry from '+v('nm'))+'&body='+encodeURIComponent(txt);$('#cpn').textContent=lead};
 window.open(waUrl,'_blank','noopener');
 window.waTrack&&waTrack('generate_lead',{method:'enquiry_form',project_size:v('bud'),services:needs.join(', ')});
 btn.disabled=true;btn.textContent='Sending…';
 try{
  /* bots fill the hidden field or submit instantly: skip saving for them */
  if(v('website_url')||performance.now()-loadT<2500)throw new Error('skip');
  /* save a copy by email (FormSubmit), so no enquiry is lost if WhatsApp is not sent */
  const r=await fetch('https://formsubmit.co/ajax/'+CONTACT.email,{method:'POST',signal:AbortSignal.timeout?AbortSignal.timeout(8000):undefined,headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({_subject:'New website enquiry: '+v('nm'),_template:'table',_captcha:'false',Name:v('nm'),Business:v('biz')||'-',Contact:v('ph'),'Project size':v('bud'),Interested_in:needs.join(', ')||'Not sure yet',Message:v('msg')||'-',Consent:$('#consent').checked?'Yes':'No',Page:location.href})});
  const d=await r.json().catch(()=>({}));
  if(r.ok&&String(d.success)==='true'){
   okm.textContent=`Thank you, ${first}. Your enquiry is saved${d.ref?' (reference #'+d.ref+')':''}. WhatsApp has opened with your message: just tap send. We reply within one working day.`;okm.hidden=false;
   try{localStorage.removeItem(KEY)}catch(x){}
   showWhatsApp('If WhatsApp did not open, tap the button above to send your message.');$('#enq').reset();
  }else if(r.status===422||r.status===429)fail(d.error||'Please check the form and try again.');
  else throw new Error('offline');
 }catch(x){okm.textContent=`Thank you, ${first}. WhatsApp has opened with your message: just tap send to reach us. We reply within one working day.`;okm.hidden=false;showWhatsApp('If WhatsApp did not open, use one of the buttons above to send your message.')}
 finally{btn.disabled=false;btn.textContent='Send on WhatsApp'}
});
$('#cp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#sum').textContent);$('#cpn').textContent='Copied. Paste it into WhatsApp or an email.'}catch(e){$('#cpn').textContent='Copy was blocked here. Select the text above and copy it.'}});

/* ---------- work filter ---------- */
$('#projf').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;
 $$('#projf .chip').forEach(c=>c.setAttribute('aria-pressed',c===b));
 $$('.work').forEach(w=>w.hidden=b.dataset.k!=='all'&&w.dataset.k!==b.dataset.k);
 $('.works').classList.toggle('few',b.dataset.k!=='all')});

/* ---------- ad budget calculator ---------- */
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const calc=()=>{
 const [bud,cpl,rate,sale]=['cbud','ccpl','crate','csale'].map(i=>+$('#'+i).value);
 $('#obud').textContent=inr(bud);$('#ocpl').textContent=inr(cpl);$('#orate').textContent=rate+' in 100';$('#osale').textContent=inr(sale);
 const leads=Math.floor(bud/cpl),cust=Math.floor(leads*rate/100);
 $('#rcust').textContent=cust.toLocaleString('en-IN');$('#rlead').textContent=leads.toLocaleString('en-IN');$('#rsale').textContent=inr(cust*sale);
};
$('.calc').addEventListener('input',calc);calc();

/* ---------- growth planner ---------- */
const IND={
 'Restaurant or cafe':['Instagram and Google ads to people within a few kilometres, built around your best dishes.','A website with your menu, table booking and direct ordering.','A WhatsApp assistant that answers timings, menu and booking questions.','Offers to past guests who opted in, and a steady flow of Google reviews.'],
 'Retail shop or showroom':['Google Maps visibility, plus Instagram ads for new stock and festival offers.','An online catalogue or store, linked to GST billing and stock.','Automatic replies for price, size and availability questions.','WhatsApp updates to regular customers and loyalty points at the counter.'],
 'Clinic or hospital':['Google Search ads for the treatments you offer, limited to nearby areas.','A clinic website with doctors, timings and appointment booking.','An assistant for timings, fees and booking. Medical questions always go to your staff.','Appointment reminders and follow-up visit messages.'],
 'Salon or spa':['Instagram reels and ads with a clear first-visit offer.','A service menu with prices and online booking.','WhatsApp replies that share slots and confirm appointments.','Rebooking reminders and offers for regular clients.'],
 'Gym or fitness studio':['Local Instagram and Google ads for a free trial session.','A website with plans, trainers and a trial booking form.','Instant replies to fee and timing questions, day or night.','Renewal reminders and a membership manager, so no fee is missed.'],
 'School or coaching centre':['Search and Instagram ads timed to your admission season.','A website with courses, results and an admission enquiry form.','An assistant that answers course and fee questions and collects student details.','A lead tracker for counsellors, with fee and attendance records.'],
 'Wholesale or distribution':['Google Search ads aimed at buyers and dealers in your area.','A product catalogue with a bulk enquiry form.','Automatic replies with catalogues and order status.','Party-wise ledger, dues reminders and an owner dashboard.'],
 'Real estate':['Lead ads for each project, by locality and budget.','A property website with search, floor plans and site-visit booking.','An assistant that asks budget, area and timing before your team calls.','A lead tracker with follow-up reminders until the site visit.'],
 'Hotel or homestay':['Google and Instagram ads that send guests to your own website.','A direct booking website with rooms, live prices and offers.','Replies on availability, check-in and directions at any hour.','Return-guest offers, so fewer bookings pay a travel site commission.'],
 'Company or startup':['Google Search and Meta campaigns tested in small steps before you scale.','A company website, or a first version of your product.','AI tools for enquiries, documents and routine internal work.','One dashboard for leads, sales and campaign results.']
};
const STEP=['Bring people in','Turn visits into enquiries','Reply faster with AI','Keep them coming back'];
const NEED=[['Ads and marketing'],['Website'],['AI and automation'],['WhatsApp automation']];
const GOAL={leads:[0,1,2,3],convert:[1,2,0,3],time:[2,3,1,0],repeat:[3,2,1,0]};
const WHY={leads:'You need more people to know you first',convert:'Fix this before paying for more visitors',time:'Give your team hours back first',repeat:'Your past customers are the easiest sale'};
$('#pind').innerHTML=Object.keys(IND).map(k=>`<option>${k}</option>`).join('');
const plan=()=>{
 const k=$('#pind').value,g=$('input[name=goal]:checked'),order=GOAL[g.value];
 $('#planout').innerHTML='<ol>'+order.map((s,i)=>`<li><div>${i?'':'<span class="first">Start here</span>'}<b>${STEP[s]}</b></div><p>${IND[k][s]}${i?'':` <span class="mute">${WHY[g.value]}.</span>`}</p></li>`).join('')+'</ol>';
 const b=$('#planask');b.dataset.ask=`My business: ${k}. My main goal: ${g.dataset.t}. I would like to talk through the growth plan.`;
 b.dataset.need=NEED[order[0]].concat('Business consulting').join('|');
};
$('#planner').addEventListener('input',plan);plan();
}
