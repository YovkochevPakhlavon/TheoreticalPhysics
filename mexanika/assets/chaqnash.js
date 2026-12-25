/* Çaqnaş surati: qoronği xonada harakat teng vaqt oraliqlarida yoritiladi, hamma holatlar bitta plastinkada qoladi.
   Çaqnaş.H[n] — har mavzuning öz harakati; Çaqnaş.plastinka — jonli surat; Çaqnaş.suratça — bir martalik kiçik nusxa. */
const Chaqnash=(function(){
const {sin,cos,PI:pi,sqrt,hypot:hyp,abs,exp,min,max}=Math,rk=MX.rk4,S=MX.SIS;
const RANG={o:[255,146,62],y:[94,214,205],g:[139,210,122],v:[196,160,255],w:[232,240,240],s:[124,140,146]};
/* şarça: yuqori çapdan yoritilgan, bir marta çizib qöyiladi */
const kesh={},shar=(k,r)=>{const q=k+Math.round(r*4);if(kesh[q])return kesh[q];const d=2,R=r*d,c=document.createElement('canvas'),n=c.width=c.height=Math.ceil(R*2+4),g=c.getContext('2d'),z=n/2,C=RANG[k],a=g.createRadialGradient(z-R*.38,z-R*.42,R*.05,z,z,R),t=f=>`rgb(${C.map(v=>Math.round(f>1?v+(255-v)*(f-1):v*f)).join()})`;a.addColorStop(0,t(1.75));a.addColorStop(.28,t(1.12));a.addColorStop(.72,t(.62));a.addColorStop(1,t(.16));g.fillStyle=a;g.beginPath();g.arc(z,z,R,0,7);g.fill();return kesh[q]=c};
const top_=(g,x,y,r,k='o',a=1)=>{if(r<.4)return;const c=shar(k,r),d=c.width/2;g.globalAlpha=a;g.drawImage(c,x-d/2,y-d/2,d,d);if(a===1){const o=g.globalCompositeOperation;g.globalCompositeOperation='lighter';g.globalAlpha=.38;g.drawImage(c,x-d/2,y-d/2,d,d);g.globalCompositeOperation=o}g.globalAlpha=1};
const chiz=(g,x0,y0,x1,y1,a,k='w',w=1.6)=>{g.strokeStyle=`rgba(${RANG[k].join()},${a})`;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()};
/* Kadr: {B:[[x,y,r,rang]], L:[[x0,y0,x1,y1,rang]]}, koordinatalar [-1.6..1.6]x[-1..1], y yuqoriga.
   H[n]() -> {T: çaqnaş oraliği, N: suratdagi kadrlar soni, q(dt): vaqtni suriş, k(): kadr, fon?(g,X,Y,S): qözğalmas qism} */
const may=(o={})=>{let y=[o.a??1.1,0],t=0;return{T:o.T||.075,N:o.N||18,boshla(){t=0;y=[o.a??1.1,0]},q(d){t+=d;y=rk((t,q)=>[q[1],-(o.w2||10)*sin(q[0])],0,y,d)},k(){const l=o.l||1.5,x=l*sin(y[0]),z=.85-l*cos(y[0]);return{L:[[0,.85,x,z]],B:[[x,z,.075,'o']]}}}};
const fn=(T,N,k,fon,dav)=>()=>{let t=0;return{T,N,boshla(){t=0},q(d){t+=d;if(dav&&t>dav)t-=dav},k:()=>k(t),fon}};
const orb=(e,a,T,N,pr=0)=>()=>{let M=0,s=0;const n=2*pi/T;return{T:T/N,N:pr?N*3:N,boshla(){M=s=0},q(d){M+=n*d;s+=pr*n*d},k(){let E=M;for(let i=0;i<8;i++)E-=(E-e*sin(E)-M)/(1-e*cos(E));const u=a*(cos(E)-e),v=a*sqrt(1-e*e)*sin(E),x=u*cos(s)-v*sin(s)+(pr?0:a*e*.75),y=u*sin(s)+v*cos(s);return{L:[],B:[[x,y,.05,'o']]}},fon(g,X,Y,Q){top_(g,X(pr?0:a*e*.75),Y(0),Q*.085,'w')}}};
const ko3=(x,y,z,A=.5,B=.42)=>{const a=x*cos(A)-y*sin(A),b=x*sin(A)+y*cos(A);return[a,z*cos(B)+b*sin(B)*-1*-1*.9]};
const H={
0:()=>{const p={m1:1,m2:1,l1:1,l2:1};let y=[2.1,0,2.5,0];const f=S.qos.f(p),o={T:.035,N:46,boshla(a,b){y=[a??2.1,0,b??2.5,0]},q(d){y=rk(f,0,y,d)},k(){const n=S.qos.nuq(p,0,y).map(q=>[q[0]*.47,q[1]*.47+.06]);return{L:[[...n[0],...n[1]],[...n[1],...n[2]]],B:[[...n[1],.05,'y'],[...n[2],.07,'o']]}},holat:()=>y};return o},
/* 1: kema maçtasidan tuşgan şar, qirğoqdan qaraganda */
1:fn(.07,14,t=>{const x=-1.25+t*2.1,m=x,z=.8-.5*3.2*t*t;return{L:[[m,-.85,m,.85,'s']],B:[[m+.0,max(-.78,z),.07,'o']]}},(g,X,Y)=>{chiz(g,X(-1.6),Y(-.85),X(1.6),Y(-.85),.35)},1.02),
/* 2: sakrayotgan töp */
2:()=>{let x,y,u,v;const b=()=>{x=-1.5;y=.75;u=.62;v=0};b();return{T:.06,N:70,boshla:b,q(d){v-=4.4*d;y+=v*d;x+=u*d;if(y<-.8&&v<0){v*=-.86;y=-.8}if(x>1.7)b()},k:()=>({L:[],B:[[x,y,.06,'o']]}),fon(g,X,Y){chiz(g,X(-1.6),Y(-.87),X(1.6),Y(-.87),.4)}}},
/* 3: aylanuvçi sterjen böylab uzoqlaşayotgan şar */
3:fn(.11,40,t=>{const f=t*2.2,r=.12+.18*t;return{L:[[0,0,r*cos(f),r*sin(f),'s']],B:[[r*cos(f),r*sin(f),.045,'o']]}},(g,X,Y,Q)=>{g.strokeStyle='rgba(124,140,146,.35)';for(const r of[.3,.6,.9]){g.beginPath();g.arc(X(0),Y(0),r*Q,0,7);g.stroke()}},4.5),
/* 4: uçlari ikki öq böylab sirpanadigan sterjen (astroida) */
4:fn(.075,42,t=>{const f=t*2,l=.92;return{L:[[l*cos(f),0,0,l*sin(f)]],B:[[l*cos(f),0,.045,'y'],[0,l*sin(f),.045,'o']]}},(g,X,Y)=>{chiz(g,X(-1.1),Y(0),X(1.1),Y(0),.3,'s');chiz(g,X(0),Y(-.98),X(0),Y(.98),.3,'s')}),
/* 5: mumkin bölgan yöllar va bitta haqiqiysi */
5:fn(.075,20,t=>{const u=t/1.4,x=-1.35+2.7*u;return{L:[],B:[[x,-.7+5.6*u*(1-u),.06,'o']]}},(g,X,Y)=>{for(const a of[1.6,3,4.3,6.6]){g.strokeStyle='rgba(94,214,205,.4)';g.lineWidth=1.3;g.setLineDash([4,6]);g.beginPath();for(let i=0;i<=50;i++){const u=i/50,p=[X(-1.35+2.7*u),Y(-.7+a*u*(1-u))];i?g.lineTo(...p):g.moveTo(...p)}g.stroke()}g.setLineDash([])},1.42),
/* 6: sirpanuvçi tayançga osilgan mayatnik (178) */
6:()=>{const p={m1:1.5,m2:1,l:1.45},f=S.ara.f({...p,l:1.45});let y;const b=()=>{y=[.42,0,-1.15,0]};b();return{T:.06,N:26,boshla:b,q(d){y=rk((t,q)=>f(t,q),0,y,d*.75)},k(){const n=S.ara.nuq(p,0,y);return{L:[[n[0][0],.72,n[1][0],.72+n[1][1]]],B:[[n[0][0],.72,.05,'y'],[n[1][0],.72+n[1][1],.085,'o']]}},fon(g,X,Y){chiz(g,X(-1.6),Y(.72),X(1.6),Y(.72),.45)}}},
/* 7: prujinali mayatnik */
7:()=>{let y;const b=()=>{y=[1.05,0,.55,0]};b();return{T:.06,N:44,boshla:b,q(d){y=rk((t,q)=>[q[1],q[0]*q[3]*q[3]+9.8*cos(q[2])-34*(q[0]-.72),q[3],(-9.8*sin(q[2])-2*q[1]*q[3])/q[0]],0,y,d*.8)},k(){const x=y[0]*sin(y[2]),z=.9-y[0]*cos(y[2])*1.15;return{L:[[0,.9,x,z,'s']],B:[[x,z,.06,'o']]}}}},
/* 8: aylanib uçayotgan gantel, markazi parabola böylab */
8:fn(.07,24,t=>{const u=t/1.5,x=-1.35+2.7*u,y=-.75+5.4*u*(1-u),a=t*7.5,c=cos(a),s=sin(a);return{L:[[x-.24*c,y-.24*s,x+.12*c,y+.12*s]],B:[[x-.24*c,y-.24*s,.05,'y'],[x+.12*c,y+.12*s,.08,'o'],[x,y,.018,'w']]}},0,1.52),
/* 9: ip tortilgan sari tez aylanadi: r²ω = const */
9:fn(.055,58,t=>{const r=.92-.23*t,f=2.4*(1/(.23*r)-1/(.23*.92))*.85;return{L:[[0,0,r*cos(f),r*sin(f),'s']],B:[[r*cos(f),r*sin(f),.05,'o']]}},0,3.2),
/* 10: çuqurlikdagi şar, ikki buriliş nuqtasi orasida */
10:()=>{const U=x=>.95*(x*x-.9)**2*.9-.72+.12*x,d=x=>3.42*x*(x*x-.9)+.12;let y;const b=()=>{y=[-1.4,0]};b();return{T:.085,N:44,boshla:b,q(h){y=rk((t,q)=>[q[1],-1.6*d(q[0])],0,y,h)},k:()=>({L:[],B:[[y[0],U(y[0])+.055,.055,'o']]}),fon(g,X,Y){g.strokeStyle='rgba(232,240,240,.5)';g.lineWidth=1.5;g.beginPath();for(let i=0;i<=80;i++){const x=-1.42+2.84*i/80;i?g.lineTo(X(x),Y(U(x))):g.moveTo(X(x),Y(U(x)))}g.stroke()}}},
11:orb(.55,.62,2.6,26,.28),
12:orb(.68,1.02,4.2,40),
/* 13: ikki şarning elastik töqnaşuvi */
13:fn(.09,24,t=>{const c=1.05,s=t-c;return s<0?{L:[],B:[[1.35*s,0-.0,.075,'o'],[.1,.0,.075,'y']]}:{L:[],B:[[.6*s,.6*s*1.0,.075,'o'],[.1+.72*s,-.6*s,.075,'y']]}},0,2.2),
/* 14: itaruvçi markazda soçiliş */
14:()=>{const b=[-.62,-.4,-.2,-.07,.1,.26,.48];let P,t;const z=()=>{t=0;P=b.map(q=>[-1.3,1.6,q,0])};z();return{T:.06,N:44,boshla:z,q(d){t+=d;P=P.map(p=>rk((t,q)=>{const r=hyp(q[0]-.1,q[2])**3;return[q[1],.36*(q[0]-.1)/r,q[3],.36*q[2]/r]},0,p,d));if(t>2.45)z()},k:()=>({L:[],B:P.map(p=>[p[0],p[2],.026,'o'])}),fon(g,X,Y,Q){top_(g,X(.1),Y(0),Q*.05,'w')}}},
15:()=>may({a:.42,T:.09,N:12}),
/* 16: sönayotgan prujina, plastinka bir tekis suriladi */
16:fn(.055,72,t=>({L:[],B:[[-1.5+t*.78,.78*exp(-.62*t)*cos(6.6*t),.05,'o']]}),(g,X,Y)=>chiz(g,X(-1.6),Y(0),X(1.6),Y(0),.25,'s'),3.95),
/* 17: ikki boğlangan mayatnik */
17:fn(.09,13,s=>{const t=s+2.2,a=.42*cos(.32*t)*cos(3*t),b=.42*sin(.32*t)*sin(3*t),l=1.45,P=(x,f)=>[x+l*sin(f),.85-l*cos(f)],p=P(-.6,a),q=P(.6,b);return{L:[[-.6,.85,...p],[.6,.85,...q],[...p,...q,'s']],B:[[...p,.07,'o'],[...q,.07,'y']]}}),
/* 18: davriy çözilib-qisqaradigan arğimçoq */
18:()=>{let t,y;const b=()=>{t=0;y=[.45,0]};b();const L=t=>1.4*(1+.13*sin(2*2.62*t));return{T:.075,N:26,boshla:b,q(d){const h=1e-4;y=rk((s,q)=>{const l=L(s),v=(L(s+h)-L(s-h))/2/h;return[q[1],-(2*v*q[1]+9.8*sin(q[0]))/l]},t,y,d);t+=d;if(abs(y[0])>1.35)b()},k(){const l=L(t);return{L:[[0,.85,l*sin(y[0]),.85-l*cos(y[0])]],B:[[l*sin(y[0]),.85-l*cos(y[0]),.075,'o']]}}}},
/* 19: qiya öq atrofida aylanayotgan gantel */
19:fn(.075,28,t=>{const a=t*3,q=.85,P=s=>{const r=s*q*sin(.72);return[r*cos(a),s*q*cos(.72)+r*sin(a)*.36]},u=P(1),v=P(-1);return{L:[[...u,...v]],B:[[...u,.075,'o'],[...v,.075,'y']]}},(g,X,Y)=>chiz(g,X(0),Y(-.95),X(0),Y(.95),.35,'s')),
/* 20: pirildoq öqining uçi: pretsessiya va nutatsiya */
20:fn(.05,120,t=>{const f=.9*t+.16*sin(7*t),q=.5+.1*cos(7*t),r=1.35*sin(q);return{L:[[0,-.85,r*cos(f),-.85+1.35*cos(q)+r*sin(f)*.32,'s']],B:[[r*cos(f),-.85+1.35*cos(q)+r*sin(f)*.32,.04,'o']]}}),
/* 21: Fuko mayatnigi, yuqoridan */
21:fn(.07,150,t=>{const f=.23*t,a=.9*cos(2.6*t),b=.06*sin(2.6*t);return{L:[],B:[[a*cos(f)-b*sin(f),a*sin(f)+b*cos(f),.036,'o']]}},(g,X,Y,Q)=>{g.strokeStyle='rgba(124,140,146,.4)';g.beginPath();g.arc(X(0),Y(0),.96*Q,0,7);g.stroke()}),
/* 22: mayatnikning fazaviy portreti */
22:()=>{let P;const b=()=>{P=[[.5,0],[1.1,0],[1.8,0],[2.6,0],[-3.4,2.35],[3.4,-2.35]]};b();return{T:.12,N:44,boshla:b,q(d){P=P.map(p=>{const q=rk((t,y)=>[y[1],-sin(y[0])],0,p,d);if(q[0]>3.5)q[0]-=7;if(q[0]<-3.5)q[0]+=7;return q})},k:()=>({L:[],B:P.map((p,i)=>[p[0]*.45,p[1]*.36,.026,i>3?'y':'o'])}),fon(g,X,Y){chiz(g,X(-1.6),Y(0),X(1.6),Y(0),.25,'s');chiz(g,X(0),Y(-.98),X(0),Y(.98),.25,'s')}}},
/* 23: fazaviy fazo bölagi: şakli özgaradi, yuzasi yöq */
23:()=>{let P;const b=()=>{P=[];for(let i=0;i<6;i++)for(let j=0;j<6;j++)P.push([1.25+i*.11,-.28+j*.11])};b();return{T:.95,N:7,boshla:b,q(d){P=P.map(p=>rk((t,y)=>[y[1],-sin(y[0])],0,p,d))},k:()=>({L:[],B:P.map(p=>[p[0]*.62,p[1]*.52,.022,'o'])})}},
/* 24: ipi asta qisqarayotgan mayatnik */
24:()=>{let y,t;const b=()=>{y=[.5,0];t=0};b();const l=t=>1.65-.09*t;return{T:.08,N:120,boshla:b,q(d){y=rk((s,q)=>[q[1],(.18*q[1]-9.8*sin(q[0]))/l(s)],t,y,d);t+=d;if(t>11)b()},k(){const q=l(t);return{L:[[0,.9,q*sin(y[0]),.9-q*cos(y[0]),'s']],B:[[q*sin(y[0]),.9-q*cos(y[0]),.05,'o']]}}}},
/* 25: silindrni aylanib ötayotgan ideal suyuqlik */
25:()=>{let P;const R=.34,b=()=>{P=[];for(let i=0;i<9;i++)P.push([-1.7,-.8+.2*i+.001])};b();let t=0;return{T:.1,N:34,boshla(){b();t=0},q(d){t+=d;P=P.map(p=>rk((s,q)=>{const r2=q[0]*q[0]+q[1]*q[1],a=R*R/r2/r2;return[1-a*(q[0]*q[0]-q[1]*q[1]),-2*a*q[0]*q[1]]},0,p,d));if(t>3.4){b();t=0}},k:()=>({L:[],B:P.map(p=>[p[0],p[1],.024,'o'])}),fon(g,X,Y,Q){top_(g,X(0),Y(0),Q*R,'s')}}},
/* 26: quvurdagi yopişqoq oqim: parabolik profil */
26:fn(.26,12,t=>({L:[],B:[...Array(13)].map((_,i)=>{const y=-.78+i*.13;return[-1.4+.92*t*(1-(y/.88)**2),y,.03,'o']})}),(g,X,Y)=>{for(const y of[-.9,.9])chiz(g,X(-1.6),Y(y),X(1.6),Y(y),.6)},3)};
/* kadrlarni bitta plastinkaga qöyiş: üst-üstga tuşgan joylar yorişadi */
const qoy=(g,K,X,Y,Q,a)=>{for(const l of K.L)chiz(g,X(l[0]),Y(l[1]),X(l[2]),Y(l[3]),.3*a,l[4]||'w',max(1,Q*.008));for(const b of K.B)top_(g,X(b[0]),Y(b[1]),max(1.6,b[2]*Q),b[3],a)};
const hal=(R,D)=>{for(let q=D;q>1e-9;){const h=min(q,.012);R.q(h);q-=h}};
/* kiçik nusxa: N ta çaqnaş birdaniga */
const suratcha=(el,n)=>K.canvas(el,(g,w,h)=>{const R=H[n](),Q=min(h*.46,w*.29),X=x=>w/2+x*Q,Y=y=>h/2-y*Q;R.boshla&&R.boshla();if(R.fon)R.fon(g,X,Y,Q);g.globalCompositeOperation='lighter';for(let i=0;i<R.N;i++){qoy(g,R.k(),X,Y,Q,.78);hal(R,R.T)}g.globalCompositeOperation='source-over'});
/* jonli plastinka. joy(w,h) -> {cx,cy,S}; T va N ni özgartirsa böladi */
const plastinka=(el,o)=>{let R=H[o.n](),A=[],t=0;const p={T:o.T||R.T,N:o.N||R.N,R,joy:null,tutildi:false,
 yangi(){A=[];t=0;for(let i=0;i<p.N;i++){A.push(R.k());hal(R,p.T)}},toza(){A=[];t=0}};R.boshla&&R.boshla();
 const cv=K.canvas(el,(g,w,h)=>{const J=p.joy=o.joy(w,h),X=x=>J.cx+x*J.S,Y=y=>J.cy-y*J.S;if(R.fon)R.fon(g,X,Y,J.S);g.globalCompositeOperation='lighter';const n=A.length,f=min(12,p.N*.35);A.forEach((k,i)=>qoy(g,k,X,Y,J.S,.68*min(1,(i+1+(p.N-n))/f)));g.globalCompositeOperation='source-over';const k=R.k();for(const l of k.L)chiz(g,X(l[0]),Y(l[1]),X(l[2]),Y(l[3]),.95,l[4]||'w',max(1.4,J.S*.01));for(const b of k.B)top_(g,X(b[0]),Y(b[1]),max(2,b[2]*J.S*1.06),b[3],1)});
 p.yangi();p.cv=cv;if(!K.still)K.loop(cv,dt=>{if(!p.tutildi){hal(R,dt);t+=dt;if(t>=p.T){t%=p.T;A.push(R.k())}while(A.length>p.N)A.shift()}cv.draw()});return p};
/* modellar uçun: istalgan nuqtalar izini teng oraliqda saqlaydi. iz.qosh(t, kadr); iz.chiz(g,f) */
const iz=(T,N)=>{let A=[],s=-1e9;const o={T,N,qosh(t,k){if(t-s>=o.T-1e-9||t<s){s=t<s||t-s>2*o.T?t:s+o.T;A.push(k);while(A.length>o.N)A.shift()}},toza(){A=[];s=-1e9},chiz(g,f){g.save();g.globalCompositeOperation='lighter';const n=A.length,m=min(12,o.N*.35);A.forEach((k,i)=>f(k,.75*min(1,(i+1+max(0,o.N-n))/m)));g.restore()},get son(){return A.length}};return o};
return{H,plastinka,suratcha,iz,top:top_,chiz,RANG}})();
