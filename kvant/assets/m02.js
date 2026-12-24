/* 2-mavzu: Rezerford tajribasi, Bor atomi, klassik atomning qulaşi, Frank–Gers. Hisoblar physics.js da. */
(function(){
const {$,t,F,G,S,C,line,area,text,dot,axes,clip,fn,css,it,wave,arrow}=K,pi=Math.PI,lg=Math.log10,rnd=Math.random;
const len=l=>l<1?G(l*1e3,3)+' pm':l<1000?G(l,3)+' nm':l<1e6?G(l/1e3,3)+t(' mkm',' µm'):G(l/1e6,3)+' mm',soha=l=>l<10?t('rentgen','X-ray'):l<400?t('ultrabinafşa','ultraviolet'):l<=700?t('körinadigan','visible'):t('infraqizil','infrared');
const SER=[['Layman','Lyman'],['Balmer','Balmer'],['Paşen','Paschen'],['Brekett','Brackett'],['Pfund','Pfund']],ion=Z=>['H','He^+','Li^{2+}','Be^{3+}'][Z-1],MA=[0,1.0073,4.0015,7.016,9.012];
const select=(id,list,val,on)=>{const s=$(id);list.forEach((m,i)=>s.add(new Option('',i)));s.value=val;K.onLang(()=>list.forEach((m,i)=>s.options[i].text=t(m[0],m[1])));s.addEventListener('change',()=>on(+s.value))};
/* ================= 2.1 Rezerford ================= */
const FOL=[['Oltin, Z = 79','Gold, Z = 79',79,197],['Kumuş, Z = 47','Silver, Z = 47',47,108],['Mis, Z = 29','Copper, Z = 29',29,64],['Alyuminiy, Z = 13','Aluminium, Z = 13',13,27]];
(function(){
 let m=0,md='r',ps=[],H=new Array(17).fill(0),N=0,q=0,ph=0;const SC=220,RA=1.35e5; // fm: köriniş yarim balandligi; Tomson şari
 const c=K.ctl('#v1-ctl',[{k:'T',uz:'Alfa-zarra energiyasi '+it('T'),en:'Energy of the alpha particle '+it('T'),min:1,max:30,step:.1,v:5,log:true,sig:3,u:'MeV'},{k:'b',uz:'Nişon masofasi '+it('b'),en:'Impact parameter '+it('b'),min:-200,max:200,step:.5,v:30,log:false,u:'fm'}],k=>{if(k==='T')clr();upd()});
 const clr=()=>{H.fill(0);N=0;q=0};select('#v1-m',FOL,0,i=>{m=i;clr();upd()});
 const sg=K.seg('#v1-md',[['r','Rezerford: yadro','Rutherford: a nucleus'],['t','Tomson: yoyilgan zaryad','Thomson: spread-out charge']],'r',v=>{md=v;ps=[];c.show('b',v==='r');clr();upd()});
 const pt=K.seg('#v1-plot',[['n','Burçaklar taqsimoti','Angular distribution'],['b','Burçak va nişon masofasi','Angle and impact parameter']],'n',()=>pl.draw());
 const d=()=>QM.dmin(FOL[m][2],c.T),RN=()=>1.2*Math.cbrt(FOL[m][3])+1.7,rmin=b=>{const a=Math.max(QM.ruth(b,d()),1e-3);return d()/2*(1+1/Math.sin(a/2))};
 const cot2=a=>1/Math.tan(a*pi/360)**2,ex=i=>cot2(10+i*10)-(i>16-.5?0:i===16?cot2(180):cot2(20+i*10));
 const shoot=n=>{for(let i=0;i<n;i++){const th=md==='r'?2*Math.atan(Math.tan(5*pi/180)/Math.sqrt(1-rnd()))*180/pi:0;N++;if(md==='r')H[Math.min(16,Math.floor((th-10)/10))]++}};
 K.btns('#v1-btn',[['10 000 zarra sanaş','Count 10,000 particles',()=>{if(K.still){shoot(1e4);upd()}else q+=1e4}],['Tozalaş','Clear',()=>{clr();upd()}]]);
 function upd(){const D=d(),a=QM.ruth(c.b,D)*180/pi,tm=1.02*D/RA*180/pi,hit=rmin(c.b)<RN();
  K.out('#v1-out',md==='r'?[[t('Soçiliş burçagi ','Scattering angle ')+it('θ'),F(a,1)+'°',1],[t('Yadroga eng yaqin masofa','Closest distance to the nucleus'),F(rmin(c.b),1)+' fm'],[t('Peşonama-peşona ','Head-on ')+it('d'),F(D,1)+' fm'],[t('Yadro radiusi','Radius of the nucleus'),F(1.2*Math.cbrt(FOL[m][3]),1)+' fm'],[t('90° dan katta: ','More than 90°: ')+it('b')+' &lt; '+it('d')+'/2',F(D/2,1)+' fm']]
   :[[t('Eng katta soçiliş burçagi','Largest scattering angle'),F(tm,3)+'°',1],[t('Atom radiusi','Radius of the atom'),'135 pm'],[t('90° dan katta burçakka','Beyond 90°'),t('birorta ham emas','none at all')]]);
  $('#v1-msg').textContent=md==='r'?(hit?t('Zarra yadroga tegdi: yadro kuçlari işga tuşadi va Rezerford formulasi endi yaramaydi.','The particle touches the nucleus: nuclear forces come into play and the Rutherford formula no longer holds.'):''):t('Zaryad butun atomga yoyilsa, burilişni köz bilan payqab bölmaydi.','If the charge is spread over the whole atom, the deflection is too small to see.');cv.draw();pl.draw()}
 const path=(b,w,h)=>{const R=SC*w/h;if(md==='t')return[[-R*1.1,b],[R*1.1,b]];const p=QM.ruthPath(b,d(),R*1.15,110);if(!p.length)return p;return p};
 const cv=K.canvas($('#c1'),(g,w,h)=>{const s=h/2/SC,X=x=>w/2+x*s,Y=y=>h/2-y*s,th=md==='t';
  if(th){const R=h*.42;g.fillStyle=C.energy;g.globalAlpha=.16;g.beginPath();g.arc(w/2,h/2,R,0,7);g.fill();g.globalAlpha=1;for(let i=0;i<26;i++){const a=i*2.39996,r=Math.sqrt((i+.5)/26)*R*.92;dot(g,w/2+r*Math.cos(a),h/2+r*Math.sin(a),C.wave,4)}}
  for(let b=-200;b<=200;b+=th?40:20)line(g,path(b,w,h).map(p=>[X(p[0]),Y(p[1])]),{color:C.mut,w:1});
  if(!th){const p=path(c.b,w,h);line(g,p.map(p=>[X(p[0]),Y(p[1])]),{color:C.wave,w:3});const R=1.2*Math.cbrt(FOL[m][3])*s;g.fillStyle=C.energy;g.beginPath();g.arc(X(0),Y(0),Math.max(3,R),0,7);g.fill();
   if(p.length&&Math.abs(c.b)>2){line(g,[[X(-SC*w/h),Y(c.b)],[X(0),Y(c.b)]],{color:C.mut,w:1,dash:[4,4]});line(g,[[X(0)-1,Y(0)],[X(0)-1,Y(c.b)]],{color:C.energy,w:1.6});text(g,'*b*',X(0)+8,Y(c.b/2)+(Math.abs(c.b)<36?-14*Math.sign(c.b)*1+5:5),{size:16,color:C.energy})}}
  for(const p of ps){const[x,y]=p.w.at(p.s);dot(g,X(x),Y(y),C.energy,4.5)}
  const B=th?h*.42:50*s;line(g,[[16,h-18],[16+B,h-18]],{color:C.ink,w:2.4});text(g,th?'135 pm':'50 fm',16+B/2,h-26,{align:'center',size:14});text(g,t('alfa-zarralar','alpha particles'),14,22,{size:15,color:C.energy});if(!th)text(g,t('yadro','nucleus'),X(0)+10,Y(0)-14-(c.b>0?34:0),{size:14.5})});
 const bin=(h)=>H[h];
 const pl=K.canvas($('#c1b'),(g,w,h)=>{if(pt.v==='b'){const A=axes(g,w,h,{x:[0,200],y:[0,180],xl:'*b*, fm',yl:'*θ*, °'});if(md==='r'){line(g,fn(b=>QM.ruth(b,d())*180/pi,0.01,200,300,A.X,A.Y),{color:C.wave,w:2.8});dot(g,A.X(Math.abs(c.b)),A.Y(QM.ruth(c.b,d())*180/pi),C.energy)}else{line(g,[[A.l,A.b],[A.r,A.b]],{color:C.wave,w:3});text(g,t('hamma yerda deyarli 0°','almost 0° everywhere'),(A.l+A.r)/2,A.b-12,{align:'center'})}return}
  const A=axes(g,w,h,{x:[0,180],y:[-.6,4.4],lg:1,xl:'*θ*, °',yl:t('zarralar soni','number of particles')}),n=N||1e4,k=n/cot2(10);
  if(md==='t'){line(g,[[A.X(0)+2,A.b],[A.X(0)+2,A.Y(4)]],{color:C.wave,w:5});text(g,t('hamma zarra 0,1° dan kiçik burçakda','every particle within 0.1°'),A.l+14,A.Y(3.6),{size:15,color:C.wave});return}
  for(let i=0;i<17;i++)if(H[i]){g.fillStyle=C.energy;g.globalAlpha=.35;const y=A.Y(lg(H[i]));g.fillRect(A.X(10+i*10)+1,y,A.X(10)-A.X(0)-2,A.b-y);g.globalAlpha=1;dot(g,A.X(15+i*10),y,C.energy,4)}
  clip(g,A,()=>line(g,Array.from({length:17},(_,i)=>[A.X(15+i*10),A.Y(lg(k*ex(i)))]),{color:C.wave,w:2.6}));text(g,t('Rezerford formulasi','Rutherford formula'),A.X(66),A.Y(lg(k*ex(4)))-16,{size:15,color:C.wave});if(!N)text(g,t('hali sanalmadi','nothing counted yet'),A.r-6,A.t+14,{align:'right',size:14,color:C.mut});else text(g,t('sanaldi: ','counted: ')+N,A.r-6,A.t+14,{align:'right',size:15,color:C.energy})});
 K.drag($('#c1'),(x,y)=>{if(md==='t')return;const h=$('#c1').clientHeight;c.set({b:Math.round(-(y-h/2)/(h/2/SC)*2)/2});upd()});
 let nx=0;K.loop(cv,dt=>{nx-=dt;const w=cv.el.clientWidth,h=cv.el.clientHeight;if(nx<0){nx=.09;const p=path((rnd()*2-1)*205,w,h);if(p.length>1)ps.push({w:K.walk(p),s:0})}ps=ps.filter(p=>(p.s+=dt*SC*1.1)<p.w.len);if(q>0){const k=Math.min(q,Math.ceil(1e4*dt/2.5));q-=k;shoot(k);pl.draw()}cv.draw()});
 K.onLang(upd);
})();
/* ================= 2.2 Bor atomi ================= */
(function(){
 let ph=0,tt=0,st=0;
 const c=K.ctl('#v2-ctl',[{k:'Z',uz:'Yadro zaryadi '+it('Z'),en:'Nuclear charge '+it('Z'),min:1,max:4,step:1,v:1,u:''},{k:'i',uz:'Boşlanğiç sath '+it('n<sub>i</sub>'),en:'Initial level '+it('n<sub>i</sub>'),min:1,max:7,step:1,v:3,u:''},{k:'f',uz:'Oxirgi sath '+it('n<sub>f</sub>'),en:'Final level '+it('n<sub>f</sub>'),min:1,max:7,step:1,v:2,u:''}],()=>{tt=0;upd()});
 K.btns('#v2-pre',[['Hα','Hα',1,3,2],['Hβ','Hβ',1,4,2],['Layman α','Lyman α',1,2,1],['Paşen α','Paschen α',1,4,3],['He⁺, 2 → 1','He⁺, 2 → 1',2,2,1]].map(p=>[p[0],p[1],()=>{c.set({Z:p[2],i:p[3],f:p[4]});tt=0;upd()}]));
 const E=n=>-QM.RY*c.Z**2/n/n,L=()=>QM.bohrL(c.Z,c.i,c.f,MA[c.Z]),same=()=>c.i===c.f;
 const col=l=>l>=390&&l<=720?css(QM.waveRGB(l)):l<390?C.violet:C.energy;
 function upd(){const n=c.i,l=same()?0:L();K.out('#v2-out',[same()?[t('Ötiş yöq','No transition'),t('sathlar bir xil','the levels are the same'),1]:[c.i>c.f?t('Çiqqan foton ','Emitted photon ')+it('λ'):t('Yutilgan foton ','Absorbed photon ')+it('λ'),len(l)+` <small>(${soha(l)})</small>`,1],!same()&&[t('Foton energiyasi ','Photon energy ')+it('hν'),F(Math.abs(E(c.i)-E(c.f)),2)+' eV'],!same()&&[t('Seriya','Series'),Math.min(c.i,c.f)<6?t(...SER[Math.min(c.i,c.f)-1]):'–'],[it('E<sub>i</sub>'),F(E(n),2)+' eV'],[t('Orbita radiusi ','Orbit radius ')+it('r<sub>i</sub>'),G(QM.BOHR*n*n/c.Z,3)+' nm'],[t('Elektron tezligi ','Electron speed ')+it('v<sub>i</sub>'),S(lg(c.Z/n*QM.AF*QM.CL),3)+' m/s'],[t('Ionlaniş energiyasi','Ionisation energy'),F(-E(1),1)+' eV']]);cv.draw();pl.draw()}
 const T1=1.5,T2=1.6;
 const cv=K.canvas($('#c2'),(g,w,h)=>{const sb=74,H=h-sb,cx=w/2,cy=H/2,nm=Math.max(c.i,c.f,2),R=Math.min(H*.46,w*.4),r=n=>R*n*n/nm/nm,cur=tt<T1?c.i:c.f,a=ph*(tt<T1?1:1);
  for(let n=1;n<=nm;n++){const k=n===c.i||n===c.f;g.beginPath();g.arc(cx,cy,Math.max(2,r(n)),0,7);g.setLineDash(k?[]:[3,5]);g.lineWidth=k?2:1;g.strokeStyle=k?C.wave:C.mut;g.stroke();g.setLineDash([]);if(r(n)>16&&(k||r(n)-r(n-1)>20))text(g,`*n* = ${n}`,cx+r(n)*.7071+5,cy-r(n)*.7071-4,{size:14.5,color:k?C.wave:C.mut})}
  dot(g,cx,cy,C.energy,Math.min(7,4+c.Z));text(g,ion(c.Z),14,26,{size:17});
  const u=Math.max(0,Math.min(1,(tt-T1)/.25)),rr=r(c.i)+(r(c.f)-r(c.i))*u,x=cx+rr*Math.cos(a),y=cy-rr*Math.sin(a);dot(g,x,y,C.wave,7);
  if(!same()&&tt>T1){const l=L(),k=c.i>c.f,s=(tt-T1)/T2,D=Math.max(w,h)*.62,q=k?s*D:(1-s)*D*.6,an=a0;if(k||s<1){const px=cx+(r(c.i)+q+22)*Math.cos(an),py=cy-(r(c.i)+q+22)*Math.sin(an);g.save();g.beginPath();g.rect(0,0,w,H);g.clip();const lw=Math.max(5,Math.min(20,5+4*lg(l/20)));wave(g,px,py,px+58*Math.cos(an),py-58*Math.sin(an),{color:col(l),l:lw,a:6,w:3});g.restore()}}
  /* spektr */
  const y0=h-sb+26,l0=5,l1=6000,X=l=>12+(w-24)*lg(l/l0)/lg(l1/l0);g.fillStyle='#000';g.fillRect(12,y0,w-24,24);for(let i=380;i<720;i+=5){g.fillStyle=css(QM.waveRGB(i),.3);const a=Math.round(X(i)),b=Math.round(X(i+5));g.fillRect(a,y0,b-a,24)}
  for(let f=1;f<=5;f++)for(let i=f+1;i<=9;i++){const l=QM.bohrL(c.Z,i,f,MA[c.Z]);if(l>l0&&l<l1){g.fillStyle=l>390&&l<720?css(QM.waveRGB(l)):'#aab';g.fillRect(X(l)-.75,y0,1.5,24)}}
  for(const v of[10,100,1000])text(g,v<1000?v+' nm':'1'+t(' mkm',' µm'),X(v),h-6,{align:'center',size:13.5,color:C.mut,halo:0});
  if(!same()){const l=L();if(l>l0&&l<l1){g.fillStyle='#fff';g.fillRect(X(l)-1.5,y0-3,3,30);g.fillStyle=C.energy;g.beginPath();g.moveTo(X(l),y0-4);g.lineTo(X(l)-6,y0-14);g.lineTo(X(l)+6,y0-14);g.fill()}}
  text(g,t('spektr (logarifmik şkala)','spectrum (logarithmic scale)'),12,y0-8,{size:13.5,color:C.mut})});
 let a0=.6;K.loop(cv,dt=>{const n=tt<T1?c.i:c.f;ph+=dt*Math.min(9,24/n**3+1.1);const p=tt;tt+=dt;if(p<T1&&tt>=T1)a0=.3+rnd()*.5+(rnd()<.5?0:2.2);if(tt>T1+T2+.6)tt=0;cv.draw()});if(K.still)tt=T1+.45;
 const Yl=(n,h)=>30+(h-60)*(1-(1-1/n**1.15)/1)*1,LV=(h)=>n=>30+(h-64)/n**1.0;
 const pl=K.canvas($('#c2b'),(g,w,h)=>{const Y=LV(h),l=58,r=w-78;text(g,'*n*',l-14,18,{align:'right',size:15,halo:0});text(g,'*E*, eV',w-6,18,{align:'right',size:15,halo:0});line(g,[[l,24],[r,24]],{color:C.mut,w:1.4,dash:[6,5]});
  for(let n=7;n>=1;n--){const k=n===c.i||n===c.f,y=Y(n);line(g,[[l,y],[r,y]],{color:k?C.wave:C.potl,w:k?3:1.6});if(n<6||k){text(g,String(n),l-14,y+5,{align:'right',size:15,color:k?C.wave:C.ink});text(g,F(E(n),2),r+8,y+5,{size:14.5,color:k?C.wave:C.ink})}}
  text(g,'0',r+8,20,{size:14.5});if(!same()){const x=(l+r)/2;arrow(g,x,Y(c.i),x,Y(c.f),{color:col(L()),w:3.4,head:13});text(g,len(L()),x+14,(Y(c.i)+Y(c.f))/2+5,{size:16})}});
 K.drag($('#c2b'),(x,y)=>{const e=$('#c2b'),Y=LV(e.clientHeight);let b=1;for(let n=2;n<=7;n++)if(Math.abs(Y(n)-y)<Math.abs(Y(b)-y))b=n;c.set(x<e.clientWidth/2?{i:b}:{f:b});tt=0;upd()});
 K.onLang(upd);
})();
/* ================= 2.3 klassik atomning qulaşi ================= */
(function(){
 let tt=0,run=true;const TT=9,TURN=22;
 const c=K.ctl('#v3-ctl',[{k:'a',uz:'Boşlanğiç radius '+it('a'),en:'Initial radius '+it('a'),min:20,max:300,step:1,v:52.9,log:true,sig:3,u:'pm'}],()=>{tt=0;run=true;upd()});
 const md=K.seg('#v3-md',[['k','Klassik fizika','Classical physics'],['b','Bor postulati','Bohr’s postulate']],'k',()=>{tt=0;run=true;upd()});
 K.btns('#v3-btn',[['Boşidan','Restart',()=>{tt=0;run=true;upd()}],['Töxtatiş / davom','Pause / resume',()=>{run=!run}]]);
 const pt=K.seg('#v3-plot',[['r','Radius','Radius'],['l','Nurlaniş tölqin uzunligi','Emitted wavelength']],'r',()=>pl.draw());
 const a=()=>c.a*1e-12,u=()=>Math.min(1,tt/TT),rr=u=>Math.max(3e-15,a()*Math.cbrt(Math.max(0,1-u))),B=()=>md.v==='b';
 function upd(){const s=u(),r=B()?a():rr(s),l=QM.fallL(r)*1e9,ta=QM.fallT(a());K.out('#v3-out',B()?[[t('Yaşaş vaqti','Lifetime'),t('çeksiz','infinite'),1],[t('Nurlaniş','Radiation'),t('yöq','none')],[t('Radius','Radius'),G(c.a,3)+' pm']]:[[t('Qulaş vaqti ','Time of fall ')+it('τ'),S(lg(ta),2)+' s',1],[t('Ötgan vaqt','Elapsed'),s>0?S(lg(s*ta),2)+' s':'0'],[t('Hozirgi radius','Current radius'),r<1e-13?G(r*1e15,2)+' fm':G(r*1e12,3)+' pm'],[t('Çiqayotgan nur ','Emitted light ')+it('λ'),len(l)+` (${soha(l)})`],[t('Yadroga tuşgunça aylanişlar','Revolutions before the fall'),S(lg(QM.fallN(a())),2)]]);cv.draw();pl.draw()}
 const cv=K.canvas($('#c3'),(g,w,h)=>{const cx=w/2,cy=h/2,R=h*.44,s=u();if(B()){g.beginPath();g.arc(cx,cy,R,0,7);g.lineWidth=2.4;g.strokeStyle=C.wave;g.stroke()}else{const p=[],q=[];const N=1400;for(let i=0;i<=N;i++){const v=i/N,r=Math.cbrt(1-v)*R,f=2*pi*TURN*(1-Math.sqrt(1-v));(v<=s?p:q).push([cx+r*Math.cos(f),cy-r*Math.sin(f)])}if(p.length)q.unshift(p[p.length-1]);line(g,q,{color:C.line,w:1.2});if(p.length>1)line(g,p,{color:C.wave,w:1.8})}
  dot(g,cx,cy,C.energy,7);const r=B()?R:Math.cbrt(Math.max(0,1-s))*R,f=B()?tt*5:2*pi*TURN*(1-Math.sqrt(1-s)),x=cx+r*Math.cos(f),y=cy-r*Math.sin(f);
  if(!B()&&s<1){const l=QM.fallL(rr(s))*1e9,lw=Math.max(5,11+5*lg(l/45));for(let k=0;k<4;k++){const q=k*pi/2+.5+tt*.35,d=26+((tt*60+k*13)%50);wave(g,x+d*Math.cos(q),y+d*Math.sin(q),x+(d+44)*Math.cos(q),y+(d+44)*Math.sin(q),{color:C.violet,l:lw,a:4.5,w:2})}}
  if(s<1||B())dot(g,x,y,C.wave,7);text(g,B()?t('statsionar orbita: nurlanmaydi','stationary orbit: no radiation'):s<1?t('elektron nurlanib, energiya yöqotmoqda','the electron radiates and loses energy'):t('elektron yadroga tuşdi','the electron has fallen into the nucleus'),14,24,{size:15.5,color:B()?C.green:C.energy});if(!B())text(g,t('çizilgan har bir aylana aslida minglab aylaniş','each loop drawn stands for thousands of real ones'),14,h-12,{size:14,color:C.mut})});
 const pl=K.canvas($('#c3b'),(g,w,h)=>{const s=u(),ta=QM.fallT(a()),e=Math.floor(lg(ta)),q=10**e,Tm=ta/q;if(pt.v==='r'){const A=axes(g,w,h,{x:[0,Tm*1.08],y:[0,c.a*1.12],l:56,xl:`*t*, 10^{${String(e).replace('-','−')}} s`,yl:'*r*, pm'});if(B())line(g,[[A.l,A.Y(c.a)],[A.r,A.Y(c.a)]],{color:C.green,w:2.8});else{line(g,fn(x=>c.a*Math.cbrt(Math.max(0,1-x/Tm)),0,Tm,300,A.X,A.Y),{color:C.wave,w:2.8});dot(g,A.X(s*Tm),A.Y(c.a*Math.cbrt(1-s)),C.energy)}return}
  const l0=lg(QM.fallL(a())*1e9),A=axes(g,w,h,{x:[0,Tm*1.08],y:[l0-4,l0+1],lg:1,xl:`*t*, 10^{${String(e).replace('-','−')}} s`,yl:'*λ*, nm'});if(B()){text(g,t('nurlaniş yöq','no radiation'),(A.l+A.r)/2,(A.t+A.b)/2,{align:'center',size:16,color:C.green});return}
  clip(g,A,()=>line(g,Array.from({length:301},(_,i)=>{const v=1-(1-i/300)**3;return[A.X(v*Tm),A.Y(lg(QM.fallL(rr(v))*1e9))]}),{color:C.wave,w:2.8}));dot(g,A.X(s*Tm),Math.min(A.b,A.Y(lg(QM.fallL(rr(s))*1e9))),C.energy);text(g,t('spektr tutaş: hamma tölqin uzunliklar ketma-ket çiqadi','a continuous spectrum: every wavelength in turn'),A.l+8,A.t+12,{size:14,color:C.mut,max:w})});
 let k=0;if(K.still){tt=TT*.55;run=false}K.loop(cv,dt=>{if(!run)return;if(!B()&&tt>=TT){run=false;upd();return}tt+=dt;cv.draw();k+=dt;if(k>.1){k=0;upd()}});K.onLang(upd);
})();
/* ================= 2.4 Frank–Gers ================= */
(function(){
 let el=[],at=[],sw=false,seen=0,ph=0,fl=[];const GZ=[['Simob buği, 4,9 eV','Mercury vapour, 4.9 eV',4.9,25],['Neon, 18,7 eV','Neon, 18.7 eV',18.7,75]];let z=0;
 const c=K.ctl('#v4-ctl',[{k:'U',uz:'Tezlatuvçi kuçlaniş '+it('U'),en:'Accelerating voltage '+it('U'),min:0,max:25,step:.1,v:7,u:'V'}],()=>{sw=false;seen=Math.max(seen,c.U);upd()});
 K.seg('#v4-g',GZ.map((x,i)=>[i,x[0],x[1]]),0,v=>{z=v;const u=c.U/GZ[1-v][3];c.lim('U',0,GZ[v][3]);c.set({U:u*GZ[v][3]});seen=c.U;el=[];upd()});
 K.btns('#v4-btn',[['Kuçlanişni oşiriş','Raise the voltage',()=>{if(K.still){c.set({U:GZ[z][3]});seen=GZ[z][3];upd();return}c.set({U:0});seen=0;sw=true;upd()}]]);
 const E=()=>GZ[z][2],n=()=>Math.floor(c.U/E()+1e-9),rem=()=>c.U-n()*E(),I=U=>QM.fh(U,E());
 function upd(){K.out('#v4-out',[[t('Anod toki (nisbiy)','Anode current (relative)'),F(I(c.U),2),1],[t('Har elektron uyğotgan atomlar','Atoms excited by each electron'),String(n())],[t('Tördagi qoldiq energiya','Energy left at the grid'),F(rem(),1)+' eV'],[t('Uyğongan atom nuri ','Light of the excited atoms ')+it('λ'),z?t('körinadigan, qizil-sariq','visible, red-orange'):F(QM.HC/4.9,0)+t(' nm (ultrabinafşa)',' nm (ultraviolet)')]]);cv.draw();pl.draw()}
 for(let i=0;i<34;i++)at.push([.03+.94*((i*.618034)%1),.12+.76*((i*.381966*2.1+.13)%1)]);
 const cv=K.canvas($('#c4'),(g,w,h)=>{const l=w*.08,r=w*.8,an=w*.93,t0=40,b=h-46,X=x=>l+x*(r-l),Y=y=>t0+y*(b-t0);g.lineWidth=2;g.strokeStyle=C.potl;g.beginPath();g.roundRect(l-26,t0-18,an-l+44,b-t0+36,24);g.stroke();
  /* nurlanuvçi qatlamlar */
  for(let k=1;k<=n();k++){const x=X(k*E()/c.U),gr=g.createLinearGradient(x-24,0,x+30,0),cl=z?'255,110,40':'150,90,255';gr.addColorStop(0,`rgba(${cl},0)`);gr.addColorStop(.42,`rgba(${cl},.55)`);gr.addColorStop(1,`rgba(${cl},0)`);g.fillStyle=gr;g.fillRect(x-24,t0,54,b-t0)}
  for(const a of at){g.beginPath();g.arc(X(a[0]),Y(a[1]),6,0,7);g.fillStyle=C.pot;g.fill()}
  for(const f of fl){g.globalAlpha=f.a;dot(g,X(f.x),Y(f.y),z?C.energy:C.violet,8);g.globalAlpha=1}
  line(g,[[l,t0],[l,b]],{color:C.energy,w:6});line(g,[[r,t0],[r,b]],{color:C.potl,w:3,dash:[5,6]});line(g,[[an,t0],[an,b]],{color:C.potl,w:6});
  for(const e of el)dot(g,X(e.x),Y(e.y),C.wave,3+3.5*Math.sqrt(Math.max(0,e.e)/E()));
  text(g,t('katod','cathode'),l,b+36,{align:'center',size:14.5});text(g,t('tör','grid'),r,b+36,{align:'center',size:14.5});text(g,t('anod','anode'),an,b+36,{align:'center',size:14.5});text(g,`*U* = ${F(c.U,1)} V`,(l+r)/2,b+38,{align:'center',size:17,color:C.energy})});
 const pl=K.canvas($('#c4b'),(g,w,h)=>{const M=GZ[z][3],A=axes(g,w,h,{x:[0,M],y:[0,I(M*.955)*1.35],l:22,xl:'*U*, V',yl:t('*I*, nisbiy','*I*, relative')});for(let k=1;k*E()<=M;k++){line(g,[[A.X(k*E()),A.b],[A.X(k*E()),A.t]],{color:C.mut,w:1,dash:[4,5]});text(g,F(k*E(),1),A.X(k*E()),A.t-2,{align:'center',size:13.5,color:C.mut})}
  line(g,fn(I,0,M,400,A.X,A.Y),{color:C.line,w:2});if(seen>0)line(g,fn(I,0,seen,Math.ceil(400*seen/M)+2,A.X,A.Y),{color:C.wave,w:2.8});dot(g,A.X(c.U),A.Y(I(c.U)),C.energy)});
 K.drag($('#c4b'),x=>{const M=GZ[z][3];sw=false;c.set({U:Math.round((x-22)/($('#c4b').clientWidth-36)*M*10)/10});seen=Math.max(seen,c.U);upd()});
 let nx=0,kk=0;const step=dt=>{nx-=dt;if(nx<0&&c.U>.2){nx=.07;el.push({x:0,y:.06+.88*rnd(),k:1,e:0,v:1})}
  el=el.filter(e=>{if(e.v<0){e.x-=dt*.35;return e.x>.99}const sp=.1+.55*Math.sqrt(Math.max(0,e.e)/E());e.x+=dt*sp;if(e.x<=1){e.e=c.U*e.x-(e.k-1)*E();if(e.e>=E()){fl.push({x:e.x,y:e.y,a:1});e.k++;e.e-=E()}}else if(e.e<E()*.3&&e.x>1.06){e.v=-1}return e.x<1.158});fl=fl.filter(f=>(f.a-=dt*2.2)>0);
  if(sw){c.set({U:Math.min(GZ[z][3],c.U+dt*GZ[z][3]/11)});seen=Math.max(seen,c.U);if(c.U>=GZ[z][3])sw=false;kk+=dt;if(kk>.08){kk=0;upd()}pl.draw()}};
 if(K.still)for(let i=0;i<200;i++)step(.04);seen=c.U;K.loop(cv,dt=>{step(dt);cv.draw()});K.onLang(upd);
})();
/* ================= MASALALAR ================= */
/* 3.1 va 3.2-misol: Geyger–Marsden */
(function(){
 const c=K.ctl('#p1-ctl',[{k:'T',uz:'Energiya '+it('T'),en:'Energy '+it('T'),min:1,max:20,step:.1,v:5,u:'MeV'},{k:'Z',uz:'Yadro zaryadi '+it('Z'),en:'Nuclear charge '+it('Z'),min:4,max:92,step:1,v:79,u:''},{k:'t',uz:'Folga qalinligi '+it('t'),en:'Foil thickness '+it('t'),min:.1,max:10,step:.1,v:1,log:true,sig:2,u:['mkm','µm']},{k:'n',uz:'Atomlar ziçligi '+it('n'),en:'Density of atoms '+it('n'),min:1,max:15,step:.1,v:5.9,u:'10²⁸ m⁻³'},{k:'q',uz:'Çegaraviy burçak '+it('θ<sub>0</sub>'),en:'Limiting angle '+it('θ<sub>0</sub>'),min:10,max:170,step:1,v:90,u:'°'}],()=>upd());
 const f=q=>c.n*1e28*c.t*1e-6*pi*(QM.dmin(c.Z,c.T)/2/Math.tan(q*pi/360)*1e-15)**2;
 const cv=K.canvas($('#p1-c'),(g,w,h)=>{const A=axes(g,w,h,{x:[0,180],y:[-7,0],lg:1,xl:'*θ*_0, °',yl:t('*θ*_0 dan katta burçakka soçilganlar ulişi','fraction scattered beyond *θ*_0')});clip(g,A,()=>line(g,fn(q=>lg(f(q)),3,179.6,300,A.X,A.Y),{color:C.wave,w:2.8}));dot(g,A.X(c.q),Math.max(A.t,Math.min(A.b,A.Y(lg(f(c.q))))),C.energy)});
 function upd(){const d=QM.dmin(c.Z,c.T),b=d/2/Math.tan(c.q*pi/360),x=f(c.q);K.out('#p1-out',[[t('Eng yaqin keliş masofasi ','Distance of closest approach ')+it('d'),F(d,1)+' fm'],[t('Nişon masofasi ','Impact parameter ')+it('b<sub>0</sub>'),F(b,1)+' fm'],[t('Soçilganlar ulişi ','Fraction scattered ')+it('f'),S(lg(x),2),1],[t('Yaʼni bitta zarra har','That is, one particle in'),S(lg(1/x),2)+t(' tadan','')],x>.1&&[t('Diqqat','Note'),t('folga juda qalin, bir martalik soçiliş formulasi taqribiy','the foil is too thick for the single-scattering formula')]]);cv.draw()}K.onLang(upd);
})();
/* 3.3-misol: Bor modeli */
(function(){
 const c=K.ctl('#p2-ctl',[{k:'Z',uz:'Yadro zaryadi '+it('Z'),en:'Nuclear charge '+it('Z'),min:1,max:10,step:1,v:1,u:''},{k:'n',uz:'Sath '+it('n'),en:'Level '+it('n'),min:1,max:10,step:1,v:1,u:''},{k:'i',uz:'Ötiş: '+it('n<sub>i</sub>'),en:'Transition: '+it('n<sub>i</sub>'),min:2,max:10,step:1,v:3,u:''},{k:'f',uz:'Ötiş: '+it('n<sub>f</sub>'),en:'Transition: '+it('n<sub>f</sub>'),min:1,max:9,step:1,v:2,u:''}],k=>{if(c.f>=c.i)k==='i'?c.set({f:c.i-1}):c.set({i:c.f+1});upd()});
 K.btns('#p2-pre',[['3.3: vodorod','3.3: hydrogen',1,1,3,2],['3.1: n = 2','3.1: n = 2',1,2,2,1],['3.5: He⁺','3.5: He⁺',2,1,2,1]].map(p=>[p[0],p[1],()=>{c.set({Z:p[2],n:p[3],i:p[4],f:p[5]});upd()}]));
 const cv=K.canvas($('#p2-c'),(g,w,h)=>{const cx=w/2,cy=h/2+4,m=Math.max(3,c.n),R=Math.min(w,h)*.45;for(let n=1;n<=m;n++){g.beginPath();g.arc(cx,cy,Math.max(1.5,R*n*n/m/m),0,7);g.lineWidth=n===c.n?3:1;g.strokeStyle=n===c.n?C.wave:C.mut;g.stroke()}dot(g,cx,cy,C.energy,5);const r=R*c.n*c.n/m/m;line(g,[[cx,cy],[cx+r*.8,cy-r*.6]],{color:C.energy,w:2});dot(g,cx+r*.8,cy-r*.6,C.wave,6);text(g,`*r*_{${c.n}} = ${G(QM.BOHR*c.n**2/c.Z,3)} nm`,cx+r*.8+12,cy-r*.6+4,{size:16,max:w})});
 function upd(){const r=QM.BOHR*c.n**2/c.Z,v=c.Z/c.n*QM.AF*QM.CL,T=2*pi*r*1e-9/v,l=1e9/(c.Z**2*QM.RINF*(1/c.f**2-1/c.i**2));K.out('#p2-out',[[it('r<sub>n</sub>'),G(r,3)+' nm',1],[it('v<sub>n</sub>'),S(lg(v))+' m/s'],[t('Aylaniş davri','Period of revolution'),S(lg(T))+' s'],[it('E<sub>n</sub>'),F(-QM.RY*c.Z**2/c.n**2,2)+' eV'],[t('Ionlaniş energiyasi','Ionisation energy'),F(QM.RY*c.Z**2,1)+' eV'],[t(`Ötiş ${c.i} → ${c.f}: `,`Transition ${c.i} → ${c.f}: `)+it('λ'),len(l)+` <small>(${soha(l)})</small>`,1]]);cv.draw()}K.onLang(upd);
})();
/* 3.4-misol: izotop siljiş */
(function(){
 const NU=[['Deyteriy','Deuterium',3670.5],['Tritiy','Tritium',5496.9],['Pozitroniy (e⁺)','Positronium (e⁺)',1]];let k=0;
 const c=K.ctl('#p3-ctl',[{k:'M',uz:'Yadro massasi '+it('M/m'),en:'Nuclear mass '+it('M/m'),min:1,max:10000,step:.1,v:3670.5,log:true,sig:5,u:''},{k:'i',uz:it('n<sub>i</sub>')+' (Balmer, '+it('n<sub>f</sub>')+' = 2)',en:it('n<sub>i</sub>')+' (Balmer, '+it('n<sub>f</sub>')+' = 2)',min:3,max:8,step:1,v:3,u:''}],()=>upd());
 K.btns('#p3-pre',NU.map(x=>[x[0],x[1],()=>{c.set({M:x[2]});upd()}]));const MH=1836.2,L=M=>1e9/(QM.RINF/(1+1/M)*(1/4-1/c.i**2));
 const cv=K.canvas($('#p3-c'),(g,w,h)=>{const a=L(MH),b=L(c.M),D=Math.max(.12,Math.abs(a-b))*1.9,m=(a+b)/2,A=axes(g,w,h,{x:[m-D,m+D],y:[0,1.25],l:16,xl:'*λ*, nm'}),s=D*.045,cl=b>380&&b<720?css(QM.waveRGB(b)):C.energy;line(g,fn(x=>Math.exp(-((x-a)**2)/2/s/s),m-D,m+D,500,A.X,A.Y),{color:C.potl,w:2.4});line(g,fn(x=>.85*Math.exp(-((x-b)**2)/2/s/s),m-D,m+D,500,A.X,A.Y),{color:C.energy,w:2.6});text(g,'H',A.X(a),A.Y(1)-8,{align:'center',size:16});text(g,t('tanlangan','chosen'),A.X(b),A.Y(.85)-8,{align:'center',size:15,color:C.energy})});
 function upd(){const a=L(MH),b=L(c.M);K.out('#p3-out',[[t('Keltirilgan massa ','Reduced mass ')+it('μ/m'),F(1/(1+1/c.M),6)],[t('Vodorod çiziği','Hydrogen line'),F(a,2)+' nm'],[t('Tanlangan yadro uçun','For the chosen nucleus'),F(b,2)+' nm'],[t('Farq ','Difference ')+it('λ<sub>H</sub>')+' − '+it('λ'),(Math.abs(a-b)<10?F(a-b,3):F(a-b,1))+' nm',1],['Δ'+it('λ/λ'),S(lg(Math.abs(a-b)/a+1e-99),3)]]);cv.draw()}K.onLang(upd);
})();
/* 3.12-masala: moslik prinsipi */
(function(){
 const c=K.ctl('#p4-ctl',[{k:'n',uz:'Sath '+it('n'),en:'Level '+it('n'),min:2,max:300,step:1,v:100,log:true,sig:3,u:''}],()=>{c.set({n:Math.round(c.n)});upd()});const r=n=>n*(2*n-1)/2/(n-1)**2;
 const cv=K.canvas($('#p4-c'),(g,w,h)=>{const A=axes(g,w,h,{x:[lg(2),lg(300)],y:[.8,3.2],lx:1,xl:'*n*',yl:'*ν*_{'+t('foton','photon')+'} / *ν*_{'+t('aylaniş','orbital')+'}'});line(g,[[A.l,A.Y(1)],[A.r,A.Y(1)]],{color:C.mut,w:1.6,dash:[6,5]});line(g,fn(x=>r(10**x),lg(2),lg(300),200,A.X,A.Y),{color:C.wave,w:2.8});dot(g,A.X(lg(c.n)),A.Y(r(c.n)),C.energy);text(g,t('klassik fizika: 1','classical physics: 1'),A.r-6,A.Y(1)+20,{align:'right',size:14.5,color:C.mut})});
 function upd(){const n=c.n,fo=2*QM.RINF*QM.CL/n**3;K.out('#p4-out',[[t('Aylaniş çastotasi','Frequency of revolution'),S(lg(fo))+' Hz'],[t(`Foton ${n} → ${n-1} çastotasi`,`Frequency of the photon ${n} → ${n-1}`),S(lg(fo*r(n)))+' Hz'],[t('Nisbat','Ratio'),F(r(n),3),1],[t('Atom radiusi','Radius of the atom'),len(QM.BOHR*n*n)]]);cv.draw()}K.onLang(upd);
})();
})();
