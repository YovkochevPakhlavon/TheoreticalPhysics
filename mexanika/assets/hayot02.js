/* 2-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F,G,C,text,line,arrow,dot}=K,{sin,cos,sqrt,PI:pi,abs,min,max,hypot:hyp}=Math,g0=MX.g0,RAD=pi/180;

/* ===== 1-sahna: şamolparrak ===== */
(function(){
 let f=.4,q=.92,muz=null,ush=false;const TEZ=1,H=1.35;/* minora balandligi, R birligida */const iz=Chaqnash.iz(.09,26),im=Chaqnash.iz(.25,60);
 const c=K.ctl('#q1-ctl',[{k:'n',uz:'Aylanişlar soni',en:'Rotation rate',min:2,max:25,step:.5,v:13,u:['marta/min','rpm']},{k:'R',uz:'Parrak uzunligi',en:'Length of a blade',min:10,max:110,step:1,v:60,u:'m'}],()=>{muz=null;iz.toza();ayt();cv.draw()});
 const w=()=>c.n*2*pi/60;
 K.btns('#q1-btn',[['Parrakdan muz uzildi','Ice breaks off the blade',()=>{const r=q*c.R,v=w()*r;muz={x:r*cos(f),y:r*sin(f),u:v*sin(f),v:-v*cos(f),t:0,r};im.toza();if(K.still){for(let i=0;i<3000&&!muz.yer;i++)uch(.01)}ayt();cv.draw()}],['Tozalaş','Clear',()=>{muz=null;ayt();cv.draw()}]]);
 /* parrak soat strelkasi böyiça aylanadi */
 function uch(d){if(!muz||muz.yer)return;im.qosh(muz.t,[muz.x,muz.y]);muz.x+=muz.u*d;muz.y+=muz.v*d-g0*d*d/2;muz.v-=g0*d;muz.t+=d;if(muz.y<=-H*c.R){muz.y=-H*c.R;muz.yer=true;ayt()}}
 function ayt(){const r=q*c.R,v=w()*r,a=w()*w()*r;$('#q1-res').textContent=t(`Belgilangan nuqta: ${F(v*3.6,0)} km/soat, tezlanişi ${F(a/g0,1)} g`,`The marked point: ${F(v*3.6,0)} km/h, acceleration ${F(a/g0,1)} g`);
  $('#q1-why').textContent=muz?muz.yer?t(`Muz ${F(abs(muz.x),0)} m nariga tuşdi. U uzilgan onda markazdan qoçmadi: aylanaga urinma böylab, oxirgi tezligi yönalişida ketdi.`,`The ice landed ${F(abs(muz.x),0)} m away. When it broke off it did not fly away from the centre: it left along the tangent, in the direction of its last velocity.`):t('Muz uçmoqda: endi uni faqat oğirlik kuçi boşqaradi.','The ice is flying: now only gravity acts on it.'):t(`Uzoqdan parrak sekin aylanayotgandek, lekin uning uçi ${F(w()*c.R*3.6,0)} km/soat tezlikda. Bir marta aylanişga hamma nuqta bir xil vaqt sarflaydi, uçidagi nuqta esa eng uzun yölni bosadi.`,`From far away the blades seem to turn slowly, but their tips move at ${F(w()*c.R*3.6,0)} km/h. Every point takes the same time for one turn, and the one at the tip has the longest way to go.`)}
 let J={};const cv=K.canvas($('#q1'),(g,w0,h)=>{const uz=muz?max(1.1,abs(muz.x)/c.R+.25,muz.yer?abs(muz.x)/c.R+.25:0):1.1,yu=muz?max(1.06,muz.top||0):1.06;if(muz)muz.top=max(muz.top||0,muz.y/c.R+.08);
  J.k=(J.k||1)+((min((h-46)/(H+yu),(w0-30)/(2*uz))/((h-46)/(H+1.06)))-(J.k||1))*(K.still?1:.06);const S=(h-46)/(H+1.06)*J.k,cx=w0/2,cy=h-26-H*S,X=u=>cx+u*S,Y=u=>cy-u*S;J.S=S;J.cx=cx;J.cy=cy;
  AS.tayanch(g,0,h-26,w0,h-26);g.fillStyle=C.pot;g.beginPath();g.moveTo(cx-.028*S,cy);g.lineTo(cx+.028*S,cy);g.lineTo(cx+.055*S,h-26);g.lineTo(cx-.055*S,h-26);g.fill();
  /* uylar masştab uçun */const m=S/c.R;for(const s of[-1.05,.8]){const x=X(s),a=10*m,b=8*m;g.fillStyle=C.pot;g.fillRect(x,h-26-b,a,b);g.beginPath();g.moveTo(x-2*m,h-26-b);g.lineTo(x+a/2,h-26-b-5*m);g.lineTo(x+a+2*m,h-26-b);g.fill()}
  iz.chiz(g,(k,al)=>{for(let j=0;j<3;j++){const a=k[0]+j*2*pi/3;Chaqnash.chiz(g,cx,cy,X(cos(a)),Y(sin(a)),.1*al,'w',1.4)}Chaqnash.top(g,X(q*cos(k[0])),Y(q*sin(k[0])),max(4,.028*S),'o',.8*al)});
  for(let j=0;j<3;j++){const a=f+j*2*pi/3,n=[-sin(a),cos(a)],P=(r,d)=>[X(r*cos(a)+d*n[0]),Y(r*sin(a)+d*n[1])];g.beginPath();[[0,.02],[.22,.045],[1,.004],[1,-.004],[.2,-.02],[0,-.02]].forEach((p,i)=>i?g.lineTo(...P(...p)):g.moveTo(...P(...p)));g.fillStyle=C.potl;g.fill()}
  dot(g,cx,cy,C.ink,max(4,.03*S));const bx=X(q*cos(f)),by=Y(q*sin(f)),vv=min(.62,w()*q*c.R/260)*S,aa=min(.5,w()**2*q*c.R/260)*S;arrow(g,bx,by,bx-aa*cos(f),by+aa*sin(f),{color:C.energy,w:2.6});arrow(g,bx,by,bx+vv*sin(f),by+vv*cos(f),{color:C.ink,w:2.8});Chaqnash.top(g,bx,by,max(6,.035*S),'o');
  if(muz){im.chiz(g,(k,al)=>Chaqnash.top(g,X(k[0]/c.R),Y(k[1]/c.R),max(3,.02*S),'y',al));Chaqnash.top(g,X(muz.x/c.R),Y(muz.y/c.R),max(5,.028*S),'y');if(muz.yer)text(g,F(abs(muz.x),0)+' m',X(muz.x/c.R),h-44,{align:'center',size:16,color:C.energy,max:w0})}
  AS.masstab(g,16,h-6,m)});
 AS.sur(cv,()=>[[J.cx+q*cos(f)*J.S,J.cy-q*sin(f)*J.S]],(i,x,y)=>{ush=true;const u=(x-J.cx)/J.S,v=(J.cy-y)/J.S;q=max(.12,min(1,hyp(u,v)));f=Math.atan2(v,u);iz.toza();ayt();cv.draw()},()=>{ush=false},40);
 let tt=0;K.loop(cv,dt=>{if(K.still)return;if(!ush){f-=w()*dt*TEZ;tt+=dt;iz.T=.18/max(.3,w());iz.qosh(tt,[f])}for(let d=dt*1.6;d>1e-9;d-=.01)uch(min(.01,d));cv.draw()});K.onLang(()=>{ayt();cv.draw()});ayt();
})();

/* ===== 2-sahna: burilişdagi maşina ===== */
(function(){
 const L1=60,MU={q:.75,h:.4,m:.12};let yol='q',s=0,y=null,sir=null,vx=0,hol=0;const iz=Chaqnash.iz(.6,30);
 const c=K.ctl('#q2-ctl',[{k:'v',uz:'Tezlik',en:'Speed',min:10,max:140,step:1,v:50,u:['km/soat','km/h']},{k:'R',uz:'Buriliş radiusi',en:'Radius of the bend',min:15,max:120,step:1,v:50,u:'m'}],()=>bosh());
 K.seg('#q2-s',[['q','Quruq yöl','Dry road'],['h','Höl yöl','Wet road'],['m','Muz','Ice']],'q',v=>{yol=v;bosh()});
 const V=()=>c.v/3.6,A=()=>V()**2/c.R,am=()=>MU[yol]*g0,Lq=()=>c.R*pi/2;
 /* yöl markazi: L1 töğri, 90° yoy (çapga), L1 töğri */
 const joy=u=>u<L1?[u-L1,0,0]:u<L1+Lq()?[c.R*sin((u-L1)/c.R),c.R*(1-cos((u-L1)/c.R)),(u-L1)/c.R]:[c.R,c.R+u-L1-Lq(),pi/2];
 function bosh(){s=0;sir=null;hol=0;iz.toza();tt=0;if(K.still)for(let i=0;i<900&&hol<1;i++)qad(.02);ayt();cv.draw()}
 let tt=0;function qad(d){if(hol>=1){hol+=d;if(hol>2.4)bosh();return}tt+=d;if(!sir){s+=V()*d;if(s>L1&&s<L1+Lq()&&A()>am()){const p=joy(s);sir={x:p[0],y:p[1],a:p[2],v:V()}}else if(s>2*L1+Lq())hol=1}else{sir.v-=am()*d;if(sir.v<=0||hyp(sir.x,sir.y)>95+c.R){sir.v=0;hol=1}sir.x+=sir.v*cos(sir.a)*d;sir.y+=sir.v*sin(sir.a)*d}const p=sir?[sir.x,sir.y,sir.a]:joy(s);iz.qosh(tt,p)}
 function ayt(){const a=A(),vm=sqrt(am()*c.R)*3.6,ok=a<=am();$('#q2-res').textContent=ok?t(`Burilişda tezlaniş ${F(a/g0,2)} g, maşina yölda qoladi`,`Acceleration in the bend ${F(a/g0,2)} g, the car stays on the road`):t(`Kerakli tezlaniş ${F(a/g0,2)} g, şinalar esa köpi bilan ${F(MU[yol],2)} g bera oladi`,`The bend needs ${F(a/g0,2)} g, but the tyres can give at most ${F(MU[yol],2)} g`);
  $('#q2-why').textContent=t(`Bu yölda şu burilişning çegara tezligi ${F(vm,0)} km/soat. `,`On this road the limiting speed for this bend is ${F(vm,0)} km/h. `)+(ok?t('Spidometr qimirlamayapti, lekin tezlaniş bor: tezlikning yönalişi özgarmoqda. Tezlikni ikki marta oşirsangiz, u tört marta ortadi.','The speedometer does not move, yet there is an acceleration: the direction of the velocity is changing. Double the speed and it grows fourfold.'):t('Yetarli kuç bölmasa, maşina “taşqariga otilmaydi”, oldingi yönalişida ketaveradi.','Without enough force the car is not “thrown outwards”: it simply goes on in its previous direction.'))}
 const cv=K.canvas($('#q2'),(g,w,h)=>{const R=c.R,wy=7,xa=-L1-4,xb=R+62,ya=-14,yb=R+L1*.62,S=min((w-10)/(xb-xa),(h-10)/(yb-ya)),x0=w/2-S*(xa+xb)/2,y0=h/2+S*(ya+yb)/2,X=u=>x0+u*S,Y=u=>y0-u*S;
  const yl=(d,wd,cl,ds)=>{const q=[];for(let i=0;i<=80;i++){const p=joy((2*L1+Lq()+80)*i/80-30);q.push([X(p[0]+d*sin(p[2])),Y(p[1]-d*cos(p[2]))])}line(g,q,{w:wd,color:cl,dash:ds})};g.lineJoin='round';yl(0,2*wy*S,yol==='m'?'#2c424c':C.pot);yl(0,1.6,C.potl,[10,12]);
  g.fillStyle=C.green;g.globalAlpha=.5;for(let k=0;k<22;k++){const a=k*137.5%360*RAD,r=R*.12+((k*53)%97)/97*(R*.62-wy);if(r<0)continue;const px=-0+r*cos(a),py=R+r*sin(a);if(hyp(px,py-R)<R-wy-3){g.beginPath();g.arc(X(px),Y(py),2.2*S,0,7);g.fill()}}g.globalAlpha=1;
  dot(g,X(0),Y(R),C.potl,3);
  const mas=(p,al,cl)=>{g.save();g.translate(X(p[0]),Y(p[1]));g.rotate(-p[2]);g.globalAlpha=al;g.fillStyle=cl;const q=max(S*1.25,3.6);g.beginPath();g.roundRect(-2.2*q,-.95*q,4.4*q,1.9*q,.6*q);g.fill();if(al===1){g.fillStyle=C.bg;g.fillRect(.35*q,-.75*q,.75*q,1.5*q);g.fillRect(-1.45*q,-.7*q,.5*q,1.4*q)}g.restore()};
  g.save();g.globalCompositeOperation='lighter';iz.chiz(g,(p,al)=>mas(p,.4*al,'#ff923e'));g.restore();
  const p=sir?[sir.x,sir.y,sir.a]:joy(s);mas(p,1,C.wave);const px=X(p[0]),py=Y(p[1]),v=sir?sir.v:V();if(v>.2)arrow(g,px,py,px+v*1.1*S*cos(p[2]),py-v*1.1*S*sin(p[2]),{color:C.ink,w:2.2});
  if(sir&&sir.v>0)arrow(g,px,py,px-am()*3*S*cos(p[2]),py+am()*3*S*sin(p[2]),{color:C.energy,w:2.8});else if(!sir&&s>L1&&s<L1+Lq())arrow(g,px,py,px-A()*3*S*sin(p[2]),py-A()*3*S*cos(p[2]),{color:C.energy,w:2.8});
  AS.masstab(g,16,h-10,S)});
 K.loop(cv,dt=>{if(K.still)return;for(let d=dt*1.3;d>1e-9;d-=.02)qad(min(.02,d));cv.draw()});K.onLang(()=>{ayt();cv.draw()});bosh();
})();

/* ===== 3-sahna: teng vaqtda teng yuza ===== */
(function(){
 const J1={yer:{e:.0167,a:1,T:1,n:12,uz:'Yer',en:'The Earth'},mer:{e:.2056,a:.3871,T:.2408,n:12,uz:'Merkuriy',en:'Mercury'},gal:{e:.9671,a:17.83,T:75.3,n:14,uz:'Galley kometasi',en:'Halley’s comet'}};let jj='yer',M=0,film=1;
 K.seg('#q3-s',[['yer','Yer','Earth'],['mer','Merkuriy','Mercury'],['gal','Galley kometasi','Halley’s comet']],'yer',v=>{jj=v;M=0;ayt();cv.draw()});
 const P=(o,M)=>{const E=MX.kep(o.e,M),b=sqrt(1-o.e*o.e);return[cos(E)-o.e,b*sin(E),1-o.e*cos(E)]},vv=(o,r)=>29.785*sqrt((2/r-1)/o.a);/* km/s, r — a birligida */
 function ayt(){const o=J1[jj],v1=vv(o,1-o.e),v2=vv(o,1+o.e);$('#q3-res').textContent=t(`Quyoşga eng yaqin joyda ${F(v1,1)} km/s, eng uzoqda ${F(v2,v2<2?2:1)} km/s`,`Nearest to the Sun ${F(v1,1)} km/s, farthest from it ${F(v2,v2<2?2:1)} km/s`);
  $('#q3-why').textContent=jj==='yer'?t('Har bir bölak bir oyga teng. Yer Quyoşga yanvar boşida eng yaqin keladi va eng tez yuradi, şuning uçun şimoliy yarimşarda qiş yozdan taxminan 5 kun qisqa.','Each slice is one month. The Earth is nearest to the Sun and moves fastest in early January, so in the northern hemisphere winter is about 5 days shorter than summer.'):jj==='mer'?t('Bölaklarning şakli har xil: yaqinda kalta va keng, uzoqda uzun va ingiçka. Yuzasi esa bir xil.','The slices differ in shape: short and wide when near, long and thin when far. Yet their areas are equal.'):t('Kometa 75 yillik umrining köp qismini uzoqda, sekin ötkazadi va Quyoş yonidan bir neça oyda ötib ketadi. Har bölak 5,4 yil.','The comet spends most of its 75 years far away and slow, and passes near the Sun in a few months. Each slice is 5.4 years.')}
 const cv=K.canvas($('#q3'),(g,w,h)=>{const o=J1[jj],b=sqrt(1-o.e*o.e),S=min((w-40)/2.06,(h-56)/(2*b+.06),420),cx=w/2+o.e*S,cy=h/2,X=u=>cx+u*S,Y=u=>cy-u*S,n=o.n,m=M/(2*pi)*n;
  for(let k=0;k<n;k++){const q=Math.floor(m)-k,f=k===0?m-Math.floor(m):1;if(m<n&&q<0)break;const a=((q%n)+n)%n;g.beginPath();g.moveTo(cx,cy);for(let i=0;i<=30;i++){const p=P(o,(a+f*i/30)*2*pi/n);g.lineTo(X(p[0]),Y(p[1]))}g.closePath();g.fillStyle=a%2?'rgba(94,214,205,.34)':'rgba(255,146,62,.26)';g.fill()}
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n*6;i++){const p=P(o,i*2*pi/(n*6));Chaqnash.top(g,X(p[0]),Y(p[1]),i%6?2.6:4.5,'o',i%6?.45:.8)}g.restore();
  const rg=g.createRadialGradient(cx,cy,0,cx,cy,26);rg.addColorStop(0,'#fff6d8');rg.addColorStop(.35,'#ffd27a');rg.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=rg;g.beginPath();g.arc(cx,cy,26,0,7);g.fill();
  const p=P(o,M);line(g,[[cx,cy],[X(p[0]),Y(p[1])]],{w:1.6,color:C.ink});Chaqnash.top(g,X(p[0]),Y(p[1]),jj==='gal'?6:9,'y');
  const right=p[0]<-.2;text(g,F(vv(o,p[2]),1)+' km/s',X(p[0])+(right?-14:14),Y(p[1])+(p[1]>0?-12:22),{size:16,align:right?'right':'left',color:C.energy,max:w});
  if(jj==='yer'){text(g,t('yanvar','January'),X(1-o.e)-16,cy+5,{align:'right',size:14,color:C.mut});text(g,t('iyul','July'),X(-1-o.e)+16,cy+5,{size:14,color:C.mut})}});
 K.loop(cv,dt=>{if(K.still)return;M+=dt*2*pi/14;if(M>4*pi)M-=2*pi;cv.draw()});if(K.still)M=2*pi*1.15;K.onLang(()=>{ayt();cv.draw()});ayt();cv.draw();
})();
})();
