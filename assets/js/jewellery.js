{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const U=(id,w)=>`../assets/img/demos/${id}-${(w||600)>420?'l':'s'}.webp`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)};
const loadImgs=r=>r.querySelectorAll('img[data-u]').forEach(i=>{i.src=U(i.dataset.u,i.dataset.w);i.loading='lazy';i.removeAttribute('data-u')});
const ld=k=>{try{return JSON.parse(localStorage.getItem('sw-'+k))}catch(e){return null}},sv=(k,v)=>{try{localStorage.setItem('sw-'+k,JSON.stringify(v))}catch(e){}};
const RATE={'24K':7850,'22K':7200,'18K':5890,'Silver':95};
$('#ticker').innerHTML=[0,1].map(()=>Object.entries(RATE).map(([k,v])=>`<span>${k==='Silver'?'Silver':k+' gold'}<b>${inr(v)}/g</b></span>`).join('')+'<span>Sample rates · Free insured delivery · Lifetime exchange</span>').join('');
/* products: id,name,cat,metal(purity),weight,making%,stone value,photos,tag,bridal */
const P=[
 [1,'Rani bridal necklace set','Necklaces','22K',68.4,14,0,['1722410180687-b05b50922362'],'Bestseller',1],
 [2,'Beaded gold necklace','Necklaces','22K',24.2,12,0,['1611591437281-460bfbe1220a'],'',1],
 [3,'Solitaire engagement ring','Rings','18K',4.2,15,120000,['1605100804763-247f67b3557e'],'Certified',0],
 [4,'Classic gold band','Rings','22K',5.4,10,0,['1598560917807-1bae44bd2be8'],'',0],
 [5,'Trio stacking rings','Rings','18K',6.0,14,22000,['1543294001-f7cd5d7fb516'],'New',0],
 [6,'Rose gold pink stone ring','Rings','18K',3.8,14,9500,['1603561591411-07134e71a2a9'],'',0],
 [7,'Twisted gold hoops','Earrings','22K',8.6,12,0,['1617038220319-276d3cfab638'],'New',1],
 [8,'Sapphire drop earrings','Earrings','18K',5.6,15,18000,['1535632066927-ab7c9ab60908'],'',0],
 [9,'Pearl studs','Earrings','18K',2.4,12,6500,['1590166223826-12dee1677420'],'',0],
 [10,'Diamond studs','Earrings','18K',2.2,15,42000,['1787520309842-6a8e4b7cdd7f'],'Certified',0],
 [11,'Heart diamond pendant','Pendants','18K',3.1,15,38000,['1605100804567-1ffe942b5cd6'],'',0],
 [12,'Oval locket chain','Pendants','22K',9.8,11,0,['1783541507490-edb026e2a961'],'',0],
 [13,'Gold link bracelet','Bracelets','22K',14.5,11,0,['1602173574767-37ac01994b2a'],'',0],
 [14,'Twin gold bangles','Bangles','22K',32.0,13,0,['1690175867343-2af70ea57537'],'Bestseller',1]
];
const byId=Object.fromEntries(P.map(p=>[p[0],p]));
const brk=p=>{const g=p[4]*RATE[p[3]],mk=g*p[5]/100,st=p[6],gst=(g+mk+st)*.03;return{g,mk,st,gst,tot:g+mk+st+gst}};
const price=p=>brk(p).tot;
let wish=new Set(ld('wish')||[]),bag=ld('bag')||[];
const sync=()=>{sv('wish',[...wish]);sv('bag',bag);$('#wc').textContent=wish.size;$('#bc').textContent=bag.length;$$('.heart').forEach(h=>{const on=wish.has(+h.dataset.w);h.setAttribute('aria-pressed',on);h.textContent=on?'♥':'♡'})};
const card=p=>`<article class="card tilt"><a class="pic" href="#product-${p[0]}">${p[8]?`<span class="flag">${p[8]}</span>`:''}<img alt="${esc(p[1])}" data-u="${p[7][0]}" data-w="500"></a><button type="button" class="heart" data-w="${p[0]}" aria-label="Save ${esc(p[1])} to wishlist">♡</button><div class="txt"><h3><a href="#product-${p[0]}">${esc(p[1])}</a></h3><small>${p[3]} ${p[3]==='Silver'?'':'gold'} · ${p[4]} g${p[6]?' · with stones':''}</small><div class="row"><span class="price">${inr(price(p))}</span><button class="btn sm" type="button" data-add="${p[0]}">Add</button></div></div></article>`;
const fill=(sel,list)=>{const el=$(sel);el.innerHTML=list.length?list.map(card).join(''):'<p class="empty">Nothing here yet.</p>';loadImgs(el);sync()};
/* home */
const CAR=[[1,'Bridal sets'],[3,'Solitaires'],[7,'Hoops'],[14,'Bangles'],[11,'Pendants'],[10,'Diamond studs'],[13,'Bracelets'],[2,'Necklaces']];
const n=CAR.length,rad=Math.round(230/2/Math.tan(Math.PI/n))+40;
$('#carousel').innerHTML=CAR.map(([id,c],i)=>`<figure style="transform:rotateY(${i*360/n}deg) translateZ(${rad}px)"><img alt="${c}" src="${U(byId[id][7][0],400)}"><figcaption>${c}</figcaption></figure>`).join('');
const CATS=[['Necklaces','1722410180687-b05b50922362'],['Rings','1598560917807-1bae44bd2be8'],['Earrings','1617038220319-276d3cfab638'],['Pendants','1605100804567-1ffe942b5cd6'],['Bangles','1690175867343-2af70ea57537'],['Bracelets','1602173574767-37ac01994b2a']];
$('#cats').innerHTML=CATS.map(([c,u])=>`<a class="cat" href="#shop" data-setcat="${c}"><div class="c"><img alt="${c}" data-u="${u}" data-w="300"></div><span>${c}</span></a>`).join('');
/* shop */
const METALS=['22K','18K'];let fc=new Set(),fm=new Set();
$('#fcat').innerHTML=[...new Set(P.map(p=>p[2]))].map(c=>`<label><input type="checkbox" value="${c}" data-fc> ${c}</label>`).join('');
$('#fmet').innerHTML=METALS.map(m=>`<label><input type="checkbox" value="${m}" data-fm> ${m} gold</label>`).join('');
const drawShop=()=>{const q=$('#q').value.trim().toLowerCase(),mx=+$('#price').value;$('#pmax').textContent=inr(mx);
 let l=P.filter(p=>(!fc.size||fc.has(p[2]))&&(!fm.size||fm.has(p[3]))&&price(p)<=mx&&(!q||(p[1]+' '+p[2]).toLowerCase().includes(q)));
 const s=$('#sort').value;if(s==='lo')l.sort((a,b)=>price(a)-price(b));if(s==='hi')l.sort((a,b)=>price(b)-price(a));if(s==='wt')l.sort((a,b)=>b[4]-a[4]);
 $('#count').textContent=`${l.length} of ${P.length} pieces`;fill('#sgrid',l);if(!l.length)$('#sgrid').innerHTML='<p class="empty">No pieces match. <button class="btn sm" type="button" id="clear2">Clear filters</button></p>'};
$('#filters').addEventListener('change',e=>{if(e.target.matches('[data-fc]'))e.target.checked?fc.add(e.target.value):fc.delete(e.target.value);if(e.target.matches('[data-fm]'))e.target.checked?fm.add(e.target.value):fm.delete(e.target.value);drawShop()});
$('#price').oninput=drawShop;$('#q').oninput=drawShop;$('#sort').onchange=drawShop;
const clearF=()=>{fc.clear();fm.clear();$$('[data-fc],[data-fm]').forEach(i=>i.checked=false);$('#price').value=600000;$('#q').value='';drawShop()};
$('#clear').onclick=clearF;
$('#ftog').onclick=()=>$('#filters').classList.toggle('open');
/* product page */
let cur=null,size='12',img=0;
const drawPDP=id=>{const p=byId[id];if(!p){location.hash='#shop';return}cur=p;img=0;const b=brk(p);document.title=p[1]+' · Swarnika Jewellers';
 const rel=P.filter(x=>x[2]===p[2]&&x[0]!==p[0]).slice(0,4);
 $('#pdp').innerHTML=`<button class="back" type="button" id="back">← Back</button><div class="crumb"><a href="#home">Home</a> / <a href="#shop">Shop</a> / ${p[2]}</div>
 <div class="pdp"><div><div class="zoom" id="zoom"><img id="zimg" alt="${esc(p[1])}" src="${U(p[7][0],1100)}"></div>${p[7].length>1?`<div class="thumbs" id="thumbs">${p[7].map((u,i)=>`<button type="button" data-t="${i}" aria-pressed="${i===0}"><img alt="" src="${U(u,160)}"></button>`).join('')}</div>`:''}</div>
 <div><span class="eye">${p[2]}${p[8]?' · '+p[8]:''}</span><h1 style="font-size:clamp(36px,4vw,54px)">${esc(p[1])}</h1><div class="price" style="font-size:34px;margin:12px 0">${inr(b.tot)}</div><p class="mute" style="font-size:14px">Price based on today's ${p[3]} gold rate of ${inr(RATE[p[3]])}/g. Includes making charges and 3% GST.</p>
 ${p[2]==='Rings'?`<span class="l">Ring size</span><div class="sizes" id="sizes">${['10','11','12','13','14','15','16'].map(s=>`<button type="button" data-s="${s}" aria-pressed="${s===size}">${s}</button>`).join('')}</div>`:p[2]==='Bangles'?`<span class="l">Bangle size</span><div class="sizes" id="sizes">${['2.2','2.4','2.6','2.8'].map(s=>`<button type="button" data-s="${s}" aria-pressed="${s==='2.4'}">${s}</button>`).join('')}</div>`:''}
 <div class="acts" style="margin:8px 0 6px"><button class="btn solid" type="button" data-add="${p[0]}">Add to bag</button><button class="btn heart" style="position:static;border-radius:0;width:auto;height:auto;min-height:50px;padding:0 20px" type="button" data-w="${p[0]}">♡</button><a class="btn" href="https://wa.me/918127680316?text=${encodeURIComponent('Hello, I am interested in '+p[1])}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>
 <div class="f" style="margin-top:14px"><span class="l">Check delivery</span><div class="pin"><input id="pin" inputmode="numeric" maxlength="6" placeholder="Enter pincode"><button class="btn sm" type="button" id="pinb">Check</button></div><p class="mute" id="pinr" style="font-size:14px;margin-top:6px"></p></div>
 <h3 style="margin-top:14px">Price breakup</h3><table class="spec"><tr><td>Gold (${p[3]}, ${p[4]} g × ${inr(RATE[p[3]])})</td><td>${inr(b.g)}</td></tr><tr><td>Making charges (${p[5]}%)</td><td>${inr(b.mk)}</td></tr>${b.st?`<tr><td>Diamonds and stones</td><td>${inr(b.st)}</td></tr>`:''}<tr><td>GST (3%)</td><td>${inr(b.gst)}</td></tr><tr class="t"><td>Total</td><td>${inr(b.tot)}</td></tr></table>
 <details><summary>Product details</summary><p>Purity ${p[3]} · Gross weight ${p[4]} g · BIS hallmarked with HUID · ${p[6]?'Stones certified by an independent lab · ':''}Free insured delivery in 5 to 7 days · 15-day returns</p></details></div></div>
 ${rel.length?`<h2 style="margin:56px 0 24px">You may also <em>like</em></h2><div class="grid" id="rel"></div>`:''}`;
 if(rel.length)fill('#rel',rel);sync();
 $('#back').onclick=()=>history.length>1?history.back():location.hash='#shop';
 const z=$('#zoom'),zi=$('#zimg');z.onmousemove=e=>{const r=z.getBoundingClientRect();zi.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;zi.style.transform='scale(2)'};z.onmouseleave=()=>zi.style.transform='';
 const th=$('#thumbs');if(th)th.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;img=+b.dataset.t;zi.src=U(p[7][img],1100);$$('#thumbs button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
 const sz=$('#sizes');if(sz)sz.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;size=b.dataset.s;$$('#sizes button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
 $('#pinb').onclick=()=>{const v=$('#pin').value.trim();$('#pinr').textContent=/^\d{6}$/.test(v)?`Delivery to ${v} by ${new Date(Date.now()+6*864e5).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}. Free and insured.`:'Please enter a 6-digit pincode.'};
};
/* bag */
let step=1;
const drawCart=()=>{const w=$('#cartw');const items=bag.map((k,i)=>[byId[k],i]).filter(([p])=>p);
 if(!items.length){w.innerHTML=`<div class="box" style="text-align:center;padding:50px 20px"><h2>Your bag is empty</h2><p class="mute" style="margin:12px 0 22px">Explore our collections and add a piece you love.</p><a class="btn solid" href="#shop">Start shopping</a></div>`;return}
 const s=items.reduce((a,[p])=>a+price(p),0);
 w.innerHTML=`<div class="steps3"><span class="${step>=1?'on':''}">1 · Bag</span><span class="${step>=2?'on':''}">2 · Details</span><span class="${step>=3?'on':''}">3 · Payment</span></div><div class="cartg"><div class="box">${items.map(([p,i])=>`<div class="ci"><img alt="" src="${U(p[7][0],200)}"><div><a href="#product-${p[0]}" style="text-decoration:none"><b style="font:500 21px 'Cormorant Garamond',serif">${esc(p[1])}</b></a><div class="mute" style="font-size:14px">${p[3]} · ${p[4]} g</div><button class="rm" type="button" data-rm="${i}">Remove</button></div><b class="price">${inr(price(p))}</b></div>`).join('')}</div>
 <div class="box"><div class="sum"><div><span>Items (${items.length})</span><span>${inr(s)}</span></div><div><span>Insured delivery</span><span>Free</span></div><div class="g"><span>Total</span><span>${inr(s)}</span></div></div><p class="mute" style="font-size:13px">Prices include 3% GST.</p>
 ${step===1?`<button class="btn solid" style="width:100%" type="button" id="go2">Continue</button>`:step===2?`<form id="df" novalidate><div class="f"><label class="l" for="dn">Full name</label><input id="dn" autocomplete="name"></div><div class="two"><div class="f"><label class="l" for="dp">Phone</label><input id="dp" type="tel"></div><div class="f"><label class="l" for="dpin">Pincode</label><input id="dpin" inputmode="numeric" maxlength="6"></div></div><div class="f"><label class="l" for="da">Address</label><textarea id="da" rows="2"></textarea></div><p class="err" id="derr" hidden></p><button class="btn solid" style="width:100%" type="submit">Continue to payment</button></form>`:`<div class="pays"><label><input type="radio" name="pm" value="UPI" checked> UPI</label><label><input type="radio" name="pm" value="Card"> Card</label><label><input type="radio" name="pm" value="No-cost EMI"> No-cost EMI</label><label><input type="radio" name="pm" value="Net banking"> Net banking</label></div><button class="btn solid" style="width:100%" type="button" id="pay">Pay ${inr(s)}</button><button class="back" type="button" id="b2">← Edit details</button>`}</div></div>`;
 w.onclick=e=>{const r=e.target.closest('[data-rm]');if(r){bag.splice(+r.dataset.rm,1);sync();drawCart()}};
 const g2=$('#go2');if(g2)g2.onclick=()=>{step=2;drawCart()};
 const df=$('#df');if(df)df.onsubmit=e=>{e.preventDefault();if(!$('#dn').value.trim()||!$('#dp').value.trim()||!/^\d{6}$/.test($('#dpin').value.trim())||!$('#da').value.trim()){$('#derr').textContent='Please fill in all fields with a 6-digit pincode.';$('#derr').hidden=false;return}step=3;drawCart()};
 const b2=$('#b2');if(b2)b2.onclick=()=>{step=2;drawCart()};
 const pay=$('#pay');if(pay)pay.onclick=()=>{const m=document.querySelector('[name=pm]:checked').value,id='SW'+String(Date.now()).slice(-7);bag=[];step=1;sync();w.innerHTML=`<div class="box" style="max-width:700px;margin:0 auto;text-align:center"><div style="font-size:50px">✨</div><h2>Thank you for your order</h2><p class="mute" style="margin-top:12px">Order <b style="color:var(--gold2)">${id}</b> · ${inr(s)} · paid by ${m}.<br>Your jewellery would be hallmarked, insured and delivered in 5 to 7 days.<br>This is a demo, so no payment was taken.</p><a class="btn solid" href="#shop" style="margin-top:12px">Continue shopping</a></div>`};
};
/* clicks */
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-add]'),h=e.target.closest('[data-w]'),sc=e.target.closest('[data-setcat]'),t=e.target.closest('[data-toast]');
 if(a){bag.push(+a.dataset.add);sync();toast(byId[+a.dataset.add][1]+' added to your bag')}
 if(h){const id=+h.dataset.w;wish.has(id)?(wish.delete(id),toast('Removed from wishlist')):(wish.add(id),toast('Saved to wishlist'));sync();if(location.hash==='#wishlist')fill('#wgrid',P.filter(p=>wish.has(p[0])))}
 if(sc){clearF();fc.add(sc.dataset.setcat);$$('[data-fc]').forEach(i=>i.checked=i.value===sc.dataset.setcat)}
 if(e.target.id==='clear2')clearF();
 if(t){e.preventDefault();toast(t.dataset.toast)}});
/* gold rate */
$('#rdate').textContent='Sample rates for '+new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
$('#rates').innerHTML=Object.entries(RATE).map(([k,v])=>`<div class="rate"><small>${k==='Silver'?'Silver (per gram)':k+' gold (per gram)'}</small><b>${inr(v)}</b><span class="up">▲ ${inr(v*.004)} today</span><div class="mute" style="font-size:13px;margin-top:4px">10 g: ${inr(v*10)}</div></div>`).join('');
const calc=()=>{const pur=$('#cpur').value,wt=Math.max(0,+$('#cwt').value||0),mk=+$('#cmk').value;$('#cmkv').textContent=mk+'%';const g=wt*RATE[pur],m=g*mk/100,gst=(g+m)*.03;
 $('#cbrk').innerHTML=`<tr><td>Gold value (${wt} g × ${inr(RATE[pur])})</td><td>${inr(g)}</td></tr><tr><td>Making (${mk}%)</td><td>${inr(m)}</td></tr><tr><td>GST (3%)</td><td>${inr(gst)}</td></tr><tr class="t"><td>Estimated price</td><td>${inr(g+m+gst)}</td></tr>`};
['cpur','cwt','cmk'].forEach(i=>$('#'+i).addEventListener('input',calc));calc();
const TR=[7080,7105,7090,7130,7150,7120,7160,7175,7170,7200],mn=7000,mxr=7250;
$('#chart').innerHTML=TR.map(v=>`<i style="height:${(v-mn)/(mxr-mn)*100}%" title="${inr(v)}"></i>`).join('');
/* forms */
const pad=x=>String(x).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;const tm=new Date(Date.now()+864e5);$('#ad').value=iso(tm);$('#ad').min=iso(new Date());
$('#cfile').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=$('#cprev');im.src=URL.createObjectURL(f);im.hidden=false};
const form=(id,req,ok,msg)=>{$('#'+id).onsubmit=e=>{e.preventDefault();if(req.some(r=>!$('#'+r).value.trim())){$('#'+id+' .err').textContent='Please add your name and phone number.';$('#'+id+' .err').hidden=false;return}$('#'+id+' .err').hidden=true;$('#'+ok).innerHTML=`<div class="ok">${msg()}</div>`}};
form('cform',['cname','cph'],'cok',()=>`Thank you, ${esc($('#cname').value)}. A designer would send you a sketch within 48 hours. (Demo, nothing was sent.)`);
form('aform',['an','ap'],'aok',()=>`Confirmed: ${document.querySelector('[name=am]:checked').value} at ${$('#ast').value} on ${new Date($('#ad').value+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'long'})} at ${$('#at').value}. (Demo, no booking was made.)`);
/* stores */
$('#storelist').innerHTML=[['Johari Bazaar','12 Johari Bazaar, Old City','11:00 to 20:30','1764512680324-048f158cab2b'],['City Centre Mall','Shop 14, Ground Floor, City Centre Mall','11:00 to 21:30','1775021723698-b9afeaa084d1'],['MG Road','45 MG Road, near Metro Gate 2','10:30 to 20:30','1689560025810-4599bc195814']].map(([n,a,h,u])=>`<div class="store"><img alt="${n} store" data-u="${u}" data-w="600"><div><h3>${n}</h3><p class="mute" style="margin:6px 0">${a} (sample)<br>Open ${h}, all days</p><div class="acts"><a class="btn sm" href="https://www.google.com/maps/search/?api=1&query=jewellery" target="_blank" rel="noopener">Directions</a><a class="btn sm" href="#appointment">Book visit</a></div></div></div>`).join('');
/* tilt */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(hover:hover)').matches){
 document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.tilt');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*9}deg) rotateX(${-y*9}deg)`});
 document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.tilt');if(c&&!c.contains(e.relatedTarget))c.style.transform=''})}
/* router */
const nav=$('#nav'),burger=$('#burger');
burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'✕':'☰'};
const route=()=>{let h=location.hash.slice(1),v=h,arg=null;const m=h.match(/^product-(\d+)$/);if(m){v='product';arg=+m[1]}
 if(!$(`[data-view="${v}"]`))v='home';
 $$('[data-view]').forEach(s=>s.classList.toggle('show',s.dataset.view===v));
 $$('#links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+v));
 const sec=$(`[data-view="${v}"]`);document.title=sec.dataset.title;loadImgs(sec);
 if(v==='home')fill('#newin',P.filter(p=>p[8]).slice(0,4));
 if(v==='shop')drawShop();if(v==='bridal')fill('#bgrid',P.filter(p=>p[9]));if(v==='wishlist'){const l=P.filter(p=>wish.has(p[0]));fill('#wgrid',l);if(!l.length)$('#wgrid').innerHTML='<p class="empty">Tap ♡ on any piece to save it here. <a class="btn sm" href="#shop">Browse jewellery</a></p>'}
 if(v==='cart'){step=1;drawCart()}if(v==='product')drawPDP(arg);
 nav.classList.remove('open');burger.textContent='☰';$('#filters').classList.remove('open');
 window.scrollTo(0,0);sync()};
addEventListener('hashchange',route);route();
}
