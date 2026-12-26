/* Maydon: tekis tör massalar ostida egiladi. Har bir bölim törda oğirligi bor bitta jism; siçqonça ham kiçik massa.
   Çuqurlik y = -Σ m/√(r²+s²): bu oğirlik maydoni potensialining körinişi. */
(function(){
const el=document.getElementById('maydon');if(!el)return;const g=el.getContext('2d');if(!g)return;
const {PI,sin,cos,min,max,abs,hypot,exp}=Math,still=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement,body=document.body,home=body.classList.contains('bosh');
const links=[...document.querySelectorAll('#eshiklar a')],items=links.map(a=>a.parentElement);
const KENG=[[-5.7,4.4],[-2.0,7.0],[2.0,4.4],[6.6,6.9]],TOR=[[-1.65,2.7],[1.6,4.2],[-2.15,8.2],[2.1,9.6]];
const M=home?['registon','mayatnik','ekran','qora'].map((k,i)=>({k,m:k==='qora'?1.25:.62,s:k==='qora'?.62:.8,i,h:0,v:0,on:0})):[{k:el.dataset.k,m:.7,s:.8,i:0,h:0,v:0,on:0}];
let W=1,H=1,dpr=1,tall=false,f=1,cx=0,cy=0,cam={y:4.6,z:-5.4,p:.42},P={x:0,z:5,m:0,to:0},hov=-1,C={};
const css=(n)=>{const s=document.createElement('i');s.style.color=`var(${n})`;body.append(s);const c=getComputedStyle(s).color;s.remove();return c};
const ranglar=()=>{C={tor:css('--tor'),chuq:css('--chuq'),bg:css('--bg'),ink:css('--ink'),karta:css('--karta')};const a=C.tor.match(/[\d.]+/g).map(Number),b=C.chuq.match(/[\d.]+/g).map(Number);C.r=Array.from({length:6},(_,i)=>`rgb(${[0,1,2].map(k=>Math.round(a[k]+(b[k]-a[k])*i/5)).join()})`)};
const DY=.42;
function olcham(){
 tall=home&&innerWidth<900;body.classList.toggle('tor',tall);body.classList.toggle('keng',home&&!tall);
 const r=el.getBoundingClientRect();W=r.width;H=r.height;dpr=min(devicePixelRatio||1,2);el.width=W*dpr;el.height=H*dpr;
 if(tall){cam={y:5.6,z:-3.6,p:.62};f=min(W*1.12,H*1.35);cx=W/2;cy=H*.46}
 else if(home){cam={y:4.7,z:-6.2,p:.36};f=min(W*.72,H*1.55);cx=W/2;cy=H*.535}
 else{cam={y:3.6,z:-4.2,p:.4};f=max(H*1.5,W*.42);cx=W/2;cy=H*.42}
 const L=home?(tall?TOR:KENG):[[0,4.4]];M.forEach((o,i)=>{o.x=L[i][0];o.z=L[i][1]});
 M.order=[...M].sort((a,b)=>b.z-a.z);chiz(0)}
/* proyeksiya */
const cp=()=>cos(cam.p),sp=()=>sin(cam.p);let cP=1,sP=0;
const pr=(x,y,z)=>{const dy=y-cam.y,dz=z-cam.z,zz=dz*cP-dy*sP,yy=dy*cP+dz*sP;return[cx+f*x/zz,cy-f*yy/zz,f/zz]};
const teskari=(sx,sy)=>{const a=(sx-cx)/f,b=(cy-sy)/f,dy=b*cP-sP,dz=cP+b*sP;if(dy>-.05)return null;const t=-cam.y/dy;return[a*t,cam.z+dz*t]};
const Y=(x,z)=>{let y=0;for(const o of M){const d=hypot(x-o.x,z-o.z,o.s);y-=o.h/d}if(P.m>.01)y-=P.m/hypot(x-P.x,z-P.z,.9);return y};
/* tör */
const ND=6,NF=4;function tor(){
 const X=home?(tall?6:15):16,Z0=tall?.2:home?-1.2:.2,Z1=tall?17:home?21:17,st=tall?.62:.8,q=st/5,B=Array.from({length:ND*NF},()=>new Path2D());
 const chiziq=(n,at)=>{let a=null;for(let i=0;i<=n;i++){const[x,z]=at(i),y=Y(x,z),p=pr(x,y,z);if(a){const far=max(0,min(.999,(z-Z0)/(Z1-Z0))),d=max(0,min(.999,(-y-DY)/1.1)),w=B[((d*ND)|0)*NF+((far*NF)|0)];w.moveTo(a[0],a[1]);w.lineTo(p[0],p[1])}a=p}};
 for(let z=Z0;z<=Z1;z+=st)chiziq(Math.round(2*X/q),i=>[-X+i*q,z]);for(let x=-X;x<=X+.01;x+=st)chiziq(Math.round((Z1-Z0)/q),i=>[x,Z0+i*q]);
 g.lineCap='round';B.forEach((p,b)=>{const d=((b/NF)|0)/(ND-1),far=b%NF;g.strokeStyle=C.r[(b/NF)|0];g.globalAlpha=max([.55,.4,.26,.14][far],d>0?.3+.65*d:0);g.lineWidth=1+.6*d;g.stroke(p)});g.globalAlpha=1}
/* jismlar: hammasi birlik ölçamda, y yuqoriga */
const yol=(pts)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,-y):g.moveTo(x,-y));g.closePath()};
const CH={
 registon(){const lapis='#1f45a6',och='#63c9cf',g1='#d8b382',g2='#b98c5c';
  for(const s of[-1,1]){g.fillStyle=g1;yol([[s*1.12-.13,0],[s*1.12-.1,1.72],[s*1.12+.1,1.72],[s*1.12+.13,0]]);g.fill();g.fillStyle=lapis;for(let i=0;i<5;i++)g.fillRect(s*1.12-.125+i*.004,-.3-i*.3,.25-i*.008,.09);g.fillStyle=och;yol([[s*1.12-.17,1.72],[s*1.12-.17,1.84],[s*1.12+.17,1.84],[s*1.12+.17,1.72]]);g.fill()}
  g.fillStyle=g2;g.fillRect(-1,-.82,2,.82);g.fillStyle=lapis;g.fillRect(-.74,-1.72,1.48,1.72);g.fillStyle=och;g.fillRect(-.66,-1.64,1.32,.16);g.strokeStyle=och;g.lineWidth=.035;g.strokeRect(-.66,-1.4,1.32,1.4);
  const ark=(w,h)=>{g.beginPath();g.moveTo(-w,0);g.lineTo(-w,-h*.56);g.bezierCurveTo(-w,-h*.82,-w*.42,-h*.92,0,-h);g.bezierCurveTo(w*.42,-h*.92,w,-h*.82,w,-h*.56);g.lineTo(w,0);g.closePath()};
  g.fillStyle=g1;ark(.52,1.3);g.fill();g.fillStyle='#0f1a44';ark(.43,1.18);g.fill();g.fillStyle=C.olov||'#f2a541';ark(.14,.42);g.fill()},
 mayatnik(t){const a=.62,w=2.6,ph=still?PI*.25:t*w,sw=cos(ph),n=5,r=.17,top=1.62;g.lineWidth=.07;g.lineJoin='round';g.strokeStyle=C.ink;
  g.beginPath();g.moveTo(-.98,0);g.lineTo(-.98,-top);g.lineTo(.98,-top);g.lineTo(.98,0);g.stroke();
  for(let i=0;i<n;i++){const x0=(i-2)*2*r,q=i===0&&sw<0?a*sw:i===4&&sw>0?a*sw:0,l=1.1,x=x0+l*sin(q),y=top-l*cos(q);g.lineWidth=.022;g.beginPath();g.moveTo(x0,-top);g.lineTo(x,-y);g.stroke();g.fillStyle=i===0||i===4?'#e0692b':'#1f9fb3';g.beginPath();g.arc(x,-y,r,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(x-.055,-y-.06,.045,0,7);g.fill()}},
 ekran(t){g.strokeStyle=C.ink;g.lineWidth=.07;g.lineCap='round';g.beginPath();g.moveTo(-.5,0);g.lineTo(-.3,-.5);g.moveTo(.5,0);g.lineTo(.3,-.5);g.stroke();g.fillStyle='#10193c';g.beginPath();g.roundRect(-1.12,-1.78,2.24,1.36,.08);g.fill();g.strokeStyle='#63c9cf';g.lineWidth=.045;g.stroke();
  g.fillStyle='#fff';yol([[-.2,1.42],[-.2,.92],[.24,1.17]]);g.fill();g.fillStyle='#35446f';g.fillRect(-.95,-.62,1.9,.055);const k=still?.4:(t*.07)%1;g.fillStyle='#f2a541';g.fillRect(-.95,-.62,1.9*k,.055);g.beginPath();g.arc(-.95+1.9*k,-.592,.06,0,7);g.fill()},
 qora(t){const R=.52,Y0=.98;g.translate(0,-Y0);g.rotate(-.16);
  const n=16,halqa=(a0,a1)=>{g.save();g.scale(1,.21);for(let j=0;j<n;j++){const r=.74+j*.055,al=(j<2?.5+.25*j:1)*(1-j/n)**.5,q=g.createConicGradient(still?0:t*.9/(r*r),0,0);
   for(let k=0;k<=12;k++){const u=k/12*2*PI,s=.82+.18*sin(u*2+j*.7);q.addColorStop(k/12,`rgba(255,${Math.round(214-j*7)},${Math.round(140-j*7)},${(al*s).toFixed(3)})`)}g.strokeStyle=q;g.lineWidth=.058;g.beginPath();g.arc(0,0,r,a0,a1);g.stroke()}
   g.restore()};
  g.lineCap='butt';halqa(PI,2*PI);
  g.strokeStyle='#ffb75a';g.lineWidth=.13;g.globalAlpha=.55;g.beginPath();g.arc(0,0,R+.12,PI*1.02,PI*1.98);g.stroke();g.globalAlpha=1;
  g.fillStyle='#04060f';g.beginPath();g.arc(0,0,R,0,7);g.fill();g.strokeStyle='#ffe3b0';g.lineWidth=.035;g.beginPath();g.arc(0,0,R+.02,0,7);g.stroke();
  halqa(0,PI)}};
function jism(o,t){const y=Y(o.x,o.z),b=pr(o.x,o.k==='qora'?-.5:y,o.z),u=b[2]*(home?(tall?.94:1.08):1.15)*(1+.07*o.on);o.sx=b[0];o.sy=b[1];o.u=u;
 if(o.k!=='qora'){g.fillStyle='#050a1e';g.globalAlpha=.18;g.beginPath();g.ellipse(b[0],b[1],u*1.15,u*.2,0,0,7);g.fill();g.globalAlpha=1}
 g.save();g.translate(b[0],b[1]);g.scale(u,u);CH[o.k](t);g.restore()}
function chiz(t){cP=cp();sP=sp();g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);tor();
 for(const o of M.order){jism(o,t);if(home&&!tall){const it=items[o.i],w=it.offsetWidth,h=it.offsetHeight,x=max(12,min(W-w-12,o.sx-w/2)),y=min(H-h-10,(o.k==='qora'?pr(o.x,Y(o.x,o.z),o.z)[1]:o.sy)+o.u*(o.k==='qora'?.06:.34));it.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}else if(home)items[o.i].style.transform=''}}
const qadam=(dt,t)=>{const K=still?1:0;for(const o of M){o.on+=((hov===o.i?1:0)-o.on)*min(1,dt*7);const to=o.m*(1+.55*o.on);if(K){o.h=to}else{const go=t>.12*o.i+.1?to:0;o.v+=(90*(go-o.h)-9*o.v)*dt;o.h+=o.v*dt}}P.m+=((P.to||0)-P.m)*min(1,dt*5)};
/* siçqonça */
const topil=(x,y)=>{let k=-1,d=1e9;for(const o of M){const e=hypot(x-o.sx,y-(o.sy-o.u*.85));if(e<o.u*1.15&&e<d){d=e;k=o.i}}return k};
if(home){const tanla=k=>{hov=k;links.forEach((a,i)=>a.classList.toggle('tanlangan',i===k));if(still){qadam(1,9);chiz(0)}};
 links.forEach((a,i)=>{for(const e of['pointerenter','focus'])a.addEventListener(e,()=>tanla(i));for(const e of['pointerleave','blur'])a.addEventListener(e,()=>tanla(-1))});
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,k=topil(x,y),q=teskari(x,y);if(k!==hov)tanla(k);el.style.cursor=k<0?'':'pointer';if(q&&q[1]<18){P.x=q[0];P.z=q[1];P.to=e.pointerType==='mouse'&&!still?.55:0}else P.to=0});
 el.addEventListener('pointerleave',()=>{P.to=0;tanla(-1)});el.addEventListener('click',e=>{const r=el.getBoundingClientRect(),k=topil(e.clientX-r.left,e.clientY-r.top);if(k>=0)links[k].click()})}
let t0=0,last=0,T=0,vis=true;
const kadr=n=>{if(!vis)return;requestAnimationFrame(kadr);if(n-last<15)return;const dt=min(.033,(n-last)/1000);last=n;T+=dt;qadam(dt,T);chiz(T)};
ranglar();matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{ranglar();chiz(T)});
if(still)qadam(1,9);olcham();addEventListener('resize',olcham);document.fonts?.ready.then(olcham);
new MutationObserver(()=>chiz(T)).observe(root,{attributes:true,attributeFilter:['data-til']});
if(!still){new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=true;last=performance.now();requestAnimationFrame(kadr)}else vis=v}).observe(el);last=performance.now();requestAnimationFrame(kadr)}
window.__maydon={sakra:t=>{T=t;for(let i=0;i<400;i++)qadam(.016,9);chiz(t)}};
})();
