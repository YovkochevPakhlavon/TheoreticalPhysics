/* Elementar fizika hisoblari: brauzerda global EL, node uçun module.exports. Birliklar SI. */
const EL=(function(){
const {sin,cos,tan,sqrt,abs,atan,atan2,hypot:hyp,PI:pi,max,min}=Math,g0=9.8,rad=a=>a*pi/180,deg=a=>a*180/pi;
/* şarçaning havodagi çegaraviy tezligi (m/s): mg = ρCAv²/2 */
const chegara=(m,A,C,ro=1.2,g=g0)=>sqrt(2*m*g/(ro*C*A));
/* h balandlikdan (yer y=0) v0, al ostida otilgan jism, havosiz */
const otish=(v0,al,h=0,g=g0)=>{const c=cos(al),s=sin(al),vy=v0*s,T=(vy+sqrt(vy*vy+2*g*h))/g;return{T,L:v0*c*T,H:h+(vy>0?vy*vy/(2*g):0),t1:max(0,vy/g),v:sqrt(v0*v0+2*g*h),b:atan2(g*T-vy,v0*c),at:t=>[v0*c*t,h+vy*t-g*t*t/2],y:x=>h+x*tan(al)-g*x*x/(2*v0*v0*c*c)}};
/* eng uzoq uçiş burçagi */
const engUzoq=(v0,h=0,g=g0)=>atan(v0/sqrt(v0*v0+2*g*h));
/* kvadratik havo qarşiligi bilan uçiş: vt — çegaraviy tezlik (Infinity — havosiz). nuqtalar [t,x,y,vx,vy] */
const havo=(v0,al,h,vt,g=g0,dt=.002)=>{const k=g/(vt*vt);let x=0,y=h,u=v0*cos(al),v=v0*sin(al),t=0;const P=[[0,x,y,u,v]],f=(u,v)=>{const w=hyp(u,v);return[-k*w*u,-g-k*w*v]};
 for(let i=0;i<2e5;i++){const[a,b]=f(u,v),um=u+a*dt/2,vm=v+b*dt/2,[c,d]=f(um,vm),X=x+um*dt,Y=y+vm*dt,U=u+c*dt,V=v+d*dt;if(Y<0&&V<0){const q=y/(y-Y);P.push([t+q*dt,x+q*(X-x),0,u+q*(U-u),v+q*(V-v)]);break}x=X;y=Y;u=U;v=V;t+=dt;P.push([t,x,y,u,v])}
 return P};
const vaqtda=(P,t)=>{if(t<=0)return P[0];const n=P.length-1;if(t>=P[n][0])return P[n];let a=0,b=n;while(b-a>1){const m=(a+b)>>1;P[m][0]<=t?a=m:b=m}const q=(t-P[a][0])/(P[b][0]-P[a][0]);return P[a].map((v,i)=>v+q*(P[b][i]-v))};
/* havoda tik tuşiş (v0=0): bosib ötilgan yöl */
const tush=(t,vt,g=g0)=>vt===Infinity?g*t*t/2:vt*vt/g*Math.log(Math.cosh(g*t/vt));
const tushVaqti=(h,vt,g=g0)=>vt===Infinity?sqrt(2*h/g):vt/g*Math.acosh(Math.exp(g*h/(vt*vt)));
/* quduq: umumiy vaqt t, tovuş tezligi c */
const quduq=(t,c,g=g0)=>{const t1=(-c+sqrt(c*c+2*g*c*t))/g;return{t1,h:g*t1*t1/2,h0:g*t*t/2}};
/* (x,y) nuqtadan ötiş uçun al burçakda kerakli tezlik; ötib bölmasa null */
const kerakTezlik=(x,y,al,g=g0)=>{const d=x*tan(al)-y;return d>0&&cos(al)>0?sqrt(g*x*x/(2*cos(al)**2*d)):null};
/* (x,y) ga yetadigan eng kiçik tezlik */
const engKichik=(x,y,g=g0)=>{const v=sqrt(g*(y+hyp(x,y)));return{v,al:atan(v*v/(g*x))}};
/* ---------- 2-mavzu ---------- */
/* lift: tinç holatdan h ga kötariladi, tezlaniş a, eng katta tezlik u */
const lift=(a,u,h)=>{if(u*u/a>h)u=sqrt(a*h);const t1=u/a,t2=(h-u*u/a)/u,T=2*t1+t2;return{T,t1,t2,u,at:t=>{if(t<=0)return{y:0,v:0,a:0};if(t<t1)return{y:a*t*t/2,v:a*t,a};if(t<t1+t2)return{y:u*t1/2+u*(t-t1),v:u,a:0};if(t<T)return{y:h-a*(T-t)**2/2,v:a*(T-t),a:-a};return{y:h,v:0,a:0}}}};
/* qiya tekislikdagi m1 va blokdan osilgan m2: a > 0 — yuk pastga */
const boglangan=(m1,m2,al,mu,g=g0)=>{const d=(m2-m1*sin(al))*g,f=mu*m1*g*cos(al);if(abs(d)<=f+1e-9)return{a:0,T:m2*g,f:d};const s=Math.sign(d),a=(d-s*f)/(m1+m2);return{a,T:m2*(g-a),f:s*f}};
const GM=3.986e14,RY=6.371e6;
/* Yerdan h balandlikda gorizontal v0 bilan otilgan snaryad: [t,x,y], markaz (0,0) */
const orbita=(h,v0,tmax=6e5)=>{let x=0,y=RY+h,u=v0,v=0,t=0,b=0,q0=pi/2;const P=[[0,x,y]],r0=y,E=v0*v0/2-GM/r0,ax=E<0?-GM/2/E:Infinity,Tq=E<0?2*pi*sqrt(ax**3/GM):Infinity,f=(x,y)=>{const r=hyp(x,y),k=-GM/r**3;return[k*x,k*y]};let yer=false;
 for(let i=0;i<20000&&t<min(Tq,tmax);i++){const r=hyp(x,y),dt=min(Tq-t+1e-6,.004*2*pi*sqrt(r**3/GM));let[a,c]=f(x,y),um=u+a*dt/2,vm=v+c*dt/2,X=x+um*dt,Y=y+vm*dt;[a,c]=f(X,Y);u=um+a*dt/2;v=vm+c*dt/2;x=X;y=Y;t+=dt;P.push([t,x,y]);if(hyp(x,y)<RY){yer=true;break}if(hyp(x,y)>RY*60)break}
 return{P,yer,E,T:Tq,a:ax,r2:E<0?2*ax-r0:Infinity}};
const yoldosh=h=>{const r=RY+h;return{r,v:sqrt(GM/r),T:2*pi*sqrt(r**3/GM),g:GM/r/r}};
/* ---------- 3-mavzu ---------- */
/* gorizontal itariş F, massa m: tinç bölsa f=F */
const ishqalanish=(F,m,ms,mk,g=g0)=>F<=ms*m*g?{f:F,a:0}:{f:mk*m*g,a:(F-mk*m*g)/m};
/* dumalaş: I=βmR² */
const dumalash=(be,al,mu=Infinity,g=g0)=>{const ok=be===0||tan(al)<=mu*(1+be)/be;return ok?{ok,a:g*sin(al)/(1+be),f:be/(1+be)*sin(al)*g}:{ok,a:g*(sin(al)-mu*cos(al)),f:mu*cos(al)*g}};
/* silliq devorga suyangan narvon: kerakli va mumkin bölgan işqalaniş */
const narvon=(m,M,l,x,al,mu,g=g0)=>{const N2=(m*l/2+M*x)*g/(l*tan(al)),N1=(m+M)*g;return{N1,N2,bor:mu*N1,xm:(mu*(m+M)*l*tan(al)-m*l/2)/M}};
/* massali blok */
const blok=(m1,m2,M,g=g0)=>{const a=(m2-m1)*g/(m1+m2+M/2);return{a,T1:m1*(g+a),T2:m2*(g-a)}};
/* qiyşaygan quti qirrasi atrofida: θ(t) ; b — eni, hc — oğirlik markazi balandligi, H — böyi */
const qulash=(b,H,hc,q0,g=g0)=>{const r=hyp(b/2,hc),qc=atan(b/2/hc),I=(b*b+H*H)/12+(hc-H/2)**2+(b*b/4);let q=q0,w=0,t=0;const P=[[0,q]],k=g*r/(I+hc*hc-(hc-H/2)**2),dt=.002;while(t<4){w+=k*sin(q-qc)*dt;q+=w*dt;t+=dt;if(q<=0){q=0;w=0;P.push([t,0]);break}if(q>=pi/2){P.push([t,pi/2]);break}P.push([t,q])}return{P,qc,r}};
/* ---------- 4-mavzu ---------- */
/* mayatnikning aniq davri / kiçik burçak davri (arifmetik-geometrik örta) */
const mayatnik=q=>{let a=1,b=cos(q/2);for(let i=0;i<8;i++)[a,b]=[(a+b)/2,Math.sqrt(a*b)];return 1/a};
/* qöl a·cos ωt qimirlaganda yuk amplitudasi / a va faza keçikişi */
const rezonans=(w,w0,b)=>({A:w0*w0/hyp(w0*w0-w*w,2*b*w),f:Math.atan2(2*b*w,w0*w0-w*w)});
/* boğlangan mayatniklar: W2 — xususiy ω² lar, c — boğlaniş; hamma hammasi bilan; har h sekundda θ */
const boglam=(W2,c,q0,T,h=.02)=>{const n=W2.length,q=q0.slice(),v=W2.map(()=>0),P=[q.slice()],k=4,d=h/k,a=i=>{let s=-W2[i]*q[i];for(let j=0;j<n;j++)s+=c*(q[j]-q[i]);return s};for(let t=0;t<T;t+=h){for(let m=0;m<k;m++){for(let i=0;i<n;i++)v[i]+=a(i)*d/2;for(let i=0;i<n;i++)q[i]+=v[i]*d;for(let i=0;i<n;i++)v[i]+=a(i)*d/2}P.push(q.slice())}return P};
/* ---------- 5-mavzu ---------- */
/* töğri çiziq böylab u tezlikda ötayotgan manba (yöldan d masofa, t=0 da yonida): t onda eşitilgan çastota / ν₀ */
const dopler=(u,v,d,t)=>{/* t = s + r(s)/v tenglamadan nurlaniş oni s */let s=t;for(let i=0;i<60;i++){const r=hyp(u*s,d),f=s+r/v-t,k=1+u*u*s/r/v;s-=f/k}const r=hyp(u*s,d);return{s,n:1/(1+u*u*s/r/v),r}};
const tovushTez=c=>331*sqrt(1+c/273);
/* ---------- 6-mavzu (bosim Pa, temperatura °C) ---------- */
const Rg=8.31,Mh=.029,havoZ=(c,p=101300)=>p*Mh/Rg/(c+273);
/* havo şari: V m³, m yuk kg, içki va taşqi temperatura; kötara oladigan massa va muvozanat balandligi (izotermik atmosfera) */
const havoShar=(V,m,ti,t0)=>{const r0=havoZ(t0),r=havoZ(ti),L=(r0-r)*V;return{r0,r,L,h:L>m?Rg*(t0+273)/Mh/g0*Math.log(L/m):0}};
/* simobli nayça: l simob ustuni va p0 (mm sim. ust.), a — oçiq uçining vertikaldan burçagi; gorizontal holatda havo ustuni 360 mm (p0=750 da) */
const nayca=(l,p0,a)=>{const p=p0+l*cos(a);return{p,L:270000/p}};
/* ---------- 7-mavzu (hajm l, bosim atm, temperatura K; boşlanğiç holat 1 l, 1 atm, 300 K) ---------- */
/* dvigatel sikli: tur 'otto' | 'dizel' | 'tort', r — siqiş darajasi (tort uçun hajm nisbati), T3 — eng yuqori temperatura, g=γ.
   P — sikl uçlari [V,T], b — bosqiçlar turi (Q adiabata, V izoxora, p izobara), q — har bosqiçda olingan issiqlik (p₁V₁ birligida) */
const sikl=(tur,r,T3,g=1.4)=>{const T1=300,cv=1/(g-1),cp=g*cv;let P,b;if(tur==='tort'){const Ta=T3/r;P=[[1/r,T1/r],[1/r,Ta],[1,T3],[1,T1]];b='VpVp'}else{const T2=T1*r**(g-1);P=tur==='otto'?[[1,T1],[1/r,T2],[1/r,T3],[1,T3*r**(1-g)]]:[[1,T1],[1/r,T2],[T3/T2/r,T3],[1,T3*(T3/T2/r)**(g-1)]];b=tur==='otto'?'QVQV':'QpQV'}
 const q=[...b].map((k,i)=>{const d=(P[(i+1)%4][1]-P[i][1])/T1;return k==='Q'?0:k==='V'?cv*d:cp*d}),Q1=q.reduce((s,x)=>s+max(0,x),0),A=q.reduce((s,x)=>s+x,0),Ts=P.map(z=>z[1]);
 const at=z=>{const i=min(3,Math.floor(z*4)),u=z*4-i,[Va,Ta]=P[i],[Vb,Tb]=P[(i+1)%4];let V,T;if(b[i]==='V'){V=Va;T=Ta+(Tb-Ta)*u}else{V=Va+(Vb-Va)*u;T=b[i]==='p'?Ta*V/Va:Ta*(Va/V)**(g-1)}return{i,V,T,p:T/T1/V}};
 return{P,b,q,Q1,A,Q2:Q1-A,eta:A/Q1,karno:1-Math.min(...Ts)/max(...Ts),at}};
/* boşlanğiç holatdan jarayon: tur T|p|V|Q, k — hajm nisbati (V uçun bosim nisbati), n mol, i erkinlik darajasi */
const jarayon=(tur,k,n,T,i)=>{const g=(i+2)/i,R=8.31,T2=tur==='T'?T:tur==='Q'?T*k**(1-g):T*k,U=i/2*n*R*(T2-T),A=tur==='T'?n*R*T*Math.log(k):tur==='p'?n*R*(T2-T):tur==='V'?0:-U;return{T2,U,A,Q:tur==='Q'?0:U+A}};
/* ---------- 8-mavzu (temperatura °C, bosim kPa) ---------- */
/* töyingan buğ bosimi (Bak formulasi), unga teskari funksiya, şudring nuqtasi, höl termometr, balandlikdagi bosim */
const pToyin=t=>.61121*Math.exp((18.678-t/234.5)*(t/(257.14+t)));
const yech=(f,a,b)=>{for(let i=0;i<60;i++){const m=(a+b)/2;f(m)>0?b=m:a=m}return(a+b)/2};
const qaynash=p=>yech(t=>pToyin(t)-p,-60,200),shudring=(t,f)=>qaynash(f*pToyin(t)),holTermo=(t,f,p0=101.3)=>f>=1?t:yech(w=>pToyin(w)-6.6e-4*p0*(t-w)-f*pToyin(t),-20,t),balandBosim=h=>101.325*(1-2.25577e-5*h)**5.2559;
/* dinamometrdagi kub: zj, zs — ziçliklar, a — qirra (m), h — pastki yoqning berilgan çuqurligi (m) */
const botiq=(zj,zs,a,h,g=g0)=>{const m=zj*a**3,q=min(max(0,h),zj<zs?a*zj/zs:Infinity),b=min(q,a),F=zs*g*a*a*b;return{m,h:h<0?h:q,b,F,D:max(0,m*g-F),suz:zj<zs}};
/* muz (0 °C) va suv: oxirgi holat */
const muzSuv=(m1,t1,m2,c=4.19,L=333)=>{const Q=c*m1*t1,e=min(m2,Q/L);return{e,qoldi:m2-e,t:e<m2?0:(Q-L*m2)/c/(m1+m2)}};
/* ---------- 9-mavzu (zaryad nC, masofa m, maydon V/m) ---------- */
const kq=8.99,E0=8.85e-12,QE=1.602e-19,ME=9.109e-31;
/* nuqtaviy zaryadlar Q=[[x,y,q]…] maydoni */
const zarMaydon=(Q,x,y)=>{let X=0,Y=0,f=0;for(const[a,b,q]of Q){const u=x-a,v=y-b,r=Math.hypot(u,v)||1e-9;X+=kq*q*u/r**3;Y+=kq*q*v/r**3;f+=kq*q/r}return{X,Y,E:Math.hypot(X,Y),f}};
/* q1 dan nol nuqtagaça masofa (musbati q2 tomonga); teng va qarama-qarşi zaryadda yöq */
const nolNuqta=(a,b,d)=>{const s=Math.sqrt(Math.abs(b/a));return a*b>0?d/(1+s):Math.abs(s-1)<1e-9?null:d/(1-s)};
/* bitta nuqtadan osilgan ikki şarça: m (g), l (m), q (nC) → ip burçagi */
const osma=(m,l,q)=>{const f=a=>m*1e-3*g0*Math.tan(a)-kq*q*q*1e-9/(2*l*Math.sin(a))**2;return yech(f,1e-5,Math.PI/2-1e-6)};
/* yassi kondensatorga kirgan elektron: v (m/s), l,d (m), U (V) */
const elektron=(v,l,d,U)=>{const a=QE*U/ME/d,t=l/v,y=a*t*t/2,urildi=y>d/2,tu=urildi?Math.sqrt(d/a):t;return{a,t,y,urildi,x:v*tu,al:Math.atan(a*t/v)}};
/* bir jinsli maydondagi silindr (eps=Infinity — metall): nisbiy maydon, R=1 */
const silindr=(e,x,y)=>{const k=e===Infinity?1:(e-1)/(e+1),r2=x*x+y*y;return r2<1?{X:1-k,Y:0}:{X:1+k*(x*x-y*y)/r2/r2,Y:2*k*x*y/r2/r2}};
const yassi=(S,d,e=1)=>e*E0*S/d;
/* ---------- 10-mavzu ---------- */
/* manba (E, r) va ikki rezistor; par — parallel */
const zanjir=(E,r,a,b,par)=>{const R=par?(a&&b?a*b/(a+b):0):a+b,I=R+r>0?E/(R+r):Infinity,U=E-I*r,I1=par?(a?U/a:b?I:I/2):I,I2=par?I-I1:I;return{R,I,U,I1,I2,U1:par?U:I*a,U2:par?U:I*b}};
/* tartibli harakat tezligi, m/s: I (A), S (mm²), n (10²⁸ m⁻³) */
const dreyf=(I,S,n)=>I/(QE*n*1e28*S*1e-6);
/* mis solişturma qarşiligi (Blox–Gryunayzen, Θ = 343 K), 0 °C dagiga nisbatan; qoldiq qarşilik 1 % */
const bg=T=>{const m=343/T,n=200;let s=0;for(let i=1;i<=n;i++){const x=m*(i-.5)/n;s+=x**5/((Math.exp(x)-1)*(1-Math.exp(-x)))*m/n}return s/m**5},bg0=bg(273.15),mis=T=>.01+.99*bg(T)/bg0;
/* termorezistor (10 kΩ, B = 3950 K), kΩ */
const termo=T=>10*Math.exp(3950*(1/T-1/298.15));
/* ötaötkazgiç YBCO: 1 m, 1 mm² namunaning qarşiligi, Ω */
const ybco=T=>T<=92?0:1.5*T/300;
/* çoynak: quvvat P (W), suv m (kg), isrof k (W/K) */
const choynak=(P,m,k=.5,T0=20,T1=100,c=4190)=>{const C=c*m,t=k?-C/k*Math.log(1-k*(T1-T0)/P):C*(T1-T0)/P;return{t,W:P*t/3.6e6,at:s=>s>=t?T1:k?T0+P/k*(1-Math.exp(-k*s/C)):T0+P*s/C}};
/* liniya: P (W) boşidagi quvvat, U (V), l (m), S (mm²), alyumin sim */
const liniya=(P,U,l,S,ro=2.8e-8)=>{const I=P/U,R=ro*2*l/(S*1e-6),d=I*I*R;return{I,R,d,k:d/P,U2:U-I*R}};
/* ---- 11-mavzu: magnit maydon (SI) ---- */
/* töliq elliptik integrallar K(k²), E(k²): arifmetik-geometrik örtaça */
const ellip=m=>{let a=1,b=sqrt(1-m),c=sqrt(m),S=m/2,p=1;for(let i=0;i<30&&c>1e-15;i++){const n=(a+b)/2;c=(a-b)/2;b=sqrt(a*b);a=n;S+=p*c*c;p*=2}const K=pi/2/a;return[K,K*(1-S)]};
/* a radiusli halqa, 1 A: öq böylab va radius böylab maydon hamda oqim funksiyasi ρAφ */
const halqaB=(a,z,r)=>{r=max(r,1e-9);const q=(a-r)**2+z*z,b=sqrt((a+r)**2+z*z),m=min(1-1e-14,4*a*r/b/b),[K,E]=ellip(m),c=2e-7,s=a*a+r*r+z*z;return{z:c/b*((2*a*a-s)/q*E+K),r:c*z/(b*r)*(s/q*E-K),psi:c*b*((1-m/2)*K-E)}};
const simB=(I,r)=>2e-7*I/r;
/* magnit maydondagi zarra: zaryad q (e), massa m (kg) */
const lorens=(q,m,v,B)=>{const T=2*pi*m/(abs(q)*QE*B);return{r:m*v/(abs(q)*QE*B),T,F:abs(q)*QE*v*B,E:m*v*v/2/QE}};
const MP=1.67262e-27,MAL=6.64466e-27,AMB=1.66054e-27;
/* ---------- 12. Elektromagnit induksiya ---------- */
/* öqdagi m momentli magnitçaning a radiusli halqadan ötgan oqimi (öram uçun) va uning z böyiça hosilasi */
const PI=Math.PI,dipOqim=(m,a,z)=>2e-7*PI*m*a*a/(a*a+z*z)**1.5,dipHosila=(m,a,z)=>-6e-7*PI*m*a*a*z/(a*a+z*z)**2.5;
/* ingiçka devorli naydagi magnitça: qarşilik koeffitsiyenti F=kv (w — devor, a — radius, sig — ötkazuvçanlik), barqaror tezlik */
const nayK=(m,a,w,sig)=>45*(4e-7*PI)**2*m*m*sig*w/(1024*a**4),naySig=5.9e7;
/* qovuşqoq qarşilikdagi harakat (relsdagi sterjen, naydagi magnit): m v'=F−kv. t paytdagi tezlik va yöl */
const tormoz=(m,F,k,v0,t)=>{if(k<=0)return{v:v0+F*t/m,x:v0*t+F*t*t/2/m,vb:Infinity,tau:Infinity};const T=m/k,vb=F/k,e=Math.exp(-t/T);return{v:vb+(v0-vb)*e,x:vb*t+(v0-vb)*T*(1-e),vb,tau:T}};
/* x yölni ötiş vaqti; yetib bormasa Infinity */
const tormozVaqt=(m,F,k,v0,x)=>{const f=t=>tormoz(m,F,k,v0,t).x;let b=1e-3;while(f(b)<x){b*=2;if(b>1e5)return Infinity}let a=0;for(let i=0;i<60;i++){const c=(a+b)/2;f(c)<x?a=c:b=c}return(a+b)/2};
/* 13-mavzu: sönuvçi kontur, ketma-ket RLC zanjir, mikrotölqinli peç naqşi (soddalaştirilgan turğun tölqin) */
const kontur=(q0,L,Cs,R,t)=>{const b=R/2/L,w2=1/L/Cs,d=w2-b*b,e=Math.exp(-b*t);if(Math.abs(d)<1e-9*w2)return{q:q0*e*(1+b*t),i:-q0*e*w2*t};if(d>0){const w=Math.sqrt(d);return{q:q0*e*(cos(w*t)+b/w*sin(w*t)),i:-q0*e*w2/w*sin(w*t)}}const k=Math.sqrt(-d),u=Math.exp((k-b)*t),v=Math.exp(-(k+b)*t);return{q:q0/2*((1+b/k)*u+(1-b/k)*v),i:-q0*w2/2/k*(u-v)}};
const rlc=(U,R,L,Cs,f)=>{const w=2*Math.PI*f,XL=w*L,XC=1/w/Cs,Z=hyp(R,XL-XC);return{XL,XC,Z,I:U/Z,f:Math.atan2(XL-XC,R)}};
const naqsh=(x,y,la)=>cos(2*Math.PI*(x+1.8)/la)**2*(.25+.75*cos(2*Math.PI*(y+2)/la/2.6)**2);
const naqshHalqa=(r,la,n=72)=>{let s=0;for(let i=0;i<n;i++){const a=2*Math.PI*i/n;s+=naqsh(r*cos(a),r*sin(a),la)}return s/n};
/* ---------- 14-mavzu: geometrik optika (burçaklar radianda, normaldan) ---------- */
/* n1 → n2 çegarada: g — siniş burçagi (null — töla içki qaytiş), R — qaytgan energiya ulişi (Frenel, qutblanmagan nur) */
const sinish=(n1,n2,a)=>{const s=n1/n2*sin(a);if(s>=1)return{g:null,R:1};const g=Math.asin(s),c=cos(a),d=cos(g),p=(n1*c-n2*d)/(n1*c+n2*d),q=(n1*d-n2*c)/(n1*d+n2*c);return{g,R:(p*p+q*q)/2}};
const chegaraviy=(n1,n2=1)=>n1>n2?Math.asin(n2/n1):null;
/* suv ostidagi h çuqurlikdagi nuqta: köz normaldan a burçakda qaraydi → qanday çuqurlikda körinadi va tasvir nur çiqqan nuqtadan gorizontal qança orqada */
const tuyulma=(n,h,a)=>{const g=Math.asin(sin(a)/n),y=h*cos(a)**3/(n*cos(g)**3);return{g,x:h*tan(g),y,dx:y*tan(a)}};
/* prizma: A — sindiruvçi burçak, a — tuşiş burçagi; d — umumiy oğiş (null — içkarida töla qaytdi) */
const prizma=(A,n,a)=>{const r1=Math.asin(sin(a)/n),r2=A-r1,s=n*sin(r2);return Math.abs(s)>=1?{r1,r2,a2:null,d:null}:{r1,r2,a2:Math.asin(s),d:a+Math.asin(s)-A}};
/* sindiriş körsatkiçi, l — tölqin uzunligi, μm */
const NL={suv:l=>1.324+.0031/l/l,kron:l=>1.5046+.0042/l/l,flint:l=>1.728+.01342/l/l};
/* yomğir tomçisi: b — öqdan masofa (radius ulişida); nurning orqaga qaytiş burçagi (kamalak radiusi) */
const tomchi=(b,n)=>{const i=Math.asin(b),r=Math.asin(b/n);return{i,r,q:4*r-2*i}};
/* disk şaklidagi manba (radiusi a) va tösiq (R): ekranning x nuqtasidan manbaning qança qismi körinadi */
const soya=(a,R,l1,l2,x)=>{const p=a/(l1+l2),q=R/l2,d=abs(x)*(1/l2-1/(l1+l2));if(d>=p+q)return 1;if(d<=q-p)return 0;if(d<=p-q)return 1-q*q/p/p;const u=Math.acos((d*d+p*p-q*q)/2/d/p),v=Math.acos((d*d+q*q-p*p)/2/d/q),S=p*p*(u-sin(2*u)/2)+q*q*(v-sin(2*v)/2);return 1-S/(pi*p*p)};
/* eng tez yöl: qumda v1, suvda v2; boşlanğiç nuqta qirğoqdan h1, oxirgisi h2 masofada, gorizontal farq L */
const yolVaqti=(v1,v2,h1,h2,L,x)=>hyp(h1,x)/v1+hyp(h2,L-x)/v2;
const engTez=(v1,v2,h1,h2,L)=>{let a=0,b=L;for(let i=0;i<80;i++){const x=(a+b)/2;x/hyp(h1,x)/v1-(L-x)/hyp(h2,L-x)/v2<0?a=x:b=x}return(a+b)/2};
/* ikki közgu orasidagi burçak f, nur yönalişi t va boşlanğiç nuqta p: siniq çiziq nuqtalari (közgular uçi koordinata boşida, uzunligi L) */
const ikkiKozgu=(f,p,t,L)=>{const P=[p];let[x,y]=p,u=cos(t),v=sin(t);for(let k=0;k<20;k++){let m=Infinity,z=-1;for(const[i,a]of[0,f].entries()){const nx=-sin(a),ny=cos(a),w=u*nx+v*ny;if(abs(w)<1e-12)continue;const s=-(x*nx+y*ny)/w,r=(x+u*s)*cos(a)+(y+v*s)*sin(a);if(s>1e-9&&s<m&&r>0&&r<=L){m=s;z=a}}if(z<0)break;x+=u*m;y+=v*m;P.push([x,y]);const c=cos(2*z),q=sin(2*z);[u,v]=[u*c+v*q,u*q-v*c]}return{P,u,v,n:P.length-1}};
/* egilgan suv oqimidagi nur: v0 — oqim tezligi (m/s), d — yöğonligi (m), y0 — nurning kiriş balandligi (−1…1, öqdan), n; g — oğirlik tezlaniş */
const oqimNur=(v0,d,y0,n,H,g=g0)=>{const N=700,T=sqrt(2*H/g)*1.05,U=[],D=[];for(let i=0;i<=N;i++){const t=T*i/N,vx=v0,vy=-g*t,w=hyp(vx,vy),e=d/2*sqrt(v0/w),x=v0*t,y=-g*t*t/2;U.push([x-vy/w*e,y+vx/w*e]);D.push([x+vy/w*e,y-vx/w*e])}
 const P=[[-.02,y0*d/2],[0,y0*d/2]];let[x,y]=P[1],u=1,v=0,chiq=null,k=0,ol=-1;while(k++<400){let b=null;for(const[j,Z]of[U,D].entries())for(let i=0;i<N;i++){const[a,c]=Z[i],[e,f]=Z[i+1],p=e-a,q=f-c,z=u*q-v*p;if(abs(z)<1e-18)continue;const s=((a-x)*q-(c-y)*p)/z,m=((a-x)*v-(c-y)*u)/z;if(s>1e-7&&m>=-1e-9&&m<=1+1e-9&&(!b||s<b.s))b={s,p,q,j}}if(!b)break;x+=u*b.s;y+=v*b.s;P.push([x,y]);const L=hyp(b.p,b.q);let nx=-b.q/L,ny=b.p/L,c=u*nx+v*ny;if(c<0){nx=-nx;ny=-ny;c=-c}const si=sqrt(max(0,1-c*c));if(n*si<1){const co=sqrt(1-n*n*si*si);chiq=[n*u+(co-n*c)*nx,n*v+(co-n*c)*ny];break}u-=2*c*nx;v-=2*c*ny}return{U,D,P,chiq}};
/* ---------- 15-mavzu: linzalar ---------- */
/* yupqa linza: d — jism, natijada tasvir masofasi (işorali) va çiziqli kattalaştiriş */
const linza=(f,d)=>{if(Math.abs(d-f)<1e-9)return{d:Infinity,g:-Infinity};const q=d*f/(d-f);return{d:q,g:-q/d}};
/* ikki linza, l — oralari; d2 = l − d1' (manfiy bölişi ham mumkin: mavhum buyum) */
const ikkiLinza=(f1,f2,l,d1)=>{const a=linza(f1,d1),d2=l-a.d,b=isFinite(a.d)?linza(f2,d2):{d:f2,g:NaN};return{d1:a.d,g1:a.g,d2,d:b.d,g2:b.g,g:isFinite(a.d)?a.g*b.g:NaN}};
/* linza yasovçilar formulasi, radiuslar m da (tekis sirt — Infinity) */
const yasovchi=(nl,nm,R1,R2)=>(nl/nm-1)*(1/R1+1/R2);
/* közoynakli köz: u — uzoq nuqta (1/m), k — akkomodatsiya zaxirasi (dptr), g — linza, V=1/d. e — yetişmagan yoki ortiqça optik kuç (0 — aniq) */
const koz=(u,k,g,V)=>{const q=V-g;return{q,a:Math.max(0,Math.min(k,q-u)),e:q<u?u-q:q>u+k?u+k-q:0}};
/* N tirqişli panjara, x — yöl farqi tölqin uzunligida */
const panjara=(N,x)=>{const q=Math.sin(Math.PI*x);return Math.abs(q)<1e-9?1:(Math.sin(N*Math.PI*x)/N/q)**2};
/* keng manbada yöllar kontrasti: x = b·d/(l·λ) */
const kontrast=x=>Math.abs(x)<1e-9?1:Math.abs(Math.sin(Math.PI*x)/Math.PI/x);
/* Eyri doği, x = π·D·θ/λ */
const J1=x=>{const n=60;let s=0;for(let i=0;i<n;i++){const t=Math.PI*(i+.5)/n;s+=Math.cos(t-x*Math.sin(t))}return s/n},eyri=x=>Math.abs(x)<1e-4?1:(2*J1(x)/x)**2;
/* ---- 16-mavzu ---- */
/* Plank: M(λ,T), W/m² har mkm ga; λ mkm da. reley — klassik (Reley–Jins) */
const c2P=14387.77,plank=(l,T)=>3.741772e8/l**5/Math.expm1(Math.min(700,c2P/l/T)),reley=(l,T)=>3.741772e8/c2P*T/l**4,SIG=5.670374e-8,vin=T=>2897.772/T;
/* [a;b] mkm oraliqqa tuşadigan uliş: x=c2/λT böyiça qator */
const plankUlish=(a,b,T)=>{const f=l=>{const x=c2P/l/T;let s=0;for(let n=1;n<400;n++){const e=Math.exp(-n*x);s+=e*(x**3/n+3*x*x/n/n+6*x/n**3+6/n**4);if(e<1e-14)break}return 15/pi**4*s};return f(b)-f(a)};
/* spektr f(λ mkm) → rang [r,g,b] (0…255, eng yorqini 255), CIE 1931 yaqinlaşmasi */
const lob=(x,m,a,b)=>Math.exp(-.5*((x-m)*(x<m?a:b))**2),spektrRang=f=>{let X=0,Y=0,Z=0;for(let l=380;l<=780;l+=5){const e=f(l/1000);X+=e*(1.056*lob(l,599.8,.0264,.0323)+.362*lob(l,442,.0624,.0374)-.065*lob(l,501.1,.049,.0382));Y+=e*(.821*lob(l,568.8,.0213,.0247)+.286*lob(l,530.9,.0613,.0322));Z+=e*(1.217*lob(l,437,.0845,.0278)+.681*lob(l,459,.0385,.0725))}
 const v=[3.2406*X-1.5372*Y-.4986*Z,-.9689*X+1.8758*Y+.0415*Z,.0557*X-.204*Y+1.057*Z].map(q=>max(0,q)),m=max(...v)||1;return v.map(q=>{q/=m;return Math.round(255*(q<=.0031308?12.92*q:1.055*q**(1/2.4)-.055))})},qizigan=T=>spektrRang(l=>plank(l,T));
/* sayyora: d — Quyoşgaça (a.b.), A — albedo, tau — atmosferaning infraqizil qalinligi */
const sayyora=(d,A,tau)=>{const I=1361/d/d,Te=((1-A)*I/4/SIG)**.25;return{I,Te,T:Te*(1+.75*tau)**.25}};
/* α-zarra va yadro: masofa fm, energiya MeV; b — nişon masofasi */
const alfa=(E,Z)=>({r:2*1.44*Z/E,b90:1.44*Z/E,og:b=>2*atan2(1.44*Z/E,b),ulish:(d,n,th=pi/2)=>n*d*pi*(1.44e-15*Z/E/tan(th/2))**2}),
/* nuqtaviy yadro atrofida yöl: [x,y] lar (fm), boşi x=-X */
alfaYol=(E,Z,b,X)=>{const a=1.44*Z/E;let x=-X,y=b,u=sqrt(max(0,1-2*a/hyp(X,b))),v=0;const P=[[x,y]];for(let i=0;i<6000;i++){let r=hyp(x,y);const dt=.02*max(r,a*.3);let k=a/r**3;u+=k*x*dt/2;v+=k*y*dt/2;x+=u*dt;y+=v*dt;r=hyp(x,y);k=a/r**3;u+=k*x*dt/2;v+=k*y*dt/2;P.push([x,y]);if(hyp(x,y)>X*1.5&&x*u+y*v>0)break}return P};
/* vodorodsimon atom */
const bor=Z=>({E:n=>-13.6057*Z*Z/n/n,r:n=>.0529177*n*n/Z,v:n=>2.18769e6*Z/n,la:(n,k)=>1239.84/(13.6057*Z*Z*(1/k/k-1/n/n))});
/* gazlarning körinuvçi çiziqlari: [nm, nisbiy yorqinlik] */
const GAZ={H:[[656.3,1],[486.1,.6],[434,.35],[410.2,.22]],He:[[447.1,.4],[471.3,.2],[492.2,.3],[501.6,.5],[587.6,1],[667.8,.55],[706.5,.3]],Ne:[[540.1,.3],[585.2,.85],[588.2,.4],[594.5,.5],[603,.35],[607.4,.5],[609.6,.5],[614.3,.8],[616.4,.4],[621.7,.4],[626.6,.5],[633.4,.5],[638.3,.7],[640.2,1],[650.7,.7],[659.9,.5],[667.8,.5],[692.9,.5],[703.2,.8]],Na:[[568.8,.1],[589,1],[589.6,.6]],Hg:[[404.7,.45],[435.8,.85],[546.1,1],[577,.5],[579.1,.5]]};
/* ---------- 17-mavzu: yadro ---------- */
/* jadval qatori "Z:Nmin:Eb.mT,..." — Eb 0,1 keV (36 lik), m yemiriliş turi (a,b,p,s), T 400·lg(T/s)+4000; "-" davri nomaʼlum, belgisiz barqaror */
const EM=931.494102,MN=939.565421,MH=938.783073,NOM='n H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' '),
yadro=str=>{const J=new Map();for(const r of str.split(';')){const[z,n0,q]=r.split(':');q.split(',').forEach((v,i)=>{if(!v)return;const no=v.endsWith('-'),[e,d]=(no?v.slice(0,-1):v).split('.');J.set(+z*1000+ +n0+i,{Z:+z,N:+n0+i,E:parseInt(e,36)/1e4,T:no?null:d?10**((parseInt(d.slice(1),36)-4000)/400):Infinity,m:d?d[0]:''})})}
 const ol=(Z,N)=>Z===0?(N===1?{Z,N,E:0,T:611,m:'b'}:undefined):J.get(Z*1000+N),M=(Z,N)=>{const q=ol(Z,N);return q?Z*MH+N*MN-q.E:NaN};
 return{J,ol,M,Q:(a,b)=>a.reduce((s,q)=>s+M(...q),0)-b.reduce((s,q)=>s+M(...q),0)}},
/* termoyadro reaksiyasi tezligi <σv>, m³/s; T keV (Boş–Heyl yaqinlaştirişi) */
BH={dt:[34.3827,1124656,1.17302e-9,1.51361e-2,7.51886e-2,4.60643e-3,1.35e-2,-1.0675e-4,1.366e-5],dhe:[68.7508,1124572,5.51036e-10,6.41918e-3,-2.02896e-3,-1.91080e-5,1.35776e-4,0,0],ddp:[31.397,937814,5.65718e-12,3.41267e-3,1.99167e-3,0,1.0506e-5,0,0],ddn:[31.397,937814,5.4336e-12,5.85778e-3,7.68222e-3,0,-2.964e-6,0,0]},
sv=(k,T)=>{const[B,m,a,b,c,d,e,f,h]=BH[k],q=T/(1-T*(b+T*(d+T*f))/(1+T*(c+T*(e+T*h)))),x=(B*B/4/q)**(1/3);return a*q*sqrt(x/(m*T**3))*Math.exp(-3*x)*1e-6},
/* D–T plazma: n 10²⁰ m⁻³, T keV, tau s -> quvvatlar W/m³ */
plazma=(n,T,tau)=>{const N=n*1e20,f=N*N/4*sv('dt',T)*17.59e6*1.602e-19,a=f/5,y=3*N*T*1.602e-16/tau,b=5.35e-37*N*N*sqrt(T),k=y+b-a;return{f,a,y,b,yonadi:k<=0,Q:k<=0?Infinity:f/k}},
/* reaktor: e boyitiş ulişi, mod muhit, R m, c sterjen (0..1). Tört köpaytuvçi formulasi */
MUH={suv:{f:.0305,p:.75,M2:.0035},oguv:{f:.0009,p:.9,M2:.025},grafit:{f:.016,p:.88,M2:.07}},
reaktor=(e,mod,R,c=0)=>{const q=MUH[mod],a=681*e+2.7*(1-e),eta=2.43*585*e/a,f=a/(a*(1+0)+q.f*62+c*9),kc=eta*f*q.p*1.03,P=1/(1+(pi/R)**2*q.M2);return{eta,f,kc,P,k:kc*P,Rk:kc>1?pi*sqrt(q.M2/(kc-1)):Infinity}};
/* ---------- virtual laboratoriyalar: hamma son variant raqamidan kelib çiqadi (bir xil variant — bir xil asbob va jismlar) ---------- */
const tas=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const yax=(x,q)=>+(Math.round(x/q)*q).toFixed(6),orta=a=>a.reduce((x,y)=>x+y,0)/a.length,chet=a=>{const m=orta(a);return orta(a.map(x=>abs(x-m)))};
const mnk=P=>{const n=P.length,x=orta(P.map(p=>p[0])),y=orta(P.map(p=>p[1]));let a=0,b=0;for(const[u,v]of P){a+=(u-x)*(v-y);b+=(u-x)**2}const k=a/b;return{k,b:y-k*x}};
/* L1. ziçlik: [nomi, name, g/sm³, rangi] */
const MODDA=[['Organik şişa','Plexiglass',1.18,'#a9d3e6'],['Şişa','Glass',2.5,'#9fc9b4'],['Alyuminiy','Aluminium',2.7,'#b9c2cc'],['Titan','Titanium',4.51,'#8f959e'],['Çöyan','Cast iron',7.2,'#5c5f66'],['Pölat','Steel',7.85,'#8793a3'],['Latun','Brass',8.5,'#d3ab45'],['Mis','Copper',8.96,'#c9744a'],['Qörğoşin','Lead',11.34,'#6c7180']];
const lab1=v=>{const r=tas(v*31+7),xl=(q,n)=>Math.floor(r()*n),pick=a=>a[xl(0,a.length)],T=[[-.1,0,.1],[.1,0,-.1],[0,.1,0],[-.1,.1,0],[.1,-.1,.1],[0,-.1,.1]],uch=x=>pick(T).map(d=>yax(x+d,.1)),jit=()=>1+.004*(r()-.5);
 const A=pick([0,1,2,3,5]),B=pick([4,6,7,8,5,2].filter(x=>x!==A)),C=pick([0,2,3,5,8].filter(x=>x!==A&&x!==B)),hajm=(m,a,b)=>min(b,380/MODDA[m][2])*(.75+.25*r())+0*a;
 const V1=hajm(A,15,42)*1000,c=yax((V1/3.6)**(1/3)*(.93+.14*r()),.1),b=yax(c*(1.35+.3*r()),.1),a=yax(V1/b/c,.1),V2=hajm(B,15,45)*1000,d=yax((V2/1.26)**(1/3)*(.92+.16*r()),.1),h=yax(V2/(pi/4*d*d),.1),V3=max(20,hajm(C,20,38)),W=[0,1,2].map(()=>38+12*r());
 return[{t:'blok',m:A,M:yax(MODDA[A][2]*a*b*c/1000*jit(),.1),o:{a:uch(a),b:uch(b),c:uch(c)},V:a*b*c/1000},{t:'sil',m:B,M:yax(MODDA[B][2]*pi/4*d*d*h/1000*jit(),.1),o:{d:uch(d),h:uch(h)},V:pi/4*d*d*h/1000},{t:'not',m:C,M:yax(MODDA[C][2]*V3*jit(),.1),o:{V1:W,V2:W.map((w,i)=>w+V3+[.3,-.3,.1][(i+v)%3])},V:V3}]};
/* L2. kalorimetr: jism avval havoda tp sekund soviydi, keyin suvga tuşadi. Natija: har 0,25 s da suv temperaturasi */
const CS=4190,CK=900,METALL=[['Alyuminiy','Aluminium',897,'#b9c2cc'],['Titan','Titanium',523,'#8f959e'],['Pölat','Steel',460,'#8793a3'],['Mis','Copper',385,'#c9744a'],['Qalay','Tin',228,'#c7ccd2'],['Qörğoşin','Lead',129,'#6c7180']];
const kalor=o=>{const C2=o.m2*o.c2,C1=o.m1*CS+o.mk*CK,ta=o.ta??22,G=o.G??28,k=o.qop===false?1.1:.12;let T=ta+(o.t2-ta)*Math.exp(-o.tp/240),w=o.t1;const y=[w],dt=.05;for(let i=1;i<=2400;i++){const q=G*(T-w);T-=q*dt/C2;w+=(q-k*(w-ta))*dt/C1;if(i%5===0)y.push(w)}return{y,max:max(...y),im:y.indexOf(max(...y))}};
const cHisob=(m1,mk,m2,t1,t2,th)=>(m1*CS+mk*CK)*(th-t1)/(m2*(t2-th));
const lab2=v=>{const r=tas(v*37+11),m=(v*5+Math.floor(r()*2))%6,c=METALL[m][2],m2=yax(min(.3,max(.12,70/c))*(.9+.2*r()),.0001),mk=yax(.05+.02*r(),.0001),P=98.4+1.7*r();return{m,c,m2,mk,ta:22,t1:[0,1,2].map(()=>yax(17.5+4*r(),.1)),t2:[0,1,2].map(()=>yax(P+.2*(r()-.5),.1)),dm:[0,1,2].map(()=>yax(.0016*(r()-.5),.0001))}};
/* L3. tok manbai */
const MANBA=[{uz:'yangi 1,5 V li element',en:'a fresh 1.5 V cell',im:1,um:2,R:[1.5,20]},{uz:'uzoq işlatilgan 1,5 V li element',en:'a much used 1.5 V cell',im:.5,um:2,R:[1.7,30]},{uz:'4,5 V li yassi batareya',en:'a flat 4.5 V battery',im:1,um:5,R:[4.2,60]}];
const lab3=v=>{const r=tas(v*41+3),k=v%3,q=MANBA[k],E=[1.54+.07*r(),1.38+.09*r(),4.3+.3*r()][k],R=[.32+.3*r(),1.5+1.1*r(),.95+.6*r()][k];return{k,...q,E,r:R,R0:[2,3,6][k],olc(x){const I=E/(x+R),h=1e3*Math.log(x);return{I:I*1+q.im/50*.13*sin(h*1.7),U:E-I*R+q.um/40*.13*sin(h*2.9+1)}}}};
/* L4. saxaroza eritmasining n(c) i, 20 °C, natriy çiziği (ICUMSA jadvali) */
const NS=[1.33299,1.34026,1.34782,1.35568,1.36384,1.37233,1.38115];
const nShakar=c=>{const i=min(5,max(0,Math.floor(c/5))),f=c/5-i;return NS[i]+(NS[i+1]-NS[i])*f};
const lab4=v=>{const r=tas(v*43+5),c=yax(6+20*r(),.1);return{c,n:[0,5,10,15,20,25].map(x=>nShakar(x)+.0003*(r()-.5)),nx:[-1,0,1].map(q=>nShakar(c)+.00025*q*(v%2?1:-1)),k:[0,1,2,3,4,5,6,7,8].map(()=>.2+.6*r()),NP:1.72}};
/* L5. qora jism modeli: datçik kuçlanişi U = A (T⁴ − T₀⁴) */
const lab5=v=>{const r=tas(v*47+9),A=(18+20*r())/2773**4,f=1e2*r();return{A,T0:295,U:T=>A*(T**4-295**4)*(1+.012*sin(T*.37+f)),lm:T=>2897.8/T*(1+.014*sin(T*.29+f*2))}};
return{tas,yax,orta,chet,mnk,MODDA,lab1,CS,CK,METALL,kalor,cHisob,lab2,MANBA,lab3,nShakar,lab4,lab5,EM,MN,MH,NOM,yadro,sv,plazma,reaktor,GAZ,plank,reley,SIG,vin,plankUlish,spektrRang,qizigan,sayyora,alfa,alfaYol,bor,linza,ikkiLinza,yasovchi,koz,panjara,kontrast,J1,eyri,sinish,chegaraviy,tuyulma,prizma,NL,tomchi,soya,yolVaqti,engTez,ikkiKozgu,oqimNur,kontur,rlc,naqsh,naqshHalqa,dipOqim,dipHosila,nayK,naySig,tormoz,tormozVaqt,ellip,halqaB,simB,lorens,MP,MAL,AMB,zanjir,dreyf,mis,termo,ybco,choynak,liniya,kq,E0,QE,ME,zarMaydon,nolNuqta,osma,elektron,silindr,yassi,pToyin,qaynash,shudring,holTermo,balandBosim,botiq,muzSuv,sikl,jarayon,havoZ,havoShar,nayca,dopler,tovushTez,mayatnik,rezonans,boglam,ishqalanish,dumalash,narvon,blok,qulash,lift,boglangan,GM,RY,orbita,yoldosh,g0,rad,deg,chegara,otish,engUzoq,havo,vaqtda,tush,tushVaqti,quduq,kerakTezlik,engKichik}})();
if(typeof module!=='undefined')module.exports=EL;
