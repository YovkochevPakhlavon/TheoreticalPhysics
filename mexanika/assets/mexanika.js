/* Nazariy mexanika hisoblari: brauzerda global MX, node uçun module.exports. Birliklar SI. */
const MX=(function(){
const {sin,cos,sqrt,PI:pi,abs,hypot:hyp}=Math,g0=9.81;
/* Runge–Kutta 4: y' = f(t,y) */
const rk4=(f,t,y,h)=>{const n=y.length,k1=f(t,y),a=Array(n);for(let i=0;i<n;i++)a[i]=y[i]+h/2*k1[i];const k2=f(t+h/2,a);for(let i=0;i<n;i++)a[i]=y[i]+h/2*k2[i];const k3=f(t+h/2,a);for(let i=0;i<n;i++)a[i]=y[i]+h*k3[i];const k4=f(t+h,a);return y.map((v,i)=>v+h/6*(k1[i]+2*k2[i]+2*k3[i]+k4[i]))};
/* T vaqt davomida dt dan katta bölmagan qadam bilan */
const yur=(f,t,y,T,dt=.002)=>{const n=Math.max(1,Math.ceil(T/dt)),h=T/n;for(let i=0;i<n;i++)y=rk4(f,t+i*h,y,h);return y};
/* birinçi tur töliq elliptik integral K(k), arifmetik-geometrik örta orqali */
const ellK=k=>{let a=1,b=sqrt(1-k*k);for(let i=0;i<40&&abs(a-b)>1e-15;i++)[a,b]=[(a+b)/2,sqrt(a*b)];return pi/(2*a)};
const mayDavr=(l,A,g=g0)=>4*sqrt(l/g)*ellK(sin(A/2));
/* Sistemalar. Har biri: s — erkinlik darajasi; f(p) -> hosila funksiyasi; E(p,t,y) -> {T,U}; nuq(p,t,y) -> nuqtalar [x,y] (m, y yuqoriga) */
const SIS={
 /* 175, 174: uzunligi l(t) bölgan mayatnik; y=[φ,φ̇]. p: m,l,u — ipni qisqartiriş tezligi */
 may:{l:(p,t)=>Math.min(p.lmax||1e9,Math.max(p.lmin||.25,p.l-(p.u||0)*t)),dl:(p,t)=>{const l=p.l-(p.u||0)*t;return p.u&&l>(p.lmin||.25)&&l<(p.lmax||1e9)?-p.u:0},
  f:p=>(t,y)=>{const l=SIS.may.l(p,t),d=SIS.may.dl(p,t);return[y[1],-(2*d*y[1]+g0*sin(y[0]))/l]},
  E:(p,t,y)=>{const l=SIS.may.l(p,t),d=SIS.may.dl(p,t);return{T:p.m/2*(d*d+l*l*y[1]*y[1]),U:-p.m*g0*l*cos(y[0])}},
  nuq:(p,t,y)=>{const l=SIS.may.l(p,t);return[[0,0],[l*sin(y[0]),-l*cos(y[0])]]}},
 /* 176: ℓ sterjen, m2 devorda (vertikal), m1 polda (gorizontal); y=[φ,φ̇], φ — vertikaldan */
 nar:{f:p=>(t,y)=>{const s=sin(y[0]),c=cos(y[0]),M=p.m1*c*c+p.m2*s*s;return[y[1],(p.m2*g0*s/p.l-(p.m2-p.m1)*s*c*y[1]*y[1])/M]},
  E:(p,t,y)=>{const s=sin(y[0]),c=cos(y[0]);return{T:p.l*p.l*y[1]*y[1]/2*(p.m1*c*c+p.m2*s*s),U:p.m2*g0*p.l*c}},
  nuq:(p,t,y)=>[[0,p.l*cos(y[0])],[p.l*sin(y[0]),0]]},
 /* 177: z = kx² parabola, w — vertikal öq atrofida aylanişi; y=[x,ẋ] */
 par:{f:p=>(t,y)=>{const q=4*p.k*p.k,w=p.w||0;return[y[1],(-q*y[0]*y[1]*y[1]+(w*w-2*g0*p.k)*y[0])/(1+q*y[0]*y[0])]},
  E:(p,t,y)=>{const w=p.w||0;return{T:p.m/2*(1+4*p.k*p.k*y[0]*y[0])*y[1]*y[1]+p.m/2*w*w*y[0]*y[0],U:p.m*g0*p.k*y[0]*y[0]}},
  nuq:(p,t,y)=>[[y[0],p.k*y[0]*y[0]]]},
 /* 178: m2 gorizontal çiziqda erkin, m1 unga ℓ ipda osilgan; y=[x,ẋ,φ,φ̇] */
 ara:{f:p=>(t,y)=>{const s=sin(y[2]),c=cos(y[2]),M=p.m1+p.m2,D=M-p.m1*c*c,X=p.m1*s*(p.l*y[3]*y[3]+g0*c)/D;return[y[1],X,y[3],-(X*c+g0*s)/p.l]},
  E:(p,t,y)=>({T:(p.m1+p.m2)/2*y[1]*y[1]+p.m1*p.l*y[1]*y[3]*cos(y[2])+p.m1/2*p.l*p.l*y[3]*y[3],U:-p.m1*g0*p.l*cos(y[2])}),
  px:(p,y)=>(p.m1+p.m2)*y[1]+p.m1*p.l*y[3]*cos(y[2]),
  nuq:(p,t,y)=>[[y[0],0],[y[0]+p.l*sin(y[2]),-p.l*cos(y[2])]]},
 /* qöş mayatnik; y=[φ1,φ̇1,φ2,φ̇2] */
 qos:{f:p=>(t,y)=>{const d=y[0]-y[2],M=p.m1+p.m2,a=M*p.l1,b=p.m2*p.l2*cos(d),c=p.l1*cos(d),e=p.l2,F=-p.m2*p.l2*y[3]*y[3]*sin(d)-M*g0*sin(y[0]),G=p.l1*y[1]*y[1]*sin(d)-g0*sin(y[2]),D=a*e-b*c;return[y[1],(F*e-b*G)/D,y[3],(a*G-c*F)/D]},
  E:(p,t,y)=>({T:(p.m1+p.m2)/2*p.l1**2*y[1]**2+p.m2/2*p.l2**2*y[3]**2+p.m2*p.l1*p.l2*y[1]*y[3]*cos(y[0]-y[2]),U:-(p.m1+p.m2)*g0*p.l1*cos(y[0])-p.m2*g0*p.l2*cos(y[2])}),
  nuq:(p,t,y)=>{const x=p.l1*sin(y[0]),z=-p.l1*cos(y[0]);return[[0,0],[x,z],[x+p.l2*sin(y[2]),z-p.l2*cos(y[2])]]}},
 /* arqon: poldagi m arava, h balandlikdagi g'altakdan ötgan arqonning uçida M yuk; y=[x,ẋ] */
 arq:{f:p=>(t,y)=>{const x=y[0],r2=x*x+p.h*p.h,r=sqrt(r2),A=p.m+p.M*x*x/r2,dA=2*p.M*x*p.h*p.h/(r2*r2);return[y[1],(-dA/2*y[1]*y[1]-p.M*g0*x/r)/A]},
  E:(p,t,y)=>{const x=y[0],r2=x*x+p.h*p.h;return{T:(p.m+p.M*x*x/r2)/2*y[1]*y[1],U:p.M*g0*sqrt(r2)}},
  /* yukning (va arqonning) tezligi, pastga musbat */ vM:(p,y)=>-y[0]*y[1]/sqrt(y[0]*y[0]+p.h*p.h),
  /* arqon tarangligi: M(g − pastga tezlaniş) */ N:(p,y)=>{const[v,a]=SIS.arq.f(p)(0,y),x=y[0],r=hyp(x,p.h);return p.M*(g0+(x*a+v*v)/r-x*x*v*v/r**3)}},
 /* haqiqiy narvon: bir jinsli m, uzunligi l; pastki uçidan s·l masofada M odam; y=[φ,φ̇] */
 odam:{A:(p,f)=>p.m/3+p.M*((1-p.s)**2*cos(f)**2+p.s**2*sin(f)**2),
  f:p=>(t,y)=>{const A=SIS.odam.A(p,y[0]),dA=p.M*(p.s**2-(1-p.s)**2)*sin(2*y[0]);return[y[1],((p.m/2+p.M*p.s)*g0*sin(y[0])/p.l-dA/2*y[1]*y[1])/A]},
  E:(p,t,y)=>({T:p.l*p.l/2*SIS.odam.A(p,y[0])*y[1]*y[1],U:(p.m/2+p.M*p.s)*g0*p.l*cos(y[0])}),
  /* silliq devor, poldagi işqalaniş koeffitsiyenti mu: turib turiş şarti tgφ ≤ mu (m+M)/(m/2+Ms) */
  tur:(p,f,mu)=>Math.tan(f)<=mu*(p.m+p.M)/(p.m/2+p.M*p.s)},
 /* kran: arava harakati berilgan ẍ = a(t); y=[φ,φ̇] */
 kran:{f:p=>(t,y)=>[y[1],-(g0*sin(y[0])+p.a(t)*cos(y[0]))/p.l]},
 /* prujina bilan ulangan ikki jism (173): U = k(q2−q1)² */
 ikki:{w:(m,k)=>2*sqrt(k/m)}
};
/* 1-mavzu: Galiley almaştirişi, töqnaşuv, daryo, sönayotgan harakat */
const toq=(m1,m2,v1,v2,e=1)=>{const M=m1+m2,V=(m1*v1+m2*v2)/M,d=v1>v2?e*(v1-v2):v2-v1;return v1>v2?[V-m2/M*d,V+m1/M*d]:[v1,v2]};
/* kengligi L daryo: qayiq v (suvga nisbatan), oqim u, a — burunning oqimga qarşi burçagi */
const daryo=(L,v,u,a)=>{const t=L/(v*cos(a));return{t,x:(u-v*sin(a))*t}},daryoEng=(v,u)=>v>u?Math.asin(u/v):Math.asin(v/u);
/* vagondagi osma: φ̈ = −(g sinφ + a cosφ)/l − γφ̇, φ — vertikaldan oldinga */
const vagon=(l,a,c=0)=>(t,y)=>[y[1],-(g0*sin(y[0])+a*cos(y[0]))/l-c*y[1]];
/* Kepler tenglamasi E − e sinE = M */
const kep=(e,M)=>{M=Math.atan2(sin(M),cos(M));let E=e>.8?(M<0?-pi:pi):M;for(let i=0;i<60;i++){const d=(E-e*sin(E)-M)/(1-e*cos(E));E-=d;if(abs(d)<1e-13)break}return E};
/* 2-mavzu: tezlik va tezlanişdan tabiiy taşkil etuvçilar: aτ, an, egrilik radiusi */
const tabiiy=(u,v,a,b)=>{const V=hyp(u,v);if(V<1e-9)return{V:0,t:hyp(a,b),n:0,R:0};const n=(u*b-v*a)/V;return{V,t:(u*a+v*b)/V,n:abs(n),R:abs(n)<1e-12?Infinity:V*V/abs(n),s:Math.sign(n)}};
/* qutbda: ρ, ρ', ρ'', φ', φ'' -> tezlik va tezlaniş qismlari */
const qutb=(r,r1,r2,f1,f2)=>({vr:r1,vf:r*f1,k:[r2,-r*f1*f1,r*f2,2*r1*f1],ar:r2-r*f1*f1,af:r*f2+2*r1*f1});
/* 3-mavzu: tekislikdagi ortogonal koordinatalar: r(q1,q2) -> [x,y], H(q1,q2) -> [H1,H2] */
const sh=Math.sinh,ch=Math.cosh,TOR={
 dek:{r:(u,v)=>[u,v],H:()=>[1,1]},
 qut:{r:(u,v)=>[u*cos(v),u*sin(v)],H:u=>[1,abs(u)]},
 par:{r:(u,v)=>[(u*u-v*v)/2,u*v],H:(u,v)=>{const h=hyp(u,v);return[h,h]}},
 ell:{r:(u,v)=>[ch(u)*cos(v),sh(u)*sin(v)],H:(u,v)=>{const h=hyp(sh(u),sin(v));return[h,h]}},
 bip:{r:(u,v)=>{const d=ch(v)-cos(u);return[sh(v)/d,sin(u)/d]},H:(u,v)=>{const h=1/(ch(v)-cos(u));return[h,h]}}};
/* sferik koordinatalarda tezlik va tezlaniş: q=[r,θ,φ], d — birinçi, e — ikkinçi hosilalar */
const sfer=(q,d,e=[0,0,0])=>{const[r,h]=q,s=sin(h),c=cos(h);return{v:[d[0],r*d[1],r*s*d[2]],a:[e[0]-r*d[1]**2-r*s*s*d[2]**2,r*e[1]+2*d[0]*d[1]-r*s*c*d[2]**2,r*s*e[2]+2*d[0]*d[2]*s+2*r*d[1]*d[2]*c]}};
const ortS=(h,f)=>[[sin(h)*cos(f),sin(h)*sin(f),cos(h)],[cos(h)*cos(f),cos(h)*sin(f),-sin(h)],[-sin(f),cos(f),0]];
/* sferik mayatnik, θ pastki vertikaldan: y=[θ,θ',φ,φ'] */
const sfMay=l=>(t,y)=>{const s=sin(y[0]),c=cos(y[0]);return[y[1],s*c*y[3]**2-g0/l*s,y[3],-2*y[1]*y[3]*c/s]};
/* 4-mavzu: ikki böğinli qöl (β birinçi bölakdan sanaladi), teskari masala (s=±1 — tirsak tomoni), matritsa rangi */
const qol={xy:(l,m,a,b)=>[l*cos(a)+m*cos(a+b),l*sin(a)+m*sin(a+b)],tes:(l,m,x,y,s=1)=>{const c=(x*x+y*y-l*l-m*m)/(2*l*m);if(c>1||c<-1)return null;const b=s*Math.acos(c);return[Math.atan2(y,x)-Math.atan2(m*sin(b),l+m*cos(b)),b]}};
/* satrlar birma-bir qöşiladi: natija — har satr mustaqilmi (true/false) */
const mustaqil=A=>{const B=[];return A.map(q=>{let v=[...q];for(const[p,b]of B){const k=v[p]/b[p];v=v.map((x,i)=>x-k*b[i])}let p=0;v.forEach((x,i)=>{if(abs(x)>abs(v[p]))p=i});if(abs(v[p])<1e-7)return false;B.push([p,v]);return true})};
/* 5-mavzu. Braxistoxrona: (0,0) dan (x,y) gaça, y pastga: a, oxirgi θ, vaqt t; tog — töğri taxta böylab vaqt */
const ildiz=(f,a,b)=>{let u=f(a);for(let i=0;i<200;i++){const m=(a+b)/2,v=f(m);if(u*v<=0)b=m;else{a=m;u=v}}return(a+b)/2};
const siklo=(x,y,g=g0)=>{const h=ildiz(t=>(t-sin(t))/(1-cos(t))-x/y,1e-6,2*pi-1e-9),a=y/(1-cos(h));return{a,h,t:sqrt(a/g)*h}},tog=(x,y,g=g0)=>sqrt(2*(x*x+y*y)/(g*y));
/* sovun pardasi: R radiusli ikki halqa, orasi d: böyin radiusi C (barqaror ildiz) yoki null; yuza */
const parda=(R,d)=>{const u=d/2/R;/* u = x/ch x, x≤1,19968 */const X=1.1996786402577;if(u>X/Math.cosh(X))return null;const x=d?ildiz(x=>x/Math.cosh(x)-u,0,X):0,C=d?d/2/x:R;return{C,A:d?pi*C*C*(Math.sinh(2*x)+2*x):0}};
/* osilgan zanjir: oraliq D, uzunlik l>D: C, solqiliği f */
const zanjir=(D,l)=>{const x=ildiz(x=>Math.sinh(x)/x-l/D,1e-6,60),C=D/2/x;return{C,f:C*(Math.cosh(x)-1),x}};
/* qutqaruvçi (Ferma): qirğoqqaça a (v1), suvda b (v2), orasi d: kiriş nuqtasi x */
const ferma=(a,b,d,v1,v2)=>ildiz(x=>x/hyp(a,x)/v1-(d-x)/hyp(b,d-x)/v2,0,d);
/* 7-mavzu. U = ax²+bx: aniq yeçim [x, v] */
const kvad=(a,b,m,x0,v0,t)=>{if(abs(a)<1e-9)return[x0+v0*t-b*t*t/2/m,v0-b*t/m];const c=-b/2/a,q=x0-c,w=sqrt(2*abs(a)/m);return a>0?[c+q*cos(w*t)+v0/w*sin(w*t),-q*w*sin(w*t)+v0*cos(w*t)]:[c+q*ch(w*t)+v0/w*sh(w*t),q*w*sh(w*t)+v0*ch(w*t)]};
/* z = kx² simdagi munçoqning aniq davri */
const parDavr=(k,x0,g=g0)=>{let s=0;const n=400;for(let i=0;i<n;i++)s+=sqrt(1+(2*k*x0*sin((i+.5)*pi/2/n))**2);return 4/sqrt(2*g*k)*s*pi/2/n};
/* 194: m1 l masofada mahkam, m2 osiliş nuqtasidan c tezlik bilan uzoqlaşadi; y=[φ,φ̇] */
const sud=p=>(t,y)=>[y[1],-(2*p.m2*p.c**2*t*y[1]+(p.m1*p.l+p.m2*p.c*t)*g0*sin(y[0]))/(p.m1*p.l**2+p.m2*p.c**2*t*t)];
/* sfera çöqqisidan v0 bilan sirpaniş, işqalaniş mu: uziliş {th,v} yoki töxtaş {tur} */
const sirp=(R,v0,mu=0)=>{let u=v0*v0,h=0;const d=2e-4,f=(h,u)=>2*R*(g0*sin(h)-mu*(g0*cos(h)-u/R));if(u>=g0*R)return{th:0,v:v0};while(h<pi/2){const k=f(h,u),k2=f(h+d/2,u+d/2*k),n=u+d*k2;if(n<=0)return{tur:h};if(n/R>=g0*cos(h+d)){return{th:h+d,v:sqrt(n)}}u=n;h+=d}return{th:h,v:sqrt(u)}};
/* uzilgandan keyin H balandlikdagi gumbaz asosidan pastga uçiş: devordan masofa, vaqt */
const tush=(R,H,q)=>{const y=H+R*cos(q.th),vx=q.v*cos(q.th),vy=q.v*sin(q.th),t=(-vy+sqrt(vy*vy+2*g0*y))/g0;return{t,x:R*sin(q.th)+vx*t,d:R*sin(q.th)+vx*t-R}};
/* 8-mavzu. Silliq pona: jismning ponaga nisbatan (s) va ponaning (X) tezlanişi */
const pona=(M,m,a)=>{const D=M+m*sin(a)**2;return{s:(M+m)*g0*sin(a)/D,X:-m*g0*sin(a)*cos(a)/D}};
/* U = c|x|^k maydonda A amplitudali tebraniş davri */
const darDavr=(k,A,c=1,m=1)=>{let s=0;const n=4000;for(let i=0;i<n;i++){const u=(i+.5)/n;s+=2*u/sqrt(1-(1-u*u)**k)}return 4*A*s/n/sqrt(2*c/m*A**k)};
/* sakrovçi: uzunligi l, egilişi b (rad) yoy; markazi (x,y), örta urinma burçagi q. Nuqtalar n+1 ta */
const tana=(l,b,x,y,q,n=24)=>{const P=[];let X=0,Y=0;for(let i=0;i<=n;i++){const u=i/n-.5,p=abs(b)<1e-6?[u*l,0]:[l/b*sin(b*u),l/b*(cos(b*u)-1)];P.push(p);const w=i&&i<n?1:.5;X+=p[0]*w/n;Y+=p[1]*w/n}return P.map(p=>{const a=p[0]-X,d=p[1]-Y;return[x+a*cos(q)-d*sin(q),y+a*sin(q)+d*cos(q)]})};
/* balandlikka sakraş: gavda markazi 1 m dan vz bilan kötariladi, u — gorizontal tezlik, b — egiliş (rad).
   holat(t): t=0 çöqqida; aylaniş tezligi va planka ustidan ötiş onini sakrovçi eng yaxşi tanlaydi. zaxira: plankadan gavda örtasigaça eng kiçik tik masofa */
const planka=(vz,b,u=2.2,l=1.8)=>{const T=vz/g0,hc=1+vz*vz/2/g0,/* uzilişda tik, çöqqida tez aylanadi, tuşişda boşi pastda */bur=(w,t)=>{const m=t<0?1.75:1.2+.18*b;return m*Math.tanh(w*t/m)},hol=(t,w,x0,n)=>tana(l,b*(1-Math.min(1,abs(t)/T)**4),x0+u*t,hc-g0*t*t/2,-bur(w,t),n),
 past=(w,x0)=>{let e=1e9;for(let i=-24;i<=24;i++){const P=hol(T*i/24,w,x0,16);for(let k=1;k<P.length;k++){const a=P[k-1],d=P[k];if(a[0]*d[0]<=0&&a[0]!==d[0])e=Math.min(e,a[1]+(d[1]-a[1])*a[0]/(a[0]-d[0]))}}return e};
 let q={e:-9};for(let i=0;i<=12;i++)for(let j=-6;j<=6;j++){const w=1+i*.4,x0=j*.05,e=past(w,x0);if(e>q.e)q={e,w,x0}}return{T,hc,...q,hol:(t,n)=>hol(t,q.w,q.x0,n)}};
/* 9-mavzu */
const vk=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
/* yassi sayyora: U = −1/r + J(3z²−r²)/2r⁵ (m = 1); y=[x,y,z,vx,vy,vz] */
const yassi=J=>(t,y)=>{const[x,Y,z]=y,r2=x*x+Y*Y+z*z,r=sqrt(r2),r3=r2*r,r5=r3*r2,q=-1/r3+J*(7.5*z*z/r5/r2-1.5/r5);return[y[3],y[4],y[5],q*x,q*Y,q*z-3*J*z/r5]};
/* impuls momenti: q=[ρ,φ,z] yoki [r,θ,φ], d — hosilalari, m = 1 */
const lSil=(q,d)=>{const[r,f,z]=q,a=r*d[2]-z*d[0];return[a*sin(f)-r*z*d[1]*cos(f),-a*cos(f)-r*z*d[1]*sin(f),r*r*d[1]]};
const lSfer=(q,d)=>{const[r,h,f]=q,R=r*r;return[-R*(d[1]*sin(f)+d[2]*sin(h)*cos(h)*cos(f)),R*(d[1]*cos(f)-d[2]*sin(h)*cos(h)*sin(f)),R*sin(h)**2*d[2]]};
/* sferik mayatnik: θ1 dan gorizontal v0 bilan, ikkinçi buriliş burçagi */
const sfBur=(l,h,v)=>{const u=cos(h),k=v*v/2/g0/l;return Math.acos(Math.min(1,-k/2+sqrt(k*k/4+1-k*u)))};
/* Keyn–Şer muşugi: yarmilar öqqa g burçakda egilgan, n = I_köndalang/I_öq; egiliş tekisligi ψ ga aylansa, gavda koef·ψ ga buriladi (M=0) */
const mushuk=(g,n)=>1-cos(g)-n*sin(g)**2/cos(g);
/* 10-mavzu. U = E ildizi (x0 dan d tomonga qidiradi), L — çegara */
const burN=(U,E,x0,d,L=50)=>{const h=d*.004;let x=x0;while(abs(x-x0)<L){if(U(x+h)>=E){let a=x,b=x+h;for(let i=0;i<60;i++){const c=(a+b)/2;U(c)<E?a=c:b=c}return(a+b)/2}x+=h}return d*Infinity};
/* davr: x = c + r sin θ almaştiriş buriliş nuqtalaridagi maxsuslikni yöqotadi */
const davrU=(U,E,a,b,m=1,n=4000)=>{const c=(a+b)/2,r=(b-a)/2;let s=0;for(let i=0;i<n;i++){const q=-pi/2+pi*(i+.5)/n;s+=r*cos(q)/sqrt(Math.max(1e-300,E-U(c+r*sin(q))))}return sqrt(2*m)*s*pi/n};
/* jadval böyiça harakat: P=[[s,U],...] (bölakda U çiziqli), E energiya, m=1: har nuqtadagi vaqt (bölakda tezlaniş özgarmas, demak dt = 2ds/(v1+v2) aniq) */
const jadT=(P,E)=>{const v=u=>sqrt(Math.max(0,2*(E-u))),t=[0];for(let i=1;i<P.length;i++)t.push(t[i-1]+2*abs(P[i][0]-P[i-1][0])/(v(P[i][1])+v(P[i-1][1])||1e-9));return t};
/* rampalar: tubdan boşlab [s,x,y] jadvali, balandligi 4 m */
const rampa={ayl:u=>[4*sin(u*pi/2),4*(1-cos(u*pi/2))],sik:u=>[2*(u*pi+sin(u*pi)),2*(1-cos(u*pi))],tek:u=>{const L=2.4+2*pi,s=u*L;if(s<2.4)return[s,0];const f=(s-2.4)/4;return[2.4+4*sin(f),4*(1-cos(f))]}};
const rampaJ=(k,n=1500)=>{const Q=[];let s=0,a=rampa[k](0);for(let i=0;i<=n;i++){const b=rampa[k](i/n);s+=Math.hypot(b[0]-a[0],b[1]-a[1]);Q.push([s,b[0],b[1]]);a=b}return Q};
/* davrdan kenglik (Abel): T[i] — E=i/(n−1) dagi davr, orasi çiziqli; m=1 */
const kenglik=(T,U)=>{const n=T.length-1;let s=0;for(let i=0;i<n;i++){const a=i/n,b=Math.min(U,(i+1)/n);if(b<=a)break;const k=(T[i+1]-T[i])*n,c=T[i]+k*(U-a);/* T = c − k(U−E) */const p=sqrt(U-a),q=sqrt(U-b);s+=2*c*(p-q)-2/3*k*(p**3-q**3)}return s/pi/sqrt(2)};
/* 11-mavzu */
const GN=6.6743e-11,ikki=(m1,m2,d)=>{const s=m1+m2,T=2*pi*sqrt(d**3/GN/s),r1=m2/s*d,r2=m1/s*d;return{mu:m1*m2/s,r1,r2,T,v1:2*pi*r1/T,v2:2*pi*r2/T}};
/* markaziy maydon: y=[r,ṙ,φ], dU=U'(r), m=1 */
const mark=(dU,M)=>(t,y)=>[y[1],M*M/y[0]**3-dU(y[0]),M/y[0]**2];
/* radial çegaralar: r0 — ruxsat etilgan hududdagi nuqta; 0 — markazga tuşadi */
const halqa=(U,M,E,r0,L=60)=>{const V=r=>U(r)+M*M/2/r/r;let a=0,b=Infinity,r=r0;while(r>1e-4){const q=r/1.004;if(V(q)>=E){let x=q,y=r;for(let i=0;i<60;i++){const c=(x+y)/2;V(c)<E?y=c:x=c}a=(x+y)/2;break}r=q}r=r0;while(r<L){const q=r*1.004;if(V(q)>=E){let x=r,y=q;for(let i=0;i<60;i++){const c=(x+y)/2;V(c)<E?x=c:y=c}b=(x+y)/2;break}r=q}return[a,b]};
/* apsidal burçak, u=1/r va sinus almaştiriş bilan */
const apsid=(U,M,E,a,b,n=3000)=>{const c=(1/a+1/b)/2,q=(1/a-1/b)/2;let s=0;for(let i=0;i<n;i++){const h=-pi/2+pi*(i+.5)/n,u=c+q*sin(h);s+=q*cos(h)*M/sqrt(Math.max(1e-300,2*(E-U(1/u))-M*M*u*u))}return s*pi/n};
/* voronka z=−k/r: y=[r,ṙ,φ,φ̇]; f — yurişga qarşi özgarmas sekinlaniş */
const voron=(k,f)=>(t,y)=>{const[r,v,,w]=y,z1=k/r/r,z2=-2*k/r**3,q=1+z1*z1,V=sqrt(v*v*q+r*r*w*w)||1e-9;return[v,(r*w*w-g0*z1-v*v*z1*z2)/q-f*v/V,w,-2*v*w/r-f*w/V]};
/* 12-mavzu. kepT: perigeliy masofasi q, gm, e; perigeliydan t vaqt ötgandagi [x,y,vx,vy] (perigeliy +x da) */
const kepT=(q,gm,e,t)=>{if(e<1-1e-5){const a=q/(1-e),n=sqrt(gm/a**3),E=kep(e,n*t),c=cos(E),s=sin(E),b=sqrt(1-e*e),d=a*n/(1-e*c);return[a*(c-e),a*b*s,-d*s,d*b*c]}
 if(e>1+1e-5){const a=q/(e-1),n=sqrt(gm/a**3),N=n*t;let H=Math.asinh(N/e);for(let i=0;i<60;i++){const d=(e*Math.sinh(H)-H-N)/(e*Math.cosh(H)-1);H-=d;if(abs(d)<1e-13)break}const c=Math.cosh(H),s=Math.sinh(H),b=sqrt(e*e-1),d=a*n/(e*c-1);return[a*(e-c),a*b*s,-d*s,d*b*c]}
 const k=sqrt(gm/2/q**3),A=1.5*k*t,B=Math.cbrt(A+sqrt(A*A+1)),D=B-1/B,d=k/(1+D*D);return[q*(1-D*D),2*q*D,-2*q*D*d,2*q*d]};
/* boşlanğiç holatdan orbita: joy(t) — t vaqtdan keyingi [x,y,vx,vy] */
const orbita=(x,y,vx,vy,gm)=>{const r=Math.hypot(x,y),v2=vx*vx+vy*vy,L=x*vy-y*vx,sg=L<0?-1:1,E=v2/2-gm/r,rv=x*vx+y*vy,ex=((v2-gm/r)*x-rv*vx)/gm,ey=((v2-gm/r)*y-rv*vy)/gm,e=Math.hypot(ex,ey),p=L*L/gm,q=p/(1+e),w=e>1e-9?Math.atan2(ey,ex):Math.atan2(y,x);let f=sg*(Math.atan2(y,x)-w);f=Math.atan2(sin(f),cos(f));let t0;const T=Math.tan(f/2);
 if(e<1-1e-5){const a=q/(1-e),E0=2*Math.atan(sqrt((1-e)/(1+e))*T);t0=(E0-e*sin(E0))*sqrt(a**3/gm)}else if(e>1+1e-5){const a=q/(e-1),H=2*Math.atanh(sqrt((e-1)/(e+1))*T);t0=(e*Math.sinh(H)-H)*sqrt(a**3/gm)}else t0=sqrt(2*q**3/gm)*(T+T**3/3);
 const c=cos(w),s=sin(w);return{E,L,e,p,q,w,sg,f,t0,a:abs(E)>1e-12?-gm/2/E:Infinity,T:E<0?2*pi*sqrt((-gm/2/E)**3/gm):Infinity,joy:t=>{const k=kepT(q,gm,e,t0+t);return[c*k[0]-s*sg*k[1],s*k[0]+c*sg*k[1],c*k[2]-s*sg*k[3],s*k[2]+c*sg*k[3]]},yol:n=>{/* orbita şakli; ellips ekssentrik burçak böyiça, uçlari ham silliq */if(e<.9999){const A=q/(1-e),B=A*sqrt(1-e*e);return Array.from({length:n+1},(_,i)=>{const h=2*pi*i/n-pi,u=A*(cos(h)-e),z=B*sin(h);return[c*u-s*sg*z,s*u+c*sg*z]})}const m=e<1?pi:Math.acos(-1/e)*.999,P=[];for(let i=0;i<=n;i++){const h=-m+2*m*i/n,R=p/(1+e*cos(h)),a=w+sg*h;P.push([R*cos(a),R*sin(a)])}return P}}};
/* Goman köçişi */
const goman=(gm,r1,r2)=>{const a=(r1+r2)/2,v1=sqrt(gm/r1),v2=sqrt(gm/r2);return{a,e:abs(r2-r1)/(r1+r2),v1,v2,d1:v1*(sqrt(2*r2/(r1+r2))-1),d2:v2*(1-sqrt(2*r1/(r1+r2))),t:pi*sqrt(a**3/gm)}};
/* 13-mavzu. Tinç nişonga elastik urilgan zarra (201): chi — inersiya markazi sistemasidagi buriliş burçagi */
const tq=(m1,m2,v,chi)=>{const M=m1+m2,V=m1*v/M,a=m2*v/M;return{V,v1:Math.hypot(V+a*cos(chi),a*sin(chi)),v2:2*V*sin(chi/2),th1:Math.atan2(a*sin(chi),V+a*cos(chi)),th2:(pi-chi)/2,k:4*m1*m2/M**2*sin(chi/2)**2,max:4*m1*m2/M**2,thm:m1>m2?Math.asin(m2/m1):m1===m2?pi/2:pi}};
/* bir töğri çiziqda uriliş, e — tiklaniş koeffitsiyenti */
const urish=(m1,m2,v1,v2,e=1)=>{const V=(m1*v1+m2*v2)/(m1+m2),u=v1-v2;return[V-e*m2*u/(m1+m2),V+e*m1*u/(m1+m2)]};
/* tekislikda ikki silliq disk: P=[x,y,u,v] */
const disk=(a,b,m1,m2,e=1)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),nx=dx/d,ny=dy/d,p=a[2]*nx+a[3]*ny,q=b[2]*nx+b[3]*ny;if(p<=q)return false;const[r,s]=urish(m1,m2,p,q,e);a[2]+=(r-p)*nx;a[3]+=(r-p)*ny;b[2]+=(s-q)*nx;b[3]+=(s-q)*ny;return true};
/* neytron: bitta töqnaşuvda lg emas, ln E ning örtaça kamayişi */
const ksi=A=>{if(A===1)return 1;const a=((A-1)/(A+1))**2;return 1+a*Math.log(a)/(1-a)};
/* 14-mavzu. Markaziy maydonda soçiliş burçagi, m=1, v∞=1: φ0=∫ρ du/√(1−ρ²u²−2U), u=1/r. Tortişişda χ manfiy */
const chiU=(U,rho,n=400)=>{const f=u=>1-rho*rho*u*u-2*U(1/u);let lo=0,hi=.05/Math.max(rho,.05);while(f(hi)>0&&hi<1e6){lo=hi;hi*=1.15}if(hi>=1e6)return NaN;for(let i=0;i<80;i++){const m=(lo+hi)/2;f(m)>0?lo=m:hi=m}const a=lo;let S=0;for(let i=0;i<n;i++){const s=(i+.5)/n,u=a*(1-s*s);S+=2*a*s*rho/Math.sqrt(Math.max(1e-300,f(u)))/n}return pi-2*S};
/* tomçi: bitta içki qaytişdan keyingi buriliş; rho — tomçi radiusida */
const tomchi=(n,rho)=>{const i=Math.asin(rho),r=Math.asin(rho/n);return{i,r,chi:pi+2*i-4*r}},suvN=l=>1.3239+3088/l/l;
/* Rezerford: a = Z1Z2e²/E (fm), E — inersiya markazi sistemasida, MeV */
const rez=(z1,z2,E,chi)=>{const a=1.44*z1*z2/E,s=Math.sin(chi/2);return{a,rho:a/2/Math.tan(chi/2),ds:(a/4)**2/s**4,rmin:a/2*(1+1/s)}};
/* 15-mavzu: L = a(q)q̇²/2 − U(q). Davr (buriliş nuqtalari q1<q2) va harakat tenglamasi */
const davrA=(U,a,q1,q2,n=2000)=>{const E=(U(q1)+U(q2))/2,c=(q1+q2)/2,r=(q2-q1)/2;let S=0;for(let i=0;i<n;i++){const f=-pi/2+pi*(i+.5)/n,q=c+r*Math.sin(f);S+=Math.sqrt(a(q)/(2*Math.max(1e-300,E-U(q))))*r*Math.cos(f)}return 2*S*pi/n};
const birF=(U,a)=>{const h=1e-5;return(t,y)=>{const[q,v]=y,dU=(U(q+h)-U(q-h))/2/h,da=(a(q+h)-a(q-h))/2/h;return[v,(-dU-.5*da*v*v)/a(q)]}};
const omK=(U,a,q)=>{const h=1e-3;return Math.sqrt(Math.max(0,(U(q+h)+U(q-h)-2*U(q))/h/h/a(q)))};
/* 16: sönüvçi tebraniş ẍ+2λẋ+ω²x=0, [x,ẋ]; barqaror majburiy tebraniş (f/m=1) {b,d}; tinç holatdan majburiy tebraniş (f/m=1) */
const son16=(l,w,t,x0=1,v0=0)=>{const D=w*w-l*l,e=Math.exp(-l*t),B=v0+l*x0;if(Math.abs(D)<1e-9*w*w)return[e*(x0+B*t),e*(v0-l*B*t)];const q=Math.sqrt(Math.abs(D)),z=q*t;if(D>0){const c=Math.cos(z),s=Math.sin(z)/q;return[e*(x0*c+B*s),e*(v0*c-(w*w*x0+l*v0)*s)]}const p=Math.exp(z-l*t)/2,m=Math.exp(-z-l*t)/2,c=p+m,s=(p-m)/q;return[x0*c+B*s,v0*c-(w*w*x0+l*v0)*s]};
const majb=(w,l,g)=>{const a=w*w-g*g,c=2*l*g;return{b:1/Math.hypot(a,c),d:-Math.atan2(c,a)}};
const majX=(w,l,g,t)=>{if(l<1e-9&&Math.abs(w-g)<1e-7)return t*Math.sin(w*t)/2/w;const q=l<1e-9?{b:1/(w*w-g*g),d:0}:majb(w,l,g),h=son16(l,w,t,-q.b*Math.cos(q.d),q.b*g*Math.sin(q.d))[0];return h+q.b*Math.cos(g*t+q.d)};
/* silindr idişdagi suvning birinçi çayqaliş çastotasi */
const chayq=(R,h)=>Math.sqrt(9.81*1.8412/R*Math.tanh(1.8412*h/R));
/* 17: normal tebranişlar. moda(M,K): Kv=ω²Mv (simmetrik jadvallar) -> {w:[ω], A:[modalar, AᵀMA=1]}, ω ösiş tartibida; modX -> x(t) */
const moda=(M,Q)=>{const n=M.length,I=[...Array(n).keys()],L=M.map(r=>r.map(()=>0));for(let i=0;i<n;i++)for(let j=0;j<=i;j++){let s=M[i][j];for(let k=0;k<j;k++)s-=L[i][k]*L[j][k];L[i][j]=i===j?Math.sqrt(s):s/L[j][j]}
 const old=b=>{const y=[];for(let i=0;i<n;i++){let s=b[i];for(let k=0;k<i;k++)s-=L[i][k]*y[k];y.push(s/L[i][i])}return y},orq=b=>{const y=Array(n);for(let i=n-1;i>=0;i--){let s=b[i];for(let k=i+1;k<n;k++)s-=L[k][i]*y[k];y[i]=s/L[i][i]}return y};
 const B=I.map(j=>old(I.map(i=>Q[i][j]))),D=I.map(j=>old(I.map(i=>B[i][j]))),V=I.map(i=>I.map(j=>+(i===j)));
 for(let q=0;q<60;q++){let e=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const d=D[a][b];e+=d*d;if(Math.abs(d)<1e-300)continue;const h=(D[b][b]-D[a][a])/2/d,t=(h<0?-1:1)/(Math.abs(h)+Math.sqrt(h*h+1)),c=1/Math.sqrt(t*t+1),s=t*c;for(let k=0;k<n;k++){const x=D[k][a],y=D[k][b];D[k][a]=c*x-s*y;D[k][b]=s*x+c*y}for(let k=0;k<n;k++){const x=D[a][k],y=D[b][k];D[a][k]=c*x-s*y;D[b][k]=s*x+c*y;const u=V[k][a],v=V[k][b];V[k][a]=c*u-s*v;V[k][b]=s*u+c*v}}if(e<1e-26)break}
 const T=I.map(j=>({l:D[j][j],v:orq(I.map(i=>V[i][j]))})).sort((a,b)=>a.l-b.l);return{M,w:T.map(q=>Math.sqrt(Math.max(0,q.l))),l:T.map(q=>q.l),A:T.map(q=>{const m=q.v.reduce((a,b)=>Math.abs(b)>Math.abs(a)+1e-9?b:a,0);return m<0?q.v.map(x=>-x):q.v})}};
/* uluşlar: x0,v0 dan har modaning kosinus va sinus qismi */
const modU=(m,x0,v0)=>m.A.map((A,a)=>{const Mx=v=>v?A.reduce((s,q,i)=>s+q*m.M[i].reduce((p,r,k)=>p+r*v[k],0),0):0;return[Mx(x0),Mx(v0)]});
const modX=(m,U,t)=>m.A[0].map((_,i)=>m.A.reduce((s,A,a)=>s+A[i]*(U[a][0]*Math.cos(m.w[a]*t)+(m.w[a]>1e-9?U[a][1]*Math.sin(m.w[a]*t)/m.w[a]:U[a][1]*t)),0));
/* 18: Matye tenglamasi ẍ+(1+h cos gt)x=0: bir davrdagi iz -> ösiş körsatkiçi (işqalanişsiz; 0 — turğun) */
const matye=(h,g,n=80)=>{const T=2*Math.PI/g,d=T/n,c=Array.from({length:2*n+1},(_,i)=>1+h*Math.cos(Math.PI*i/n));let tr=0;for(let k=0;k<2;k++){let x=k?0:1,v=k?1:0;for(let i=0;i<n;i++){const p=c[2*i],q=c[2*i+1],r=c[2*i+2],a1=-p*x,v2=v+a1*d/2,a2=-q*(x+v*d/2),v3=v+a2*d/2,a3=-q*(x+v2*d/2),v4=v+a3*d,a4=-r*(x+v3*d);x+=d/6*(v+2*v2+2*v3+v4);v+=d/6*(a1+2*a2+2*a3+a4)}tr+=k?v:x}const z=Math.abs(tr)/2;return z>1?Math.acosh(z)/T:0};
/* noçiziqli rezonans (ω0=1): berilgan b uçun γ ning ikki qiymati [çap, öng] */
const duff=(b,l,be,f)=>{const A=1+.75*be*b*b,B=A-2*l*l,D=B*B-A*A+f*f/b/b;if(D<0)return[NaN,NaN];const q=Math.sqrt(D);return[B-q>0?Math.sqrt(B-q):NaN,B+q>0?Math.sqrt(B+q):NaN]};
/* 19: P=[[m,x,y,z],…] → O nuqtaga nisbatan inersiya tenzori; aylanma spektr çiziği (J=0→1), GHz: massalar m.a.b., oraliqlar Å */
const iner=(P,O=[0,0,0])=>{const I=[[0,0,0],[0,0,0],[0,0,0]];for(const[m,...r0]of P){const r=r0.map((x,i)=>x-O[i]),q=r[0]**2+r[1]**2+r[2]**2;for(let i=0;i<3;i++)for(let k=0;k<3;k++)I[i][k]+=m*((i===k?q:0)-r[i]*r[k])}return I};
const molI=(m,l)=>{const x=[0];for(const q of l)x.push(x[x.length-1]+q);const M=m.reduce((a,b)=>a+b),c=m.reduce((s,a,i)=>s+a*x[i],0)/M;return{I:m.reduce((s,a,i)=>s+a*(x[i]-c)**2,0),c,x}},molN=I=>2*6.62607015e-34/(8*pi*pi*I*1.66053907e-47)/1e9;
/* 20: erkin jism. holat q — kvaternion (jism -> fazo), M — fazoda özgarmas; öqlar: jism birlik vektorlari fazoda */
const kvR=q=>{const[w,x,y,z]=q;return[[1-2*(y*y+z*z),2*(x*y+w*z),2*(x*z-w*y)],[2*(x*y-w*z),1-2*(x*x+z*z),2*(y*z+w*x)],[2*(x*z+w*y),2*(y*z-w*x),1-2*(x*x+y*y)]]};
const erkin=(I,M,q,h)=>{const f=(t,q)=>{const e=kvR(q),O=e.map((v,i)=>(v[0]*M[0]+v[1]*M[1]+v[2]*M[2])/I[i]),[w,x,y,z]=q;return[-.5*(x*O[0]+y*O[1]+z*O[2]),.5*(w*O[0]+y*O[2]-z*O[1]),.5*(w*O[1]+z*O[0]-x*O[2]),.5*(w*O[2]+x*O[1]-y*O[0])]};const r=rk4(f,0,q,h),n=Math.hypot(...r);return r.map(x=>x/n)};
/* jism öqlaridagi impuls momenti: Eyler tenglamalari M_i uçun */
const eylM=(I,m,h)=>rk4((t,m)=>[(1/I[2]-1/I[1])*m[1]*m[2],(1/I[0]-1/I[2])*m[2]*m[0],(1/I[1]-1/I[0])*m[0]*m[1]],0,m,h);
/* oğir pirildoq, I1=Mgl=1: a=M3, b=MZ; y=[θ,θ̇,φ] */
const pirU=(a,b)=>q=>(b-a*cos(q))**2/2/sin(q)**2+cos(q);
const pirf=(a,b)=>(t,y)=>{const s=sin(y[0]),c=cos(y[0]),u=b-a*c;return[y[1],-(u*a/s-u*u*c/s**3-s),u/s/s]};
/* 21-mavzu: aylanuvçi sistema. aylQ — silliq aylanuvçi disk ustidagi şayba; fukoZ — kiçik tebranişning aniq yeçimi (z0, v0 — sistemadagi [x,y], O=Ω_z);
   yerf — Yer sirtida erkin tuşiş (x şarq, y şimol, z yuqori), siklf — bosim çuquri atrofida şamol: f, k işqalaniş, p: r -> markazdan taşqariga bosim kuçi */
const OmY=7.2921e-5;
const aylQ=O=>(t,y)=>[y[2],y[3],O*O*y[0]+2*O*y[3],O*O*y[1]-2*O*y[2]];
const aylS=(O,x,y,t)=>{const c=cos(O*t),s=sin(O*t);return[x*c+y*s,-x*s+y*c]};
const fukoZ=(z,v,w,O)=>{const W=Math.sqrt(w*w+O*O),a=[v[0]-O*z[1],v[1]+O*z[0]];return t=>{const c=cos(W*t),s=sin(W*t)/W,x=z[0]*c+a[0]*s,y=z[1]*c+a[1]*s;return aylS(O,x,y,t)}};
const yerf=(lam,O=OmY,g=g0)=>{const C=O*cos(lam),S=O*sin(lam);return(t,y)=>[y[3],y[4],y[5],2*(y[4]*S-y[5]*C),-2*y[3]*S,2*y[3]*C-g]};
const siklf=(f,k,p)=>(t,y)=>{const r=Math.hypot(y[0],y[1])||1e-9,a=p(r)/r;return[y[2],y[3],a*y[0]+f*y[3]-k*y[2],a*y[1]-f*y[2]-k*y[3]]};
/* 22-mavzu: poly — köpburçak yuzasi; uyur — birlik doiradagi oqim, uyurma markazi (a,0): ψ=C ln(N/D), devorda ψ=0; lor — Lorens-63 */
const poly=P=>{let s=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];s+=a[0]*b[1]-a[1]*b[0]}return s/2};
const uyur=(C,a,e=.004)=>(t,y)=>{const N=(y[0]-a)**2+y[1]**2+e,D=(1-a*y[0])**2+(a*y[1])**2+e;return[C*(2*y[1]/N-2*a*a*y[1]/D),-C*(2*(y[0]-a)/N+2*a*(1-a*y[0])/D)]};
const lor=(t,y)=>[10*(y[1]-y[0]),y[0]*(28-y[2])-y[1],y[0]*y[1]-8/3*y[2]];
/* Puasson qavslari: köphadlar, kalit — (x1,x2,x3,p1,p2,p3) darajalari */
const pol=(()=>{const N='0,0,0,0,0,0',toz=a=>{for(const k in a)if(Math.abs(a[k])<1e-12)delete a[k];return a},son=c=>toz({[N]:c}),v=i=>({[[0,1,2,3,4,5].map(k=>+(k===i)).join()]:1}),qosh=(a,b,k=1)=>{const r={...a};for(const m in b)r[m]=(r[m]||0)+k*b[m];return toz(r)},kop=(a,b)=>{const r={};for(const m in a)for(const n in b){const q=n.split(','),z=m.split(',').map((x,i)=>+x+ +q[i]).join();r[z]=(r[z]||0)+a[m]*b[n]}return toz(r)},hos=(a,i)=>{const r={};for(const m in a){const q=m.split(',').map(Number);if(!q[i])continue;const c=a[m]*q[i];q[i]--;r[q.join()]=(r[q.join()]||0)+c}return toz(r)},qavs=(f,g)=>[0,1,2].reduce((s,k)=>qosh(qosh(s,kop(hos(f,k),hos(g,k+3))),kop(hos(f,k+3),hos(g,k)),-1),{}),qiy=(a,y)=>Object.keys(a).reduce((s,m)=>s+a[m]*m.split(',').reduce((q,e,i)=>q*y[i]**e,1),0),oqim=G=>{const d=[0,1,2,3,4,5].map(i=>hos(G,i));return(t,y)=>[0,1,2,3,4,5].map(i=>i<3?qiy(d[i+3],y):-qiy(d[i-3],y))};return{son,v,qosh,kop,hos,qavs,qiy,oqim}})();
/* matritsadan buriliş burçagi; Rodrig buriliş matritsasi */
const burR=(n,a)=>{const[x,y,z]=n,c=cos(a),s=sin(a),C=1-c;return[[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]]},kopM=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j])),burO=R=>{const a=Math.acos(Math.max(-1,Math.min(1,(R[0][0]+R[1][1]+R[2][2]-1)/2))),s=2*Math.sin(a)||1;return{a,n:[(R[2][1]-R[1][2])/s,(R[0][2]-R[2][0])/s,(R[1][0]-R[0][1])/s]}};
/* 24-mavzu. frW: y=[x,y,vx,vy,W] (m=1); taʼsir özgaruvçisi; kran: y=[φ,φ̇], l(t); dispersiya: ω²=gk·th(kh); yorug: d/dS nur, y=[x,y,burçak] */
const frW=F=>(t,y)=>[y[2],y[3],...F(y[0],y[1]),y[2]*y[2]+y[3]*y[3]];
const tasir=(U,E,a,b,m=1,n=2000)=>{const c=(a+b)/2,r=(b-a)/2;let s=0;for(let i=0;i<n;i++){const f=-pi/2+(i+.5)*pi/n;s+=sqrt(Math.max(0,2*m*(E-U(c+r*sin(f)))))*r*cos(f)*pi/n}return s/pi};
const kran=(l,dl)=>(t,y)=>[y[1],-g0/l(t)*sin(y[0])-2*dl(t)/l(t)*y[1]];
const kDis=(w,h)=>{const k0=w*w/g0;let k=k0/sqrt(Math.tanh(k0*h));for(let i=0;i<12;i++){const T=Math.tanh(k*h),f=g0*k*T-w*w,d=g0*T+g0*k*h*(1-T*T);k-=f/d}return k};
/* gaz: N ta nuqta, porşen L(t); erkinlik darajalari f — energiyaning 2/f qismi körinadigan harakatda. T boşlanğiçiga nisbatan */
const gaz=(N,f=5,rnd=Math.random)=>{const g={L:1,T:1,P:[],W:0};for(let i=0;i<N;i++){const a=2*pi*rnd(),v=sqrt(-2*Math.log(1-rnd()*.999));g.P.push([rnd(),rnd(),v*cos(a),v*sin(a)])}const E=()=>g.P.reduce((s,p)=>s+(p[2]**2+p[3]**2)/2,0),nor=()=>{const k=sqrt(g.T*N/E());for(const p of g.P){p[2]*=k;p[3]*=k}};nor();g.qad=(dt,u)=>{const L1=g.L+u*dt;let W=0;for(const p of g.P){p[0]+=p[2]*dt;p[1]+=p[3]*dt;if(p[0]<0){p[0]=-p[0];p[2]=abs(p[2])}if(p[0]>L1){p[0]=Math.max(0,2*L1-p[0]);if(p[2]>u){const v=2*u-p[2];W+=(v*v-p[2]**2)/2;p[2]=v}if(p[0]>L1)p[0]=L1*rnd()}if(p[1]<0){p[1]=-p[1];p[3]=abs(p[3])}if(p[1]>1){p[1]=2-p[1];p[3]=-abs(p[3])}/* töqnaşuvlar yönalişni aralaştiradi */if(rnd()<dt*4){const v=hyp0(p[2],p[3]),a=2*pi*rnd();p[2]=v*cos(a);p[3]=v*sin(a)}}g.L=L1;g.T+=W/(N*f/2);nor();return W};return g},hyp0=(a,b)=>sqrt(a*a+b*b);
/* ---- 25: ideal suyuqlik ---- */
/* jömrak oqimi radiusi; tomçiga böliniş çuqurligi: Reley ösişi yiğindisi 5 ga yetganda */
const oqR=(r0,v0,z)=>r0*(1+2*g0*z/v0/v0)**-.25,uzil=(r0,v0,zm=1)=>{let G=0;for(let z=0;z<zm;z+=.001){const r=oqR(r0,v0,z),v=sqrt(v0*v0+2*g0*z);G+=.001/v/(2.91*sqrt(1000*r**3/.072));if(G>5)return z}return Infinity};
/* standart atmosfera va Pito asbobi (siqiluvçan havo) */
const atm=h=>{const T=h<11e3?288.15-.0065*h:216.65,p=h<11e3?101325*(T/288.15)**5.2559:22632*Math.exp(-(h-11e3)/6341.6);return{T,p,ro:p/287.05/T,a:sqrt(1.4*287.05*T)}},pitoQ=(v,h)=>{const A=atm(h);return A.p*((1+.2*(v/A.a)**2)**3.5-1)},cas=q=>q<=0?0:340.29*sqrt(5*((q/101325+1)**(2/7)-1));
/* silindr (R=1, U=1) atrofidagi oqim; k=Γ/4πUR, Γ soat strelkasi böyiça */
const silO=k=>(x,y)=>{const r2=x*x+y*y,G=2*k;return[1-(x*x-y*y)/r2/r2+G*y/r2,-2*x*y/r2/r2-G*x/r2]};
/* uyurmalik misollari: tezlik va rot v */
const OQ={a:{v:(x,y)=>[-y,x],w:()=>2},u:{v:(x,y)=>{const r=Math.max(.0025,x*x+y*y);return[-y/r,x/r]},w:()=>0},s:{v:(x,y)=>[y,0],w:()=>-1},b:{v:(x,y)=>[.5*x,-.5*y],w:()=>0}};
/* aylanuvçi idiş: hajm saqlanadi; tubi oçilsa ro>0 */
const idishA=(R,h,w)=>{const D=w*w*R*R/2/g0,z0=h-D/2;if(z0>=0)return{z0,ro:0,H:h+D/2};const b=2*R*sqrt(g0*h)/w;return{z0:0,ro:sqrt(Math.max(0,R*R-b)),H:w*w*b/2/g0}};
/* ---- 26: yopişqoq suyuqlik ---- */
/* şarga qarşilik kuçi: Stoks va Şiller–Nauman tuzatmasi (Re<1000), keyin Cd=0,44 */
const sharF=(R,v,rf,eta)=>{const Re=2*rf*R*abs(v)/eta;return Re<1000?6*pi*eta*R*v*(1+.15*Re**.687):.22*rf*pi*R*R*v*abs(v)},tushV=(R,rs,rf,eta)=>{const F=4/3*pi*R**3*(rs-rf)*g0;let a=0,b=Math.min(400,2*R*R*(rs-rf)*g0/9/eta*1.01);for(let i=0;i<70;i++){const m=(a+b)/2;sharF(R,m,rf,eta)<F?a=m:b=m}return(a+b)/2};
/* yopişqoqlik, Pa·s; T °C: suv, paxta moyi (taxminan), asal (taxminan) */
const qov={suv:T=>2.414e-5*10**(247.8/(T+133.15)),moy:T=>.07*Math.exp(-.034*(T-20)),asal:T=>10*Math.exp(-.105*(T-20)+.0006*(T-20)**2)};
/* plastinkalar orasidagi oqimning boşlanişi: ∂v/∂t = G + ∂²v/∂y² (d=1, ν=1), devorlar 0 va U */
const kue=(n=60)=>{const o={v:new Float64Array(n+1),t:0,qad(T,U,G){const h=1/n,m=Math.max(1,Math.ceil(T/(.4*h*h))),k=T/m;for(let s=0;s<m;s++){const v=o.v,q=v.slice();for(let i=1;i<n;i++)v[i]=q[i]+k*(G+(q[i+1]-2*q[i]+q[i-1])/h/h);v[0]=0;v[n]=U}o.t+=T},turg:(y,U,G)=>U*y+G/2*y*(1-y)};return o};
/* ikki silindr orasidagi Stoks oqimi: içki a, taşqi b qözğalmas; tezlik/Ω */
const TK=(a,b)=>r=>a*a/(b*b-a*a)*(b*b/r/r-1);
/* D2Q9 panjarali Boltsman; jism maskasi bilan */
const lbm=(nx,ny,nq,U=.1)=>{const EX=[0,1,0,-1,0,1,-1,-1,1],EY=[0,0,1,0,-1,1,1,-1,-1],OP=[0,3,4,1,2,7,8,5,6],Wt=[4/9,1/9,1/9,1/9,1/9,1/36,1/36,1/36,1/36],N=nx*ny,S={nx,ny,U,ux:new Float32Array(N),uy:new Float32Array(N),q:new Uint8Array(N),Fx:0,Fy:0,t:0,nu:.05};let f=new Float32Array(9*N),h=new Float32Array(9*N);const E=new Float64Array(9),eq=(r,x,y)=>{const u2=1.5*(x*x+y*y);for(let i=0;i<9;i++){const e=3*(EX[i]*x+EY[i]*y);E[i]=Wt[i]*r*(1+e+e*e/2-u2)}};
 S.bosh=()=>{for(let k=0;k<N;k++){const x=k%nx,y=(k-x)/nx,s=nq(x,y);S.q[k]=s?1:0;const vy=.12*U*sin(2*pi*x/nx*2)*Math.exp(-(((x-nx*.4)/nx/.15)**2));eq(1,s?0:U,s?0:vy);for(let i=0;i<9;i++)f[9*k+i]=E[i]}S.qosh();S.t=0};
/* qöşni nuqtalar röyxati: ≥0 manba indeksi, −1 jismdan qaytiş, −2 çetki */const NB=new Int32Array(9*N);S.qosh=()=>{for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)for(let i=0;i<9;i++){const a=x-EX[i],c=(y-EY[i]+ny)%ny;NB[9*(y*nx+x)+i]=a<0||a>=nx?-2:S.q[c*nx+a]?-1-OP[i]-2:9*(c*nx+a)+i}};
 /* regulyarlangan töqnaşuv: muvozanatdan farqning faqat kuçlaniş qismi qoladi, katta Re da turğun */S.qad=()=>{const {q,ux,uy}=S,z=1-1/(3*S.nu+.5);for(let k=0,b=0;k<N;k++,b+=9){if(q[k]){ux[k]=uy[k]=0;continue}const f0=f[b],f1=f[b+1],f2=f[b+2],f3=f[b+3],f4=f[b+4],f5=f[b+5],f6=f[b+6],f7=f[b+7],f8=f[b+8],r=f0+f1+f2+f3+f4+f5+f6+f7+f8,x=(f1-f3+f5-f6-f7+f8)/r,y=(f2-f4+f5+f6-f7-f8)/r,d=f5+f6+f7+f8,A=(f1+f3+d-r*(1/3+x*x))*z,B=(f2+f4+d-r*(1/3+y*y))*z,Cc=(f5-f6+f7-f8-r*x*y)*z,c=1-1.5*(x*x+y*y);ux[k]=x;uy[k]=y;f[b]=4/9*r*c-(A+B)*2/3;
   let a=r/9,p=a*(c+4.5*x*x)+A/3-B/6,m=a*3*x;f[b+1]=p+m;f[b+3]=p-m;p=a*(c+4.5*y*y)+B/3-A/6;m=a*3*y;f[b+2]=p+m;f[b+4]=p-m;a=r/36;let e=x+y;const D=(A+B)/12;p=a*(c+4.5*e*e)+D+Cc/4;m=a*3*e;f[b+5]=p+m;f[b+7]=p-m;e=y-x;p=a*(c+4.5*e*e)+D-Cc/4;m=a*3*e;f[b+6]=p+m;f[b+8]=p-m}
  let Fx=0,Fy=0;for(let b=0,M9=9*N;b<M9;b+=9)for(let i=0;i<9;i++){const s=NB[b+i];if(s>=0)h[b+i]=f[s];else if(s===-2)h[b+i]=f[b+i];else{const o=-3-s,v=f[b+o];h[b+i]=v;if(!q[b/9]){Fx+=2*v*EX[o];Fy+=2*v*EY[o]}}}
  eq(1,U,0);for(let y=0;y<ny;y++){const b=9*y*nx,e=b+9*(nx-1);for(let i=0;i<9;i++){h[b+i]=E[i];h[e+i]=h[e-9+i]}}[f,h]=[h,f];S.Fx=Fx;S.Fy=Fy;S.t++};S.bosh();return S};
const Emex=(S,p,t,y)=>{const e=S.E(p,t,y);return e.T+e.U};
return{g0,rk4,yur,ellK,mayDavr,SIS,Emex,toq,daryo,daryoEng,vagon,kep,tabiiy,qutb,TOR,sfer,ortS,sfMay,qol,mustaqil,ildiz,siklo,tog,parda,zanjir,ferma,kvad,parDavr,sud,sirp,tush,pona,darDavr,tana,planka,vk,yassi,lSil,lSfer,sfBur,mushuk,burN,davrU,jadT,rampa,rampaJ,kenglik,GN,ikki,mark,halqa,apsid,voron,kepT,orbita,goman,tq,urish,disk,ksi,chiU,tomchi,suvN,rez,davrA,birF,omK,son16,majb,majX,chayq,moda,modU,modX,matye,duff,iner,molI,molN,kvR,erkin,eylM,pirU,pirf,OmY,aylQ,aylS,fukoZ,yerf,siklf,poly,uyur,lor,pol,burR,kopM,burO,frW,tasir,kran,kDis,gaz,oqR,uzil,atm,pitoQ,cas,silO,OQ,idishA,sharF,tushV,qov,kue,TK,lbm}})();
if(typeof module!=='undefined')module.exports=MX;
