/* 1-mavzu: hayotiy sahnalar */
(function(){
const {$,t,F,G,C,text,line,dot,arrow}=K,{QIZ,KOK,MIS,sim}=AS,pi=Math.PI,sin=Math.sin,cos=Math.cos,hyp=Math.hypot;
/* ===== 1-sahna: kompas ===== */
(function(){
 let on=0,p=[.14,.06],a=0,w1=0;const BY=25,c=K.ctl('#q1-ctl',[{k:'I',uz:'Tok kuçi',en:'Current',min:0,max:60,step:1,v:20,u:'A'}],()=>ayt());
 K.seg('#q1-on',[[0,'Tok öçirilgan','Current off'],[1,'Yuqoriga oqadi','Flowing up'],[-1,'Pastga oqadi','Flowing down']],0,v=>{on=v;ayt()});
 /* yuqoridan qaraş: y — şimol, birlik m; B µT */
 const B=(x,y)=>{const r2=x*x+y*y+1e-6,k=on*c.I*.2/r2;return[-y*k,x*k+BY]};const nish=()=>{const b=B(...p);return Math.atan2(b[0],b[1])};
 let S=1,ox=0,oy=0;const cv=K.canvas($('#q1'),(g,w,h)=>{S=h*2.1;ox=w/2;oy=h/2;const X=x=>ox+x*S,Y=y=>oy-y*S;
  /* mayda strelkalar */const st=w<600?38:50;for(let x=st/2;x<w;x+=st)for(let y=st/2;y<h;y+=st){const u=(x-ox)/S,v=(oy-y)/S;if(hyp(u,v)<.03||hyp(u-p[0],v-p[1])<.062)continue;const b=B(u,v),m=hyp(...b),q=11,cx=b[0]/m,sy=-b[1]/m;g.globalAlpha=Math.min(1,.25+m/160);line(g,[[x-cx*q,y-sy*q],[x,y]],{color:KOK,w:2.4});line(g,[[x,y],[x+cx*q,y+sy*q]],{color:QIZ,w:2.4});g.globalAlpha=1}
  if(on)for(const r of[.04,.075,.12,.18]){g.beginPath();g.arc(ox,oy,r*S,0,7);g.strokeStyle=C.wave;g.globalAlpha=.35;g.lineWidth=1.4;g.stroke();g.globalAlpha=1}
  if(on)sim(g,ox,oy,on,15);else{g.beginPath();g.arc(ox,oy,15,0,7);g.fillStyle=MIS;g.fill()}
  const x=X(p[0]),y=Y(p[1]),R=.055*S;g.beginPath();g.arc(x,y,R,0,7);g.fillStyle=C.bg;g.fill();g.lineWidth=5;g.strokeStyle='#8b7a3a';g.stroke();for(let i=0;i<24;i++){const q=i*pi/12;line(g,[[x+R*.82*sin(q),y-R*.82*cos(q)],[x+R*.92*sin(q),y-R*.92*cos(q)]],{w:i%6?1:2.4,color:C.mut})}text(g,t('Ş','N'),x,y-R*.55,{align:'center',size:15,color:C.mut,halo:0});
  g.save();g.translate(x,y);g.rotate(a);g.fillStyle=QIZ;g.beginPath();g.moveTo(0,-R*.76);g.lineTo(R*.13,0);g.lineTo(-R*.13,0);g.fill();g.fillStyle=KOK;g.beginPath();g.moveTo(0,R*.76);g.lineTo(R*.13,0);g.lineTo(-R*.13,0);g.fill();g.fillStyle='#d8c070';g.beginPath();g.arc(0,0,R*.08,0,7);g.fill();g.restore();
  arrow(g,24,h-20,24,h-78,{color:C.ink,w:2});text(g,t('şimol','north'),34,h-60,{size:14.5});AS.masstab(g,w-24-.1*S,h-20,.1*S,t('10 sm','10 cm'))});
 AS.sur(cv,()=>[[ox+p[0]*S,oy-p[1]*S]],(i,x,y)=>{const e=cv.el;x=Math.max(30,Math.min(e.clientWidth-30,x));y=Math.max(30,Math.min(e.clientHeight-30,y));let u=(x-ox)/S,v=(oy-y)/S,r=hyp(u,v);if(r<.075){u*=.075/(r||1);v*=.075/(r||1)}p=[u,v];if(K.still)a=nish();ayt()},70);
 K.loop(cv,dt=>{if(K.still)return;let d=nish()-a;d=Math.atan2(sin(d),cos(d));w1+=(d*60-w1*4)*dt;a+=w1*dt;cv.draw()});
 function ayt(){const r=hyp(...p),b=.2*c.I/r*Math.abs(on),d=Math.abs(Math.atan2(sin(nish()),cos(nish())))*180/pi;if(K.still)a=nish();$('#q1-res').textContent=on&&c.I?t(`Mil şimoldan ${F(d,0)}° ga oğdi`,`The needle is ${F(d,0)}° away from north`):t('Mil şimolga qarab turibdi','The needle points north');
  $('#q1-why').textContent=on&&c.I?t(`Simning maydoni bu yerda ${F(b,0)} µT, Yerniki ${BY} µT. Tok maydoni simni aylanib ötadi, şuning uçun kompas simning boşqa tomonida boşqaça buriladi.`,`Here the field of the wire is ${F(b,0)} µT and that of the Earth ${BY} µT. The field of the current runs round the wire, so on the other side the compass turns differently.`):t('Faqat Yer maydoni bor. Tokni yoqing.','Only the Earth’s field is here. Switch the current on.');cv.draw()}K.onLang(ayt);
})();
/* ===== 2-sahna: magnit va ğaltak ===== */
(function(){
 let xm=-1.5,xg=.6,vm=0,vg=0,E=0,sur=-1,kim=0,tx=null;const L=.55,D=.42;/* x birliklari: tuval kengligining yarmi */
 const oq=d=>1/(D*D+d*d)**1.5*D**3;/* oqim, nisbiy */let W=1;
 const yurit=(k)=>{kim=k;xm=-1.5;xg=.6;tx=k===1?['m',0]:k===2?['g',-.9]:['h',0];if(K.still){E=.7;kim=k;ayt()}};
 K.btns('#q2-btn',[['Magnit yaqinlaşsin','Move the magnet',()=>yurit(1)],['Ğaltak yaqinlaşsin','Move the coil',()=>yurit(2)],['Ikkalasi birga yursin','Move both together',()=>yurit(3)]]);
 const cv=K.canvas($('#q2'),(g,w,h)=>{W=w/4;const X=x=>w/2+x*W*.95,y=h*.4,mw=Math.min(W*.55,120),mh=Math.min(40,mw*.36);
  /* ğaltak orqasi */const gx=X(xg),gr=Math.min(h*.2,70);for(let i=0;i<7;i++){g.beginPath();g.ellipse(gx-30+i*10,y,10,gr,0,-pi/2,pi/2,true);g.strokeStyle='#8a4a22';g.lineWidth=5;g.stroke()}
  const mx=X(xm);for(const s of[1,-1])for(const k of[.55,1.1,1.8]){g.beginPath();g.ellipse(mx,y+s*k*mh*1.05,mw*(.55+.32*k),mh*k*.95,0,0,7);g.strokeStyle=C.wave;g.globalAlpha=.28;g.lineWidth=1.4;g.stroke();g.globalAlpha=1}
  g.fillStyle=KOK;g.fillRect(mx-mw/2,y-mh/2,mw/2,mh);g.fillStyle=QIZ;g.fillRect(mx,y-mh/2,mw/2,mh);g.fillStyle='#fff';g.font=`750 ${mh*.6}px Archivo`;g.textAlign='center';g.textBaseline='middle';g.fillText('S',mx-mw*.3,y+1);g.fillText('N',mx+mw*.3,y+1);g.textBaseline='alphabetic';g.textAlign='left';
  for(let i=0;i<7;i++){g.beginPath();g.ellipse(gx-30+i*10,y,10,gr,0,-pi/2,pi/2);g.strokeStyle=MIS;g.lineWidth=5;g.stroke()}
  /* simlar va galvanometr */const qx=w/2,qy=h*.86,qr=Math.min(h*.15,58);line(g,[[gx-30,y+gr],[gx-30,qy-qr*.4],[qx+qr,qy-8]],{color:MIS,w:3});line(g,[[gx+30,y+gr],[gx+30,qy+4],[qx+qr,qy+4]],{color:MIS,w:3});g.beginPath();g.arc(qx,qy,qr,pi,0);g.closePath();g.fillStyle=C.soft;g.fill();g.strokeStyle=C.ink;g.lineWidth=2.4;g.stroke();for(let i=-4;i<=4;i++){const a=i*.28;line(g,[[qx+qr*.8*sin(a),qy-qr*.8*cos(a)],[qx+qr*.92*sin(a),qy-qr*.92*cos(a)]],{w:1.4,color:C.mut})}const a=Math.max(-1.2,Math.min(1.2,E));line(g,[[qx,qy-3],[qx+qr*.76*sin(a),qy-3-qr*.76*cos(a)]],{color:QIZ,w:3});dot(g,qx,qy-3,C.ink,4);
  const st=(x,v,yy)=>{if(Math.abs(v)>.05)arrow(g,x-Math.sign(v)*24,yy,x+Math.sign(v)*24,yy,{color:C.ink,w:2.4})};st(mx,vm,y-mh-22);st(gx,vg,y-gr-20)});
 const e=cv.el;let dx=0;e.style.touchAction='pan-y';e.addEventListener('pointerdown',v=>{const x=(v.offsetX-e.clientWidth/2)/(W*.95);sur=Math.abs(x-xm)<Math.abs(x-xg)?0:1;dx=(sur?xg:xm)-x;tx=null;kim=4;e.setPointerCapture(v.pointerId)});e.addEventListener('pointermove',v=>{if(sur<0){e.style.cursor='grab';return}const x=Math.max(-1.8,Math.min(1.8,(v.offsetX-e.clientWidth/2)/(W*.95)+dx));if(sur)yg=x;else ym=x});for(const n of['pointerup','pointercancel'])e.addEventListener(n,()=>sur=-1);
 let ym=null,yg=null,son=0;
 K.loop(cv,dt=>{if(K.still)return;dt=Math.max(dt,.004);const am=xm,ag=xg,V=.75*dt;if(tx){if(tx[0]==='m'){xm=Math.min(0,xm+V);if(xm>=0)tx=null}else if(tx[0]==='g'){xg=Math.max(-.9,xg-V);if(xg<=-.9)tx=null}else{xm+=V*.6;xg+=V*.6;if(xg>=1.6)tx=null}ym=yg=null}else{if(ym!==null)xm+=(ym-xm)*Math.min(1,dt*14);if(yg!==null)xg+=(yg-xg)*Math.min(1,dt*14)}
  vm=vm*.7+.3*(xm-am)/dt;vg=vg*.7+.3*(xg-ag)/dt;const q=(oq(xm-xg)-oq(am-ag))/dt;E+=(q*.62-E)*Math.min(1,dt*18);son+=dt;if(son>.12){son=0;ayt()}cv.draw()});
 function ayt(){const d=vm-vg,z=Math.abs(d)>.05;$('#q2-out').innerHTML=K.nrow([[t('magnit tezligi','speed of the magnet'),F(Math.abs(vm)<.03?0:vm,2)],[t('ğaltak tezligi','speed of the coil'),F(Math.abs(vg)<.03?0:vg,2)],[t('nisbiy tezlik','relative velocity'),F(z?d:0,2)]]);
  $('#q2-res').textContent=kim===3?t('Ikkalasi birga yursa, tok yöq','When both move together there is no current'):Math.abs(E)>.05?t('Strelka oğdi: ğaltakda tok bor','The needle moves: there is a current in the coil'):t('Tok yöq','No current');
  $('#q2-why').textContent=kim===1?t('Magnit harakatlanganda özgaruvçan magnit maydon elektr maydon hosil qiladi va zaryadlarni u haydaydi.','When the magnet moves, the changing magnetic field makes an electric field, and that drives the charges.'):kim===2?t('Ğaltak harakatlanganda elektr maydon yöq, zaryadlarni Lorens kuçi haydaydi. Strelka esa xuddi avvalgidek oğadi.','When the coil moves there is no electric field; the Lorentz force drives the charges. Yet the needle moves exactly as before.'):kim===3?t('Muhimi har birining tezligi emas, ular orasidagi farq. Eynşteynning 1905-yilgi maqolasi şu kuzatuvdan boşlanadi.','What matters is not each velocity but the difference between them. Einstein’s paper of 1905 begins with this observation.'):t('Tugmalardan birini bosing yoki magnit va ğaltakni qöl bilan suring.','Press a button, or drag the magnet and the coil by hand.')}K.onLang(()=>{ayt();cv.draw()});
})();
/* ===== 3-sahna: yoruğlikni quviş ===== */
(function(){
 let m='n',ph=0;const c=K.ctl('#q3-ctl',[{k:'v',uz:'Sizning tezligingiz',en:'Your speed',min:0,max:99.9,step:.1,v:50,u:'%'}],()=>ayt());
 K.seg('#q3-on',[['t','Otilgan töp','A thrown ball'],['n','Yoruğlik','Light']],'n',v=>{m=v;ayt()});
 const cv=K.canvas($('#q3'),(g,w,h)=>{const y0=h*.3,y1=h*.72,b=c.v/100;const u=1-b,uk=m==='n'?1:u;g.fillStyle=C.soft;g.fillRect(0,h*.5,w,h*.5);
  text(g,t('Yerdan qaraganda','Seen from the ground'),16,26,{size:16});text(g,t('Raketadan qaraganda','Seen from the rocket'),16,h*.5+26,{size:16});
  const T=ph%1,rk=(x,y)=>{g.save();g.translate(x,y);g.fillStyle=C.potl;g.beginPath();g.moveTo(34,0);g.quadraticCurveTo(12,-15,-26,-13);g.lineTo(-26,13);g.quadraticCurveTo(12,15,34,0);g.fill();g.fillStyle=QIZ;g.beginPath();g.moveTo(-26,-13);g.lineTo(-40,-22);g.lineTo(-34,0);g.lineTo(-40,22);g.lineTo(-26,13);g.fill();g.fillStyle=C.bg;g.beginPath();g.arc(8,0,6,0,7);g.fill();g.restore()},nur=(x,y)=>{if(m==='n')K.wave(g,Math.max(4,x-70),y,x,y,{color:'#d08a00',l:14,a:9,w:3});else{g.beginPath();g.arc(x,y,11,0,7);g.fillStyle='#d08a00';g.fill()}};
  const x0=w*.12,D=w*.8;/* Yerda: nur 1, raketa b */line(g,[[0,y0+34],[w,y0+34]],{w:1,color:C.mut});for(let i=0;i<=10;i++)line(g,[[x0+D*i/10,y0+34],[x0+D*i/10,y0+42]],{w:1.4,color:C.mut});rk(x0+D*b*T,y0);nur(x0+40+(D-40)*T,y0-0);
  line(g,[[0,y1+34],[w,y1+34]],{w:1,color:C.mut});const sh=(b*T*D)%(D/10);for(let i=0;i<=12;i++){const x=x0+D*i/10-sh;line(g,[[x,y1+34],[x,y1+42]],{w:1.4,color:C.mut})}rk(x0,y1);nur(x0+40+(D-40)*T*uk,y1);if(m==='n'&&b>.02){const x=x0+40+(D-40)*T*u;g.globalAlpha=.4;g.setLineDash([4,4]);line(g,[[x,y1-24],[x,y1+24]],{color:C.energy,w:2,dash:[4,4]});g.globalAlpha=1;text(g,t('Galiley kutgan joy','where Galileo expects it'),x+6,y1-26,{size:14,color:C.energy,max:w})}});
 K.loop(cv,dt=>{if(K.still){ph=.6;return}ph+=dt*.34;cv.draw()});if(K.still)ph=.6;
 function ayt(){const b=c.v/100,V=m==='n'?299792:100,n=m==='n'?' km/s':' km/'+t('soat','h');$('#q3-out').innerHTML=K.nrow([[t('sizning tezligingiz','your speed'),AS.son(V*b)+n],[t('kutilgan tezlik: ayiramiz','expected by subtraction'),AS.son(V*(1-b))+n],[m==='n'?t('tajribada ölçangan tezlik','speed actually measured'):t('ölçangan tezlik','measured speed'),AS.son(m==='n'?V:V*(1-b))+n]]);
  $('#q3-why').textContent=m==='n'?t('Qança tez uçmang, yoruğlik sizdan har doim bir xil tezlikda qoçadi. Töp uçun töğri bölgan ayiriş qoidasi bu yerda işlamaydi, demak vaqt va masofa haqidagi tasavvurimizni özgartiriş kerak.','However fast you fly, light runs away from you at the same speed. The rule of subtraction, right for a ball, fails here, so our ideas of time and distance have to change.'):t('Töp 100 km/soat bilan uçyapti. Siz tezlaşgan sari u sekinroq uzoqlaşadi, 99,9 foizda esa deyarli yoningizda turadi.','The ball flies at 100 km/h. The faster you go, the more slowly it recedes; at 99.9 per cent it almost hangs beside you.');cv.draw()}K.onLang(ayt);
})();
})();
