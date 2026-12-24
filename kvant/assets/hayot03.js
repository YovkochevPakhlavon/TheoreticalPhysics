/* 3-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F,css,say,rej}=K,A=ATLAS,pi=Math.PI,rnd=Math.random;
/* sarlavha: ikki tirqiş manzarasi */
(function(){let ph=0;const cv=K.canvas($('#band'),(g,w,h)=>{IKAT(g,0,0,w,h,u=>{const x=(u-.5)*2;return .04+.96*Math.exp(-((x/.52)**2))*Math.cos(x*(w<700?9:15))**2},u=>u*(w<700?30:70)+ph,[A.qirmizi,A.zar,A.oq,A.nil,A.tun],{step:w<700?3:4,seed:8})});if(!K.still)K.loop(cv,dt=>{ph-=dt*1.2;cv.draw()})})();
/* ===== 1-sahna: ikki eşik ===== */
(function(){
 let md='b',eye=0,q=0,fly=[],H=new Array(46).fill(0),N=0,hits=[],ph=0,fr=0;const D=.17,kk=58,XW=.38,XS=.86; // eşiklar oraliği va ekran, balandlik ulişida
 const geo=y=>{const L=1.05,r1=Math.hypot(L,y-D),r2=Math.hypot(L,y+D);return[r1,r2]},env=y=>Math.exp(-((y/.34)**2)),wv=y=>{const[a,b]=geo(y);return Math.cos(kk*(a-b)/2)**2*env(y)},balls=y=>Math.exp(-(((y-.21)/.055)**2))+Math.exp(-(((y+.21)/.055)**2)),
  P=()=>md==='b'?balls:md==='e'&&eye?env:wv;
 K.seg('#q1-m',[['b','Böyoqli töplar','Paint balls'],['w','Suv tölqini','Water waves'],['e','Elektronlar','Electrons']],'b',v=>{md=v;clr()});
 const ew=$('#q1-eye');K.seg('#q1-eye',[[0,'Kuzatmaymiz','Do not watch'],[1,'Eşikka çiroq qöyamiz','Put a lamp at the doors']],0,v=>{eye=v;clr()});
 const clr=()=>{H.fill(0);N=0;hits=[];fly=[];q=0;ew.hidden=md!=='e';$('#q1-btn').hidden=md==='w';tell();cv.draw()};
 const hit=y=>{N++;hits.push([y,rnd()]);if(hits.length>900)hits.shift();const i=Math.floor((y+.5)*46);if(i>=0&&i<46)H[i]++};
 K.btns('#q1-btn',[['1 ta otiş','Send 1',()=>add(1)],['300 ta otiş','Send 300',()=>add(300)],['Tozalaş','Clear',()=>clr()]]);
 const add=n=>{if(K.still){for(let i=0;i<n;i++)hit(rej(P(),-.48,.48));tell();cv.draw()}else q+=n};
 function tell(){$('#q1-res').innerHTML=md==='w'?t('Tölqin ikkala eşikdan <b>birdaniga</b> ötadi','The wave goes through <b>both</b> doors at once'):t(`Ekranga tegdi: <b>${N}</b>`,`Reached the wall: <b>${N}</b>`);
  $('#q1-why').textContent=md==='b'?t('Töp yo birinçi, yo ikkinçi eşikdan ötadi. Ekranda ikkita töda hosil böladi. Bu kutilgan natija.','A ball goes through one door or the other. Two heaps of marks form on the wall. This is what we expect.')
   :md==='w'?t('Ikki eşikdan çiqqan tölqinlar bir joyda kuçayadi, boşqa joyda bir-birini söndiradi. Ekranda yöl-yöl manzara hosil böladi.','The waves from the two doors strengthen each other in some places and cancel in others. The wall shows stripes.')
   :eye?t('Endi har bir elektron qaysi eşikdan ötganini bilamiz. Yöl-yöl manzara esa yöqoldi! Kuzatişning özi natijani özgartirdi.','Now we know which door each electron used. And the stripes are gone! Watching has changed the result.')
   :N<40?t('Elektron ekranda töpdek bitta nuqta qoldiradi. Köproq oting va nuqtalar qayerga yiğilişiga qarang.','An electron leaves one dot, just like a ball. Send more and watch where the dots gather.')
   :t('Har bir elektron bitta nuqta qoldirdi, lekin nuqtalar suvdagidek yöl-yöl bölib yiğildi. Elektronlar bittadan uçsa ham şunday böladi.','Each electron left a single dot, yet the dots gather in stripes, just like the water. This happens even when the electrons fly one by one.')}
 let img=null,ic=document.createElement('canvas');
 const cv=K.canvas($('#q1'),(g,w,h)=>{const xw=w*XW,xs=w*XS,Y=y=>h/2+y*h,dr=h*.055,R=(xs-xw)/h/1.05;g.fillStyle='#ffc421';g.fillRect(0,0,w,h);
  if(md==='w'){const s=5,W=Math.ceil(xs/s),Hh=Math.ceil(h/s);ic.width=W;ic.height=Hh;const x=ic.getContext('2d'),im=x.createImageData(W,Hh);for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){const X=i*s,yy=(j*s-h/2)/h;let v;if(X<xw)v=Math.cos(kk*(X/h/R)*.55-ph)*.8;else{const dx=(X-xw)/h/R,a=Math.hypot(dx,yy-D),b=Math.hypot(dx,yy+D);v=(Math.cos(kk*a-ph)/Math.sqrt(a+.05)+Math.cos(kk*b-ph)/Math.sqrt(b+.05))*.42}
    const o=4*(j*W+i),u=Math.max(-1,Math.min(1,v));im.data[o]=u>0?255*(1-u*.0):35+(1+u)*220;im.data[o+1]=u>0?196+u*59:(1+u)*140+56;im.data[o+2]=u>0?33+u*222:33+(-u)*180;im.data[o+3]=255}x.putImageData(im,0,0);g.imageSmoothingEnabled=true;g.drawImage(ic,0,0,W*s,Hh*s)}
  /* devor */
  g.fillStyle=A.tun;const e1=Y(-D),e2=Y(D);g.fillRect(xw-7,0,14,e1-dr);g.fillRect(xw-7,e1+dr,14,e2-e1-2*dr);g.fillRect(xw-7,e2+dr,14,h-e2-dr);
  if(md==='e'&&eye){for(const y of[e1,e2]){g.fillStyle='#ffffffaa';g.beginPath();g.moveTo(xw+4,y);g.lineTo(xw+44,y-24);g.lineTo(xw+44,y+24);g.fill()}g.fillStyle='#fff';g.beginPath();g.ellipse(xw+62,h/2,17,10,0,0,7);g.fill();g.strokeStyle=A.tun;g.lineWidth=2.5;g.stroke();g.fillStyle=A.tun;g.beginPath();g.arc(xw+59,h/2,5,0,7);g.fill()}
  /* ekran */
  g.fillStyle='#fff';g.fillRect(xs,0,w-xs,h);g.fillStyle=A.tun;g.fillRect(xs-2,0,4,h);const c=md==='b'?A.qirmizi:A.nil;
  if(md==='w'){g.fillStyle=A.nil;g.beginPath();g.moveTo(xs,0);for(let y=0;y<=h;y+=2)g.lineTo(xs+2+(w-xs-14)*wv((y-h/2)/h),y);g.lineTo(xs,h);g.fill()}
  else{const M=Math.max(8,...H);g.globalAlpha=.35;g.fillStyle=c;H.forEach((n,i)=>{g.fillRect(xs+2,i*h/46+.5,(w-xs-10)*n/M,h/46-1)});g.globalAlpha=1;for(const[y,u]of hits){g.beginPath();g.arc(xs+8+u*(w-xs-16),Y(y),md==='b'?3.6:2.4,0,7);g.fill()}}
  /* manba va uçayotganlar */
  if(md!=='w'){g.fillStyle=A.tun;g.beginPath();g.roundRect(-8,h/2-24,38,48,8);g.fill();for(const f of fly){const p=f.p,x0=30,Xb=xw,yb=Y(f.d);let x,y;if(p<1){x=x0+(Xb-x0)*p;y=h/2+(yb-h/2)*p}else{x=Xb+(xs-Xb)*(p-1);y=yb+(Y(f.y)-yb)*(p-1)}
    if(md==='e'&&!eye){if(!f.w)continue;const n=(p<1?0:p-1)*(xs-xw)*1.1;if(p<1){g.strokeStyle=A.nil;g.lineWidth=2;for(let i=-2;i<=2;i++){g.globalAlpha=.75-.25*Math.abs(i);g.beginPath();g.moveTo(x+i*7,h/2-h*.27);g.lineTo(x+i*7,h/2+h*.27);g.stroke()}}else{g.save();g.beginPath();g.rect(xw+7,0,xs-xw-9,h);g.clip();g.strokeStyle=A.nil;g.lineWidth=2;for(const yy of[e1,e2])for(let i=0;i<4;i++){const r=n-i*8;if(r>0){g.globalAlpha=.65*(1-i/4);g.beginPath();g.arc(xw,yy,r,-pi/2,pi/2);g.stroke()}}g.restore()}g.globalAlpha=1}
    else{g.fillStyle=c;g.beginPath();g.arc(x,y,md==='b'?8:5,0,7);g.fill();if(md==='e'&&p>.97&&p<1.12){g.fillStyle='#fff';g.beginPath();g.arc(xw,yb,15,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(xw,yb,6,0,7);g.fill()}}}}});
 let nt=0,lw=0;K.loop(cv,dt=>{ph+=dt*7;lw-=dt;if(md==='w'){if(++fr%2)cv.draw();return}if(!q&&!fly.length)return;nt-=dt;const gap=q>60?.012:.3;while(q&&nt<=0){nt+=gap;q--;const y=rej(P(),-.48,.48);const w=lw<=0;if(w)lw=.45;fly.push({p:0,w,y,d:md==='b'?(y>0?D:-D):(rnd()<.5?D:-D)})}if(nt<0)nt=0;let ch=false;fly=fly.filter(f=>{f.p+=dt*1.9;if(f.p>=2){hit(f.y);ch=true;return false}return true});if(ch)tell();cv.draw()});
 K.onLang(()=>{tell();cv.draw()});clr();
})();
/* ===== 2-sahna: ölçamlar çizğiçi ===== */
(function(){
 const O=[['Yurayotgan odam','A walking person',70,1.4,1.7],['Uçayotgan futbol töpi','A flying football',.43,25,.22],['Çang zarrasi','A speck of dust',1e-9,.001,1e-4],['Fulleren C₆₀','A C₆₀ molecule',1.197e-24,200,7e-10],['Neytron','A neutron',1.675e-27,2200,1.7e-15],['Elektron','An electron',9.109e-31,5.93e6,0]];let i=0,P=-34,S=0,ph=0;const L=o=>K.lg(6.62607e-34/o[2]/o[3]);
 K.seg('#q2-on',O.map((o,j)=>[j,o[0],o[1]]),0,v=>{i=v;if(K.still){P=L(O[i]);S=K.lg(O[i][4]||1e-19)}tell();cv.draw()});
 function tell(){const o=O[i],l=10**L(o);$('#q2-out').innerHTML=K.nrow([[t('Tölqin uzunligi','Wavelength'),K.S(K.lg(l),2)+' m'],[t('Atomga nisbatan','Compared with an atom'),l<1e-11?t(`${K.S(K.lg(1e-10/l),1)} marta kiçik`,`${K.S(K.lg(1e-10/l),1)} times smaller`):t('deyarli teng','almost equal')]]);
  $('#q2-why').textContent=i<3?t('Tölqinni payqaş uçun uni özidek mayda tirqişdan ötkaziş kerak. Bunday tirqiş tabiatda yöq, şuning uçun tepilgan töp doim aniq bir yöldan uçadi.','To notice a wave you must pass it through a gap as small as the wave itself. No such gap exists in nature, and that is why a kicked ball always follows one definite path.')
   :i===3?t('Bu 60 ta atomdan iborat molekula. Uning tölqini 1999-yilda juda mayda panjara yordamida haqiqatan kuzatilgan.','This is a molecule of 60 atoms. Its wave was actually observed in 1999 with a very fine grating.')
   :t('Tölqin uzunligi atomlar orasidagi masofa bilan barobar. Kristall bunday zarralar uçun tayyor panjara, uning yordamida olimlar moddaning içki tuzilişini köradi.','The wavelength equals the distance between atoms. A crystal is a ready-made grating for such particles, and scientists use it to see the inner structure of matter.')}
 const MK=[[-15,'proton','proton'],[-10,'atom','atom'],[-7,'virus','virus'],[-4,'soç tolasi','hair'],[0,'odam','person']];
 const cv=K.canvas($('#q2'),(g,w,h)=>{g.fillStyle='#250711';g.fillRect(0,0,w,h);const m=w<700?20:Math.max(40,(w-1160)/2+20),X=e=>m+(w-2*m)*(e+36)/37.5,y0=h*.6,sm=w<700;
  /* tölqin: ikat tasma */
  const x=X(P),W=Math.max(46,(w-2*m)*.12);const bx=Math.max(m,Math.min(w-m-W,x-W/2));IKAT(g,bx,h*.12,W,h*.3,u=>.25+.7*Math.sin(pi*u),u=>u*4*pi-ph,[A.nil,A.zar,A.oq,A.qirmizi,A.tun],{step:3,seed:2});g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(bx,h*.12,W,h*.3);say(g,t('uning tölqini','its wave'),Math.max(m,Math.min(w-m-90,bx+W/2-45)),h*.12-10,{b:1,s:16,c:A.zar});
  K.line(g,[[x,h*.42],[x,y0]],{color:A.zar,w:3});K.line(g,[[m,y0],[w-m,y0]],{color:'#fff',w:3});
  for(let e=-36;e<=1;e++)K.line(g,[[X(e),y0-(e%5?5:9)],[X(e),y0+(e%5?5:9)]],{color:'#ffffffaa',w:1.4});for(let e=-35;e<=0;e+=sm?10:5)K.text(g,`10^{${e?'−'+-e:0}}`,X(e),y0+28,{align:'center',size:15,color:'#f3cdd7',halo:0});say(g,t('metr','metres'),w-m,sm?y0-46:y0+28,{a:'right',s:14,c:'#f3cdd7'});
  MK.forEach(([e,a,b],k)=>{const y=y0+(sm?56+20*(k%3):58);K.line(g,[[X(e),y0+36],[X(e),y-13]],{color:'#ffffff66',w:1});say(g,t(a,b),X(e),y,{a:e>-2?'right':'center',s:sm?13.5:15})});
  if(O[i][4]){const s=X(S);g.fillStyle=A.pushti;g.beginPath();g.moveTo(s,y0-4);g.lineTo(s-9,y0-20);g.lineTo(s+9,y0-20);g.fill();const nr=Math.abs(s-x)<130;say(g,t('özining ölçami','its own size'),Math.max(m+60,Math.min(w-m-50,s)),nr?y0-26:y0-28,{a:'center',s:15,c:A.pushti});
   if(s-x>190){const ym=y0-46;K.line(g,[[x+12,ym],[s-12,ym]],{color:'#ffffff66',w:1.4,dash:[4,5]});const n=Math.round(S-P);K.text(g,t(`10^{${n}} marta`,`10^{${n}} times`),(x+s)/2,ym-8,{align:'center',size:18,color:'#fff',halo:0})}}});
 if(K.still){P=L(O[0]);S=K.lg(1.7)}K.loop(cv,dt=>{ph+=dt*3;const a=1-Math.exp(-dt*4);P+=(L(O[i])-P)*a;S+=(K.lg(O[i][4]||1e-19)-S)*a;cv.draw()});K.onLang(()=>{tell();cv.draw()});
})();
/* ===== 3-sahna: qisqa tovuşning notasi ===== */
(function(){
 let play=-1,ac=null;const c=K.ctl('#q3-ctl',[{k:'D',uz:'Tovuş qança davom etadi',en:'How long the sound lasts',min:3,max:600,step:1,v:400,log:true,sig:2,sl:2,u:'ms'}],()=>{tell();cv.draw()});
 const st=()=>c.D/4e3,sf=()=>1/(4*pi*st()),amp=f=>Math.exp(-((f-440)**2)/4/sf()**2);
 function go(){const D=c.D/1e3;play=0;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const n=Math.ceil(ac.sampleRate*D*1.5),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++){const s=i/ac.sampleRate-D*.75;d[i]=.5*Math.exp(-s*s/4/st()**2)*Math.sin(2*pi*440*s)}const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start()}catch(e){}if(K.still){play=-1}}
 K.btns('#q3-btn',[['Eşitiş','Listen',go],['Uzun nota','Long note',()=>{c.set({D:500});tell();cv.draw();go()}],['Qisqa tiq','Short click',()=>{c.set({D:5});tell();cv.draw();go()}]]);
 const KEY=Array.from({length:35},(_,i)=>({f:440*2**((i-17)/12),b:[1,4,6,9,11].includes((i-17+24)%12)})); // 440 Gs (lya) örtada
 function tell(){const n=KEY.filter(k=>amp(k.f)**2>.1).length;$('#q3-out').innerHTML=K.nrow([[t('Tovuş davomiyligi','Length of the sound'),K.G(c.D,2)+' ms'],[t('Çastota tarqoqligi','Spread of frequency'),'± '+K.G(sf(),2)+t(' Gs',' Hz')],[t('Jarangdagi klavişlar','Keys that sound'),String(Math.max(1,n))]]);
  $('#q3-why').textContent=c.D>30?t('Uzun tovuşning notasi aniq: bitta klaviş yonadi. Lekin u qaysi paytda jaranglaganini aniq aytib bölmaydi, u uzoq davom etdi.','A long sound has a definite note: one key lights up. But you cannot say exactly when it sounded, because it went on for so long.')
   :c.D>7?t('Tovuş qisqardi, vaqti aniqroq böldi. Buning evaziga nota yoyildi: qöşni klavişlar ham qatnaşyapti.','The sound is shorter and its moment more definite. In exchange the note has blurred: neighbouring keys take part too.')
   :t('Bu endi nota emas, oddiy “tiq” etgan tovuş. Qaçon jaranglagani aniq, lekin qaysi nota ekanini heç kim ayta olmaydi, hatto eng yaxşi musiqaçi ham.','This is no longer a note, just a click. We know exactly when it sounded, but nobody can say which note it was, not even the best musician.')}
 const cv=K.canvas($('#q3'),(g,w,h)=>{g.fillStyle='#ff8fab';g.fillRect(0,0,w,h);const sm=w<700,m=sm?14:Math.max(40,(w-1160)/2+20),W=w-2*m,h1=h*.42,y0=h1*.55;
  /* tovuş tölqini, 600 ms oyna */
  const p=[],N=Math.round(W*2);for(let i=0;i<=N;i++){const s=(i/N-.5)*.66,x=m+W*i/N;p.push([x,y0-h1*.4*Math.exp(-s*s/4/st()**2)*Math.sin(2*pi*s*(c.D<40?440:90))])}K.line(g,[[m,y0],[w-m,y0]],{color:'#1b165055',w:1});K.line(g,p,{color:A.nil,w:c.D<40?1.6:2});say(g,t('vaqt →','time →'),w-m,h1-2,{a:'right',s:14,c:'#1a1440'});
  if(play>=0){const x=m+W*(.5-c.D/1320*1.2+play/.66);K.line(g,[[x,8],[x,h1-14]],{color:A.qirmizi,w:3})}
  /* klaviatura */
  const wh=KEY.filter(k=>!k.b),kw=W/(sm?15:wh.length),off=sm?wh.findIndex(k=>Math.abs(k.f-440)<1)-7:0,yk=h1+26,hk=h-yk-12;let j=-off;const pos=[];for(const k of KEY){if(!k.b){pos.push([k,m+j*kw,kw]);j++}else pos.push([k,m+j*kw-kw*.3,kw*.6])}
  g.save();g.beginPath();g.rect(m,yk-24,W,h);g.clip();for(const pass of[0,1])for(const[k,x,ww]of pos)if(+k.b===pass){const a=amp(k.f)**2,H=k.b?hk*.6:hk;g.fillStyle=k.b?A.tun:'#fff';g.fillRect(x+1,yk,ww-2,H);g.globalAlpha=Math.min(1,a*1.1);g.fillStyle=A.qirmizi;g.fillRect(x+1,yk,ww-2,H);g.globalAlpha=1;g.strokeStyle=A.tun;g.lineWidth=1.6;g.strokeRect(x+.5,yk,ww-1,H)}g.restore();
  say(g,t('qaysi klavişlar jaranglaydi','which keys sound'),m,yk-9,{b:1,s:16,c:'#1a1440'})});
 K.loop(cv,dt=>{if(play<0)return;play+=dt;if(play>c.D/1e3*1.25+.05)play=-1;cv.draw()});K.onLang(()=>{tell();cv.draw()});
})();
})();
