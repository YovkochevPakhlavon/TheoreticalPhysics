/* 15-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F,G,C,text,line,arrow,dot}=K,{sin,cos,sqrt,PI:pi,abs,min,max,hypot:hyp,atan2,exp,floor}=Math,g0=MX.g0;
const chiz=(g,P,w,c)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.lineWidth=w;g.strokeStyle=c;g.lineCap='round';g.lineJoin='round';g.stroke();g.lineCap='butt'};
/* tik turgan yoki suzayotgan odam: (x,y) oyoq orasi, H böyi, s — qöl-oyoq yoyilişi */
const odam=(g,x,y,H,c,s=0)=>{const w=max(3,H*.075),hp=y-H*.47,sh=y-H*.8;chiz(g,[[x-H*(.07+.1*s),y-H*.03*s],[x,hp],[x+H*(.07+.1*s),y-H*.03*s]],w,c);chiz(g,[[x,hp],[x,sh]],w*1.25,c);chiz(g,[[x-H*(.13+.14*s),y-H*(.5+.22*s)],[x,sh],[x+H*(.13+.14*s),y-H*(.5+.22*s)]],w*.85,c);g.beginPath();g.arc(x,y-H*.92,H*.085,0,7);g.fillStyle=c;g.fill()};

/* ===== 1-sahna: kosmosdagi tarozi ===== */
(function(){
 const JY={y:[9.81,'Yer','Earth'],o:[1.62,'Oy','The Moon'],k:[0,'Kosmik stansiya','Space station']};let joy='k',tt=0,osh=0,yu=false,OT=[];
 const c=K.ctl('#q1-ctl',[{k:'m',uz:'Kosmonavtning massasi',en:'Mass of the astronaut',min:40,max:120,step:1,v:72,u:'kg'},{k:'k',uz:'Kursi prujinasining bikrligi',en:'Stiffness of the chair spring',min:200,max:2000,step:10,v:600,u:'N/m'}],()=>{if(yu)turt();else hamma()});
 const T=()=>2*pi*sqrt(c.m/c.k),w=()=>sqrt(c.k/c.m);
 const turt=()=>{yu=true;tt=0;OT=[];hamma()};
 K.seg('#q1-s',Object.keys(JY).map(k=>[k,JY[k][1],JY[k][2]]),joy,v=>{joy=v;hamma()});K.btns('#q1-btn',[['Kursini turt','Push the chair',turt],['Yengil odam','A light person',()=>{c.set({m:48});turt()}],['Oğir odam','A heavy person',()=>{c.set({m:110});turt()}]]);
 const cv=K.canvas($('#q1'),(g,W,H)=>{const tor=W<620,w1=tor?W:W*.36,h1=tor?H*.46:H,G0=JY[joy][0],og=c.m*G0/9.81,x0=w1/2,yb=h1-(tor?26:44),hO=min(h1*(tor?.44:.56),230);
  /* oddiy tarozi */const siq=min(26,26*og/120),yp=yb-44+siq;AS.tayanch(g,x0-70,yb,x0+70,yb,-1);for(const s of[-1,1])AS.prujina(g,x0+s*34,yb,x0+s*34,yp,4,8,{color:C.potl});g.fillStyle='#5d7078';g.fillRect(x0-58,yp-9,116,9);
  const uch=G0?0:18+8*sin(tt*.9);odam(g,x0,yp-9-uch,hO,C.ink,G0?0:1);text(g,F(og,1)+' kg',x0+(tor?92:88),yp-10,{size:22,color:G0?C.pass:C.wave,max:w1});text(g,t('oddiy tarozi','ordinary scale'),x0,yb+24,{align:'center',size:15,color:C.mut});
  if(tor)line(g,[[14,h1+6],[W-14,h1+6]],{w:1,color:C.line});else line(g,[[w1,18],[w1,H-18]],{w:1,color:C.line});
  /* prujinali kursi */const ox=tor?0:w1,oy=tor?h1:0,ow=W-ox,oh=H-oy,y1=oy+oh*(tor?.62:.6),xm=ox+ow*.5,kS=tor?1.15:1.75,A=min(110,ow*.15),x=yu?A*cos(w()*tt):0,xd=ox+(tor?14:34),xc=xm+x;g.strokeStyle=C.potl;AS.tayanch(g,xd,y1-46*kS,xd,y1+34*kS,1);line(g,[[xd,y1+34*kS],[ox+ow-24,y1+34*kS]],{w:2,color:C.line});AS.prujina(g,xd,y1,xc-32*kS,y1,11,11*kS,{color:C.wave,w:3});
  /* oldingi holatlar */if(yu)for(let k=1;k<=16;k++){const u=tt-k*.09;if(u<0)break;Chaqnash.top(g,xm+A*cos(w()*u),y1-78*kS,5.5,'o',.75*(1-k/17))}
  g.save();g.translate(xc,y1);g.scale(kS,kS);g.translate(-xc,-y1);chiz(g,[[xc-30,y1-44],[xc-30,y1+14],[xc+22,y1+14]],6,'#7c929b');for(const s of[-22,14])Chaqnash.top(g,xc+s,y1+25,8,'s');const u=C.ink;chiz(g,[[xc-20,y1+4],[xc+16,y1+4],[xc+24,y1+28]],9,u);chiz(g,[[xc-20,y1+4],[xc-20,y1-42]],11,u);chiz(g,[[xc-20,y1-34],[xc+2,y1-12],[xc+14,y1-14]],7,u);Chaqnash.top(g,xc-20,y1-60,13,'w');g.restore();
  line(g,[[xm,y1+38*kS],[xm,y1+38*kS+12]],{w:1.5,color:C.mut});
  /* sekundomer */const sx=ox+ow-(tor?52:74),sy=oy+(tor?46:72),R=tor?30:42;g.beginPath();g.arc(sx,sy,R,0,7);g.fillStyle='#0a1216';g.fill();g.strokeStyle=C.potl;g.lineWidth=2.5;g.stroke();for(let i=0;i<12;i++){const a=i*pi/6;line(g,[[sx+R*.8*sin(a),sy-R*.8*cos(a)],[sx+R*.92*sin(a),sy-R*.92*cos(a)]],{w:1.5,color:C.mut})}const n=yu?floor(tt/T()):0,s=yu?tt:0;line(g,[[sx,sy],[sx+R*.72*sin(s*pi/5),sy-R*.72*cos(s*pi/5)]],{w:2.4,color:C.wave});
  if(yu)text(g,t(`${n} ta tebraniş, ${F(s,1)} s`,`${n} swings, ${F(s,1)} s`),sx+R,sy+R+22,{align:'right',size:16,color:C.ink,max:W});text(g,t('prujinali kursi','chair on a spring'),ox+ow/2,(tor?H-12:yb+24),{align:'center',size:15,color:C.mut})});
 function ayt(){const m=c.k*(T()/2/pi)**2;$('#q1-res').textContent=yu?t(`Davr ${F(T(),2)} s, demak massa ${F(m,0)} kg`,`Period ${F(T(),2)} s, so the mass is ${F(m,0)} kg`):t('Kursini turtib köring','Give the chair a push');
  $('#q1-why').textContent=t(`Tarozi massani emas, oğirlikni ölçaydi: ${{y:'Yerda u töğri körsatadi',o:'Oyda u olti barobar kam körsatadi',k:'orbitada u nol körsatadi'}[joy]}. Prujinaning davri esa faqat massa va bikrlikka boğliq, uni hamma joyda bir xil ölçasiz. Oğirroq odam sekinroq tebranadi.`,`A scale measures weight, not mass: ${{y:'on the Earth it is right',o:'on the Moon it shows six times less',k:'in orbit it shows zero'}[joy]}. The period of the spring depends only on the mass and the stiffness, so it is the same everywhere. A heavier person swings more slowly.`)}
 const hamma=()=>{ayt();cv.draw()};hamma();if(K.still){yu=true;tt=T()*2.15;hamma()}else setTimeout(()=>{if(!yu)turt()},1200);K.loop(cv,dt=>{if(K.still)return;tt+=dt;cv.draw()});K.onLang(hamma);
})();

/* ===== 2-sahna: amortizator ===== */
(function(){
 const L=34,XB=8,KB=1.4,HB=.07;let tt=0,Z=[[],[]],Tm=0,DT=.004,kut=0;
 const c=K.ctl('#q2-ctl',[{k:'v',uz:'Tezlik',en:'Speed',min:5,max:60,step:1,v:25,u:['km/soat','km/h']},{k:'a',uz:'Pastki maşina amortizatorining holati',en:'Condition of the lower car’s shock absorber',min:0,max:100,step:5,v:15,u:'%'},{k:'n',uz:'Yölovçilar',en:'Passengers',min:0,max:4,step:1,v:0}],()=>bosh());
 const yol=x=>x>XB&&x<XB+KB?HB*(1-cos(2*pi*(x-XB)/KB))/2:0,m=()=>300+20*(c.n+1),k=22000,cc=()=>2*.38*sqrt(k*340);
 function hisob(z){const v=c.v/3.6,M=m(),q=cc()*z,O=[0];let y=[0,0];Tm=L/v+.4;for(let u=0;u<max(Tm,5);u+=DT){y=MX.rk4((s,y)=>{const x=v*s,h=1e-3,r=yol(x),dr=(yol(x+h)-yol(x-h))/2/h*v;return[y[1],(-k*(y[0]-r)-q*(y[1]-dr))/M]},u,y,DT);O.push(y[0])}return O}
 function sanoq(O){/* döngdan keyin muvozanatdan 5 mm ortiq çiqqan tepalar */let n=0,v=c.v/3.6,i0=floor((XB+KB)/v/DT);for(let i=max(1,i0);i<O.length-1;i++)if(O[i]>O[i-1]&&O[i]>=O[i+1]&&O[i]>.005)n++;return n}
 function bosh(){tt=0;kut=0;Z=[hisob(1),hisob(c.a/100)];if(K.still)tt=L*.72/(c.v/3.6);hamma()}
 K.btns('#q2-btn',[['Yana ötiş','Drive again',()=>bosh()],['Amortizator yöq','No shock absorber',()=>{c.set({a:0});bosh()}],['Yaxşi amortizator','A good shock absorber',()=>{c.set({a:100});bosh()}],['Töla maşina','A full car',()=>{c.set({n:4});bosh()}]]);
 const cv=K.canvas($('#q2'),(g,w,h)=>{const S=w/L,E=S*(w<620?15:11),hp=h/2,v=c.v/3.6,cl=[C.energy,C.wave],nm=[t('yangi amortizator','new shock absorber'),t(`eskirgan, ${F(c.a,0)}%`,`worn, ${F(c.a,0)}%`)];
  for(let j=0;j<2;j++){const yb=hp*(j+1)-24,X=x=>S*x,xc=v*tt,U=max(.8,min(1.35,26/S)),l=2.5*U,z=Z[j],zt=s=>{const i=s/DT;return i<0?0:z[min(z.length-1,floor(i))]};
   const R=[];for(let x=0;x<=L;x+=.08)R.push([X(x),yb-E*yol(x)]);K.area(g,[[0,hp*(j+1)-(j?0:6)],...R,[w,hp*(j+1)-(j?0:6)]],'#22333a',1);line(g,R,{w:2.4,color:C.potl});text(g,nm[j],14,hp*j+26,{size:16,color:cl[j]});
   const q=1.05*S*U,wR=.36*S*U*1.05,hd=x=>yb-2.05*S*U;/* haydovçi boşining izi */line(g,[[0,hd()],[w,hd()]],{w:1,color:C.line,dash:[3,7]});for(let s=0;s<tt;s+=.07)if(v*s<L+1)Chaqnash.top(g,X(v*s),hd()-E*zt(s),3.6,j?'o':'y',.62);
   const by=yb-wR*1.9-E*zt(tt),bx=X(xc);/* ğildiraklar oldinda va orqada, kuzov bitta siljişda */for(const s of[-1,1]){const wx=xc+s*l*.31,wy=yb-wR-E*yol(wx);line(g,[[X(wx),wy],[X(wx),by-4]],{w:3,color:cl[j]})}
   g.fillStyle='#8fa5ae';g.beginPath();const a=l*S/2;g.moveTo(bx-a,by);g.lineTo(bx-a,by-q*.5);g.lineTo(bx-a*.62,by-q*.58);g.lineTo(bx-a*.36,by-q*1.05);g.lineTo(bx+a*.3,by-q*1.05);g.lineTo(bx+a*.58,by-q*.56);g.lineTo(bx+a,by-q*.44);g.lineTo(bx+a,by);g.closePath();g.fill();g.fillStyle='#142026';g.beginPath();g.moveTo(bx-a*.5,by-q*.58);g.lineTo(bx-a*.31,by-q*.96);g.lineTo(bx+a*.26,by-q*.96);g.lineTo(bx+a*.47,by-q*.58);g.closePath();g.fill();Chaqnash.top(g,bx+a*.05,by-q*.74,max(3.5,q*.16),j?'o':'y');
   for(const s of[-1,1]){const wx=xc+s*l*.31;Chaqnash.top(g,X(wx),yb-wR-E*yol(wx),wR,'s')}}
  line(g,[[0,hp-3],[w,hp-3]],{w:1,color:C.line})});
 function ayt(){const n=[sanoq(Z[0]),sanoq(Z[1])],T=2*pi*sqrt(m()/k),b=n[1]>=12;$('#q2-res').textContent=t(`Döngdan keyingi çayqalişlar: yangisi ${n[0]} marta, eskirgani ${b?'töxtovsiz':n[1]+' marta'}`,`Bounces after the bump: new ${n[0]}, worn ${b?'without end':n[1]}`);
  $('#q2-why').textContent=t(`Maşina prujina ustidagi yuk: uning öz maromi bor, bir çayqaliş ${F(T,2)} s. Yölovçi köpaysa, marom sekinlaşadi. Amortizator maromni deyarli özgartirmaydi, u tebraniş energiyasini issiqlikka aylantiradi. U işlamasa, ğildirak yoldan uzilib-uzilib tegadi va tormoz yomonlaşadi.`,`A car is a load on springs, so it has its own rhythm: one bounce takes ${F(T,2)} s. With more passengers the rhythm slows down. The shock absorber hardly changes the rhythm; it turns the energy of the oscillation into heat. Without it the wheels keep losing contact with the road and braking gets worse.`)}
 const hamma=()=>{ayt();cv.draw()};bosh();K.loop(cv,dt=>{if(K.still)return;if(c.v/3.6*tt>L+1.5){kut+=dt;if(kut>.7){tt=0;kut=0}}else tt+=dt;cv.draw()});K.onLang(hamma);
})();

/* ===== 3-sahna: pökak va mayatnik ===== */
(function(){
 let tt=0,yu=true;const c=K.ctl('#q3-ctl',[{k:'h',uz:'Pökakning suvga botgan qismi',en:'Submerged part of the float',min:4,max:60,step:1,v:20,u:['sm','cm']},{k:'l',uz:'Mayatnik ipining uzunligi',en:'Length of the pendulum',min:4,max:60,step:1,v:20,u:['sm','cm']},{k:'a',uz:'Qança bosildi',en:'How far it is pushed',min:5,max:35,step:1,v:22,u:'%'}],()=>hamma());
 K.btns('#q3-btn',[['Bosib qöyib yubor','Push and let go',()=>{tt=0;yu=true;hamma()}],['Uzunliklarni tenglaştir','Make the lengths equal',()=>{c.set({l:c.h});tt=0;hamma()}],['Uzun pökak','A long float',()=>{c.set({h:50,l:50});tt=0;hamma()}],['Pauza','Pause',()=>{yu=!yu}]]);
 const Tf=h=>2*pi*sqrt(h/100/g0);
 const cv=K.canvas($('#q3'),(g,w,h)=>{const tor=w<620,B=max(c.h,c.l),S=(tor?h*.27:h*.44)/B,ys=tor?h*.27:h*.38,xf=tor?w*.27:w*.18,xp=tor?w*.72:w*.43,wp=2*pi/Tf(c.h),wm=2*pi/Tf(c.l),A=c.a/100*c.h,x=A*cos(wp*tt),fi=c.a/100*cos(wm*tt);
  /* suv */const wL=tor?w*.52:w*.31,yt=tor?h*.6:h-14,sath=u=>ys+3*cos(wp*tt)*cos((u-xf)/26)*exp(-abs(u-xf)/90),P=[];for(let u=6;u<=wL;u+=4)P.push([u,sath(u)]);K.area(g,[[6,yt],...P,[wL,yt]],'#2f6f9c',.42);line(g,P,{w:2,color:'#7fc3e6'});line(g,[[6,ys-26],[6,yt],[wL,yt],[wL,ys-26]],{w:2.4,color:C.potl});
  /* pökak */const r=min(17,S*c.h*.2+5),yb=ys+S*(c.h+x),yo=yb-S*c.h*1.42-14;g.save();g.beginPath();g.roundRect(xf-r,yo,2*r,yb-yo,r*.7);g.clip();g.fillStyle='#e8f0f0';g.fillRect(xf-r,yo,2*r,yb-yo);g.fillStyle='#d8522f';g.fillRect(xf-r,yo,2*r,ys+S*x-yo);g.restore();line(g,[[xf-r-7,ys+S*x],[xf+r+7,ys+S*x]],{w:2,color:C.wave});
  /* h belgisi */const xh=xf+r+20;arrow(g,xh,ys,xh,yb,{color:C.wave,w:1.8,head:8});text(g,'*h*',xh+9,(ys+yb)/2+6,{size:18,color:C.wave});
  /* mayatnik */const yp=ys-(tor?26:36),L=S*c.l,X=xp+L*sin(fi),Y=yp+L*cos(fi);AS.tayanch(g,xp-40,yp,xp+40,yp,1);line(g,[[xp,yp],[xp,yp+L]],{w:1,color:C.line,dash:[4,6]});for(let k=1;k<=14;k++){const f=c.a/100*cos(wm*(tt-k*Tf(c.l)/28));Chaqnash.top(g,xp+L*sin(f),yp+L*cos(f),5,'y',.5*(1-k/15))}line(g,[[xp,yp],[X,Y]],{w:2,color:C.ink});Chaqnash.top(g,X,Y,10,'y');text(g,'*l*',xp-16-L*.02,yp+L*.55,{align:'right',size:18,color:C.energy});
  /* yozuv tasmasi */const x0=tor?26:w*.63,x1=w-14,yc=tor?h*.82:h*.5,ha=tor?h*.13:h*.3,TT=max(Tf(c.h),Tf(c.l))*4,q=(x1-x0)/TT,s0=max(0,tt-TT);line(g,[[x0,yc],[x1,yc]],{w:1,color:C.line});for(const[om,cl,k]of[[wm,'y',0],[wp,'o',1]]){const d=TT/110;line(g,Array.from({length:201},(_,i)=>{const u=s0+(min(tt,s0+TT)-s0)*i/200;return[x0+q*(u-s0),yc+ha*cos(om*u)]}),{w:k?1.2:3,color:k?C.wave:'rgba(94,214,205,.45)'});for(let u=Math.ceil(s0/d)*d;u<=tt;u+=d)Chaqnash.top(g,x0+q*(u-s0),yc+ha*cos(om*u),k?3.4:5,cl,.85)}text(g,t('vaqt','time'),x1,yc+ha+(tor?20:26),{align:'right',size:15,color:C.mut});text(g,t('pökak','float'),x0,yc-ha-14,{size:16,color:C.wave});text(g,t('mayatnik','pendulum'),x0+78,yc-ha-14,{size:16,color:C.energy})});
 function ayt(){const a=Tf(c.h),b=Tf(c.l),teng=abs(c.h-c.l)<.5;$('#q3-res').textContent=teng?t(`Ikkalasi bir maromda: ${F(a,2)} s`,`Both keep the same time: ${F(a,2)} s`):t(`Pökak ${F(a,2)} s, mayatnik ${F(b,2)} s`,`Float ${F(a,2)} s, pendulum ${F(b,2)} s`);
  $('#q3-why').textContent=t(`Bosilgan pökakni suv itaradi: qança çuqur bossangiz, şunça kuçli. Hisoblasak, davr formulasi mayatniknikining özi çiqadi, faqat ip uzunligi örnida botgan qism. Pökakning yöğonligi ham, oğirligi ham alohida ahamiyatga ega emas.`,`Water pushes a sunken float up, the harder the deeper you press it. The calculation gives exactly the formula of the pendulum, with the submerged length in place of the string. Neither the thickness nor the weight of the float matters by itself.`)}
 const hamma=()=>{ayt();cv.draw()};if(K.still)tt=2;hamma();K.loop(cv,dt=>{if(K.still||!yu)return;tt+=dt*.8;cv.draw()});K.onLang(hamma);
})();
})();
