{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const U=(id,w)=>`../assets/img/demos/${id}-${(w||500)>420?'l':'s'}.webp`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)};
const loadImgs=r=>r.querySelectorAll('img[data-u]').forEach(i=>{i.src=U(i.dataset.u,i.dataset.w);i.loading='lazy';i.removeAttribute('data-u')});
const ld=k=>{try{return JSON.parse(localStorage.getItem('sj-'+k))}catch(e){return null}},sv=(k,v)=>{try{localStorage.setItem('sj-'+k,JSON.stringify(v))}catch(e){}};
const D=[['cardiology','Cardiology','❤️','Heart attack care, angiography, angioplasty and cardiac rehab.',['24x7 cath lab','2D echo and TMT','Angioplasty and pacemakers','Cardiac ICU']],
 ['orthopaedics','Orthopaedics','🦴','Joint replacement, fractures, sports injuries and spine care.',['Knee and hip replacement','Arthroscopy','Fracture clinic','Physiotherapy']],
 ['gynaecology','Obstetrics and Gynaecology','🤰','Pregnancy care, normal and C-section delivery, and women\'s health.',['Labour suites','High-risk pregnancy','Laparoscopic surgery','Fertility counselling']],
 ['paediatrics','Paediatrics','🧸','Newborn and child care, vaccination and NICU.',['Level III NICU','Vaccination clinic','Child development','Paediatric emergency']],
 ['neurology','Neurology','🧠','Stroke care, epilepsy, headache and nerve disorders.',['Stroke unit','EEG and NCV','Epilepsy clinic','Neuro rehab']],
 ['general-medicine','General Medicine','🩺','Fever, diabetes, BP, infections and long-term care.',['Diabetes clinic','Hypertension care','Infectious diseases','Health checkups']],
 ['ent','ENT','👂','Ear, nose and throat care including sinus and hearing.',['Endoscopic sinus surgery','Audiometry','Tonsil and adenoid surgery','Vertigo clinic']],
 ['dermatology','Dermatology','✨','Skin, hair and nail care, allergies and cosmetic treatments.',['Acne and pigmentation','Hair fall clinic','Allergy testing','Laser treatments']]];
const DOC=[[1,'Dr. Arvind Mehta','cardiology','MBBS, MD, DM (Cardiology)',18,['Hindi','English','Gujarati'],'Mon to Sat',900,'1612349317150-e413f6a5b16d'],
 [2,'Dr. Kavita Sharma','gynaecology','MBBS, MS (Obs and Gynae)',15,['Hindi','English','Punjabi'],'Mon, Wed, Fri',800,'1659353888906-adb3e0041693'],
 [3,'Dr. Rajesh Iyer','orthopaedics','MBBS, MS (Ortho), Fellowship in Joint Replacement',20,['English','Tamil','Hindi'],'Tue to Sat',1000,'1637059824899-a441006a6875'],
 [4,'Dr. Sneha Kulkarni','paediatrics','MBBS, MD (Paediatrics)',11,['Marathi','Hindi','English'],'Mon to Sat',700,'1758691462651-611d730c5272'],
 [5,'Dr. Imran Qureshi','neurology','MBBS, MD, DM (Neurology)',14,['Hindi','English','Urdu'],'Mon, Thu, Sat',1000,'1712215544003-af10130f8eb3'],
 [6,'Dr. Anil Verma','general-medicine','MBBS, MD (Medicine)',22,['Hindi','English'],'Daily',600,'1758691463582-11aea602cd4a'],
 [7,'Dr. Sourav Banerjee','ent','MBBS, MS (ENT)',12,['Bengali','Hindi','English'],'Tue, Thu, Sat',700,'1622253692010-333f2da6031d'],
 [8,'Dr. Meera Nair','dermatology','MBBS, MD (Dermatology)',9,['Malayalam','English','Hindi'],'Mon to Fri',800,'1758691461990-03b49d969495']];
const dById=Object.fromEntries(D.map(d=>[d[0],d])),docById=Object.fromEntries(DOC.map(d=>[d[0],d]));
const depCard=d=>`<a class="dep tilt" href="#dept-${d[0]}"><i aria-hidden="true">${d[2]}</i><h3>${d[1]}</h3><p>${d[3]}</p></a>`;
const ini=n=>n.replace(/^Dr\.\s*/,'').split(/\s+/).map(w=>w[0]).slice(0,2).join('');const av=(d,c)=>`<span class="av ${c||''}" aria-hidden="true">${ini(d[1])}</span>`;
const docCard=d=>`<article class="doc tilt"><a class="pic" href="#doctor-${d[0]}" aria-label="${esc(d[1])}">${av(d)}</a><div class="txt"><h3><a href="#doctor-${d[0]}" style="text-decoration:none">${esc(d[1])}</a></h3><small>${dById[d[2]][1]} · ${d[4]} yrs</small><span class="avail">● OPD ${d[6]}</span><div class="row"><a class="btn sm" href="#doctor-${d[0]}">Profile</a><a class="btn solid sm" href="#book" data-bookdoc="${d[0]}">Book</a></div></div></article>`;
const fill=(sel,html)=>{const el=$(sel);el.innerHTML=html;loadImgs(el)};
fill('#hdeps',D.slice(0,8).map(depCard).join(''));fill('#deps',D.map(depCard).join(''));fill('#hdocs',DOC.slice(0,4).map(docCard).join(''));
/* doctors filter */
let dsel='';
$('#dchips').innerHTML=`<button class="chip" type="button" data-dc="" aria-pressed="true">All</button>`+D.map(d=>`<button class="chip" type="button" data-dc="${d[0]}" aria-pressed="false">${d[1]}</button>`).join('');
const drawDocs=()=>{const q=$('#dq').value.trim().toLowerCase(),lg=$('#dlang').value;$$('#dchips .chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.dc===dsel));
 const l=DOC.filter(d=>(!dsel||d[2]===dsel)&&(!lg||d[5].includes(lg))&&(!q||(d[1]+' '+dById[d[2]][1]).toLowerCase().includes(q)));
 fill('#docs',l.length?l.map(docCard).join(''):'<p class="empty">No doctor matches. Try another speciality or language.</p>')};
$('#dchips').onclick=e=>{const c=e.target.closest('[data-dc]');if(c){dsel=c.dataset.dc;drawDocs()}};$('#dq').oninput=drawDocs;$('#dlang').onchange=drawDocs;
const backBtn='<button class="back" type="button" data-back>← Back</button>';
const drawDept=id=>{const d=dById[id];if(!d){location.hash='#departments';return}document.title=d[1]+' · Sanjeevani Hospital';
 fill('#deptw',`${backBtn}<div class="crumb"><a href="#home">Home</a> / <a href="#departments">Departments</a> / ${d[1]}</div><div class="split" style="align-items:start"><div><span style="font-size:44px">${d[2]}</span><h1 style="font-size:clamp(34px,4.4vw,56px);margin-top:8px">${d[1]}</h1><p class="mute" style="font-size:18px;margin-top:12px">${d[3]}</p><h3 style="margin:18px 0 8px">Services</h3><ul class="mute">${d[4].map(s=>`<li>${s}</li>`).join('')}</ul><a class="btn solid" href="#book" data-bookdept="${d[0]}">Book in ${d[1]}</a></div><img alt="${d[1]} care" data-u="${['1551601651-2a8555f1a136','1758691461990-03b49d969495','1791092893254-09427ef98d62','1576091160550-2173dba999ef'][D.indexOf(d)%4]}" data-w="900" style="border-radius:24px;aspect-ratio:4/3;object-fit:cover"></div><h2 style="margin:40px 0 20px">Doctors in ${d[1]}</h2><div class="docs">${DOC.filter(x=>x[2]===id).map(docCard).join('')||'<p class="empty">Visiting consultants on request.</p>'}</div>`)};
const drawDoc=id=>{const d=docById[id];if(!d){location.hash='#doctors';return}document.title=d[1]+' · Sanjeevani Hospital';
 fill('#docw',`${backBtn}<div class="crumb"><a href="#home">Home</a> / <a href="#doctors">Doctors</a> / ${esc(d[1])}</div><div class="prof">${av(d,'big')}<div><span class="pill">${dById[d[2]][1]}</span><h1 style="font-size:clamp(34px,4.4vw,54px)">${esc(d[1])}</h1><p class="mute" style="margin-top:8px">${d[3]}</p><div class="facts"><div><b>${d[4]} years</b><span>Experience</span></div><div><b>${inr(d[7])}</b><span>Consultation fee</span></div><div><b>${d[6]}</b><span>OPD days</span></div></div><p><b>Languages:</b> ${d[5].join(', ')}</p><p><b>OPD timings:</b> 10:00 to 14:00 and 17:00 to 19:00, Room ${100+d[0]*3}</p><p class="mute">${esc(d[1])} has treated thousands of patients and believes in explaining every option clearly, in the patient's own language.</p><div class="acts"><a class="btn solid" href="#book" data-bookdoc="${d[0]}">Book appointment</a><a class="btn" href="https://wa.me/918127680316?text=${encodeURIComponent('Appointment with '+d[1])}" target="_blank" rel="noopener">WhatsApp</a></div></div></div>`)};
/* booking wizard */
let B={step:1,dept:'',doc:0,day:'',slot:'',name:'',phone:'',age:'',gender:'Female'};
const days=()=>{const a=[];for(let i=0;i<10;i++){const d=new Date();d.setDate(d.getDate()+i);a.push(d)}return a};
const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const drawBook=()=>{const w=$('#bookw');const st=`<div class="stepper">${[1,2,3,4].map(i=>`<span class="${B.step>=i?'on':''}"></span>`).join('')}</div>`;
 if(B.step===1){w.innerHTML=st+`<h3 style="margin-bottom:12px">1. Choose a department</h3><div class="opts">${D.map(d=>`<button type="button" class="opt" data-bd="${d[0]}" aria-pressed="${B.dept===d[0]}"><span style="font-size:24px">${d[2]}</span><span>${d[1]}</span></button>`).join('')}</div><button class="btn solid" type="button" id="n1" ${B.dept?'':'disabled'}>Next</button>`}
 if(B.step===2){const ds=DOC.filter(d=>d[2]===B.dept);w.innerHTML=st+`<button class="back" type="button" data-bs="1">← Change department</button><h3 style="margin-bottom:12px">2. Choose a doctor</h3><div class="opts">${ds.map(d=>`<button type="button" class="opt" data-bdoc="${d[0]}" aria-pressed="${B.doc===d[0]}">${av(d,'sm')}<span>${esc(d[1])}<small>${inr(d[7])} · ${d[6]}</small></span></button>`).join('')||'<p class="empty">No doctor listed. Call reception.</p>'}</div><button class="btn solid" type="button" id="n2" ${B.doc?'':'disabled'}>Next</button>`}
 if(B.step===3){const seed=B.doc*7;w.innerHTML=st+`<button class="back" type="button" data-bs="2">← Change doctor</button><h3 style="margin-bottom:12px">3. Pick a date and time</h3><div class="days">${days().map((d,i)=>{const k=iso(d),off=d.getDay()===0;return `<button type="button" class="day" data-day="${k}" aria-pressed="${B.day===k}" ${off?'disabled':''}><small>${d.toLocaleDateString('en-IN',{weekday:'short'})}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-IN',{month:'short'})}</small></button>`}).join('')}</div>${B.day?`<div class="slots">${['10:00','10:20','10:40','11:00','11:20','11:40','12:00','12:20','17:00','17:20','17:40','18:00','18:20','18:40'].map((t,i)=>{const full=(seed+i*5+B.day.length*3+(+B.day.slice(-2)))%4===0;return `<button type="button" class="slot" data-slot="${t}" ${full?'disabled':''} aria-pressed="${B.slot===t}">${t}</button>`}).join('')}</div>`:'<p class="mute">Choose a date to see free slots. Sundays are closed for OPD.</p>'}<button class="btn solid" type="button" id="n3" ${B.slot?'':'disabled'}>Next</button>`}
 if(B.step===4){const d=docById[B.doc];w.innerHTML=st+`<button class="back" type="button" data-bs="3">← Change time</button><div class="split" style="align-items:start"><form id="bf" novalidate><h3 style="margin-bottom:12px">4. Patient details</h3><div class="f"><label class="l" for="bn">Patient name</label><input id="bn" value="${esc(B.name)}"></div><div class="two"><div class="f"><label class="l" for="bp">Mobile</label><input id="bp" type="tel" inputmode="numeric" maxlength="10" value="${esc(B.phone)}"></div><div class="f"><label class="l" for="ba">Age</label><input id="ba" type="number" min="0" max="120" value="${esc(B.age)}"></div></div><div class="f"><label class="l" for="bg">Gender</label><select id="bg"><option>Female</option><option>Male</option><option>Other</option></select></div><p class="err" id="berr" hidden></p><button class="btn solid" type="submit">Confirm appointment</button></form>
 <div class="box" style="background:var(--soft);box-shadow:none"><h3>Summary</h3><div class="sumrow"><span>Doctor</span><span>${esc(d[1])}</span></div><div class="sumrow"><span>Department</span><span>${dById[B.dept][1]}</span></div><div class="sumrow"><span>Date</span><span>${new Date(B.day+'T00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'long'})}</span></div><div class="sumrow"><span>Time</span><span>${B.slot}</span></div><div class="sumrow"><span>Fee (pay at hospital)</span><span>${inr(d[7])}</span></div></div></div>`;
  $('#bg').value=B.gender;
  $('#bf').onsubmit=e=>{e.preventDefault();B.name=$('#bn').value.trim();B.phone=$('#bp').value.trim();B.age=$('#ba').value;B.gender=$('#bg').value;
   if(!B.name||!/^\d{10}$/.test(B.phone)||!B.age){$('#berr').textContent='Please enter the patient name, a 10-digit mobile number and age.';$('#berr').hidden=false;return}
   const tok='A-'+String(10+(B.doc*13+B.slot.length*7+(+B.slot.slice(-2)))%80).padStart(2,'0');
   const ap={tok,doc:d[1],dept:dById[B.dept][1],day:B.day,slot:B.slot,fee:d[7],name:B.name};const all=ld('appts')||[];all.unshift(ap);sv('appts',all);sv('user',B.phone);
   w.innerHTML=`<div class="ticket"><span class="pill">Appointment confirmed</span><div class="tok">${tok}</div><p class="mute">Your token number</p><div class="sumrow"><span>Patient</span><span>${esc(B.name)}</span></div><div class="sumrow"><span>Doctor</span><span>${esc(d[1])}</span></div><div class="sumrow"><span>When</span><span>${new Date(B.day+'T00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}, ${B.slot}</span></div><div class="sumrow"><span>Where</span><span>OPD Room ${100+d[0]*3}, 1st floor</span></div><p class="mute" style="margin-top:14px;font-size:14px">Please arrive 15 minutes early with any old reports. This is a demo, so no real appointment or SMS was made.</p><div class="acts" style="justify-content:center"><a class="btn solid" href="#portal">View in patient portal</a><button class="btn" type="button" id="again">Book another</button></div></div>`;
   $('#again').onclick=()=>{B={step:1,dept:'',doc:0,day:'',slot:'',name:'',phone:'',age:'',gender:'Female'};drawBook()}}}
};
$('#bookw').addEventListener('click',e=>{const t=e.target;
 const bd=t.closest('[data-bd]');if(bd){B.dept=bd.dataset.bd;B.doc=0;drawBook();return}
 const bdoc=t.closest('[data-bdoc]');if(bdoc){B.doc=+bdoc.dataset.bdoc;B.day='';B.slot='';drawBook();return}
 const dy=t.closest('[data-day]');if(dy&&!dy.disabled){B.day=dy.dataset.day;B.slot='';drawBook();return}
 const sl=t.closest('[data-slot]');if(sl&&!sl.disabled){B.slot=sl.dataset.slot;drawBook();return}
 const bs=t.closest('[data-bs]');if(bs){B.step=+bs.dataset.bs;drawBook();return}
 if(t.id==='n1'){B.step=2;drawBook()}if(t.id==='n2'){B.step=3;drawBook()}if(t.id==='n3'){B.step=4;drawBook()}});
/* packages */
const PK=[['Basic health check',1499,2500,['CBC, blood sugar, lipid profile','Liver and kidney function','Urine routine','Doctor consultation'],0],['Executive full body',3999,6500,['60+ tests incl. thyroid, HbA1c, vitamin D and B12','ECG and chest X-ray','Ultrasound abdomen','Physician and diet consultation'],1],['Senior citizen care',4999,7800,['Full body tests','2D echo and TMT','Bone density','Eye and ENT check'],0],['Women\'s wellness',3499,5200,['Hormone and thyroid panel','Pap smear and breast check','Iron and vitamin profile','Gynaecologist consultation'],0],['Diabetes care',1999,3200,['HbA1c, fasting and PP sugar','Kidney profile and urine micro-albumin','Foot and eye screening','Diet consultation'],0],['Heart check',2999,4800,['Lipid profile and hs-CRP','ECG, 2D echo','TMT','Cardiologist consultation'],0]];
fill('#pkgs',PK.map(([n,p,o,l,h],i)=>`<div class="pkg ${h?'hot':''}">${h?'<span class="pill" style="align-self:flex-start">Most booked</span>':''}<h3>${n}</h3><div class="pr">${inr(p)}<s>${inr(o)}</s></div><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="acts"><button class="btn solid sm" type="button" data-pkg="${i}">Book checkup</button><button class="btn sm" type="button" data-home="${i}">Home collection</button></div></div>`).join(''));
/* insurance */
const INS=['Central government health scheme','State government health scheme','Defence health scheme','Employer group insurance','Private insurer A','Private insurer B','Private insurer C','Private insurer D','Private insurer E','Private insurer F','TPA partner A','TPA partner B','TPA partner C'];
const drawIns=()=>{const q=$('#iq').value.trim().toLowerCase(),l=INS.filter(x=>x.toLowerCase().includes(q));$('#ins').innerHTML=l.map(x=>`<span>✓ ${x}</span>`).join('');$('#inr').textContent=q?(l.length?`${l.length} match. Cashless available.`:'Not on our list yet. Call the TPA desk, we may still help with reimbursement.'):'Sample list for this demo.'};
$('#iq').oninput=drawIns;drawIns();
/* portal */
const REP=[['Complete blood count',[['Haemoglobin','13.2 g/dL','12 to 15'],['WBC count','7,800 /µL','4,000 to 11,000'],['Platelets','2.4 lakh /µL','1.5 to 4.5 lakh']]],['Lipid profile',[['Total cholesterol','212 mg/dL','below 200',1],['HDL','46 mg/dL','above 40'],['LDL','138 mg/dL','below 130',1],['Triglycerides','148 mg/dL','below 150']]],['HbA1c',[['HbA1c','6.1 %','below 5.7',1],['Average glucose','128 mg/dL','below 117',1]]]];
const drawPortal=()=>{const w=$('#portw'),u=ld('user');
 if(!u){w.innerHTML=`<div class="split" style="align-items:start"><form class="box" id="lf" novalidate><h3 style="margin-bottom:12px">Log in with your mobile number</h3><div class="f"><label class="l" for="lm">Mobile number</label><input id="lm" inputmode="numeric" maxlength="10" placeholder="10-digit number"></div><div class="f" id="otpw" hidden><label class="l" for="lo">OTP</label><input id="lo" inputmode="numeric" maxlength="4" placeholder="Any 4 digits for this demo"></div><p class="err" id="lerr" hidden></p><button class="btn solid" type="submit" id="lb">Send OTP</button></form><img alt="Doctor with patient chart" data-u="1758691461990-03b49d969495" data-w="800" style="border-radius:24px;aspect-ratio:4/3;object-fit:cover"></div>`;loadImgs(w);
  let sent=false;$('#lf').onsubmit=e=>{e.preventDefault();const m=$('#lm').value.trim();if(!/^\d{10}$/.test(m)){$('#lerr').textContent='Enter a 10-digit mobile number.';$('#lerr').hidden=false;return}$('#lerr').hidden=true;
   if(!sent){sent=true;$('#otpw').hidden=false;$('#lb').textContent='Verify and log in';toast('OTP sent (demo: type any 4 digits)');$('#lo').focus();return}
   if(!/^\d{4}$/.test($('#lo').value.trim())){$('#lerr').textContent='Enter the 4-digit OTP.';$('#lerr').hidden=false;return}sv('user',m);drawPortal()};return}
 const ap=ld('appts')||[];
 w.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:18px"><h2 style="font-size:28px">Namaste 👋 <span class="mute" style="font-size:16px;font-weight:500">+91 ${esc(u)}</span></h2><button class="btn sm" type="button" id="lout">Log out</button></div>
 <div class="split" style="align-items:start"><div class="box"><h3>Appointments</h3><div class="list">${ap.length?ap.map(a=>`<div class="it"><div><b>${esc(a.doc)}</b><div class="mute" style="font-size:14px">${a.dept} · ${new Date(a.day+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'})} ${a.slot} · Token ${a.tok}</div></div><span class="pill" style="margin:0">Upcoming</span></div>`).join(''):'<p class="mute">No upcoming appointments.</p>'}</div><a class="btn solid sm" href="#book" style="margin-top:14px">Book new</a></div>
 <div class="box"><h3>Lab reports</h3><div class="list">${REP.map((r,i)=>`<div class="it"><div><b>${r[0]}</b><div class="mute" style="font-size:14px">${new Date(Date.now()-(i+2)*864e5*7).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</div></div><button class="btn sm" type="button" data-rep="${i}">View</button></div>`).join('')}</div></div>
 <div class="box"><h3>Prescriptions</h3><div class="list"><div class="it"><div><b>Dr. Anil Verma</b><div class="mute" style="font-size:14px">Metformin 500 mg, twice daily after food · 30 days</div></div><button class="btn sm" type="button" data-toast="Prescription PDF opens here on the real site">PDF</button></div></div></div>
 <div class="box"><h3>Bills</h3><div class="list"><div class="it"><div><b>OPD consultation and lab</b><div class="mute" style="font-size:14px">Paid by UPI</div></div><b>${inr(2840)}</b></div><div class="it"><div><b>Pharmacy</b><div class="mute" style="font-size:14px">Paid by cash</div></div><b>${inr(612)}</b></div></div></div></div>`;
 $('#lout').onclick=()=>{sv('user',null);drawPortal();toast('Logged out')}};
document.addEventListener('click',e=>{const r=e.target.closest('[data-rep]');if(!r)return;const [n,rows]=REP[+r.dataset.rep];
 $('#mbody').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h3>${n}</h3><button class="btn sm" type="button" data-close>Close</button></div><p class="mute" style="font-size:14px">Sanjeevani Hospital Laboratory · NABL-standard (sample report)</p><table class="rep" style="width:100%;border-collapse:collapse"><tr><th>Test</th><th>Result</th><th>Normal range</th></tr>${rows.map(([a,b,c,h])=>`<tr><td>${a}</td><td class="${h?'hl-r':''}">${b}</td><td>${c}</td></tr>`).join('')}</table><p class="mute" style="font-size:13px;margin-top:10px">Values in red are outside the normal range. Please discuss with your doctor.</p>`;$('#modal').classList.add('on')});
$('#modal').onclick=e=>{if(e.target.id==='modal'||e.target.closest('[data-close]'))$('#modal').classList.remove('on')};
/* admin */
let free=23;const KP=()=>[['OPD today','186','+12% vs last week'],['Admissions','14','6 discharges'],['Beds free',String(free),'of 150'],['Collection','₹4.8 L','UPI 62%']];
const drawK=()=>{$('#akpi').innerHTML=KP().map(([a,b,c])=>`<div class="kpi"><span>${a}</span><b>${b}</b><small>${c}</small></div>`).join('');$('#gbeds').textContent=free};
const NM=['Ramesh K.','Sunita P.','Mohd. Arif','Lakshmi R.','Gurpreet S.','Anjali D.','Vijay M.','Farida B.','Suresh Y.','Pooja T.'];
const BEDS=Array.from({length:40},(_,i)=>{const r=(i*37+11)%10;return{n:(i<10?'ICU-':'GW-')+String(i+1).padStart(2,'0'),s:r<6?'o':r<9?'f':'c',p:NM[i%10],d:['Post-op care','Dengue','Pneumonia','Observation','Fracture'][i%5],day:1+i%6}});
const drawBeds=()=>{$('#beds').innerHTML=BEDS.map((b,i)=>`<button type="button" class="bed ${b.s}" data-bed="${i}" title="${b.n}" aria-label="Bed ${b.n}">${i+1}</button>`).join('')};
$('#beds').onclick=e=>{const b=e.target.closest('[data-bed]');if(!b)return;const x=BEDS[+b.dataset.bed];
 if(x.s==='o')$('#bedinfo').innerHTML=`<b>${x.n}</b>: ${x.p}, ${x.d}, day ${x.day} of stay. <button class="btn sm" type="button" data-dis="${b.dataset.bed}" style="margin-left:6px">Discharge</button>`;
 else if(x.s==='f')$('#bedinfo').innerHTML=`<b>${x.n}</b> is free. <button class="btn sm" type="button" data-adm="${b.dataset.bed}" style="margin-left:6px">Admit patient</button>`;
 else $('#bedinfo').innerHTML=`<b>${x.n}</b> is being cleaned. <button class="btn sm" type="button" data-cln="${b.dataset.bed}" style="margin-left:6px">Mark ready</button>`};
document.addEventListener('click',e=>{const d=e.target.closest('[data-dis]'),a=e.target.closest('[data-adm]'),c=e.target.closest('[data-cln]');
 if(d){BEDS[+d.dataset.dis].s='c';$('#bedinfo').textContent='Patient discharged. Bed sent for cleaning.';drawBeds()}
 if(a){const b=BEDS[+a.dataset.adm];b.s='o';b.p='New patient';b.d='Admitted now';b.day=1;free--;drawK();$('#bedinfo').textContent=b.n+' allotted.';drawBeds()}
 if(c){BEDS[+c.dataset.cln].s='f';free++;drawK();$('#bedinfo').textContent='Bed ready for the next patient.';drawBeds()}});
let Q=[['A-14','Ravi Kumar','i'],['A-15','Fatima Khan','w'],['A-16','Sunil Joshi','w'],['A-17','Neha Gupta','w'],['A-18','Harish Rao','w']];
const drawQ=()=>{$('#queue').innerHTML=Q.length?Q.map(([t,n,s],i)=>`<div class="q ${s==='i'?'now':''}"><b class="tk">${t}</b><span>${n}</span><span class="st ${s}">${s==='i'?'In consult':s==='d'?'Done':'Waiting'}</span></div>`).join(''):'<p style="color:#9cc2be">Queue is empty.</p>'};
$('#callnext').onclick=()=>{Q=Q.filter(x=>x[2]!=='i');if(!Q.length){toast('No more patients waiting');drawQ();return}Q[0][2]='i';toast('Token '+Q[0][0]+' called to Room 103');drawQ()};
$('#rev').innerHTML=[3.8,4.2,4.0,4.6,5.1,4.4,3.2].map(v=>`<i style="height:${v/5.5*100}%" title="₹${v} lakh"></i>`).join('');
let LOW=[['Paracetamol 650','42 strips'],['Insulin glargine','6 pens'],['Ceftriaxone 1 g','18 vials'],['ORS sachets','30 packs']];
const drawLow=()=>{$('#lows').innerHTML=LOW.map(([n,q],i)=>`<div class="low"><span>${n}</span><span><b>${q}</b> <button class="btn sm" type="button" data-ro="${i}" style="min-height:32px;margin-left:6px">Reorder</button></span></div>`).join('')||'<p style="color:#9cc2be">All stock healthy.</p>'};
document.addEventListener('click',e=>{const r=e.target.closest('[data-ro]');if(r){toast('Purchase order sent for '+LOW[+r.dataset.ro][0]);LOW.splice(+r.dataset.ro,1);drawLow()}});
drawK();drawBeds();drawQ();drawLow();
/* generic clicks */
document.addEventListener('click',e=>{const t=e.target;
 if(t.closest('[data-back]')){history.length>1?history.back():location.hash='#home'}
 const bd=t.closest('[data-bookdoc]');if(bd){const d=docById[+bd.dataset.bookdoc];B={...B,step:3,dept:d[2],doc:d[0],day:'',slot:''}}
 const bp=t.closest('[data-bookdept]');if(bp){B={...B,step:2,dept:bp.dataset.bookdept,doc:0,day:'',slot:''}}
 const pk=t.closest('[data-pkg]');if(pk){toast(PK[+pk.dataset.pkg][0]+' booked for tomorrow 8:00 am (demo)')}
 const hm=t.closest('[data-home]');if(hm){toast('Home collection requested. Our phlebotomist would call you. (Demo)')}
 const ts=t.closest('[data-toast]');if(ts){e.preventDefault();toast(ts.dataset.toast)}});
$('#cform').onsubmit=e=>{e.preventDefault();const er=$('#cform .err');if(!$('#cn').value.trim()||!$('#cp').value.trim()){er.textContent='Please add your name and phone.';er.hidden=false;return}er.hidden=true;$('#cok').innerHTML='<p style="color:#15803d;font-weight:700">Thank you. Our team would call you back within 2 hours. (Demo)</p>';e.target.reset()};
/* tilt & parallax */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(hover:hover)').matches){
 document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.tilt');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`});
 document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.tilt');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
 const sc=$('#scene'),si=$('#simg');sc.addEventListener('pointermove',e=>{const r=sc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;si.style.transform=`rotateY(${x*14}deg) rotateX(${-y*10}deg)`});sc.addEventListener('pointerleave',()=>si.style.transform='')}
/* router */
const nav=$('#nav'),burger=$('#burger');
burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'✕':'☰'};
const route=()=>{const h=location.hash.slice(1);let v=h,arg=null,m;
 if(m=h.match(/^dept-(.+)$/)){v='dept';arg=m[1]}if(m=h.match(/^doctor-(\d+)$/)){v='doctor';arg=+m[1]}
 if(!$(`[data-view="${v}"]`))v='home';
 $$('[data-view]').forEach(s=>s.classList.toggle('show',s.dataset.view===v));
 $$('#links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+v));
 const sec=$(`[data-view="${v}"]`);document.title=sec.dataset.title;loadImgs(sec);
 if(v==='doctors')drawDocs();if(v==='dept')drawDept(arg);if(v==='doctor')drawDoc(arg);if(v==='book')drawBook();if(v==='portal')drawPortal();
 nav.classList.remove('open');burger.textContent='☰';$('#modal').classList.remove('on');window.scrollTo(0,0)};
addEventListener('hashchange',route);route();
}
