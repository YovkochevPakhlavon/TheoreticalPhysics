/* 10-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F,G,C,text,line,dot,arrow}=K,pi=Math.PI,sin=Math.sin,cos=Math.cos,rnd=Math.random,hyp=Math.hypot,QIZ='#d0241c',KOK='#1746bd',MIS='#b4632c';
const son=n=>{const s=String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,K.lang()==='en'?',':' ');return s};

/* ===== 1-sahna: Yerning qalqoni ===== */
(function(){
 let on=true,yaw=-.35,pit=.22,Cs=8,P=[],iz=[],hit=[],n=0,yo=[0,0,0,0,0,0],last=0;const M=8e15; // μ0 m/4π, T·m³
 const c=K.ctl('#q1-ctl',[{k:'T',uz:'Zarralar (protonlar) energiyasi',en:'Energy of the particles (protons)',min:.05,max:20,step:.01,v:.3,log:true,sig:2,sl:2,u:'GeV'}],()=>{kuç();toza()});
 function kuç(){const q=EM.kin(c.T*1e9,EM.mp);Cs=Math.sqrt(M/(q.pc/EM.c))/10.371e6}kuç();
 K.seg('#q1-on',[[1,'Magnit yoqilgan','Magnet on'],[0,'Magnit öçirilgan','Magnet off']],1,v=>{on=!!v;toza()});
 K.btns('#q1-btn',[['Yondan','Side view',()=>{yaw=-.35;pit=.22;cv.draw()}],['Şimoliy qutb ustidan','From above the north pole',()=>{yaw=-.35;pit=1.45;cv.draw()}]]);
 const R0=()=>on?Math.max(5,Cs*1.6):5,XL=()=>on?Math.max(12,Cs*2):12;
 const yangi=()=>{const r=Math.sqrt(rnd())*R0(),a=rnd()*2*pi;return{x:[-XL(),r*cos(a),r*sin(a)],v:[1,0,0]}};
 const qad=p=>{if(on)return EM.styor(p,Cs*Cs,1);p.x[0]+=.2;return .2};
 function toza(){P=[];iz=[];hit=[];n=0;yo=[0,0,0,0,0,0];if(K.still){for(let i=0;i<9000;i++)otiş();}for(let i=0;i<110;i++){const p=yangi();p.d=rnd()*2.2*XL();p.q=[];P.push(p)}if(K.still)for(const p of P){for(let s=0;s<p.d&&hyp(...p.x)>1;){s+=qad(p);p.q.push([...p.x])}p.d=0}ayt();cv.draw();b2.draw()}
 /* bitta zarrani oxirigaça hisoblaş (körinmaydi, faqat statistika uçun) */
 function otiş(){const p=yangi(),y=[];const lim=1.5*XL();n++;for(let k=0;k<3500;k++){qad(p);const r=hyp(...p.x);if(r<7)y.push([p.x[0],p.x[1],p.x[2]]);if(r<1){tuş(p.x,y);return}if(r>lim)return}}
 function tuş(x,y){const r=hyp(...x),la=Math.asin(x[2]/r)*180/pi;yo[Math.min(5,Math.abs(la)/15|0)]++;hit.push([x[0]/r,x[1]/r,x[2]/r]);if(hit.length>900)hit.shift();if(y&&y.length>8){/* yölning Yerga yaqin oxirgi qismigina çiziladi */let L=0,k=y.length-1;while(k>0&&L<4.5){L+=hyp(y[k][0]-y[k-1][0],y[k][1]-y[k-1][1],y[k][2]-y[k-1][2]);k--}iz.push({y:y.slice(k),a:1});if(iz.length>5)iz.shift()}}
 const jami=()=>yo.reduce((a,b)=>a+b,0);
 function ayt(){const N=jami(),q=N?(yo[3]+yo[4]+yo[5])/N:0;$('#q1-res').innerHTML=t(`Uçib keldi: ${son(n)}. Yerga tuşdi: ${son(N)}`,`Arrived: ${son(n)}. Reached the ground: ${son(N)}`);
  $('#q1-why').textContent=!on?t('Magnitsiz Yerda himoya yöq: zarralar Quyoşga qaragan tomonning hamma yeriga, Toşkentga ham tuşadi.','Without its magnet the Earth is unprotected: particles hit the whole side that faces the Sun, Tashkent included.'):N<8?t('Zarralarning deyarli hammasi çetga burildi. Biroz kuting.','Almost all the particles were turned aside. Wait a little.'):q>.6?t(`Yetib kelganlarning ${Math.round(q*100)} foizi 45° kenglikdan yuqoriga tuşdi. Toşkentga (41°) bunday zarralar deyarli yetib kelmaydi.`,`Of those that got through, ${Math.round(q*100)} per cent landed above latitude 45°. Tashkent (41°) hardly receives such particles.`):t('Energiya katta bölsa, qalqon bunçalik ta’sir qilmaydi: zarralar pastroq kengliklarga ham yetib keladi.','At high energy the shield matters less: the particles also reach lower latitudes.').replace('’','ʼ')}
 /* köriniş: Quyoş çapda, z — Yer öqi yuqoriga */
 const cv=K.canvas($('#q1'),(g,w,h)=>{const S=Math.min(h*.2,w*.13),ox=w*(w<600?.5:.52),oy=h*.5,cy=cos(yaw),sy=sin(yaw),cp=cos(pit),sp=sin(pit);
  const Q=p=>{const a=p[0]*cy-p[1]*sy,b=p[0]*sy+p[1]*cy;/* b — bizdan uzoqqa */return[ox+a*S,oy-(p[2]*cp+b*sp)*S,p[2]*sp-b*cp]};
  const yer=(p)=>{const q=Q(p);return q[2]<0&&hyp(q[0]-ox,q[1]-oy)<S*.995};/* Yer orqasida */
  const çiz=(L,cl,wd,old,al=1)=>{g.strokeStyle=cl;g.lineWidth=wd;g.lineCap='round';g.globalAlpha=al;g.beginPath();let pen=0;for(const p of L){const q=Q(p);if((q[2]>=0)!==old){pen=0;continue}pen?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);pen=1}g.stroke();g.globalAlpha=1};
  const FL=[];if(on)for(let i=0;i<8;i++)for(const L of[1.7,2.6,4.2]){const f=i*pi/4+.2,m=Math.acos(Math.sqrt(1/L)),q=[];for(let k=0;k<=46;k++){const a=-m+2*m*k/46,r=L*cos(a)**2;q.push([r*cos(a)*cos(f),r*cos(a)*sin(f),r*sin(a)])}FL.push(q)}
  const qat=old=>{for(const q of FL)çiz(q,C.wave,1,old,old?.38:.2);for(const p of P)if(p.q.length>1)çiz(p.q,C.potl,1.4,old,.75);for(const z of iz)çiz(z.y,QIZ,2.4,old,Math.min(1,z.a*1.3))};
  /* tashqi yorug'lik: Quyoş tomondan */
  qat(false);
  g.beginPath();g.arc(ox,oy,S,0,7);const gr=g.createLinearGradient(ox-S*cy,0,ox+S*cy,0);gr.addColorStop(0,'#4d8fbe');gr.addColorStop(.5,'#2f6f9f');gr.addColorStop(1,'#123a58');g.fillStyle=gr;g.fill();g.save();g.clip();
  const pt=(la,lo)=>[cos(la)*cos(lo),cos(la)*sin(lo),sin(la)];
  g.strokeStyle='#ffffff55';g.lineWidth=1;const egri=(f,st,wd)=>{g.beginPath();let pen=0;for(let k=0;k<=72;k++){const q=Q(f(k/72*2*pi));if(q[2]<0){pen=0;continue}pen?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);pen=1}g.strokeStyle=st;g.lineWidth=wd;g.stroke()};
  for(const l of[-60,-30,0,30,60])egri(a=>pt(l*pi/180,a),'#ffffff50',l?1:1.8);for(let i=0;i<6;i++)egri(a=>[cos(a)*cos(i*pi/6),cos(a)*sin(i*pi/6),sin(a)],'#ffffff38',1);egri(a=>pt(41.3*pi/180,a),'#ffd36b',1.8);
  for(const q of hit){const p=Q(q);if(p[2]<0)continue;g.globalAlpha=.5;g.fillStyle='#8dffb0';g.beginPath();g.arc(p[0],p[1],4.2,0,7);g.fill();g.globalAlpha=1;g.fillStyle='#eafff0';g.beginPath();g.arc(p[0],p[1],1.5,0,7);g.fill()}g.restore();
  qat(true);
  /* zarralar uçi */for(const p of P)if(p.q.length){const q=Q(p.x);if(yer(p.x))continue;g.fillStyle=QIZ;g.beginPath();g.arc(q[0],q[1],2.4,0,7);g.fill()}
  /* qutblar va Toşkent kengligi */for(const[z,s]of[[1,t('Ş','N')],[-1,t('J','S')]]){const q=Q([0,0,1.16*z]);if(q[2]>-.6)text(g,s,q[0],q[1]+5,{align:'center',size:17})}
  {const a=yaw<-9?0:Math.atan2(-cos(yaw),-sin(yaw))+.75;/* öng old tomon */const q=Q(pt(41.3*pi/180,a));if(pit<1.2){const x=ox+S*1.5,y=oy-S*1.5;line(g,[[q[0],q[1]],[x,y+4]],{w:1,color:C.ink});text(g,t('Toşkent kengligi, 41°','Latitude of Tashkent, 41°'),x+4,y,{size:14.5,max:w})}}
  text(g,t('Quyoş tomondan','From the Sun'),14,24,{size:14.5});arrow(g,14,38,82,38,{color:QIZ,w:2,head:9})});
 const b2=K.canvas($('#q1b'),(g,w,h)=>{const N=jami(),m=Math.max(1,...yo),l=62,bw=w-l-58,rh=(h-34)/6;text(g,t('Qaysi kenglikka tuşdi','Where they landed, by latitude'),0,14,{size:14.5,halo:0});for(let i=0;i<6;i++){const y=30+(5-i)*rh;text(g,`${i*15}–${i*15+15}°`,l-8,y+rh*.62,{size:14.5,align:'right',color:C.mut,halo:0});g.fillStyle=i>=3?C.green:C.potl;g.fillRect(l,y+3,Math.max(1,bw*yo[i]/m),rh-6);text(g,N?Math.round(yo[i]/N*100)+'%':'0%',l+bw*yo[i]/m+7,y+rh*.62,{size:14.5,halo:0})}});
 K.loop(cv,dt=>{if(K.still)return;for(let i=0;i<P.length;i++){let p=P[i];if(p.d>0){p.d-=dt*7;continue}let s=0;const st=dt*(on?Math.max(5,Cs*.9):5);let b=0;while(s<st&&!b){s+=qad(p);const r=hyp(...p.x);if(r<1)b=1;else if(r>1.5*XL())b=2;if(r<8)p.q.push([...p.x])}if(p.q.length>26)p.q.splice(0,p.q.length-26);if(b){if(b===1){tuş(p.x)}n++;P[i]=p=yangi();p.q=[];p.d=rnd()*2}}
  const t0=performance.now(),mx=on?160:3;for(let i=0;i<mx&&performance.now()-t0<5;i++)otiş();for(const z of iz)z.a-=dt*.28;iz=iz.filter(z=>z.a>0);last+=dt;if(last>.35){last=0;ayt();b2.draw()}cv.draw()});
 {let q=null;const e=cv.el;e.style.cursor='grab';e.style.touchAction='pan-y';e.addEventListener('pointerdown',v=>{q=[v.clientX,v.clientY];try{e.setPointerCapture(v.pointerId)}catch(x){}});e.addEventListener('pointermove',v=>{if(!q)return;yaw+=(v.clientX-q[0])*.008;pit=Math.max(-1.5,Math.min(1.5,pit+(v.clientY-q[1])*.008));q=[v.clientX,v.clientY];cv.draw()});for(const n of['pointerup','pointercancel'])e.addEventListener(n,()=>q=null)}
 toza();K.onLang(()=>{ayt();cv.draw();b2.draw()});
})();

/* ===== 2-sahna: magnitli tarozi ===== */
(function(){
 const GAZ={16:['metan','methane'],28:['azot','nitrogen'],32:['kislorod','oxygen'],40:['argon','argon'],44:['karbonat angidrid','carbon dioxide']},HV=[{28:.78,32:.21,40:.0093},{28:.78,32:.165,40:.0093,44:.042},{28:.741,32:.2,40:.0089,16:.05}];
 const NOM=[['Oddiy havo','Ordinary air'],['Nafas','Breath'],['Gaz oqqan oşxona','Kitchen with a gas leak']],RD=.12,U=1000;let tr=[0,1,2].sort(()=>rnd()-.5),j=0,sp=[{},{},{}],jav=[-1,-1,-1],ph=0,av=0;
 const Bm=m=>Math.sqrt(2*m*EM.u*U/EM.e)/RD,mB=B=>EM.e*(B*RD)**2/(2*U)/EM.u,B0=Bm(10),B1=Bm(50);
 const c=K.ctl('#q2-ctl',[{k:'B',uz:'Magnit maydon',en:'Magnetic field',min:Math.floor(B0*1e3),max:Math.ceil(B1*1e3),step:.5,v:Math.round(Bm(12)*1e3),u:'mT',d:1}],()=>{av=0;yoz();cv.draw()});
 K.seg('#q2-on',[[0,'1-şişa','Jar 1'],[1,'2-şişa','Jar 2'],[2,'3-şişa','Jar 3']],0,v=>{j=v;av=0;ayt();cv.draw()});
 K.btns('#q2-btn',[['Magnitni özi kuçaytirsin','Sweep the magnet',()=>{if(K.still){for(let B=B0*1e3;B<=B1*1e3;B+=.5){c.set({B});yoz()}cv.draw()}else{av=1;c.set({B:B0*1e3})}}],['Yangi şişalar','New jars',()=>{tr=tr.map(x=>(x+1+(rnd()*2|0))%3);if(new Set(tr).size<3)tr=[0,1,2].sort(()=>rnd()-.5);sp=[{},{},{}];jav=[-1,-1,-1];av=0;ayt();cv.draw()}]]);
 K.btns('#q2-ans',NOM.map((n,i)=>[n[0],n[1],()=>{jav[j]=i;ayt();cv.draw()}]));
 const sig=B=>{let s=0;const h=HV[tr[j]];for(const m in h)s+=h[m]*Math.exp(-(((mB(B)-m)/.38)**2));return s};
 function yoz(){const B=c.B*1e-3,k=Math.round(c.B*2);for(let i=-3;i<=3;i++)sp[j][k+i]=sig((k+i)/2e3);tek()}
 let oxir='';function tek(){const m=mB(c.B*1e-3),h=HV[tr[j]];let b=0;for(const q in h)if(Math.abs(q-m)<.55)b=+q;if(b!==+oxir){oxir=b;ayt()}}
 function ayt(){const b=+oxir,a=jav[j],n=tr[j];$('#q2-res').textContent=a>=0?(a===n?t('Töğri topdingiz!','Correct!'):t('Yana bir qarang.','Look again.')):b?t(`Tirqişda ${b} massali ion: ${GAZ[b][0]}`,`Mass ${b} is in the slit: ${GAZ[b][1]}`):t('Tirqişga hozir heç narsa tuşmayapti','Nothing is entering the slit now');
  $('#q2-why').textContent=a>=0?(a!==n?t('Azot va kislorod hamma şişada bor. Ulardan boşqa çöqqini qidiring.','Nitrogen and oxygen are in every jar. Look for a peak that is not one of them.'):[t('Faqat azot, kislorod va ozgina argon: bu oddiy havo.','Only nitrogen, oxygen and a little argon: this is ordinary air.'),t('44 massali karbonat angidrid köp, demak bu nafas. Şifokorlar operatsiya paytida bemorning nafasini şunday kuzatadi.','There is plenty of carbon dioxide, mass 44, so this is breath. During an operation doctors can follow a patient’s breathing in this way.'),t('16 massali metan bor, demak gaz oqqan. Quvurlardagi teşiklar ham şunday topiladi.','There is methane, mass 16, so gas is leaking. Leaks in pipes can be found the same way.')][n]):b?t('Uning yöli burovçi nayça şakliga aynan mos keldi.','Its path matches the curve of the tube exactly.'):t('Yengil ionlar juda keskin, oğir ionlar juda sekin buriladi va nayça devoriga uriladi.','Light ions turn too sharply and heavy ions too gently, so they hit the wall of the tube.')}
 const cv=K.canvas($('#q2'),(g,w,h)=>{const tor=w<700,Hs=tor?h*.5:h,Ws=tor?w:w*.56,r=Math.min(Ws*.33,Hs*.62),cx=Ws*.5,cy=Hs*.9-14,B=c.B*1e-3,hv=HV[tr[j]];
  /* magnit: ikki qutb orasidagi yoy nayça */
  const yoy=(R,a0,a1,wd,cl)=>{g.beginPath();g.arc(cx,cy,R,a0,a1);g.lineWidth=wd;g.strokeStyle=cl;g.stroke()};
  g.fillStyle=KOK;g.globalAlpha=.09+.2*(B-B0)/(B1-B0);g.beginPath();g.arc(cx,cy,r*1.42,-pi,0);g.fill();g.globalAlpha=1;for(let i=0;i<7;i++)for(const R of[.42,1.28]){const a=-pi+pi*(i+.5)/7,x=cx+r*R*cos(a),y=cy+r*R*sin(a);g.strokeStyle=C.wave;g.lineWidth=1.6;g.beginPath();g.moveTo(x-4,y-4);g.lineTo(x+4,y+4);g.moveTo(x+4,y-4);g.lineTo(x-4,y+4);g.stroke()}
  yoy(r,-pi,0,r*.3+6,C.potl);yoy(r,-pi,0,r*.3,C.bg);
  /* şişa va detektor: öngdan kiradi, çapdan çiqadi */const jx=cx+r;g.fillStyle=C.potl;g.fillRect(jx-r*.15-3,cy,r*.3+6,8);g.fillStyle=C.bg;g.fillRect(jx-4,cy-1,8,10);g.fillStyle=C.energy;g.globalAlpha=.25;g.fillRect(jx-16,cy+10,32,30);g.globalAlpha=1;g.strokeStyle=C.ink;g.lineWidth=2;g.strokeRect(jx-16,cy+10,32,30);text(g,t(`${j+1}-şişa`,`Jar ${j+1}`),jx+24,cy+32,{size:15,max:Ws});
  const dx=cx-r;g.fillStyle=C.potl;g.fillRect(dx-r*.15-3,cy,r*.15-2,8);g.fillRect(dx+5,cy,r*.15-2,8);const kuç=Math.min(1,Math.sqrt(sig(B))*1.1);g.fillStyle=C.soft;g.fillRect(dx-24,cy+12,48,26);g.fillStyle=QIZ;g.fillRect(dx-24,cy+12,48*kuç,26);g.strokeStyle=C.ink;g.strokeRect(dx-24,cy+12,48,26);
  /* ionlar */const br={16:C.violet,28:C.wave,32:C.energy,40:C.potl,44:C.green};for(const m in hv){const R=Math.sqrt(2*m*EM.u*U/EM.e)/B/RD*r,cX=cx+r-R;/* aylana markazi */let a1=pi;for(let k=1;k<=120;k++){const a=pi*k/120,x=cX+R*cos(a),y=cy-R*sin(a),q=hyp(x-cx,y-cy);if(Math.abs(q-r)>r*.15){a1=a;break}}if(a1>=pi&&Math.abs(2*R-2*r)>6)a1=pi*.995;
   g.beginPath();g.arc(cX,cy,R,0,-a1,true);g.strokeStyle=br[m];g.lineWidth=1.3+2.6*Math.sqrt(hv[m]);g.globalAlpha=.75;g.stroke();g.globalAlpha=1;const nn=Math.max(2,Math.round(9*Math.sqrt(hv[m])));for(let i=0;i<nn;i++){const f=((K.still?.3:ph)*Math.sqrt(28/m)+i/nn)%1,a=f*pi;if(a<a1)dot(g,cX+R*cos(a),cy-R*sin(a),br[m],4.6)}}
  /* spektr */const ox=tor?34:w*.6,ow=w-ox-18,oy=(tor?h:h)-46,oh=(tor?h*.5-86:h-100),X=m=>ox+(m-10)/40*ow,A=sp[j];line(g,[[ox,oy],[ox+ow,oy]],{w:1.4,color:C.mut});for(const m of[16,28,32,40,44]){line(g,[[X(m),oy],[X(m),oy+5]],{w:1,color:C.mut});text(g,String(m),X(m),oy+20,{align:'center',size:14.5,color:C.mut,halo:0})}text(g,t('massa, m.a.b.','mass, u'),ox+ow,oy+39,{align:'right',size:14.5,halo:0});text(g,t('Detektor yozuvi','Detector record'),ox,oy-oh-6,{size:15,halo:0});
  const ks=Object.keys(A).map(Number).sort((a,b)=>a-b);let q=[];ks.forEach((k,i)=>{if(i&&k-ks[i-1]>1.5){line(g,q,{color:QIZ,w:2.4});q=[]}q.push([X(mB(k/2e3)),oy-oh*.86*Math.sqrt(A[k])])});if(q.length)line(g,q,{color:C.energy,w:2.6});
  for(const m in GAZ){const s=A[Math.round(Bm(+m)*2e3)];if(s>.004)text(g,t(...(m==44?['CO₂','CO₂']:m==16?['CH₄','CH₄']:m==28?['N₂','N₂']:m==32?['O₂','O₂']:['Ar','Ar'])),X(+m),oy-oh*.86*Math.sqrt(s)-8,{align:'center',size:15})}
  const xm=X(mB(B));line(g,[[xm,oy],[xm,oy-oh*.96]],{w:1.2,color:C.mut,dash:[4,4]});
  if(jav[j]===tr[j])text(g,t(...NOM[tr[j]]),ox+ow,oy-oh-6,{align:'right',size:15,color:C.green})});
 K.loop(cv,dt=>{if(K.still)return;ph+=dt*.45;if(av){const n=Math.ceil(dt*17*2);for(let i=0;i<n;i++){const v=c.B+dt*17/n;if(v>=B1*1e3){av=0;break}c.set({B:v});yoz()}}cv.draw()});
 K.onLang(()=>{ayt();cv.draw()});
})();

/* ===== 3-sahna: kollayder halqasi ===== */
(function(){
 const E0=.45,E1=6.8,R=2804,B=E=>EM.Bhalqa(Math.sqrt((E*1e12)**2-EM.mc2(EM.mp)**2),R),LIM=.12,DAV=30;let E=E0,hol='kut',av=false,ph=0,siq=0,q=[],eng=0;
 const c=K.ctl('#q3-ctl',[{k:'B',uz:'Burovçi magnitlar maydoni',en:'Field of the bending magnets',min:.4,max:10,step:.01,v:+B(E0).toFixed(2),log:true,sig:3,sl:3,u:'T'}],()=>{if(hol!=='yur')cv.draw()});
 const boşla=a=>{E=E0;hol='yur';av=a;eng=0;q=[];c.set({B:B(E0)});if(K.still){E=E1;c.set({B:B(E1)});hol='yut'}ayt();cv.draw()};
 K.btns('#q3-btn',[['Tezlatişni boşlaş','Start the acceleration',()=>boşla(false)],['Magnitni kompyuter boşqarsin','Let the computer steer',()=>boşla(true)]]);
 const d=()=>B(E)/c.B-1;/* radius nisbiy xatosi: + taşqariga */
 function ayt(){const f=d();$('#q3-res').innerHTML=hol==='kut'?t('Proton halqada: 0,45 TeV','The proton is in the ring: 0.45 TeV'):hol==='yur'?`${F(E,2)} TeV. `+(Math.abs(f)<.035?t('Dasta nayça örtasida','The beam is centred'):f>0?t('Dasta taşqariga siljiyapti: maydonni oşiring','The beam drifts outwards: raise the field'):t('Dasta içkariga siljiyapti: maydonni kamaytiring','The beam drifts inwards: lower the field')):hol==='yut'?t('6,8 TeV! Proton halqada qoldi','6.8 TeV! The proton stayed in the ring'):f>0?t(`${F(E,2)} TeV da dasta taşqi devorga urildi`,`The beam hit the outer wall at ${F(E,2)} TeV`):t(`${F(E,2)} TeV da dasta içki devorga urildi`,`The beam hit the inner wall at ${F(E,2)} TeV`);
  $('#q3-why').textContent=hol==='yut'?t('Impuls qança oşsa, maydon ham şunça oşdi: B = p/eR. Yakunda magnitlar 8,1 T berdi, bu Yer maydonidan yuz ming martadan ham kuçli.','The field grew exactly as the momentum did: B = p/eR. At the end the magnets gave 8.1 T, over a hundred thousand times the Earth’s field.'):hol==='yiq'?(f>0?t('Magnit kuçsizlik qildi: impuls oşdi, maydon esa orqada qoldi. Yana urinib köring.','The magnet was too weak: the momentum grew and the field lagged behind. Try again.'):t('Magnit ortiqça kuçli böldi va protonni keragidan köp burdi. Yana urinib köring.','The magnet was too strong and turned the proton too much. Try again.')):t('Tezlatgandan keyin proton deyarli tezlaşmaydi, u allaqaçon yoruğlik tezligida uçadi. Uning impulsi oşadi.','The proton hardly gets any faster, since it already moves almost at the speed of light. What grows is its momentum.')}
 const cv=K.canvas($('#q3'),(g,w,h)=>{const tor=w<700,r=Math.min(h*.42,w*(tor?.42:.24)),cx=tor?w/2:w*.29,cy=tor?r+14:h/2,nw=r*.2;
  for(let i=0;i<24;i++){const a=i/24*2*pi,a1=a+.2;const L=Math.min(1,c.B/9);for(const[R1,cl]of[[1.13,MIS],[.87,MIS]]){g.beginPath();g.arc(cx,cy,r*R1,a,a1);g.lineWidth=nw*.34;g.strokeStyle=cl;g.globalAlpha=.25+.75*L;g.stroke()}}g.globalAlpha=1;
  g.beginPath();g.arc(cx,cy,r,0,7);g.lineWidth=nw*.72;g.strokeStyle=C.potl;g.stroke();g.lineWidth=nw*.72-4;g.strokeStyle=C.bg;g.stroke();
  const f=Math.max(-1,Math.min(1,d()/LIM)),rb=r+f*nw*.33;if(hol!=='yiq'){g.beginPath();g.arc(cx,cy,rb,0,7);g.lineWidth=2;g.strokeStyle=C.energy;g.globalAlpha=.4;g.stroke();g.globalAlpha=1;for(let i=0;i<14;i++){g.globalAlpha=1-i/14;g.beginPath();g.arc(cx+rb*cos(ph-i*.045),cy-rb*sin(ph-i*.045),5.5-i*.3,0,7);g.fillStyle=QIZ;g.fill()}g.globalAlpha=1}
  else for(let i=0;i<18;i++){const a=ph+(sin(i*7.3))*.35,k=siq*(20+18*sin(i*3.1)**2);line(g,[[cx+rb*cos(a),cy-rb*sin(a)],[cx+rb*cos(a)+k*cos(i*2.4),cy-rb*sin(a)+k*sin(i*2.4)]],{color:QIZ,w:2})}
  text(g,F(E,2)+' TeV',cx,cy+2,{align:'center',size:Math.min(34,r*.24)});text(g,t('maydon ','field ')+F(c.B,2)+' T',cx,cy+26,{align:'center',size:15.5,color:C.mut});
  /* öngda: nayça kesimi va maydon-energiya grafigi */
  const ox=tor?46:w*.62,ow=w-ox-20,yt=tor?2*r+62:h*.13,yb=h-44,X=e=>ox+(e-0)/7.2*ow,Y=b=>yb-b/9.6*(yb-yt);line(g,[[ox,yt],[ox,yb],[ox+ow,yb]],{w:1.2,color:C.mut});
  g.fillStyle=C.green;g.globalAlpha=.22;g.beginPath();g.moveTo(X(E0),Y(B(E0)*(1+LIM)));g.lineTo(X(E1),Y(B(E1)*(1+LIM)));g.lineTo(X(E1),Y(B(E1)/(1+LIM)));g.lineTo(X(E0),Y(B(E0)/(1+LIM)));g.fill();g.globalAlpha=1;
  for(const e of[2,4,6])text(g,String(e),X(e),yb+18,{align:'center',size:14,color:C.mut,halo:0});for(const b of[2,4,6,8])text(g,String(b),ox-8,Y(b)+5,{align:'right',size:14,color:C.mut,halo:0});text(g,t('proton impulsi, TeV/*c*','proton momentum, TeV/*c*'),ox+ow,yb+37,{align:'right',size:14.5,halo:0});text(g,t('*B*, T','*B*, T'),ox-6,yt-12,{size:14.5,halo:0});text(g,t('proton uşlanadigan yölak','the proton is held here'),X(4.6),Y(B(4.6))+34,{size:14.5,color:C.green,max:w});
  if(q.length>1)line(g,q.map(p=>[X(p[0]),Y(p[1])]),{color:C.energy,w:2.6});dot(g,X(E),Y(Math.min(9.6,c.B)),C.energy)});
 K.loop(cv,dt=>{if(K.still)return;if(hol!=='yiq')ph+=dt*2.6;if(hol==='yur'){E=Math.min(E1,E*(E1/E0)**(dt/DAV));if(av)c.set({B:B(E)});q.push([E,c.B]);if(Math.abs(d())>LIM){eng+=dt;if(eng>.35){hol='yiq';siq=0}}else eng=0;if(E>=E1&&hol==='yur')hol='yut';ayt()}if(hol==='yiq')siq=Math.min(1.6,siq+dt*3);cv.draw()});
 let mg=2;const MG=[['Muzlatkiç magniti','Fridge magnet',.005],['Neodim magnit','Neodymium magnet',1],['LHC magniti','LHC magnet',8.09]];K.seg('#q3-m',MG.map((m,i)=>[i,m[0],m[1]]),2,v=>{mg=v;hal()});
 function hal(){const b=MG[mg][2],r=EM.c&&Math.sqrt((E1*1e12)**2-EM.mc2(EM.mp)**2)/(EM.c*b);$('#q3-out').innerHTML=K.nrow([[t('magnit maydon','magnetic field'),b<.1?t('5 mT','5 mT'):F(b,1)+' T'],[t('6,8 TeV proton uçun egrilik radiusi','radius of curvature for a 6.8 TeV proton'),(r>1e5?son(Math.round(r/1e4)*10):F(r/1e3,1))+' km'],[t('solişiriş uçun','for comparison').replace('solişiriş','soliştiriş'),[t('Yerning radiusi 6371 km','the Earth’s radius is 6,371 km'),t('butun Toşkent şahri siğadi','all of Tashkent would fit inside'),t('haqiqiy halqa: 26,7 km aylana','the real ring: 26.7 km around')][mg]]])}
 K.onLang(()=>{ayt();hal();cv.draw()});
})();
})();
