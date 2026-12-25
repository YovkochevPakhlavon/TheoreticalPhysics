/* 9-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F,G,C,text,line,arrow,dot}=K,{sin,cos,sqrt,PI:pi,abs,min,max,hypot:hyp,atan2}=Math,g0=MX.g0,RAD=pi/180;
/* fazoviy çizmalar: bölaklar çuqurligi böyiça tartiblanadi. q: [p,q,qalinlik m,rang] */
const suyak=(g,P,S,Q)=>{const A=Q.map(q=>{const a=P(...q[0]),b=P(...q[1]);return{a,b,w:q[2]*S,c:q[3],z:(a[2]+b[2])/2}}).sort((x,y)=>x.z-y.z);g.lineCap='round';for(const s of A){g.strokeStyle=s.c;g.lineWidth=max(1.4,s.w);g.beginPath();g.moveTo(s.a[0],s.a[1]);g.lineTo(s.b[0]+.01,s.b[1]);g.stroke()}g.lineCap='butt'};
/* ikki böğinli qöl: a dan b gaça, uzunligi l+l, tirsak n tomonga */
const bogin=(a,b,l,n)=>{const d=b.map((v,i)=>v-a[i]),D=hyp(...d)||1e-6,k=sqrt(max(0,l*l-D*D/4)),dn=d.reduce((s,v,i)=>s+v*n[i],0)/D/D,m=n.map((v,i)=>v-dn*d[i]),M=hyp(...m)||1;return a.map((v,i)=>v+d[i]/2+m[i]/M*k)};
const ellips=(g,P,r,z,o,c=[0,0])=>line(g,Array.from({length:61},(_,i)=>P(c[0]+r*cos(i*pi/30),c[1]+r*sin(i*pi/30),z)),o);

/* ===== 1-sahna: figurali uçuvçi ===== */
(function(){
 const RT=.86,RI=.16,I0=1.1,FILM=.4;let r=RT,rm=RT,f=0,M,tt=0,J={},n0;const iz=Chaqnash.iz(.028,34);
 const c=K.ctl('#q1-ctl',[{k:'n',uz:'Qöllar yozilganda aylaniş',en:'Spin with the arms spread',min:.2,max:2,step:.1,v:1,u:['ayl/s','turns/s']},{k:'m',uz:'Qöl va oyoqlar massasi',en:'Mass of the limbs',min:2,max:14,step:.5,v:7,u:'kg'},{k:'r',uz:'Qöllar öqdan masofasi',en:'Distance of the hands from the axis',min:RI,max:RT,step:.01,v:RT,u:'m'}],k=>{rm=c.r;mom();ayt();if(K.still){r=rm;foto()}cv.draw()});
 const I=q=>I0+c.m*(.75*q)**2,mom=()=>{M=I(RT)*2*pi*c.n},om=q=>M/I(q);/* qöl-oyoq massasi örtaça .75 r da */
 const foto=()=>{iz.toza();f=0;tt=0;for(let i=0;i<30;i++)qad(.028)};
 function qad(d){const e=rm-r;r+=Math.sign(e)*min(abs(e),1.5*d);f+=om(r)*d;tt+=d;iz.qosh(tt,[r,f])}
 K.btns('#q1-btn',[['Qöllarni yaqinlaştir','Draw the arms in',()=>{c.set({r:RI});rm=RI;ayt();if(K.still){r=rm;foto()}cv.draw()}],['Qöllarni yoz','Spread the arms',()=>{c.set({r:RT});rm=RT;ayt();if(K.still){r=rm;foto()}cv.draw()}]]);
 function ayt(){const n=om(rm)/2/pi,k=I(RT)/I(rm),T=q=>M*M/2/I(q);$('#q1-res').textContent=t(`Sekundiga ${F(n,1)} marta aylanadi`,`${F(n,1)} turns per second`)+(k>1.02?t(`, ${F(k,1)} marta tezroq`,`, ${F(k,1)} times faster`):'');
  $('#q1-why').textContent=k>1.02?t(`Impuls momenti özgarmadi: ${F(M,0)} kg·m²/s. Massa öqqa yaqinlaşgani uçun inersiya momenti ${F(I(RT),1)} dan ${F(I(rm),1)} kg·m² ga tuşdi, tezlik esa şunça marta ortdi. Energiya ${F(T(RT),0)} dan ${F(T(rm),0)} J ga çiqdi, farqini muşaklar berdi.`,`The angular momentum is the same, ${F(M,0)} kg·m²/s. The mass came nearer to the axis, so the moment of inertia fell from ${F(I(RT),1)} to ${F(I(rm),1)} kg·m² and the rate grew by the same factor. The energy rose from ${F(T(RT),0)} to ${F(T(rm),0)} J; the muscles supplied the difference.`):t(`Impuls momenti ${F(M,0)} kg·m²/s. Muz deyarli silliq, uni özgartiradigan taşqi moment yöq. Qöllarni yaqinlaştirib köring.`,`The angular momentum is ${F(M,0)} kg·m²/s. The ice is nearly smooth, so there is no external torque to change it. Try drawing the arms in.`)}
 const cv=K.canvas($('#q1'),(g,w,h)=>{const S=min((w-30)/2.1,(h-40)/2.12),cx=w/2,cy=h-34,P=AS.kamera(0,.3,S,cx,cy),Q=K.lang;J={cx,S,y:P(0,0,1.36)[1]};
  /* muz */for(const q of[.3,.6,.9])ellips(g,P,q,0,{w:1,color:C.line});for(let i=0;i<7;i++)line(g,[P(-.9+.25*i,-.6+.13*i,0),P(-.55+.24*i,-.75+.2*i,0)],{w:1,color:C.line});
  const U=a=>[cos(a),sin(a)],qol=(a,q)=>{const u=U(a);const y=1-(q-RI)/(RT-RI);return[u[0]*q-u[1]*.17*y,u[1]*q+u[0]*.17*y,1.36-.12*y]};
  g.save();g.globalCompositeOperation='lighter';iz.chiz(g,(k,al)=>{for(const s of[0,pi]){const p=P(...qol(k[1]+s,k[0]));Chaqnash.top(g,p[0],p[1],4.6,s?'y':'o',(p[2]>.38?.95:.5)*al)}});g.restore();
  line(g,[P(0,0,0),P(0,0,2.05)],{w:1,color:C.mut,dash:[4,6]});
  const u=U(f),v=[-u[1],u[0]],E=[],ol=C.ink,ky=C.wave,yo=r/RT,yel=s=>[s*.15*u[0],s*.15*u[1],1.38];
  for(const s of[1,-1]){const a=yel(s),b=qol(f+(s<0?pi:0),r),n=[s*u[0]*.35*(1-yo),s*u[1]*.35*(1-yo),-1],e=bogin(a,b,.37,n);E.push([a,e,.062,ol],[e,b,.05,ol])}
  /* tayançoyoq, erkin oyoq, gavda, boş */const h1=[.05*u[0],.05*u[1],.86],h2=[-.05*u[0],-.05*u[1],.86],ay=[-v[0]*(.05+.72*yo)-u[0]*.04,-v[1]*(.05+.72*yo)-u[1]*.04,.12+.62*yo],tz=bogin(h2,ay,.44,[v[0],v[1],.2]);E.push([h1,[.02*u[0],.02*u[1],.44],.1,ol],[[.02*u[0],.02*u[1],.44],[0,0,.05],.075,ol],[[0,0,.02],[.07*v[0],.07*v[1],.02],.05,C.potl],[h2,tz,.1,ol],[tz,ay,.07,ol]);
  for(const s of[1,-1])E.push([[s*.075*u[0],s*.075*u[1],.93],[s*.1*u[0],s*.1*u[1],1.36],.17,ky]);E.push([[0,0,.95],[0,0,1.38],.17,ky],[[0,0,1.42],[0,0,1.5],.07,ol],[[0,0,1.6],[0,0,1.62],.2,ol],[[-v[0]*.1,-v[1]*.1,1.66],[-v[0]*.13,-v[1]*.13,1.67],.09,C.potl]);
  suyak(g,P,S,E);/* yubka */const yb=.2+.1*min(1,om(r)/12),b=[];for(let i=0;i<=36;i++)b.push(P(yb*cos(i*pi/18),yb*sin(i*pi/18),.8+.03*sin(i*pi/3+f*3)));K.area(g,b,C.wave,.75);
  for(const s of[0,pi]){const p=P(...qol(f+s,r));Chaqnash.top(g,p[0],p[1],6.5,s?'y':'o')}
  const n=om(r)/2/pi;text(g,F(n,1)+t(' ayl/s',' turns/s'),cx+min(w*.32,S*.75),P(0,0,1.95)[1],{align:'center',size:20,max:w})});
 AS.sur(cv,()=>[[J.cx+r*J.S,J.y],[J.cx-r*J.S,J.y]],(i,x)=>{const q=max(RI,min(RT,abs(x-J.cx)/J.S));c.set({r:q});rm=q;ayt();if(K.still){r=rm;foto()}cv.draw()},null,70);
 mom();ayt();if(K.still)foto();K.loop(cv,dt=>{if(K.still)return;let d=dt*FILM;while(d>1e-9){const e=min(.007,d);qad(e);d-=e}cv.draw()});K.onLang(()=>{ayt();cv.draw()});
})();

/* ===== 2-sahna: kursi va ğildirak ===== */
(function(){
 const IW=.16;let b=0,bm=0,ps=.5,ch=0;const st={yaw:.15,pit:.3},iz=Chaqnash.iz(.12,40);let tt=0;
 const c=K.ctl('#q2-ctl',[{k:'b',uz:'Ğildirak öqining oğişi',en:'Tilt of the axle',min:0,max:180,step:1,v:0,u:'°'},{k:'n',uz:'Ğildirak aylanişi',en:'Spin of the wheel',min:0,max:12,step:.5,v:6,u:['ayl/s','turns/s']},{k:'I',uz:'Odam va kursining inersiya momenti',en:'Moment of inertia of the person and chair',min:.8,max:6,step:.1,v:2,u:'kg·m²'}],()=>{bm=c.b;if(K.still)b=bm;ayt();cv.draw()});
 const Lw=()=>IW*2*pi*c.n,om=q=>Lw()*(1-cos(q*RAD))/c.I;
 K.btns('#q2-btn',[['Ğildirakni ağdar','Turn the wheel over',()=>{bm=180;c.set({b:180});if(K.still){b=180;ps=1.3}ayt();cv.draw()}],['Qaytarib töğrila','Turn it back',()=>{bm=0;c.set({b:0});if(K.still)b=0;ayt();cv.draw()}]]);
 function ayt(){const o=om(bm),T=2*pi/o;$('#q2-res').textContent=o<.02?t('Kursi tinç turibdi','The chair is at rest'):t(`Kursi ${F(T,1)} sekundda bir marta aylanadi`,`The chair makes one turn in ${F(T,1)} seconds`);$('#q2-why').textContent=c.n<.01?t('Ğildirak aylanmayapti, uni ağdariş heç narsani özgartirmaydi.','The wheel does not spin, so turning it over changes nothing.'):o<.02?t(`Hamma moment ğildirakda: ${F(Lw(),1)} kg·m²/s, yuqoriga yönalgan. Öqni oğdirib köring.`,`All the angular momentum is in the wheel: ${F(Lw(),1)} kg·m²/s, pointing up. Try tilting the axle.`):t(`Vertikal öqqa nisbatan yiğindi ${F(Lw(),1)} kg·m²/s bölib qolişi şart. Ğildirakning ulişi endi ${F(Lw()*cos(bm*RAD),1).replace('-','−')}, qolgan ${F(Lw()*(1-cos(bm*RAD)),1)} ni odam kursi bilan birga oladi.`,`The sum about the vertical axis must stay ${F(Lw(),1)} kg·m²/s. The share of the wheel is now ${F(Lw()*cos(bm*RAD),1).replace('-','−')}, so the person with the chair takes the other ${F(Lw()*(1-cos(bm*RAD)),1)}.`)}
 const cv=K.canvas($('#q2'),(g,w,h)=>{const tor=w<560,W=tor?w:w*.62,S=min(W/2,(h-(tor?96:20))/1.75),cx=W/2,cy=h-(tor?96:0)-30,P=AS.kamera(st.yaw,st.pit,S,cx,cy),u=[cos(ps),sin(ps)],v=[-u[1],u[0]],V=(a,s,z)=>[u[0]*a+v[0]*s,u[1]*a+v[1]*s,z],E=[],ol=C.ink,B=b*RAD;
  ellips(g,P,.3,0,{w:2.4,color:C.potl});ellips(g,P,.72,0,{w:1,color:C.line,dash:[4,6]});E.push([[0,0,0],[0,0,.5],.045,C.potl]);for(let i=0;i<5;i++)E.push([[0,0,.05],[.28*cos(ps+i*1.257),.28*sin(ps+i*1.257),.02],.03,C.potl]);
  g.save();g.globalCompositeOperation='lighter';iz.chiz(g,(k,a)=>{const p=P(.72*cos(k),.72*sin(k),0);Chaqnash.top(g,p[0],p[1],4.5,'y',(p[2]>0?.9:.45)*a)});g.restore();
  /* odam: orqasi −u tomonda */for(const s of[-.09,.09]){E.push([V(-.02,s,.56),V(.34,s,.58),.13,'#5d7681'],[V(.34,s,.58),V(.36,s,.2),.1,'#5d7681'],[V(.36,s,.17),V(.46,s,.16),.06,C.potl])}for(const s of[-.07,0,.07])E.push([V(-.04,s,.62),V(-.05,s*1.35,1.02),.17,C.wave]);E.push([V(-.04,0,1.08),V(-.03,0,1.16),.08,ol],[V(-.02,0,1.27),V(-.01,0,1.29),.2,ol],[V(.09,0,1.27),V(.1,0,1.265),.035,ol]);for(const s of[-.15,0,.15])E.push([V(-.12,s,.52),V(.14,s,.52),.06,C.potl]);
  /* ğildirak: öqi u ga tik tekislikda b burçakka oğadi */const O=V(.56,0,.98),n=[v[0]*sin(B),v[1]*sin(B),cos(B)],e2=[-v[0]*cos(B),-v[1]*cos(B),sin(B)],D=(r,a)=>O.map((q,i)=>q+r*((i<2?u[i]:0)*cos(a)+e2[i]*sin(a))),AX=k=>O.map((q,i)=>q+n[i]*k);
  for(const s of[-1,1]){const y=V(-.04,s*.17,1.03),q=abs(sin(B))>.02?(s*sin(B)>0?.17:-.17):s*.17,z=AX(q);E.push([y,bogin(y,z,.36,[-v[0]*-s*.6,-v[1]*-s*.6,-1]),.065,ol],[bogin(y,z,.36,[-v[0]*-s*.6,-v[1]*-s*.6,-1]),z,.055,ol])}
  E.push([AX(-.19),AX(.19),.03,C.potl]);const m=36;for(let i=0;i<m;i++)E.push([D(.3,i*2*pi/m),D(.3,(i+1)*2*pi/m),.045,C.violet]);for(let i=0;i<8;i++)E.push([O,D(.29,ch+i*pi/4),.008,C.mut]);suyak(g,P,S,E);const q=P(...D(.3,ch));Chaqnash.top(g,q[0],q[1],6,'w');{const a=P(...AX(.19)),z=P(...AX(.19+.075*Lw()));if(c.n>.2)arrow(g,a[0],a[1],z[0],z[1],{color:C.violet,w:3.2})}
  /* moment hisobi */const L=Lw(),x0=tor?w*.2:W+(w-W)*.16,dx=tor?w*.3:(w-W)*.3,H=(tor?34:h*.27)*L/(IW*2*pi*12)*1.25,yb=tor?h-52:h*.5,nom=[[t('ğildirak','wheel'),cos(B),C.violet],[t('odam','person'),1-cos(B),C.energy],[t('yiğindi','sum'),1,C.ink]];line(g,[[x0-dx*.4,yb],[x0+dx*2.4,yb]],{w:1.2,color:C.mut});nom.forEach(([s,k,cl],i)=>{const x=x0+dx*i;if(abs(k*H)>5)arrow(g,x,yb,x,yb-k*H,{color:cl,w:4,head:12});text(g,s,x,tor?h-6:h*.5+h*.4,{align:'center',size:15,color:cl,max:w})});for(const[i,s]of[[.5,'+'],[1.5,'=']])text(g,s,x0+dx*i,yb-10,{align:'center',size:20,color:C.mut})});
 AS.aylantir(cv,st,()=>cv.draw());ayt();
 K.loop(cv,dt=>{if(K.still)return;const e=bm-b;b+=Math.sign(e)*min(abs(e),110*dt);ps+=om(b)*dt;ch+=min(1.2,c.n*.25)*2*pi*dt;tt+=dt;iz.qosh(tt,ps);cv.draw()});K.onLang(()=>{ayt();cv.draw()});
})();

/* ===== 3-sahna: muşuk ===== */
(function(){
 const TB=.07,SEK=.1;/* egiliş vaqti; film sekinligi */let tt=0,yu=false,X;
 const c=K.ctl('#q3-ctl',[{k:'H',uz:'Balandlik',en:'Height',min:.05,max:3,step:.05,v:1,u:'m'},{k:'g',uz:'Belining egilişi (har yarmi)',en:'Bend of the back (each half)',min:0,max:75,step:1,v:55,u:'°'},{k:'v',uz:'Belini aylantiriş tezligi',en:'Speed of the twisting',min:.5,max:6,step:.1,v:4,u:['ayl/s','turns/s']}],()=>bosh());
 function hisob(){const kf=MX.mushuk(c.g*RAD,1),Om=2*pi*c.v,ps=abs(kf)>1e-3?pi/abs(kf):1e9,ts=ps/Om,T=sqrt(2*c.H/g0),tk=2*TB+ts;return{kf,Om,ts,T,tk,Hk:g0*tk*tk/2}}
 /* holat: egiliş, egiliş tekisligi burçagi, gavda buraliş burçagi */
 const hol=s=>{const q=min(s,X.T),e=x=>{x=max(0,min(1,x));return x*x*(3-2*x)},a=e(q/TB)*(1-e((q-TB-X.ts)/TB)),ps=X.Om*max(0,min(X.ts,q-TB));return{g:c.g*RAD*a,ps,ch:ps*(X.kf-1),bur:abs(ps*X.kf)}};
 function bosh(){X=hisob();tt=X.T;yu=false;ayt();cv.draw()}
 const tash=()=>{tt=0;yu=true;if(K.still){tt=X.T;yu=false}cv.draw()};
 K.btns('#q3-btn',[['Qöyib yubor','Let it go',()=>tash()],['15 sm dan','From 15 cm',()=>{c.set({H:.15});bosh();tash()}],['Belini egmasin','Without bending',()=>{c.set({g:0});bosh();tash()}]]);
 function ayt(){const q=hol(X.T).bur/RAD,ok=X.T>=X.tk-1e-9,yar=q>140;$('#q3-res').textContent=ok?t('Oyoğiga tuşdi','It landed on its feet'):yar?t('Deyarli ulgurdi, lekin beli hali egilgan','It nearly made it, but the back is still bent'):q<30?t('Orqasi bilan tuşdi','It landed on its back'):t(`Yarim yölda qoldi: ${F(q,0)}° burildi`,`It was caught halfway: turned by ${F(q,0)}°`);
  $('#q3-why').textContent=c.g<3?t('Belini egmasa, gavda bitta qattiq jism. Momenti nol bölgan qattiq jism burila olmaydi.','Without a bend the body is one rigid piece, and a rigid body with zero angular momentum cannot turn.'):t(`Tuşiş ${F(X.T*1000,0)} ms davom etadi, burilişga ${X.tk<20?F(X.tk*1000,0)+' ms':'juda köp vaqt'} kerak${X.Hk<50?`, yaʼni kamida ${F(X.Hk*100,0)} sm balandlik`:''}. Beli bir tomonga aylanganda gavda teskari tomonga buriladi, umumiy moment butun yöl davomida nol.`,`The fall lasts ${F(X.T*1000,0)} ms and the turn needs ${X.tk<20?F(X.tk*1000,0)+' ms':'far too long'}${X.Hk<50?`, that is a height of at least ${F(X.Hk*100,0)} cm`:''}. While the bend goes round one way the body rolls the other way, and the total angular momentum is zero all along.`)}
 /* mahalliy (a öq böylab, b qorin tomon, s yon) -> fazo; y öqi — gavda böylab */
 const vek=(q,old)=>{const cg=cos(q.g),sg=(old?1:-1)*sin(q.g),cc=cos(q.ch),sc=sin(q.ch),cp=cos(q.ps),sp=sin(q.ps);return(a,b,s)=>{const b1=b*cc-s*sc,s1=b*sc+s*cc,a2=a*cg-b1*sg,b2=a*sg+b1*cg,b3=b2*cp-s1*sp,s3=b2*sp+s1*cp;return[s3,a2,b3]}};
 function chiz(g,S,x,y,q,al,yaw){const P0=AS.kamera(yaw,.22,S,x,y),E=[],mx=cos(q.g)<1?.1*sin(q.g):0;/* markazga keltiramiz: ikkala yarmi b tomonga siljigan */const o=vek({...q,g:0,ch:0},1)(0,-mx,0),J=C.wave,Q='#c96f2a',OQ=C.ink;
  for(const old of[1,0]){const V0=vek(q,old),sg=old?1:-1,V=(a,b,s)=>V0(sg*a,b,s).map((v,i)=>v+o[i]);E.push([V(0,0,0),V(.17,0,0),.125,old?J:Q],[V(.02,.05,0),V(.15,.05,0),.05,OQ]);for(const s of[-.04,.04]){E.push([V(.16,.03,s),V(old?.19:.13,.12,s*1.2),.045,old?J:Q],[V(old?.19:.13,.12,s*1.2),V(old?.18:.2,.2,s*1.2),.034,OQ])}
   if(old){E.push([V(.2,-.01,0),V(.27,-.045,0),.075,J],[V(.29,-.05,0),V(.3,-.05,0),.115,J],[V(.35,-.03,0),V(.355,-.03,0),.05,OQ]);for(const s of[-.035,.035])E.push([V(.285,-.09,s),V(.28,-.13,s*1.25),.026,J]);for(const s of[-.03,.03])E.push([V(.342,-.065,s),V(.345,-.065,s),.018,'#0d1417'])}else{let p=V(.19,-.02,0);for(let i=1;i<=6;i++){const z=V(.19+.045*i,-.02-.008*i*i*.6,.012*i);E.push([p,z,.032-.002*i,Q]);p=z}}}
  g.globalAlpha=al;suyak(g,P0,S,E);g.globalAlpha=1}
 const cv=K.canvas($('#q3'),(g,w,h)=>{const n=w<560?4:7,yp=34,yg=h-30,S=min((w-24)/(n*.34+.42),(yg-yp)/(c.H+.52)*1.0,(h-60)/.75),yT=yg-(c.H+.21)*S,xL=.32*S+8,xR=w-.36*S-8,X0=s=>xL+(xR-xL)*s/X.T,Y0=s=>min(yg-.2*S,yT+g0*s*s/2*S);AS.tayanch(g,8,yg,w-8,yg);
  /* javon */line(g,[[0,yT-.13*S-0],[xL-.1*S,yT-.13*S]],{w:1,color:C.line,dash:[3,6]});line(g,Array.from({length:41},(_,i)=>[X0(X.T*i/40),Y0(X.T*i/40)]),{w:1.2,color:C.mut,dash:[4,6]});
  for(let i=0;i<n;i++){const s=X.T*i/(n-1);if(s<=tt+1e-9&&abs(s-tt)>X.T*.04)chiz(g,S,X0(s),Y0(s),hol(s),.42,.35)}
  chiz(g,S,X0(tt),Y0(tt),hol(tt),1,.35);const q=hol(tt);text(g,t('buriliş ','turned ')+F(q.bur/RAD,0)+'°',w-14,24,{align:'right',size:17,max:w});text(g,F(tt*1000,0)+' ms',w-14,46,{align:'right',size:15,color:C.mut,max:w});AS.masstab(g,14,h-6,S)});
 X=hisob();tt=X.T;K.loop(cv,dt=>{if(K.still||!yu)return;tt+=dt*SEK;if(tt>=X.T){tt=X.T;yu=false}cv.draw()});K.onLang(()=>{ayt();cv.draw()});
})();
})();
