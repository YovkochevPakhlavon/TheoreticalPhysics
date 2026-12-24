/* 1-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F,G,S}=K,A=ATLAS,pi=Math.PI,rnd=Math.random,UI='Commissioner,system-ui,sans-serif',css=(c,a=1)=>`rgba(${c.join()},${a})`;
const say=(g,s,x,y,o={})=>{g.font=`${o.b?650:500} ${o.s||15}px ${UI}`;g.textAlign=o.a||'left';g.fillStyle=o.c||'#1a1440';g.fillText(s,x,y);g.textAlign='left'};
const J=Float32Array.from({length:720},(_,i)=>{const v=Math.sin(i*12.9898)*43758.5453;return v-Math.floor(v)-.5});
/* ===== sarlavha: isib-sovib turgan jismning spektri atlasda ===== */
(function(){
 let ph=0;const cv=K.canvas($('#band'),(g,w,h)=>{const T=1+.28*Math.sin(ph*.5),f=u=>{const x=u*13/T+1e-3;return T**3*x**3/Math.expm1(x)/1.4214/1.28**3};
  IKAT(g,0,0,w,h,f,u=>u*(w<700?26:46)-ph*1.7,[A.tun,A.qirmizi,A.zar,A.oq,A.nil],{step:w<700?3:4,seed:8});
  /* körinadigan soha: 400–700 nm, jism temperaturasi örtaça 5000 K deb */
  const b=9;for(let i=0;i<w;i+=2){const l=14387.77/(i/w*13)/5;if(l>=.4&&l<=.7){g.fillStyle=css(QM.waveRGB(l*1000));g.fillRect(i,h-b,2,b)}}});
 if(!K.still)K.loop(cv,dt=>{ph+=dt;cv.draw()});
})();
/* ===== 1-sahna: qizigan taqa ===== */
(function(){
 let ph=0,cl=false;const NM=[[70,'piyoladagi çoydek','like tea in a cup'],[260,'qizigan dazmoldek','like a hot iron'],[524,'qizigan tovadek','like a very hot pan'],[1250,'temirçi oçoğidagi temirdek','like iron in a blacksmith’s fire'],[2900,'lampa tolasidek','like a lamp filament'],[4600,'salqin yulduzdek','like a cool star'],[6500,'Quyoş sirtidek','like the surface of the Sun'],[1e9,'Siriusga öxşaş issiq yulduzdek','like a hot star such as Sirius']];
 const c=K.ctl('#q1-ctl',[{k:'T',uz:'Temperatura',en:'Temperature',min:20,max:10000,step:1,v:900,log:true,sig:4,u:'°C'}],()=>upd());
 K.seg('#q1-on',[[0,'Haqiqatda','In reality'],[1,'Klassik fizika haq bölsa','If classical physics were right']],0,v=>{cl=!!v;upd()});
 K.btns('#q1-pre',[['Çoy','Tea',60],['Temirçi temiri','Blacksmith’s iron',1000],['Lampa tolasi','Lamp filament',2500],['Quyoş','The Sun',5500],['Sirius','Sirius',9670]].map(p=>[p[0],p[1],()=>{c.set({T:p[2]});upd()}]));
 const Tk=()=>c.T+273.15,name=T=>T<798?t('heç narsa','nothing'):T<1050?t('töq qizil','dark red'):T<1350?t('qizil','red'):T<1900?t('zarğaldoq','orange'):T<3300?t('sariq','yellow'):T<4800?t('oç sariq','pale yellow'):T<7500?t('oq','white'):t('havorang oq','bluish white');
 function upd(){const T=Tk(),R=QM.SB*T**4/1e4,l=QM.WB/T;
  $('#q1-out').innerHTML=cl?[[t('Köz köradi','The eye sees'),t('köz qamaştiruvçi nur','blinding light')],[t('Har kvadrat santimetrdan','From every square centimetre'),t('çeksiz quvvat','infinite power')],[t('Eng köp nur','Most of the light'),t('ultrabinafşa va undan narida','ultraviolet and beyond')]].map(r=>`<div><b>${r[1]}</b><span>${r[0]}</span></div>`).join('')
   :[[t('Köz köradi','The eye sees'),name(T)],[t('Har kvadrat santimetrdan çiqadi','Leaves every square centimetre'),R<1?F(R,2)+' W':R<1000?G(R,2)+' W':G(R/1000,3)+' kW'],[t('Eng köp nur','Most of the light'),(l>1e-6?F(l*1e6,1)+t(' mkm',' µm'):F(l*1e9,0)+' nm')+(l>7e-7?t(', infraqizil',', infrared'):l>4e-7?t(', körinadigan',', visible'):t(', ultrabinafşa',', ultraviolet'))]].map(r=>`<div><b>${r[1]}</b><span>${r[0]}</span></div>`).join('');
  const n=NM.find(q=>c.T<q[0]);$('#q1-why').textContent=cl?t('Klassik hisob böyiça hatto bir piyola iliq çoy ham köz kör qiladigan ultrabinafşa nur soçişi kerak edi. Bunday bölmaydi. Plank buning sababini topdi: nur energiyasi mayda bölaklar, kvantlar bilan beriladi. Binafşa nurning bir bölagi qimmat, sovuq jismning unga “puli” yetmaydi.','According to the classical calculation even a cup of warm tea should give off blinding ultraviolet light. It does not. Planck found the reason: light energy is paid out in small portions, quanta. A portion of violet light is expensive, and a cool body cannot “afford” it.')
   :t(`Jism ${n[1]} issiq. `,`The body is as hot as this: ${n[2]}. `)+(T<798?t('U nur soçyapti, lekin hammasi infraqizil. Köz buni körmaydi, issiqlik kamerasi köradi, yaqin kelgan qöl esa issiqligini sezadi.','It does give off light, but all of it is infrared. The eye cannot see it; a thermal camera can, and a hand held close feels the warmth.'):T<3300?t('Nurning köp qismi hali ham infraqizil. Köz faqat qizil çetini köradi, şuning uçun qizigan temir avval qizaradi.','Most of the light is still infrared. The eye catches only its red edge, which is why hot iron turns red first.'):T<7500?t('Endi kamalakning hamma ranglari yetarli, ular qöşilib oq körinadi.','Now there is enough of every colour of the rainbow, and together they look white.'):t('Havorang va ultrabinafşa nur köpayib ketdi, şuning uçun eng issiq yulduzlar havorang körinadi.','Blue and ultraviolet light now dominate, which is why the hottest stars look bluish.'))+(c.T>1538?t(' Haqiqiy temir bunday issiqda erib ketgan bölardi, bu yerda taqani saqlab turibmiz.',' Real iron would have melted; here we keep the horseshoe whole.'):'');cv.draw()}
 /* issiqlik kamerasining şartli ranglari */
 const PAL=[[24,10,70],[90,20,140],[208,15,69],[255,125,40],[255,210,70],[255,255,235]],heat=k=>{k=Math.max(0,Math.min(.9999,k))*5;const i=Math.floor(k),f=k-i;return PAL[i].map((v,j)=>Math.round(v+(PAL[i+1][j]-v)*f))};
 const shoe=(g,x,y,r,col,edge)=>{g.save();g.translate(x,y);g.lineCap='butt';g.beginPath();g.ellipse(0,0,r*.72,r*.86,0,pi*.68,pi*2.32);g.lineWidth=r*.42+5;g.strokeStyle=edge;g.stroke();g.lineWidth=r*.42;g.strokeStyle=col;g.stroke();g.fillStyle=edge;for(const a of[.86,1.08,1.3,1.7,1.92,2.14]){g.beginPath();g.arc(Math.cos(a*pi)*r*.72,Math.sin(a*pi)*r*.86,r*.05,0,7);g.fill()}g.restore()};
 const rays=(g,x,y,r,ext,cols,a)=>{g.globalAlpha=a;cols.forEach((col,q)=>{g.beginPath();for(let i=0;i<=360;i++){const an=i*pi/180,wv=.5+.5*Math.cos(an*18+(q&1?pi:0)-ph*1.2),R=r*(1+ext*(1-q*.27)*(.45+.55*wv)*(1+((i&1)?.05:0)+J[(i*2+q*90)%720]*.05));i?g.lineTo(x+Math.cos(an)*R,y+Math.sin(an)*R):g.moveTo(x+R,y)}g.closePath();g.fillStyle=col;g.fill()});g.globalAlpha=1};
 const cv=K.canvas($('#q1'),(g,w,h)=>{const sm=w<640,T=Tk(),b=QM.bbRGB(T),vis=cl?1:Math.max(0,Math.min(1,(Math.log10(b.Y)+3.6)/5)),PN=sm?[[0,0,w,h/2-3],[0,h/2+3,w,h/2-3]]:[[0,0,w/2-3,h],[w/2+3,0,w/2-3,h]];
  PN.forEach(([x,y,W,H],p)=>{g.save();g.beginPath();g.rect(x,y,W,H);g.clip();const cx=x+W/2,cy=y+H/2+8,r=Math.min(W*.2,H*.25);
   if(!p){const c0=cl?[214,196,255]:b.rgb,dk=c0.map((v,i)=>Math.round([18,12,24][i]+(v-[18,12,24][i])*.62));g.fillStyle=cl?'#c9b8ff':'#120c18';g.fillRect(x,y,W,H);
    if(vis>.02)rays(g,cx,cy,r*1.15,1.5*vis,cl?['#a98bff','#fff','#d5c4ff','#fff']:[css(dk),css(c0),css(dk.map((v,i)=>Math.round((v+c0[i])/2)))],cl?1:Math.min(1,vis*1.4));
    const m=[74,70,82].map((v,i)=>Math.round(v*(1-vis)+(c0[i]*.55+255*.45)*vis));shoe(g,cx,cy,r,css(vis>.6?m.map((v,i)=>Math.round(v*.6+c0[i]*.4)):[74,70,82].map((v,i)=>Math.round(v+(c0[i]-v)*Math.min(1,vis*1.7)))),'#120c18')}
   else{const k=cl?1:.16+.84*Math.min(1,Math.log(T/293)/Math.log(6000/293));g.fillStyle=cl?css(PAL[5]):css(PAL[0]);g.fillRect(x,y,W,H);if(!cl){rays(g,cx,cy,r*1.15,.25+.75*k,[css(heat(k*.35)),css(heat(k*.55)),css(heat(k*.75))],1)}shoe(g,cx,cy,r,css(heat(k)),cl?css(PAL[4]):css(heat(k*.5)))}
   say(g,p?t('Issiqlik kamerasi','Thermal camera'):t('Köz bilan','With the eye'),x+14,y+26,{c:cl?'#1a1440':'#fff',b:1,s:16});g.restore()})});
 if(!K.still)K.loop(cv,dt=>{ph+=dt;cv.draw()});K.onLang(upd);
})();
/* ===== 2-sahna: olma daraxti ===== */
(function(){
 const N=14,WF=[2.14,4.3];let mt=0,sh=[],ap=[],dn=[],tot=0,ok=0,q=0,qt=0,sway=0,lastE=0;
 const c=K.ctl('#q2-ctl',[{k:'l',uz:'Nur rangi (tölqin uzunligi)',en:'Colour of the light (wavelength)',min:200,max:750,step:5,v:680,u:'nm'},{k:'n',uz:'Bir otişda neçta foton',en:'Photons per throw',min:1,max:60,step:1,v:30,u:''}],()=>{tell();cv.draw()});
 K.seg('#q2-m',[[0,'Seziy: olma böş turadi','Caesium: apples sit loosely'],[1,'Rux: olma mahkam','Zinc: apples hold tight']],0,v=>{mt=v;reset()});
 const E=()=>QM.HC/c.l,ink=()=>css(QM.waveRGB(c.l)),col=()=>c.l<400?t('ultrabinafşa','ultraviolet'):c.l<450?t('binafşa','violet'):c.l<495?t('kök','blue'):c.l<570?t('yaşil','green'):c.l<590?t('sariq','yellow'):c.l<620?t('zarğaldoq','orange'):c.l<=700?t('qizil','red'):t('infraqizil','infrared');
 const place=i=>{const a=i*2.39996,r=Math.sqrt((i+.6)/N);return[Math.cos(a)*r*.78,Math.sin(a)*r*.7]};
 function reset(){sh=[];dn=[];tot=ok=q=0;ap=Array.from({length:N},(_,i)=>({p:place(i),g:1}));tell();cv.draw()}
 function tell(){const e=E(),W=WF[mt],y=e>=W;$('#q2-res').innerHTML=tot?t(`Otildi: <b>${tot}</b>, uzildi: <b>${ok}</b>`,`Thrown: <b>${tot}</b>, knocked off: <b>${ok}</b>`):t('Hali otilmadi','Nothing thrown yet');
  $('#q2-e').style.width=Math.min(100,e/6.5*100)+'%';$('#q2-w').style.left=W/6.5*100+'%';
  $('#q2-why').innerHTML=(y?t(`Bitta ${col()} fotonning zarbi (${F(e,2)} eV) bandni uzişga yetadi. Fotonlar köpaysa, köproq olma uziladi, lekin tezroq uçmaydi. Tezroq uçişi uçun nur rangini binafşa tomonga suring.`,`The blow of one ${col()} photon (${F(e,2)} eV) is enough to break the stalk. More photons knock off more apples but do not make them fly faster. For that, move the colour towards violet.`)
   :t(`Bitta ${col()} fotonning zarbi (${F(e,2)} eV) bandni uzişga yetmaydi (${F(W,2)} eV kerak). Neçta otsangiz ham foydasi yöq: har biri alohida uradi, kuçlari qöşilmaydi.`,`The blow of one ${col()} photon (${F(e,2)} eV) cannot break the stalk (${F(W,2)} eV is needed). It does not matter how many you throw: each one strikes alone and their blows do not add up.`))}
 const land=()=>{tot++;const e=E(),W=WF[mt],a=ap.filter(x=>x.g>=1);sway=1;if(e>=W&&a.length){const x=a[Math.floor(rnd()*a.length)];x.g=0;ok++;dn.push({p:x.p,v:Math.sqrt(e-W),t:0,r:rnd()})}};
 const go=()=>{if(K.still){for(let i=0;i<c.n;i++){land();for(const a of ap)if(!a.g&&i%N===N-1)a.g=1}dn.forEach(d=>d.t=3+d.r);for(const a of ap)a.g=1;dn=dn.slice(-40);tell();cv.draw()}else q=Math.min(120,q+c.n)};
 K.btns('#q2-btn',[['Otiş','Throw',go],['Tozalaş','Clear',()=>reset()]]);
 const geo=(w,h)=>({x:w*.52,y:h*.4,rx:Math.min(w*.2,190),ry:h*.31,gr:h-40}),pos=(d,G)=>{const x0=G.x+d.p[0]*G.rx,y0=G.y+d.p[1]*G.ry,H=G.gr-9-y0,g=560,tf=Math.sqrt(2*H/g),k=Math.min(d.t,tf),vx=(26+d.v*150)*(.75+.25*d.r);let x=x0+vx*k,y=y0+g/2*k*k;if(d.t>tf){const s=Math.min(1.1,d.t-tf);x+=vx*.55*(s-s*s/2.2)}return[x,Math.min(y,G.gr-9)]};
 const apple=(g,x,y,r)=>{g.fillStyle='#17103f';g.beginPath();g.arc(x,y,r+1.8,0,7);g.fill();g.fillStyle=A.qirmizi;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-r*.35,y-r*.35,r*.24,0,7);g.fill()};
 const cv=K.canvas($('#q2'),(g,w,h)=>{const Z=geo(w,h),e=E();g.fillStyle=A.zar;g.fillRect(0,0,w,h);
  g.fillStyle=A.zumrad;g.fillRect(0,Z.gr,w,h-Z.gr);g.fillStyle='#17103f';g.fillRect(0,Z.gr-2,w,3);
  const sw=Math.sin(sway*18)*sway*4;
  /* tana */
  g.fillStyle='#17103f';g.beginPath();g.moveTo(Z.x-20,Z.gr);g.quadraticCurveTo(Z.x-9,Z.gr-60,Z.x-11,Z.y+Z.ry*.5);g.lineTo(Z.x+11,Z.y+Z.ry*.5);g.quadraticCurveTo(Z.x+9,Z.gr-60,Z.x+20,Z.gr);g.fill();
  /* şox-şabba: atlas gulidek qatlamlar */
  [['#17103f',1.03],['#006b49',1],['#00a873',.8],['#008f63',.62],['#ffe08a',.3],['#00a873',.2]].forEach(([f,k],n)=>{g.fillStyle=f;g.beginPath();const M=144;for(let i=0;i<=M;i++){const a=i/M*2*pi,r=k*(1+.045*Math.cos(a*12)+((i&1)?.025:0)*(n>0))+(n?0:.012);const x=Z.x+sw*(.6+.4*k)+Math.cos(a)*Z.rx*r*1.12,y=Z.y+Math.sin(a)*Z.ry*r*1.12;i?g.lineTo(x,y):g.moveTo(x,y)}g.fill()});
  const R=w<600?9:12;for(const a of ap)if(a.g>.05)apple(g,Z.x+sw+a.p[0]*Z.rx,Z.y+a.p[1]*Z.ry,R*Math.min(1,a.g));
  for(const d of dn){const[x,y]=pos(d,Z);if(x<w+20)apple(g,x,y,R)}
  /* fotonlar: kattaligi energiyaga mos */
  const pr=2+e*1.9,f=ink();for(const s of sh){const x=s.x*(Z.x-Z.rx*.7),y=h*.62+(Z.y+s.d*Z.ry*.75-h*.62)*s.x-Math.sin(s.x*pi)*h*.12;g.fillStyle='#17103f';g.beginPath();g.arc(x,y,pr+1.6,0,7);g.fill();g.fillStyle=f;g.beginPath();g.arc(x,y,pr,0,7);g.fill()}
  /* otuvçi: fonar */
  g.fillStyle='#17103f';g.fillRect(0,h*.62-17,30,34);g.beginPath();g.moveTo(30,h*.62-17);g.lineTo(48,h*.62-27);g.lineTo(48,h*.62+27);g.lineTo(30,h*.62+17);g.fill();g.fillStyle=f;g.fillRect(48,h*.62-25,7,50);
  say(g,col()+t(' nur',' light'),12,h*.62-38,{s:15,b:1});say(g,t('foton kattaligi uning energiyasiga mos','the size of a photon shows its energy'),12,h-13,{c:'#fff',s:14});say(g,t('yer','ground'),w-12,h-13,{c:'#fff',s:14,a:'right'})});
 K.loop(cv,dt=>{let a=sway>.01||sh.length||q||dn.length||ap.some(x=>x.g<1);if(!a)return;qt+=dt;const iv=q>40?.018:.045;while(q&&qt>iv){qt-=iv;q--;sh.push({x:.06,d:rnd()*2-1})}if(!q)qt=0;
  let hit=false;sh=sh.filter(s=>{s.x+=dt*1.5;if(s.x>=1){land();hit=true;return false}return true});if(hit)tell();for(const d of dn)d.t+=dt;dn=dn.filter(d=>d.t<5);for(const x of ap)if(x.g<1)x.g=Math.min(1,x.g+dt*1.3);sway*=Math.exp(-dt*3.5);cv.draw()});
 reset();K.onLang(()=>{tell();cv.draw()});
})();
/* ===== 3-sahna: fotonlardan yiğilgan surat ===== */
(function(){
 const W=192,H=120,Nc=W*H*3,rate=new Float32Array(Nc),cnt=new Float32Array(Nc);let got=0,run=false;
 /* tungi manzara: madrasa peştoqi, ikki minora, oy */
 const o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d',{willReadFrequently:true});
 (function(){let g=q.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1540');g.addColorStop(.75,'#34499a');g.addColorStop(1,'#a06a78');q.fillStyle=g;q.fillRect(0,0,W,H);
  g=q.createRadialGradient(154,24,6,154,24,34);g.addColorStop(0,'rgba(255,244,214,.75)');g.addColorStop(1,'rgba(255,244,214,0)');q.fillStyle=g;q.fillRect(0,0,W,H);q.fillStyle='#fff6dc';q.beginPath();q.arc(154,24,9.5,0,7);q.fill();
  for(let i=0;i<46;i++){q.fillStyle=`rgba(255,255,255,${.5+J[i]*.8})`;q.fillRect(Math.floor((J[i*3]+.5)*W),Math.floor((J[i*5+1]+.5)*52),1,1)}
  q.fillStyle='#3a3340';q.fillRect(0,106,W,14);const wall='#c98d4e',dk='#7d4f33',bl='#2f7fc4';
  const mn=x=>{q.fillStyle=wall;q.beginPath();q.moveTo(x-7,107);q.lineTo(x-4.5,30);q.lineTo(x+4.5,30);q.lineTo(x+7,107);q.fill();q.fillStyle=bl;for(let y=38;y<104;y+=11)q.fillRect(x-6,y,12,3);q.fillStyle=dk;q.fillRect(x-7,26,14,5);q.fillStyle=bl;q.beginPath();q.arc(x,26,5,pi,0);q.fill()};
  q.fillStyle=dk;q.fillRect(30,72,104,35);q.fillStyle='#ffd27a';for(let i=0;i<3;i++)for(const x of[36+i*9,106+i*9]){q.beginPath();q.moveTo(x,104);q.lineTo(x,90);q.quadraticCurveTo(x+3,83,x+6,90);q.lineTo(x+6,104);q.fill()}
  q.fillStyle=wall;q.fillRect(56,40,52,67);q.fillStyle=bl;q.fillRect(59,43,46,5);q.fillRect(59,43,4,64);q.fillRect(101,43,4,64);q.fillStyle='#e8b25f';for(let y=52;y<104;y+=7){q.fillRect(60,y,2,3);q.fillRect(102,y,2,3)}
  q.fillStyle='#4a2f2c';q.beginPath();q.moveTo(67,107);q.lineTo(67,72);q.quadraticCurveTo(69,57,82,52);q.quadraticCurveTo(95,57,97,72);q.lineTo(97,107);q.fill();q.fillStyle='#ffcf70';q.beginPath();q.moveTo(76,107);q.lineTo(76,90);q.quadraticCurveTo(78,82,82,80);q.quadraticCurveTo(86,82,88,90);q.lineTo(88,107);q.fill();mn(24);mn(141);
  q.fillStyle=bl;q.beginPath();q.moveTo(112,72);q.quadraticCurveTo(108,54,121,48);q.quadraticCurveTo(134,54,130,72);q.fill();
  const d=q.getImageData(0,0,W,H).data;let s=0;for(let i=0,k=0;i<d.length;i++)if(i%4<3){rate[k]=(d[i]/255)**2.2;s+=rate[k];k++}for(let k=0;k<Nc;k++)rate[k]*=W*H/s})(); /* örtaça: har pikselga 1 foton */
 const c=K.ctl('#q3-ctl',[{k:'N',uz:'Har pikselga tuşadigan foton (örtaça)',en:'Photons per pixel (on average)',min:.05,max:3000,step:.01,v:3,log:true,sig:3,u:''}],()=>{shoot()});
 const poi=m=>{if(m<18){let L=Math.exp(-m),k=0,p=rnd();while(p>L){k++;p*=rnd()}return k}return Math.max(0,Math.round(m+Math.sqrt(m)*Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(2*pi*rnd())))};
 const add=n=>{for(let i=0;i<Nc;i++)cnt[i]+=poi(rate[i]*n);got+=n},sm=document.createElement('canvas');sm.width=W;sm.height=H;const sg=sm.getContext('2d'),im=sg.createImageData(W,H);let mx=0;for(let i=0;i<Nc;i++)mx=Math.max(mx,rate[i]);
 const paint=()=>{const k=1/(Math.max(got,1/mx)*mx);for(let i=0,j=0;i<Nc;i+=3,j+=4){for(let q=0;q<3;q++)im.data[j+q]=255*Math.min(1,cnt[i+q]*k)**(1/2.2);im.data[j+3]=255}sg.putImageData(im,0,0)};
 function tell(){const n=c.N;$('#q3-res').innerHTML=t(`Suratda <b>${S(Math.log10(Math.max(1,got*W*H)),2)}</b> ta foton`,`<b>${S(Math.log10(Math.max(1,got*W*H)),2)}</b> photons in the picture`);
  $('#q3-why').textContent=n<.4?t('Nur juda kam: har bir nuqta alohida tuşgan foton. Surat hali yöq, lekin nuqtalar tasodifiy joyga emas, yoruğ joyga köproq tuşyapti.','There is very little light: every dot is a photon that arrived on its own. There is no picture yet, but the dots already fall more often where it is bright.')
   :n<20?t(`Manzara körindi, lekin donador. Har pikselga ${G(n,2)} ta foton degani örtaça son: biriga ${Math.max(0,Math.round(n-Math.sqrt(n)))} ta, boşqasiga ${Math.round(n+Math.sqrt(n))} ta tuşadi. Köz buni don deb köradi.`,`The scene is visible but grainy. ${G(n,2)} photons per pixel is only an average: one pixel gets ${Math.max(0,Math.round(n-Math.sqrt(n)))}, another ${Math.round(n+Math.sqrt(n))}. The eye sees this as grain.`)
   :n<200?t(`Manzara aniq, lekin osmonda don hali seziladi: qöşni piksellar taxminan ${G(100/Math.sqrt(n),2)} % ga farq qiladi. Donni yöqotiş uçun köproq foton kerak.`,`The scene is clear, but the sky still looks grainy: neighbouring pixels differ by about ${G(100/Math.sqrt(n),2)} %. More photons are needed to smooth it out.`)
   :t(`Foton köp, tasodif sezilmaydi: farq atigi ${G(100/Math.sqrt(n),2)} % atrofida. Kunduzi yoruğlik uzluksiz tuyulişining sababi şu.`,`There are so many photons that chance no longer shows: the variation is only about ${G(100/Math.sqrt(n),2)} %. This is why light seems continuous by day.`)}
 function shoot(){cnt.fill(0);got=0;if(K.still){add(c.N);run=false}else run=true;paint();tell();cv.draw()}
 K.btns('#q3-btn',[['Suratga oliş','Take the picture',()=>shoot()]]);K.btns('#q3-pre',[['Zim-ziyo','Almost no light',.1],['Juda xira','Very dim',2],['Xira','Dim',50],['Yoruğ','Bright',3000]].map(p=>[p[0],p[1],()=>{c.set({N:p[2]});shoot()}]));
 const cv=K.canvas($('#q3'),(g,w,h)=>{g.imageSmoothingEnabled=false;g.drawImage(sm,0,0,w,h)});
 K.loop(cv,dt=>{if(!run)return;const d=Math.min(c.N-got,Math.max(c.N*dt/2.2*Math.min(1,.15+got/c.N*2.4),c.N*1e-4));if(d>0)add(d);if(got>=c.N*.9999)run=false;paint();tell();cv.draw()});
 paint();shoot();K.onLang(tell);
})();
})();
