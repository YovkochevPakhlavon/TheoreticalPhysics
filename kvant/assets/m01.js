/* 1-mavzu: issiqlik nurlanişi, fotoeffekt, Kompton effekti. Hisoblar physics.js da. */
(function(){
const {$,t,F,G,S,C,line,area,text,dot,axes,clip,fn}=K,L10=Math.LN10,pi=Math.PI,lg=Math.log10;
const it=s=>`<i class="mm">${s}</i>`,T_=it('T'),css=(c,a=1)=>`rgba(${c.join()},${a})`,LAM=()=>t('mkm','µm');
const soha=l=>l<1e-8?t('rentgen','X-ray'):l<4e-7?t('ultrabinafşa','ultraviolet'):l<=7e-7?t('körinadigan','visible'):l<1e-3?t('infraqizil','infrared'):l<1e-1?t('mikrotölqin','microwave'):t('radiotölqin','radio');
const len=l=>l<1e-6?G(l*1e9,3)+' nm':l<1e-3?G(l*1e6,3)+' '+LAM():G(l*1e3,3)+' mm';
/* 1, 2, 2.5, 5 qatoridan keyingi son */
const nice=x=>{const e=10**Math.floor(lg(x));for(const k of[1,1.5,2,2.5,3,4,5,6,8,10])if(k*e>=x*.999)return k*e};
/* körinadigan soha: egri çiziq ostini öz rangida böyaş. X: m -> px */
const rainbow=(g,X,f,yb,l1,l2,a)=>{for(let l=l1;l<l2-1e-6;l+=4){const x0=X(l*1e-9),x1=X(Math.min(l2,l+4)*1e-9),y=f((l+2)*1e-9);g.fillStyle=css(QM.waveRGB(l+2),a);const a0=Math.round(Math.min(x0,x1)*devicePixelRatio)/devicePixelRatio,a1=Math.round(Math.max(x0,x1)*devicePixelRatio)/devicePixelRatio;g.fillRect(a0,y,a1-a0,yb-y)}};
/* ================= 1.1 qora jism spektri ================= */
(function(){
 let mk=580e-9,pins=[4000];
 const c=K.ctl('#v1-ctl',[{k:'T',uz:'Temperatura '+T_,en:'Temperature '+T_,min:250,max:12000,step:1,v:5000,log:true,sig:5,u:'K'}],()=>upd());
 const va=K.seg('#v1-var',[['l','Tölqin uzunligi','Wavelength'],['w','Çastota','Frequency']],'l',()=>upd());
 const tg=K.tog('#v1-tog',[['rj','Klassik formula (Reley–Jins)','Classical formula (Rayleigh–Jeans)',1],['wn','Vin formulasi','Wien’s formula',0]],()=>cv.draw());
 K.btns('#v1-pin',[['Egri çiziqni qoldiriş','Keep this curve',()=>{pins=[...pins.filter(x=>x!==c.T),c.T].slice(-4);cv.draw()}],['Tozalaş','Clear',()=>{pins=[];cv.draw()}]]);
 K.btns('#v1-pre',[['Inson tanasi','Human body',310],['Çuğlanma lampa','Filament lamp',2800],['Quyoş','The Sun',5772],['Sirius','Sirius',9940]].map(p=>[p[0],p[1],()=>{c.set({T:p[2]});pins=[];mk=QM.WB/p[2];upd()}]));
 const x=()=>QM.C2/(mk*c.T),y=()=>x()/Math.expm1(x());
 function upd(){const lm=QM.WB/c.T,wm=2.821439*QM.KBJ*c.T/(QM.HJ/2/pi),sh=QM.share(4e-7,7e-7,c.T);
  K.out('#v1-out',[[t('Spektr maksimumi ','Maximum of the spectrum ')+it('λ')+'<sub>max</sub>',len(lm)+' <small>('+soha(lm)+')</small>',1],[t('Çastota böyiça maksimum, ','Maximum in frequency, ')+it('c/ν')+'<sub>max</sub>',len(2*pi*QM.CL/wm)],[t('Yorituvçanlik ','Emittance ')+it('R')+' = '+it('σT')+'<sup>4</sup>',S(lg(QM.SB*c.T**4))+' W/m²'],[t('Közga körinadigan ulişi','Share visible to the eye'),sh<1e-4?S(lg(sh*100+1e-99),2)+' %':F(sh*100,sh<.01?2:1)+' %'],
   [t('Tanlangan moda: ','Chosen mode: ')+it('λ'),len(mk)],[it('ħω')+' / '+it('kT'),G(x(),3)],[t('Modaning örtaça energiyasi','Average energy of the mode'),x()>200?'0':S(lg(Math.max(1e-300,y())),3)+' '+it('kT')]]);cv.draw();ld.draw()}
 const cv=K.canvas($('#c1'),(g,w,h)=>{const L=va.v==='l',all=[c.T,...pins],Tm=Math.max(...all),T0=Math.min(...all);
  const u=L?1e-6:1e15,xm=L?nice(4.3*QM.WB/Math.max(c.T,T0)/u):nice(9.5*QM.KBJ*Tm/(QM.HJ/2/pi)/u),f=L?QM.plL:QM.plW,pk=L?QM.plL(QM.WB/Tm,Tm):QM.plW(2.821439*QM.KBJ*Tm/(QM.HJ/2/pi),Tm),e=Math.floor(lg(pk)),q=10**e;
  const A=axes(g,w,h,{x:[0,xm],y:[0,pk/q*1.22],l:46,t:28,xl:L?'*λ*, '+LAM():'*ω*, 10^{15} rad/s',yl:(L?'*ρ*(*λ*), ':'*ρ*(*ω*), ')+(e?'10^{'+String(e).replace('-','−')+'} ':'')+(L?'J/m^4':'J·s/m³')});cv.A=A;
  const X=v=>A.X(v/u),Y=v=>A.Y(Math.min(v/q,pk/q*1.5)),lx=l=>L?X(l):X(2*pi*QM.CL/l),al=C.bg.includes('255')?.62:.8;
  clip(g,A,()=>{rainbow(g,lx,l=>Y(f(L?l:2*pi*QM.CL/l,c.T)),A.b,400,700,al);
   const cur=(T,F1,o)=>line(g,Array.from({length:401},(_,i)=>{const v=xm*u*(i+.5)/401;return[X(v),Y(F1(v,T))]}),o);
   for(const p of pins)if(p!==c.T)cur(p,f,{color:C.mut,w:1.6});
   if(tg.rj)cur(c.T,L?QM.rjL:QM.rjW,{color:C.energy,w:2.2,dash:[8,6]});if(tg.wn)cur(c.T,L?QM.wnL:QM.wnW,{color:C.green,w:2.2,dash:[2,4]});cur(c.T,f,{color:C.wave,w:3});
   for(const p of pins)if(p!==c.T){const v=(L?1.12*QM.WB/p:3.2*QM.KBJ*p/(QM.HJ/2/pi));text(g,G(p,4).replace(/[.,]0+$/,'')+' K',X(v),Y(f(v,p))-7,{size:14,color:C.mut})}});
  const vv=L?mk:2*pi*QM.CL/mk;if(X(vv)<A.r&&X(vv)>A.l){line(g,[[X(vv),A.b],[X(vv),A.t]],{color:C.energy,w:1.2,dash:[3,4]});dot(g,X(vv),Y(f(vv,c.T)),C.energy)}
  if(tg.rj){const s=t('klassik fizika: çeksizga ketadi','classical physics: goes to infinity');/* yorliq egri çiziq grafikdan çiqib ketadigan joyda */
   const v=L?(8*pi*QM.KBJ*c.T/(pk*1.2))**.25:Math.sqrt(pk*1.2/(QM.rjW(1,c.T)));text(g,s,Math.min(X(v)+10,A.r-(w<600?230:260)),A.t+10,{size:14.5,color:C.energy})}
  /* jism rangi */
  const cx=A.r-44,cy=A.t+74,b=QM.bbRGB(c.T),on=Math.min(1,Math.max(0,(lg(b.Y)+4)/4.5));const gr=g.createRadialGradient(cx,cy,14,cx,cy,44);gr.addColorStop(0,css(b.rgb,.75*on));gr.addColorStop(1,css(b.rgb,0));g.fillStyle=gr;g.fillRect(cx-46,cy-46,92,92);
  g.beginPath();g.arc(cx,cy,24,0,7);g.fillStyle='#17131a';g.fill();g.globalAlpha=on;g.fillStyle=css(b.rgb);g.fill();g.globalAlpha=1;g.lineWidth=1.5;g.strokeStyle=C.mut;g.stroke();text(g,on<.02?t('köz körmaydi','eye sees nothing'):t('jismning rangi','colour of the body'),A.r,cy+46,{align:'right',size:14,color:C.mut})});
 /* modaning energiya sathlari */
 const ld=K.canvas($('#c1b'),(g,w,h)=>{const X=x(),m=6,l=46,r=w-14,b=h-16,tp=26,Y=e=>b-e/m*(b-tp);text(g,t('*E*, *kT* birlikda','*E*, in units of *kT*'),4,15,{size:15,halo:0});
  for(let i=0;i<=m;i++){line(g,[[l,Y(i)],[r,Y(i)]],{color:C.line,w:1});text(g,String(i),l-8,Y(i)+5,{align:'right',size:14,color:C.mut,halo:0})}
  const x0=l+(w<420?56:86),W=r-x0;for(let n=0;n*X<=m&&n<900;n++){const p=Math.exp(-n*X);line(g,[[x0,Y(n*X)],[x0+W,Y(n*X)]],{color:C.potl,w:X<.06?.4:1});if(p>1e-3)line(g,[[x0,Y(n*X)],[x0+Math.max(2,W*p),Y(n*X)]],{color:C.wave,w:Math.max(1.2,Math.min(7,X*(b-tp)/m*.45))});if(X*(b-tp)/m>17&&n*X<m-.2)if(n)text(g,`${n>1?n:''}*ħω*`,x0-8,Y(n*X)+5,{align:'right',size:14})}
  const e=y();line(g,[[l,Y(1)],[r,Y(1)]],{color:C.mut,w:1.8,dash:[8,6]});text(g,t('klassik örtaça *kT*','classical average *kT*'),r,Y(1)-7,{align:'right',size:14,color:C.mut});
  line(g,[[l,Y(e)],[r,Y(e)]],{color:C.energy,w:2.4});text(g,t('haqiqiy örtaça','true average'),r,Y(e)+(e>.45?18:-5),{align:'right',size:14,color:C.energy});if(X>m)text(g,t('birinçi sath juda baland: moda “muzlagan”','the first level is too high: the mode is “frozen”'),x0,Y(3),{size:15,max:w})});
 K.drag($('#c1'),px=>{const L=va.v==='l',v=Math.max(1e-9,cv.A.inv(Math.max(cv.A.l+3,Math.min(cv.A.r,px)))*(L?1e-6:1e15));mk=L?v:2*pi*QM.CL/v;upd()});K.onLang(upd);
})();
/* ================= 1.2 fotoeffekt ================= */
const MET=[['Seziy, Cs','Caesium, Cs',2.14],['Natriy, Na','Sodium, Na',2.28],['Kaliy, K','Potassium, K',2.3],['Rux, Zn','Zinc, Zn',4.3],['Mis, Cu','Copper, Cu',4.7],['Platina, Pt','Platinum, Pt',5.6]];
const metals=(id,val,on)=>{const s=$(id);MET.forEach((m,i)=>s.add(new Option('',i)));s.value=val;K.onLang(()=>MET.forEach((m,i)=>s.options[i].text=t(m[0],m[1])));s.addEventListener('change',()=>on(+s.value));return s};
(function(){
 let mi=0,pts=[],pins=[],msg='',es=[],ps=[],aE=0,aP=0;const ETA=.1;
 const c=K.ctl('#v2-ctl',[{k:'l',uz:'Tölqin uzunligi '+it('λ'),en:'Wavelength '+it('λ'),min:150,max:800,step:1,v:400,u:'nm'},{k:'P',uz:'Yoruğlik quvvati '+it('P'),en:'Light power '+it('P'),min:0,max:5,step:.05,v:1,u:'mW'},{k:'U',uz:'Kuçlaniş '+it('U'),en:'Voltage '+it('U'),min:-6,max:8,step:.01,v:2,u:'V'}],k=>{if(k!=='P'){msg=''}if(k==='l'&&QM.HC/c.l<=MET[mi][2])es=[];upd()});
 metals('#v2-m',0,i=>{mi=i;pts=[];pins=[];msg='';es=[];upd()});
 const A_=()=>MET[mi][2],hv=()=>QM.HC/c.l,Tm=()=>hv()-A_(),I0=()=>Tm()>0?QM.isat(c.P*1e-3,c.l,ETA)*1e6:0;
 let cur=[],ck='';const curve=()=>{const k=Math.round(Tm()*200);if(k!==ck){ck=k;cur=[];if(Tm()>0){const a=Math.max(-6,-Tm());for(let i=0;i<=40;i++)cur.push(a*(1-(i/40)**1.4));for(let i=1;i<=50;i++)cur.push(8*i/50);cur=cur.map(u=>[u,QM.collect(Tm(),u)])}}return cur};
 const pt=K.seg('#v2-plot',[['i','Tok va kuçlaniş','Current and voltage'],['n','Töxtatuvçi kuçlaniş','Stopping voltage']],'i',()=>{pl.draw();vis()});const vis=()=>{$('#v2-ia').hidden=pt.v!=='i';$('#v2-na').hidden=pt.v!=='n'};
 K.btns('#v2-ia',[['Egri çiziqni qoldiriş','Keep this curve',()=>{pins=[...pins,curve().map(p=>[p[0],p[1]*I0()])].slice(-3);pl.draw()}],['Tozalaş','Clear',()=>{pins=[];pl.draw()}]]);
 K.btns('#v2-na',[['Töxtatuvçi kuçlanişni yoziş','Record the stopping voltage',()=>{const r=I0()?QM.collect(Tm(),c.U):0;
   if(Tm()<=0)msg=['Bu nur elektron urib çiqarmayapti: tölqin uzunligini qisqartiring.','This light releases no electrons: make the wavelength shorter.'];else if(!c.P)msg=['Avval yoruğlikni yoqing.','Switch the light on first.'];else if(r>.0015)msg=['Tok hali nolga tuşmadi: kuçlanişni yana manfiyroq qiling.','The current is not zero yet: make the voltage more negative.'];else if(c.U<-Tm()-.12)msg=['Tok ança oldin nolga tuşgan. Uni qaytadan toping: kuçlanişni noldan sekin kamaytiring.','The current reached zero much earlier. Find that point again: lower the voltage slowly from zero.'];
   else{pts=[...pts.filter(p=>p[2]!==c.l),[QM.CL/c.l/1e5,-c.U,c.l]];msg=pts.length<2?['Nuqta yozildi. Boşqa tölqin uzunligini tanlab, yana ölçang.','Point recorded. Choose another wavelength and measure again.']:''}upd()}],['Nuqtalarni öçiriş','Clear the points',()=>{pts=[];msg='';upd()}]]);
 function upd(){const T=Tm(),r=I0()?QM.collect(T,c.U):0;c.I=I0()*r;
  K.out('#v2-out',[[t('Tok kuçi ','Current ')+it('I'),F(c.I,2)+' '+t('mkA','µA'),1],[t('Foton energiyasi ','Photon energy ')+it('hν'),F(hv(),2)+' eV'],[t('Çiqiş işi ','Work function ')+it('A'),F(A_(),2)+' eV'],[t('Eng katta kinetik energiya ','Maximum kinetic energy ')+it('T')+'<sub>max</sub>',T>0?F(T,2)+' eV':t('elektron çiqmaydi','no electrons')],[t('Qizil çegara ','Threshold wavelength ')+it('λ')+'<sub>0</sub>',F(QM.HC/A_(),0)+' nm'],[t('Fotonlar soni','Number of photons'),c.P?S(lg(c.P*1e-3/(hv()*QM.QE)))+' '+t('ta/s','per s'):'0']]);
  const f=pts.length>1?QM.fit(pts):null;$('#v2-msg').innerHTML=(msg?t(...msg):'')+(f?(msg?'<br>':'')+t('Siz ölçagan qiymat: ','Your measurement: ')+`${it('h')} = <b>${S(lg(f.a*1e-14*QM.QE),3)}</b> J·s, ${it('A')} = <b>${F(f.A,2)}</b> eV`:'');cv.draw();pl.draw()}
 const cv=K.canvas($('#c2'),(g,w,h)=>{const x0=w*.2,x1=w*.82,d=x1-x0,cy=h*.47,X=x=>x0+x*d,sc=Math.min(d,h*.5),Y=y=>cy-y*sc,rgb=QM.waveRGB(c.l),inv=c.l<400||c.l>700;
  /* ballon */
  g.lineWidth=2;g.strokeStyle=C.potl;g.beginPath();g.roundRect(w*.1,h*.07,w*.82,h*.8,Math.min(60,h*.2));g.stroke();
  const HK=QM.TUBE.HK,HA=QM.TUBE.HA;
  if(c.P>0){const a=.12+.5*c.P/5,p=[[w*.44,0],[w*.44+Math.min(90,w*.12),0],[x0+5,Y(-HK)],[x0+5,Y(HK)]];area(g,p,css(rgb),a);
   for(const q of ps){const u=q.u,sx=w*.44+q.v*Math.min(90,w*.12),ex=x0+6,ey=Y(HK-q.v*2*HK),x=sx+(ex-sx)*u,y=ey*u,L=Math.hypot(ex-sx,ey),cx=(ex-sx)/L,sy=ey/L,m=[],n=5,lw=c.l/800*9+3.5;for(let i=0;i<=n*8;i++){const s=(i/8-n/2)*lw,a2=Math.sin(i/8*2*pi)*4*Math.sin(pi*i/n/8);m.push([x+cx*s-sy*a2,y+sy*s+cx*a2])}line(g,m,{color:css(rgb),w:2.4})}}
  g.fillStyle=C.potl;g.fillRect(x0-9,Y(HK)-6,12,Y(-HK)-Y(HK)+12);g.fillRect(x1-3,Y(HA)-4,10,Y(-HA)-Y(HA)+8);
  for(const e of es){const x=e.vx*e.t+e.U/4*e.t*e.t,y=e.y+e.vy*e.t;K.dot(g,X(Math.max(0,x)),Y(y),C.wave,5)}
  text(g,t('katod','cathode'),x0-2,Y(-HK)+26,{align:'center',size:14.5});text(g,t('anod','anode'),x1,Y(-HA)+26,{align:'center',size:14.5});
  /* zanjir */
  const yb=h-20;line(g,[[x0-4,Y(-HK)+34],[x0-4,yb],[w*.36,yb]],{color:C.potl});line(g,[[w*.6,yb],[x1+2,yb],[x1+2,Y(-HA)+34]],{color:C.potl});text(g,`*U* = ${F(c.U,2)} V`,w*.48,yb+5,{align:'center',size:17,color:C.energy});
  text(g,`*I* = ${F(c.I||0,2)} ${t('mkA','µA')}`,w-14,24,{align:'right',size:17});text(g,inv?(c.l<400?t('ultrabinafşa nur, közga körinmaydi','ultraviolet light, invisible to the eye'):t('infraqizil nur, közga körinmaydi','infrared light, invisible to the eye')):`*λ* = ${F(c.l,0)} nm`,w*.42+Math.min(90,w*.12)+(w<600?-20:6),h*.07+(w<600?46:34),{size:15,max:w*.4});
  if(Tm()<=0&&c.P)text(g,t('foton energiyasi çiqiş işidan kiçik','the photon energy is below the work function'),(x0+x1)/2+20,cy,{align:'center',size:16,color:C.energy,max:w});else if(c.P&&c.U<=-Tm())text(g,t('hamma elektronlar qaytmoqda','all the electrons turn back'),(x0+x1)/2+30,h*.8,{align:'center',size:15,color:C.energy,max:w})});
 const pl=K.canvas($('#c2b'),(g,w,h)=>{if(pt.v==='i'){const cu=curve(),i0=I0(),m=Math.max(1,...cu.map(p=>p[1]*i0),...pins.flat().map(p=>p[1]))*1.12,A=axes(g,w,h,{x:[-6,8],y:[0,m],xl:'*U*, V',yl:t('*I*, mkA','*I*, µA')});line(g,[[A.X(0),A.t],[A.X(0),A.b]],{color:C.mut,w:1});
   for(const p of pins)line(g,p.map(q=>[A.X(q[0]),A.Y(q[1])]),{color:C.mut,w:1.8});if(cu.length){line(g,[[A.l,A.b],...cu.map(p=>[A.X(p[0]),A.Y(p[1]*i0)])],{color:C.wave,w:2.8});if(Tm()<6)text(g,'−*U*_0',A.X(-Tm())-6,A.b-10,{align:'right',size:15})}else line(g,[[A.l,A.b],[A.r,A.b]],{color:C.wave,w:2.8});dot(g,A.X(c.U),A.Y(c.I||0),C.energy);pl.A=A;return}
  const A=axes(g,w,h,{x:[0,20],y:[-A_()-.3,6],xl:'*ν*, 10^{14} Hz',yl:'*U*_0, V'});pl.A=A;line(g,[[A.l,A.Y(0)],[A.r,A.Y(0)]],{color:C.mut,w:1.4});
  const f=pts.length>1?QM.fit(pts):null;if(f)clip(g,A,()=>line(g,[[A.X(0),A.Y(-f.A)],[A.X(20),A.Y(20*f.a-f.A)]],{color:C.wave,w:2.4}));
  for(const p of pts)dot(g,A.X(p[0]),A.Y(p[1]),C.energy);if(f)text(g,t('qiyaligi *h*/*e*','slope *h*/*e*'),A.X(11.6),A.Y(11.6*f.a-f.A)+28,{size:15,color:C.wave});if(!pts.length)text(g,t('Hali nuqta yöq','No points yet'),(A.l+A.r)/2,A.Y(2.5),{align:'center',size:15,color:C.mut})});
 K.drag($('#c2b'),x=>{if(pt.v==='i'){c.set({U:Math.round(pl.A.inv(x)*100)/100});msg='';upd()}});
 const born=()=>{const q=QM.emit(Math.random(),Math.random(),Math.random());const f=QM.fly(q,Tm(),c.U);es.push({y:q.y,vx:f.vx,vy:f.vy,t:0,U:c.U,end:f.t})};
 if(K.still)for(let i=0;i<14;i++){if(Tm()>0){born();es[i].t=es[i].end*Math.random()}ps.push({u:i/14,v:Math.random()})}
 K.loop(cv,dt=>{aP+=dt*Math.min(16,c.P*4*c.l/400);while(aP>1){aP--;ps.push({u:0,v:Math.random()})}
  const live=[];for(const q of ps){q.u+=dt*1.1;if(q.u<1)live.push(q);else if(Tm()>0&&Math.random()<.8)born()}ps=live;for(const e of es)e.t+=dt*.62;es=es.filter(e=>{const y=e.y+e.vy*e.t;return e.t<e.end&&Math.abs(y)<1.05});cv.draw()});
 vis();K.onLang(upd);
})();
/* ================= 1.3 Kompton ================= */
/* tölqin bölagi: L uzunlikda, lam qadamli */
const wave=(g,x0,y0,a,L,lam,amp,o)=>{const p=[];const n=Math.max(8,Math.ceil(L/2));for(let i=0;i<=n;i++){const s=L*i/n,v=amp*Math.sin(2*pi*s/lam)*Math.min(1,s/10,(L-s)/10);p.push([x0+Math.cos(a)*s-Math.sin(a)*v,y0+Math.sin(a)*s+Math.cos(a)*v])}line(g,p,o)};
const head=(g,x,y,a,c)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.lineTo(-14,6);g.lineTo(-14,-6);g.fill();g.restore()};
(function(){
 let ph=K.still?1.7:0;const c=K.ctl('#v3-ctl',[{k:'E',uz:'Foton energiyasi '+it('E'),en:'Photon energy '+it('E'),min:2,max:2000,step:.01,v:662,log:true,sig:4,u:'keV'},{k:'q',uz:'Soçiliş burçagi '+it('θ'),en:'Scattering angle '+it('θ'),min:0,max:180,step:1,v:60,u:'°'}],()=>upd());let r;
 const pt=K.seg('#v3-plot',[['d','Siljiş','Shift'],['e','Energiya','Energy'],['s','Spektr','Spectrum'],['p','Impulslar','Momenta']],'d',()=>pl.draw());
 K.btns('#v3-pre',[['Kompton tajribasi (molibden)','Compton’s experiment (molybdenum)',()=>{c.set({E:17.49,q:90});pt.set('s');upd()}],['Seziy-137 gamma nuri','Caesium-137 gamma ray',()=>{c.set({E:661.7,q:180});pt.set('e');upd()}]]);
 function upd(){r=QM.compton(c.E,c.q*pi/180);K.out('#v3-out',[[t('Tölqin uzunligi siljişi ','Wavelength shift ')+'Δ'+it('λ'),F(r.d,3)+' pm',1],[t('Tuşgan nur ','Incident ')+it('λ'),G(r.l,4)+' pm'],[t('Soçilgan nur ','Scattered ')+it('λ')+'′',G(r.l1,4)+' pm'],[t('Soçilgan foton energiyasi ','Scattered photon energy ')+it('E')+'′',G(r.E1,4)+' keV'],[t('Elektron olgan energiya ','Energy given to the electron ')+it('T')+'<sub>e</sub>',G(r.Te,3)+' keV'],[t('Elektron burçagi ','Electron angle ')+it('φ'),c.q?F(r.phi*180/pi,1)+'°':t('elektron qözğalmaydi','the electron does not move')]]);cv.draw();pl.draw()}
 const cv=K.canvas($('#c3'),(g,w,h)=>{const ox=w*.44,oy=h*.52,R=Math.min(w*.4,h*.44),th=c.q*pi/180,lam=13,l1=Math.min(80,lam*r.l1/r.l),u=ph;cv.o=[ox,oy];
  line(g,[[ox,oy],[w-16,oy]],{color:C.mut,w:1,dash:[4,5]});
  const Lw=Math.min(150,w*.24);
  if(u<1){const x=ox-20-(1-u)*(ox*.98);wave(g,x-Lw,oy,0,Lw,lam,9,{color:C.wave,w:2.6});head(g,x+10,oy,0,C.wave)}
  if(u>=1){const s=Math.min(1,(u-1)*1.35),L=Math.min(R*1.15*s+6,Lw*1.15),e=R*1.2*s+18;wave(g,ox+Math.cos(th)*(e-L),oy-Math.sin(th)*(e-L),-th,L,l1,9,{color:C.energy,w:2.6});head(g,ox+Math.cos(th)*(e+10),oy-Math.sin(th)*(e+10),-th,C.energy);
   if(r.Te>0){const d=(R*1.05*s)*Math.max(.18,Math.min(1,r.pe/(2*c.E))**.6)+8,ex=ox+Math.cos(r.phi)*d,ey=oy+Math.sin(r.phi)*d;line(g,[[ox,oy],[ex,ey]],{color:C.green,w:2.4});dot(g,ex,ey,C.green,10);text(g,'*e*^−',ex+15,ey+7,{size:17,color:C.green});g.beginPath();g.arc(ox,oy,46,0,r.phi);g.strokeStyle=C.mut;g.lineWidth=1.3;g.stroke();text(g,'*φ*',ox+58*Math.cos(r.phi/2),oy+58*Math.sin(r.phi/2)+8,{size:17})}else dot(g,ox,oy,C.green,10);
   g.beginPath();g.arc(ox,oy,34,-th,0);g.strokeStyle=C.mut;g.lineWidth=1.3;g.stroke();if(c.q>5)text(g,'*θ*',ox+48*Math.cos(th/2)-4,oy-48*Math.sin(th/2)+4,{size:17})}
  else dot(g,ox,oy,C.green,10);
  text(g,`*λ* = ${G(r.l,4)} pm`,12,24,{size:16,color:C.wave});text(g,`*λ*′ = ${G(r.l1,4)} pm`,w-12,24,{align:'right',size:16,color:C.energy});text(g,l1===80?t('soçilgan tölqin rasmda qisqartirilgan','the scattered wave is drawn shorter than it is'):t('tölqin uzunliklari nisbati saqlangan','the ratio of the wavelengths is true to scale'),12,h-12,{size:14,color:C.mut})});
 K.drag($('#c3'),(x,y)=>{const[a,b]=cv.o;c.set({q:Math.round(Math.abs(Math.atan2(b-y,x-a))*180/pi)});if(ph<1.6)ph=1.75;upd()});
 const pl=K.canvas($('#c3b'),(g,w,h)=>{const D=q=>q*pi/180;
  if(pt.v==='d'){const A=axes(g,w,h,{x:[0,180],y:[0,5.4],xl:'*θ*, °',yl:'Δ*λ*, pm'});line(g,fn(q=>QM.compton(c.E,D(q)).d,0,180,90,A.X,A.Y),{color:C.wave,w:2.6});line(g,[[A.l,A.Y(QM.LC)],[A.r,A.Y(QM.LC)]],{color:C.mut,w:1,dash:[4,4]});text(g,'*λ*_C',A.l+8,A.Y(QM.LC)-6,{size:15,color:C.mut});dot(g,A.X(c.q),A.Y(r.d),C.energy);pl.A=A}
  else if(pt.v==='e'){const A=axes(g,w,h,{x:[0,180],y:[0,c.E*1.1],l:58,xl:'*θ*, °',yl:t('Energiya, keV','Energy, keV')});line(g,fn(q=>QM.compton(c.E,D(q)).E1,0,180,90,A.X,A.Y),{color:C.energy,w:2.6});line(g,fn(q=>QM.compton(c.E,D(q)).Te,0,180,90,A.X,A.Y),{color:C.green,w:2.6});text(g,t('foton *E*′','photon *E*′'),A.X(8),A.Y(QM.compton(c.E,D(20)).E1)+24,{size:15,color:C.energy});text(g,t('elektron *T*_e','electron *T*_e'),A.r-6,A.Y(QM.compton(c.E,pi).Te)+(QM.compton(c.E,pi).Te>c.E*.25?22:-10),{align:'right',size:15,color:C.green});dot(g,A.X(c.q),A.Y(r.E1),C.energy);dot(g,A.X(c.q),A.Y(r.Te),C.green);pl.A=A}
  else if(pt.v==='s'){const A=axes(g,w,h,{x:[r.l-2.2,r.l+7.2],y:[0,1.25],l:16,xl:'*λ*, pm'});const P=(m,a)=>x=>a*Math.exp(-((x-m)**2)/(2*.33**2));line(g,fn(x=>P(r.l,.55)(x)+P(r.l1,.9)(x),r.l-2.2,r.l+7.2,300,A.X,A.Y),{color:C.wave,w:2.6});for(const[m,s]of[[r.l,'*λ*'],[r.l1,'*λ*′']])line(g,[[A.X(m),A.b],[A.X(m),A.t+8]],{color:C.mut,w:1,dash:[4,4]});text(g,'*λ*',A.X(r.l),A.t+4,{align:'center',size:16});if(r.d>.4)text(g,'*λ*′',A.X(r.l1),A.t+4,{align:'center',size:16,color:C.energy});text(g,t('çöqqilar balandligi va kengligi şartli','peak heights and widths are schematic'),A.r,A.t+24,{align:'right',size:14,color:C.mut});pl.A=null}
  else{const p1=r.E1/c.E,th=D(c.q),m=Math.min((w-60)/Math.max(1,1.15),(h-64)/1.25)*.8,x0=Math.max(40+(c.q>90?m*.75:0),(w-m)/2),y0=h*.62,a=[x0,y0],b=[x0+m,y0],q=[x0+m*p1*Math.cos(th),y0-m*p1*Math.sin(th)];const ar=(A,B,col)=>{line(g,[A,B],{color:col,w:3});head(g,B[0],B[1],Math.atan2(B[1]-A[1],B[0]-A[0]),col)};
   ar(a,b,C.wave);ar(a,q,C.energy);if(c.q)ar(q,b,C.green);text(g,'*p*',(a[0]+b[0])/2,y0+22,{align:'center',size:17,color:C.wave});text(g,'*p*′',(a[0]+q[0])/2-14,(a[1]+q[1])/2-8,{align:'right',size:17,color:C.energy});if(c.q)text(g,'*p*_e',(q[0]+b[0])/2+12,(q[1]+b[1])/2-6,{size:17,color:C.green});text(g,t('*p* = *p*′ + *p*_e (vektorlar)','*p* = *p*′ + *p*_e (vectors)'),12,h-12,{size:15,color:C.mut});pl.A=null}});
 K.drag($('#c3b'),x=>{if(pl.A){c.set({q:Math.round(pl.A.inv(x))});upd()}});
 K.loop(cv,dt=>{ph+=dt*(ph<1?.75:.55);if(ph>2.6)ph=0;cv.draw()});K.onLang(upd);
})();
/* ================= masalalar ================= */
/* 1.2-misol: Vin qonuni */
(function(){
 const c=K.ctl('#p1-ctl',[{k:'T',uz:'Temperatura '+T_,en:'Temperature '+T_,min:1,max:50000,step:.001,v:5772,log:true,sig:5,u:'K'},{k:'l',uz:'Spektr maksimumi '+it('λ')+'<sub>max</sub>',en:'Maximum of the spectrum '+it('λ')+'<sub>max</sub>',min:.05,max:3000,step:.001,v:.502,log:true,sig:4,u:['mkm','µm']}],k=>{if(k==='T')c.set({l:QM.WB*1e6/c.T});else c.set({T:QM.WB*1e6/c.l});upd()});
 K.btns('#p1-pre',[['Quyoş','The Sun',5772],['Inson tanasi','Human body',310.15],['Relikt nurlaniş','Cosmic background',2.725]].map(p=>[p[0],p[1],()=>{c.set({T:p[2],l:QM.WB*1e6/p[2]});upd()}]));
 const cv=K.canvas($('#p1-c'),(g,w,h)=>{const A=axes(g,w,h,{x:[-7.6,-1.4],y:[0,1.3],lx:true,l:14,xl:'*λ*, m',b:46}),lm=lg(QM.WB/c.T),z=[[-9,lg(4e-7),t('ultrabinafşa','ultraviolet')],[lg(7e-7),-3,t('infraqizil','infrared')],[-3,-1,t('mikrotölqin','microwave')]];
  g.fillStyle=C.bg;g.fillRect(0,A.t,A.l+1,A.b-A.t);z.forEach((q,i)=>{const a=Math.max(A.l,A.X(q[0])),b=Math.min(A.r,A.X(q[1]));g.fillStyle=C.soft;if(i!==1)g.fillRect(a,A.t,b-a,A.b-A.t);if(b-a>64)text(g,q[2],(a+b)/2,A.t+17,{align:'center',size:14,color:C.mut,halo:0})});for(let l=400;l<700;l+=6){g.fillStyle=css(QM.waveRGB(l));g.globalAlpha=.85;const x=A.X(lg(l*1e-9));g.fillRect(x,A.t,A.X(lg((l+6)*1e-9))-x+.5,A.b-A.t);g.globalAlpha=1}
  const pk=QM.plL(10**lm,c.T);clip(g,A,()=>line(g,fn(v=>Math.min(1.4,QM.plL(10**v,c.T)/pk),-7.6,-1.4,400,A.X,A.Y),{color:C.ink,w:2.6}));if(lm>-7.6&&lm<-1.4)dot(g,A.X(lm),A.Y(1),C.energy)});
 function upd(){const l=QM.WB/c.T;K.out('#p1-out',[[it('λ')+'<sub>max</sub>',len(l),1],[T_,String(K.F(c.T,c.T<100?3:0))+' K',1],[t('Spektr sohasi','Part of the spectrum'),soha(l)],[t('Selsiy şkalasida','In degrees Celsius'),F(c.T-273.15,c.T<1000?1:0)+' °C'],[t('Yorituvçanlik ','Emittance ')+it('R'),S(lg(QM.SB*c.T**4))+' W/m²']]);cv.draw()}K.onLang(upd);
})();
/* 1.6-masala: Yer temperaturasi */
(function(){
 const c=K.ctl('#p2-ctl',[{k:'S',uz:'Quyoş nuri oqimi '+it('S'),en:'Solar flux '+it('S'),min:50,max:10000,step:1,v:1361,log:true,sig:4,u:'W/m²'},{k:'A',uz:'Albedo '+it('A')+' (qaytgan ulişi)',en:'Albedo '+it('A')+' (reflected share)',min:0,max:.95,step:.01,v:.3,u:''}],()=>upd());const Te=(S0,A)=>(S0*(1-A)/4/QM.SB)**.25;
 const cv=K.canvas($('#p2-c'),(g,w,h)=>{const m=Math.max(320,Te(c.S,0)*1.12),A=axes(g,w,h,{x:[0,1],y:[0,m],xl:'*A*',yl:'*T*, K'});line(g,[[A.l,A.Y(288)],[A.r,A.Y(288)]],{color:C.green,w:1.6,dash:[6,5]});text(g,t('Yerning haqiqiy örtaçasi, 288 K','the Earth’s true average, 288 K'),A.r-4,A.Y(288)-8,{align:'right',size:14.5,color:C.green});line(g,fn(a=>Te(c.S,Math.min(a,.9999)),0,1,200,A.X,A.Y),{color:C.wave,w:2.6});dot(g,A.X(c.A),A.Y(Te(c.S,c.A)),C.energy)});
 function upd(){const T=Te(c.S,c.A);K.out('#p2-out',[[t('Muvozanat temperaturasi ','Equilibrium temperature ')+T_,F(T,0)+' K',1],[t('Selsiy şkalasida','In degrees Celsius'),F(T-273.15,0)+' °C'],[t('Nurlaniş maksimumi ','Maximum of its radiation ')+it('λ')+'<sub>max</sub>',len(QM.WB/T)],[t('288 K dan farqi','Difference from 288 K'),F(T-288,0)+' K']]);cv.draw()}K.onLang(upd);
})();
/* 1.13-masala: körinadigan uliş */
(function(){
 const c=K.ctl('#p3-ctl',[{k:'T',uz:'Temperatura '+T_,en:'Temperature '+T_,min:1000,max:12000,step:1,v:2800,log:true,sig:5,u:'K'},{k:'a',uz:'Oraliq boşi '+it('λ')+'<sub>1</sub>',en:'Start of the band '+it('λ')+'<sub>1</sub>',min:200,max:2900,step:10,v:400,u:'nm'},{k:'b',uz:'Oraliq oxiri '+it('λ')+'<sub>2</sub>',en:'End of the band '+it('λ')+'<sub>2</sub>',min:210,max:3000,step:10,v:700,u:'nm'}],k=>{if(c.b<c.a+10)k==='a'?c.set({b:c.a+10}):c.set({a:c.b-10});upd()});
 K.btns('#p3-pre',[['Quyoş','The Sun',5772],['Çuğlanma lampa','Filament lamp',2800]].map(p=>[p[0],p[1],()=>{c.set({T:p[2],a:400,b:700});upd()}]));
 const cv=K.canvas($('#p3-c'),(g,w,h)=>{const pk=QM.plL(QM.WB/c.T,c.T),A=axes(g,w,h,{x:[0,3],y:[0,1.1],xl:'*λ*, '+LAM(),yl:t('*ρ*(*λ*), nisbiy','*ρ*(*λ*), relative')}),f=l=>QM.plL(Math.max(l,1e-8),c.T)/pk;clip(g,A,()=>{const P=[];for(let i=0;i<=120;i++){const l=c.a+(c.b-c.a)*i/120;P.push([A.X(l/1000),A.Y(f(l*1e-9))])}area(g,[[P[0][0],A.b],...P,[P[120][0],A.b]],C.energy,.28);const lo=Math.max(400,c.a),hi=Math.min(700,c.b);if(hi>lo)rainbow(g,l=>A.X(l*1e6),l=>A.Y(f(l)),A.b,lo,hi,.7);line(g,fn(x=>f(x*1e-6),.05,3,300,A.X,A.Y),{color:C.wave,w:2.6})})});
 function upd(){const s=QM.share(c.a*1e-9,c.b*1e-9,c.T);K.out('#p3-out',[[t('Oraliqdagi energiya ulişi','Share of energy in the band'),F(100*s,s<.01?3:1)+' %',1],[t('Qolgan qismi','The rest'),F(100-100*s,1)+' %'],[it('λ')+'<sub>max</sub>',len(QM.WB/c.T)]]);cv.draw()}K.onLang(upd);
})();
/* 2.1-misol: fotokatod */
(function(){
 const c=K.ctl('#p4-ctl',[{k:'A',uz:'Çiqiş işi '+it('A'),en:'Work function '+it('A'),min:1.5,max:6,step:.01,v:2.14,u:'eV'},{k:'l',uz:'Tölqin uzunligi '+it('λ'),en:'Wavelength '+it('λ'),min:150,max:800,step:1,v:400,u:'nm'},{k:'P',uz:'Quvvat '+it('P'),en:'Power '+it('P'),min:0,max:10,step:.1,v:1,u:'mW'},{k:'n',uz:'Kvant samaradorlik '+it('η'),en:'Quantum efficiency '+it('η'),min:.001,max:.5,step:.001,v:.1,log:true,u:''}],()=>upd());
 const cv=K.canvas($('#p4-c'),(g,w,h)=>{const A=axes(g,w,h,{x:[150,800],y:[0,7],xl:'*λ*, nm',yl:t('Energiya, eV','Energy, eV')}),E=l=>QM.HC/l,l0=QM.HC/c.A;for(let l=400;l<700;l+=4){g.fillStyle=css(QM.waveRGB(l));g.globalAlpha=.3;const x=Math.round(A.X(l)*devicePixelRatio)/devicePixelRatio;g.fillRect(x,A.t,Math.round(A.X(l+4)*devicePixelRatio)/devicePixelRatio-x,A.b-A.t);g.globalAlpha=1}
  clip(g,A,()=>{const a=fn(E,150,Math.min(800,l0),80,A.X,A.Y);if(l0>150)area(g,[[A.X(150),A.Y(c.A)],...a,[A.X(Math.min(800,l0)),A.Y(c.A)]],C.wave,.18);line(g,fn(E,150,800,160,A.X,A.Y),{color:C.wave,w:2.6})});line(g,[[A.l,A.Y(c.A)],[A.r,A.Y(c.A)]],{color:C.potl,w:2,dash:[8,5]});text(g,'*A*',A.r-4,A.Y(c.A)-7,{align:'right',size:16});if(l0<780)text(g,'*λ*_0',A.X(l0),A.b-8,{align:'center',size:16});
  const e=E(c.l);if(e>c.A)line(g,[[A.X(c.l),A.Y(c.A)],[A.X(c.l),A.Y(e)]],{color:C.energy,w:5});line(g,[[A.X(c.l),A.b],[A.X(c.l),A.Y(Math.min(e,c.A))]],{color:C.potl,w:5});if(e-c.A>.35)text(g,'*T*_{max}',A.X(c.l)+9,A.Y((e+c.A)/2)+5,{size:16,color:C.energy});dot(g,A.X(c.l),A.Y(e),C.wave)});
 function upd(){const T=QM.HC/c.l-c.A,y=T>0;K.out('#p4-out',[[it('T')+'<sub>max</sub>',y?F(T,2)+' eV':t('elektron çiqmaydi','no electrons'),1],[t('Töxtatuvçi kuçlaniş ','Stopping voltage ')+it('U')+'<sub>0</sub>',y?F(T,2)+' V':'–',1],[it('v')+'<sub>max</sub>',y?S(lg(QM.vmax(T)),2)+' m/s':'–'],[t('Qizil çegara ','Threshold wavelength ')+it('λ')+'<sub>0</sub>',F(QM.HC/c.A,0)+' nm'],[t('Fototok ','Photocurrent ')+it('I'),y?G(QM.isat(c.P*1e-3,c.l,c.n)*1e6,3)+' '+t('mkA','µA'):'0']]);cv.draw()}K.onLang(upd);
})();
/* 2.2-misol: Millikan */
(function(){
 const init=[[300,1.83],[400,.8],[500,.18],['',''],['','']],box=$('#p5-t');let rows=init.map(r=>[...r]);
 const nf=v=>v===''?'':String(v).replace('.',K.lang()==='uz'?',':'.');
 const inp=rows.map((r,i)=>{const tr=document.createElement('tr');tr.innerHTML=`<th scope="row">${i+1}</th><td><input inputmode="decimal"></td><td><input inputmode="decimal"></td>`;box.append(tr);const a=[...tr.querySelectorAll('input')];a.forEach((e,k)=>e.addEventListener('input',()=>{const v=parseFloat(e.value.replace(',','.').replace('−','-'));rows[i][k]=isFinite(v)?v:'';upd(true)}));return a});
 const fill=()=>inp.forEach((a,i)=>a.forEach((e,k)=>{e.value=nf(rows[i][k]);e.setAttribute('aria-label',(k?'U₀, V':'λ, nm')+' '+(i+1))}));
 K.btns('#p5-b',[['Kitobdagi qiymatlar','Values from the book',()=>{rows=init.map(r=>[...r]);fill();upd()}]]);
 const pts=()=>rows.filter(r=>r[0]>=50&&r[0]<=2000&&r[1]!=='').map(r=>[QM.CL/r[0]/1e5,r[1]]);let f;
 const cv=K.canvas($('#p5-c'),(g,w,h)=>{const p=pts(),X=Math.max(11,...p.map(q=>q[0]*1.1)),lo=f?Math.min(-f.A*1.15,-.5):-2.6,hi=Math.max(2.4,...p.map(q=>q[1]*1.2)),A=axes(g,w,h,{x:[0,X],y:[Math.max(lo,-12),hi],xl:'*ν*, 10^{14} Hz',yl:'*U*_0, V'});line(g,[[A.l,A.Y(0)],[A.r,A.Y(0)]],{color:C.mut,w:1.4});if(f){const n0=f.A/f.a;clip(g,A,()=>{line(g,[[A.X(n0),A.Y(0)],[A.X(X),A.Y(f.a*X-f.A)]],{color:C.wave,w:2.6});line(g,[[A.X(0),A.Y(-f.A)],[A.X(n0),A.Y(0)]],{color:C.wave,w:1.8,dash:[6,5]})});text(g,'*ν*_0',A.X(n0)+4,A.Y(0)+20,{size:16});text(g,'−*A*/*e*',A.l+10,A.Y(-f.A)+4,{size:16})}for(const q of p)dot(g,A.X(q[0]),A.Y(q[1]),C.energy)});
 function upd(){const p=pts();f=p.length>1?QM.fit(p):null;if(f&&f.a<=0)f=null;K.out('#p5-out',f?[[t('Plank doimiysi ','Planck constant ')+it('h'),S(lg(f.a*1e-14*QM.QE))+' J·s',1],[t('Jadvaldagi qiymatdan farqi','Difference from the accepted value'),F(100*(f.a*1e-14*QM.QE/QM.HJ-1),1)+' %'],[t('Çiqiş işi ','Work function ')+it('A'),F(f.A,2)+' eV',1],[t('Qizil çegara ','Threshold wavelength ')+it('λ')+'<sub>0</sub>',f.A>0?F(QM.CL/(f.A/f.a)/1e5,0)+' nm':'–']]:[[t('Kamida ikkita töğri nuqta kiriting','Enter at least two valid points'),'']]);cv.draw()}
 K.onLang(()=>{fill();upd()});
})();
/* 2.4 va 2.5-misollar: Kompton */
(function(){
 const c=K.ctl('#p6-ctl',[{k:'l',uz:'Tölqin uzunligi '+it('λ'),en:'Wavelength '+it('λ'),min:.5,max:200,step:.001,v:70.9,log:true,sig:4,u:'pm'},{k:'E',uz:'Foton energiyasi '+it('E'),en:'Photon energy '+it('E'),min:6.2,max:2480,step:.01,v:17.49,log:true,sig:4,u:'keV'},{k:'q',uz:'Soçiliş burçagi '+it('θ'),en:'Scattering angle '+it('θ'),min:0,max:180,step:1,v:90,u:'°'}],k=>{if(k==='l')c.set({E:QM.HC/c.l});if(k==='E')c.set({l:QM.HC/c.E});upd()});let r;
 K.btns('#p6-pre',[['2.4: molibden, 90°','2.4: molybdenum, 90°',()=>{c.set({l:70.9,E:QM.HC/70.9,q:90});upd()}],['2.5: seziy-137, 180°','2.5: caesium-137, 180°',()=>{c.set({E:662,l:QM.HC/662,q:180});upd()}]]);
 const cv=K.canvas($('#p6-c'),(g,w,h)=>{const A=axes(g,w,h,{x:[0,180],y:[0,c.E*1.12],l:58,xl:'*θ*, °',yl:t('Energiya, keV','Energy, keV')}),Q=q=>QM.compton(c.E,q*pi/180),m=Q(180).Te;line(g,fn(q=>Q(q).E1,0,180,90,A.X,A.Y),{color:C.wave,w:2.6});line(g,fn(q=>Q(q).Te,0,180,90,A.X,A.Y),{color:C.energy,w:2.6});line(g,[[A.l,A.Y(m)],[A.r,A.Y(m)]],{color:C.energy,w:1.2,dash:[4,4]});text(g,t('Kompton çegarasi','Compton edge'),A.l+8,A.Y(m)-7,{size:15,color:C.energy});text(g,'*E*′',A.X(12),A.Y(Q(12).E1)+24,{size:16,color:C.wave});text(g,'*T*_e',A.X(100),A.Y(Q(100).Te)+(Q(100).Te>c.E*.2?24:-22),{size:16,color:C.energy});dot(g,A.X(c.q),A.Y(r.E1),C.wave);dot(g,A.X(c.q),A.Y(r.Te),C.energy)});
 function upd(){r=QM.compton(c.E,c.q*pi/180);const m=QM.compton(c.E,pi);K.out('#p6-out',[[it('λ')+'′',G(r.l1,4)+' pm',1],[it('E')+'′',G(r.E1,4)+' keV'],[t('Elektron energiyasi ','Electron energy ')+it('T')+'<sub>e</sub>',G(r.Te,3)+' keV',1],[t('Elektron burçagi ','Electron angle ')+it('φ'),c.q?F(r.phi*180/pi,1)+'°':'–'],[t('Kompton çegarasi','Compton edge'),G(m.Te,3)+' keV'],[t('Nisbiy siljiş ','Relative shift ')+'Δ'+it('λ')+'/'+it('λ'),F(100*r.d/r.l,1)+' %']]);cv.draw()}K.onLang(upd);
})();
})();
