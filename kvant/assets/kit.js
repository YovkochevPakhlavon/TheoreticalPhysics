/* Umumiy asboblar: til, sonlar, tuval, grafik öqlari, boşqaruv elementlari, bölimlar */
(function(){
const root=document.documentElement,K=window.K={},subs=[];
const $=K.$=s=>document.querySelector(s);
K.lang=()=>root.dataset.til==='en'?'en':'uz';
K.t=(u,e)=>K.lang()==='en'?e:u;
K.onLang=f=>{subs.push(f);f()};
const fire=()=>subs.forEach(f=>f());
function setLang(l,save){
 const old=K.lang();let mark=null;
 if(l!==old){const hs=[...document.querySelectorAll(`article h2[id^="${old}-"]`)].filter(h=>h.offsetParent);for(const h of hs)if(h.getBoundingClientRect().top<160)mark=h.id.replace(old,l)}
 root.dataset.til=root.lang=l;if(save)try{localStorage.setItem('til',l)}catch(e){}
 for(const b of document.querySelectorAll('.til button'))b.setAttribute('aria-pressed',b.dataset.l===l);
 fire();if(mark)document.getElementById(mark).scrollIntoView();
}
for(const b of document.querySelectorAll('.til button'))b.addEventListener('click',()=>setLang(b.dataset.l,true));
{const q=new URLSearchParams(location.search).get('lang');setLang(q==='en'||q==='uz'?q:K.lang(),!!q)}
/* sonlar */
const dec=s=>(K.lang()==='uz'?s.replace('.',','):s).replace('-','−');
K.F=(x,d=2)=>dec(x.toFixed(d));
K.G=(x,n=3)=>{if(!x)return'0';const e=Math.floor(Math.log10(Math.abs(x))+1e-9);return dec(x.toFixed(Math.max(0,Math.min(8,n-1-e))))};
/* 10-asosli logarifmdan yoziş: 1,42·10⁻⁴ */
K.S=(lg,n=3)=>{if(lg===-Infinity)return'0';if(lg>-2.0001&&lg<4)return K.G(10**lg,n);let e=Math.floor(lg),m=10**(lg-e);if(+m.toFixed(n-1)>=10){m/=10;e++}return `${dec(m.toFixed(n-1))}·10<sup>${dec(String(e))}</sup>`};
const pt=[[1e-9,'ns','ns'],[1e-6,'µs','µs'],[1e-3,'ms','ms'],[1,'s','s'],[60,'min','min'],[3600,'soat','h'],[86400,'sutka','days'],[3.15576e7,'yil','years']];
K.time=lg=>{const s=lg;let u=pt[0];for(const p of pt)if(s>=Math.log10(p[0]))u=p;return K.S(s-Math.log10(u[0]))+' '+K.t(u[1],u[2])};
/* ranglar */
const probe=document.createElement('i');probe.style.cssText='position:absolute;visibility:hidden';document.body.append(probe);
const names=['bg','ink','mut','line','soft','wave','energy','pass','pot','potl','green','violet'];const C=K.C={};
function colors(){for(const n of names){probe.style.color=`var(--${n})`;C[n]=getComputedStyle(probe).color}}colors();
/* tuval */
const all=[];K.redraw=()=>all.forEach(c=>c.draw());
K.canvas=(el,fn)=>{const g=el.getContext('2d');let w=0,h=0;const o={el,vis:true,draw(){if(!w)return;const r=Math.min(3,devicePixelRatio||1);if(el.width!==Math.round(w*r)||el.height!==Math.round(h*r)){el.width=Math.round(w*r);el.height=Math.round(h*r)}
  g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);g.lineJoin='round';fn(g,w,h)}};
 new ResizeObserver(()=>{w=el.clientWidth;h=el.clientHeight;o.draw()}).observe(el);
 new IntersectionObserver(e=>{o.vis=e[e.length-1].isIntersecting}).observe(el);all.push(o);return o};
const recolor=()=>{colors();K.redraw()};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',recolor);new MutationObserver(recolor).observe(root,{attributes:true,attributeFilter:['data-theme']});
if(document.fonts){Promise.all(['italic 16px Stix','16px Stix','italic 16px KaTeX_Math','14px Commissioner'].map(f=>document.fonts.load(f,'aşκ'))).then(K.redraw,()=>{});document.fonts.ready.then(K.redraw)}
/* yozuv: *kursiv*, _indeks, ^daraja */
const MF='Stix,KaTeX_Math,Georgia,serif';
K.text=(g,s,x,y,o={})=>{const sz=o.size||15,seg=[];const re=/\*([^*]+)\*|([_^])(\{[^}]*\}|.)|([^*_^]+)/g;let k,W=0;
 while(k=re.exec(s)){const q=k[1]?{t:k[1],f:`italic ${sz+1}px ${MF}`,d:0}:k[2]?{t:k[3].replace(/[{}]/g,''),f:`${sz*.72}px ${MF}`,d:k[2]==='_'?sz*.28:-sz*.38}:{t:k[4],f:`${sz-1}px Commissioner,system-ui,sans-serif`,d:0};g.font=q.f;q.w=g.measureText(q.t).width;W+=q.w;seg.push(q)}
 let X=x-(o.align==='center'?W/2:o.align==='right'?W:0);if(o.max)X=Math.max(2,Math.min(X,o.max-W-2));g.textAlign='left';g.textBaseline='alphabetic';
 if(o.halo!==0){g.save();g.strokeStyle=o.bg||C.bg;g.lineWidth=4;let a=X;for(const q of seg){g.font=q.f;g.strokeText(q.t,a,y+q.d);a+=q.w}g.restore()}
 g.fillStyle=o.color||C.ink;for(const q of seg){g.font=q.f;g.fillText(q.t,X,y+q.d);X+=q.w}return W};
K.line=(g,p,o={})=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.setLineDash(o.dash||[]);g.lineWidth=o.w||2;g.strokeStyle=o.color||C.ink;g.stroke();g.setLineDash([])};
K.area=(g,p,color,a=1)=>{g.save();g.globalAlpha=a;g.fillStyle=color;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();g.restore()};
K.dot=(g,x,y,color,r=6)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=color;g.fill();g.lineWidth=2;g.strokeStyle=C.bg;g.stroke()};
K.fn=(f,a,b,n,X,Y)=>{const p=[];for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;p.push([X(x),Y(f(x))])}return p};
function ticks(a,b,n){const s=(b-a)/n,m=10**Math.floor(Math.log10(s)),r=s/m,st=m*(r<1.5?1:r<3.5?2:r<7.5?5:10),o=[];for(let v=Math.ceil(a/st-1e-9)*st;v<=b+st*1e-9;v+=st)o.push(Math.abs(v)<st*1e-6?0:v);return{o,d:Math.max(0,-Math.floor(Math.log10(st)+1e-9))}}
/* öqlar. o: x:[a,b], y:[a,b], xl, yl, lg — y öqi 10 ning darajalari */
K.axes=(g,w,h,o)=>{const l=o.l||(o.lg?50:46),r=14,t=o.t||26,b=o.b||42;const X=x=>l+(x-o.x[0])/(o.x[1]-o.x[0])*(w-l-r),Y=y=>h-b-(y-o.y[0])/(o.y[1]-o.y[0])*(h-b-t);
 const tx=ticks(o.x[0],o.x[1],Math.max(3,w/90)),ty=ticks(o.y[0],o.y[1],Math.max(2,(h-b-t)/42));
  if(o.lx)tx.o=tx.o.filter(v=>Math.abs(v-Math.round(v))<1e-6);
 if(o.lg){ty.o=ty.o.filter(v=>Math.abs(v-Math.round(v))<1e-6);}
 g.font=`13px Commissioner,sans-serif`;
 if(l>=30)for(const v of ty.o){K.line(g,[[l,Y(v)],[w-r,Y(v)]],{w:1,color:C.line});o.lg?K.text(g,`10^{${dec(String(Math.round(v)))}}`,l-6,Y(v)+5,{align:'right',size:14,color:C.mut,halo:0}):K.text(g,K.F(v,ty.d),l-6,Y(v)+5,{align:'right',size:14,color:C.mut,halo:0})}
 for(const v of tx.o){K.line(g,[[X(v),h-b],[X(v),h-b+4]],{w:1,color:C.mut});K.text(g,o.lx?`10^{${dec(String(Math.round(v)))}}`:K.F(v,tx.d),X(v),h-b+17,{align:'center',size:14,color:C.mut,halo:0})}
 K.line(g,[[l,h-b],[w-r,h-b]],{w:1.2,color:C.mut});
 if(o.xl)K.text(g,o.xl,w-r,h-6,{align:'right',size:15,halo:0});if(o.yl)K.text(g,o.yl,4,15,{size:15,halo:0});
 return{X,Y,l,r:w-r,t,b:h-b,inv:p=>o.x[0]+(p-l)/(w-l-r)*(o.x[1]-o.x[0])}};
K.clip=(g,A,f)=>{g.save();g.beginPath();g.rect(A.l,A.t-4,A.r-A.l,A.b-A.t+8);g.clip();f();g.restore()};
/* sürgiç + son */
K.ctl=(el,list,on)=>{const v={},R={};el=$(el);const D=o=>o.d??Math.max(0,-Math.floor(Math.log10(o.step)+1e-9));
 for(const o of list){const id=el.id+'-'+o.k,row=document.createElement('div');row.className='row';row.innerHTML=`<label for="${id}"></label><span class="num"><input type="text" inputmode="decimal" id="${id}"><span class="u"></span></span><input type="range" min="0" max="1000" step="1" id="${id}-s">`;el.append(row);
  const [lab,num,,rg]=[row.querySelector('label'),row.querySelector('input'),0,row.querySelector('[type=range]')],un=row.querySelector('.u');
  const to=x=>1000*(o.log?Math.log(x/o.min)/Math.log(o.max/o.min):(x-o.min)/(o.max-o.min)),from=s=>o.log?o.min*(o.max/o.min)**(s/1000):o.min+(o.max-o.min)*s/1000;
  const fm=x=>o.sig?dec(String(+x.toPrecision(o.sig))):K.F(x,D(o)),show=()=>{num.value=fm(v[o.k]);rg.value=to(v[o.k])};
  R[o.k]={row,o,set(x){v[o.k]=Math.min(o.max,Math.max(o.min,x));show()}};R[o.k].set(o.v);
  rg.addEventListener('input',()=>{v[o.k]=Math.min(o.max,Math.max(o.min,o.sig?+from(+rg.value).toPrecision(o.sl||3):Math.round(from(+rg.value)/o.step)*o.step));num.value=fm(v[o.k]);on(o.k)});
  const commit=()=>{const x=parseFloat(num.value.replace(',','.').replace('−','-'));if(isFinite(x))v[o.k]=Math.min(o.max,Math.max(o.min,x));show();on(o.k)};
  num.addEventListener('change',commit);
  K.onLang(()=>{lab.innerHTML=K.t(o.uz,o.en);rg.setAttribute('aria-label',lab.textContent);un.textContent=typeof o.u==='object'?K.t(...o.u):o.u||'';show()})}
 v.set=(q)=>{for(const k in q)R[k].set(q[k])};v.show=(k,b)=>{R[k].row.hidden=!b};v.lim=(k,a,b)=>{R[k].o.min=a;R[k].o.max=b;R[k].set(v[k])};return v};
K.seg=(el,opts,val,on)=>{el=$(el);const o={v:val,set(x){o.v=x;[...el.children].forEach((b,i)=>b.setAttribute('aria-pressed',opts[i][0]===x))}};
 for(const p of opts){const b=document.createElement('button');b.addEventListener('click',()=>{o.set(p[0]);on(p[0])});el.append(b)}
 K.onLang(()=>[...el.children].forEach((b,i)=>b.textContent=K.t(opts[i][1],opts[i][2])));o.set(val);return o};
/* mustaqil yoqib-öçiriladigan tugmalar */
K.tog=(el,opts,on)=>{el=$(el);const v={};for(const p of opts){v[p[0]]=!!p[3];const b=document.createElement('button');b.setAttribute('aria-pressed',v[p[0]]);b.addEventListener('click',()=>{v[p[0]]=!v[p[0]];b.setAttribute('aria-pressed',v[p[0]]);on(p[0])});el.append(b);K.onLang(()=>{b.textContent=K.t(p[1],p[2])})}return v};
K.btns=(el,list)=>{el=$(el);for(const p of list){const b=document.createElement('button');b.addEventListener('click',p[2]);el.append(b);K.onLang(()=>{b.textContent=K.t(p[0],p[1])})}};
K.out=(el,rows)=>{$(el).innerHTML=rows.filter(Boolean).map(r=>`<dt>${r[0]}</dt><dd${r[2]?' class="big"':''}>${r[1]}</dd>`).join('')};
K.still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* animatsiya: faqat körinib turganda */
K.loop=(cv,f)=>{let last=0;const go=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;if(cv.vis&&cv.el.offsetParent)f(dt);requestAnimationFrame(go)};requestAnimationFrame(go)};
K.drag=(el,f)=>{let on=false;el.addEventListener('pointerdown',e=>{on=true;try{el.setPointerCapture(e.pointerId)}catch(x){}f(e.offsetX,e.offsetY)});el.addEventListener('pointermove',e=>on&&f(e.offsetX,e.offsetY));for(const n of['pointerup','pointercancel'])el.addEventListener(n,()=>on=false)};
/* siniq çiziq böylab yuriş: at(s) -> [x,y], s: 0..len */
K.walk=p=>{const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const n=p.length-1;return{len:L[n],at(s){if(s<=0)return p[0];if(s>=L[n])return p[n];let a=0,b=n;while(b-a>1){const m=(a+b)>>1;L[m]<=s?a=m:b=m}const f=(s-L[a])/(L[b]-L[a]||1);return[p[a][0]+(p[b][0]-p[a][0])*f,p[a][1]+(p[b][1]-p[a][1])*f]}}};
/* tölqinsimon strelka: foton */
K.wave=(g,x0,y0,x1,y1,o={})=>{const L=Math.hypot(x1-x0,y1-y0),c=(x1-x0)/L,s=(y1-y0)/L,lw=o.l||10,a=o.a||5,m=[],hd=o.head===0?0:9;for(let u=0;u<=L-hd;u+=1){const v=a*Math.sin(u/lw*2*Math.PI)*Math.min(1,u/lw,(L-hd-u)/lw);m.push([x0+c*u-s*v,y0+s*u+c*v])}K.line(g,m,{color:o.color,w:o.w||2.2});if(hd){g.fillStyle=o.color;g.beginPath();g.moveTo(x1,y1);g.lineTo(x1-10*c+5*s,y1-10*s-5*c);g.lineTo(x1-10*c-5*s,y1-10*s+5*c);g.fill()}};
K.arrow=(g,x0,y0,x1,y1,o={})=>{const L=Math.hypot(x1-x0,y1-y0)||1,c=(x1-x0)/L,s=(y1-y0)/L,q=o.head||10;K.line(g,[[x0,y0],[x1-c*q*.8,y1-s*q*.8]],o);g.fillStyle=o.color;g.beginPath();g.moveTo(x1,y1);g.lineTo(x1-q*c+q*.5*s,y1-q*s-q*.5*c);g.lineTo(x1-q*c-q*.5*s,y1-q*s+q*.5*c);g.fill()};
K.css=(c,a=1)=>`rgba(${c.join()},${a})`;K.it=s=>`<i class="mm">${s}</i>`;
K.lg=Math.log10;K.sci=(x,d=2)=>x===0?'0':Math.abs(x)>=.01&&Math.abs(x)<1e4?K.G(x,d+1):(x<0?'−':'')+K.S(Math.log10(Math.abs(x)),d);
/* sahnalar uçun yozuv va örniga köra tanlaş */
K.say=(g,s,x,y,o={})=>{g.font=`${o.b?650:500} ${o.s||15}px Commissioner,system-ui,sans-serif`;g.textAlign=o.a||'left';g.fillStyle=o.c||'#fff';g.fillText(s,x,y);g.textAlign='left'};
K.rej=(f,a,b,M=1)=>{for(let i=0;i<400;i++){const x=a+(b-a)*Math.random();if(Math.random()*M<f(x))return x}return a+(b-a)*Math.random()};
K.select=(id,list,val,on)=>{const s=K.$(id);list.forEach((m,i)=>s.add(new Option('',i)));s.value=val;K.onLang(()=>list.forEach((m,i)=>s.options[i].text=K.t(m[0],m[1])));s.addEventListener('change',()=>on(+s.value));return s};
K.nrow=r=>r.map(r=>`<div><b>${r[1]}</b><span>${r[0]}</span></div>`).join('');
/* töliq ekran: sahifaning özi. Havola bosilsa brauzer töliq ekrandan çiqaradi, şuning uçun keyingi sahifada birinçi bosişda qaytadan yoqiladi */
(()=>{const d=document.documentElement,T=document.querySelector('.til');if(!T||!d.requestFullscreen||!document.fullscreenEnabled)return;
const b=document.createElement('button'),X=v=>{try{if(v===undefined)return sessionStorage.getItem('toliq');v?sessionStorage.setItem('toliq',1):sessionStorage.removeItem('toliq')}catch(e){}},yoq=()=>d.requestFullscreen().catch(()=>X(0));
b.type='button';b.className='toliq';b.style.cssText='display:flex;align-items:center';let ket=false;
const y=()=>{const f=document.fullscreenElement,s=d.dataset.til==='en'?(f?'Leave full screen':'Full screen'):(f?'Töliq ekrandan çiqiş':'Töliq ekran');b.title=s;b.setAttribute('aria-label',s);b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(f?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5')+'"/></svg>'};
addEventListener('pagehide',()=>{ket=true});addEventListener('pageshow',()=>{ket=false});
document.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement===d)X(1);else if(!document.fullscreenElement)setTimeout(()=>{if(!ket)X(0)},300);y()});
b.addEventListener('click',()=>{document.fullscreenElement?document.exitFullscreen():yoq()});new MutationObserver(y).observe(d,{attributes:true,attributeFilter:['data-til']});
if(X())document.addEventListener('click',e=>{if(!b.contains(e.target)&&!e.target.closest('a[href],.fs')&&!document.fullscreenElement&&X())yoq()},{once:true,capture:true});y();T.append(b)})();
/* katta ekran */
for(const b of document.querySelectorAll('.fs')){const s=b.closest('.viz,.stolq');if(!s.requestFullscreen){b.hidden=true;continue}
 b.addEventListener('click',()=>{const p=document.fullscreenElement===s?document.exitFullscreen():s.requestFullscreen();if(p)p.catch(()=>{b.hidden=true})})}
/* bölimlar */
const views=[...document.querySelectorAll('.view')];
if(views.length){const tabs=[...document.querySelectorAll('.tabs a')];
 const go=()=>{let id=views[0].id.slice(2);try{id=decodeURIComponent(location.hash.slice(1))||id}catch(e){}let v=$('#v-'+CSS.escape(id)),el=null;if(!v){el=document.getElementById(id);v=el&&el.closest('.view')}if(!v)v=views[0];
  for(const x of views)x.hidden=x!==v;for(const a of tabs)a.toggleAttribute('aria-current','#v-'+a.hash.slice(1)==='#'+v.id);for(const a of tabs)if(a.hasAttribute('aria-current'))a.setAttribute('aria-current','true');
  if(el)el.scrollIntoView();else if(location.hash){const q=$('.head'),y=q.offsetTop+q.offsetHeight-60;if(scrollY>y)scrollTo(0,Math.max(0,y))}};
 addEventListener('hashchange',go);go()}
})();
