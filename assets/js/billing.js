{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const U=(id,w)=>`../assets/img/demos/${id}-${(w||300)>420?'l':'s'}.webp`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const inr2=n=>'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)};
const ld=k=>{try{return JSON.parse(localStorage.getItem('hp-'+k))}catch(e){return null}},sv=(k,v)=>{try{localStorage.setItem('hp-'+k,JSON.stringify(v))}catch(e){}};
const gstRate=p=>p<=2500?5:18;
/* seed data */
const SEED_P=[
 ['VC-S01','Banarasi silk saree','Sarees',18500,'5007','1610030469983-98e550d6193c',{Free:2}],
 ['VC-S02','Kanjivaram pure silk','Sarees',24900,'5007','1641699862936-be9f49b1c38d',{Free:4}],
 ['VC-S03','Chanderi cotton saree','Sarees',3200,'5208','1617627143750-d86bc21e42bb',{Free:9}],
 ['VC-S04','Printed georgette saree','Sarees',2200,'5407','1727430228383-aa1fb59db8bf',{Free:14}],
 ['VC-L01','Bridal red lehenga','Lehengas',64000,'6204','1759906760638-eeffcb471e53',{S:1,M:2,L:1}],
 ['VC-L02','Mustard festive lehenga','Lehengas',28500,'6204','1767955694884-d4bf352c23c2',{S:2,M:3,L:2}],
 ['VC-L03','Zari work lehenga','Lehengas',36000,'6204','1724856605022-106d6dd6e842',{M:2,L:1}],
 ['VC-K01','Men\'s silk kurta set','Kurtas',4800,'6203','1727835523545-70ee992b5763',{M:5,L:6,XL:3}],
 ['VC-K02','Yellow cotton kurta','Kurtas',1900,'6205','1701365676249-9d7ab5022dec',{M:8,L:7,XL:4}],
 ['VC-K03','Linen kurta','Kurtas',2400,'6205','1744551358303-46edae8b374b',{M:6,L:5,XL:2}],
 ['VC-W01','Anarkali suit set','Suits',6500,'6204','1655288828238-21d86ec971c3',{S:3,M:4,L:3}],
 ['VC-W02','White chikankari suit','Suits',5400,'6204','1667665970124-2273c6ef3489',{S:2,M:5,L:2}],
 ['VC-D01','Handblock dupatta','Dupattas',1450,'6214','1787220272461-2c53528c9349',{Free:20}],
 ['VC-D02','Floral organza dupatta','Dupattas',1850,'6214','1781194519715-a1d72e169b35',{Free:12}]
].map(([sku,name,cat,price,hsn,img,stock])=>({sku,name,cat,price,hsn,img,stock}));
const SEED_C=[['Priya Agarwal','9810011223',1840,'Gold'],['Neha Kapoor','9820022334',620,'Silver'],['Rahul Jain','9830033445',210,'Silver'],['Anjali Mehta','9840044556',2650,'Gold'],['Simran Kaur','9850055667',90,'Basic']].map(([name,phone,points,tier])=>({name,phone,points,tier,visits:Math.round(points/120)+1,spend:points*100}));
const mkSeedInv=()=>{const out=[];const pm=['UPI','Cash','Card','UPI','UPI','Card'];let n=1000;for(let d=6;d>=0;d--){const cnt=3+((d*7)%4);for(let k=0;k<cnt;k++){const p=SEED_P[(d*5+k*3)%SEED_P.length],q=1+((d+k)%2===0&&p.price<5000?1:0),size=Object.keys(p.stock)[0];const dt=new Date();dt.setDate(dt.getDate()-d);dt.setHours(11+k*2,(k*17)%60);const taxable=p.price*q,r=gstRate(p.price),gst=taxable*r/100;out.push({no:'VC-'+(++n),date:dt.getTime(),cust:SEED_C[(d+k)%5].name,phone:SEED_C[(d+k)%5].phone,items:[{sku:p.sku,name:p.name,size,q,price:p.price,r,hsn:p.hsn,cat:p.cat}],disc:0,taxable,gst,total:Math.round(taxable+gst),pay:pm[(d+k)%6],staff:['Ritu','Aman','Ritu','Kiran'][k%4]})}}return out.reverse()};
let DB=ld('db');
const reset=()=>{DB={p:SEED_P,c:SEED_C,inv:mkSeedInv(),shop:{name:'Vastra Couture',gstin:'08AAACV1234F1Z9',addr:'14 MI Road, Jaipur (sample)',prefix:'VC-',phone:'+91 81276 80316'}};sv('db',DB)};
if(!DB||!DB.p||!DB.inv)reset();
const save=()=>sv('db',DB);
const pBy=s=>DB.p.find(p=>p.sku===s);
const stockOf=p=>Object.values(p.stock).reduce((a,b)=>a+b,0);
const sameDay=(a,b)=>new Date(a).toDateString()===new Date(b).toDateString();
/* landing mock */
const today=DB.inv.filter(i=>sameDay(i.date,Date.now()));
$('#mk1').textContent=inr(today.reduce((a,i)=>a+i.total,0));$('#mk2').textContent=today.length;$('#mk3').textContent=inr(today.length?today.reduce((a,i)=>a+i.total,0)/today.length:0);
$('#mprods').innerHTML=DB.p.slice(0,4).map(p=>`<img alt="" src="${U(p.img,200)}">`).join('');
const mock=$('#mock'),mi=$('#mockin');
if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){mock.addEventListener('pointermove',e=>{const r=mock.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;mi.style.transform=`rotateY(${x*18-4}deg) rotateX(${-y*12+2}deg)`});mock.addEventListener('pointerleave',()=>mi.style.transform='')}
/* app pages */
const main=$('#main');
const topbar=(t,extra='')=>`<div class="top"><div style="display:flex;align-items:center;gap:10px"><button class="btn sm ghost appmenu" type="button" data-menu aria-label="Open app menu">☰</button><h2>${t}</h2></div><div class="acts">${extra}</div></div>`;
/* dashboard */
const pgDash=()=>{const inv=DB.inv,td=inv.filter(i=>sameDay(i.date,Date.now())),yd=inv.filter(i=>sameDay(i.date,Date.now()-864e5));
 const s=a=>a.reduce((x,i)=>x+i.total,0),items=a=>a.reduce((x,i)=>x+i.items.reduce((y,t)=>y+t.q,0),0);
 const ch=(a,b)=>b?Math.round((a-b)/b*100):0;
 const days=[...Array(7)].map((_,k)=>{const d=Date.now()-(6-k)*864e5;return{d,v:s(inv.filter(i=>sameDay(i.date,d)))}}),mx=Math.max(...days.map(x=>x.v),1);
 const top={};inv.forEach(i=>i.items.forEach(t=>top[t.sku]=(top[t.sku]||0)+t.price*t.q));const tops=Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const low=DB.p.filter(p=>stockOf(p)<=4);
 main.innerHTML=topbar('Namaste, Vastra Couture 👋',`<a class="btn pri" href="#app-pos">+ New bill</a>`)+
 `<div class="kpis"><div class="kpi"><span>Today's sales</span><b>${inr(s(td))}</b><small>${ch(s(td),s(yd))>=0?'▲':'▼'} ${Math.abs(ch(s(td),s(yd)))}% vs yesterday</small></div><div class="kpi"><span>Bills today</span><b>${td.length}</b><small>${yd.length} yesterday</small></div><div class="kpi"><span>Average bill</span><b>${inr(td.length?s(td)/td.length:0)}</b><small>Last 7 days ${inr(s(inv.filter(i=>i.date>Date.now()-7*864e5))/Math.max(1,inv.filter(i=>i.date>Date.now()-7*864e5).length))}</small></div><div class="kpi"><span>Pieces sold today</span><b>${items(td)}</b><small>${DB.c.length} loyal customers</small></div></div>
 <div class="g2"><div class="card"><h3>Sales, last 7 days</h3><div class="chart">${days.map(x=>`<div><em>${x.v?inr(x.v/1000)+'k':'₹0'}</em><i style="height:${x.v/mx*100}%"></i><small>${new Date(x.d).toLocaleDateString('en-IN',{weekday:'short'})}</small></div>`).join('')}</div></div>
 <div class="card"><h3>Best sellers</h3><div class="rows">${tops.map(([k,v])=>{const p=pBy(k);return p?`<div class="r"><img alt="" src="${U(p.img,120)}"><div><b style="font-size:14px">${esc(p.name)}</b><div class="mute" style="font-size:12px">${p.cat}</div></div><b>${inr(v)}</b></div>`:''}).join('')}</div></div></div>
 <div class="g2"><div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><h3>Recent bills</h3><a class="btn sm ghost" href="#app-invoices">View all</a></div><div class="scroll"><table class="tbl"><tr><th>Bill</th><th>Customer</th><th>Paid by</th><th class="n">Amount</th></tr>${inv.slice(0,6).map(i=>`<tr class="click" data-inv="${i.no}"><td><b>${i.no}</b><div class="mute" style="font-size:12px">${new Date(i.date).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</div></td><td>${esc(i.cust)}</td><td><span class="tag">${i.pay}</span></td><td class="n"><b>${inr(i.total)}</b></td></tr>`).join('')}</table></div></div>
 <div class="card"><h3>Low stock alerts</h3>${low.length?low.map(p=>`<div class="r" style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)"><span>${esc(p.name)}</span><span class="tag r">${stockOf(p)} left</span></div>`).join('')+`<a class="btn sm ghost" href="#app-products" style="margin-top:10px">Restock</a>`:'<p class="mute">All stock is healthy.</p>'}</div></div>`};
/* POS */
let cart=ld('cart')||[],pcat='All',pay='UPI',disc=0,cust='';
const saveCart=()=>sv('cart',cart);
const calc=()=>{let taxable=0,gst=0;cart.forEach(t=>{const lt=t.price*t.q*(1-disc/100);taxable+=lt;gst+=lt*t.r/100});const raw=taxable+gst;return{sub:cart.reduce((a,t)=>a+t.price*t.q,0),taxable,gst,total:Math.round(raw),ro:Math.round(raw)-raw}};
const pgPos=()=>{const cats=['All',...new Set(DB.p.map(p=>p.cat))];
 main.innerHTML=topbar('New bill',`<a class="btn sm ghost" href="#app-invoices">Invoices</a>`)+`<div class="pos"><div><div class="pbar"><input type="search" id="ps" placeholder="Search name or scan SKU, e.g. VC-S01" aria-label="Search products"></div><div class="chips" id="pchips">${cats.map(c=>`<button class="chip" type="button" data-pc="${c}" aria-pressed="${c===pcat}">${c}</button>`).join('')}</div><div class="pgrid" id="pgrid"></div></div>
 <div class="card bill" id="billbox"></div></div>`;
 drawPG();drawBill();
 $('#ps').oninput=drawPG;$('#ps').onkeydown=e=>{if(e.key==='Enter'){const p=pBy($('#ps').value.trim().toUpperCase());if(p){addItem(p.sku);$('#ps').value='';drawPG()}}};
 $('#pchips').onclick=e=>{const b=e.target.closest('[data-pc]');if(b){pcat=b.dataset.pc;$$('#pchips .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));drawPG()}}};
const drawPG=()=>{const q=($('#ps')?.value||'').trim().toLowerCase();const l=DB.p.filter(p=>(pcat==='All'||p.cat===pcat)&&(!q||(p.name+' '+p.sku).toLowerCase().includes(q)));
 $('#pgrid').innerHTML=l.length?l.map(p=>{const st=stockOf(p);return `<button type="button" class="pc ${st?'':'out'}" data-add="${p.sku}" ${st?'':'disabled'}><img alt="${esc(p.name)}" src="${U(p.img,300)}" loading="lazy"><div><b>${esc(p.name)}</b><small>${p.sku} · ${st?st+' in stock':'Out of stock'}</small><div class="pp"><span>${inr(p.price)}</span><span class="tag">${gstRate(p.price)}%</span></div></div></button>`}).join(''):'<p class="empty">No product found. Press Enter after typing a full SKU to add it.</p>'};
const addItem=sku=>{const p=pBy(sku);const size=Object.keys(p.stock).find(s=>p.stock[s]>0);if(!size){toast('Out of stock');return}
 const ex=cart.find(t=>t.sku===sku&&t.size===size);if(ex){if(ex.q>=p.stock[size]){toast('Only '+p.stock[size]+' in size '+size);return}ex.q++}else cart.push({sku,name:p.name,size,q:1,price:p.price,r:gstRate(p.price),hsn:p.hsn,cat:p.cat,img:p.img});saveCart();drawBill()};
const drawBill=()=>{const b=$('#billbox');if(!b)return;const c=calc();
 b.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h3 style="margin:0">Bill</h3><span class="mute" style="font-size:13px">${DB.shop.prefix}${1001+DB.inv.length}</span></div>
 <div class="f" style="margin-top:10px"><label for="custsel">Customer</label><select id="custsel"><option value="">Walk-in customer</option>${DB.c.map(x=>`<option value="${x.phone}" ${cust===x.phone?'selected':''}>${esc(x.name)} · ${x.phone}</option>`).join('')}<option value="__new">+ Add new customer</option></select>${cust?`<span class="loyal">💎 ${DB.c.find(x=>x.phone===cust)?.points||0} loyalty points · ${DB.c.find(x=>x.phone===cust)?.tier} member</span>`:''}</div>
 ${cart.length?cart.map((t,i)=>{const p=pBy(t.sku),sizes=Object.keys(p.stock);return `<div class="bl"><img alt="" src="${U(t.img,100)}"><div><b style="font-size:14px">${esc(t.name)}</b><small>${t.sku} · HSN ${t.hsn} · GST ${t.r}%</small><div class="qty">${sizes.length>1?`<select data-size="${i}" aria-label="Size">${sizes.map(s=>`<option ${s===t.size?'selected':''} ${p.stock[s]?'':'disabled'}>${s}</option>`).join('')}</select>`:''}<button type="button" data-dq="${i}" aria-label="One less">−</button><b>${t.q}</b><button type="button" data-iq="${i}" aria-label="One more">+</button></div></div><b style="font-variant-numeric:tabular-nums">${inr(t.price*t.q)}</b></div>`}).join(''):'<p class="empty">Tap a product to start the bill.</p>'}
 <div class="two" style="margin-top:10px"><div class="f"><label for="disc">Discount %</label><input id="disc" type="number" min="0" max="50" value="${disc}" inputmode="numeric"></div><div class="f"><label for="staff">Salesperson</label><select id="staff"><option>Ritu</option><option>Aman</option><option>Kiran</option></select></div></div>
 <div class="tot"><div><span>Subtotal</span><span>${inr2(c.sub)}</span></div>${disc?`<div><span>Discount ${disc}%</span><span>−${inr2(c.sub-c.taxable)}</span></div>`:''}<div><span>CGST</span><span>${inr2(c.gst/2)}</span></div><div><span>SGST</span><span>${inr2(c.gst/2)}</span></div><div><span>Round off</span><span>${c.ro<0?'−':''}${inr2(Math.abs(c.ro))}</span></div><div class="g"><span>Total</span><span>${inr(c.total)}</span></div></div>
 <div class="pays" id="pays">${['UPI','Cash','Card','Credit'].map(m=>`<button type="button" data-pay="${m}" aria-pressed="${m===pay}">${m}</button>`).join('')}</div>
 <div class="acts"><button class="btn ghost" type="button" id="clr" style="flex:1">Clear</button><button class="btn pri" type="button" id="gen" style="flex:2" ${cart.length?'':'disabled'}>Save and print bill</button></div>`;
 $('#custsel').onchange=e=>{if(e.target.value==='__new'){openCustForm(()=>{drawBill()});return}cust=e.target.value;drawBill()};
 $('#disc').onchange=e=>{disc=Math.min(50,Math.max(0,+e.target.value||0));drawBill()};
 $('#clr').onclick=()=>{cart=[];disc=0;cust='';saveCart();drawBill()};
 $('#gen').onclick=genBill};
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a&&!a.disabled){addItem(a.dataset.add);return}
 const iq=e.target.closest('[data-iq]'),dq=e.target.closest('[data-dq]'),pb=e.target.closest('[data-pay]');
 if(iq){const t=cart[+iq.dataset.iq],p=pBy(t.sku);if(t.q>=p.stock[t.size]){toast('Only '+p.stock[t.size]+' left in '+t.size);return}t.q++;saveCart();drawBill()}
 if(dq){const i=+dq.dataset.dq;cart[i].q--;if(cart[i].q<=0)cart.splice(i,1);saveCart();drawBill()}
 if(pb){pay=pb.dataset.pay;drawBill()}});
document.addEventListener('change',e=>{const s=e.target.closest('[data-size]');if(s){const t=cart[+s.dataset.size];t.size=s.value;t.q=Math.min(t.q,pBy(t.sku).stock[t.size]||1);saveCart();drawBill()}});
const genBill=()=>{if(!cart.length)return;const c=calc(),cu=DB.c.find(x=>x.phone===cust);
 const inv={no:DB.shop.prefix+(1001+DB.inv.length),date:Date.now(),cust:cu?cu.name:'Walk-in customer',phone:cu?cu.phone:'',items:cart.map(t=>({...t})),disc,taxable:c.taxable,gst:c.gst,total:c.total,pay,staff:$('#staff').value};
 cart.forEach(t=>{const p=pBy(t.sku);p.stock[t.size]=Math.max(0,p.stock[t.size]-t.q)});
 if(cu){const pts=Math.floor(c.total/100);cu.points+=pts;cu.visits++;cu.spend+=c.total;if(cu.points>1500)cu.tier='Gold';else if(cu.points>300)cu.tier='Silver'}
 DB.inv.unshift(inv);save();cart=[];disc=0;cust='';saveCart();toast('Bill '+inv.no+' saved');drawPG();drawBill();showInv(inv.no)};
/* invoice view */
const invHTML=i=>`<div class="inv printme"><div class="ih"><div><h3>${esc(DB.shop.name)}</h3><small>${esc(DB.shop.addr)}<br>GSTIN ${esc(DB.shop.gstin)} · ${esc(DB.shop.phone)}</small></div><div style="text-align:right"><b style="font-size:18px">TAX INVOICE</b><br><small>${i.no}<br>${new Date(i.date).toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}</small></div></div>
 <p><b>Billed to:</b> ${esc(i.cust)}${i.phone?' · '+i.phone:''}<br><small>Salesperson: ${i.staff||'Ritu'} · Payment: ${i.pay}</small></p>
 <div class="scroll"><table class="tbl"><tr><th>Item</th><th>HSN</th><th>Size</th><th class="n">Qty</th><th class="n">Rate</th><th class="n">GST</th><th class="n">Amount</th></tr>${i.items.map(t=>`<tr><td>${esc(t.name)}</td><td>${t.hsn}</td><td>${t.size}</td><td class="n">${t.q}</td><td class="n">${inr(t.price)}</td><td class="n">${t.r}%</td><td class="n">${inr(t.price*t.q)}</td></tr>`).join('')}</table></div>
 <div class="tot" style="max-width:320px;margin-left:auto;margin-top:10px">${i.disc?`<div><span>Discount ${i.disc}%</span><span>applied</span></div>`:''}<div><span>Taxable value</span><span>${inr2(i.taxable)}</span></div><div><span>CGST</span><span>${inr2(i.gst/2)}</span></div><div><span>SGST</span><span>${inr2(i.gst/2)}</span></div><div class="g"><span>Total</span><span>${inr(i.total)}</span></div></div>
 <p class="mute" style="font-size:12px;margin-top:14px;text-align:center">Thank you for shopping with us! Exchange within 7 days with this bill. · Sample invoice</p>
 <div class="acts" style="justify-content:center;margin-top:14px"><button class="btn sm ghost" type="button" data-close>Close</button><button class="btn sm" type="button" data-print>Print</button><a class="btn sm pri" target="_blank" rel="noopener" href="https://wa.me/${i.phone?'91'+i.phone:''}?text=${encodeURIComponent(`${DB.shop.name}\nInvoice ${i.no}\n${i.items.map(t=>`${t.name} (${t.size}) × ${t.q}`).join('\n')}\nTotal: ${inr(i.total)} paid by ${i.pay}\nThank you!`)}">Send on WhatsApp</a></div></div>`;
const showInv=no=>{const i=DB.inv.find(x=>x.no===no);if(!i)return;$('#mbody').innerHTML=invHTML(i);$('#modal').classList.add('on')};
$('#modal').onclick=e=>{if(e.target.id==='modal'||e.target.closest('[data-close]'))$('#modal').classList.remove('on');if(e.target.closest('[data-print]'))window.print()};
document.addEventListener('click',e=>{const r=e.target.closest('[data-inv]');if(r)showInv(r.dataset.inv)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#modal').classList.remove('on')});
/* invoices */
let iq='',ipay='';
const pgInv=()=>{main.innerHTML=topbar('Invoices',`<a class="btn pri" href="#app-pos">+ New bill</a>`)+`<div class="card"><div class="two" style="margin-bottom:12px"><input type="search" id="iqs" placeholder="Search bill no. or customer" value="${esc(iq)}" aria-label="Search invoices"><select id="ipm" aria-label="Payment"><option value="">All payments</option>${['UPI','Cash','Card','Credit'].map(m=>`<option ${ipay===m?'selected':''}>${m}</option>`).join('')}</select></div><div class="scroll"><table class="tbl" id="itbl"></table></div></div>`;
 const draw=()=>{const l=DB.inv.filter(i=>(!ipay||i.pay===ipay)&&(!iq||(i.no+' '+i.cust).toLowerCase().includes(iq.toLowerCase())));
  $('#itbl').innerHTML=`<tr><th>Bill</th><th>Date</th><th>Customer</th><th>Items</th><th>Paid by</th><th class="n">Amount</th></tr>`+(l.length?l.map(i=>`<tr class="click" data-inv="${i.no}"><td><b>${i.no}</b></td><td>${new Date(i.date).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</td><td>${esc(i.cust)}</td><td>${i.items.reduce((a,t)=>a+t.q,0)}</td><td><span class="tag ${i.pay==='Credit'?'y':'g'}">${i.pay}</span></td><td class="n"><b>${inr(i.total)}</b></td></tr>`).join(''):'<tr><td colspan="6" class="empty">No invoices match.</td></tr>')};
 draw();$('#iqs').oninput=e=>{iq=e.target.value;draw()};$('#ipm').onchange=e=>{ipay=e.target.value;draw()}};
/* products */
const pgProd=()=>{main.innerHTML=topbar('Products and stock',`<button class="btn pri" type="button" id="addp">+ Add product</button>`)+`<div class="card"><div class="scroll"><table class="tbl"><tr><th></th><th>Product</th><th>SKU</th><th>Category</th><th class="n">Price</th><th>Stock by size</th><th>Status</th></tr>${DB.p.map((p,pi)=>`<tr><td><img alt="" src="${U(p.img,90)}" style="width:40px;height:52px;border-radius:8px;object-fit:cover"></td><td><b>${esc(p.name)}</b></td><td>${p.sku}</td><td>${p.cat}</td><td class="n">${inr(p.price)}</td><td>${Object.entries(p.stock).map(([s,q])=>`<span class="stk" style="display:inline-flex;margin:2px 8px 2px 0"><small class="mute">${s}</small><button type="button" data-sd="${pi}|${s}" aria-label="Reduce ${s}">−</button><b>${q}</b><button type="button" data-su="${pi}|${s}" aria-label="Add ${s}">+</button></span>`).join('')}</td><td>${stockOf(p)===0?'<span class="tag r">Out</span>':stockOf(p)<=4?'<span class="tag y">Low</span>':'<span class="tag g">OK</span>'}</td></tr>`).join('')}</table></div></div>`;
 $('#addp').onclick=()=>{$('#mbody').innerHTML=`<div class="card"><h3>Add product</h3><form id="pf" novalidate><div class="f"><label for="pn">Name</label><input id="pn" placeholder="e.g. Silk dupatta"></div><div class="two"><div class="f"><label for="pcat">Category</label><select id="pcat">${[...new Set(DB.p.map(p=>p.cat))].map(c=>`<option>${c}</option>`).join('')}</select></div><div class="f"><label for="pp">Price ₹</label><input id="pp" type="number" min="1"></div></div><div class="two"><div class="f"><label for="pq">Opening stock</label><input id="pq" type="number" min="0" value="5"></div><div class="f"><label for="ph">HSN</label><input id="ph" value="6204"></div></div><p class="mute" id="pgst" style="font-size:13px"></p><div class="acts"><button class="btn ghost" type="button" data-close>Cancel</button><button class="btn pri" type="submit">Save product</button></div></form></div>`;$('#modal').classList.add('on');
  $('#pp').oninput=()=>$('#pgst').textContent=+$('#pp').value?`GST will be ${gstRate(+$('#pp').value)}% at this price.`:'';
  $('#pf').onsubmit=e=>{e.preventDefault();const n=$('#pn').value.trim(),p=+$('#pp').value;if(!n||!p){toast('Add a name and price');return}DB.p.unshift({sku:'VC-N'+String(DB.p.length+1).padStart(2,'0'),name:n,cat:$('#pcat').value,price:p,hsn:$('#ph').value,img:DB.p.find(x=>x.cat===$('#pcat').value).img,stock:{Free:+$('#pq').value||0}});save();$('#modal').classList.remove('on');toast(n+' added');pgProd()}}};
document.addEventListener('click',e=>{const u=e.target.closest('[data-su]'),d=e.target.closest('[data-sd]');if(!u&&!d)return;const [pi,s]=(u||d).dataset[u?'su':'sd'].split('|');const p=DB.p[+pi];p.stock[s]=Math.max(0,p.stock[s]+(u?1:-1));save();pgProd()});
/* customers */
const openCustForm=after=>{$('#mbody').innerHTML=`<div class="card" style="max-width:480px"><h3>New customer</h3><form id="cf" novalidate><div class="f"><label for="cn">Name</label><input id="cn"></div><div class="f"><label for="cp">Mobile</label><input id="cp" inputmode="numeric" maxlength="10"></div><div class="f"><label for="cb">Birthday (optional)</label><input id="cb" type="date"></div><div class="acts"><button class="btn ghost" type="button" data-close>Cancel</button><button class="btn pri" type="submit">Save</button></div></form></div>`;$('#modal').classList.add('on');
 $('#cf').onsubmit=e=>{e.preventDefault();const n=$('#cn').value.trim(),p=$('#cp').value.trim();if(!n||!/^\d{10}$/.test(p)){toast('Enter a name and 10-digit mobile');return}if(DB.c.some(c=>c.phone===p)){toast('This number is already saved');return}DB.c.unshift({name:n,phone:p,points:0,tier:'Basic',visits:0,spend:0});save();cust=p;$('#modal').classList.remove('on');toast(n+' added');after&&after()}};
const pgCust=()=>{main.innerHTML=topbar('Customers',`<button class="btn pri" type="button" id="addc">+ Add customer</button>`)+`<div class="card"><div class="scroll"><table class="tbl"><tr><th>Name</th><th>Mobile</th><th>Tier</th><th class="n">Visits</th><th class="n">Total spend</th><th class="n">Points</th><th></th></tr>${DB.c.map((c,i)=>`<tr class="click" data-cust="${i}"><td><b>${esc(c.name)}</b></td><td>${c.phone}</td><td><span class="tag ${c.tier==='Gold'?'y':c.tier==='Silver'?'':'g'}">${c.tier}</span></td><td class="n">${c.visits}</td><td class="n">${inr(c.spend)}</td><td class="n">${c.points}</td><td><a class="btn sm ghost" target="_blank" rel="noopener" href="https://wa.me/91${c.phone}?text=${encodeURIComponent('Namaste '+c.name+'! You have '+c.points+' loyalty points at '+DB.shop.name+'. New festive collection is here.')}">WhatsApp</a></td></tr>`).join('')}</table></div></div>`;
 $('#addc').onclick=()=>openCustForm(pgCust)};
document.addEventListener('click',e=>{const r=e.target.closest('[data-cust]');if(!r||e.target.closest('a'))return;const c=DB.c[+r.dataset.cust];const l=DB.inv.filter(i=>i.phone===c.phone);
 $('#mbody').innerHTML=`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><h3 style="margin:0">${esc(c.name)}</h3><button class="btn sm ghost" type="button" data-close>Close</button></div><p class="mute">${c.phone} · ${c.tier} member · 💎 ${c.points} points</p><table class="tbl"><tr><th>Bill</th><th>Date</th><th class="n">Amount</th></tr>${l.length?l.map(i=>`<tr class="click" data-inv="${i.no}"><td>${i.no}</td><td>${new Date(i.date).toLocaleDateString('en-IN')}</td><td class="n">${inr(i.total)}</td></tr>`).join(''):'<tr><td colspan="3" class="mute">No bills yet.</td></tr>'}</table></div>`;$('#modal').classList.add('on')});
/* reports */
const pgRep=()=>{const m=DB.inv,bycat={},bypay={};let tx=0,g=0;m.forEach(i=>{tx+=i.taxable;g+=i.gst;bypay[i.pay]=(bypay[i.pay]||0)+i.total;i.items.forEach(t=>bycat[t.cat]=(bycat[t.cat]||0)+t.price*t.q*(1-(i.disc||0)/100))});
 const mc=Math.max(...Object.values(bycat),1),tp=Object.values(bypay).reduce((a,b)=>a+b,0)||1;
 main.innerHTML=topbar('Reports',`<button class="btn sm" type="button" data-toast="Excel file downloads here on the real software">Export to Excel</button>`)+`<div class="kpis"><div class="kpi"><span>Total sales</span><b>${inr(tx+g)}</b><small>${m.length} bills</small></div><div class="kpi"><span>Taxable value</span><b>${inr(tx)}</b><small>before GST</small></div><div class="kpi"><span>CGST</span><b>${inr(g/2)}</b><small>to pay</small></div><div class="kpi"><span>SGST</span><b>${inr(g/2)}</b><small>to pay</small></div></div>
 <div class="g2"><div class="card"><h3>Sales by category</h3>${Object.entries(bycat).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="bar"><span>${k}</span><i><b style="width:${v/mc*100}%"></b></i><span>${inr(v)}</span></div>`).join('')}</div>
 <div class="card"><h3>Payment modes</h3>${Object.entries(bypay).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="bar"><span>${k}</span><i><b style="width:${v/tp*100}%;background:linear-gradient(90deg,#1f9d6b,#34c48b)"></b></i><span>${Math.round(v/tp*100)}%</span></div>`).join('')}<p class="mute" style="font-size:13px;margin-top:10px">GST summary is ready to share with your CA for GSTR-1 filing.</p></div></div>`};
/* settings */
const pgSet=()=>{const s=DB.shop;main.innerHTML=topbar('Settings')+`<div class="g2"><form class="card" id="sf" novalidate><h3>Shop details on invoices</h3><div class="f"><label for="s1">Shop name</label><input id="s1" value="${esc(s.name)}"></div><div class="f"><label for="s2">GSTIN</label><input id="s2" value="${esc(s.gstin)}" maxlength="15"></div><div class="f"><label for="s3">Address</label><input id="s3" value="${esc(s.addr)}"></div><div class="two"><div class="f"><label for="s4">Phone</label><input id="s4" value="${esc(s.phone)}"></div><div class="f"><label for="s5">Invoice prefix</label><input id="s5" value="${esc(s.prefix)}" maxlength="6"></div></div><button class="btn pri" type="submit">Save changes</button></form>
 <div class="card"><h3>Demo data</h3><p class="mute">Everything you do in this demo is saved only in this browser. Reset to start fresh with sample data.</p><button class="btn" type="button" id="rst">Reset demo data</button></div></div>`;
 $('#sf').onsubmit=e=>{e.preventDefault();if(!$('#s1').value.trim()){toast('Shop name cannot be empty');return}Object.assign(DB.shop,{name:$('#s1').value.trim(),gstin:$('#s2').value.trim().toUpperCase(),addr:$('#s3').value.trim(),phone:$('#s4').value.trim(),prefix:$('#s5').value.trim()||'VC-'});save();$('#sname').textContent=DB.shop.name;$('#sgst').textContent='GSTIN '+DB.shop.gstin;toast('Settings saved')};
 $('#rst').onclick=()=>{reset();cart=[];saveCart();$('#sname').textContent=DB.shop.name;toast('Demo data reset');pgSet()}};
$('#sname').textContent=DB.shop.name;$('#sgst').textContent='GSTIN '+DB.shop.gstin;
/* router */
const PAGES={dashboard:[pgDash,'Dashboard'],pos:[pgPos,'New bill'],invoices:[pgInv,'Invoices'],products:[pgProd,'Products'],customers:[pgCust,'Customers'],reports:[pgRep,'Reports'],settings:[pgSet,'Settings']};
const route=()=>{const h=location.hash.slice(1);const m=h.match(/^app-(\w+)$/);
 $('#modal').classList.remove('on');$('#app').classList.remove('open');
 if(m&&PAGES[m[1]]){$$('[data-view]').forEach(s=>s.classList.toggle('show',s.dataset.view==='app'));$$('[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav===m[1]));PAGES[m[1]][0]();document.title=PAGES[m[1]][1]+' · Hisaab Pro'}
 else{$$('[data-view]').forEach(s=>s.classList.toggle('show',s.dataset.view==='home'));document.title=$('[data-view="home"]').dataset.title;
  if(['features','who','plans','faq'].includes(h)){requestAnimationFrame(()=>{const el=document.getElementById(h);if(el)window.scrollTo(0,el.getBoundingClientRect().top+scrollY-70)});return}}
 window.scrollTo(0,0)};
document.addEventListener('click',e=>{if(e.target.closest('[data-menu]'))$('#app').classList.toggle('open');else if($('#app').classList.contains('open')&&!e.target.closest('#side'))$('#app').classList.remove('open');
 const t=e.target.closest('[data-toast]');if(t){e.preventDefault();toast(t.dataset.toast)}});
addEventListener('hashchange',route);route();
}
