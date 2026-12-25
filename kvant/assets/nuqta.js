/* Kvant bölimining dizayni: detektor ekrani. Zarralar ekranga bitta-bitta uriladi: har birining joyi tasodifiy,
   minglab nuqtadan esa har doim bir xil manzara çiqadi. Nuqtalar ziçligi |ψ|², rangi — ψ ning fazasi.
   NUQTA.H[n] — har mavzuning manzarasi; NUQTA.ekran — jonli ekran; NUQTA.yol — sahnalar içidagi tölqin. */
const RANG={qirmizi:'#ff4d8d',zar:'#ffcb5c',nil:'#5566ff',tun:'#2f2a72',zumrad:'#2fcf9f',oq:'#efedff',pushti:'#ff9cc2',osmon:'#4fdcff'};
const NUQTA=(function(){
const {sin,cos,exp,abs,PI:pi,sqrt,hypot:hyp,min,max,floor,atan2,random:rnd}=Math,U=rnd,gs=()=>sqrt(-2*Math.log(1-U()))*cos(2*pi*U());
/* faza -> rang: 0 puşti, π havorang; oradagilari aylana böylab */
const hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),ST=[[0,'#ff5796'],[.16,'#ff8d6e'],[.3,'#ffd062'],[.41,'#a9eca0'],[.52,'#45dcff'],[.74,'#8a80ff'],[.89,'#dc67ea'],[1,'#ff5796']].map(([a,c])=>[a,hx(c)]),NF=40,PAL=[];
for(let i=0;i<NF;i++){const u=i/NF;let k=0;while(ST[k+1][0]<=u)k++;const f=(u-ST[k][0])/(ST[k+1][0]-ST[k][0]);PAL.push(`rgb(${ST[k][1].map((v,j)=>Math.round(v+(ST[k+1][1][j]-v)*f)).join()})`)}
const faza=p=>((floor((p/(2*pi)%1+1)*NF))%NF+NF)%NF,qosh={},rang=s=>qosh[s]??(qosh[s]=PAL.push(s)-1);
const P0=0,P1=faza(pi),ish=v=>v<0?P1:P0;
/* rad etiş usuli: f(x,y) -> [ehtimollik 0..1, rang] */
const rad=(f,qut)=>()=>{const[x0,x1,y0,y1]=qut;for(let i=0;i<60;i++){const x=x0+(x1-x0)*U(),y=y0+(y1-y0)*U(),q=f(x,y);if(q&&U()<q[0])return[x,y,q[1]]}return null};
const sinc=x=>abs(x)<1e-6?1:sin(x)/x;
/* J_m(x) jadvali */
const JT={},J=(m,x)=>{let t=JT[m];if(!t){t=JT[m]=new Float32Array(1300);for(let i=0;i<1300;i++){let s=0;for(let k=0;k<64;k++){const a=(k+.5)/64*pi;s+=cos(m*a-i*.02*sin(a))}t[i]=s/64}}const i=x*50;return t[min(1299,floor(i))]*(1-i%1)+t[min(1299,floor(i)+1)]*(i%1)};
/* H[n](a) -> {S: olis(t) -> [x,y,rang], X: yarim kenglik (yöq bölsa butun ekran), um: nuqta umri (yöq bölsa yiğilib boradi), chiz?: qözğalmas belgilar}; y: -1..1 */
const vod=(n,l,m)=>{const R=n*n*2+n*2.4,G=600,c=new Float32Array(G+1);let s=0;for(let i=1;i<=G;i++){const r=i/G*R;s+=(r*QM.Rnl(n,l,1,r))**2;c[i]=s}
 const Y=(z)=>l===0?1:l===1?z:l===2?(m?z*sqrt(1-z*z)*2:(3*z*z-1)/2):m===0?(5*z**3-3*z)/2:m===1?sqrt(1-z*z)*(5*z*z-1)*.8:sqrt(1-z*z)*z;return{R,ol(k){const u=U()*s;let a=0,b=G;while(b-a>1){const q=(a+b)>>1;c[q]<u?a=q:b=q}const r=b/G*R;let z,f;for(let i=0;i<40;i++){z=2*U()-1;f=2*pi*U();if(U()<(Y(z)*(m?cos(f):1))**2)break}const w=QM.Rnl(n,l,1,r)*Y(z)*(m?cos(f):1),q=r/k;return[q*sqrt(1-z*z)*cos(f),q*z,ish(w)]}}};
const uch=(a,L,D=2.15)=>{const n=a>2.7?3:1;return Array.from({length:n},(_,i)=>[(i-(n-1)/2)*D,L[n===1?0:i]])};
const H={
/* boş sahifa: ikki tirqiş. o.kuzat — qaysi tirqişdan ötgani kuzatilsa, manzara yöqoladi */
0:(a,o={})=>({S:()=>{for(let i=0;i<60;i++){const x=(2*U()-1)*a,z=x/min(a,3.1),e=sinc(z*pi*1.12),c=cos(z*pi*7.5);if(o.kuzat){if(U()<e*e*.5)return[x,2*U()-1,U()<.5?P0:P1]}else if(U()<(e*c)**2)return[x,2*U()-1,ish(e*c)]}return null}}),
/* 1: Plank egri çiziği ostidagi fotonlar, rangi — tölqin uzunligi */
1:a=>{const T=5200,B=l=>1/l**5/Math.expm1(14388/(l*T)),lm=2898/T,M=B(lm),L=2.5,c=l=>{const n=l*1000;if(n<395)return rang('#7d72e8');if(n>700){const k=min(5,floor((n-700)/130));return rang(['#d6405f','#b83a5e','#9a355c','#7d3158','#662d54','#552a50'][k])}return rang(`rgb(${QM.waveRGB(Math.round(n/8)*8).map(v=>Math.round(60+v*.765)).join()})`)};
 return{S:rad((x,y)=>{const l=(x+a)/(2*a)*L;return l>.12&&(y+.96)/1.8<B(l)/M?[1,c(l)]:null},[-a,a,-.96,.9])}},
/* 2: vodorodning körinadigan tört çiziği */
2:a=>{const L=[[656.3,1],[486.1,.62],[434,.4],[410.2,.28]],s=2.3;return{S:()=>{let u=U()*s,q=0;for(const[l,w]of L){u-=w;if(u<=0){q=l;break}}if(U()<.05)return[(2*U()-1)*a,2*U()-1,rang('#4a4480')];q=q||656.3;return[((q-395)/285*2-1)*a*.9+gs()*.022*sqrt(a),(2*U()-1)*.93,rang({656.3:'#ff4668',486.1:'#4fe3ff',434:'#7a84ff',410.2:'#b277ff'}[q])]}}},
/* 3: kristalldan ötgan elektronlar: halqalar */
3:a=>{const R=[sqrt(3),2,sqrt(8),sqrt(11),sqrt(12),sqrt(19),sqrt(24)],w=[1,.5,.42,.46,.14,.24,.2],s=w.reduce((x,y)=>x+y),c=['#ffffff','#bdf3ff','#8be9ff','#62dcff','#55c4f5','#5aa2f0','#6e8cf0'].map(rang);return{S:()=>{for(let i=0;i<9;i++){let r,k;if(U()<.13){r=abs(gs())*.09;k=0}else{let u=U()*s;k=0;while((u-=w[k])>0&&k<6)k++;r=R[k]*.29+gs()*.017}const f=2*pi*U(),x=r*cos(f),y=r*sin(f);if(abs(x)<a&&abs(y)<1)return[x,y,c[k]]}return null}}},
/* 4: uç holatning superpozitsiyasi: ziçlik aylanib yuradi */
4:a=>{const A=min(a,2.1);return{um:1.1,X:A,S:t=>rad((x,y)=>{const u=(x/A+1)*pi/2,v=(y+1)*pi/2,f=sin(u)*sin(v),g=sin(2*u)*sin(v),h=sin(u)*sin(2*v),w=1.15*t,re=f*.9+g*cos(w)+h*sin(w),im=-g*sin(w)+h*cos(w);return[(re*re+im*im)/4.6,faza(atan2(im,re))]},[-A,A,-1,1])(),chiz(g,X,Y){g.strokeStyle='#5b52a8';g.lineWidth=2;g.strokeRect(X(-A)-1,Y(1)-1,X(A)-X(-A)+2,Y(-1)-Y(1)+2)}}},
/* 5: yoyilib uçayotgan tölqin paketi */
5:a=>({um:.55,S:t=>{const T=7,u=t%T/T,s0=.17,sx=s0*sqrt(1+(u*5)**2),sy=.26+.2*u,xc=-a*.86+1.72*a*u;for(let i=0;i<5;i++){const x=xc+gs()*sx,y=gs()*sy;if(abs(x)<a&&abs(y)<1){const d=x-xc;return[x,y,faza(d*26+d*d*u*5/(2*s0*s0*(1+(u*5)**2))*.5+(y*y)*3*u)]}}return null}}),
/* 6: atomlardan qurilgan doiraviy qöra (Bessel funksiyalari) */
6:a=>{const Z={0:[2.405,5.520,8.654,11.792,14.931],1:[3.832,7.016,10.173],2:[5.136,8.417,11.62],3:[6.380,9.761,13.015]},Q=uch(a,[[0,4],[2,2],[3,1]]),R=.93,A=Q.map(([c,[m,n]])=>{const k=Z[m][n],N=m?{1:.34,2:.24,3:.19}[m]:.3;return{c,S:()=>{for(let i=0;i<80;i++){const r=R*sqrt(U()),f=2*pi*U(),v=J(m,k*r/R)*cos(m*f);if(U()<v*v/N)return[c+r*cos(f),r*sin(f),ish(v)]}return null}}});return{X:Q.length>1?3.15:1.02,S:()=>A[floor(U()*A.length)].S(),chiz(g,X,Y,S){for(const q of A)for(let i=0;i<40;i++){const f=i/40*2*pi;g.fillStyle='#ffd062';g.beginPath();g.arc(X(q.c+.985*cos(f)),Y(.985*sin(f)),max(1.3,S*.018),0,7);g.fill()}}}},
/* 7: töşiqqa urilgan paket: aniq yeçim (Krank–Nikolson) */
7:a=>{const W=9,mk=()=>new QM.Packet({x0:-34,x1:34,dx:.05,E:1.6,sigma:1.25,xc:-7.4,segs:[{w:.34,V:2.4}],mu:1});let P=mk(),q=0,ac=0,z=0,M=0,C=null;const jad=()=>{const i0=Math.round((-W-P.x0)/P.dx),n=Math.round(2*W/P.dx);C=new Float32Array(n+1);let s=0;for(let i=1;i<=n;i++){const k=i0+i;s+=P.re[k]**2+P.im[k]**2;C[i]=s}C.i0=i0};jad();return{um:.4,q(dt){z+=dt;if(P.t*P.v>16.5){if(z>.6){P=mk();z=0}}else{z=0;ac+=dt*2.7/P.v/P.dt;const n=min(12,floor(ac));ac-=n;P.step(n)}jad()},qoy(){while(P.t*P.v<12.4)P.step(5);jad()},S:()=>{const n=C.length-1,u=U()*C[n];let l=0,b=n;while(b-l>1){const m=(l+b)>>1;C[m]<u?l=m:b=m}const k=C.i0+b,y=gs()*.34;return abs(y)>1?null:[((b-U())/n*2-1)*a,y,faza(atan2(P.im[k],P.re[k]))]},chiz(g,X,Y,S){const x=X(0),b=max(7,.34/W*a*S);g.fillStyle='#2b2466';g.fillRect(x,Y(1),b,Y(-1)-Y(1));g.fillStyle='#8f86e0';g.fillRect(x-1.5,Y(1),1.5,Y(-1)-Y(1));g.fillRect(x+b,Y(1),1.5,Y(-1)-Y(1))}}},
/* 8: ossillyator sathlari: har qator bitta energiya */
8:a=>{const N=7,XM=4.1,k=min(a/XM*.97,.62),Ey=n=>-.86+1.78*n/N;return{X:XM*k,S:()=>{const n=floor(U()*N);for(let i=0;i<70;i++){const x=(2*U()-1)*4.6,v=QM.ho(n,x);if(U()<v*v/.58)return[x*k,Ey(n)+.045+(2*U()-1)*.055,ish(v)]}return null},chiz(g,X,Y){g.strokeStyle='#6d64c2';g.lineWidth=1.6;g.beginPath();for(let i=0;i<=60;i++){const x=-3.95+7.9*i/60,E=x*x/2;i?g.lineTo(X(x*k),Y(-.86+1.78*(E-.5)/N)):g.moveTo(X(x*k),Y(-.86+1.78*(E-.5)/N))}g.stroke();g.strokeStyle='#3b3474';g.lineWidth=1;for(let n=0;n<N;n++){const w=sqrt(2*n+1)*k;g.beginPath();g.moveTo(X(-w),Y(Ey(n)-.03));g.lineTo(X(w),Y(Ey(n)-.03));g.stroke()}}}},
/* 9: vodorod orbitallari, uç ölçovli nuqtalar tekislikka tuşirilgan */
9:a=>{const Q=uch(a,[[4,2,0],[3,2,1],[4,3,0]]),A=Q.map(([c,s])=>{const v=vod(...s),k=v.R*.78;return()=>{const p=v.ol(k);return abs(p[1])<1?[p[0]+c,p[1],p[2]]:null}});return{X:Q.length>1?3.2:1.1,S:()=>A[floor(U()*A.length)]()}},
/* 10: bir holatning ikki körinişi: koordinata tor bölsa, impuls keng */
10:a=>({um:1.2,S:t=>{const s=.085*exp(.95*sin(t*.7)),L=U()<.5,c=a*.5,q=L?s:.0085/s;for(let i=0;i<6;i++){const x=gs()*q,y=gs()*.34;if(abs(x)<c*.97&&abs(y)<1)return[(L?-c:c)+x,y,L?faza(x*34):faza(-x*5)]}return null},chiz(g,X,Y){g.strokeStyle='#4a4290';g.lineWidth=1.5;g.beginPath();g.moveTo(X(0),Y(.9));g.lineTo(X(0),Y(-.9));g.stroke();K.text(g,'|ψ(*x*)|^2',X(-a)+14,Y(1)+26,{size:17,color:'#aaa4d8',halo:0});K.text(g,'|φ(*p*)|^2',X(0)+14,Y(1)+26,{size:17,color:'#aaa4d8',halo:0})}}),
/* 11: nur soçayotgan atom (dipol nurlanişi) */
11:a=>({um:.42,S:t=>{for(let i=0;i<70;i++){const x=(2*U()-1)*a,y=2*U()-1,r=hyp(x,y);if(r<.09)continue;const v=(x/r)*sin(15*r-t*5)/(r+.12);if(U()<v*v*.12)return[x,y,ish(v)]}return null},chiz(g,X,Y,S){g.fillStyle='#ffd062';g.beginPath();g.arc(X(0),Y(0),max(3,S*.045),0,7);g.fill()}}),
/* 12: Ştern–Gerlax tajribasi: dasta aynan ikkiga ajraladi */
12:a=>{const w=min(a*.86,2.1);return{X:w*1.12,S:()=>{const x=(2*U()-1)*w*1.06,q=x/w,d=.62*max(0,1-q*q)**.6,s=U()<.5?1:-1;return[x+gs()*.02,s*d+gs()*(.035+.05*(1-q*q>0?1-q*q:0)),s>0?P0:P1]}}},
/* 13: vodorod molekulasi: çapda boğlovçi, öngda boğlamaydigan holat */
13:a=>{const R=1.6,k=.27,Q=uch(a,[1,-1],0),two=a>1.9,A=(two?[[-.5*min(a,3),1],[.5*min(a,3),-1]]:[[0,1]]).map(([c,s])=>()=>{for(let i=0;i<120;i++){const x=(2*U()-1)*4.4,y=(2*U()-1)*3.4,z=(2*U()-1)*3.4,p=exp(-hyp(x-R/2,y,z)),q=exp(-hyp(x+R/2,y,z)),v=p+s*q;if(U()<v*v/1.45*1.2)return[c+x*k,y*k,ish(v)]}return null});return{X:two?min(a,3):1.2,S:()=>A[floor(U()*A.length)](),chiz(g,X,Y,S){g.fillStyle='#fff';for(const c of two?[-.5*min(a,3),.5*min(a,3)]:[0])for(const s of[-1,1]){g.beginPath();g.arc(X(c+s*R/2*k),Y(0),max(2,S*.022),0,7);g.fill()}}}},
/* 14: elektron–pozitron juftlari: magnit maydondagi izlar */
14:a=>{const V=(a>2?[[-.6*a,-.3,.72],[-.04*a,-.12,1],[.55*a,-.36,.6]]:[[-.38*a,-.35,.66],[.4*a,-.05,.8]]),I=[];let L=0;for(const[x0,y0,q]of V)for(const s of[1,-1]){let x=x0,y=y0,f=pi/2+s*.06,n=0,r=.8*q*(s>0?1:.78);const p=[];while(r>.04&&n++<900){p.push([x,y]);x+=.008*cos(f);y+=.008*sin(f);f+=s*.008/r;r*=.9958}L+=p.length;I.push({p,s,L})}
 return{S:()=>{if(U()<.035)return[(2*U()-1)*a,2*U()-1,rang('#6a62b8')];const u=U()*L,q=I.find(i=>i.L>=u),b=q.p[floor(U()*q.p.length)],x=b[0]+gs()*.007,y=b[1]+gs()*.007;return abs(x)<a&&abs(y)<1?[x,y,q.s>0?P0:P1]:null}}},
/* 15: şarda soçilgan tölqin (parsial tölqinlar yiğindisi) */
15:a=>{const R=.27,kR=3.6,k=kR/R,L=11,nr=260,nt=140,M=sqrt(a*a+1),d=QM.hardPh(kR,L),PL=[],re=new Float32Array(nr*nt),im=new Float32Array(nr*nt);for(let j=0;j<nt;j++)PL.push(QM.legP(cos((j+.5)/nt*pi),L+1));
 for(let i=0;i<nr;i++){const kr=k*(R+(M-R)*(i+.5)/nr),B=QM.sbes(kr,L);for(let j=0;j<nt;j++){const c=kr*cos((j+.5)/nt*pi);let x=cos(c),y=sin(c);for(let l=0;l<=L;l++){/* yassi tölqin + i^(l+1)(2l+1)e^{iδ}sinδ h_l P_l */const u=(2*l+1)*PL[j][l]*sin(d[l]),f=(l+1)*pi/2+d[l],p=u*cos(f),q=u*sin(f);x+=p*B.j[l]-q*B.n[l];y+=p*B.n[l]+q*B.j[l]}re[i*nt+j]=x;im[i*nt+j]=y}}
 return{S:rad((x,y)=>{const r=hyp(x,y);if(r<R)return null;const i=min(nr-1,floor((r-R)/(M-R)*nr)),j=min(nt-1,floor(Math.acos(x/r)/pi*nt)),p=re[i*nt+j],q=im[i*nt+j];return[min(1,(p*p+q*q)/3),faza(atan2(q,p))]},[-a,a,-1,1]),chiz(g,X,Y,S){g.fillStyle='#2b2466';g.strokeStyle='#8f86e0';g.lineWidth=2;g.beginPath();g.arc(X(0),Y(0),R*S*.96,0,7);g.fill();g.stroke()}}}};
/* jonli ekran. o: {n, zich: bitta nuqtaga necha px², tez, dona(N): sanoqçi, sozla} */
const ekran=(el,o)=>{let M=null,a=0,W=0,HH=0,S=1,qat=null,qg=null,t=0,yig=0,son=0,yangi=[],bor=[];const zich=o.zich||34,ol=o.ol||2.1;
 const X=x=>W/2+x*S,Y=y=>HH/2-y*S;
 const nuq=(c,x,y,k,r)=>{c.fillStyle=PAL[k];c.fillRect(X(x)-r/2,Y(y)-r/2,r,r)};
 const max_=()=>Math.round(W*HH/zich*(M.X?min(1,2*M.X*S/W):1));
 const tashla=n=>{const u=M.um;for(let i=0;i<n;i++){const q=M.S(t);if(!q)continue;son++;if(u)bor.push([q[0],q[1],q[2],t]);else{nuq(qg,q[0],q[1],q[2],ol);if(i>=n-7)yangi.push([q[0],q[1],q[2],t])}}};
 const boshla=toliq=>{t=0;yig=0;son=0;yangi=[];bor=[];M=H[o.n](a,o.sozla);const d=min(3,devicePixelRatio||1);if(!M.um){qat=document.createElement('canvas');qat.width=Math.max(1,Math.round(W*d));qat.height=Math.max(1,Math.round(HH*d));qg=qat.getContext('2d');qg.scale(d,d);qg.globalAlpha=1}
  if(toliq){if(M.qoy)M.qoy();else if(M.um)t=3.4;const n=max_();tashla(n);yig=n;yangi=[];if(!M.um)t=99}};
 const cv=K.canvas(el,(g,w,h)=>{if(w!==W||h!==HH||!M){const eski=t;W=w;HH=h;a=w/h;S=h/2;M=H[o.n](a,o.sozla);if(M.X)S=min(h/2*.96,w/2/M.X*.97);else a=w/h;boshla(K.still||eski>4||o.toliq)}
  if(M.chiz)M.chiz(g,X,Y,S);
  if(M.um){const n=bor.length,B=new Map();for(const q of bor){let l=B.get(q[2]);if(!l)B.set(q[2],l=[]);l.push(q)}for(const[k,l]of B){g.fillStyle=PAL[k];g.beginPath();for(const q of l)g.rect(X(q[0])-ol/2,Y(q[1])-ol/2,ol,ol);g.fill()}g.globalAlpha=1}
  else{g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(qat,0,0);g.restore();for(const q of yangi){const u=(t-q[3])/.35;if(u>1)continue;g.globalAlpha=1-u;g.fillStyle='#fff';g.beginPath();g.arc(X(q[0]),Y(q[1]),(o.chaq||4)*(1-u*.6),0,7);g.fill()}g.globalAlpha=1}
  if(o.dona)o.dona(son)});
 const e={cv,boshla(q){boshla(q||K.still);cv.draw()},get tugadi(){return!M||(!M.um&&son>=max_()*.98)},get son(){return son},yur:true};
 if(!K.still)K.loop(cv,dt=>{if(!M||!e.yur)return;if(M.um){t+=dt;if(M.q)M.q(dt);const N=max_()*.8;tashla(Math.round(N/M.um*dt*min(1,t/.6+.1)));let i=0;while(i<bor.length&&t-bor[i][3]>M.um)i++;if(i)bor.splice(0,i);cv.draw()}
  else{const N=max_(),T=(o.vaqt||11);if(son<N){t+=dt;const u=min(1,t/T),nk=Math.round(min(N,16*t*min(1,N/3000)+N*u**2.6));if(nk>yig){tashla(nk-yig);yig=nk}if(t>T*1.2)son=max(son,N);cv.draw()}else if(yangi.length){t+=dt;if(t-yangi[yangi.length-1][3]>.4)yangi=[];cv.draw()}}});
 return e};
/* sahnalar içida: yol böylab tölqin. amp(u) — |ψ| (0..1), ph(u) — faza; o.tik — yuqoriga, o.zich */
let s=11;const Q=Float32Array.from({length:12288},()=>{s=(s*16807)%2147483647;return s/2147483647});
const yol=(g,x,y,w,h,amp,ph,o={})=>{const n=min(4000,Math.round(w*h/(o.zich||22))),v=o.tik,B=new Map(),r=o.ol||2;for(let i=0;i<n;i++){const u=Q[i*3%12288],q=Q[(i*3+1)%12288],e=amp(u);if(q>=e*e)continue;const z=2*Q[(i*3+2)%12288]-1,d=z*abs(z)**.35*.5*(.35+.65*e),k=faza(ph(u)),p=v?[x+w*(.5+d),y+h*(1-u)]:[x+w*u,y+h*(.5+d)];let l=B.get(k);if(!l)B.set(k,l=[]);l.push(p)}for(const[k,l]of B){g.fillStyle=PAL[k];g.beginPath();for(const p of l)g.rect(p[0]-r/2,p[1]-r/2,r,r);g.fill()}};
return{H,ekran,yol,PAL,faza}})();
