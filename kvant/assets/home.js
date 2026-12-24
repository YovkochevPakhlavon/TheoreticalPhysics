/* Bosh sahifa: 15 mavzu — 15 mato. Har birining naqşi öz mavzusining formulasi. */
(function(){
const {qirmizi:q,zar:z,nil:n,tun:t,zumrad:e,oq:w,pushti:p,osmon:o}=ATLAS,pi=Math.PI,abs=Math.abs,sin=Math.sin,cos=Math.cos,exp=Math.exp,G=(u,c,s)=>exp(-((u-c)**2)/(2*s*s)),sinc=x=>abs(x)<1e-6?1:sin(x)/x;
const T=QM.transfer(1.4,[{w:.4,V:2.4}],1),tw=u=>QM.psi(T,(u-.55)*7),He=x=>(16*x**4-48*x*x+12)*exp(-x*x/2);
const F=[ // [amplituda(u), faza(u), ranglar]
 [u=>{const x=u*9+.01;return x**3/(exp(x)-1)/1.45},u=>u*30,[z,q,w,n,z]],                       // Plank taqsimoti
 [u=>.25+.75*abs(cos(4*pi*u)),u=>8*pi*u,[n,w,z,q,w]],                                              // n=4 turğun tölqin
 [u=>abs(cos(9*pi*(u-.5))*sinc(2.6*pi*(u-.5))),u=>18*pi*(u-.5),[q,z,w,n,w]],                       // ikki tirqiş
 [u=>abs(sin(pi*u)+sin(2*pi*u)/2+sin(3*pi*u)/3)/1.45,u=>6*pi*u,[p,e,z,q,w]],                       // superpozitsiya
 [u=>G(u,.5,.17),u=>u*44,[t,o,w,q,z]],                                                             // tölqin paketi
 [u=>abs(sin(3*pi*u)),u=>6*pi*u,[e,z,w,q,z]],                                                      // öradagi n=3 holat
 [u=>{const y=tw(1-u);return Math.hypot(y[0],y[1])/2},u=>{const y=tw(1-u);return Math.atan2(y[1],y[0])},[q,w,z,n,w]], // tunnel ötiş
 [u=>abs(He((u-.5)*9))/34,u=>u*8*pi,[z,n,w,q,w]],                                                  // ossillyator n=4
 [u=>{const r=u*24;return abs(r*(27-18*r+2*r*r)*exp(-r/3))/42},u=>u*20,[t,q,z,w,n]],              // vodorod 3s
 [u=>abs(sin(pi*u)+.35*sin(2*pi*u))/1.2,u=>u*18,[o,q,z,n,z]],                                      // ğalayonlangan holat
 [u=>exp(-1.9*u)*(.35+.65*abs(cos(7*pi*u))),u=>14*pi*u,[n,z,w,e,z]],                               // sönuvçi nurlaniş
 [u=>abs(sin(pi*u)*sin(2*pi*.3)-sin(2*pi*u)*sin(pi*.3))/1.55,u=>u*16,[e,w,q,z,w]],                 // antisimmetrik holat
 [u=>(exp(-9*abs(u-.34))+exp(-9*abs(u-.66)))/1.06,u=>u*26,[z,q,w,e,w]],                            // vodorod molekulasi
 [u=>G(u,.5,.2)*(.65+.35*cos(22*(u-.5))),u=>u*50,[q,w,n,z,w]],                                     // ± energiyalar interferensiyasi
 [u=>abs(sinc(15*(u-.5))),u=>30*(u-.5),[t,z,q,w,z]]];                                              // sferik tölqin
const items=[...document.querySelectorAll('.bob li')],RD=items.map(l=>l.querySelector('a')),live=RD.map((a,i)=>a?i:-1).filter(i=>i>=0),big=i=>!!RD[i]&&live.length<15,home=live[0]??0;
let hot=home,ph=0,cache=null,dirty=true;const el=document.querySelector('#hero'),cap=document.querySelector('#hero-cap');
const geo=(W,H)=>{const small=W<700,m=small?1:0,gap=small?2:6,bg=small?1.9:1.7,nb=F.filter((f,i)=>big(i)).length,un=(W-gap*14)/(15-nb+nb*bg);let x=0;const d=Math.min(3,devicePixelRatio||1),px=q=>Math.round(q*d)/d;return F.map((f,i)=>{const w=big(i)?un*bg:un,r={x,w,h:(big(i)?H-10-(i%4)*7:H*(.74+.12*Math.sin(i*2.1)))-14};x+=w+gap;const a=px(r.x);return{x:a,w:px(r.x+r.w)-a,h:px(r.h)}})};
const strip=(g,i,r,H,t)=>{const f=F[i];g.fillStyle='#fff';IKAT(g,r.x,0,r.w,r.h,f[0],u=>f[1](u)-t,f[2],{vert:1,seed:i,step:3});
 if(i===6)for(let k=0;k*8<r.w;k++){g.fillStyle=k&1?'#1b1650':'#fff';g.fillRect(r.x+k*8,r.h*.393,Math.min(8,r.w-k*8),Math.max(8,r.h*.057))}
 for(let k=0;k<r.w;k+=4){g.fillStyle=f[2][1+(k/4&1)];g.fillRect(r.x+k,r.h,2,9+3*Math.sin(k*1.7+i))}};
const cv=K.canvas(el,(g,w,h)=>{const R=geo(w,h),d=Math.min(3,devicePixelRatio||1);
 if(!cache||cache.w!==w||cache.h!==h){const c=document.createElement('canvas');c.width=Math.round(w*d);c.height=Math.round(h*d);const b=c.getContext('2d');b.scale(d,d);F.forEach((f,i)=>strip(b,i,R[i],h,0));cache={c,w,h}}
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(cache.c,0,0);g.restore();for(const i of new Set([...live,hot])){g.clearRect(R[i].x,0,R[i].w,h);strip(g,i,R[i],h,ph)}});
const name=()=>{cap.innerHTML=items[hot].querySelector('.t').innerHTML;cap.dataset.n=hot+1};
const at=e=>{const b=el.getBoundingClientRect(),R=geo(b.width,b.height),x=e.clientX-b.left;return R.findIndex(r=>x>=r.x&&x<=r.x+r.w)};
el.addEventListener('pointermove',e=>{const i=at(e);if(i>=0&&i!==hot){hot=i;name();cv.draw()}el.style.cursor=RD[i]?'pointer':'default'});el.addEventListener('pointerleave',()=>{hot=home;name();cv.draw()});
el.addEventListener('click',e=>{const i=at(e);if(RD[i])location.href=RD[i].href;else if(i>=0){hot=i;name();cv.draw()}});
items.forEach((l,i)=>l.addEventListener('pointerenter',()=>{hot=i;name();cv.draw()}));
name();if(!K.still)K.loop(cv,dt=>{ph+=dt*1.6;cv.draw()});
})();
