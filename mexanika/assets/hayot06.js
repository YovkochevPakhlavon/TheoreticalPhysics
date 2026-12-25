/* 6-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F,G,C,text,line,arrow}=K,{sin,cos,sqrt,PI:pi,abs,hypot:hyp,min,max}=Math,S=MX.SIS,g0=MX.g0,RAD=pi/180;

/* ===== 1-sahna: kran ===== */
(function(){
 const D=30,V=2,TEZ=3;let y,x,v,tt,mode='',a=()=>0,yet=0,xm=0,qol=null,qoldiq=0;const iz=Chaqnash.iz(.8,40);
 const c=K.ctl('#q1-ctl',[{k:'l',uz:'Arqon uzunligi',en:'Length of the rope',min:3,max:14,step:.5,v:10,u:'m'}],()=>bosh());
 const T=()=>2*pi*sqrt(c.l/g0);
 function bosh(){mode='';y=[0,0];x=v=tt=xm=yet=0;qol=null;iz.toza();ayt();cv.draw()}
 /* tezlaniş dasturi: ta vaqt tezlaniş, keyin bir tekis, keyin ta vaqt töxtaş */
 const dastur=(ta,vm)=>{const A=vm/ta,t2=D/vm;return{a:s=>s<ta?A:s<t2?0:s<t2+ta?-A:0,T:t2+ta}};
 function yur(m){bosh();mode=m;const T0=T(),vm=min(V,D/T0),d=m==='u'?dastur(T0,vm):dastur(min(1.4,.38*T0),V);a=d.a;yet=d.T;ayt();if(K.still){for(let s=0;s<yet+T0;s+=.01)qad(.01);cv.draw()}}
 K.btns('#q1-btn',[['Usta kranchi','Skilled operator',()=>yur('u')],['Şoşilib','In a hurry',()=>yur('s')],['Boşidan','Start again',bosh]]);
 const xM=()=>max(...[0,x]);
 function qad(h){const ax=mode==='q'?qolA():a(tt);if(ax!==qad.a){qad.a=ax}y=MX.rk4(S.kran.f({l:c.l,a:()=>ax}),0,y,h);v+=ax*h;x+=v*h;tt+=h;xm=max(xm,abs(y[0]));iz.qosh(tt,[x,x+c.l*sin(y[0]),-c.l*cos(y[0])]);
  const am=sqrt(y[0]**2+(y[1]*sqrt(c.l/g0))**2);if(mode!=='q'&&tt>yet&&yet){if(v!==0){v=0;qoldiq=c.l*sin(min(1.5,am));ayt()}}if(mode==='q'){qoldiq=c.l*sin(min(1.5,am))}}
 /* qöl bilan: aravaça siçqonçani quvadi, motor 0,8 m/s² dan, tezlik 3 m/s dan oşmaydi */
 const qolA=()=>{const d=max(0,min(D+4,qol))-x,w=Math.sign(d)*min(3,sqrt(2*.8*abs(d))*.92);return max(-.8,min(.8,(w-v)/.25))};
 function ayt(){const r=$('#q1-res'),w=$('#q1-why');if(!mode){r.textContent=t('Aravaçani surib köring yoki tugmani bosing','Drag the trolley, or press a button');w.textContent=t(`Arqon ${F(c.l,1)} m bölsa, yuk ${F(T(),1)} soniyada bir marta borib keladi. Bu vaqt yukning oğirligiga boğliq emas.`,`With a rope of ${F(c.l,1)} m the load swings there and back once in ${F(T(),1)} seconds. This time does not depend on the weight of the load.`);return}
  if(mode==='q'){r.innerHTML=t(`Aravaça: ${F(x,1)} m. Yukning çayqalişi: ±${F(qoldiq,2)} m`,`Trolley: ${F(x,1)} m. Swing of the load: ±${F(qoldiq,2)} m`);w.textContent=abs(x-D)<.6&&abs(v)<.1?qoldiq<.3?t('Ajoyib: yuk joyida va deyarli çayqalmayapti!','Excellent: the load is in place and hardly swings!'):t('Yetib keldingiz, lekin yuk hali çayqalyapti. Uni aravaça bilan quvib töxtatib köring.','You have arrived, but the load is still swinging. Try to chase it with the trolley.'):t('Belgilangan joyga (30 m) yetkazing va yukni tinçlantiring.','Bring it to the mark (30 m) and calm the load.');return}
  if(tt<=yet){r.textContent=t('Aravaça yölda…','The trolley is on its way…');w.textContent=mode==='u'?t(`Kranchi ${F(T(),1)} soniya davomida, yaʼni roppa-rosa bir tebraniş davomida bir tekis tezlaşadi. Töxtaşda ham şunday qiladi.`,`The operator accelerates evenly for ${F(T(),1)} seconds, exactly one swing of the load, and brakes in the same way.`):t('Tezlaniş qisqa va keskin.','The acceleration is short and sharp.');return}
  r.textContent=t(`Yetib keldi: ${F(yet,0)} s. Yuk ±${qoldiq<.05?'0':F(qoldiq,1)} m çayqalmoqda`,`Arrived in ${F(yet,0)} s. The load swings by ±${qoldiq<.05?'0':F(qoldiq,1)} m`);
  w.textContent=mode==='u'?t('Bir davr davomida özgarmas tezlaniş yukni bir marta oğdirib, yana tik holatga qaytaradi. Töxtaşda ham şu takrorlanadi. Sekinroq, lekin yukni darhol tuşiriş mumkin.','A constant acceleration that lasts one period tilts the load once and brings it back upright. The same happens while braking. Slower, but the load can be lowered at once.'):t('Vaqtdan yutdik, lekin yukni tuşirib bölmaydi: çayqaliş tinişini kutiş kerak. Endi “Usta kranchi” ni bosib köring.','We saved time, but the load cannot be lowered until the swing dies away. Now try the “Skilled operator”.')}
 let J={S:20,x0:40,y0:60};const quti=(g,X,Y,q)=>{g.fillStyle=`rgba(255,146,62,${q})`;const w=2.6*J.S,h=1.3*J.S;g.fillRect(X-w/2,Y,w,h)};
 const cv=K.canvas($('#q1'),(g,w,h)=>{const Sx=min((w-30)/(D+7),(h-84)/18.2);J={S:Sx,x0:(w-D*Sx)/2,y0:54};const X=u=>J.x0+u*Sx,Y=u=>J.y0-u*Sx,yer=Y(-18);
  AS.tayanch(g,X(-3),J.y0-9,X(D+3),J.y0-9,-1);line(g,[[X(D),J.y0+4],[X(D),yer-1.1*Sx]],{w:1.2,color:C.energy,dash:[5,7]});AS.tayanch(g,X(-3),yer,X(D+3),yer);text(g,'30 m',X(D),yer+22,{align:'center',size:16,color:C.energy,max:w});text(g,'0',X(0),yer+22,{align:'center',size:16,color:C.mut});/* yuk maşinasi */g.fillStyle=C.pot;g.fillRect(X(D)-2.2*Sx,yer-1.05*Sx,4.4*Sx,.45*Sx);g.fillRect(X(D)+2.4*Sx,yer-2.1*Sx,1.3*Sx,1.5*Sx);g.fillStyle=C.potl;for(const u of[-1.4,-.6,2.9]){g.beginPath();g.arc(X(D+u),yer-.4*Sx,.4*Sx,0,7);g.fill()}
  iz.chiz(g,(q,al)=>{Chaqnash.chiz(g,X(q[0]),J.y0,X(q[1]),Y(q[2]),.22*al,'w',1.1);Chaqnash.top(g,X(q[1]),Y(q[2]),max(4,.42*Sx),'o',.7*al)});
  const lx=X(x+c.l*sin(y[0])),ly=Y(-c.l*cos(y[0]));line(g,[[X(x),J.y0],[lx,ly]],{w:2,color:C.ink});g.fillStyle=C.potl;g.fillRect(X(x)-1.1*Sx,J.y0-9,2.2*Sx,13);quti(g,lx,ly+4,.9);Chaqnash.top(g,lx,ly,max(5,.5*Sx),'o');
  if(!mode)text(g,t('← suring →','← drag →'),X(x),J.y0+26,{align:'center',size:15,color:C.mut,max:w});if(mode&&!K.still)text(g,t(`${F(tt,1)} s (kinofilm ${TEZ} marta tez)`,`${F(tt,1)} s (film ${TEZ} times faster)`),w-12,22,{align:'right',size:14,color:C.mut})});
 AS.sur(cv,()=>[[J.x0+x*J.S,J.y0]],(i,px)=>{if(mode!=='q'){if(mode)bosh();mode='q';tt=0}qol=(px-J.x0)/J.S},null,60);
 let sek=0;K.loop(cv,dt=>{if(K.still&&mode!=='q')return;if(mode){let q=dt*(mode==='q'?1.6:TEZ);while(q>1e-9){const h=min(.01,q);qad(h);q-=h}sek+=dt;if(mode==='q'&&sek>.2){sek=0;ayt()}}cv.draw()});K.onLang(()=>{ayt();cv.draw()});bosh();if(!K.still)setTimeout(()=>{if(!mode)yur('s')},900);
})();

/* ===== 2-sahna: yuk va arava ===== */
(function(){
 let y=[2.6,0],tt=0,x0=2.6,ush=false,vmax=0;const iz=Chaqnash.iz(.07,34),XM=3.2;
 const c=K.ctl('#q2-ctl',[{k:'M',uz:'Osilgan yuk',en:'Hanging weight',min:1,max:50,step:1,v:10,u:'kg'},{k:'m',uz:'Arava',en:'Cart',min:1,max:50,step:1,v:20,u:'kg'},{k:'h',uz:'Ğaltak balandligi',en:'Height of the pulley',min:.5,max:2.2,step:.1,v:1.4,u:'m'}],()=>bosh());
 const p=()=>({m:c.m,M:c.M,h:c.h});
 function bosh(){y=[x0,0];tt=0;iz.toza();vmax=sqrt(2*c.M*g0*(hyp(x0,c.h)-c.h)/c.m);ayt();if(K.still){for(let i=0;i<60;i++)qad(.02)}cv.draw()}
 K.btns('#q2-btn',[['Qöyib yuboriş','Let go',()=>bosh()]]);
 let past=0;function qad(d){const a=y[0];y=MX.yur(S.arq.f(p()),0,y,d,.004);tt+=d;iz.qosh(tt,[y[0],hyp(y[0],c.h)]);if(a*y[0]<=0)past=.55}
 function ayt(){const f=sqrt(c.M*0+1);$('#q2-res').textContent=t(`Ğaltak ostida: arava ${F(vmax,1)} m/s, yuk 0 m/s`,`Under the pulley: cart ${F(vmax,1)} m/s, weight 0 m/s`);$('#q2-why').innerHTML=t(`Yuk ${F(hyp(x0,c.h)-c.h,2)} m pastga tuşib bergan energiyaning hammasi şu onda aravaga ötgan böladi. Butun sistemani bitta son boşqaradi: aravaning joyi ${K.it('x')}. U maʼlum bölsa, yukning joyi ham, ikkala tezlik ham maʼlum.`,`At that moment all the energy given by the weight as it sank ${F(hyp(x0,c.h)-c.h,2)} m has gone into the cart. One number governs the whole system: the position ${K.it('x')} of the cart. Once it is known, so are the position of the weight and both velocities.`)}
 let J={S:90};const cv=K.canvas($('#q2'),(g,w,h)=>{const Sx=min((w-40)/(2*XM+1.5),(h-70)/3.25),cx=w/2-Sx*.45,yp=h-46-1.05*Sx,X=u=>cx+u*Sx,Yg=yp-c.h*Sx;J={S:Sx,cx,yp};
  const xw=X(XM+.72),L0=hyp(XM,c.h)+.25,Yw=r=>Yg+(L0-r)*Sx; /* yukning joyi */
  AS.tayanch(g,X(-XM-.35),yp+.18*Sx,X(XM+.35),yp+.18*Sx);
  line(g,[[X(0),Yg-14],[X(0),12]],{w:3,color:C.pot});line(g,[[xw-.1*Sx,Yg-14],[xw-.1*Sx,12]],{w:3,color:C.pot});
  iz.chiz(g,(q,a)=>{Chaqnash.chiz(g,X(0),Yg,X(q[0]),yp,.22*a,'w',1.1);Chaqnash.top(g,X(q[0]),yp,.13*Sx,'o',.75*a);Chaqnash.top(g,xw,Yw(q[1]),.13*Sx,'y',.6*a)});
  const r=hyp(y[0],c.h);line(g,[[X(y[0]),yp],[X(0),Yg-9]],{w:1.8,color:C.ink});line(g,[[X(0),Yg-9],[xw-9,Yg-9]],{w:1.8,color:C.ink});line(g,[[xw,Yg],[xw,Yw(r)]],{w:1.8,color:C.ink});for(const u of[X(0),xw-9]){g.beginPath();g.arc(u,Yg,9,0,7);g.fillStyle=C.bg;g.fill();g.lineWidth=2.5;g.strokeStyle=C.potl;g.stroke()}
  g.fillStyle=C.potl;g.fillRect(X(y[0])-.32*Sx,yp-.02*Sx,.64*Sx,.12*Sx);for(const s of[-1,1]){g.beginPath();g.arc(X(y[0])+s*.2*Sx,yp+.12*Sx,.06*Sx,0,7);g.fillStyle=C.ink;g.fill()}Chaqnash.top(g,X(y[0]),yp,.15*Sx,'o');Chaqnash.top(g,xw,Yw(r),.09*Sx*(1+c.M/50),'y');
  const v=y[1],vw=S.arq.vM(p(),y);if(abs(v)>.15)arrow(g,X(y[0])+Math.sign(v)*.36*Sx,yp-.02*Sx,X(y[0])+Math.sign(v)*.36*Sx+v*.13*Sx,yp-.02*Sx,{color:C.wave,w:2.4});if(abs(vw)>.15)arrow(g,xw-.26*Sx,Yw(r),xw-.26*Sx,Yw(r)+vw*.13*Sx,{color:C.energy,w:2.4});
  if(past>0)text(g,t('yuk qimirlamayapti','the weight is at rest'),xw-.3*Sx,Yw(r)+5,{align:'right',size:15,color:C.energy});
  if(ush)text(g,'*x* = '+F(y[0],1)+' m',X(y[0]),yp-.3*Sx,{align:'center',size:16,max:w})});
 AS.sur(cv,()=>[[J.cx+y[0]*J.S,J.yp]],(i,px)=>{ush=true;x0=max(-XM,min(XM,(px-J.cx)/J.S));if(abs(x0)<.15)x0=.15*(x0<0?-1:1);y=[x0,0];iz.toza();vmax=sqrt(2*c.M*g0*(hyp(x0,c.h)-c.h)/c.m);ayt();cv.draw()},()=>{ush=false;tt=0;if(K.still)bosh()},50);
 K.loop(cv,dt=>{if(K.still)return;past-=dt;if(!ush)qad(dt*.6);cv.draw()});K.onLang(()=>{ayt();cv.draw()});bosh();
})();

/* ===== 3-sahna: narvon ===== */
(function(){
 const L=4,m=12,TEZ=.25;let s=0,y,hol='tur',tt=0,ts=0,cel=0,h0=0,natija=null;const iz=Chaqnash.iz(.055,40),izc=Chaqnash.iz(.055,40);
 const c=K.ctl('#q3-ctl',[{k:'b',uz:'Pol bilan burçak',en:'Angle with the floor',min:45,max:80,step:1,v:60,u:'°'},{k:'M',uz:'Odamning massasi',en:'Mass of the person',min:40,max:120,step:1,v:75,u:'kg'},{k:'mu',uz:'Poldagi işqalaniş koeffitsiyenti',en:'Friction coefficient of the floor',min:.1,max:.8,step:.01,v:.4,u:''}],()=>bosh());
 const p=()=>({m,M:c.M,s,l:L}),SM=.92,f0=()=>(90-c.b)*RAD;
 /* sirpaniş boşlanadigan balandlik ulişi */
 const chek=()=>{const T=Math.tan(f0());return(c.mu*(m+c.M)/T-m/2)/c.M};
 function bosh(){s=0;y=[f0(),0];hol='tur';tt=ts=0;natija=null;iz.toza();izc.toza();ayt();cv.draw()}
 K.btns('#q3-btn',[['Yuqoriga çiqiş','Climb',()=>{bosh();hol='chiq';if(K.still){while(hol==='chiq')qad(.02);while(hol==='tush')qad(.005)}ayt();cv.draw()}],['Boşidan','Start again',bosh]]);
 function qad(d){if(hol==='chiq'){s+=.42*d/L*1.6;if(!S.odam.tur(p(),y[0],c.mu)){hol='tush';tt=0;h0=s*L*cos(y[0]);ayt()}else if(s>=SM){s=SM;hol='tepa';ayt()}}
  else if(hol==='tush'){const q=MX.yur(S.odam.f(p()),0,y,d,.001);tt+=d;if(q[0]>=pi/2){y=[pi/2,q[1]];hol='yer';natija={t:tt,v:s*L*q[1]};ayt()}else y=q;iz.qosh(tt,[y[0],s]);cel=min(h0,g0*tt*tt/2);if(cel<h0)izc.qosh(tt,h0-cel)}}
 function ayt(){const r=$('#q3-res'),w=$('#q3-why'),k=chek(),hk=k*L*sin(c.b*RAD);if(hol==='tur'||hol==='chiq'){r.textContent=k>=SM?t('Bu narvon odamni tepagaça kötaradi','This ladder will hold the person all the way up'):k<=0?t('Bu narvonga çiqib bölmaydi','This ladder cannot be climbed at all'):t(`Odam ${F(hk,1)} m balandlikka çiqqanda narvon sirpanadi`,`The ladder slips when the person is ${F(hk,1)} m up`);w.textContent=t('Odam qança tepada bölsa, narvonni şunça kuçli yonga surmoqçi böladi. Poldagi işqalaniş esa çegaralangan.','The higher the person stands, the harder the ladder pushes sideways, while friction on the floor has a limit.')}
  else if(hol==='tepa'){r.textContent=t('Odam tepaga çiqdi, narvon joyida','The person is at the top and the ladder holds');w.textContent=t('Burçakni kamaytiring yoki polni sirpançiqroq qiling: qayerda xavf boşlanişini topasiz.','Lower the angle or make the floor more slippery to find where the danger begins.')}
  else if(hol==='tush'){r.textContent=t('Narvon ketdi!','The ladder goes!');w.textContent=t('Şu onda odamning qölidan çelak ham tuşib ketdi. Qaysi biri avval yerga yetadi?','At the same moment a bucket falls from the person’s hand. Which reaches the ground first?')}
  else{const tc=sqrt(2*h0/g0);r.textContent=t(`Odam ${F(natija.t,2)} s da yerga tuşdi, tezligi ${F(natija.v*3.6,0)} km/soat`,`The person hit the ground after ${F(natija.t,2)} s at ${F(natija.v*3.6,0)} km/h`);w.textContent=t(`Çelakka ${F(tc,2)} s yetdi, tezligi ${F(sqrt(2*g0*h0)*3.6,0)} km/soat edi. Narvonda qoliş zarbani deyarli yumşatmaydi.`,`The bucket needed ${F(tc,2)} s and landed at ${F(sqrt(2*g0*h0)*3.6,0)} km/h. Holding on to the ladder hardly softens the blow.`)}}
 const cv=K.canvas($('#q3'),(g,w,h)=>{const Sx=min((w-60)/(L*1.12+.6),(h-60)/(L*1.04+.5)),ox=(w-Sx*(L+.2))/2,oy=h-38,X=u=>ox+u*Sx,Y=u=>oy-u*Sx,qk=f=>1-.65*max(0,(f-f0())/(pi/2-f0()))**2,od=(f,q)=>[X((1-q)*L*sin(f)),Y(q*L*cos(f))],nar=f=>[[X(0),Y(L*cos(f))],[X(L*sin(f)),Y(0)]];
  AS.tayanch(g,X(0)-3,oy+3,X(0)-3,12,-1);AS.tayanch(g,X(0)-3,oy+3,min(w-8,X(L+.5)),oy+3);
  iz.chiz(g,(q,a)=>{const n=nar(q[0]),o=od(q[0],q[1]);Chaqnash.chiz(g,...n[0],...n[1],.32*a,'w',1.6);Chaqnash.top(g,o[0],o[1]-.93*1.62*Sx*qk(q[0]),.12*Sx,'o',.8*a)});
  izc.chiz(g,(q,a)=>Chaqnash.top(g,X((1-s)*L*sin(f0())+.55),Y(q),.075*Sx,'y',.7*a));
  const n=nar(y[0]),o=od(y[0],s),yer=hol==='yer';for(const k of[-1,1]){const dx=k*3.2*cos(y[0]),dy=k*3.2*sin(y[0]);line(g,[[n[0][0]+dx,n[0][1]-dy],[n[1][0]+dx,n[1][1]-dy]],{w:2,color:C.ink})}
  for(let i=1;i<14;i++){const u=i/14,x=n[1][0]+(n[0][0]-n[1][0])*u,z=n[1][1]+(n[0][1]-n[1][1])*u,dx=3.2*cos(y[0]),dy=3.2*sin(y[0]);line(g,[[x-dx,z+dy],[x+dx,z-dy]],{w:1.4,color:C.potl})}
  /* odam: tik turgan çizma, boşida çiroq */
  {const H=1.62*Sx,k=qk(y[0]),X0=o[0],Y0=o[1];const q=a=>Y0-a*H*k;line(g,[[X0,q(0)],[X0+.05*Sx,q(.27)],[X0+.02*Sx,q(.5)],[X0+.02*Sx,q(.84)]],{w:max(3,.085*Sx),color:C.potl});line(g,[[X0+.02*Sx,q(.78)],[X0-.2*Sx*k,q(.66)]],{w:max(2,.055*Sx),color:C.potl});Chaqnash.top(g,X0+.02*Sx,q(.93),.12*Sx,'o')}
  if(hol==='tush'||yer)Chaqnash.top(g,X((1-s)*L*sin(f0())+.55),Y(max(.06,h0-(yer?h0:cel))),.09*Sx,'y');
  if(hol==='tur'||hol==='chiq'){const f=y[0],r=.62*Sx,p0=[];for(let i=0;i<=16;i++){const a=pi-(pi/2-f)*i/16;p0.push([X(L*sin(f))+r*cos(a),Y(0)-r*sin(a)])}line(g,p0,{w:1.5,color:C.mut});text(g,F(c.b,0)+'°',X(L*sin(f))-r-8,Y(0)-12,{align:'right',size:15,color:C.mut});
   const k=chek();if(k>0&&k<SM){const q=od(f,k);line(g,[[q[0]+12,q[1]],[min(w-6,q[0]+1.05*Sx),q[1]]],{w:1.4,color:C.violet,dash:[5,5]});text(g,t('xavf çegarasi','danger line'),min(w-6,q[0]+1.1*Sx),q[1]-7,{align:'right',size:15,color:C.violet})}}});
 K.loop(cv,dt=>{if(K.still)return;if(hol==='chiq')qad(dt);else if(hol==='tush')qad(dt*TEZ);else return;cv.draw()});K.onLang(()=>{ayt();cv.draw()});bosh();
})();
})();
