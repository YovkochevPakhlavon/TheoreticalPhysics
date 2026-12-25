/* 1-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F,C,text,line,arrow}=K,{sin,cos,tan,sqrt,PI:pi,abs,min,max,atan}=Math,g0=MX.g0,RAD=pi/180;
/* vagon: (x,y) — polning markazi, S px/m, W uzunligi, H balandligi. manzara(g) derazalar içini çizadi */
const vagon=(g,x,y,S,W,H,o={})=>{const X=u=>x+u*S,Y=u=>y-u*S,R=.13*H*S;g.fillStyle=o.ich||C.pot;g.globalAlpha=.55;g.fillRect(X(-W/2),Y(H),W*S,H*S);g.globalAlpha=1;for(const u of o.oyna||[]){g.save();g.beginPath();g.rect(X(u[0]),Y(u[2]),(u[1]-u[0])*S,(u[2]-u[3])*S);g.clip();g.fillStyle=C.bg;g.fillRect(X(u[0]),Y(u[2]),(u[1]-u[0])*S,(u[2]-u[3])*S);o.manzara&&o.manzara(g);g.restore();g.strokeStyle=C.potl;g.lineWidth=1.5;g.strokeRect(X(u[0]),Y(u[2]),(u[1]-u[0])*S,(u[2]-u[3])*S)}
 g.strokeStyle=C.potl;g.lineWidth=2.4;g.strokeRect(X(-W/2),Y(H),W*S,H*S);for(const s of[-.36,-.24,.24,.36]){g.beginPath();g.arc(X(s*W),y+R*1.05,R,0,7);g.fillStyle=C.bg;g.fill();g.strokeStyle=C.potl;g.lineWidth=2;g.stroke()}return R*2.05};
/* odam: oyoği (x,y), böyi h px, qöli (hx,hy) da */
const odam=(g,x,y,h,hx,hy,c)=>{g.strokeStyle=g.fillStyle=c||C.potl;g.lineCap='round';g.lineWidth=max(2,h*.055);g.beginPath();g.arc(x,y-h*.91,h*.085,0,7);g.fill();g.beginPath();g.moveTo(x,y-h*.8);g.lineTo(x,y-h*.45);g.lineTo(x-h*.11,y);g.moveTo(x,y-h*.45);g.lineTo(x+h*.11,y);g.moveTo(x,y-h*.74);if(hx!==undefined)g.lineTo(hx,hy);else{g.lineTo(x+h*.13,y-h*.5)}g.stroke();g.lineCap='butt'};

/* ===== 1-sahna: bitta töp, ikki guvoh ===== */
(function(){
 const H=2,T=sqrt(2*H/g0),TEZ=4,OLD=.05,KEY=.06;let tau=-OLD,f=0,fm=0,P=0,pauza=0;const DT=T/11;
 const c=K.ctl('#q1-ctl',[{k:'v',uz:'Poyezd tezligi',en:'Speed of the train',min:0,max:120,step:1,v:40,u:['km/soat','km/h']}],()=>{ayt();cv.draw()});
 K.seg('#q1-s',[['v','Vagondagi yölovçi','The passenger in the coach'],['p','Platformadagi odam','The person on the platform']],'v',v=>{fm=v==='p'?1:0;if(K.still)f=fm;ayt();cv.draw()});
 const V=()=>c.v/3.6;
 function ayt(){const d=V()*T,r=$('#q1-res'),w=$('#q1-why');r.textContent=fm?t(`Platformadan: ${F(H,0)} m pastga va ${F(d,1)} m oldinga, ${F(T,2)} s`,`From the platform: ${F(H,0)} m down and ${F(d,1)} m forward, ${F(T,2)} s`):t(`Vagonda: tik pastga ${F(H,0)} m, ${F(T,2)} s`,`In the coach: straight down ${F(H,0)} m, ${F(T,2)} s`);
  w.textContent=c.v<.5?t('Poyezd turibdi, ikkala guvoh bir xil manzarani köradi.','The train is standing, and both witnesses see the same thing.'):fm?t(`Töp qöldan çiqqanda poyezd bilan birga ${F(c.v,0)} km/soat tezlikda edi va bu tezlikni yöqotmaydi. Şuning uçun u parabola çizib, yölovçining oyoği oldiga tuşadi.`,`When the ball left the hand it was moving with the train at ${F(c.v,0)} km/h, and it does not lose that speed. So it traces a parabola and lands at the passenger’s feet.`):t('Tezlik qança bölmasin, töp qöl ostidagi belgiga tuşadi. Endi “Platformadagi odam” ni tanlang: suratdagi çaqnaşlar ösha, faqat har biri yangi joyga suriladi.','Whatever the speed, the ball lands on the mark below the hand. Now choose “The person on the platform”: the flashes in the picture are the same, each one is only moved to a new place.')}
 const cv=K.canvas($('#q1'),(g,w,h)=>{const W=5.2,Hv=2.6,v=V(),yol=v*(T+OLD+KEY)*f,S=min((w-36)/(W+yol),(h-64)/(Hv+.5)),yer=h-26,R=.13*Hv*S*2.05,y0=yer-R,ox=w/2-S*yol/2;
  const vc=(1-f)*v,tq=max(-OLD,tau),X=u=>ox+S*u,Y=u=>y0-u*S;/* u — kamera sistemasidagi x; vagon markazi: (v−vc)(τ+OLD) */
  const xv=(v-vc)*(tq+OLD);
  /* platforma: çiroqli ustunlar */
  const qad=5,ph=((P%qad)+qad)%qad;for(let k=-Math.ceil(ox/S/qad)-1;k<(w-ox)/S/qad+2;k++){const x=X(k*qad-ph);line(g,[[x,yer],[x,Y(Hv*1.13)]],{w:3,color:C.pot});g.fillStyle=C.pot;g.fillRect(x-.35*S,Y(Hv*1.13)-3,.7*S,4)}
  AS.tayanch(g,0,yer,w,yer);{const x=X(1.9-ph+(ph>1.9+ox/S?qad:0));odam(g,x,yer,1.7*S,undefined,undefined,f>.5?C.energy:C.pot)}
  vagon(g,X(xv),y0,S,W,Hv,{});
  const px=xv-.62;odam(g,X(px),Y(0),1.75*S,X(xv-.05),Y(H+.06),f<.5?C.wave:C.potl);
  line(g,[[X(xv)-9,Y(0)-1],[X(xv)+9,Y(0)-1]],{w:4,color:C.energy});
  /* çaqnaşlar: i-si t_i=i·DT da; kameradagi joyi v·t_i − vc·t_i */
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<=11;i++){const s=i*DT;if(s>tau+1e-9)break;Chaqnash.top(g,X((v-vc)*(s+OLD)),Y(H-g0*s*s/2),max(4.5,.1*S),'o',.75)}g.restore();
  const s=max(0,min(T,tau)),sx=tau<0?xv:tau>T?xv:(v-vc)*(s+OLD);Chaqnash.top(g,X(sx),Y(H-g0*s*s/2),max(5,.115*S),'o');
  if(v>.3&&f>.5)arrow(g,X(xv+W/2)-1.15*S,Y(Hv)-9,X(xv+W/2)-.1*S,Y(Hv)-9,{color:C.wave,w:2.4});
  if(!K.still)text(g,t(`kinofilm ${TEZ} marta sekin`,`film ${TEZ} times slower`),w-12,20,{align:'right',size:14,color:C.mut})});
 K.loop(cv,dt=>{if(K.still)return;f+=(fm-f)*min(1,dt*3.2);if(abs(fm-f)<.002)f=fm;const d=dt/TEZ;if(tau>=T+KEY||(tau<=-OLD+1e-9&&pauza<.5)){pauza+=dt;if(1-f>.5)P+=(1-f)*V()*d;if(tau>=T+KEY&&pauza>1.3){tau=-OLD;pauza=0}cv.draw();return}pauza=0;P+=(1-f)*V()*d;tau+=d;cv.draw()});if(K.still)tau=T;K.onLang(()=>{ayt();cv.draw()});ayt();
})();

/* ===== 2-sahna: derazasi yopiq vagon ===== */
(function(){
 const TUR=['tinch','tekis','tez','tor'],AX={tinch:0,tekis:0,tez:2.2,tor:-2.2},TEZ=2.5,l=.75,HB=1.5;let tur='tekis',ochiq=0,och=false,jav='',y=[0,0],tb=-1,vz=0,son=0,top=0,yurdi=0;const iz=Chaqnash.iz(.05,30);
 const NOM=()=>({tinch:t('tinç turgan edi','was standing still'),tekis:t('bir tekis ketayotgan edi','was moving steadily'),tez:t('tezlaşayotgan edi','was speeding up'),tor:t('tormozlanayotgan edi','was braking')});
 function yangi(k){let n=tur;while(n===tur)n=TUR[Math.floor(Math.random()*4)];tur=typeof k==='string'?k:n;och=false;ochiq=0;jav='';y=[0,0];tb=0;iz.toza();vz=tur==='tinch'?0:tur==='tekis'?18:tur==='tez'?9:30;yurdi=0;if(K.still){for(let i=0;i<700;i++)qad(.01);tb=9}ayt();cv.draw()}
 const jv=k=>()=>{if(jav)return;jav=k;och=true;if(K.still)ochiq=1;son++;if(k===tur)top++;ayt();cv.draw()};
 K.btns('#q2-btn',[['Töpni taşlaş','Drop the ball',()=>{tb=0;iz.toza();if(K.still){for(let i=0;i<60;i++)qad(.01)}cv.draw()}],['Tinç turibdi','Standing still',jv('tinch')],['Bir tekis ketmoqda','Moving steadily',jv('tekis')],['Tezlaşmoqda','Speeding up',jv('tez')],['Tormozlanmoqda','Braking',jv('tor')],['Yana bir vagon','Another coach',yangi]]);
 function ayt(){const r=$('#q2-res'),w=$('#q2-why'),B=$('#q2-btn').children;for(let i=1;i<5;i++)B[i].disabled=!!jav;if(!jav){r.textContent=t('Vagon hozir qanday harakatda?','How is the coach moving now?');w.textContent=t('Çiroq va töpga qarang, keyin javobni tanlang. Poyezdning yurişi öng tomonga.','Look at the lamp and the ball, then choose an answer. The train faces to the right.');return}
  const A=AX[tur];r.textContent=(jav===tur?t('Topdingiz: vagon ','Right: the coach '):t('Yöq: vagon ','No: the coach '))+NOM()[tur]+(son>1?t(`. Hisob: ${top} / ${son}`,`. Score: ${top} / ${son}`):'');
  w.textContent=!A?t(jav===tur?'Lekin bu omad: tinç turgan va bir tekis ketayotgan vagonda çiroq ham, töp ham aynan bir xil turadi. Hech qanday tajriba ularni ajratolmaydi. Galileyning nisbiylik prinsipi şu.':'Xafa bölmang: tinç turgan va bir tekis ketayotgan vagonni içkaridan ajratib bölmaydi. Galileyning nisbiylik prinsipi şu.',jav===tur?'But that was luck: in a coach at rest and in one moving steadily the lamp and the ball behave exactly alike. No experiment can tell them apart. That is Galileo’s principle of relativity.':'Do not worry: from inside, a coach at rest and one moving steadily cannot be told apart. That is Galileo’s principle of relativity.'):t(`Tezlaniş sezilar ekan: çiroq ${F(atan(abs(A)/g0)/RAD,0)}° ga oğdi va töp belgidan ${A>0?'orqaga':'oldinga'} tuşdi. Tezlikni emas, uning özgarişini sezamiz.`,`Acceleration can be felt: the lamp tilted by ${F(atan(abs(A)/g0)/RAD,0)}° and the ball landed ${A>0?'behind':'ahead of'} the mark. We feel not the speed but its change.`)}
 function qad(d){const A=AX[tur];y=MX.yur(MX.vagon(l,A,1.1),0,y,d,.005);if(vz||A){vz=max(3,min(36,vz+A*d*.35));}if(tur==='tinch')vz=0;yurdi+=vz*d;if(tb>=0){tb+=d;const T=sqrt(2*HB/g0),s=min(tb,T);if(tb<=T+.02)iz.qosh(tb,[-A*s*s/2,HB-g0*s*s/2])}}
 const cv=K.canvas($('#q2'),(g,w,h)=>{const W=6.4,Hv=2.5,S=min((w-24)/W,(h-44)/(Hv*1.3)),y0=h-18-.13*Hv*S*2.05,x0=w/2,X=u=>x0+u*S,Y=u=>y0-u*S,A=AX[tur],phi0=min(1,ochiq);
  AS.tayanch(g,0,h-18,w,h-18);
  const oy=[[-2.75,-1.55,2.0,1.05],[1.55,2.75,2.0,1.05]];vagon(g,x0,y0,S,W,Hv,{oyna:oy,manzara:g=>{/* toğlar va daraxtlar */for(let k=-4;k<9;k++){const q=((k*2.6-yurdi*.12)%23.4+23.4)%23.4-11.7;g.fillStyle=C.pot;g.beginPath();g.moveTo(X(q-2),Y(1));g.lineTo(X(q),Y(1.75+.12*((k*7)%3)));g.lineTo(X(q+2),Y(1));g.fill()}for(let k=0;k<14;k++){const q=((k*1.35-yurdi*.6)%18.9+18.9)%18.9-9.45;g.fillStyle=C.green;g.globalAlpha=.75;g.beginPath();g.arc(X(q),Y(1.3),.17*S,0,7);g.fill();g.fillRect(X(q)-1.5,Y(1.25),3,.3*S);g.globalAlpha=1}
   /* parda */g.fillStyle=C.potl;for(const u of oy){const m=(u[1]-u[0])*S*(1-ochiq*.94);g.fillRect(X(u[0]),Y(u[2]),m,(u[2]-u[3])*S);g.fillStyle=C.pot;for(let q=6;q<m;q+=11)g.fillRect(X(u[0])+q,Y(u[2]),2,(u[2]-u[3])*S);g.fillStyle=C.potl}g.globalAlpha=1}});
  /* çiroq */const Lx=X(-.55),lx=Lx+l*S*sin(y[0]),ly=Y(Hv)+l*S*cos(y[0]);line(g,[[Lx,Y(Hv)],[Lx,Y(Hv-1.05*l)]],{w:1.2,color:C.mut,dash:[4,5]});line(g,[[Lx,Y(Hv)],[lx,ly]],{w:2,color:C.ink});Chaqnash.top(g,lx,ly,max(6,.1*S),'y');
  /* odam va töp */const bx=.75;odam(g,X(bx+.62),Y(0),1.62*S,X(bx+.06),Y(HB+.07));line(g,[[X(bx)-10,Y(0)-1],[X(bx)+10,Y(0)-1]],{w:4,color:C.energy});iz.chiz(g,(q,a)=>Chaqnash.top(g,X(bx+q[0]),Y(q[1]),max(4,.07*S),'o',.8*a));const T=sqrt(2*HB/g0),s=tb<0?0:min(tb,T);Chaqnash.top(g,X(bx-A*s*s/2),Y(HB-g0*s*s/2),max(4.5,.08*S),'o');
  if(och&&vz>0)arrow(g,X(W/2)-1.3*S,Y(Hv)-10,X(W/2)-1.3*S+min(1.2,vz/28)*S,Y(Hv)-10,{color:C.wave,w:2.4})});
 K.loop(cv,dt=>{if(K.still)return;if(och)ochiq=min(1,ochiq+dt*1.6);qad(dt/TEZ);cv.draw()});K.onLang(()=>{ayt();cv.draw()});yangi('tekis');
})();

/* ===== 3-sahna: daryo ===== */
(function(){
 const L=100;let tt=0,f=0,fm=0,ush=false;const FILM=5.2;
 const c=K.ctl('#q3-ctl',[{k:'v',uz:'Qayiqning suvdagi tezligi',en:'Speed of the boat in the water',min:.5,max:5,step:.1,v:2,u:'m/s'},{k:'u',uz:'Oqim tezligi',en:'Speed of the current',min:0,max:4,step:.1,v:1.2,u:'m/s'},{k:'a',uz:'Burunning oqimga qarşi burçagi',en:'Angle of the bow upstream',min:-60,max:75,step:1,v:0,u:'°'}],()=>{tt=0;ayt();cv.draw()});
 K.btns('#q3-btn',[['Roparadagi bekatga','To the landing opposite',()=>{c.set({a:Math.round(MX.daryoEng(c.v,c.u)/RAD)});tt=0;ayt();cv.draw()}],['Eng tez ötiş','The fastest crossing',()=>{c.set({a:0});tt=0;ayt();cv.draw()}]]);
 K.seg('#q3-s',[['q','Qirğoqdan','From the bank'],['s','Soldan (suv bilan birga)','From the raft (moving with the water)']],'q',v=>{fm=v==='s'?1:0;if(K.still)f=fm;ayt();cv.draw()});
 const D=()=>MX.daryo(L,c.v,c.u,c.a*RAD);
 function ayt(){const d=D(),r=$('#q3-res'),w=$('#q3-why'),x=d.x,q=abs(x)<1.5?t('roppa-rosa roparaga','exactly opposite'):x>0?t(`oqim böylab ${F(x,0)} m pastga`,`${F(x,0)} m downstream`):t(`oqimga qarşi ${F(-x,0)} m yuqoriga`,`${F(-x,0)} m upstream`);r.textContent=t(`${F(d.t,0)} soniyada ötadi, ${q} çiqadi`,`Crosses in ${F(d.t,0)} seconds, landing ${q}`);
  w.textContent=fm?t('Sol suv bilan birga suziladi, unda oqim sezilmaydi: qayiq burni qaragan tomonga töğri ketadi, qirğoqlar esa orqaga suriladi.','The raft drifts with the water, and from it there is no current: the boat goes straight where its bow points, while the banks slide backwards.'):c.v<=c.u&&c.a>0&&x>0?t(`Oqim qayiqdan tez (yoki teng), roparaga çiqib bölmaydi. Eng kam surilişi ${F(L*sqrt(max(0,c.u*c.u-c.v*c.v))/c.v,0)} m.`,`The current is as fast as the boat or faster, so you cannot land opposite. The least drift is ${F(L*sqrt(max(0,c.u*c.u-c.v*c.v))/c.v,0)} m.`):t('Qirğoqdan körinadigan tezlik ikki tezlikning yiğindisi: qayiqning suvdagi tezligi va suvning tezligi. Qarşi qirğoqqa yetiş vaqti oqimga boğliq emas.','The velocity seen from the bank is the sum of two velocities: that of the boat in the water and that of the water. The time to cross does not depend on the current.')}
 let J={};const cv=K.canvas($('#q3'),(g,w,h)=>{const d=D(),a=c.a*RAD,vx=c.u*(1-f)-c.v*sin(a),vr=c.u*(1-f),vy=c.v*cos(a),e0=min(0,vx*d.t,vr*d.t,-c.u*f*d.t),e1=max(0,vx*d.t,vr*d.t),q=26,S=min((h-2*q-14)/L,(w-90)/max(60,e1-e0)),y0=h/2+L*S/2,x0=w/2-S*(e0+e1)/2,X=u=>x0+u*S,Y=u=>y0-u*S,s=tt;J={x0,y0,S};
  g.fillStyle=C.pot;g.globalAlpha=.42;g.fillRect(0,Y(L),w,L*S);g.globalAlpha=1;
  /* suvdagi izlar: suv bilan suriladi */const sh=vr*s*S;g.strokeStyle='rgba(94,214,205,.3)';g.lineWidth=1.6;g.beginPath();for(let k=0;k<46;k++){const px=((k*137.5+sh)%(w+60)+w+60)%(w+60)-30,py=Y(L*(((k*61)%97)/97*.94+.03));g.moveTo(px,py);g.lineTo(px+16,py)}g.stroke();
  /* qirğoqlar: daraxtlar kamera bilan suriladi */const sb=-c.u*f*s*S;g.fillStyle='#1c2a24';g.fillRect(0,0,w,Y(L));g.fillRect(0,y0,w,h-y0);g.fillStyle=C.green;for(let k=0;k<30;k++){const P=max(w+80,30*60),px=((k*P/30+sb+k*k*13%29)%P+P)%P-40;g.globalAlpha=.6;g.beginPath();g.arc(px,k%2?Y(L)-11-(k%3)*3:y0+14+(k%3)*3,7+(k%4),0,7);g.fill()}g.globalAlpha=1;
  for(const[xx,yy]of[[0,0],[0,L]]){const px=X(xx)+sb,py=Y(yy);g.fillStyle=C.potl;g.fillRect(px-13,yy?py-5:py,26,6)}text(g,t('bekat','landing'),X(0)+sb+20,Y(L)-8,{size:14,color:C.ink,max:w});
  const n=16;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<=n;i++){const ti=d.t*i/n;if(ti>s+1e-9)break;Chaqnash.top(g,X(vr*ti),Y(L/2),5,'y',.55);Chaqnash.top(g,X(vx*ti),Y(vy*ti),6,'o',.72)}g.restore();
  const bx=X(vx*s),by=Y(vy*s);Chaqnash.top(g,X(vr*s),Y(L/2),8,'y');text(g,t('sol','raft'),X(vr*s)+13,Y(L/2)+5,{size:15,color:C.energy,max:w});
  /* qayiq */g.save();g.translate(bx,by);g.rotate(-a);g.beginPath();g.moveTo(0,-20);g.quadraticCurveTo(10,-4,6,13);g.lineTo(-6,13);g.quadraticCurveTo(-10,-4,0,-20);g.fillStyle=C.wave;g.fill();g.restore();
  /* tezliklar */const q2=13*min(1.4,w/700+.6);if(!ush||1){const ax=bx-c.v*sin(a)*q2,ay=by-vy*q2;if(f<.98){arrow(g,bx,by,ax,ay,{color:C.ink,w:1.8,head:8});if(c.u>.05)arrow(g,ax,ay,ax+c.u*(1-f)*q2,ay,{color:C.energy,w:1.8,head:8})}arrow(g,bx,by,bx+vx*q2,by-vy*q2,{color:C.wave,w:3})}
  if(ush)text(g,F(c.a,0)+'°',bx+16,by+18,{size:16,max:w})});
 AS.sur(cv,()=>{const d=D(),a=c.a*RAD,vx=c.u*(1-f)-c.v*sin(a);return[[J.x0+vx*tt*J.S,J.y0-c.v*cos(a)*tt*J.S]]},(i,px,py)=>{if(!ush){ush=true;tt=0}const x=px-J.x0,y=J.y0-py;if(y*y+x*x>400)c.set({a:max(-60,min(75,Math.round(Math.atan2(-x,max(4,y))/RAD)))});ayt();cv.draw()},()=>{ush=false;if(K.still)tt=D().t;cv.draw()},46);
 K.loop(cv,dt=>{if(K.still)return;f+=(fm-f)*min(1,dt*3);if(abs(fm-f)<.002)f=fm;if(!ush){const T=D().t;tt+=dt*T/FILM;if(tt>T*1.22)tt=0;const s=tt;tt=s;if(tt>T){const k=tt;tt=T;cv.draw();tt=k;return}}cv.draw()});if(K.still)tt=D().t;K.onLang(()=>{ayt();cv.draw()});ayt();cv.draw();
})();
})();
