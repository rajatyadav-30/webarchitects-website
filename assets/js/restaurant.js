{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const U=(id,w)=>`../assets/img/demos/${id}-${(w||600)>420?'l':'s'}.webp`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)};
const loadImgs=root=>root.querySelectorAll('img[data-u]').forEach(i=>{i.src=U(i.dataset.u,i.dataset.w);i.loading='lazy';i.removeAttribute('data-u')});
const ld=k=>{try{return JSON.parse(localStorage.getItem('st-'+k))}catch(e){return null}},sv=(k,v)=>{try{localStorage.setItem('st-'+k,JSON.stringify(v))}catch(e){}};

/* menu data: id,name,cat,veg,price,desc,photo,tag */
const M=[
 ['pt','Paneer tikka','Starters',1,320,'Cottage cheese smoked in the tandoor, mint chutney','1631452180519-c014fe946bc7'],
 ['sm','Samosa, 2 pcs','Starters',1,120,'Spiced potato and peas, tamarind chutney','1601050690597-df0568f70950','Popular'],
 ['tk','Tandoori platter','Starters',0,560,'Chicken tikka, seekh kebab and malai tikka','1555939594-58d7cb561ad1'],
 ['hb','Hara bhara kebab','Starters',1,260,'Spinach and pea patties, crisp outside'],
 ['dm','Dal makhani','Mains',1,340,'Black lentils slow-cooked overnight with butter','1788601988466-9f361c34c6cb','Signature'],
 ['bc','Butter chicken','Mains',0,440,'Tandoori chicken in silky makhani sauce','1585937421612-70a008356fbe','Popular'],
 ['ctm','Chicken tikka masala','Mains',0,460,'Charred tikka in a spiced onion-tomato gravy','1772730064951-89b427965dbc'],
 ['pbm','Paneer butter masala','Mains',1,360,'Tomato, cashew and fenugreek gravy','1781332146569-9c5093bc2ca5'],
 ['rj','Rogan josh','Mains',0,520,'Kashmiri lamb curry with whole spices'],
 ['cb','Chicken dum biryani','Biryani and rice',0,420,'Basmati and chicken sealed with dough, slow cooked','1563379091339-03b21ab4a4f8','Bestseller'],
 ['vb','Veg biryani','Biryani and rice',1,320,'Vegetables, saffron and fried onions, with raita','1631515243349-e0cb75fb8d3a'],
 ['jr','Jeera rice','Biryani and rice',1,180,'Basmati tempered with cumin'],
 ['bn','Butter naan','Breads',1,70,'Soft and blistered from the tandoor'],
 ['gn','Garlic naan','Breads',1,90,'With fresh coriander'],
 ['lp','Lachha paratha','Breads',1,80,'Flaky layered whole wheat'],
 ['md','Masala dosa','South Indian',1,180,'Crisp dosa, potato masala, sambar and chutneys','1668236543090-82eba5ee5976','Popular'],
 ['th','South Indian thali','South Indian',1,320,'Rice, sambar, rasam, poriyal, curd and payasam on a banana leaf','1625398407796-82650a8c135f'],
 ['fm','Kerala fish meal','South Indian',0,420,'Fried fish, fish curry, rice and papadum','1786227905994-235e1799292e'],
 ['sw','Mithai platter','Desserts',1,220,'Gulab jamun, barfi and laddoo','1758910536889-43ce7b3199fd'],
 ['rm','Rasmalai, 2 pcs','Desserts',1,170,'Soft cheese patties in saffron milk'],
 ['kf','Kulfi falooda','Desserts',1,190,'Malai kulfi, vermicelli and rose','','Popular'],
 ['ml','Mango lassi','Drinks',1,140,'Thick, sweet and cold'],
 ['mc','Masala chai','Drinks',1,60,'Ginger, cardamom and a lot of patience'],
 ['fc','Filter coffee','Drinks',1,80,'South Indian decoction with frothy milk']
];
const CATS=['All',...new Set(M.map(d=>d[2]))];
const byId=Object.fromEntries(M.map(d=>[d[0],d]));
let cart=ld('cart')||{},mtab='All',vegOnly=false;
const cartCount=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const sub=()=>Object.entries(cart).reduce((s,[k,q])=>s+(byId[k]?byId[k][4]*q:0),0);
const qtyCtl=id=>cart[id]?`<div class="qty"><button type="button" data-dec="${id}" aria-label="Remove one">−</button><span>${cart[id]}</span><button type="button" data-inc="${id}" aria-label="Add one">+</button></div>`:`<button class="btn solid sm" type="button" data-inc="${id}">Add +</button>`;
const syncCart=()=>{sv('cart',cart);$('#cc').textContent=cartCount();$('#fct').textContent=inr(sub());$('#floatcart').classList.toggle('on',cartCount()>0&&location.hash.slice(1)==='menu');
 $$('[data-q]').forEach(el=>el.innerHTML=qtyCtl(el.dataset.q))};
const ph=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='22' r='13' fill='none' stroke='%23f2a23a' stroke-opacity='.5' stroke-width='2'/%3E%3Cpath d='M12 12c2-4 6-6 8-6' stroke='%23f2a23a' stroke-opacity='.5' stroke-width='2' fill='none'/%3E%3C/svg%3E")`;
/* signature */
$('#sig').innerHTML=['dm','cb','md','bc'].map(id=>{const [,n,,v,p,d,img,t]=byId[id];return `<article class="dc tilt"><div class="pic">${t?`<span class="tagx">${t}</span>`:''}<img alt="${esc(n)}" data-u="${img}" data-w="600"></div><div class="txt"><h3><span class="mark ${v?'veg':'non'}"></span>${esc(n)}</h3><p class="mute" style="font-size:14px;margin:0">${esc(d)}</p><div class="row"><span class="pr">${inr(p)}</span><span data-q="${id}"></span></div></div></article>`}).join('');
/* menu */
$('#mtabs').innerHTML=CATS.map(c=>`<button class="tab" type="button" role="tab" data-c="${c}" aria-selected="${c===mtab}">${c}</button>`).join('');
const drawMenu=()=>{const q=$('#msearch').value.trim().toLowerCase();
 $$('#mtabs .tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.c===mtab));
 const list=M.filter(d=>(mtab==='All'||d[2]===mtab)&&(!vegOnly||d[3])&&(!q||(d[1]+' '+d[5]).toLowerCase().includes(q)));
 $('#mlist').innerHTML=list.length?list.map(([id,n,c,v,p,d,img,t])=>`<div class="mi">${img?`<img alt="${esc(n)}" data-u="${img}" data-w="200">`:`<div class="ph" style="background-image:${ph}" aria-hidden="true"></div>`}<div><h3><span class="mark ${v?'veg':'non'}" title="${v?'Vegetarian':'Non-vegetarian'}"></span>${esc(n)}${t?` <span class="mute" style="font-size:12px;font-weight:800;color:var(--chili)">${t}</span>`:''}</h3><p>${esc(d)}</p></div><div class="r"><span class="pr">${inr(p)}</span><span data-q="${id}"></span></div></div>`).join(''):'<p class="empty">No dishes match your search. Try "paneer" or clear the filters.</p>';
 loadImgs($('#mlist'));syncCart()};
$('#mtabs').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){mtab=b.dataset.c;drawMenu()}});
$('#msearch').addEventListener('input',drawMenu);
$('#vegonly').addEventListener('change',e=>{vegOnly=e.target.checked;drawMenu()});
document.addEventListener('click',e=>{const i=e.target.closest('[data-inc]'),d=e.target.closest('[data-dec]');
 if(i){const k=i.dataset.inc;cart[k]=(cart[k]||0)+1;if(cart[k]===1)toast(byId[k][1]+' added to your order');syncCart();if(location.hash==='#order')drawOrder()}
 if(d){const k=d.dataset.dec;cart[k]=(cart[k]||0)-1;if(cart[k]<=0)delete cart[k];syncCart();if(location.hash==='#order')drawOrder()}});
/* order */
let mode='Delivery',coupon=ld('coupon')||'';
const drawOrder=()=>{const w=$('#orderwrap');const items=Object.entries(cart).filter(([k])=>byId[k]);
 if(!items.length){w.innerHTML=`<div class="box" style="text-align:center;padding:50px 20px"><h2>Your order is empty</h2><p class="mute" style="margin:12px 0 22px">Add a few dishes from the menu to get started.</p><a class="btn solid" href="#menu">Browse the menu</a></div>`;return}
 const s=sub(),disc=coupon==='SAFFRON10'?s*.1:0,gst=(s-disc)*.05,del=mode==='Delivery'?(s-disc>=499?0:40):0,tot=s-disc+gst+del;
 w.innerHTML=`<div class="cartg"><div class="box"><h3 style="margin-bottom:8px">Items</h3>${items.map(([k,q])=>{const [id,n,,v,p,,img]=byId[k];return `<div class="ci">${img?`<img alt="" src="${U(img,160)}">`:`<div style="width:100%;aspect-ratio:1;border-radius:12px;background:var(--panel2) center/60% no-repeat;background-image:${ph}"></div>`}<div><b><span class="mark ${v?'veg':'non'}"></span>${esc(n)}</b><div class="mute" style="font-size:13px">${inr(p)} each</div></div><span data-q="${id}">${qtyCtl(id)}</span><b class="am">${inr(p*q)}</b></div>`}).join('')}<a href="#menu" class="btn sm" style="margin-top:16px">+ Add more dishes</a></div>
 <div class="box"><div class="seg" id="mode"><button type="button" data-m="Delivery" aria-pressed="${mode==='Delivery'}">Delivery</button><button type="button" data-m="Takeaway" aria-pressed="${mode==='Takeaway'}">Takeaway</button></div>
 <div class="f"><label for="cp">Coupon</label><div style="display:flex;gap:8px"><input id="cp" value="${esc(coupon)}" placeholder="Try SAFFRON10"><button class="btn sm" type="button" id="cpa">Apply</button></div></div>
 <div class="sum"><div><span>Subtotal</span><span>${inr(s)}</span></div>${disc?`<div style="color:var(--leaf)"><span>SAFFRON10 (10% off)</span><span>−${inr(disc)}</span></div>`:''}<div><span>GST 5%</span><span>${inr(gst)}</span></div><div><span>${mode==='Delivery'?'Delivery':'Packing'}</span><span>${del?inr(del):'Free'}</span></div><div class="g"><span>Total</span><span>${inr(tot)}</span></div></div>
 ${mode==='Delivery'&&s-disc<499?`<p class="mute" style="font-size:13px">Add ${inr(499-(s-disc))} more for free delivery.</p>`:''}
 <form id="ofm" novalidate style="margin-top:14px"><div class="two"><div class="f"><label for="on">Name</label><input id="on" autocomplete="name"></div><div class="f"><label for="op">Phone</label><input id="op" type="tel" autocomplete="tel"></div></div>${mode==='Delivery'?`<div class="f"><label for="oa">Delivery address</label><textarea id="oa" rows="2" autocomplete="street-address"></textarea></div>`:`<div class="f"><label for="ot">Pickup time</label><select id="ot"><option>As soon as possible</option><option>In 30 minutes</option><option>In 1 hour</option></select></div>`}
 <div class="f"><label for="opay">Payment</label><select id="opay"><option>UPI on delivery</option><option>Cash on delivery</option><option>Card on delivery</option></select></div><p class="err" id="oerr" hidden></p><button class="btn solid" style="width:100%" type="submit">Place order · ${inr(tot)}</button></form></div></div>`;
 $('#mode').onclick=e=>{const b=e.target.closest('[data-m]');if(b){mode=b.dataset.m;drawOrder()}};
 $('#cpa').onclick=()=>{const v=$('#cp').value.trim().toUpperCase();if(v==='SAFFRON10'){coupon=v;sv('coupon',v);toast('Coupon applied: 10% off');drawOrder()}else{coupon='';sv('coupon','');toast(v?'That coupon is not valid':'Enter a coupon code');drawOrder()}};
 $('#ofm').onsubmit=ev=>{ev.preventDefault();const n=$('#on').value.trim(),p=$('#op').value.trim(),a=$('#oa');
  if(!n||!p||(a&&!a.value.trim())){$('#oerr').textContent='Please fill in your name, phone'+(a?' and address':'')+'.';$('#oerr').hidden=false;return}
  const id='ST'+String(Date.now()).slice(-6);cart={};coupon='';sv('coupon','');syncCart();
  w.innerHTML=`<div class="box" style="max-width:720px;margin:0 auto;text-align:center"><div style="font-size:54px">✅</div><h2>Order placed!</h2><p class="mute" style="margin-top:10px">Thank you, ${esc(n)}. Order <b>${id}</b> · ${inr(tot)} · ${mode}.<br>This is a demo, so no food is on its way.</p><div class="track" id="trk"><div><i></i>Confirmed</div><div><i></i>Cooking</div><div><i></i>${mode==='Delivery'?'On the way':'Ready'}</div><div><i></i>${mode==='Delivery'?'Delivered':'Picked up'}</div></div><a class="btn solid" href="#menu">Order something else</a></div>`;
  const st=$$('#trk div');let k=0;const tick=()=>{if(!document.body.contains(st[0]))return;st[k].classList.add('done');k++;if(k<st.length)setTimeout(tick,1600)};setTimeout(tick,300)};
};
/* reservations */
const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const tmr=new Date();tmr.setDate(tmr.getDate()+1);$('#rd').value=iso(tmr);$('#rd').min=iso(new Date());
let g=2,slot='';const SL=['12:30','13:00','13:30','14:00','14:30','19:00','19:30','20:00','20:30','21:00','21:30','22:00'];
const drawSlots=()=>{const seed=[...$('#rd').value].reduce((a,c)=>a+c.charCodeAt(0),0);
 $('#slots').innerHTML=SL.map((t,i)=>{const full=(seed+i*7)%5===0;if(full&&slot===t)slot='';return `<button type="button" class="slot" data-s="${t}" ${full?'disabled':''} aria-pressed="${slot===t}">${t}</button>`}).join('')};
$('#slots').onclick=e=>{const b=e.target.closest('[data-s]');if(b&&!b.disabled){slot=b.dataset.s;drawSlots()}};
$('#rd').onchange=drawSlots;drawSlots();
$('#gm').onclick=()=>{g=Math.max(1,g-1);$('#gn').textContent=g};$('#gp').onclick=()=>{g=Math.min(12,g+1);$('#gn').textContent=g;if(g===12)toast('For more than 12 guests, see Catering')};
$('#rform').onsubmit=e=>{e.preventDefault();const n=$('#rn').value.trim(),p=$('#rp').value.trim();
 if(!slot||!n||!p){$('#rerr').textContent=!slot?'Please pick a time slot.':'Please add your name and phone number.';$('#rerr').hidden=false;return}
 $('#rerr').hidden=true;$('#rok').innerHTML=`<p class="okmsg">Booked! Table for ${g} on ${new Date($('#rd').value+'T00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})} at ${slot}. Booking ID ST-R${String(Date.now()).slice(-5)}. (Demo, no booking was made.)</p>`};
/* catering */
const PKP={'House party':450,'Wedding and functions':750,'Office lunch':280};
const est=()=>{$('#cest').textContent='Estimated total: '+inr((+$('#cg').value||0)*PKP[$('#cpk').value])+' + GST'};
$('#cpk').onchange=est;$('#cg').oninput=est;est();
document.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(b){$('#cpk').value=b.dataset.pk;est();$('#cform').scrollIntoView({behavior:'smooth',block:'start'});$('#cn').focus({preventScroll:true})}});
$('#cform').onsubmit=e=>{e.preventDefault();if(!$('#cn').value.trim()||!$('#cph').value.trim()){$('#cerr').textContent='Please add your name and phone number.';$('#cerr').hidden=false;return}$('#cerr').hidden=true;$('#cok').innerHTML='<p class="okmsg">Thank you! Our events team would call you within a day. (Demo, nothing was sent.)</p>'};
/* gallery */
const G=[['1728910156510-77488f19b152','A full Indian spread'],['1517248135467-4c7edcad34c4','The dining room'],['1563379091339-03b21ab4a4f8','Chicken dum biryani'],['1668236543090-82eba5ee5976','Masala dosa'],['1784501025488-001592b6ee31','Fresh spices'],['1585937421612-70a008356fbe','Butter chicken'],['1625398407796-82650a8c135f','South Indian thali'],['1551632436-cbf8dd35adfa','Evening service'],['1601050690597-df0568f70950','Samosas'],['1758910536889-43ce7b3199fd','Indian sweets'],['1767114915989-c6ab3c8fc42e','Curries and rice'],['1659354219145-dedd2324698e','In the kitchen'],['1776763255189-3c8237aec808','Cosy corners'],['1555939594-58d7cb561ad1','From the tandoor']];
$('#gal').innerHTML=G.map(([u,c],i)=>`<button type="button" data-g="${i}" aria-label="Open photo: ${c}"><img alt="${c}" data-u="${u}" data-w="600"></button>`).join('');
let gi=0;const lb=$('#lb');const showLb=i=>{gi=(i+G.length)%G.length;$('#lbi').src=U(G[gi][0],1400);$('#lbi').alt=G[gi][1];$('#lbc').textContent=`${G[gi][1]} · ${gi+1} of ${G.length}`;lb.classList.add('on')};
$('#gal').onclick=e=>{const b=e.target.closest('[data-g]');if(b)showLb(+b.dataset.g)};
$('#lbx').onclick=()=>lb.classList.remove('on');$('#lbp').onclick=()=>showLb(gi-1);$('#lbn').onclick=()=>showLb(gi+1);
lb.onclick=e=>{if(e.target===lb)lb.classList.remove('on')};
document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')showLb(gi-1);if(e.key==='ArrowRight')showLb(gi+1)});
/* contact */
const H=[['Monday','12:00 to 23:00'],['Tuesday','12:00 to 23:00'],['Wednesday','12:00 to 23:00'],['Thursday','12:00 to 23:00'],['Friday','12:00 to 23:30'],['Saturday','11:30 to 23:30'],['Sunday','11:30 to 23:00']];
const td=(new Date().getDay()+6)%7;$('#hours').innerHTML=H.map(([d,h],i)=>`<tr class="${i===td?'today':''}"><td>${d}${i===td?' (today)':''}</td><td>${h}</td></tr>`).join('');
$('#mform').onsubmit=e=>{e.preventDefault();if(!$('#mn').value.trim()||!$('#me').value.trim()||!$('#mm').value.trim()){$('#merr').textContent='Please fill in all three fields.';$('#merr').hidden=false;return}$('#merr').hidden=true;$('#mok').innerHTML='<p class="okmsg">Message sent! We usually reply within a few hours. (Demo, nothing was sent.)</p>';e.target.reset()};
$('#nl').onsubmit=e=>{e.preventDefault();const v=$('#nle').value.trim();if(!/^\S+@\S+\.\S+$/.test(v)){toast('Please enter a valid email');return}toast('Subscribed! (Demo)');e.target.reset()};
document.addEventListener('click',e=>{const t=e.target.closest('[data-toast]');if(t){e.preventDefault();toast(t.dataset.toast)}});
/* 3D tilt */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce&&matchMedia('(hover:hover)').matches){
 document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.tilt');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateZ(6px)`});
 document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.tilt');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
 const p3=$('#plate3d'),pl=$('#plate');p3.addEventListener('pointermove',e=>{const r=p3.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pl.style.transform=`rotateX(${18-y*20}deg) rotateY(${x*20}deg)`});p3.addEventListener('pointerleave',()=>pl.style.transform='')}
/* router */
const VIEWS=$$('[data-view]').map(s=>s.dataset.view);
const nav=$('#nav'),burger=$('#burger');
burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'✕':'☰'};
const route=()=>{let v=location.hash.slice(1);if(!VIEWS.includes(v))v='home';
 $$('[data-view]').forEach(s=>s.classList.toggle('show',s.dataset.view===v));
 $$('#links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+v));
 const sec=$(`[data-view="${v}"]`);document.title=sec.dataset.title;loadImgs(sec);
 if(v==='menu')drawMenu();if(v==='order')drawOrder();
 nav.classList.remove('open');burger.textContent='☰';burger.setAttribute('aria-expanded','false');lb.classList.remove('on');
 window.scrollTo(0,0);syncCart()};
addEventListener('hashchange',route);route();
}
