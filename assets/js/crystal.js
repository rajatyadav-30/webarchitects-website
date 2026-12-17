/* 3D crystal cluster with prism light; SVG stays as fallback */
{
const box=document.getElementById('stage');let T=window.THREE;
const tex=(w,h,paint)=>{const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
/* phones and tablets: a pre-rendered looping animation, played by the browser with no script work */
const playLoop=()=>{
 const im=new Image();im.className='loop';im.alt='';im.decoding='async';im.setAttribute('aria-hidden','true');
 const wrap=document.createElement('div');wrap.className='dustwrap';wrap.setAttribute('aria-hidden','true');
 for(let i=0;i<14;i++){const d=document.createElement('i');d.style.left=(5+Math.random()*90)+'%';d.style.top=(35+Math.random()*55)+'%';d.style.animationDelay=(-Math.random()*9)+'s';d.style.animationDuration=(8+Math.random()*5)+'s';const z=2+Math.random()*2.5;d.style.width=d.style.height=z+'px';wrap.appendChild(d)}
 const still=new Image();still.className='loop';still.alt='';still.setAttribute('aria-hidden','true');still.src='assets/crystal/f000.webp?v=3';
 box.append(still,wrap);
 new IntersectionObserver(e=>document.documentElement.classList.toggle('hero-off',!e[0].isIntersecting)).observe(box);still.decode().catch(()=>{}).then(()=>box.classList.add('live','frames'));
 /* the moving loop is a large file: fetch it only after the page has loaded, and skip it on slow or metered connections and for reduced motion (the still frame stays) */
 const cn=navigator.connection||{};
 if(cn.saveData||/(^|-)(2g|3g)$/.test(cn.effectiveType||'')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const later=f=>document.readyState==='complete'?setTimeout(f,400):addEventListener('load',()=>setTimeout(f,400),{once:true});
 later(()=>{im.src='assets/crystal/loop.webp?v=3';im.decode().catch(()=>{}).then(()=>{box.insertBefore(im,still.nextSibling);requestAnimationFrame(()=>{im.classList.add('on');setTimeout(()=>still.remove(),900)})})});
};
const go=()=>{
 const r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});if(!r.getContext())return;
 r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.95;
 box.appendChild(r.domElement);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,100);
 /* studio environment with a rainbow strip for prism reflections */
 const pm=new T.PMREMGenerator(r),env=new T.Scene();
 env.add(new T.Mesh(new T.SphereGeometry(30,32,16),new T.MeshBasicMaterial({side:T.BackSide,map:tex(8,256,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#4a1a26');l.addColorStop(.5,'#12050a');l.addColorStop(1,'#050102');g.fillStyle=l;g.fillRect(0,0,w,h)})})));
 const panel=(m,x,y,z,w,h)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.lookAt(0,0,0);env.add(p)};
 const white=k=>new T.MeshBasicMaterial({color:new T.Color(0xffefd6).multiplyScalar(k),side:T.DoubleSide});
 panel(white(6),-8,9,6,3,12);panel(white(3),9,4,5,1.2,14);panel(white(2.5),0,12,-6,14,1.5);panel(white(1.5),-10,-2,-6,1,10);
 const rainbow=new T.MeshBasicMaterial({side:T.DoubleSide,map:tex(256,4,(g,w)=>{const l=g.createLinearGradient(0,0,w,0);['#7a5418','#e8956b','#f8dcc6','#c8643c','#e9a079','#a8781f','#e8956b'].forEach((c,i,a)=>l.addColorStop(i/(a.length-1),c));g.fillStyle=l;g.fillRect(0,0,w,4)})});
 rainbow.color=new T.Color(3,3,3);
 panel(rainbow,7,7,7,6,1.6);panel(rainbow,-9,3,8,1.4,5);
 scene.environment=pm.fromScene(env,.015).texture;
 const key=new T.DirectionalLight(0xffffff,.55);key.position.set(-4,8,6);scene.add(key);
 const moving=new T.PointLight(0xffd99a,1.6,12);scene.add(moving);
 /* crystal geometry: faceted hexagonal prism with a point */
 const crystalGeo=(rad,h,tip)=>{const pts=[new T.Vector2(0,-h/2),new T.Vector2(rad*.98,-h/2),new T.Vector2(rad,h/2),new T.Vector2(0,h/2+tip)];const g=new T.LatheGeometry(pts,6);g.computeVertexNormals();return g};
 const mat=new T.MeshPhysicalMaterial({color:0x3a0814,metalness:.5,roughness:.05,clearcoat:1,clearcoatRoughness:.03,reflectivity:1,envMapIntensity:1.35,flatShading:true});
 const cluster=new T.Group();scene.add(cluster);
 const spec=[[0,0,0,1,5.6,1.4,0,0,0],[-1.25,-1.6,.6,.55,2.8,.8,.05,.5,.42],[1.2,-1.8,.4,.6,3.0,.85,-.1,-.4,-.38],[-2.1,-2.3,-.4,.42,2.0,.6,.2,.9,.7],[2.0,-2.4,-.3,.45,2.1,.65,0,-.8,-.65],[-.55,-2.4,1.2,.38,1.6,.5,.5,.2,.25],[.7,-2.5,1.3,.35,1.5,.5,.6,-.3,-.2],[-.3,-2.2,-1.3,.5,2.2,.7,-.5,.1,.15],[2.8,-2.7,.6,.3,1.3,.45,.1,-1.1,-.9],[-2.9,-2.7,.5,.3,1.2,.42,.1,1.1,.95]];
 const crystals=spec.map(([x,y,z,rad,h,tip,rx,ry,rz])=>{const m=new T.Mesh(crystalGeo(rad,h,tip),mat);m.position.set(x,y+h/2,z);m.rotation.set(rx,ry*.4,rz);cluster.add(m);return m});
 crystals[0].position.y=-.5;crystals[0].rotation.set(.04,.3,-.06);
 /* floor */
 const fadeTex=tex(256,256,(g,w)=>{const l=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);l.addColorStop(0,'#fff');l.addColorStop(.55,'#888');l.addColorStop(1,'#000');g.fillStyle=l;g.fillRect(0,0,w,w)});fadeTex.encoding=T.LinearEncoding;
 const floor=new T.Mesh(new T.CircleGeometry(7,64),new T.MeshStandardMaterial({color:0x1a070d,metalness:.7,roughness:.3,envMapIntensity:.6,transparent:true,alphaMap:fadeTex,depthWrite:false}));floor.rotation.x=-Math.PI/2;floor.position.y=-3.05;scene.add(floor);
 const shadow=new T.Mesh(new T.CircleGeometry(4.5,64),new T.MeshBasicMaterial({map:tex(256,256,(g,w)=>{const l=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);l.addColorStop(0,'rgba(112,64,40,.3)');l.addColorStop(1,'rgba(112,64,40,0)');g.fillStyle=l;g.fillRect(0,0,w,w)}),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-3.04;scene.add(shadow);
 /* rainbow glints and a star sparkle */
 const streak=tex(256,64,(g,w,h)=>{const l=g.createLinearGradient(0,0,w,0);['rgba(200,100,60,0)','rgba(200,100,60,.9)','rgba(232,149,107,.95)','rgba(248,220,198,1)','rgba(232,149,107,.95)','rgba(200,100,60,.9)','rgba(150,70,35,.8)','rgba(150,70,35,0)'].forEach((c,i,a)=>l.addColorStop(i/(a.length-1),c));g.fillStyle=l;g.fillRect(0,0,w,h);const v=g.createLinearGradient(0,0,0,h);v.addColorStop(0,'rgba(0,0,0,1)');v.addColorStop(.5,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=v;g.fillRect(0,0,w,h)});
 const glints=[[.15,.8,1.05,.9,1.6],[-1.1,-.7,1.0,.5,1.1],[1.25,-.9,.95,.5,1.0],[.05,-1.6,1.25,.4,.9]].map(([x,y,z,s,len],i)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:streak,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));sp.position.set(x,y,z);sp.scale.set(len,s*.5,1);sp.material.rotation=Math.PI/2+.08;sp.userData={y,i};cluster.add(sp);return sp});
 const starT=tex(128,128,(g,w)=>{const c=w/2,l=g.createRadialGradient(c,c,0,c,c,c);l.addColorStop(0,'rgba(255,255,255,1)');l.addColorStop(.12,'rgba(255,255,255,.6)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.fillRect(0,0,w,w);g.fillStyle='rgba(255,255,255,.9)';g.fillRect(c-1,0,2,w);g.fillRect(0,c-1,w,2)});
 const star=new T.Sprite(new T.SpriteMaterial({map:starT,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));cluster.add(star);
 /* rising gold dust */
 const DN=140,dp=new Float32Array(DN*3);for(let i=0;i<DN;i++){dp[i*3]=(Math.random()-.5)*12;dp[i*3+1]=Math.random()*8-3;dp[i*3+2]=(Math.random()-.5)*6}
 const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(dp,3));
 const dust=new T.Points(dg,new T.PointsMaterial({size:.07,map:starT,color:0xf3d98b,transparent:true,opacity:.8,depthWrite:false,blending:T.AdditiveBlending}));scene.add(dust);
 const dustTick=t=>{for(let i=0;i<DN;i++){dp[i*3+1]+=.006+(i%5)*.0015;dp[i*3]+=Math.sin(t*.5+i)*.0015;if(dp[i*3+1]>5)dp[i*3+1]=-3}dg.attributes.position.needsUpdate=true};
 /* size */
 let B={y:0,s:1,z:12.5,ly:.1,cy:.9};const size=()=>{const w=box.clientWidth||1,h=box.clientHeight||1;r.setSize(w,h,false);cam.aspect=w/h;const narrow=w/h<1;B.z=narrow?17:12.5;B.cy=narrow?.6:.9;B.ly=narrow?-.3:.1;cam.position.set(0,B.cy,B.z);cam.lookAt(0,B.ly,0);cluster.position.set(narrow?0:.35,narrow?.75:-1.95,0);cluster.scale.setScalar(narrow?.46:.56);B.y=cluster.position.y;B.s=cluster.scale.x;B.n=narrow;cam.updateProjectionMatrix()};
 new ResizeObserver(size).observe(box);size();
 let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let vis=true;new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(box);
 const clk=new T.Clock();
 const frame=t=>{const p=window.__heroS||0,e=p*p*(3-2*p),zk=B.n?.35:.9;cluster.position.y=B.y+e*(B.n?-1.1:1.6);cluster.scale.setScalar(B.s*(1+e*zk));cam.position.z=B.z-e*(B.n?.8:2.5);cam.position.y=B.cy+e*(B.n?.3:.8);cam.lookAt(0,B.ly+e*(B.n?-.6:.9),0);dustTick(t);
  cluster.rotation.y+=((mx*.5+Math.sin(t*.15)*.35+e*2.6)-cluster.rotation.y)*.06;cluster.rotation.x+=((my*.12)-cluster.rotation.x)*.04;
  moving.position.set(Math.cos(t*.5)*4,1.5+Math.sin(t*.7)*2,3+Math.sin(t*.5)*2);
  glints.forEach(g=>{const u=g.userData,k=(Math.sin(t*.6+u.i*1.7)+1)/2;g.position.y=u.y+Math.sin(t*.4+u.i)*.6;g.material.opacity=.15+k*.85});
  const tip=crystals[0];star.position.set(tip.position.x-.05,tip.position.y+3.6,.55);const s=.6+Math.pow((Math.sin(t*1.3)+1)/2,4)*1.6;star.scale.set(s,s,1);star.material.rotation=t*.2;
  r.render(scene,cam)};
 frame(0);box.classList.add('live');if(still)return;
 let lastF=0;const loop=()=>{requestAnimationFrame(loop);if(!vis||document.hidden||(window.__heroS||0)>=.999&&scrollY>innerHeight*2.5)return;const t=clk.getElapsedTime();const cap=slow?1/30:0;if(cap&&t-lastF<cap)return;const a=performance.now();lastF=t;frame(t);const ms=performance.now()-a;avgMs=avgMs*.95+ms*.05;slow=avgMs>9};let slow=false,avgMs=0;loop();
};
const LITE=matchMedia('(pointer:coarse)').matches||innerWidth<820;
if(LITE)document.documentElement.classList.add('lite');
const THREE_SRC='assets/vendor/three.r128.min.js',THREE_SRI='sha512-dLxUelApnYxpLt6K2iomGngnHO83iUvZytA3YjDUCjT0HDOHKXnVYdf3hU4JjM8uEhxf9nD1/ey98U3t2vZ0qQ==';
if(box){if(LITE){playLoop();
  const hs0=document.getElementById('hstate'),sec=document.createElement('section');sec.className='stmt';sec.innerHTML='<p>'+hs0.innerHTML+'</p>';document.getElementById('top').after(sec)}
 else{const s=document.createElement('script');s.src=THREE_SRC;s.integrity=THREE_SRI;s.onload=()=>{T=window.THREE;try{go()}catch(e){box.classList.remove('live')}};document.head.appendChild(s)}}
/* scroll-driven hero, reveal, counters and extra motion */
document.documentElement.classList.add('js');
const SDA=LITE;
const LITE_SCROLL=LITE&&window.CSS&&CSS.supports('animation-timeline: view()');
const hero=document.getElementById('top'),l1=document.getElementById('l1'),l2=document.getElementById('l2'),hs=document.getElementById('hstate'),hc=document.querySelector('.hcopy'),hside=document.querySelector('.hside'),cue=document.getElementById('cue');
const reduceM=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
let target=0,cur=-1,lastY=scrollY,vel=0,mqX=0,stepP=0,fhQ=0,dirty=true;
const MOBL=matchMedia('(pointer:coarse)').matches||innerWidth<820;
const mqt=document.getElementById('mqt'),prog=document.getElementById('prog'),steps=document.querySelector('.steps'),fh=document.querySelector('footer h2'),glow=document.getElementById('glow');
if(MOBL&&mqt)mqt.classList.add('css');
const readScroll=()=>{const span=hero.offsetHeight-innerHeight;target=clamp(-hero.getBoundingClientRect().top/Math.max(1,span),0,1);
 if(steps&&!LITE_SCROLL){const r=steps.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)stepP=clamp((innerHeight*.85-r.top)/(r.height+innerHeight*.4),0,1)}
 if(fh&&!reduceM){const r=fh.getBoundingClientRect();if(r.top<innerHeight*1.2)fhQ=clamp((innerHeight-r.top)/(innerHeight*.8),0,1)}
 dirty=true};
addEventListener('scroll',()=>{readScroll()},{passive:true});addEventListener('resize',readScroll);readScroll();
const applyHero=p=>{if(SDA)return;const vw=innerWidth/100,nar=innerWidth<700,d=nar?28:38;l1.style.translate=`${-p*d*vw}px 0`;l2.style.translate=`${p*d*vw}px 0`;l1.style.opacity=l2.style.opacity=Math.max(0,1-p*1.6);
 hc.style.opacity=Math.max(0,1-p*3);hc.style.translate=`0 ${-p*80}px`;if(hside)hside.style.opacity=Math.max(0,1-p*3);cue.style.opacity=Math.max(0,1-p*6);
 const k=clamp((p-.42)*3,0,1);hs.style.opacity=k;hs.style.translate=`-50% calc(-50% + ${(1-k)*40}px)`};
let gx=innerWidth/2,gy=innerHeight/2,tx=gx,ty=gy;if(fine)addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY},{passive:true});
let lastStep=-1,lastFh=-1;
const loop=()=>{requestAnimationFrame(loop);
 const moving=Math.abs(target-cur)>.0005;
 if(moving||cur<0){cur=cur<0||MOBL||reduceM?target:cur+(target-cur)*.09;if(Math.abs(target-cur)<.0005)cur=target;window.__heroS=cur;window.__heroP=cur;if(cur<1||moving)applyHero(cur)}
 const y=scrollY;vel+=((y-lastY)-vel)*.15;lastY=y;
 if(dirty){prog.style.transform=`scaleX(${y/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;
  if(steps&&!LITE_SCROLL&&stepP!==lastStep){steps.style.setProperty('--sp',stepP);lastStep=stepP}
  if(fh&&fhQ!==lastFh){fh.style.transform=`scale(${.82+fhQ*.18})`;fh.style.opacity=.3+fhQ*.7;lastFh=fhQ}
  dirty=false}
 if(mqt&&!MOBL&&!reduceM){mqX-=(.6+Math.abs(vel)*.25)*(vel<-1?-1:1);const half=mqt.scrollWidth/2;if(mqX<-half)mqX+=half;if(mqX>0)mqX-=half;mqt.style.transform=`translateX(${mqX}px) skewX(${clamp(-vel*.25,-10,10)}deg)`}
 if(fine&&glow&&(Math.abs(tx-gx)>.5||Math.abs(ty-gy)>.5)){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;glow.style.transform=`translate(${gx}px,${gy}px)`}
};
requestAnimationFrame(loop);
/* shimmer only while visible */
const emIO=new IntersectionObserver(es=>es.forEach(en=>en.target.classList.toggle('on',en.isIntersecting)));document.querySelectorAll('em').forEach(e=>emIO.observe(e));
/* split headings into words that rise in */
const splitWords=el=>{if(el.dataset.split)return;el.dataset.split=1;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const parts=c.textContent.split(/(\s+)/);const f=document.createDocumentFragment();parts.forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(t);return}const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.textContent=t;w.append(i);f.append(w)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName==='EM'){const w=document.createElement('span');w.className='w';const i=document.createElement('span');c.replaceWith(w);i.append(c);w.append(i)}else if(c.nodeType===1)walk(c)})};walk(el);
 el.querySelectorAll('.w>span').forEach((s,i)=>s.style.transitionDelay=(i*55)+'ms')};
const RV='.stmt p,.stats div,.head,.row,.inds .ind,.pack,.step,.offer,.faq>div:first-child,#faqs details,.cinfo,#enq,footer .big,.mq';
const io2=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io2.unobserve(en.target)}}),{rootMargin:'0px 0px -10% 0px'});
const arm=()=>{document.querySelectorAll('.head h2,.offer h2,.faq h2,.cinfo h2,footer h2').forEach(splitWords);
 document.querySelectorAll(RV).forEach(el=>{if(el.classList.contains('rv'))return;const sib=[...el.parentNode.children].indexOf(el);el.classList.add('rv');el.style.transitionDelay=(sib%4)*100+'ms';io2.observe(el)})};
if(!reduceM)setTimeout(arm,50);
/* 3D tilt on cards (mouse only) */
if(fine&&!reduceM){document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card,.pack,.ind');if(!c)return;c.classList.add('tilt');const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(1000px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-4px)`;c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')});
 document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.card,.pack,.ind');if(c&&!c.contains(e.relatedTarget))c.style.transform=''})}
/* counters */
const cnt=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;cnt.unobserve(en.target);const b=en.target,m=b.textContent.match(/^(\D*)(\d+)(.*)$/);if(!m||reduceM)return;const end=+m[2],t0=performance.now();const tick=n=>{const q=Math.min(1,(n-t0)/1600),v=Math.round(end*(1-Math.pow(1-q,4)));b.textContent=m[1]+v+m[3];if(q<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.6});
document.querySelectorAll('.stats b').forEach(b=>cnt.observe(b));
/* nav border on scroll */
const nv=document.getElementById('nav');addEventListener('scroll',()=>nv.classList.toggle('scrolled',scrollY>20),{passive:true});
}
