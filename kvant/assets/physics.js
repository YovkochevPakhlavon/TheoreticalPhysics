/* Fizik hisoblar. Birliklar: nm, eV, fs (yadro uçun fm, MeV). Hamma funksiya grafikdan mustaqil. */
(function(root){
const HB=0.6582119569,      // ħ, eV·fs
 H2M=0.0380998212,          // ħ²/2m_e, eV·nm²
 KE2=1.439964548,           // ke², eV·nm = MeV·fm
 HBC=197.3269804,           // ħc, MeV·fm
 MAL=3727.379,              // m_α c², MeV
 MP=1836.15267, CC=2.99792458e23, /* fm/s */ YR=3.15576e7;
const kap=(V,E,mu)=>Math.sqrt(Math.max(0,mu*(V-E)/H2M));   // κ, 1/nm
/* Törtburçakli töşiq: ln T aniq (katta κa da ham işlaydi) */
function lnTrect(E,V,a,mu){
 const d=V-E;
 if(Math.abs(d)<1e-9*Math.max(1,Math.abs(V))) return -Math.log(1+mu*V*V*a*a/(4*E*H2M));
 if(d>0){const x=kap(V,E,mu)*a, c=V*V/(4*E*d);
  if(x>20) return -(Math.log(c/4)+2*x)-Math.log1p(4/c*Math.exp(-2*x)-2*Math.exp(-2*x));
  return -Math.log(1+c*Math.sinh(x)**2);}
 const q=Math.sqrt(-mu*d/H2M)*a; return -Math.log(1+V*V*Math.sin(q)**2/(4*E*-d));
}
const lnTthick=(E,V,a,mu)=>Math.log(16*E*(V-E)/(V*V))-2*kap(V,E,mu)*a;
/* Bölakli özgarmas potensial: segs=[{w,V}], ikki tomonda V=0. ψ ni öngdan çapga köçiramiz. */
function transfer(E,segs,mu){
 const k=Math.sqrt(mu*E/H2M); let L=0; for(const s of segs)L+=s.w;
 let p=[1,0], d=[0,k]; const st=[{x:L,p,d}];           // F=1, faza x=L dan
 let x=L;
 for(let i=segs.length-1;i>=0;i--){const {w,V}=segs[i]; [p,d]=back(p,d,w,V,E,mu); x-=w; st.unshift({x,p,d,V,w});}
 // A=(ψ+ψ'/(ik))/2
 const A=[(p[0]+d[1]/k)/2,(p[1]-d[0]/k)/2], B=[(p[0]-d[1]/k)/2,(p[1]+d[0]/k)/2], n=A[0]**2+A[1]**2;
 return {T:1/n,R:(B[0]**2+B[1]**2)/n,A,B,k,L,segs,E,mu,st};
}
function back(p,d,w,V,E,mu){
 const e=mu*(E-V)/H2M; let c,s,g;                     // ψ(x-w)=cψ-sψ', ψ'(x-w)=gψ+cψ'
 if(Math.abs(e)<1e-9){c=1;s=w;g=0}else if(e>0){const q=Math.sqrt(e);c=Math.cos(q*w);s=Math.sin(q*w)/q;g=q*Math.sin(q*w)}
 else{const q=Math.sqrt(-e);c=Math.cosh(q*w);s=Math.sinh(q*w)/q;g=-q*Math.sinh(q*w)}
 return [[c*p[0]-s*d[0],c*p[1]-s*d[1]],[g*p[0]+c*d[0],g*p[1]+c*d[1]]];
}
/* ψ(x), tuşuvçi amplituda A=1 */
function psi(t,x){
 const {A,B,k,L,st,E,mu}=t,n=A[0]**2+A[1]**2; let z;
 if(x<0){const c=Math.cos(k*x),s=Math.sin(k*x);z=[A[0]*c-A[1]*s+B[0]*c+B[1]*s,A[0]*s+A[1]*c-B[0]*s+B[1]*c]}
 else if(x>=L){const f=k*(x-L);z=[Math.cos(f),Math.sin(f)]}
 else{let i=0;while(i<st.length-2&&x>=st[i+1].x)i++;const r=st[i+1];z=back(r.p,r.d,r.x-x,st[i].V,E,mu)[0]}
 return [(z[0]*A[0]+z[1]*A[1])/n,(z[1]*A[0]-z[0]*A[1])/n];
}
/* Vaqtga boğliq Şredinger tenglamasi: Krank–Nikolson usuli */
class Packet{
 constructor(o){ // x0,x1,dx,E,sigma,xc,segs,mu
  const {x0,x1,dx,E,sigma,xc,segs,mu}=o; const N=this.N=Math.round((x1-x0)/dx)+1; Object.assign(this,{x0,dx,mu,E,t:0});
  this.re=new Float64Array(N);this.im=new Float64Array(N);const V=this.V=new Float64Array(N);
  let a=0; for(const s of segs){const b=a+s.w; if(s.V){const i0=Math.max(0,Math.floor((a-x0)/dx-1)),i1=Math.min(N-1,Math.ceil((b-x0)/dx+1));
   for(let i=i0;i<=i1;i++){const x=x0+i*dx,o=Math.min(b,x+dx/2)-Math.max(a,x-dx/2); if(o>0)V[i]+=s.V*o/dx}} a=b}
  const k=Math.sqrt(mu*E/H2M); let S=0;
  for(let i=1;i<N-1;i++){const x=x0+i*dx-xc,g=Math.exp(-x*x/(4*sigma*sigma));this.re[i]=g*Math.cos(k*x);this.im[i]=g*Math.sin(k*x);S+=g*g}
  S=Math.sqrt(S*dx);for(let i=0;i<N;i++){this.re[i]/=S;this.im[i]/=S}
  const sk=1/(2*sigma),vmx=Math.max(E,...segs.map(s=>Math.abs(s.V-E)));this.v=2*H2M*k/(mu*HB);
  this.dt=0.12*HB/Math.max(H2M*(k+2*sk)**2/mu,vmx*0.7); this.prep();
  this.cr=new Float64Array(N);this.ci=new Float64Array(N);this.dr=new Float64Array(N);this.di=new Float64Array(N);
 }
 prep(){ // (1+iτH)ψ' = (1-iτH)ψ, τ=dt/2ħ
  const {N,dx,mu,V}=this,t=this.dt/(2*HB),h=H2M/(mu*dx*dx);this.off=t*h;const o=-this.off; // yon element: i*o
  this.mr=new Float64Array(N);this.mi=new Float64Array(N);let cr=0,ci=0;
  this.gr=new Float64Array(N);this.gi=new Float64Array(N);
  for(let i=0;i<N;i++){ // b - a*c', a=i o, c'=c: (cr,ci)
   const br=1+o*ci,bi=t*(2*h+V[i])-o*cr,n=br*br+bi*bi;const r=br/n,m=-bi/n;this.mr[i]=r;this.mi[i]=m;
   cr=-o*m;ci=o*r;this.gr[i]=cr;this.gi[i]=ci}
  this.tau=t;this.h=h;
 }
 step(n){
  const {N,re,im,V,mr,mi,gr,gi,dr,di,tau:t,h}=this,o=-this.off;
  while(n-->0){let pr=0,pi=0;
   for(let i=0;i<N;i++){const D=t*(2*h+V[i]),lr=i?re[i-1]:0,li=i?im[i-1]:0,rr=i<N-1?re[i+1]:0,ri=i<N-1?im[i+1]:0;
    let a=re[i]+D*im[i]+o*(li+ri),b=im[i]-D*re[i]-o*(lr+rr); a+=o*pi;b-=o*pr;
    const x=a*mr[i]-b*mi[i],y=a*mi[i]+b*mr[i];dr[i]=pr=x;di[i]=pi=y}
   re[N-1]=dr[N-1];im[N-1]=di[N-1];
   for(let i=N-2;i>=0;i--){re[i]=dr[i]-(gr[i]*re[i+1]-gi[i]*im[i+1]);im[i]=di[i]-(gr[i]*im[i+1]+gi[i]*re[i+1])}
   this.t+=this.dt}
 }
 prob(a,b){let s=0;const i0=Math.max(0,Math.ceil((a-this.x0)/this.dx)),i1=Math.min(this.N-1,Math.floor((b-this.x0)/this.dx));
  for(let i=i0;i<=i1;i++)s+=this.re[i]**2+this.im[i]**2;return s*this.dx}
}
/* Paket uçun örtaça şaffoflik ∫|φ(k)|²T(k)dk */
function packetT(E,sigma,segs,mu){const k0=Math.sqrt(mu*E/H2M),sk=1/(2*sigma);let s=0,n=0;
 for(let i=-200;i<=200;i++){const k=k0+i*sk/40,w=Math.exp(-((k-k0)**2)/(2*sk*sk));n+=w;if(k>0)s+=w*transfer(k*k*H2M/mu,segs,mu).T}return s/n}
/* Gamov integrali ixtiyoriy V(x) uçun: ∫κ dx (V>E soha), örta nuqtalar, buriliş nuqtasida silliqlangan */
function gamow(V,E,x1,x2,mu,n=2000){let s=0;for(let i=0;i<n;i++){const u=(i+.5)/n,x=x1+(x2-x1)*(1-Math.cos(Math.PI*u))/2;s+=kap(V(x),E,mu)*Math.sin(Math.PI*u)}return s*(x2-x1)*Math.PI/2/n}
/* Alfa-yemiriliş. Zd, Ad: qoldiq yadro; E, MeV; r0, fm */
function alpha(Zd,Ad,E,r0){const R=r0*Math.cbrt(Ad),b=2*Zd*KE2/E,k=Math.sqrt(2*MAL*E)/HBC,q=R/b,v=CC*Math.sqrt(2*E/MAL);
 const G=q<1?k*b*(Math.acos(Math.sqrt(q))-Math.sqrt(q*(1-q))):0,Ga=k*b*(Math.PI/2-2*Math.sqrt(q)),t0=2*R/v;
 return {R,b,k,v,G,Ga,t0,B:2*Zd*KE2/R,lgTau:Math.log10(t0)+2*G/Math.LN10,lgTauA:Math.log10(t0)+2*Ga/Math.LN10}}
/* Uçburçakli töşiq: 2G, F — V/nm */
const field2G=(W,F,mu=1)=>4/3*Math.sqrt(mu/H2M)*W**1.5/F;
/* Vodorod atomi bir ölçovli kesimda: V=-ke²/x-Fx, E=-13.6 */
function atomField(F,E=-13.605693){const V=x=>-KE2/x-F*x,D=E*E-4*F*KE2;const top=-2*Math.sqrt(KE2*F),xm=Math.sqrt(KE2/F);
 if(D<=0)return{V,top,xm,over:true,G:0};const x1=(-E-Math.sqrt(D))/(2*F),x2=(-E+Math.sqrt(D))/(2*F);return{V,top,xm,x1,x2,G:gamow(V,E,x1,x2,1)}}
const Q={HB,H2M,KE2,HBC,MAL,MP,YR,kap,lnTrect,lnTthick,transfer,psi,Packet,packetT,gamow,alpha,field2G,atomField};
if(typeof module!=='undefined')module.exports=Q;else root.QM=Q;
})(this);
/* ---------- hayotiy sahnalar uçun ---------- */
(function(Q){
/* Silliq tepalik V0·cos², yarim balandlikdagi kengligi w; n ta yupqa töşiqqa bölingan */
Q.hill=(V0,w,n=24)=>Array.from({length:n},(_,i)=>({w:2*w/n,V:V0*Math.sin(Math.PI*(i+.5)/n)**2}));
/* Tennis topi uçun lg T: m=58 g, tepalik 1 m, yarim kengligi 1 m; f=E/V0 */
Q.ballLgT=f=>{const m=.058,V0=m*9.81,hb=1.054571817e-34,n=2000;let s=0;for(let i=0;i<n;i++){const V=V0*Math.sin(Math.PI*(i+.5)/n)**2;s+=Math.sqrt(2*m*Math.max(0,V-f*V0))*2/n}return -2*s/hb/Math.LN10};
/* Fleşka: elektronning oksid qatlamdan sizib çiqiş vaqti (s). Töşiq 3,1 eV, massa 0,42 m_e, urilişlar 1e14 1/s */
Q.flashTau=a=>Math.exp(2*Math.sqrt(.42*3.1/Q.H2M)*a)/1e14;
/* Quyoş: T, million K. EG=493 keV — proton-proton jufti uçun Gamov energiyasi */
Q.sun=T=>{const kT=.08617333*T,EG=493.1,d=kT/100;let s=0,r=0;for(let E=d/2;E<60*kT;E+=d){const p=Math.exp(-E/kT-Math.sqrt(EG/E))*d;s+=E*p;r+=p}
 const x=1000/kT;return{kT,P:s/kT/kT,rate:r/kT**1.5,lgClassic:Math.log10(1+x)-x/Math.LN10,near:1000*Q.KE2/kT}};

/* ---- 13-mavzu: köp elektronli atomlar, H2 ---- */
/* Ei(-x), x>0 */
Q.eim=x=>{if(x<2){let s=0.5772156649015329+Math.log(x),t=1;for(let k=1;k<60;k++){t*=-x/k;s+=t/k}return s}let f=0;for(let k=60;k>0;k--)f=k/(1+k/(x+f));return-Math.exp(-x)/(x+f)};
/* Gaytler–London (R atom birligida, energiya Xartri, ikki atomga nisbatan): s = +1 singlet, -1 triplet */
Q.hl=(R,s)=>{const S=Math.exp(-R)*(1+R+R*R/3),T=Math.exp(R)*(1-R+R*R/3),J=Math.exp(-2*R)*(1/R+5/8-3*R/4-R*R/6),K=(-Math.exp(-2*R)*(-25/8+23*R/4+3*R*R+R**3/3)+6/R*(S*S*(0.5772156649015329+Math.log(R))+T*T*Q.eim(4*R)-2*S*T*Q.eim(2*R)))/5,A=S*S/R-2*S*Math.exp(-R)*(1+R)+K;return{E:(J+s*A)/(1+s*S*S),S,Q:J,A}};
Q.HAR=27.211386;Q.morse=(r,D=4.747,r0=.7414,a=1.943)=>D*((1-Math.exp(-a*(r-r0)))**2-1); // eV, Å
/* bitta qism qobiq mikroholatlari: {ML,MS} jadvali va termlar */
Q.micro=(l,n)=>{const o=[];for(let m=l;m>=-l;m--)o.push([m,.5],[m,-.5]);const C={};let N=0;const go=(i,k,L,S)=>{if(!k){C[[L,S]]=(C[[L,S]]||0)+1;N++;return}for(let j=i;j<=o.length-k;j++)go(j+1,k-1,L+o[j][0],S+o[j][1])};go(0,n,0,0);const D={...C},T=[];for(;;){let b=null;for(const q in D)if(D[q]>0){const[L,S]=q.split(',').map(Number);if(!b||S>b[1]||S===b[1]&&L>b[0])b=[L,S]}if(!b)break;T.push(b);for(let L=-b[0];L<=b[0];L++)for(let S=-b[1];S<=b[1];S++)D[[L,S]]--}return{C,T,N}};
Q.hund=(l,n)=>{const k=2*l+1,up=Math.min(n,k),dn=n-up;let L=0;for(let i=0;i<up;i++)L+=l-i;for(let i=0;i<dn;i++)L+=l-i;const S=(up-dn)/2;L=Math.abs(L);return{L,S,J:n<k?Math.abs(L-S):n===k?S:L+S,up,dn}};

/* ---- 15-mavzu: soçiliş ---- */
/* sferik Bessel funksiyalari: {j,n}[0..L] */
Q.sbes=(x,L)=>{x=Math.max(x,1e-8);const n=[-Math.cos(x)/x,-Math.cos(x)/x/x-Math.sin(x)/x];for(let l=1;l<L;l++)n.push((2*l+1)/x*n[l]-n[l-1]);const N=Math.ceil(Math.max(L,x))+18,j=new Array(N+2).fill(0);j[N]=1e-30;for(let l=N;l>0;l--){j[l-1]=(2*l+1)/x*j[l]-j[l+1];if(Math.abs(j[l-1])>1e100)for(let i=l-1;i<=N;i++)j[i]*=1e-100}const j0=Math.sin(x)/x,j1=j0/x-Math.cos(x)/x,q=Math.abs(j0)>Math.abs(j1)?j0/j[0]:j1/j[1];return{j:j.slice(0,L+1).map(v=>v*q),n:n.slice(0,L+1)}};
const ds=(f,l,x)=>l?f[l-1]-(l+1)/x*f[l]:-f[1];
/* sferik öra (V=-V0) yoki töşiq: q2=(K0 a)^2 (töşiqda manfiy), y=ka; tan δ_l */
Q.wellPh=(y,q2,L)=>{const K2=y*y+q2,B=Q.sbes(y,L+1),r=[];let I,Y;if(K2>0){Y=Math.sqrt(K2);I=Q.sbes(Y,L+1).j}else{Y=Math.sqrt(-K2)||1e-6;/* i_l: moduli sferik Bessel */const N=L+20+Math.ceil(Y),v=new Array(N+2).fill(0);v[N]=1e-30;for(let l=N;l>0;l--)v[l-1]=(2*l+1)/Y*v[l]+v[l+1];I=v.slice(0,L+2)}for(let l=0;l<=L;l++){const D=K2>0?Y*ds(I,l,Y):Y*(l?I[l-1]-(l+1)/Y*I[l]:I[1]),a=y*ds(B.j,l,y)*I[l]-D*B.j[l],b=y*ds(B.n,l,y)*I[l]-D*B.n[l];r.push(Math.atan2(a*Math.sign(b||1),Math.abs(b)))}return r};
Q.hardPh=(y,L)=>{const B=Q.sbes(y,L);return B.j.map((v,l)=>Math.atan2(v*Math.sign(B.n[l]),Math.abs(B.n[l])))};
Q.legP=(c,L)=>{const p=[1,c];for(let l=1;l<L;l++)p.push(((2*l+1)*c*p[l]-l*p[l-1])/(l+1));return p.slice(0,L+1)};
/* Şvarsşild atrofida yoruğlik nuri (M=1): nişon parametri b, x=x0 dan çapdan öngga; {p:[[x,y]..], cap} */
Q.ray=(b,x0=30,xm=30)=>{const s=b<0?-1:1;b=Math.abs(b)||1e-6;let r=Math.hypot(x0,b),ph=Math.PI-Math.atan2(b,x0),u=1/r,w=Math.sqrt(Math.max(0,1/b/b-u*u+2*u*u*u));const p=[],h=.008;let n=0;while(n++<9000){p.push([Math.cos(ph)/u,s*Math.sin(ph)/u]);const F=(u)=>-u+3*u*u;const k1=w,l1=F(u),k2=w+h/2*l1,l2=F(u+h/2*k1),k3=w+h/2*l2,l3=F(u+h/2*k2),k4=w+h*l3,l4=F(u+h*k3);u+=h/6*(k1+2*k2+2*k3+k4);w+=h/6*(l1+2*l2+2*l3+l4);ph-=h;if(u>=.5)return{p:[...p,[2*Math.cos(ph),s*2*Math.sin(ph)]],cap:true};if(u<1/xm/1.45)break}return{p,cap:false,turn:Math.PI-0-(ph)}};
})(typeof module!=='undefined'?module.exports:window.QM);
/* ---------- 1-mavzu: issiqlik nurlanişi, fotoeffekt, Kompton ---------- */
(function(Q){
const H=6.62607015e-34,C=299792458,KB=1.380649e-23,QE=1.602176634e-19,ME=9.1093837e-31,pi=Math.PI;
Q.HC=H*C/QE*1e9;                      // hc, eV·nm
Q.C2=H*C/KB;                          // hc/k, m·K
Q.SB=2*pi**5*KB**4/(15*H**3*C*C);     // σ
Q.WB=Q.C2/4.965114231744276;          // Vin doimiysi b, m·K
Q.HJ=H;Q.KBJ=KB;Q.QE=QE;Q.CL=C;
/* spektral ziçliklar: l — m, w — rad/s */
Q.plL=(l,T)=>8*pi*H*C/l**5/Math.expm1(Q.C2/(l*T));
Q.rjL=(l,T)=>8*pi*KB*T/l**4;
Q.wnL=(l,T)=>8*pi*H*C/l**5*Math.exp(-Q.C2/(l*T));
const hb=H/2/pi,k3=1/(pi*pi*C**3);
Q.plW=(w,T)=>hb*w**3*k3/Math.expm1(hb*w/(KB*T));
Q.rjW=(w,T)=>w*w*k3*KB*T;
Q.wnW=(w,T)=>hb*w**3*k3*Math.exp(-hb*w/(KB*T));
/* λ1..λ2 (m) oraliqqa töğri kelgan energiya ulişi */
const up=x=>{let s=0;const N=Math.min(2000,Math.ceil(40/x)+3);for(let n=1;n<=N;n++){const y=Math.exp(-n*x)*(x**3/n+3*x*x/n**2+6*x/n**3+6/n**4);s+=y;if(y<1e-14*s)break}return 15*s/pi**4};
Q.share=(l1,l2,T)=>Math.max(0,up(Q.C2/(l2*T))-up(Q.C2/(l1*T)));
/* rang: CIE 1931 egri çiziqlarining analitik yaqinlaşuvi (Wyman va b., 2013) */
const g=(l,m,a,b)=>{const t=(l-m)/(l<m?a:b);return Math.exp(-t*t/2)};
const cmf=l=>[1.056*g(l,599.8,37.9,31)+.362*g(l,442,16,26.7)-.065*g(l,501.1,20.4,26.2),.821*g(l,568.8,46.9,40.5)+.286*g(l,530.9,16.3,31.1),1.217*g(l,437,11.8,36)+.681*g(l,459,26,13.8)];
const rgb=([X,Y,Z])=>{let c=[3.2406*X-1.5372*Y-.4986*Z,-.9689*X+1.8758*Y+.0415*Z,.0557*X-.204*Y+1.057*Z];c=c.map(v=>Math.max(0,v));const M=Math.max(...c,1e-300);return c.map(v=>{v/=M;return Math.round(255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055))})};
Q.bbRGB=T=>{const s=[0,0,0];for(let l=380;l<=780;l+=5){const p=Q.plL(l*1e-9,T),c=cmf(l);for(let i=0;i<3;i++)s[i]+=p*c[i]}return{rgb:rgb(s),Y:s[1]}};
const mem={};Q.waveRGB=l=>{l=Math.round(l);return mem[l]||(mem[l]=l<400?[Math.round(130-(400-l)*.12),90,Math.round(235-(400-l)*.1)]:l>690?[Math.max(110,200-(l-690)*.6|0),25,35]:rgb(cmf(l)))};
/* fotonaycha: elektrodlar orasi 1; T, U — eV va V; Lambert taqsimoti (ikki ölçovli kesim) */
const HA=.6,HK=.25;Q.TUBE={HA,HK};
Q.emit=(r1,r2,r3)=>{let a=0,b=1;for(let i=0;i<30;i++){const m=(a+b)/2;m*m*(3-2*m)<r1?a=m:b=m}return{e:a,s:2*r2-1,y:HK*(2*r3-1)}}; // e = T/Tmax
Q.fly=(q,Tm,U)=>{const T=q.e*Tm,vx=Math.sqrt(T*(1-q.s*q.s)),vy=Math.sqrt(T)*q.s,e=vx*vx+U;if(e<=0)return{vx,vy,hit:false,t:U<0?-4*vx/U:9,back:true};const t=2/(vx+Math.sqrt(e));return{vx,vy,t,hit:Math.abs(q.y+vy*t)<HA}};
const halt=(i,b)=>{let f=1,r=0;while(i){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
const SM=Array.from({length:1500},(_,i)=>Q.emit(halt(i+1,2),halt(i+1,3),halt(i+1,5)));
Q.collect=(Tm,U)=>{if(Tm<=0)return 0;let n=0;for(const q of SM)if(Q.fly(q,Tm,U).hit)n++;return n/SM.length};
Q.isat=(P,l,eta)=>eta*P*l/Q.HC;       // P (W), l (nm) -> A
Q.vmax=T=>Math.sqrt(2*Math.max(0,T)*QE/ME);
/* eng kiçik kvadratlar: U = a·ν − A */
Q.fit=p=>{const n=p.length,mx=p.reduce((s,q)=>s+q[0],0)/n,my=p.reduce((s,q)=>s+q[1],0)/n;let a=0,b=0;for(const q of p){a+=(q[0]-mx)*(q[1]-my);b+=(q[0]-mx)**2}return b<1e-9?null:{a:a/b,A:a/b*mx-my}};
/* Kompton: E, keV; θ, rad */
const M=510.99895;Q.LC=Q.HC/M;        // λ_C, pm (eV·nm / keV = pm)
Q.compton=(E,th)=>{const c=1-Math.cos(th),E1=E/(1+E/M*c),l=Q.HC/E,Te=E-E1;return{l,l1:l+Q.LC*c,d:Q.LC*c,E1,Te,phi:th<1e-9?pi/2:Math.atan2(1,(1+E/M)*Math.tan(th/2)),pe:Math.sqrt(Te*Te+2*Te*M)}};
/* ---- 2-mavzu: Rezerford, Bor, Frank–Gers ---- */
Q.KE2=1.4399645;                       // e²/4πε₀, eV·nm = MeV·fm
Q.dmin=(Z,T)=>2*Z*Q.KE2/T;             // T, MeV -> fm
Q.ruth=(b,d)=>Math.abs(b)<1e-9?pi:2*Math.atan(d/2/Math.abs(b));
Q.ruthPath=(b,d,R,n)=>{const s=b<0?-1:1;b=Math.max(Math.abs(b),d*.004);const th=Q.ruth(b,d),p=[],f=q=>Math.sin(q)/b+d/(2*b*b)*(Math.cos(q)-1);n=n||120;const pm=pi-th;
 for(let i=1;i<n;i++){const u=i/n,q=pm*(u<.5?.5*(2*u)**2.2:1-.5*(2-2*u)**2.2),r=1/f(q);if(r>0&&r<R*1.6)p.push([-r*Math.cos(q),s*r*Math.sin(q)])}return p};
Q.thom=(b,R,d)=>{b=Math.abs(b);return b>=R||b<1e-9?0:d/b*(1-(1-b*b/R/R)**1.5)}; // Tomson şari: kiçik oğiş, rad
Q.RINF=10973731.568;Q.BOHR=.0529177;Q.RY=13.605693;Q.AF=1/137.035999;
Q.bohrL=(Z,i,f,A)=>1e9/(Z*Z*Q.RINF/(1+1/(1836.15267*(A||1e9)))*Math.abs(1/f/f-1/i/i));
Q.RE=2.8179403e-15;Q.fallT=a=>a**3/(4*Q.RE**2*C);Q.fallN=a=>(a/Q.RE)**1.5/4/pi;Q.fallL=r=>2*pi*r**1.5/Math.sqrt(Q.RE); // λ = c/ν
const fg=(U,E,ur)=>{const k=Math.floor(Math.max(0,U)/E),r=U-k*E;return 1/(1+Math.exp(-(r-ur)/.35))};
Q.fh=(U,E)=>{if(U<=0)return 0;const s=E*.055;let a=0,w=0;for(let i=-6;i<=6;i++){const g=Math.exp(-i*i/8);a+=g*fg(Math.max(0,U+i*s/2),E,E*.3);w+=g}return (U/E)**1.2*(.12+.88*a/w)*Math.min(1,U/(E*.25))};
/* ---- 3-mavzu: de Broyl tölqinlari ---- */
Q.lamT=(T,mc2)=>Q.HC/Math.sqrt(T*(T+2*mc2));          // T va mc², eV -> nm
Q.MC2={e:510998.95,p:938272088,n:939565420,Na:21.4148e9,He:3.72738e9};
Q.slit1=(s,a)=>{const u=pi*a*s;return Math.abs(u)<1e-9?1:(Math.sin(u)/u)**2};      // s = sinθ/λ
Q.slit2=(s,a,d)=>Q.slit1(s,a)*Math.cos(pi*d*s)**2;
Q.lamTh=(T,mc2)=>Q.HC/Math.sqrt(3*mc2*8.617333e-5*T);  // issiqlik tölqin uzunligi, nm

/* ---- 13-mavzu: köp elektronli atomlar, H2 ---- */
/* Ei(-x), x>0 */
Q.eim=x=>{if(x<2){let s=0.5772156649015329+Math.log(x),t=1;for(let k=1;k<60;k++){t*=-x/k;s+=t/k}return s}let f=0;for(let k=60;k>0;k--)f=k/(1+k/(x+f));return-Math.exp(-x)/(x+f)};
/* Gaytler–London (R atom birligida, energiya Xartri, ikki atomga nisbatan): s = +1 singlet, -1 triplet */
Q.hl=(R,s)=>{const S=Math.exp(-R)*(1+R+R*R/3),T=Math.exp(R)*(1-R+R*R/3),J=Math.exp(-2*R)*(1/R+5/8-3*R/4-R*R/6),K=(-Math.exp(-2*R)*(-25/8+23*R/4+3*R*R+R**3/3)+6/R*(S*S*(0.5772156649015329+Math.log(R))+T*T*Q.eim(4*R)-2*S*T*Q.eim(2*R)))/5,A=S*S/R-2*S*Math.exp(-R)*(1+R)+K;return{E:(J+s*A)/(1+s*S*S),S,Q:J,A}};
Q.HAR=27.211386;Q.morse=(r,D=4.747,r0=.7414,a=1.943)=>D*((1-Math.exp(-a*(r-r0)))**2-1); // eV, Å
/* bitta qism qobiq mikroholatlari: {ML,MS} jadvali va termlar */
Q.micro=(l,n)=>{const o=[];for(let m=l;m>=-l;m--)o.push([m,.5],[m,-.5]);const C={};let N=0;const go=(i,k,L,S)=>{if(!k){C[[L,S]]=(C[[L,S]]||0)+1;N++;return}for(let j=i;j<=o.length-k;j++)go(j+1,k-1,L+o[j][0],S+o[j][1])};go(0,n,0,0);const D={...C},T=[];for(;;){let b=null;for(const q in D)if(D[q]>0){const[L,S]=q.split(',').map(Number);if(!b||S>b[1]||S===b[1]&&L>b[0])b=[L,S]}if(!b)break;T.push(b);for(let L=-b[0];L<=b[0];L++)for(let S=-b[1];S<=b[1];S++)D[[L,S]]--}return{C,T,N}};
Q.hund=(l,n)=>{const k=2*l+1,up=Math.min(n,k),dn=n-up;let L=0;for(let i=0;i<up;i++)L+=l-i;for(let i=0;i<dn;i++)L+=l-i;const S=(up-dn)/2;L=Math.abs(L);return{L,S,J:n<k?Math.abs(L-S):n===k?S:L+S,up,dn}};

/* ---- 15-mavzu: soçiliş ---- */
/* sferik Bessel funksiyalari: {j,n}[0..L] */
Q.sbes=(x,L)=>{x=Math.max(x,1e-8);const n=[-Math.cos(x)/x,-Math.cos(x)/x/x-Math.sin(x)/x];for(let l=1;l<L;l++)n.push((2*l+1)/x*n[l]-n[l-1]);const N=Math.ceil(Math.max(L,x))+18,j=new Array(N+2).fill(0);j[N]=1e-30;for(let l=N;l>0;l--){j[l-1]=(2*l+1)/x*j[l]-j[l+1];if(Math.abs(j[l-1])>1e100)for(let i=l-1;i<=N;i++)j[i]*=1e-100}const j0=Math.sin(x)/x,j1=j0/x-Math.cos(x)/x,q=Math.abs(j0)>Math.abs(j1)?j0/j[0]:j1/j[1];return{j:j.slice(0,L+1).map(v=>v*q),n:n.slice(0,L+1)}};
const ds=(f,l,x)=>l?f[l-1]-(l+1)/x*f[l]:-f[1];
/* sferik öra (V=-V0) yoki töşiq: q2=(K0 a)^2 (töşiqda manfiy), y=ka; tan δ_l */
Q.wellPh=(y,q2,L)=>{const K2=y*y+q2,B=Q.sbes(y,L+1),r=[];let I,Y;if(K2>0){Y=Math.sqrt(K2);I=Q.sbes(Y,L+1).j}else{Y=Math.sqrt(-K2)||1e-6;/* i_l: moduli sferik Bessel */const N=L+20+Math.ceil(Y),v=new Array(N+2).fill(0);v[N]=1e-30;for(let l=N;l>0;l--)v[l-1]=(2*l+1)/Y*v[l]+v[l+1];I=v.slice(0,L+2)}for(let l=0;l<=L;l++){const D=K2>0?Y*ds(I,l,Y):Y*(l?I[l-1]-(l+1)/Y*I[l]:I[1]),a=y*ds(B.j,l,y)*I[l]-D*B.j[l],b=y*ds(B.n,l,y)*I[l]-D*B.n[l];r.push(Math.atan2(a*Math.sign(b||1),Math.abs(b)))}return r};
Q.hardPh=(y,L)=>{const B=Q.sbes(y,L);return B.j.map((v,l)=>Math.atan2(v*Math.sign(B.n[l]),Math.abs(B.n[l])))};
Q.legP=(c,L)=>{const p=[1,c];for(let l=1;l<L;l++)p.push(((2*l+1)*c*p[l]-l*p[l-1])/(l+1));return p.slice(0,L+1)};
/* Şvarsşild atrofida yoruğlik nuri (M=1): nişon parametri b, x=x0 dan çapdan öngga; {p:[[x,y]..], cap} */
Q.ray=(b,x0=30,xm=30)=>{const s=b<0?-1:1;b=Math.abs(b)||1e-6;let r=Math.hypot(x0,b),ph=Math.PI-Math.atan2(b,x0),u=1/r,w=Math.sqrt(Math.max(0,1/b/b-u*u+2*u*u*u));const p=[],h=.008;let n=0;while(n++<9000){p.push([Math.cos(ph)/u,s*Math.sin(ph)/u]);const F=(u)=>-u+3*u*u;const k1=w,l1=F(u),k2=w+h/2*l1,l2=F(u+h/2*k1),k3=w+h/2*l2,l3=F(u+h/2*k2),k4=w+h*l3,l4=F(u+h*k3);u+=h/6*(k1+2*k2+2*k3+k4);w+=h/6*(l1+2*l2+2*l3+l4);ph-=h;if(u>=.5)return{p:[...p,[2*Math.cos(ph),s*2*Math.sin(ph)]],cap:true};if(u<1/xm/1.45)break}return{p,cap:false,turn:Math.PI-0-(ph)}};
})(typeof module!=='undefined'?module.exports:window.QM);
/* ---------- 5-mavzu: ixtiyoriy potensialda Şredinger tenglamasi (ħ = m = 1), Krank–Nikolson ---------- */
(function(Q){
class CN{
 constructor(o){ // x0,x1,N,V(x),psi(x)->[re,im],dt ; çetlarda ψ=0
  const N=this.N=o.N||801;this.x0=o.x0;this.dx=(o.x1-o.x0)/(N-1);this.t=0;this.dt=o.dt||.01;this.re=new Float64Array(N);this.im=new Float64Array(N);this.V=new Float64Array(N);
  this.a=[0,0,0,0].map(()=>new Float64Array(N));for(let i=1;i<N-1;i++){const[r,m]=o.psi(this.X(i));this.re[i]=r;this.im[i]=m}const s=Math.sqrt(this.norm());for(let i=0;i<N;i++){this.re[i]/=s;this.im[i]/=s}this.setV(o.V)}
 X(i){return this.x0+i*this.dx}
 setV(f){for(let i=0;i<this.N;i++)this.V[i]=f(this.X(i));const{N,V,dx}=this,t=this.dt/2,h=.5/dx/dx,o=-t*h;this.off=o;const mr=this.mr=new Float64Array(N),mi=this.mi=new Float64Array(N),gr=this.gr=new Float64Array(N),gi=this.gi=new Float64Array(N);let cr=0,ci=0;
  for(let i=1;i<N-1;i++){const br=1+o*ci,bi=t*(2*h+V[i])-o*cr,n=br*br+bi*bi;mr[i]=br/n;mi[i]=-bi/n;cr=-o*mi[i];ci=o*mr[i];gr[i]=cr;gi[i]=ci}}
 step(n=1){const{N,re,im,V,mr,mi,gr,gi,off:o,dx}=this,t=this.dt/2,h=.5/dx/dx,[dr,di]=this.a;while(n-->0){let pr=0,pi=0;
  for(let i=1;i<N-1;i++){const D=t*(2*h+V[i]);let a=re[i]+D*im[i]+o*(im[i-1]+im[i+1]),b=im[i]-D*re[i]-o*(re[i-1]+re[i+1]);a+=o*pi;b-=o*pr;dr[i]=pr=a*mr[i]-b*mi[i];di[i]=pi=a*mi[i]+b*mr[i]}
  let xr=0,xi=0;for(let i=N-2;i>0;i--){const a=dr[i]-(gr[i]*xr-gi[i]*xi),b=di[i]-(gr[i]*xi+gi[i]*xr);re[i]=xr=a;im[i]=xi=b}this.t+=this.dt}}
 norm(){let s=0;for(let i=0;i<this.N;i++)s+=this.re[i]**2+this.im[i]**2;return s*this.dx}
 stat(){const{N,re,im,V,dx}=this;let n=0,x=0,xx=0,p=0,k=0,v=0,q=0;for(let i=1;i<N-1;i++){const r=re[i]**2+im[i]**2,X=this.X(i),dr=(re[i+1]-re[i-1])/2/dx,di=(im[i+1]-im[i-1])/2/dx,fr=(re[i+1]-re[i])/dx,fi=(im[i+1]-im[i])/dx;n+=r;x+=r*X;xx+=r*X*X;v+=r*V[i];p+=re[i]*di-im[i]*dr;q+=dr*dr+di*di;k+=fr*fr+fi*fi}x/=n;xx/=n;p/=n;k/=n;q/=n;return{n:n*dx,x,sx:Math.sqrt(xx-x*x),p,sp:Math.sqrt(Math.max(0,q-p*p)),E:k/2+v/n}}
 prob(a,b){let s=0;for(let i=0;i<this.N;i++){const x=this.X(i);if(x>=a&&x<=b)s+=this.re[i]**2+this.im[i]**2}return s*this.dx}
}
Q.CN=CN;
/* paket yoyilişi: xarakterli vaqt 2mσ²/ħ, s */
Q.tau=(m,s)=>2*m*s*s/1.054571817e-34;
Q.HBM=.1157676; // ħ/m_e, nm²/fs

/* ---- 13-mavzu: köp elektronli atomlar, H2 ---- */
/* Ei(-x), x>0 */
Q.eim=x=>{if(x<2){let s=0.5772156649015329+Math.log(x),t=1;for(let k=1;k<60;k++){t*=-x/k;s+=t/k}return s}let f=0;for(let k=60;k>0;k--)f=k/(1+k/(x+f));return-Math.exp(-x)/(x+f)};
/* Gaytler–London (R atom birligida, energiya Xartri, ikki atomga nisbatan): s = +1 singlet, -1 triplet */
Q.hl=(R,s)=>{const S=Math.exp(-R)*(1+R+R*R/3),T=Math.exp(R)*(1-R+R*R/3),J=Math.exp(-2*R)*(1/R+5/8-3*R/4-R*R/6),K=(-Math.exp(-2*R)*(-25/8+23*R/4+3*R*R+R**3/3)+6/R*(S*S*(0.5772156649015329+Math.log(R))+T*T*Q.eim(4*R)-2*S*T*Q.eim(2*R)))/5,A=S*S/R-2*S*Math.exp(-R)*(1+R)+K;return{E:(J+s*A)/(1+s*S*S),S,Q:J,A}};
Q.HAR=27.211386;Q.morse=(r,D=4.747,r0=.7414,a=1.943)=>D*((1-Math.exp(-a*(r-r0)))**2-1); // eV, Å
/* bitta qism qobiq mikroholatlari: {ML,MS} jadvali va termlar */
Q.micro=(l,n)=>{const o=[];for(let m=l;m>=-l;m--)o.push([m,.5],[m,-.5]);const C={};let N=0;const go=(i,k,L,S)=>{if(!k){C[[L,S]]=(C[[L,S]]||0)+1;N++;return}for(let j=i;j<=o.length-k;j++)go(j+1,k-1,L+o[j][0],S+o[j][1])};go(0,n,0,0);const D={...C},T=[];for(;;){let b=null;for(const q in D)if(D[q]>0){const[L,S]=q.split(',').map(Number);if(!b||S>b[1]||S===b[1]&&L>b[0])b=[L,S]}if(!b)break;T.push(b);for(let L=-b[0];L<=b[0];L++)for(let S=-b[1];S<=b[1];S++)D[[L,S]]--}return{C,T,N}};
Q.hund=(l,n)=>{const k=2*l+1,up=Math.min(n,k),dn=n-up;let L=0;for(let i=0;i<up;i++)L+=l-i;for(let i=0;i<dn;i++)L+=l-i;const S=(up-dn)/2;L=Math.abs(L);return{L,S,J:n<k?Math.abs(L-S):n===k?S:L+S,up,dn}};

/* ---- 15-mavzu: soçiliş ---- */
/* sferik Bessel funksiyalari: {j,n}[0..L] */
Q.sbes=(x,L)=>{x=Math.max(x,1e-8);const n=[-Math.cos(x)/x,-Math.cos(x)/x/x-Math.sin(x)/x];for(let l=1;l<L;l++)n.push((2*l+1)/x*n[l]-n[l-1]);const N=Math.ceil(Math.max(L,x))+18,j=new Array(N+2).fill(0);j[N]=1e-30;for(let l=N;l>0;l--){j[l-1]=(2*l+1)/x*j[l]-j[l+1];if(Math.abs(j[l-1])>1e100)for(let i=l-1;i<=N;i++)j[i]*=1e-100}const j0=Math.sin(x)/x,j1=j0/x-Math.cos(x)/x,q=Math.abs(j0)>Math.abs(j1)?j0/j[0]:j1/j[1];return{j:j.slice(0,L+1).map(v=>v*q),n:n.slice(0,L+1)}};
const ds=(f,l,x)=>l?f[l-1]-(l+1)/x*f[l]:-f[1];
/* sferik öra (V=-V0) yoki töşiq: q2=(K0 a)^2 (töşiqda manfiy), y=ka; tan δ_l */
Q.wellPh=(y,q2,L)=>{const K2=y*y+q2,B=Q.sbes(y,L+1),r=[];let I,Y;if(K2>0){Y=Math.sqrt(K2);I=Q.sbes(Y,L+1).j}else{Y=Math.sqrt(-K2)||1e-6;/* i_l: moduli sferik Bessel */const N=L+20+Math.ceil(Y),v=new Array(N+2).fill(0);v[N]=1e-30;for(let l=N;l>0;l--)v[l-1]=(2*l+1)/Y*v[l]+v[l+1];I=v.slice(0,L+2)}for(let l=0;l<=L;l++){const D=K2>0?Y*ds(I,l,Y):Y*(l?I[l-1]-(l+1)/Y*I[l]:I[1]),a=y*ds(B.j,l,y)*I[l]-D*B.j[l],b=y*ds(B.n,l,y)*I[l]-D*B.n[l];r.push(Math.atan2(a*Math.sign(b||1),Math.abs(b)))}return r};
Q.hardPh=(y,L)=>{const B=Q.sbes(y,L);return B.j.map((v,l)=>Math.atan2(v*Math.sign(B.n[l]),Math.abs(B.n[l])))};
Q.legP=(c,L)=>{const p=[1,c];for(let l=1;l<L;l++)p.push(((2*l+1)*c*p[l]-l*p[l-1])/(l+1));return p.slice(0,L+1)};
/* Şvarsşild atrofida yoruğlik nuri (M=1): nişon parametri b, x=x0 dan çapdan öngga; {p:[[x,y]..], cap} */
Q.ray=(b,x0=30,xm=30)=>{const s=b<0?-1:1;b=Math.abs(b)||1e-6;let r=Math.hypot(x0,b),ph=Math.PI-Math.atan2(b,x0),u=1/r,w=Math.sqrt(Math.max(0,1/b/b-u*u+2*u*u*u));const p=[],h=.008;let n=0;while(n++<9000){p.push([Math.cos(ph)/u,s*Math.sin(ph)/u]);const F=(u)=>-u+3*u*u;const k1=w,l1=F(u),k2=w+h/2*l1,l2=F(u+h/2*k1),k3=w+h/2*l2,l3=F(u+h/2*k2),k4=w+h*l3,l4=F(u+h*k3);u+=h/6*(k1+2*k2+2*k3+k4);w+=h/6*(l1+2*l2+2*l3+l4);ph-=h;if(u>=.5)return{p:[...p,[2*Math.cos(ph),s*2*Math.sin(ph)]],cap:true};if(u<1/xm/1.45)break}return{p,cap:false,turn:Math.PI-0-(ph)}};
})(typeof module!=='undefined'?module.exports:window.QM);
/* ---------- 6-mavzu: öralar. Energiya eV, uzunlik nm, massa m_e ---------- */
(function(Q){
const h=.0380998212; // ħ²/2m_e, eV·nm²
Q.HM=h;Q.inf=(n,a,m=1)=>h*Math.PI**2*n*n/m/a/a;
const bis=(f,a,b)=>{let u=f(a);for(let i=0;i<70;i++){const c=(a+b)/2,v=f(c);if((v>0)===(u>0)){a=c;u=v}else b=c}return(a+b)/2};Q.bis=bis;
/* kengligi 2a, çuqurligi V0 bölgan öra: [{z,E,odd,ka,A,F}], E öra tubidan */
Q.fin=(V0,a,m=1)=>{const z0=a*Math.sqrt(m*V0/h),N=Math.max(1,Math.ceil(2*z0/Math.PI-1e-9)),r=[];for(let i=0;i<N;i++){const lo=i*Math.PI/2+1e-9,hi=Math.min(z0,(i+1)*Math.PI/2)-1e-12,o=i%2,f=z=>o?-z*Math.cos(z)-Math.sqrt(z0*z0-z*z)*Math.sin(z):z*Math.sin(z)-Math.sqrt(z0*z0-z*z)*Math.cos(z);if(hi<=lo)break;const z=bis(f,lo,hi),q=Math.sqrt(Math.max(1e-12,z0*z0-z*z)),e=o?Math.sin(z):Math.cos(z),k=z/a,K=q/a;const In=a+(o?-1:1)*Math.sin(2*z)/2/k,Ou=e*e/K,A=1/Math.sqrt(In+Ou);r.push({z,E:h*k*k/m,odd:o,k,K,out:Ou/(In+Ou),psi:x=>{const u=Math.abs(x),s=o&&x<0?-1:1;return s*A*(u<a?(o?Math.sin(k*u):Math.cos(k*u)):e*Math.exp(-K*(u-a)))}})}return{z0,N,r}};
/* ikki öra: kengligi w, oraliğdagi töşiq d, çuqurlik V0; juft (s=1) yoki toq (s=-1) holat, eng quyi */
Q.dbl=(V0,w,d,s,m=1)=>{const f=E=>{const k=Math.sqrt(m*E/h),K=Math.sqrt(m*(V0-E)/h),c=s>0?1:Math.tanh(K*d/2),g=s>0?K*Math.tanh(K*d/2):K;const u=c*Math.cos(k*w)+g/k*Math.sin(k*w),v=-c*k*Math.sin(k*w)+g*Math.cos(k*w);return v+K*u};let a=1e-6*V0,p=f(a);for(let i=1;i<=1500;i++){const b=V0*Math.min(1-1e-9,i/1500),q=f(b);if(p>0&&q<=0||p<0&&q>=0){const E=bis(f,a,b),k=Math.sqrt(m*E/h),K=Math.sqrt(m*(V0-E)/h),c=s>0?1:Math.tanh(K*d/2),g=s>0?K*Math.tanh(K*d/2):K,ue=c*Math.cos(k*w)+g/k*Math.sin(k*w);const ch=x=>(Math.exp(K*(x-d/2))+s*Math.exp(-K*(x+d/2)))/(1+Math.exp(-K*d)),y=x=>{const r=Math.abs(x),sg=s<0&&x<0?-1:1;return sg*(r<d/2?ch(r):r<d/2+w?c*Math.cos(k*(r-d/2))+g/k*Math.sin(k*(r-d/2)):ue*Math.exp(-K*(r-d/2-w)))};let n=0;const L=d/2+w+8/K,D=L/2000;for(let j=0;j<2000;j++)n+=y((j+.5)*D)**2*D*2;n=1/Math.sqrt(n);return{E,K,psi:x=>n*y(x)}}a=b;p=q}return null};
/* pöğona: E/V0=e, işora s=+1 yuqoriga, -1 pastga */
Q.stepR=(e,s)=>{const q=e-s;if(q<=0)return 1;const a=Math.sqrt(e),b=Math.sqrt(q);return((a-b)/(a+b))**2};
/* CdSe kvant nuqtasi (Bryus formulasi), R nm → eV */
Q.brus=R=>1.74+Math.PI**2*h/R/R*(1/.13+1/.45)-1.786*1.43996/10.6/R;

/* ---- 13-mavzu: köp elektronli atomlar, H2 ---- */
/* Ei(-x), x>0 */
Q.eim=x=>{if(x<2){let s=0.5772156649015329+Math.log(x),t=1;for(let k=1;k<60;k++){t*=-x/k;s+=t/k}return s}let f=0;for(let k=60;k>0;k--)f=k/(1+k/(x+f));return-Math.exp(-x)/(x+f)};
/* Gaytler–London (R atom birligida, energiya Xartri, ikki atomga nisbatan): s = +1 singlet, -1 triplet */
Q.hl=(R,s)=>{const S=Math.exp(-R)*(1+R+R*R/3),T=Math.exp(R)*(1-R+R*R/3),J=Math.exp(-2*R)*(1/R+5/8-3*R/4-R*R/6),K=(-Math.exp(-2*R)*(-25/8+23*R/4+3*R*R+R**3/3)+6/R*(S*S*(0.5772156649015329+Math.log(R))+T*T*Q.eim(4*R)-2*S*T*Q.eim(2*R)))/5,A=S*S/R-2*S*Math.exp(-R)*(1+R)+K;return{E:(J+s*A)/(1+s*S*S),S,Q:J,A}};
Q.HAR=27.211386;Q.morse=(r,D=4.747,r0=.7414,a=1.943)=>D*((1-Math.exp(-a*(r-r0)))**2-1); // eV, Å
/* bitta qism qobiq mikroholatlari: {ML,MS} jadvali va termlar */
Q.micro=(l,n)=>{const o=[];for(let m=l;m>=-l;m--)o.push([m,.5],[m,-.5]);const C={};let N=0;const go=(i,k,L,S)=>{if(!k){C[[L,S]]=(C[[L,S]]||0)+1;N++;return}for(let j=i;j<=o.length-k;j++)go(j+1,k-1,L+o[j][0],S+o[j][1])};go(0,n,0,0);const D={...C},T=[];for(;;){let b=null;for(const q in D)if(D[q]>0){const[L,S]=q.split(',').map(Number);if(!b||S>b[1]||S===b[1]&&L>b[0])b=[L,S]}if(!b)break;T.push(b);for(let L=-b[0];L<=b[0];L++)for(let S=-b[1];S<=b[1];S++)D[[L,S]]--}return{C,T,N}};
Q.hund=(l,n)=>{const k=2*l+1,up=Math.min(n,k),dn=n-up;let L=0;for(let i=0;i<up;i++)L+=l-i;for(let i=0;i<dn;i++)L+=l-i;const S=(up-dn)/2;L=Math.abs(L);return{L,S,J:n<k?Math.abs(L-S):n===k?S:L+S,up,dn}};

/* ---- 15-mavzu: soçiliş ---- */
/* sferik Bessel funksiyalari: {j,n}[0..L] */
Q.sbes=(x,L)=>{x=Math.max(x,1e-8);const n=[-Math.cos(x)/x,-Math.cos(x)/x/x-Math.sin(x)/x];for(let l=1;l<L;l++)n.push((2*l+1)/x*n[l]-n[l-1]);const N=Math.ceil(Math.max(L,x))+18,j=new Array(N+2).fill(0);j[N]=1e-30;for(let l=N;l>0;l--){j[l-1]=(2*l+1)/x*j[l]-j[l+1];if(Math.abs(j[l-1])>1e100)for(let i=l-1;i<=N;i++)j[i]*=1e-100}const j0=Math.sin(x)/x,j1=j0/x-Math.cos(x)/x,q=Math.abs(j0)>Math.abs(j1)?j0/j[0]:j1/j[1];return{j:j.slice(0,L+1).map(v=>v*q),n:n.slice(0,L+1)}};
const ds=(f,l,x)=>l?f[l-1]-(l+1)/x*f[l]:-f[1];
/* sferik öra (V=-V0) yoki töşiq: q2=(K0 a)^2 (töşiqda manfiy), y=ka; tan δ_l */
Q.wellPh=(y,q2,L)=>{const K2=y*y+q2,B=Q.sbes(y,L+1),r=[];let I,Y;if(K2>0){Y=Math.sqrt(K2);I=Q.sbes(Y,L+1).j}else{Y=Math.sqrt(-K2)||1e-6;/* i_l: moduli sferik Bessel */const N=L+20+Math.ceil(Y),v=new Array(N+2).fill(0);v[N]=1e-30;for(let l=N;l>0;l--)v[l-1]=(2*l+1)/Y*v[l]+v[l+1];I=v.slice(0,L+2)}for(let l=0;l<=L;l++){const D=K2>0?Y*ds(I,l,Y):Y*(l?I[l-1]-(l+1)/Y*I[l]:I[1]),a=y*ds(B.j,l,y)*I[l]-D*B.j[l],b=y*ds(B.n,l,y)*I[l]-D*B.n[l];r.push(Math.atan2(a*Math.sign(b||1),Math.abs(b)))}return r};
Q.hardPh=(y,L)=>{const B=Q.sbes(y,L);return B.j.map((v,l)=>Math.atan2(v*Math.sign(B.n[l]),Math.abs(B.n[l])))};
Q.legP=(c,L)=>{const p=[1,c];for(let l=1;l<L;l++)p.push(((2*l+1)*c*p[l]-l*p[l-1])/(l+1));return p.slice(0,L+1)};
/* Şvarsşild atrofida yoruğlik nuri (M=1): nişon parametri b, x=x0 dan çapdan öngga; {p:[[x,y]..], cap} */
Q.ray=(b,x0=30,xm=30)=>{const s=b<0?-1:1;b=Math.abs(b)||1e-6;let r=Math.hypot(x0,b),ph=Math.PI-Math.atan2(b,x0),u=1/r,w=Math.sqrt(Math.max(0,1/b/b-u*u+2*u*u*u));const p=[],h=.008;let n=0;while(n++<9000){p.push([Math.cos(ph)/u,s*Math.sin(ph)/u]);const F=(u)=>-u+3*u*u;const k1=w,l1=F(u),k2=w+h/2*l1,l2=F(u+h/2*k1),k3=w+h/2*l2,l3=F(u+h/2*k2),k4=w+h*l3,l4=F(u+h*k3);u+=h/6*(k1+2*k2+2*k3+k4);w+=h/6*(l1+2*l2+2*l3+l4);ph-=h;if(u>=.5)return{p:[...p,[2*Math.cos(ph),s*2*Math.sin(ph)]],cap:true};if(u<1/xm/1.45)break}return{p,cap:false,turn:Math.PI-0-(ph)}};
})(typeof module!=='undefined'?module.exports:window.QM);
/* ---------- 8-mavzu: ossillyator, Numerov usuli (ħ = m = 1), sakrayotgan neytron ---------- */
(function(Q){
/* normallangan ossillyator funksiyasi, x — x₀ birligida */
Q.ho=(n,x)=>{let a=0,b=Math.PI**-.25*Math.exp(-x*x/2);for(let i=0;i<n;i++){const c=Math.sqrt(2/(i+1))*x*b-Math.sqrt(i/(i+1))*a;a=b;b=c}return b};
Q.hoAll=(N,x)=>{const r=[Math.PI**-.25*Math.exp(-x*x/2)];for(let i=0;i<N;i++)r.push(Math.sqrt(2/(i+1))*x*r[i]-(i?Math.sqrt(i/(i+1))*r[i-1]:0));return r};
/* −ψ''/2 + Vψ = Eψ, çetlarda ψ=0: n-xos qiymat (tugunlar soni böyiça) va normallangan ψ */
Q.num=(V,x0,x1,N,n,E0,E1)=>{const d=(x1-x0)/N,v=Float64Array.from({length:N+1},(_,i)=>V(x0+i*d)),c=d*d/6;
 const cnt=E=>{let R=1e300,k=0;for(let i=1;i<N;i++){const f=1+c*(E-v[i]),U=(12-10*f)/f;R=U-1/R;if(R<0)k++;if(R===0)R=1e-300}return k};
 let a=E0,b=E1;while(cnt(b)<=n)b=a+(b-a)*2;for(let i=0;i<60;i++){const m=(a+b)/2;cnt(m)>n?b=m:a=m}const E=(a+b)/2;
 const f=v.map(q=>1+c*(E-q)),y=new Float64Array(N+1);let m=N-2;while(m>2&&v[m]>E)m--;m=Math.max(2,Math.min(N-2,m));y[1]=1;for(let i=1;i<m;i++){y[i+1]=((12-10*f[i])*y[i]-f[i-1]*y[i-1])/f[i+1];if(Math.abs(y[i+1])>1e150)for(let j=0;j<=i+1;j++)y[j]*=1e-150}
 const L=y[m];const z=new Float64Array(N+1);z[N-1]=1;for(let i=N-1;i>m;i--){z[i-1]=((12-10*f[i])*z[i]-f[i+1]*z[i+1])/f[i-1];if(Math.abs(z[i-1])>1e150)for(let j=i-1;j<=N;j++)z[j]*=1e-150}const k=L/z[m];for(let i=m+1;i<=N;i++)y[i]=z[i]*k;
 let s=0;for(const q of y)s+=q*q;s=1/Math.sqrt(s*d);let sg=0;for(let i=N;i>0&&!sg;i--)if(Math.abs(y[i])*s>1e-3)sg=Math.sign(y[i]);return{E,x0,d,N,y:y.map(q=>q*s*(sg||1)),at(x){const u=(x-x0)/d,i=Math.floor(u);return i<0||i>=N?0:this.y[i]+(this.y[i+1]-this.y[i])*(u-i)}}};
/* Eyri funksiyasining nollari |a_n|, n = 1… */
Q.AI=[2.338107,4.087949,5.520560,6.786708,7.944134,9.022651,10.040174,11.008524,11.936016,12.828777];
Q.erf=x=>{const n=400,h=x/n;let s=1+Math.exp(-x*x);for(let i=1;i<n;i++)s+=(i%2?4:2)*Math.exp(-((i*h)**2));return s*h/3*2/Math.sqrt(Math.PI)};

/* ---- 13-mavzu: köp elektronli atomlar, H2 ---- */
/* Ei(-x), x>0 */
Q.eim=x=>{if(x<2){let s=0.5772156649015329+Math.log(x),t=1;for(let k=1;k<60;k++){t*=-x/k;s+=t/k}return s}let f=0;for(let k=60;k>0;k--)f=k/(1+k/(x+f));return-Math.exp(-x)/(x+f)};
/* Gaytler–London (R atom birligida, energiya Xartri, ikki atomga nisbatan): s = +1 singlet, -1 triplet */
Q.hl=(R,s)=>{const S=Math.exp(-R)*(1+R+R*R/3),T=Math.exp(R)*(1-R+R*R/3),J=Math.exp(-2*R)*(1/R+5/8-3*R/4-R*R/6),K=(-Math.exp(-2*R)*(-25/8+23*R/4+3*R*R+R**3/3)+6/R*(S*S*(0.5772156649015329+Math.log(R))+T*T*Q.eim(4*R)-2*S*T*Q.eim(2*R)))/5,A=S*S/R-2*S*Math.exp(-R)*(1+R)+K;return{E:(J+s*A)/(1+s*S*S),S,Q:J,A}};
Q.HAR=27.211386;Q.morse=(r,D=4.747,r0=.7414,a=1.943)=>D*((1-Math.exp(-a*(r-r0)))**2-1); // eV, Å
/* bitta qism qobiq mikroholatlari: {ML,MS} jadvali va termlar */
Q.micro=(l,n)=>{const o=[];for(let m=l;m>=-l;m--)o.push([m,.5],[m,-.5]);const C={};let N=0;const go=(i,k,L,S)=>{if(!k){C[[L,S]]=(C[[L,S]]||0)+1;N++;return}for(let j=i;j<=o.length-k;j++)go(j+1,k-1,L+o[j][0],S+o[j][1])};go(0,n,0,0);const D={...C},T=[];for(;;){let b=null;for(const q in D)if(D[q]>0){const[L,S]=q.split(',').map(Number);if(!b||S>b[1]||S===b[1]&&L>b[0])b=[L,S]}if(!b)break;T.push(b);for(let L=-b[0];L<=b[0];L++)for(let S=-b[1];S<=b[1];S++)D[[L,S]]--}return{C,T,N}};
Q.hund=(l,n)=>{const k=2*l+1,up=Math.min(n,k),dn=n-up;let L=0;for(let i=0;i<up;i++)L+=l-i;for(let i=0;i<dn;i++)L+=l-i;const S=(up-dn)/2;L=Math.abs(L);return{L,S,J:n<k?Math.abs(L-S):n===k?S:L+S,up,dn}};

/* ---- 15-mavzu: soçiliş ---- */
/* sferik Bessel funksiyalari: {j,n}[0..L] */
Q.sbes=(x,L)=>{x=Math.max(x,1e-8);const n=[-Math.cos(x)/x,-Math.cos(x)/x/x-Math.sin(x)/x];for(let l=1;l<L;l++)n.push((2*l+1)/x*n[l]-n[l-1]);const N=Math.ceil(Math.max(L,x))+18,j=new Array(N+2).fill(0);j[N]=1e-30;for(let l=N;l>0;l--){j[l-1]=(2*l+1)/x*j[l]-j[l+1];if(Math.abs(j[l-1])>1e100)for(let i=l-1;i<=N;i++)j[i]*=1e-100}const j0=Math.sin(x)/x,j1=j0/x-Math.cos(x)/x,q=Math.abs(j0)>Math.abs(j1)?j0/j[0]:j1/j[1];return{j:j.slice(0,L+1).map(v=>v*q),n:n.slice(0,L+1)}};
const ds=(f,l,x)=>l?f[l-1]-(l+1)/x*f[l]:-f[1];
/* sferik öra (V=-V0) yoki töşiq: q2=(K0 a)^2 (töşiqda manfiy), y=ka; tan δ_l */
Q.wellPh=(y,q2,L)=>{const K2=y*y+q2,B=Q.sbes(y,L+1),r=[];let I,Y;if(K2>0){Y=Math.sqrt(K2);I=Q.sbes(Y,L+1).j}else{Y=Math.sqrt(-K2)||1e-6;/* i_l: moduli sferik Bessel */const N=L+20+Math.ceil(Y),v=new Array(N+2).fill(0);v[N]=1e-30;for(let l=N;l>0;l--)v[l-1]=(2*l+1)/Y*v[l]+v[l+1];I=v.slice(0,L+2)}for(let l=0;l<=L;l++){const D=K2>0?Y*ds(I,l,Y):Y*(l?I[l-1]-(l+1)/Y*I[l]:I[1]),a=y*ds(B.j,l,y)*I[l]-D*B.j[l],b=y*ds(B.n,l,y)*I[l]-D*B.n[l];r.push(Math.atan2(a*Math.sign(b||1),Math.abs(b)))}return r};
Q.hardPh=(y,L)=>{const B=Q.sbes(y,L);return B.j.map((v,l)=>Math.atan2(v*Math.sign(B.n[l]),Math.abs(B.n[l])))};
Q.legP=(c,L)=>{const p=[1,c];for(let l=1;l<L;l++)p.push(((2*l+1)*c*p[l]-l*p[l-1])/(l+1));return p.slice(0,L+1)};
/* Şvarsşild atrofida yoruğlik nuri (M=1): nişon parametri b, x=x0 dan çapdan öngga; {p:[[x,y]..], cap} */
Q.ray=(b,x0=30,xm=30)=>{const s=b<0?-1:1;b=Math.abs(b)||1e-6;let r=Math.hypot(x0,b),ph=Math.PI-Math.atan2(b,x0),u=1/r,w=Math.sqrt(Math.max(0,1/b/b-u*u+2*u*u*u));const p=[],h=.008;let n=0;while(n++<9000){p.push([Math.cos(ph)/u,s*Math.sin(ph)/u]);const F=(u)=>-u+3*u*u;const k1=w,l1=F(u),k2=w+h/2*l1,l2=F(u+h/2*k1),k3=w+h/2*l2,l3=F(u+h/2*k2),k4=w+h*l3,l4=F(u+h*k3);u+=h/6*(k1+2*k2+2*k3+k4);w+=h/6*(l1+2*l2+2*l3+l4);ph-=h;if(u>=.5)return{p:[...p,[2*Math.cos(ph),s*2*Math.sin(ph)]],cap:true};if(u<1/xm/1.45)break}return{p,cap:false,turn:Math.PI-0-(ph)}};
})(typeof module!=='undefined'?module.exports:window.QM);
/* ---------- 9-mavzu: vodorodsimon atom. Uzunlik a (Bor radiusi), energiya Ry ---------- */
(function(Q){
const f=[1];for(let i=1;i<60;i++)f.push(f[i-1]*i);
Q.lag=(k,a,x)=>{let p=1,q=1+a-x;if(!k)return 1;for(let i=1;i<k;i++){const s=((2*i+1+a-x)*q-(i+a)*p)/(i+1);p=q;q=s}return q};
Q.Rnl=(n,l,Z,r)=>{const x=2*Z*r/n;return Math.sqrt((2*Z/n)**3*f[n-l-1]/(2*n*f[n+l]))*Math.exp(-x/2)*x**l*Q.lag(n-l-1,2*l+1,x)};
/* normallangan burçak funksiyasi: ∫|Θ|² sinθ dθ = 1, x = cosθ (Kondon–Şortli işorasi bilan) */
Q.Th=(l,m,x)=>{const M=Math.abs(m),s=Math.sqrt(Math.max(0,1-x*x));let p=1;for(let i=1;i<=M;i++)p*=-(2*i-1)*s;let q=x*(2*M+1)*p;if(l===M)q=p;else for(let i=M+2;i<=l;i++){const t=((2*i-1)*x*q-(i+M-1)*p)/(i-M);p=q;q=t}return Math.sqrt((2*l+1)/2*f[l-M]/f[l+M])*q*(m<0&&M%2?-1:1)};
/* jadval böyiça tasodifiy son: w(x) — musbat ziçlik */
Q.sampler=(w,a,b,N=600)=>{const c=new Float64Array(N+1),d=(b-a)/N;for(let i=0;i<N;i++)c[i+1]=c[i]+Math.max(0,w(a+(i+.5)*d));return()=>{const u=Math.random()*c[N];let i=0,j=N;while(j-i>1){const m=(i+j)>>1;c[m]<=u?i=m:j=m}return a+(i+(u-c[i])/((c[j]-c[i])||1))*d}};
Q.rmax=(n,l,Z=1)=>(n*n*2.1+n*7+3)/Z*(1-.04*l);
/* P(r<R) */
Q.Pin=(n,l,Z,R)=>{const N=600,h=R/N;let s=0;for(let i=1;i<=N;i++){const r=i*h,v=(Q.Rnl(n,l,Z,r)*r)**2;s+=v*(i===N?1:i%2?4:2)}return s*h/3};
/* radial integral ∫R R' r³ dr */
Q.rad=(n,l,m,k)=>{const L=Math.max(n,m)**2*3+30,N=1600,h=L/N;let s=0;for(let i=1;i<=N;i++){const r=i*h;s+=Q.Rnl(n,l,1,r)*Q.Rnl(m,k,1,r)*r**3*(i===N?1:i%2?4:2)}return s*h/3};
/* nozik struktura: E_nj, eV */
Q.Enj=(n,j,Z)=>{const a=Q.AF*Z;return -Q.RY*Z*Z/n/n*(1+a*a/n/n*(n/(j+.5)-.75))};
/* n→k çizigining nozik taşkil etuvçilari: [{l,j,l2,j2,dE (eV, ogirlik markazidan emas, Bor qiymatidan), I}] */
Q.fine=(n,k,Z)=>{const r=[],E0=Q.RY*Z*Z*(1/k/k-1/n/n);for(let l=0;l<n;l++)for(const q of[l-1,l+1]){if(q<0||q>=k)continue;const L=Math.max(l,q),R=Q.rad(n,l,k,q)**2*L,up=l>q;for(const s of[.5,-.5])for(const t of[.5,-.5]){const j=l+s,i=q+t;if(j<0||i<0||j<.4||i<.4||Math.abs(j-i)>1.01)continue;const a=up?s:t,b=up?t:s;/* L ning j si a, L−1 niki b */let w;if(a>0&&b>0)w=(L+1)*(2*L-1);else if(a<0&&b>0)w=1;else if(a<0&&b<0)w=(L-1)*(2*L+1);else w=0;if(!w)continue;r.push({l,j,l2:q,j2:i,dE:Q.Enj(n,j,Z)-Q.Enj(k,i,Z)-E0,I:R*w/(4*L*L-1)})}}return r};

/* ---- 13-mavzu: köp elektronli atomlar, H2 ---- */
/* Ei(-x), x>0 */
Q.eim=x=>{if(x<2){let s=0.5772156649015329+Math.log(x),t=1;for(let k=1;k<60;k++){t*=-x/k;s+=t/k}return s}let f=0;for(let k=60;k>0;k--)f=k/(1+k/(x+f));return-Math.exp(-x)/(x+f)};
/* Gaytler–London (R atom birligida, energiya Xartri, ikki atomga nisbatan): s = +1 singlet, -1 triplet */
Q.hl=(R,s)=>{const S=Math.exp(-R)*(1+R+R*R/3),T=Math.exp(R)*(1-R+R*R/3),J=Math.exp(-2*R)*(1/R+5/8-3*R/4-R*R/6),K=(-Math.exp(-2*R)*(-25/8+23*R/4+3*R*R+R**3/3)+6/R*(S*S*(0.5772156649015329+Math.log(R))+T*T*Q.eim(4*R)-2*S*T*Q.eim(2*R)))/5,A=S*S/R-2*S*Math.exp(-R)*(1+R)+K;return{E:(J+s*A)/(1+s*S*S),S,Q:J,A}};
Q.HAR=27.211386;Q.morse=(r,D=4.747,r0=.7414,a=1.943)=>D*((1-Math.exp(-a*(r-r0)))**2-1); // eV, Å
/* bitta qism qobiq mikroholatlari: {ML,MS} jadvali va termlar */
Q.micro=(l,n)=>{const o=[];for(let m=l;m>=-l;m--)o.push([m,.5],[m,-.5]);const C={};let N=0;const go=(i,k,L,S)=>{if(!k){C[[L,S]]=(C[[L,S]]||0)+1;N++;return}for(let j=i;j<=o.length-k;j++)go(j+1,k-1,L+o[j][0],S+o[j][1])};go(0,n,0,0);const D={...C},T=[];for(;;){let b=null;for(const q in D)if(D[q]>0){const[L,S]=q.split(',').map(Number);if(!b||S>b[1]||S===b[1]&&L>b[0])b=[L,S]}if(!b)break;T.push(b);for(let L=-b[0];L<=b[0];L++)for(let S=-b[1];S<=b[1];S++)D[[L,S]]--}return{C,T,N}};
Q.hund=(l,n)=>{const k=2*l+1,up=Math.min(n,k),dn=n-up;let L=0;for(let i=0;i<up;i++)L+=l-i;for(let i=0;i<dn;i++)L+=l-i;const S=(up-dn)/2;L=Math.abs(L);return{L,S,J:n<k?Math.abs(L-S):n===k?S:L+S,up,dn}};

/* ---- 15-mavzu: soçiliş ---- */
/* sferik Bessel funksiyalari: {j,n}[0..L] */
Q.sbes=(x,L)=>{x=Math.max(x,1e-8);const n=[-Math.cos(x)/x,-Math.cos(x)/x/x-Math.sin(x)/x];for(let l=1;l<L;l++)n.push((2*l+1)/x*n[l]-n[l-1]);const N=Math.ceil(Math.max(L,x))+18,j=new Array(N+2).fill(0);j[N]=1e-30;for(let l=N;l>0;l--){j[l-1]=(2*l+1)/x*j[l]-j[l+1];if(Math.abs(j[l-1])>1e100)for(let i=l-1;i<=N;i++)j[i]*=1e-100}const j0=Math.sin(x)/x,j1=j0/x-Math.cos(x)/x,q=Math.abs(j0)>Math.abs(j1)?j0/j[0]:j1/j[1];return{j:j.slice(0,L+1).map(v=>v*q),n:n.slice(0,L+1)}};
const ds=(f,l,x)=>l?f[l-1]-(l+1)/x*f[l]:-f[1];
/* sferik öra (V=-V0) yoki töşiq: q2=(K0 a)^2 (töşiqda manfiy), y=ka; tan δ_l */
Q.wellPh=(y,q2,L)=>{const K2=y*y+q2,B=Q.sbes(y,L+1),r=[];let I,Y;if(K2>0){Y=Math.sqrt(K2);I=Q.sbes(Y,L+1).j}else{Y=Math.sqrt(-K2)||1e-6;/* i_l: moduli sferik Bessel */const N=L+20+Math.ceil(Y),v=new Array(N+2).fill(0);v[N]=1e-30;for(let l=N;l>0;l--)v[l-1]=(2*l+1)/Y*v[l]+v[l+1];I=v.slice(0,L+2)}for(let l=0;l<=L;l++){const D=K2>0?Y*ds(I,l,Y):Y*(l?I[l-1]-(l+1)/Y*I[l]:I[1]),a=y*ds(B.j,l,y)*I[l]-D*B.j[l],b=y*ds(B.n,l,y)*I[l]-D*B.n[l];r.push(Math.atan2(a*Math.sign(b||1),Math.abs(b)))}return r};
Q.hardPh=(y,L)=>{const B=Q.sbes(y,L);return B.j.map((v,l)=>Math.atan2(v*Math.sign(B.n[l]),Math.abs(B.n[l])))};
Q.legP=(c,L)=>{const p=[1,c];for(let l=1;l<L;l++)p.push(((2*l+1)*c*p[l]-l*p[l-1])/(l+1));return p.slice(0,L+1)};
/* Şvarsşild atrofida yoruğlik nuri (M=1): nişon parametri b, x=x0 dan çapdan öngga; {p:[[x,y]..], cap} */
Q.ray=(b,x0=30,xm=30)=>{const s=b<0?-1:1;b=Math.abs(b)||1e-6;let r=Math.hypot(x0,b),ph=Math.PI-Math.atan2(b,x0),u=1/r,w=Math.sqrt(Math.max(0,1/b/b-u*u+2*u*u*u));const p=[],h=.008;let n=0;while(n++<9000){p.push([Math.cos(ph)/u,s*Math.sin(ph)/u]);const F=(u)=>-u+3*u*u;const k1=w,l1=F(u),k2=w+h/2*l1,l2=F(u+h/2*k1),k3=w+h/2*l2,l3=F(u+h/2*k2),k4=w+h*l3,l4=F(u+h*k3);u+=h/6*(k1+2*k2+2*k3+k4);w+=h/6*(l1+2*l2+2*l3+l4);ph-=h;if(u>=.5)return{p:[...p,[2*Math.cos(ph),s*2*Math.sin(ph)]],cap:true};if(u<1/xm/1.45)break}return{p,cap:false,turn:Math.PI-0-(ph)}};
})(typeof module!=='undefined'?module.exports:window.QM);
/* ---------- 10-mavzu: tasavvurlar va ğalayonlar (ħ = m = ω = 1) ---------- */
(function(Q){
/* Furye: psi(x)->[re,im], x0..x1; natija p uçun [re,im] massivlari */
Q.ft=(re,im,x0,d,ps)=>ps.map(p=>{let a=0,b=0;const c=Math.cos(p*d),s=-Math.sin(p*d);let u=Math.cos(p*x0),v=-Math.sin(p*x0);for(let i=0;i<re.length;i++){a+=re[i]*u-im[i]*v;b+=re[i]*v+im[i]*u;const t=u*c-v*s;v=u*s+v*c;u=t}const k=d/Math.sqrt(2*Math.PI);return[a*k,b*k]});
/* ğalayon modellari: aniq, 1- va 2-tartib */
const xx=(m,n)=>m===n+1?Math.sqrt((n+1)/2):m===n-1?Math.sqrt(n/2):0;
Q.PT={
 E:{V:g=>x=>x*x/2-g*x,E0:n=>n+.5,E1:()=>0,E2:()=>-.5,ex:(n,g)=>n+.5-g*g/2,a:-7,b:9,psi:(n,x)=>Q.ho(n,x)},
 A:{V:g=>x=>x*x/2+g*x**4,E0:n=>n+.5,E1:n=>.75*(2*n*n+2*n+1),E2:n=>-(34*n**3+51*n*n+59*n+21)/8,a:-6.5,b:6.5,psi:(n,x)=>Q.ho(n,x)},
 S:{V:g=>x=>x<Math.PI/2-1e-9?g:x>Math.PI/2+1e-9?0:g/2,E0:n=>(n+1)**2/2,E1:()=>.5,E2:n=>{const k=n+1;let s=0;for(let m=1;m<200;m++)if(m!==k&&(m+k)%2){const h=(Math.sin((k-m)*Math.PI/2)/(k-m)-Math.sin((k+m)*Math.PI/2)/(k+m))/Math.PI;s+=h*h/((k*k-m*m)/2)}return s},a:0,b:Math.PI,psi:(n,x)=>Math.sqrt(2/Math.PI)*Math.sin((n+1)*x)}
};
const mem={};Q.ptE=(k,n,g)=>{const M=Q.PT[k];if(M.ex)return M.ex(n,g);const id=k+n+'_'+g.toFixed(4);if(mem[id]===undefined)mem[id]=Q.num(M.V(g),M.a,M.b,k==='S'?400:700,n,Math.min(0,g)-1,M.E0(n)+Math.abs(g)*M.E1(n)+2).E;return mem[id]};
Q.EA0=.529177e-10; // m
Q.MUB=5.7883818e-5; // eV/T

/* ---- 13-mavzu: köp elektronli atomlar, H2 ---- */
/* Ei(-x), x>0 */
Q.eim=x=>{if(x<2){let s=0.5772156649015329+Math.log(x),t=1;for(let k=1;k<60;k++){t*=-x/k;s+=t/k}return s}let f=0;for(let k=60;k>0;k--)f=k/(1+k/(x+f));return-Math.exp(-x)/(x+f)};
/* Gaytler–London (R atom birligida, energiya Xartri, ikki atomga nisbatan): s = +1 singlet, -1 triplet */
Q.hl=(R,s)=>{const S=Math.exp(-R)*(1+R+R*R/3),T=Math.exp(R)*(1-R+R*R/3),J=Math.exp(-2*R)*(1/R+5/8-3*R/4-R*R/6),K=(-Math.exp(-2*R)*(-25/8+23*R/4+3*R*R+R**3/3)+6/R*(S*S*(0.5772156649015329+Math.log(R))+T*T*Q.eim(4*R)-2*S*T*Q.eim(2*R)))/5,A=S*S/R-2*S*Math.exp(-R)*(1+R)+K;return{E:(J+s*A)/(1+s*S*S),S,Q:J,A}};
Q.HAR=27.211386;Q.morse=(r,D=4.747,r0=.7414,a=1.943)=>D*((1-Math.exp(-a*(r-r0)))**2-1); // eV, Å
/* bitta qism qobiq mikroholatlari: {ML,MS} jadvali va termlar */
Q.micro=(l,n)=>{const o=[];for(let m=l;m>=-l;m--)o.push([m,.5],[m,-.5]);const C={};let N=0;const go=(i,k,L,S)=>{if(!k){C[[L,S]]=(C[[L,S]]||0)+1;N++;return}for(let j=i;j<=o.length-k;j++)go(j+1,k-1,L+o[j][0],S+o[j][1])};go(0,n,0,0);const D={...C},T=[];for(;;){let b=null;for(const q in D)if(D[q]>0){const[L,S]=q.split(',').map(Number);if(!b||S>b[1]||S===b[1]&&L>b[0])b=[L,S]}if(!b)break;T.push(b);for(let L=-b[0];L<=b[0];L++)for(let S=-b[1];S<=b[1];S++)D[[L,S]]--}return{C,T,N}};
Q.hund=(l,n)=>{const k=2*l+1,up=Math.min(n,k),dn=n-up;let L=0;for(let i=0;i<up;i++)L+=l-i;for(let i=0;i<dn;i++)L+=l-i;const S=(up-dn)/2;L=Math.abs(L);return{L,S,J:n<k?Math.abs(L-S):n===k?S:L+S,up,dn}};

/* ---- 15-mavzu: soçiliş ---- */
/* sferik Bessel funksiyalari: {j,n}[0..L] */
Q.sbes=(x,L)=>{x=Math.max(x,1e-8);const n=[-Math.cos(x)/x,-Math.cos(x)/x/x-Math.sin(x)/x];for(let l=1;l<L;l++)n.push((2*l+1)/x*n[l]-n[l-1]);const N=Math.ceil(Math.max(L,x))+18,j=new Array(N+2).fill(0);j[N]=1e-30;for(let l=N;l>0;l--){j[l-1]=(2*l+1)/x*j[l]-j[l+1];if(Math.abs(j[l-1])>1e100)for(let i=l-1;i<=N;i++)j[i]*=1e-100}const j0=Math.sin(x)/x,j1=j0/x-Math.cos(x)/x,q=Math.abs(j0)>Math.abs(j1)?j0/j[0]:j1/j[1];return{j:j.slice(0,L+1).map(v=>v*q),n:n.slice(0,L+1)}};
const ds=(f,l,x)=>l?f[l-1]-(l+1)/x*f[l]:-f[1];
/* sferik öra (V=-V0) yoki töşiq: q2=(K0 a)^2 (töşiqda manfiy), y=ka; tan δ_l */
Q.wellPh=(y,q2,L)=>{const K2=y*y+q2,B=Q.sbes(y,L+1),r=[];let I,Y;if(K2>0){Y=Math.sqrt(K2);I=Q.sbes(Y,L+1).j}else{Y=Math.sqrt(-K2)||1e-6;/* i_l: moduli sferik Bessel */const N=L+20+Math.ceil(Y),v=new Array(N+2).fill(0);v[N]=1e-30;for(let l=N;l>0;l--)v[l-1]=(2*l+1)/Y*v[l]+v[l+1];I=v.slice(0,L+2)}for(let l=0;l<=L;l++){const D=K2>0?Y*ds(I,l,Y):Y*(l?I[l-1]-(l+1)/Y*I[l]:I[1]),a=y*ds(B.j,l,y)*I[l]-D*B.j[l],b=y*ds(B.n,l,y)*I[l]-D*B.n[l];r.push(Math.atan2(a*Math.sign(b||1),Math.abs(b)))}return r};
Q.hardPh=(y,L)=>{const B=Q.sbes(y,L);return B.j.map((v,l)=>Math.atan2(v*Math.sign(B.n[l]),Math.abs(B.n[l])))};
Q.legP=(c,L)=>{const p=[1,c];for(let l=1;l<L;l++)p.push(((2*l+1)*c*p[l]-l*p[l-1])/(l+1));return p.slice(0,L+1)};
/* Şvarsşild atrofida yoruğlik nuri (M=1): nişon parametri b, x=x0 dan çapdan öngga; {p:[[x,y]..], cap} */
Q.ray=(b,x0=30,xm=30)=>{const s=b<0?-1:1;b=Math.abs(b)||1e-6;let r=Math.hypot(x0,b),ph=Math.PI-Math.atan2(b,x0),u=1/r,w=Math.sqrt(Math.max(0,1/b/b-u*u+2*u*u*u));const p=[],h=.008;let n=0;while(n++<9000){p.push([Math.cos(ph)/u,s*Math.sin(ph)/u]);const F=(u)=>-u+3*u*u;const k1=w,l1=F(u),k2=w+h/2*l1,l2=F(u+h/2*k1),k3=w+h/2*l2,l3=F(u+h/2*k2),k4=w+h*l3,l4=F(u+h*k3);u+=h/6*(k1+2*k2+2*k3+k4);w+=h/6*(l1+2*l2+2*l3+l4);ph-=h;if(u>=.5)return{p:[...p,[2*Math.cos(ph),s*2*Math.sin(ph)]],cap:true};if(u<1/xm/1.45)break}return{p,cap:false,turn:Math.PI-0-(ph)}};
})(typeof module!=='undefined'?module.exports:window.QM);
