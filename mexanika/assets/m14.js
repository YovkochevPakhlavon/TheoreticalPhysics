/* 14-mavzu, ikkinçi qatlam: aniq modellar va masalalar */
(function(){
const {$,t,F,G,C,text,line,dot,axes,fn,clip,arrow,it}=K,{sin,cos,tan,sqrt,PI:pi,abs,min,max,hypot:hyp,atan,atan2,asin,acos,acosh,asinh,sinh,cosh,log10,log,floor,random}=Math,RAD=pi/180;
const sub=(a,b)=>it(a)+'<sub>'+b+'</sub>',gr=(x,n=1)=>F(x/RAD,n)+'°',DS=it('dσ')+'/'+it('dΩ');
const ayl=(g,x,y,r,o={})=>{g.beginPath();g.arc(x,y,r,0,7);if(o.fill){g.fillStyle=o.fill;g.fill()}if(o.dash)g.setLineDash(o.dash);if(o.color){g.strokeStyle=o.color;g.lineWidth=o.w||1.4;g.stroke()}g.setLineDash([])};
const halqaT=(g,x,y,a,b,cl)=>{g.beginPath();g.arc(x,y,max(a,b),0,2*pi);g.arc(x,y,min(a,b),0,2*pi,true);g.fillStyle=cl;g.fill()};
/* Kulon maydonidagi giperbola. Uzunlik birligi α/mv², vaqt birligi α/mv³; s=1 itariş, −1 tortişiş. F — giperbolik anomaliya */
const kul=(rho,s,Q)=>{const p=abs(rho),z=rho<0?-1:1,e=sqrt(1+p*p),x=s>0?e+cosh(Q):e-cosh(Q),y=-p*sinh(Q),f=s>0?acos(1/e):acos(-1/e),u=pi-f,c=cos(u),d=sin(u);return[x*c-y*d,z*(x*d+y*c)]},vaqt=(rho,s,Q)=>sqrt(1+rho*rho)*sinh(Q)+s*Q;
const anom=(rho,s,T)=>{const e=sqrt(1+rho*rho);let Q=asinh(T/e);for(let i=0;i<30;i++){const d=(e*sinh(Q)+s*Q-T)/max(1e-6,e*cosh(Q)+s);Q-=max(-1,min(1,d));if(abs(d)<1e-10)break}return Q};
const iz=(rho,s,L,n=120)=>{const m=asinh((L+2)/sqrt(1+rho*rho))+.6,P=[];for(let i=0;i<=n;i++)P.push(kul(rho,s,-m+2*m*i/n));return P};
const og=rho=>2*atan(1/max(1e-9,abs(rho)));

/* ===== 14.1. Halqa va konus ===== */
(function(){
 let s=1,tt=-9,yu=true,J={};
 const c=K.ctl('#v1-ctl',[{k:'p',uz:'Nişon masofasi '+it('ρ'),en:'Impact parameter '+it('ρ'),min:-5,max:5,step:.05,v:1.2},{k:'d',uz:'Halqa eni '+it('dρ'),en:'Width of the ring '+it('dρ'),min:.05,max:1.5,step:.05,v:.4}],()=>hamma());
 K.seg('#v1-s',[['i','Itariş','Repulsion'],['t','Tortişiş','Attraction']],'i',v=>{s=v==='i'?1:-1;hamma()});
 K.btns('#v1-btn',[['Peşona-peşona','Head-on',()=>{c.set({p:.05});hamma()}],['90° ga','To 90°',()=>{c.set({p:1});hamma()}],['Uzoqdan','From afar',()=>{c.set({p:4});hamma()}],['Pauza','Pause',()=>{yu=!yu}]]);
 const ch=()=>[max(.02,abs(c.p)-c.d/2),abs(c.p)+c.d/2];
 const cv=K.canvas($('#c1'),(g,w,h)=>{const S=min(h/11.6,w/13),x0=w*(s>0?.6:.46),y0=h/2,X=q=>[x0+S*q[0],y0-S*q[1]],L=(w*.6+h/2)/S;J={S,x0,y0};line(g,[[0,y0],[w,y0]],{w:1,color:C.line});
  for(let i=-10;i<=10;i++)if(i)line(g,iz(i*.5,s,L).map(X),{w:1,color:'rgba(150,170,176,.3)'});
  const[a,b]=ch();for(const z of[1,-1]){const A=iz(z*a,s,L,90),B=iz(z*b,s,L,90);K.area(g,[...A,...B.reverse()].map(X),C.energy,z*(c.p<0?-1:1)>0?.3:.16)}
  const A=iz(c.p||.01,s,L).map(X);line(g,A,{w:2,color:C.wave});/* asimptota va burçak */const chi=og(c.p)*(c.p<0?-1:1)*s;
  line(g,[[x0,y0],[x0+S*4*cos(chi),y0-S*4*sin(chi)]],{w:1.4,color:C.violet,dash:[6,5]});g.beginPath();g.arc(x0,y0,S*1.5,0,-chi,chi>0);g.strokeStyle=C.violet;g.lineWidth=2;g.stroke();text(g,'*χ*',x0+S*1.95*cos(chi/2),y0-S*1.95*sin(chi/2)+6,{align:'center',size:19,color:C.violet});
  const xr=max(26,x0-S*5.6);if(abs(c.p)>.25){arrow(g,xr,y0,xr,y0-S*c.p,{color:C.ink,w:2});text(g,'*ρ*',xr+9,y0-S*c.p/2+6,{size:19})}
  Chaqnash.top(g,x0,y0,9,'v');for(let k=-22;k<=0;k++){const q=X(kul(c.p||.01,s,anom(c.p,s,tt+k*.55)));if(q[0]>-20&&q[0]<w+20)Chaqnash.top(g,...q,k?4.2:7.5,'o',k?.16+.5*(1+k/22):1)}J.P=[xr,y0-S*c.p]});
 AS.sur(cv,()=>[J.P],(i,x,y)=>{c.set({p:max(-5,min(5,+((J.y0-y)/J.S).toFixed(2)))});hamma()},null,2000);
 const p2=K.canvas($('#c1b'),(g,w,h)=>{const A=axes(g,w,h,{x:[0,5],y:[0,180],xl:'*ρ*',yl:'*χ*, °',l:46}),[a,b]=ch();clip(g,A,()=>{const u=og(a)/RAD,v=og(b)/RAD;K.area(g,[[A.X(a),A.b],[A.X(a),A.Y(u)],[A.X(b),A.Y(v)],[A.X(b),A.b]],C.energy,.3);K.area(g,[[A.l,A.Y(u)],[A.X(a),A.Y(u)],[A.X(b),A.Y(v)],[A.l,A.Y(v)]],C.energy,.3);line(g,fn(x=>2/x/RAD,.05,5,200,A.X,A.Y),{w:1.8,color:C.mut,dash:[7,6]});line(g,fn(x=>og(x)/RAD,0,5,200,A.X,A.Y),{w:2.6,color:C.wave});Chaqnash.top(g,A.X(abs(c.p)),A.Y(og(c.p)/RAD),7,'o')});text(g,t('*χ* = 2/*ρ*, kiçik burçaklar','*χ* = 2/*ρ*, small angles'),A.X(1.02),A.Y(118),{size:16,color:C.mut})});
 function out(){const[a,b]=ch(),u=og(a),v=og(b),ds=pi*(b*b-a*a),dO=2*pi*(cos(v)-cos(u)),q=og(c.p);K.out('#v1-out',[[t('Oğiş burçagi ','Deflection ')+it('χ'),gr(q),1],[t('Kiçik burçaklar formulasi ','Small-angle formula ')+'2/'+it('ρ'),abs(c.p)<.35?'—':gr(2/abs(c.p))],[t('Halqa yuzasi ','Area of the ring ')+it('dσ'),G(ds,3)],[t('Konus fazoviy burçagi ','Solid angle of the cone ')+it('dΩ'),G(dO,3)],[DS+t(' halqadan',' from the ring'),G(ds/dO,3),1],[t('Rezerford formulasi','Rutherford’s formula'),G(1/4/sin(q/2)**4,3)]])}
 const hamma=()=>{out();cv.draw();p2.draw()};hamma();K.loop(cv,dt=>{if(K.still||!yu)return;tt+=dt*3.4;if(tt>17)tt=-9;cv.draw()});K.onLang(hamma);
})();

/* ===== 14.2. Kesimni sanaymiz ===== */
(function(){
 let k='s',yu=true,N=0,H=Array(36).fill(0),T=[],J=[],Tab=null;
 const c=K.ctl('#v2-ctl',[{k:'n',uz:'Sekundiga zarralar',en:'Particles per second',min:10,max:1e5,step:1,v:800,log:true,sig:2,sl:0},{k:'R',uz:'Dasta radiusi',en:'Radius of the beam',min:1,max:8,step:.1,v:4},{k:'l',uz:'Ekranlaş uzunligi '+it('λ'),en:'Screening length '+it('λ'),min:.3,max:6,step:.05,v:1.5}],()=>bosh());
 const U={k:r=>1/r,e:r=>Math.exp(-r/c.l)/r,b:r=>1/r/r},dU={k:r=>1/r/r,e:r=>Math.exp(-r/c.l)*(1/r+1/c.l)/r,b:r=>2/r**3};
 const chi=p=>k==='s'?(p<1?2*acos(p):0):k==='k'?og(p):k==='b'?pi*(1-p/sqrt(p*p+2)):MX.chiU(U.e,max(p,1e-4),160);
 const Rm=()=>k==='s'?1.25:c.R;
 K.seg('#v2-s',[['s','Qattiq şar','Hard sphere'],['k','Kulon','Coulomb'],['e','Ekranlangan','Screened'],['b','β/r²','β/r²']],'s',v=>{k=v;bosh()});
 K.btns('#v2-btn',[['Boşidan','Start again',()=>bosh()],['100 000 zarra qöş','Add 100 000 particles',()=>{qosh(1e5);out();p2.draw()}],['Pauza','Pause',()=>{yu=!yu}]]);
 /* χ(ρ) jadvali: ρ² böyiça ham, kiçik ρ da ham zich */
 function jad(){const n=240,R=Rm();Tab=[];for(let i=0;i<=n;i++){const p=R*(i/n)**1.5;Tab.push([p,chi(p)])}}
 const chJ=p=>{if(k!=='e')return chi(p);const n=Tab.length-1,x=n*(p/Rm())**(2/3),i=min(n-1,floor(x)),u=x-i;return Tab[i][1]*(1-u)+Tab[i+1][1]*u},rJ=q=>{if(q<=Tab[Tab.length-1][1])return Rm();if(k==='s')return cos(q/2);if(k==='k')return 1/tan(q/2);if(k==='b'){const z=max(0,1-q/pi);return sqrt(2*z*z/(1-z*z))}let a=0,b=Tab.length-1;if(q<=Tab[b][1])return Rm();while(b-a>1){const m=(a+b)>>1;Tab[m][1]>q?a=m:b=m}const u=(Tab[a][1]-q)/max(1e-12,Tab[a][1]-Tab[b][1]);return Tab[a][0]+(Tab[b][0]-Tab[a][0])*u};
 function yol(p){const L=k==='s'?9:26;if(k==='s'){if(abs(p)>=1)return{P:[[-L,p],[L,p]],q:0};const x=-sqrt(1-p*p),q=2*acos(abs(p))*(p<0?-1:1);return{P:[[-L,p],[x,p],[x+2*L*cos(q),p+2*L*sin(q)]],q}}const P=[[-L,p]];let y=[-L,p,1,0];const f=dU[k];for(let i=0;i<900;i++){const r=hyp(y[0],y[1]),h=min(1.2,.05*r);y=MX.rk4((t,y)=>{const r=hyp(y[0],y[1]),a=f(r)/r;return[y[2],y[3],a*y[0],a*y[1]]},0,y,h);P.push([y[0],y[1]]);if(hyp(y[0],y[1])>27)break}return{P}}
 function bosh(){c.show('l',k==='e');c.show('R',k!=='s');jad();N=0;H.fill(0);J=[];T=[];const n=17,R=Rm();for(let i=0;i<n;i++){const q=yol(R*(-1+2*(i+.5)/n)+(k==='s'?.001:.004));q.L=[0];for(let j=1;j<q.P.length;j++)q.L.push(q.L[j-1]+hyp(q.P[j][0]-q.P[j-1][0],q.P[j][1]-q.P[j-1][1]));T.push(q)}if(K.still)qosh(2e4);hamma()}
 const qosh=n=>{n=Math.round(n);N+=n;const R=Rm();for(let i=0;i<n;i++){const q=chJ(R*sqrt(random()));if(q>1e-9)H[min(35,floor(q/pi*36))]++}};
 const OM=i=>2*pi*(cos(i*pi/36)-cos((i+1)*pi/36)),qm=()=>k==='s'?0:Tab[Tab.length-1][1],naz=(a,b)=>pi*(rJ(a)**2-rJ(b)**2)/(2*pi*(cos(a)-cos(b)));
 const cv=K.canvas($('#c2'),(g,w,h)=>{const R=Rm(),S=k==='s'?min(h/4.6,w/7):min(h/2/(R*1.28),w/2/7.5),x0=w*.5,y0=h/2,X=p=>[x0+S*p[0],y0-S*p[1]];line(g,[[0,y0],[w,y0]],{w:1,color:C.line});for(const q of T)line(g,q.P.map(X),{w:1.1,color:'rgba(255,146,62,.38)'});if(k==='s')Chaqnash.top(g,x0,y0,S,'v',.85);else{if(k==='e')ayl(g,x0,y0,S*c.l,{color:C.violet,dash:[5,6],fill:'rgba(174,140,255,.1)'});Chaqnash.top(g,x0,y0,9,'v')}
  const sh=w/2/S+.5;for(const b of J){const q=T[b.i],s=b.s+(k==='s'?9:26)-sh;if(s<0)continue;let a=0,z=q.L.length-1;if(s>=q.L[z])continue;while(z-a>1){const m=(a+z)>>1;q.L[m]<=s?a=m:z=m}const u=(s-q.L[a])/(q.L[z]-q.L[a]),p=X([q.P[a][0]+u*(q.P[z][0]-q.P[a][0]),q.P[a][1]+u*(q.P[z][1]-q.P[a][1])]);Chaqnash.top(g,...p,4.4,'o',.95)}});
 const p2=K.canvas($('#c2b'),(g,w,h)=>{const q0=qm(),nz=[];for(let i=0;i<=170;i++){const a=(4+i*176/171)*RAD,b=a+1*RAD;if(a>q0)nz.push([a/RAD+.5,naz(a,b)])}const Y=nz.map(p=>log10(p[1])).filter(isFinite),lo=floor(min(...Y)-.35),hi=max(lo+2,Math.ceil(max(...Y)+.15)),A=axes(g,w,h,{x:[0,180],y:[lo,hi],xl:'*χ*, °',yl:'lg(*dσ*/*dΩ*)',l:46});clip(g,A,()=>{line(g,nz.map(p=>[A.X(p[0]),A.Y(log10(p[1]))]),{w:2.4,color:C.energy});if(k==='e'){line(g,fn(x=>log10(1/4/sin(x*RAD/2)**4),4,180,160,A.X,A.Y),{w:1.6,color:C.mut,dash:[6,6]})}for(let i=0;i<36;i++){if(!H[i]||i*5*RAD<q0)continue;const s=pi*Rm()**2*H[i]/N/OM(i),e=1/sqrt(H[i]),x=A.X(i*5+2.5);line(g,[[x,A.Y(log10(s*(1+e)))],[x,A.Y(log10(s*max(.05,1-e)))]],{w:1.4,color:'rgba(255,146,62,.6)'});dot(g,x,A.Y(log10(s)),C.wave,4)}});if(k==='e')text(g,t('uziq: Kulon','dashed: Coulomb'),A.r-8,A.t+20,{align:'right',size:15,color:C.mut});if(q0>.03){line(g,[[A.X(q0/RAD),A.t],[A.X(q0/RAD),A.b]],{w:1,color:C.mut,dash:[3,5]})}});
 function out(){const o=H.reduce((a,b,i)=>i>=18?a+b:a,0),s=pi*Rm()**2,b=k==='s'?pi:null,q0=qm();K.out('#v2-out',[[t('Otilgan zarralar','Particles shot'),AS.son(N),1],[t('90° dan ortiq soçilgani','Scattered beyond 90°'),AS.son(o)],[it('σ')+'(>90°) '+t('sanoqdan','from counting'),N?G(s*o/N,3):'—',1],[it('σ')+'(>90°) '+t('formuladan','from the formula'),G(pi*rJ(pi/2)**2,3),1],k==='s'?[t('Töliq kesim','Total cross-section')+' π'+it('R')+'²',G(b,3)]:[t('Dasta çetidagi burçak','Angle at the edge of the beam'),gr(q0)]])}
 const hamma=()=>{out();cv.draw();p2.draw()};bosh();let ac=0,kt=0,qol=0;K.loop(cv,dt=>{if(K.still||!yu)return;qol+=c.n*dt;const n=floor(qol);qol-=n;qosh(n);ac+=dt;kt+=dt;const iv=1/min(34,max(8,c.n/20));while(ac>iv){ac-=iv;J.push({i:floor(random()*T.length),s:0})}for(const b of J)b.s+=dt*(k==='s'?2.6:4.5);J=J.filter(b=>b.s<60);cv.draw();if(kt>.2){kt=0;out();p2.draw()}});K.onLang(hamma);
})();

/* ===== 14.3. Sayyora tuzoği ===== */
(function(){
 let tt=0,yu=true,Y=[],D=[],kun='yer';
 const c=K.ctl('#v3-ctl',[{k:'v',uz:'Uzoqdagi tezlik '+sub('v','∞'),en:'Speed far away '+sub('v','∞'),min:1,max:70,step:.1,v:10,log:true,sig:3,sl:1,u:'km/s'},{k:'q',uz:'Qoçiş tezligi '+sub('v',2),en:'Escape velocity '+sub('v',2),min:1,max:60,step:.1,v:11.2,log:true,sig:3,sl:1,u:'km/s'}],k=>{if(k==='q')kun='yer';bosh()});
 K.btns('#v3-btn',[['Yer','Earth',()=>{kun='yer';c.set({q:11.2});bosh()}],['Oy','The Moon',()=>{kun='oy';c.set({q:2.4});bosh()}],['Yupiter','Jupiter',()=>{kun='yupiter';c.set({q:59.5});bosh()}],['Sekin toşlar','Slow rocks',()=>{c.set({v:max(1,+(c.q/4).toPrecision(2))});bosh()}],['Pauza','Pause',()=>{yu=!yu}]]);
 const b=()=>sqrt(1+(c.q/c.v)**2);let W=[0,0,0];
 function bosh(){const n=19,B=b(),a=(c.v/c.q)**-2/2;Y=[];for(let i=0;i<n;i++){const p=B*1.55*(-1+2*(i+.5)/n)||.001;Y.push(qur(p,a,B))}D=Y.map((_,i)=>({i,s:-random()*3*B}));hamma()}
 /* a = GM/v² (sayyora radiusida) */
 function qur(p,a,B){const h=abs(p)<B,s=-1,r=p/a,L=B*7,Q0=anom(r,s,-L/a),Q1=h?0:anom(r,s,L/a),P=[];let ur=false;for(let i=0;i<=260;i++){const q=kul(r,s,Q0+(Q1-Q0)*i/260),x=a*q[0],y=a*q[1];if(h&&hyp(x,y)<1){const o=P[P.length-1],k=(hyp(...o)-1)/(hyp(...o)-hyp(x,y));P.push([o[0]+k*(x-o[0]),o[1]+k*(y-o[1])]);ur=true;break}P.push([x,y])}const l=[0];for(let j=1;j<P.length;j++)l.push(l[j-1]+hyp(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]));return{P,l,h}}
 const cv=K.canvas($('#c3'),(g,w,h)=>{const B=b(),S=min(h/2/(B*1.62),w/2/(B*1.5)),x0=w*.56,y0=h/2,X=p=>[x0+S*p[0],y0-S*p[1]],a=(c.q/c.v)**2/2;line(g,[[0,y0],[w,y0]],{w:1,color:C.line});for(const q of Y)line(g,q.P.map(X),{w:q.h?1.6:1.1,color:q.h?'rgba(255,146,62,.7)':'rgba(150,170,176,.4)'});
  /* çegaraviy yöl */for(const z of[1,-1]){const q=qur(z*B*1.0005,a,B);line(g,q.P.map(X),{w:2,color:C.pass,dash:[8,6]})}line(g,[[0,y0-S*B],[w,y0-S*B]],{w:1,color:C.line,dash:[3,6]});line(g,[[0,y0+S*B],[w,y0+S*B]],{w:1,color:C.line,dash:[3,6]});
  if(S>=4)AS.shar(g,x0,y0,S,kun);else dot(g,x0,y0,C.energy,S);const xr=26;arrow(g,xr,y0,xr,y0-S*B,{color:C.ink,w:2});text(g,'*ρ*_{max}',xr+9,y0-S*B/2+6,{size:18});
  for(const d of D){const q=Y[d.i],s=d.s;if(s<0)continue;const n=q.l.length-1;if(s>=q.l[n]){if(q.h&&s<q.l[n]+B*.5){const u=(s-q.l[n])/(B*.5);Chaqnash.top(g,...X(q.P[n]),4+9*u,'w',.8*(1-u))}continue}let i=0,z=n;while(z-i>1){const m=(i+z)>>1;q.l[m]<=s?i=m:z=m}const u=(s-q.l[i])/(q.l[z]-q.l[i]);Chaqnash.top(g,...X([q.P[i][0]+u*(q.P[z][0]-q.P[i][0]),q.P[i][1]+u*(q.P[z][1]-q.P[i][1])]),3.8,q.h?'o':'s',.95)}});
 const p2=K.canvas($('#c3b'),(g,w,h)=>{const f=x=>1+1/x/x,x=c.v/c.q,xm=max(3,Math.ceil(x*1.1)),ym=max(6,min(60,f(x)*1.25)),A=axes(g,w,h,{x:[0,xm],y:[0,ym],xl:'*v*_∞/*v*_2',yl:'*σ*/π*R*^2',l:46});clip(g,A,()=>{line(g,[[A.l,A.Y(1)],[A.r,A.Y(1)]],{w:1.8,color:C.mut,dash:[7,6]});line(g,fn(f,.05,xm,300,A.X,A.Y),{w:2.6,color:C.wave});Chaqnash.top(g,A.X(x),A.Y(min(f(x),ym)),7,'o')});text(g,t('sayyoraning öz yuzasi','the area of the planet itself'),A.r-6,A.Y(1)+21,{align:'right',size:15,color:C.mut})});
 function out(){const B=b();K.out('#v3-out',[[t('Tutiş doirasi ','Capture circle ')+sub('ρ','max')+'/'+it('R'),F(B,2),1],[t('Kesim ','Cross-section ')+it('σ')+'/π'+it('R')+'²',F(B*B,2),1],[t('Sirtga uriliş tezligi','Speed at the surface'),F(hyp(c.v,c.q),1)+' km/s'],[t('Kesimning tortişiş hissasi','Part of it due to gravity'),F(100*(1-1/B/B),0)+'%']])}
 const hamma=()=>{out();cv.draw();p2.draw()};bosh();if(K.still)D.forEach((d,i)=>d.s=b()*(4+i%4*.6));K.loop(cv,dt=>{if(K.still||!yu)return;const B=b();for(const d of D){d.s+=dt*B*1.5;if(d.s>Y[d.i].l[Y[d.i].l.length-1]+B*.5)d.s=-random()*B}cv.draw()});K.onLang(hamma);
})();

/* ===== 14.1-masala. Halqa va konus ===== */
(function(){
 const c=K.ctl('#p1-ctl',[{k:'R',uz:'Şar radiusi '+it('R'),en:'Radius of the ball '+it('R'),min:.5,max:10,step:.1,v:2,u:['sm','cm']},{k:'a',uz:'Burçak '+sub('χ',1),en:'Angle '+sub('χ',1),min:0,max:180,step:1,v:60,u:'°'},{k:'b',uz:'Burçak '+sub('χ',2),en:'Angle '+sub('χ',2),min:0,max:180,step:1,v:90,u:'°'}],()=>upd());
 K.btns('#p1-pre',[['Orqaga','Backwards',()=>{c.set({a:90,b:180});upd()}],['Oldinga','Forwards',()=>{c.set({a:0,b:90});upd()}],['Tor halqa','A narrow ring',()=>{c.set({a:88,b:92});upd()}]]);
 const his=()=>{const a=min(c.a,c.b)*RAD,b=max(c.a,c.b)*RAD,p=cos(a/2),q=cos(b/2);return{a,b,p,q,s:pi*c.R**2*(p*p-q*q),O:2*pi*(cos(a)-cos(b))}};
 const cv=K.canvas($('#p1-c'),(g,w,h)=>{const q=his(),tor=w<520,R=min(w*(tor?.15:.14),h*.27),xa=w*.2,xb=w*.66,y=h/2;ayl(g,xa,y,R,{fill:'rgba(174,140,255,.16)',color:C.violet,w:1.6});halqaT(g,xa,y,R*q.p,R*q.q,'rgba(94,214,205,.6)');dot(g,xa,y,C.ink,3);text(g,t('old tomondan','from the front'),xa,y+R+28,{align:'center',size:15,color:C.mut});
  g.save();g.beginPath();g.rect(xa+R+10,0,w,h);g.clip();for(const z of[1,-1]){const L=2*w,pt=p=>{const f=2*acos(p),x=xb-R*sqrt(max(0,1-p*p));return[[xa+R+10,y-z*R*p],[x,y-z*R*p],[x+L*cos(f),y-z*(R*p+L*sin(f))]]},n=10;for(let i=0;i<=n;i++){const p=q.q+(q.p-q.q)*i/n;line(g,pt(min(.9999,p)),{w:i%n?1:2,color:i%n?'rgba(94,214,205,.45)':C.energy})}for(const o of[.12,.3,.5,.7,.9])if(o<q.q||o>q.p)line(g,pt(o),{w:1,color:'rgba(150,170,176,.3)'})}g.restore();Chaqnash.top(g,xb,y,R,'v');text(g,t('yon tomondan','from the side'),xb,h-10,{align:'center',size:15,color:C.mut})});
 function upd(){const q=his(),u=' '+t('sm²','cm²');K.out('#p1-out',[[sub('ρ',1)+' , '+sub('ρ',2),F(c.R*q.p,2)+' , '+F(c.R*q.q,2)+' '+t('sm','cm'),1],[t('Kesim ','Cross-section ')+sub('σ',12),G(q.s,3)+u,1],[t('Fazoviy burçak ','Solid angle ')+'Δ'+it('Ω'),G(q.O,3)+' sr'],[sub('σ',12)+'/Δ'+it('Ω'),q.O>1e-9?G(q.s/q.O,3)+u+'/sr':'—',1],[it('R')+'²/4',G(c.R**2/4,3)+u],[t('Töliq kesimdagi uluşi','Share of the total'),F(100*q.s/pi/c.R**2,1)+'%']]);cv.draw()}upd();K.onLang(upd);
})();

/* ===== 14.2-masala. Rezerford formulasi sonlarda ===== */
(function(){
 const c=K.ctl('#p2-ctl',[{k:'z',uz:'Zarra zaryadi '+sub('Z',1),en:'Charge of the particle '+sub('Z',1),min:1,max:10,step:1,v:2},{k:'Z',uz:'Yadro zaryadi '+sub('Z',2),en:'Charge of the nucleus '+sub('Z',2),min:1,max:92,step:1,v:79},{k:'E',uz:'Energiya '+it('E'),en:'Energy '+it('E'),min:.5,max:50,step:.1,v:5,log:true,sig:3,sl:1,u:'MeV'},{k:'x',uz:'Oğiş '+it('χ'),en:'Deflection '+it('χ'),min:5,max:180,step:1,v:90,u:'°'}],()=>upd());
 K.btns('#p2-pre',[['α va oltin','α and gold',()=>{c.set({z:2,Z:79,E:5,x:90});upd()}],['α va alyuminiy','α and aluminium',()=>{c.set({z:2,Z:13,E:7.7,x:150});upd()}],['Proton va uran','A proton and uranium',()=>{c.set({z:1,Z:92,E:3,x:120});upd()}]]);
 /* barqaror yadroning taxminiy A si */const AZ=Z=>{let a=2*Z||1;if(Z===1)return 1;for(let i=0;i<40;i++)a=2*Z*(1+.0075*a**(2/3));return Math.round(a)};
 const his=()=>{const q=MX.rez(c.z,c.Z,c.E,c.x*RAD);return{...q,R:1.2*AZ(c.Z)**(1/3)}};
 const cv=K.canvas($('#p2-c'),(g,w,h)=>{const q=his(),A=q.a,ro=max(q.rho/A,.004),r=ro*2,H=max(1.15*ro,1.25,1.5*q.R/A),S=min(h/2/H/1.12,w/2/(1.9*H)),x0=w*.55,y0=h*.56,X=p=>[x0+S*p[0],y0-S*p[1]];
  /* kul birligi α/mv² = a/2 */const P=iz(r,1,2*(w+h)/S,160).map(p=>[p[0]/2,p[1]/2]);line(g,[[0,y0],[w,y0]],{w:1,color:C.line});line(g,P.map(X),{w:2.2,color:C.wave});const chi=c.x*RAD;const rm=q.rmin/A,u=(pi+chi)/2,B=X([rm*cos(u),rm*sin(u)]);
  line(g,[[x0,y0],B],{w:1.6,color:C.violet,dash:[5,5]});Chaqnash.top(g,x0,y0,max(2.5,S*q.R/A),'v');dot(g,...B,C.violet,4);text(g,'*r*_{min}',(x0+B[0])/2+8,(y0+B[1])/2-6,{size:17,color:C.violet});const xr=24;if(S*ro>10){arrow(g,xr,y0,xr,y0-S*ro,{color:C.ink,w:2});text(g,'*ρ*',xr+9,y0-S*ro/2+6,{size:19})}
  for(let i=-14;i<=14;i++){const p=kul(r,1,anom(r,1,i*w/S/9));const z=X([p[0]/2,p[1]/2]);if(z[0]>-9&&z[0]<w+9)Chaqnash.top(g,...z,5,'o',.8)}const Lf=AS.nice(90/(S/A)),d=Lf*S/A;line(g,[[w-18-d,h-14],[w-18,h-14]],{w:1.8,color:C.mut});text(g,G(Lf,2)+' fm',w-18-d/2,h-21,{align:'center',size:14,color:C.mut})});
 function upd(){const q=his(),yo=q.rmin<q.R+(c.z>1?1.7:.9);K.out('#p2-out',[[t('Nişon masofasi ','Impact parameter ')+it('ρ'),G(q.rho,3)+' fm',1],[sub('r','min'),G(q.rmin,3)+' fm',1],[DS,G(q.ds/100,3)+t(' barn/sr',' barn/sr'),1],[it('a')+t(' (peşona-peşona)',' (head-on)'),G(q.a,3)+' fm'],[t('Yadro radiusi','Radius of the nucleus'),G(q.R,3)+' fm'],[t('Formula','The formula'),yo?t('yaramaydi: zarra yadroga tegadi','fails: the particle touches the nucleus'):t('yaraydi','holds')]]);cv.draw()}upd();K.onLang(upd);
})();

/* ===== 14.3-masala. Varaq ===== */
(function(){
 const M={o:[79,197,19.3,'Oltin','Gold'],k:[47,108,10.5,'Kumuş','Silver'],a:[13,27,2.7,'Alyuminiy','Aluminium']};let m='o';
 const c=K.ctl('#p3-ctl',[{k:'d',uz:'Varaq qalinligi '+it('d'),en:'Thickness '+it('d'),min:.05,max:10,step:.01,v:1,log:true,sig:3,sl:2,u:['mkm','µm']},{k:'E',uz:'Energiya '+it('E'),en:'Energy '+it('E'),min:1,max:10,step:.1,v:5,u:'MeV'},{k:'n',uz:'Dasta '+sub('N',0),en:'Beam '+sub('N',0),min:10,max:1e8,step:1,v:1e6,log:true,sig:2,sl:0,u:['1/s','1/s']},{k:'x',uz:'Burçak çegarasi '+sub('χ',0),en:'Limit of the angle '+sub('χ',0),min:5,max:175,step:1,v:90,u:'°'}],()=>upd());
 K.btns('#p3-pre',Object.keys(M).map(k=>[M[k][3],M[k][4],()=>{m=k;upd()}]));
 const n=()=>M[m][2]*1e3/(M[m][1]*1.66054e-27),f=x=>n()*c.d*1e-6*pi*MX.rez(2,M[m][0],c.E,x).rho**2*1e-30;
 const cv=K.canvas($('#p3-c'),(g,w,h)=>{const Y=x=>log10(max(1e-12,f(x*RAD))),a=floor(Y(170)),b=Math.ceil(max(Y(5),a+2)),A=axes(g,w,h,{x:[0,180],y:[a,b],xl:'*χ*_0, °',yl:t('lg(uluş)','lg(fraction)'),l:46});clip(g,A,()=>{K.area(g,[[A.X(0),A.Y(-1)],[A.X(180),A.Y(-1)],[A.X(180),A.Y(b)],[A.X(0),A.Y(b)]],C.violet,.12);for(const k in M){const o=m;m=k;line(g,fn(Y,3,179.5,200,A.X,A.Y),{w:k===o?2.8:1.2,color:k===o?C.wave:C.mut});m=o}line(g,[[A.X(c.x),A.b],[A.X(c.x),A.Y(Y(c.x))],[A.l,A.Y(Y(c.x))]],{w:1.2,color:C.energy,dash:[5,5]});Chaqnash.top(g,A.X(c.x),A.Y(Y(c.x)),7,'o')});text(g,t(M[m][3],M[m][4]),A.r-8,A.t+22,{align:'right',size:17,color:C.wave})});
 function upd(){const q=MX.rez(2,M[m][0],c.E,c.x*RAD),z=f(c.x*RAD);K.out('#p3-out',[[t('Sekundiga soçilgani ','Scattered per second ')+it('N'),z>.1?'—':K.sci(c.n*z,2),1],[t('Uluşi','Fraction'),z>.1?t('formula yaramaydi','the formula fails'):t('1 ta / ','1 in ')+AS.son(+(1/z).toPrecision(3)),1],[sub('ρ',0),G(q.rho,3)+' fm'],[it('σ')+' = π'+sub('ρ',0)+'²',G(pi*q.rho**2/100,3)+' barn'],[sub('n','at'),K.sci(n(),2)+t(' 1/m³',' 1/m³')]]);cv.draw()}upd();K.onLang(upd);
})();

/* ===== 14.4-masala. Quyoş yulduz nurini egadi ===== */
(function(){
 const Gm=1.32712e20,Rq=6.957e8,cc=2.99792458e8,c=K.ctl('#p4-ctl',[{k:'M',uz:'Massa (Quyoş massasida)',en:'Mass (in solar masses)',min:.1,max:100,step:.1,v:1,log:true,sig:3,sl:1},{k:'r',uz:'Masofa '+it('ρ')+' (Quyoş radiusida)',en:'Distance '+it('ρ')+' (in solar radii)',min:1,max:20,step:.1,v:1},{k:'v',uz:'Tezlik '+it('v')+'/'+it('c'),en:'Speed '+it('v')+'/'+it('c'),min:.01,max:1,step:.01,v:1}],()=>upd());
 K.btns('#p4-pre',[['Quyoş çetidan','At the edge of the Sun',()=>{c.set({M:1,r:1,v:1});upd()}],['Ikki radius uzoqda','Two radii away',()=>{c.set({M:1,r:2,v:1});upd()}],['Yarim tezlikli zarra','A particle at half the speed',()=>{c.set({M:1,r:1,v:.5});upd()}]]);
 const his=()=>{const n=2*Gm*c.M/(c.v*cc)**2/(c.r*Rq);return{n,o:n*(1+c.v**2)}},sek=x=>{const s=x/RAD*3600;return s<60?G(s,3)+'″':s<3600?G(s/60,3)+'′':G(s/3600,3)+'°'};
 const cv=K.canvas($('#p4-c'),(g,w,h)=>{const q=his(),R=min(h*.15,w*.08),x0=w*.56,y0=h*.74,b=R*(1+.32*(c.r-1)**.62),yb=y0-b,E={x:w-14,y:0},kat=x=>min(.42,.11*(x/8.49e-6)**.45),a=kat(q.o),a1=kat(q.n);/* nurlar kuzatuvçidan (öng) çiqadi: çapda buriladi */
  AS.shar(g,x0,y0,R,'quyosh');const xs=34,L=x0-xs,ye=yb+tan(a)*(E.x-x0),ye1=yb+tan(a1)*(E.x-x0);const f=(aa)=>{const P=[];for(let i=0;i<=60;i++){const x=xs+(E.x-xs)*i/60,u=(x-x0)/(R*1.1),y=yb+aa*R*1.1*.5*(u+sqrt(1+u*u));P.push([x,y])}return P};const p=f(tan(a)),p1=f(tan(a1));line(g,[[xs,yb],[E.x,yb]],{w:1,color:C.line,dash:[3,6]});line(g,p1,{w:1.8,color:C.energy,dash:[8,6]});line(g,p,{w:2.6,color:C.pass});
  const e=p[60],k=(p[60][1]-p[57][1])/(p[60][0]-p[57][0]),ya=e[1]-k*(e[0]-xs);line(g,[e,[xs,ya]],{w:1.3,color:C.mut,dash:[4,6]});AS.shar(g,xs,yb,6,'yulduz');g.globalAlpha=.55;AS.shar(g,xs,max(10,ya),6,'yulduz');g.globalAlpha=1;text(g,t('körinadigan örni','where it appears'),xs+18,max(18,ya)+2,{size:15,color:C.mut});text(g,t('yulduz','the star'),xs+14,yb+24,{size:15,color:C.ink});dot(g,...e,C.ink,5);
  text(g,'*χ*',x0+(E.x-x0)*.62,(yb+p[Math.round(60*(x0+(E.x-x0)*.62-xs)/(E.x-xs))][1])/2+5,{align:'center',size:18,color:C.pass})});
 function upd(){const q=his();K.out('#p4-out',[[t('Nyuton formulasi böyiça ','By Newton’s formula ')+it('χ'),sek(q.n),1],[c.v===1?t('Umumiy nisbiylik nazariyasi','General relativity'):t('Umumiy nisbiylik (zarra uçun)','General relativity (for a particle)'),sek(q.o),1],[t('Nisbati','Ratio'),F(q.o/q.n,2)],[t('Eng yaqin masofa ','Closest distance ')+it('ρ'),K.sci(c.r*Rq/1e3,2)+' km']]);cv.draw()}upd();K.onLang(upd);
})();

/* ===== 14.5-masala. Tutiş kesimi ===== */
(function(){
 let kn='yer';const PL={yer:[5.972,6371,'Yer','Earth'],mars:[.6417,3390,'Mars','Mars'],oy:[.07342,1737,'Oy','The Moon'],yupiter:[1898,69911,'Yupiter','Jupiter']};
 const c=K.ctl('#p5-ctl',[{k:'M',uz:'Massa '+it('M'),en:'Mass '+it('M'),min:.01,max:3000,step:.001,v:5.972,log:true,sig:4,sl:3,u:['·10²⁴ kg','·10²⁴ kg']},{k:'R',uz:'Radius '+it('R'),en:'Radius '+it('R'),min:500,max:1e5,step:1,v:6371,log:true,sig:4,sl:0,u:'km'},{k:'v',uz:'Uzoqdagi tezlik '+sub('v','∞'),en:'Speed far away '+sub('v','∞'),min:.5,max:70,step:.1,v:5,log:true,sig:3,sl:1,u:'km/s'}],()=>upd());
 K.btns('#p5-pre',Object.keys(PL).map(k=>[PL[k][2],PL[k][3],()=>{kn=k;c.set({M:PL[k][0],R:PL[k][1]});upd()}]));
 const his=()=>{const v2=sqrt(2*6.6743e-11*c.M*1e24/(c.R*1e3))/1e3,k=1+(v2/c.v)**2;return{v2,k,p:c.R*sqrt(k)}};let N=[];for(let i=0;i<260;i++)N.push([random()*2-1,random()*2-1]);
 const cv=K.canvas($('#p5-c'),(g,w,h)=>{const q=his(),B=sqrt(q.k),S=min(w,h)/2*.8/B,x0=w/2,y0=h/2,mx=min(w,h)/2;for(const[a,b]of N){const x=x0+a*w/2,y=y0+b*h/2,i=hyp(x-x0,y-y0)<S*B;dot(g,x,y,i?C.wave:'rgba(150,170,176,.5)',i?2.8:2)}ayl(g,x0,y0,S*B,{fill:'rgba(255,146,62,.12)',color:C.pass,w:2,dash:[8,6]});AS.shar(g,x0,y0,max(2,S),kn);line(g,[[x0,y0],[x0+S*B*cos(.6),y0-S*B*sin(.6)]],{w:1.6,color:C.ink});text(g,'*ρ*_{max}',x0+S*B*cos(.6)+8,y0-S*B*sin(.6)-4,{size:18});if(S>30)text(g,'*R*',x0+S*.5,y0+S*.62,{size:17,align:'center'})});
 function upd(){const q=his();K.out('#p5-out',[[t('Tutiş radiusi ','Capture radius ')+sub('ρ','max'),AS.son(+q.p.toPrecision(4))+' km',1],[t('Kesim ','Cross-section ')+it('σ'),K.sci(pi*q.p**2,2)+' km²',1],[it('σ')+'/π'+it('R')+'²',G(q.k,3),1],[t('Qoçiş tezligi ','Escape velocity ')+sub('v',2),F(q.v2,2)+' km/s'],[t('Uriliş tezligi','Impact speed'),F(hyp(q.v2,c.v),2)+' km/s']]);cv.draw()}upd();K.onLang(upd);
})();
})();
