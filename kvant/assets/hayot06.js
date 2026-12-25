/* 6-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F,say}=K,A=RANG,pi=Math.PI,rnd=Math.random,sin=Math.sin,cos=Math.cos;
/* ===== 1-sahna: arqon ===== */
(function(){
 let ph=0,amp=.2;const got=new Set();const c=K.ctl('#q1-ctl',[{k:'f',uz:'Qölni silkitiş tezligi',en:'How fast you shake',min:.5,max:5.4,step:.05,v:1.4,u:''}],()=>{tell()});
 const near=()=>{const n=Math.round(c.f);return Math.abs(c.f-n)<.08&&n>0?n:0};
 K.btns('#q1-btn',[['Yuqoriroq sathni topiş','Find the next level',()=>{const n=near();c.set({f:n?(n>=5?1:n+1):Math.min(5,Math.max(1,Math.ceil(c.f)))});tell()}]]);
 function tell(){const n=near();if(n)got.add(n);$('#q1-res').innerHTML=n?t(`Turğun şakl topildi: <b>${n}</b> ta qavariq`,`A steady shape: <b>${n}</b> ${n>1?'loops':'loop'}`):t('Arqon tartibsiz siltanyapti','The rope only jerks about');
  $('#q1-why').textContent=got.size>=5?t('Beşta sathni ham topdingiz! Oraliq şakllar yöq: arqon uzunligiga faqat butun sondagi qavariqlar siğadi. Örada qamalgan elektron energiyasi ham şuning uçun zina-zina böladi.','You have found all five levels! There are no shapes in between: only a whole number of loops fits the length of the rope. This is why the energy of an electron trapped in a well goes up in steps.')
   :n?t('Arqonga qavariqlarning butun soni aniq siğdi. Endi keyingi zinani toping.','A whole number of loops fits the rope exactly. Now find the next step.')
   :t('Tezlikni asta özgartiring: baʼzi tezliklarda arqon birdan çiroyli turğun şaklga kiradi.','Change the speed slowly: at certain speeds the rope suddenly takes a neat, steady shape.')}
 const cv=K.canvas($('#q1'),(g,w,h)=>{const sm=w<700,x0=sm?40:w*.09,x1=sm?w*.66:w*.66,y0=h*.5,H=h*.3;g.fillStyle='#1b1646';g.fillRect(0,h*.88,w,h*.12);g.fillStyle='#4a43a0';g.fillRect(0,h*.88,w,2);
  /* ustun */g.fillStyle=A.tun;g.fillRect(x1,h*.18,12,h*.7);
  /* odam */const yh=y0+7*sin(ph),px=x0-(sm?14:34);g.strokeStyle=A.nil;g.lineWidth=sm?13:22;g.lineCap='round';g.beginPath();g.moveTo(px,y0+8);g.lineTo(px,h*.72);g.stroke();g.strokeStyle=A.tun;g.lineWidth=sm?7:10;g.beginPath();g.moveTo(px-3,h*.74);g.lineTo(px-9,h*.88);g.moveTo(px+3,h*.74);g.lineTo(px+9,h*.88);g.stroke();g.strokeStyle='#e8a06a';g.lineWidth=sm?6:9;g.beginPath();g.moveTo(px,y0+10);g.lineTo(x0,yh);g.stroke();g.lineCap='butt';g.fillStyle='#e8a06a';g.beginPath();g.arc(px,y0-(sm?14:24),sm?10:15,0,7);g.fill();g.fillStyle=A.qirmizi;g.beginPath();g.arc(px,y0-(sm?17:29),sm?10:15,pi,0);g.fill();
  const f=c.f,S=u=>sin(pi*f*u)/Math.max(.1,1),N=near();if(N)for(const s of[-1,1])K.line(g,Array.from({length:101},(_,i)=>[x0+(x1-x0)*i/100,y0+s*amp*H*sin(pi*f*(1-i/100))]),{color:'#efedff55',w:2,dash:[5,6]});
  const p=[];for(let i=0;i<=160;i++){const u=1-i/160;let y=amp*H*sin(pi*f*u)*cos(ph);if(!N)y+=amp*H*.5*sin(pi*f*u*1.7+ph*.7)*sin(pi*u)*sin(ph*1.3+u*4);p.push([x0+(x1-x0)*i/160,y0+y+(i<12?(yh-y0)*(1-i/12):0)])}K.line(g,p,{color:'#fff',w:9});K.line(g,p,{color:A.qirmizi,w:5});
  /* zinalar: E ~ n² */const lx=sm?w*.74:w*.75,lw=sm?w*.22:w*.18,Y=e=>h*.88-e/26*h*.76;for(let n=1;n<=5;n++){const y=Y(n*n),on=got.has(n);K.line(g,[[lx,y],[lx+lw,y]],{color:on?A.qirmizi:'#efedff44',w:n===N?7:4});say(g,on?`${n}`:'?',lx+lw+6,y+5,{b:1,s:15,c:on?A.qirmizi:'#efedff88'})}K.line(g,[[lx,Y(f*f)],[lx+lw,Y(f*f)]],{color:A.nil,w:2,dash:[4,4]});say(g,t('energiya','energy'),lx,h*.88+18,{s:14.5,c:A.oq})});
 K.loop(cv,dt=>{ph+=dt*(3+c.f*2.2);const T=near()?1:.28;amp+=(T-amp)*Math.min(1,dt*3);cv.draw()});if(K.still){ph=0;amp=.8}K.onLang(()=>{tell();cv.draw()});
})();
/* ===== 2-sahna: kvant nuqtalar ===== */
(function(){
 let T=0;const col=nm=>QM.waveRGB(nm);
 const lam=d=>1239.84/QM.brus(d/2),name=l=>l<450?['binafşa','violet']:l<485?['kök','blue']:l<510?['havorang','cyan']:l<565?['yaşil','green']:l<590?['sariq','yellow']:l<620?['töq sariq','orange']:['qizil','red'];
 const c=K.ctl('#q2-ctl',[{k:'d',uz:'Zarraça diametri',en:'Diameter of the grain',min:3.4,max:7,step:.1,v:4.2,u:'nm'}],()=>{tell();cv.draw()});
 function tell(){const l=lam(c.d),n=name(l);$('#q2-res').innerHTML=t(`Rangi: <b>${n[0]}</b>, tölqin uzunligi ${F(l,0)} nm`,`Colour: <b>${n[1]}</b>, wavelength ${F(l,0)} nm`);$('#q2-why').textContent=c.d<4.6?t('Kiçik zarraçada elektronga joy tor, uning energiyasi katta. Katta energiyali yoruğlik kök va yaşil böladi.','In a small grain the electron has little room and its energy is high. High-energy light is blue and green.'):c.d<5.8?t('Zarraça kattalaşgani sari elektronga joy kengayadi, energiyasi kamayadi va rang qizilga qarab siljiydi. Modda esa öşa-öşa!','As the grain grows, the electron gets more room, its energy falls and the colour shifts towards red. The substance is still the same!'):t('Katta zarraçalar qizil nur çiqaradi. Bundan ham katta kristallda rang ölçamga boğliq bölmay qoladi.','Large grains give red light. In a still larger crystal the colour no longer depends on the size.')}
 const cv=K.canvas($('#q2'),(g,w,h)=>{const sm=w<700,n=sm?5:7,vw=(sm?w:w*.58)/n,yt=sm?h*.52:h*.2,vh=sm?h*.36:h*.6;
  for(let i=0;i<n;i++){const d=3.6+i*(6.6-3.6)/(n-1),C0=col(lam(d)),x=vw*(i+.5)+(sm?0:w*.02),W=vw*.52,on=Math.abs(d-c.d)<=.25;const gr=g.createRadialGradient(x,yt+vh*.62,2,x,yt+vh*.62,vw*.9);gr.addColorStop(0,K.css(C0,.5));gr.addColorStop(1,K.css(C0,0));g.fillStyle=gr;g.fillRect(x-vw,yt-20,vw*2,vh+60);g.fillStyle='#ffffff22';g.beginPath();g.roundRect(x-W/2,yt,W,vh,[4,4,W/2,W/2]);g.fill();g.fillStyle=K.css(C0);g.beginPath();g.roundRect(x-W/2+3,yt+vh*.3,W-6,vh*.7-3,[2,2,W/2-3,W/2-3]);g.fill();g.fillStyle='#fff';g.fillRect(x-W/2-3,yt-5,W+6,7);if(on){g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.roundRect(x-W/2-5,yt-9,W+10,vh+15,[5,5,W/2+4,W/2+4]);g.stroke()}say(g,F(d,1),x,yt+vh+24,{a:'center',s:14.5,b:on})}
  const cx=sm?w/2:w*.82,cy=sm?h*.23:h*.5,R=(sm?h*.052:h*.095)*Math.sqrt(1)*c.d/2.0*(sm?.95:.9),C1=col(lam(c.d));const gr=g.createRadialGradient(cx,cy,R*.5,cx,cy,R*2.1);gr.addColorStop(0,K.css(C1,.75));gr.addColorStop(1,K.css(C1,0));g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R*2.1,0,7);g.fill();g.fillStyle='#0c0828';g.strokeStyle=K.css(C1);g.lineWidth=4;g.beginPath();for(let i=0;i<8;i++)g.lineTo(cx+R*cos(i*pi/4+.39),cy+R*sin(i*pi/4+.39));g.closePath();g.fill();g.stroke();
  const E=1/c.d,p=[];for(let i=0;i<=60;i++){const u=i/60;p.push([cx-R*.86+R*1.72*u,cy-R*.62*sin(pi*u)*cos(T*22*E)])}K.line(g,p,{color:K.css(C1),w:4});
  for(let i=0;i<6;i++){const a=i*pi/3+.3,r0=R*1.15+((T*40+i*13)%26);K.wave(g,cx+r0*cos(a),cy+r0*sin(a),cx+(r0+34)*cos(a),cy+(r0+34)*sin(a),{color:K.css(C1),l:5+5*(lam(c.d)-420)/240,a:3.4,w:2})}
  if(!sm)say(g,t('raqamlar: zarraça diametri, nm','numbers: diameter of the grain, nm'),w*.03,h*.09,{s:14.5,c:'#d6d2f5'})});
 K.loop(cv,dt=>{T+=dt;cv.draw()});K.onLang(()=>{tell();cv.draw()});
})();
/* ===== 3-sahna: derazadagi aks ===== */
(function(){
 let P=[],nx=0,cnt=[0,0],day=0;const c=K.ctl('#q3-ctl',[{k:'n',uz:'Şişaning sindiriş körsatkiçi',en:'Refractive index of the pane',min:1,max:4,step:.01,v:1.5,u:''}],()=>{cnt=[0,0];tell();cv.draw()});
 K.btns('#q3-pre',[['Suv','Water',1.33],['Deraza oynasi','Window glass',1.5],['Olmos','Diamond',2.42]].map(p=>[p[0],p[1],()=>{c.set({n:p[2]});cnt=[0,0];tell();cv.draw()}]));K.seg('#q3-d',[[0,'Keçasi','Night'],[1,'Kunduzi','Daytime']],0,v=>{day=v;tell();cv.draw()});
 const R=()=>((c.n-1)/(c.n+1))**2;
 function tell(){const N=cnt[0]+cnt[1];$('#q3-res').innerHTML=t(`Bitta sirtdan qaytadigan uliş: <b>${F(R()*100,1)}%</b>. Qaytdi ${cnt[1]}, ötdi ${cnt[0]}`,`Share reflected by one surface: <b>${F(R()*100,1)}%</b>. Returned ${cnt[1]}, passed ${cnt[0]}`);
  $('#q3-why').textContent=c.n<1.02?t('Körsatkiçlar teng bölsa, çegara yöq va heç narsa qaytmaydi.','If the indices are equal, there is no boundary and nothing returns.')
   :day?t('Kunduzi ham oynadan xuddi şunça yoruğlik qaytadi, lekin köçadan kelayotgan yoruğlik ança kuçli, şuning uçun aksingiz körinmaydi.','In the daytime the glass returns just as much light, but far more light comes from outside, so you do not see your reflection.')
   :t('Oyna şaffof, yöl oçiq, lekin fotonlarning bir qismi baribir orqaga qaytadi. Elektron ham energiyasi yetarli bölsa-da, potensial pöğonadan qisman qaytadi.','The glass is transparent and the way is open, yet some of the photons still turn back. An electron, too, is partly reflected from a potential step even when it has enough energy.')}
 const cv=K.canvas($('#q3'),(g,w,h)=>{const sm=w<700,gx=w*.56,gw=sm?14:22;g.fillStyle=day?'#7fc7ff':'#1b1646';g.fillRect(gx,0,w-gx,h);g.fillStyle='#3a35a0';g.fillRect(0,0,gx,h);g.fillStyle='#24319f';g.fillRect(0,h*.86,gx,h*.14);
  /* köça */const bs=[[.62,.42],[.72,.3],[.83,.5],[.93,.36]];for(const[x,y]of bs){g.fillStyle=day?'#f3e3b6':'#0f1650';g.fillRect(x*w-w*.045,y*h,w*.09,h);for(let i=0;i<3;i++)for(let k=0;k<6;k++){g.fillStyle=day?'#4a7fb0':(i*7+k*5+Math.floor(x*50))%4?'#0a0f3a':'#ffcb5c';g.fillRect(x*w-w*.034+i*w*.026,y*h+12+k*h*.1,w*.014,h*.05)}}if(day){g.fillStyle='#ffcb5c';g.beginPath();g.arc(w*.93,h*.16,h*.08,0,7);g.fill()}else{g.fillStyle='#fff';g.beginPath();g.arc(w*.93,h*.16,h*.06,0,7);g.fill();g.fillStyle='#1b1646';g.beginPath();g.arc(w*.945,h*.145,h*.052,0,7);g.fill()}
  const man=(x,s,a)=>{g.save();g.globalAlpha=a;g.fillStyle=A.qirmizi;g.beginPath();g.roundRect(x-s*.3,h*.52,s*.6,h*.36,[s*.3,s*.3,0,0]);g.fill();g.fillStyle='#e8a06a';g.beginPath();g.arc(x,h*.42,s*.23,0,7);g.fill();g.fillStyle=A.tun;g.beginPath();g.arc(x,h*.4,s*.23,pi,0);g.fill();g.restore()};const s=h*.4;
  if(c.n>1.02)man(gx+(gx-w*.2)*.62,s*.92,(day?.05:.9)*Math.min(.85,.28+R()*1.8));man(w*.2,s,1);
  /* çiroq */g.fillStyle=A.zar;g.beginPath();g.moveTo(w*.34-22,h*.12);g.lineTo(w*.34+22,h*.12);g.lineTo(w*.34+12,0);g.lineTo(w*.34-12,0);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(w*.34,h*.13,9,0,7);g.fill();
  g.fillStyle='#ffffff55';g.fillRect(gx,0,gw,h);g.fillStyle='#fff';g.fillRect(gx,0,3,h);for(const p of P)K.dot(g,p.x*w,p.y*h,p.r?A.pushti||'#ff9cc2':A.zar,5);say(g,t('xona','room'),12,24,{s:15});say(g,t('köça','street'),w-12,24,{s:15,a:'right',c:day?A.tun:'#fff'})});
 K.loop(cv,dt=>{nx-=dt;if(nx<0){nx=.05;P.push({x:.34,y:.14+rnd()*.05,vy:(rnd()*.75)/.22*.36,vx:.36})}let ch=0;P=P.filter(p=>{const o=p.x;p.x+=p.vx*dt;p.y+=p.vy*dt*.9;if(o<.56&&p.x>=.56){if(rnd()<R()){p.vx=-p.vx;p.r=1;p.x=.559;cnt[1]++}else cnt[0]++;ch=1}return p.x>-.02&&p.x<1.02&&p.y<1.02});if(ch)tell();cv.draw()});K.onLang(()=>{tell();cv.draw()});
})();
})();
