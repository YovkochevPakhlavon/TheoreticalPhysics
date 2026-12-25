/* 10-mavzu, ikkinçi qatlam: aniq modellar va masalalar */
(function(){
const {$,t,F,G,sci,C,text,line,dot,axes,fn,clip,arrow,it}=K,pi=Math.PI,sin=Math.sin,cos=Math.cos,lg=Math.log10,P0=EM;
const {len,vaqt,en,lenT,mas,tez,nice,nuqtalar,zarra,masstab,birlik}=AS;
/* ===== 10.1. Vint çiziq ===== */
(function(){
 const Z=[['e',P0.me,-1],['p',P0.mp,1],['a',6.6446573e-27,2]];let k=0,yaw=-.5,pit=.42,ph=0,V;
 const c=K.ctl('#v1-ctl',[{k:'T',uz:'Kinetik energiya '+it('T'),en:'Kinetic energy '+it('T'),min:1,max:1e7,step:.1,v:10,log:true,sig:4,sl:2,u:'keV'},{k:'a',uz:it('v')+' va '+it('B')+' orasidagi burçak '+it('α'),en:'Angle '+it('α')+' between '+it('v')+' and '+it('B'),min:0,max:90,step:1,v:30,u:'°'},{k:'B',uz:'Magnit maydon '+it('B'),en:'Magnetic field '+it('B'),min:1e-4,max:10,step:.001,v:.01,log:true,sig:3,sl:2,u:'T'}],()=>upd());
 K.seg('#v1-p',[['0','Elektron','Electron'],['1','Proton','Proton'],['2','Alfa-zarra','Alpha particle']],'0',v=>{k=+v;upd()});
 K.btns('#v1-k',[['Yondan','Side view',()=>{yaw=0;pit=0;cv.draw()}],['Maydon böylab','Along the field',()=>{yaw=-pi/2;pit=0;cv.draw()}],['Qiya','Oblique',()=>{yaw=-.5;pit=.42;cv.draw()}]]);
 K.btns('#v1-pre',[['10.2-misol','Example 10.2',()=>{c.set({T:10,a:30,B:.01});upd()}],['Yer yaqinida, 50 µT','Near the Earth, 50 µT',()=>{c.set({T:10,a:60,B:1e-4});upd()}],['Tokamak, 5 T','Tokamak, 5 T',()=>{c.set({T:10,a:45,B:5});upd()}]]);
 /* 3D: z öqi (B) ekranda öngga */
 const pr=(x,y,z)=>{const a=z*cos(yaw)+x*sin(yaw),b=-z*sin(yaw)+x*cos(yaw);return[a,y*cos(pit)+b*sin(pit),y*sin(pit)-b*cos(pit)]};
 const cv=K.canvas($('#c1'),(g,w,h)=>{const N=3,al=c.a*pi/180,R=V.R,H=V.h,Lz=N*H,m=Math.max(Lz*1.08,R*2.3),S=Math.min(w*.84/Math.max(Lz*1.04,R*2.4),h*.74/Math.max(R*2.1,Lz*.32)),ox=w/2,oy=h*.52,s=Z[k][2];
  const Q=(x,y,z)=>{const p=pr(x*S,y*S,(z-Lz/2)*S);return[ox+p[0],oy-p[1],p[2]]};
  /* maydon çiziqlari */
  const D=Math.max(R,.12*w/S/1.4),zl=Math.max(Lz/2,R*1.2,.3*w/S)*1.12;for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const p=Q(a*D*1.1,b*D*1.1,Lz/2-zl),q=Q(a*D*1.1,b*D*1.1,Lz/2+zl);if(Math.hypot(p[0]-q[0],p[1]-q[1])>30)arrow(g,p[0],p[1],q[0],q[1],{color:C.wave,w:1.3,head:9});else{dot(g,p[0],p[1],C.wave,4)}}
  {const q=Q(D*1.1,D*1.1,Lz/2+zl);text(g,'*B*',q[0]-6,q[1]-10,{color:C.wave,size:18,align:'right',max:w})}
  /* öq */{const p=Q(0,0,Lz/2-zl),q=Q(0,0,Lz/2+zl);line(g,[p,q],{w:1,color:C.mut,dash:[5,5]})}
  const at=f=>[R*sin(s*f*2*pi)*1,R*cos(f*2*pi),H*f],col=s>0?C.energy:C.wave,n=N*72,pts=[];for(let i=0;i<=n;i++)pts.push(Q(...at(i/72)));
  /* orqa tomon ingiçka, old tomon yöğon */
  const ds=pts.map(p=>p[2]),a0=Math.min(...ds),a1=Math.max(...ds);for(let i=1;i<=n;i++){const u=(ds[i]-a0)/(a1-a0+1e-9);g.globalAlpha=.35+.65*u;line(g,[pts[i-1],pts[i]],{color:col,w:1.6+2.4*u})}g.globalAlpha=1;
  const f=ph%N,p=Q(...at(f));
  if(al>.02){const e=at(f),q=Q(e[0],e[1],e[2]),o=Q(0,0,e[2]);line(g,[o,q],{w:1.2,color:C.mut});}
  /* tezlik strelkasi */{const d=1e-3,a=at(f),b=at(f+d),L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])||1,u=62/S,q=Q(a[0]+(b[0]-a[0])/L*u,a[1]+(b[1]-a[1])/L*u,a[2]+(b[2]-a[2])/L*u);if(Math.hypot(q[0]-p[0],q[1]-p[1])>12){arrow(g,p[0],p[1],q[0],q[1],{color:C.ink,w:2.4,head:11});text(g,'*v*',q[0]+6,q[1]-4,{size:17,max:w})}}
  zarra(g,p[0],p[1],s);const L=nice(w*.2/S);masstab(g,20,h-20,L*S,mas(L))});
 K.loop(cv,dt=>{if(K.still)return;ph+=dt*.42;cv.draw()});
 {let q=null;const e=cv.el;e.style.touchAction='pan-y';e.style.cursor='grab';e.addEventListener('pointerdown',v=>{q=[v.clientX,v.clientY];try{e.setPointerCapture(v.pointerId)}catch(x){}});e.addEventListener('pointermove',v=>{if(!q)return;yaw+=(v.clientX-q[0])*.008;pit=Math.max(-1.5,Math.min(1.5,pit+(v.clientY-q[1])*.008));q=[v.clientX,v.clientY];cv.draw()});for(const n of['pointerup','pointercancel'])e.addEventListener(n,()=>q=null)}
 let pl='w';K.seg('#v1-plot',[['w',"ω/ω₀","ω/ω₀"],['r','R(B)','R(B)']],'w',v=>{pl=v;p2.draw()});
 const p2=K.canvas($('#c1b'),(g,w,h)=>{const m=Z[k][1],al=c.a*pi/180;if(pl==='w'){const A=axes(g,w,h,{x:[3,10],y:[0,1.1],lx:1,xl:'*T*, eV',yl:'*ω*/*ω*_0 = 1/*γ*'});Z.forEach((q,i)=>{if(i!==k)line(g,fn(x=>1/P0.kin(10**x,q[1]).g,3,10,160,A.X,A.Y),{color:C.line,w:2})});line(g,[[A.l,A.Y(1)],[A.r,A.Y(1)]],{color:C.mut,w:1.4,dash:[6,5]});line(g,fn(x=>1/P0.kin(10**x,m).g,3,10,160,A.X,A.Y),{color:C.energy,w:2.8});text(g,t('klassik','classical'),A.r-6,A.Y(1)-7,{align:'right',size:14,color:C.mut});dot(g,A.X(lg(c.T*1e3)),A.Y(1/V.g),C.energy)}
  else{const R=x=>lg(P0.vint(c.T*1e3,m,Z[k][2],10**x,pi/2).R),y0=Math.floor(R(1)),A=axes(g,w,h,{x:[-4,1],y:[y0,y0+6],lx:1,lg:1,xl:'*B*, T',yl:'*R* ('+t('m, α = 90°','m, α = 90°')+')'});clip(g,A,()=>line(g,fn(R,-4,1,40,A.X,A.Y),{color:C.wave,w:2.8}));dot(g,A.X(lg(c.B)),A.Y(R(lg(c.B))),C.energy)}});
 function upd(){V=P0.vint(c.T*1e3,Z[k][1],Z[k][2],c.B,c.a*pi/180);if(c.a===90)V.h=0;K.out('#v1-out',[[it('γ'),V.g<1.0005?'1 + '+sci(V.g-1):G(V.g,5)],[t('Tezlik ','Speed ')+it('v'),tez(V.v)],[t('Siklotron çastota ','Cyclotron frequency ')+it('ω'),sci(V.w,4)+' s<sup>−1</sup>'],[t('Aylaniş davri ','Period ')+it('T')+'<sub>0</sub>',vaqt(V.T0)],[t('Radius ','Radius ')+it('R'),c.a?len(V.R):'0',1],[t('Qadam ','Pitch ')+it('h'),V.h?len(V.h):'0',1],[it('h/R')+' = 2π ctg '+it('α'),c.a?F(V.h/V.R,2):'∞']]);cv.draw();p2.draw()}K.onLang(upd);
})();

/* ===== 10.2. Kesişgan maydonlar ===== */
(function(){
 let fr='l',tau=0,T1,T2,B,tm=30,pl='y';
 const c=K.ctl('#v2-ctl',[{k:'e',uz:it('E/cB')+' nisbat',en:'Ratio '+it('E/cB'),min:0,max:1.5,step:.01,v:.4,u:''},{k:'v',uz:'Boşlanğiç tezlik '+it('v')+'<sub>0</sub> (öngga)',en:'Initial speed '+it('v')+'<sub>0</sub> (to the right)',min:-.95,max:.95,step:.01,v:0,u:[it('c'),it('c')].map(()=>'c')},{k:'B',uz:'Magnit maydon '+it('B'),en:'Magnetic field '+it('B'),min:.001,max:10,step:.001,v:.5,log:true,sig:3,sl:2,u:'T'}],()=>hisob());
 const z=K.tog('#v2-pre',[['p','Pozitron','Positron',true],['m','Elektron','Electron',true]],()=>{cv.draw();p2.draw()});
 const seg=K.seg('#v2-f',[['l','Laboratoriya','Laboratory'],['d','Dreyf sistemasi','Drift frame']],'l',v=>{fr=v;hisob()});
 K.btns('#v2-btn',[['Tinç holatdan','From rest',()=>{c.set({v:0});hisob()}],['v₀ = v_d','v₀ = v_d',()=>{if(c.e<=.95)c.set({v:c.e});hisob()}],['v₀ = −v_d','v₀ = −v_d',()=>{if(c.e<=.95)c.set({v:-c.e});hisob()}],['10.5-misol: 0,6','Example 10.5: 0.6',()=>{c.set({e:.6,v:0,B:.5});hisob()}],['E > cB','E > cB',()=>{c.set({e:1.2,v:0});hisob()}]]);
 {const b=$('#v2-btn').children;K.onLang(()=>{b[1].innerHTML='<i class="mm">v</i><sub>0</sub> = <i class="mm">v<sub>d</sub></i>';b[2].innerHTML='<i class="mm">v</i><sub>0</sub> = −<i class="mm">v<sub>d</sub></i>';b[4].innerHTML='<i class="mm">E</i> &gt; <i class="mm">cB</i>'})}
 function hisob(){tau=0;if(c.e>=1&&fr==='d'){fr='l';seg.set('l')}const e=c.e,gd=e<1?1/Math.sqrt(1-e*e):1;tm=e<1?Math.min(140,4.2*2*pi*gd*gd*gd*(1-e*c.v)*(1/Math.sqrt(1-c.v*c.v))/1):26;
  /* tm: taxminan 4 davr. γ′ = γ0 γd (1−e v0), davr′ = 2πγ′γd, lab davri × γd */
  const g0=1/Math.sqrt(1-c.v*c.v);if(e<1)tm=Math.min(150,4*2*pi*g0*gd*gd*gd*(1-e*c.v));
  const f=s=>P0.kesish(e,c.v,s,tm,1400).map(p=>fr==='l'?p:[gd*(p[0]-e*p[1]),gd*(p[1]-e*p[0]),p[2],(p[3]-e)/(1-e*p[3]),p[4]/gd/(1-e*p[3]),p[5]*gd*(1-e*p[3])]);T1=f(1);T2=f(-1);
  if(K.still)tau=1;upd()}
 const LX=()=>P0.me*P0.c/(P0.e*c.B);
 const cv=K.canvas($('#c2'),(g,w,h)=>{const L=[];if(z.p)L.push([T1,1]);if(z.m)L.push([T2,-1]);nuqtalar(g,0,0,w,h,w<600?52:74);
  /* maydonlar burçakda */const Ey=fr==='l'&&c.e>0;if(Ey){arrow(g,34,h-24,34,h-24-Math.max(26,Math.min(120,80*c.e)),{color:C.energy,w:3,head:12});text(g,'*E*',44,h-30,{color:C.energy,size:19})}text(g,fr==='l'?'*B*':"*B* ′",w-16,26,{color:C.wave,size:19,align:'right'});
  if(!L.length)return;let a=[1e9,-1e9,1e9,-1e9];for(const q of[T1,T2])for(const p of q){a=[Math.min(a[0],p[1]),Math.max(a[1],p[1]),Math.min(a[2],p[2]),Math.max(a[3],p[2])]}const S=Math.min((w-130)/Math.max(.3,a[1]-a[0]),(h-90)/Math.max(.3,a[3]-a[2]),260),X=x=>w/2+20+(x-(a[0]+a[1])/2)*S,Y=y=>h/2-6-(y-(a[2]+a[3])/2)*S;
  line(g,[[0,Y(0)],[w,Y(0)]],{w:1,color:C.mut,dash:[4,5]});
  for(const[q,s]of L){const cl=s>0?C.energy:C.wave;line(g,q.map(p=>[X(p[1]),Y(p[2])]),{color:cl,w:1.4,dash:[3,5]});const n=Math.min(q.length-1,Math.round(tau*(q.length-1)));if(n>0)line(g,q.slice(0,n+1).map(p=>[X(p[1]),Y(p[2])]),{color:cl,w:3.4});zarra(g,X(q[n][1]),Y(q[n][2]),s)}
  if(fr==='l'&&c.e>0&&c.e<1){const y=18;arrow(g,w/2-50,y,w/2+50,y,{color:C.ink,w:2.4,head:11});text(g,'*v*_d',w/2+58,y+6,{size:18})}
  const u=nice(w*.2/S*LX());masstab(g,w-30-u/LX()*S,h-18,u/LX()*S,mas(u))});
 K.loop(cv,dt=>{if(K.still)return;tau+=dt/9;if(tau>1.12)tau=0;cv.draw();if(pl)p2.draw()});
 K.seg('#v2-plot',[['y','Energiya γ(t)','Energy γ(t)'],['v','Tezlik','Speed']],'y',v=>{pl=v;p2.draw()});
 const p2=K.canvas($('#c2b'),(g,w,h)=>{if(!T1)return;const i=pl==='y'?q=>q[5]:q=>Math.hypot(q[3],q[4]),ta=T1[T1.length-1][0],tu=LX()/P0.c,mx=pl==='y'?Math.max(...T1.map(i),...T2.map(i)):1,un=birlik([[1e-15,'fs','fs'],[1e-12,'ps','ps'],[1e-9,'ns','ns'],[1e-6,'µs','µs']]),b=[[1e-15,'fs'],[1e-12,'ps'],[1e-9,'ns'],[1e-6,'µs']].reduce((a,q)=>ta*tu>=q[0]*2?q:a,[1e-15,'fs']),A=axes(g,w,h,{x:[0,ta*tu/b[0]],y:pl==='y'?[1-(mx-1)*.05-.002,1+(mx-1)*1.12+.01]:[0,1.08],xl:'*t*, '+b[1],yl:pl==='y'?'*γ*':'*v*/*c*',l:58});
  if(pl==='v')line(g,[[A.l,A.Y(1)],[A.r,A.Y(1)]],{color:C.mut,w:1.3,dash:[6,5]});const D=(q,cl,ds)=>{line(g,q.map(p=>[A.X(p[0]*tu/b[0]),A.Y(i(p))]),{color:cl,w:2.6,dash:ds});const n=Math.min(q.length-1,Math.round(tau*(q.length-1)));dot(g,A.X(q[n][0]*tu/b[0]),A.Y(i(q[n])),cl)};if(z.p)D(T1,C.energy);if(z.m)D(T2,C.wave,z.p?[7,6]:[])});
 function upd(){const e=c.e,gd=e<1?1/Math.sqrt(1-e*e):0,mx=Math.max(...T1.map(p=>Math.abs(p[2]))),gm=Math.max(...T1.map(p=>p[5]));K.out('#v2-out',[[t('Elektr maydon ','Electric field ')+it('E'),sci(e*P0.c*c.B)+' V/m'],e<1?[t('Dreyf tezligi ','Drift speed ')+it('E/B'),F(e,2)+' '+it('c'),1]:[t('Dreyf tezligi','Drift speed'),t('yöq: E ≥ cB','none: E ≥ cB'),1],e<1?[it('γ<sub>d</sub>'),F(gd,3)]:null,e<1?[t('Dreyf sistemasidagi maydon ','Field in the drift frame ')+it('B′'),G(c.B/gd,3)+' T']:[t('Magnit maydon yöqoladigan sistemada ','Where the magnetic field vanishes, ')+it('E′'),sci(P0.c*c.B*Math.sqrt(e*e-1))+' V/m'],[it('E')+t(' böylab eng katta siljiş',': greatest shift along the field'),mx>1e-6?len(mx*LX()):'0'],[t('Eng katta ','Greatest ')+it('γ'),(e>=1?t('çeksiz ösadi','grows without limit'):F(gm,3))]]);cv.draw();p2.draw()}
 K.onLang(()=>T1?upd():hisob());
})();

/* ===== 10.3. Mass-spektrometr ===== */
(function(){
 const I=[['Neon','Neon',[[19.9924,'^{20}Ne',.905],[21.9914,'^{22}Ne',.0925]],[2,.15]],['Xlor','Chlorine',[[34.9689,'^{35}Cl',.758],[36.9659,'^{37}Cl',.242]],[2,.2]],['Uran','Uranium',[[235.0439,'^{235}U',.5],[238.0508,'^{238}U',.5]],[1,.2]]];let k=2,md='u',ph=0,pl='s',R;
 const c=K.ctl('#v3-ctl',[{k:'U',uz:'Tezlatuvçi kuçlaniş '+it('U'),en:'Accelerating voltage '+it('U'),min:.1,max:20,step:.01,v:1,log:true,sig:3,sl:2,u:'kV'},{k:'E',uz:'Filtrdagi elektr maydon '+it('E'),en:'Electric field in the filter '+it('E'),min:1,max:100,step:1,v:10,log:true,sig:3,sl:2,u:'kV/m'},{k:'B',uz:'Magnit maydon '+it('B'),en:'Magnetic field '+it('B'),min:.05,max:1.5,step:.001,v:.2,log:true,sig:3,sl:2,u:'T'},{k:'d',uz:'Tirqiş kengligi',en:'Slit width',min:.1,max:20,step:.1,v:1,log:true,sig:2,sl:2,u:'mm'}],()=>upd());
 K.seg('#v3-p',I.map((q,i)=>[i,q[0],q[1]]),2,v=>{k=v;c.set({U:I[k][3][0],B:I[k][3][1]});upd()});
 K.seg('#v3-md',[['u','Tezlatkiçning özi','Accelerator only'],['f','Tezlik filtri bilan','With a velocity filter']],'u',v=>{md=v;upd()});
 /* filtr: E va örş B maydon kesişgan, v = E/B; tezlatkiç faqat keng tezliklar dastasini beradi */
 const rad=m=>md==='u'?P0.Rspek(m*P0.u,c.U*1e3,c.B):P0.Rfilt(m*P0.u,c.E*1e3/c.B,c.B);
 const cv=K.canvas($('#c3'),(g,w,h)=>{const q=I[k][2],m0=Math.max(...R),y0=h-54,X0=w<600?w-34:w*.82,S=Math.min((X0-24)/(2*m0),(y0-40)/m0),Y=y0;nuqtalar(g,0,0,w,Y,w<600?52:70,1);
  g.fillStyle=C.pot;g.fillRect(0,Y,X0-5,10);g.fillRect(X0+5,Y,w-X0,10);
  /* tezlatkiç yoki filtr */g.fillStyle=C.energy;g.fillRect(X0-20,Y+38,40,5);if(md==='u'){g.fillStyle=C.wave;g.fillRect(X0-20,Y+16,14,5);g.fillRect(X0+6,Y+16,14,5)}else{g.fillRect(X0-20,Y+14,5,20);g.fillStyle=C.wave;g.fillRect(X0+15,Y+14,5,20)}text(g,md==='u'?'*U*':'*v* = *E*/*B*',X0-28,Y+36,{size:16,align:'right'});
  line(g,[[X0,Y+36],[X0,Y]],{color:C.ink,w:2});
  const cl=[C.energy,C.green];q.forEach((p,i)=>{const r=R[i]*S;g.beginPath();g.arc(X0-r,Y,r,0,-pi,true);g.strokeStyle=cl[i];g.lineWidth=2.6;g.stroke();
   const x=X0-2*r;for(let j=0;j<4;j++){const f=((ph*(R[0]/R[i])*.6+j/4)%1);if(K.still&&j!==1)continue;const a=f*pi;zarra(g,X0-r+r*cos(a),Y-r*sin(a),1,6)}
   text(g,p[1],x+(i?-8:10),Y-(i?14:14)-(2*Math.abs(R[1]-R[0])*S<46&&i?0:0),{size:17,color:cl[i],align:i?'right':'left',max:w})});
  line(g,[[X0,Y],[X0-R[1]*S,Y]],{w:1,color:C.mut,dash:[4,4]});text(g,'*R*',X0-R[1]*S*.5,Y-8,{size:17,align:'center'});text(g,'*B*',w-16,26,{color:C.wave,size:19,align:'right'});const u=nice(m0*.5);masstab(g,20,28,u*S,mas(u))});
 K.loop(cv,dt=>{if(K.still)return;ph+=dt;cv.draw()});
 K.seg('#v3-plot',[['s','Detektor signali','Detector signal'],['m','R(m)','R(m)']],'s',v=>{pl=v;p2.draw()});
 const p2=K.canvas($('#c3b'),(g,w,h)=>{const q=I[k][2],d=c.d*1e-3,x=R.map(r=>2*r);if(pl==='s'){const D=x[1]-x[0],W=Math.max(D*1.1,d*1.6),a=(x[0]+x[1])/2,sg=x=>Math.max(0,1-Math.abs(x)/d),f=u=>{let s=0;q.forEach((p,i)=>s+=p[2]*sg(u/1e3-x[i]));return s},A=axes(g,w,h,{x:[(a-W)*1e3,(a+W)*1e3],y:[0,1.12],l:16,xl:t('kirişdan masofa, mm','distance from the entrance, mm')}),mx=Math.max(...q.map((p,i)=>f(x[i]*1e3)));
    q.forEach((p,i)=>line(g,fn(u=>p[2]*sg(u/1e3-x[i])/mx,(a-W)*1e3,(a+W)*1e3,600,A.X,A.Y),{color:[C.energy,C.green][i],w:1.6,dash:[5,4]}));line(g,fn(u=>f(u)/mx,(a-W)*1e3,(a+W)*1e3,600,A.X,A.Y),{color:C.ink,w:2.6});q.forEach((p,i)=>text(g,p[1],A.X(x[i]*1e3),A.Y(p[2]/mx)-8,{align:'center',size:16,color:[C.energy,C.green][i],max:w}))}
  else{const m1=q[1][0]*1.25,A=axes(g,w,h,{x:[0,m1],y:[0,Math.max(...R)*1.35*100],xl:t('*m*, m.a.b.','*m*, u'),yl:'*R*, '+t('sm','cm')});line(g,fn(m=>rad(m)*100,0,m1,160,A.X,A.Y),{color:C.wave,w:2.8});q.forEach((p,i)=>dot(g,A.X(p[0]),A.Y(R[i]*100),[C.energy,C.green][i]));text(g,md==='u'?'*R* ∝ √*m*':'*R* ∝ *m*',A.l+16,A.t+22,{size:18})}});
 function upd(){const q=I[k][2];c.show('U',md==='u');c.show('E',md==='f');R=q.map(p=>rad(p[0]));const D=2*(R[1]-R[0]),L=i=>q[i][1].replace(/\^\{(\d+)\}/,'<sup>$1</sup>'),ok=D>c.d*1e-3;
  K.out('#v3-out',[...[0,1].map(i=>[it('R')+' ('+L(i)+')',len(R[i])]),[t('Ion tezligi ','Ion speed ')+'('+L(0)+')',tez(md==='u'?Math.sqrt(2*P0.e*c.U*1e3/(q[0][0]*P0.u)):c.E*1e3/c.B)],[t('Dastalar orasi 2Δ','Gap between the beams 2Δ')+it('R'),len(D),1],[t('Ikki izotop','The two isotopes'),D>2*c.d*1e-3?t('töliq ajraladi','fully separated'):ok?t('qisman ajraladi','partly separated'):t('qöşilib ketadi','merge'),1]]);cv.draw();p2.draw()}K.onLang(upd);
})();

/* ===== Masalalar ===== */
const aylana=(g,w,h,L)=>{/* L: [R, rang, nom] umumiy masştabda aylanalar */const m=Math.max(...L.map(q=>q[0])),S=Math.min(w*.44,h*.4)/m;L.forEach(q=>{g.beginPath();g.arc(w/2,h/2-6,q[0]*S,0,7);g.strokeStyle=q[1];g.lineWidth=2.8;g.stroke()});return S};
/* 10.2-misol */
(function(){
 const c=K.ctl('#p1-ctl',[{k:'T',uz:'Energiya '+it('T'),en:'Energy '+it('T'),min:.1,max:1e4,step:.1,v:10,log:true,sig:4,sl:2,u:'keV'},{k:'B',uz:'Maydon '+it('B'),en:'Field '+it('B'),min:1e-4,max:1,step:.0001,v:.01,log:true,sig:3,sl:2,u:'T'},{k:'a',uz:'Burçak '+it('α'),en:'Angle '+it('α'),min:1,max:89,step:1,v:30,u:'°'}],()=>upd());let V;
 K.btns('#p1-pre',[['Kitobdagi qiymatlar','Values from the book',()=>{c.set({T:10,B:.01,a:30});upd()}]]);
 const cv=K.canvas($('#p1-c'),(g,w,h)=>{const n=2,S=Math.min((w-60)/(n*V.h),(h-120)/(2*V.R)),y=h/2-8,x0=(w-n*V.h*S)/2,X=f=>x0+f*V.h*S,Yy=f=>y-V.R*S*cos(f*2*pi);line(g,[[8,y],[w-12,y]],{w:1,color:C.mut,dash:[5,5]});arrow(g,w-80,26,w-20,26,{color:C.wave,w:2.4});text(g,'*B*',w-96,32,{color:C.wave,size:18,align:'right'});line(g,fn(f=>f,0,n,300,X,()=>0).map((p,i)=>[p[0],Yy(i/300*n)]),{color:C.wave,w:3});
  line(g,[[X(0),y],[X(0),y-V.R*S]],{w:2});text(g,`*R* = ${lenT(V.R)}`,X(0)+14,y-V.R*S-12,{size:16,max:w});const yb=y+V.R*S+22;arrow(g,X(1),yb,X(0),yb,{color:C.ink,w:1.6,head:9});arrow(g,X(0),yb,X(1),yb,{color:C.ink,w:1.6,head:9});text(g,`*h* = ${lenT(V.h)}`,X(.5),yb+24,{size:16,align:'center',max:w});zarra(g,X(0),y-V.R*S,-1)});
 function upd(){V=P0.vint(c.T*1e3,P0.me,-1,c.B,c.a*pi/180);K.out('#p1-out',[[it('γ'),F(V.g,4)],[it('β'),F(V.b,4)],[it('ω'),sci(V.w,4)+' s<sup>−1</sup>'],[it('T')+'<sub>0</sub>',vaqt(V.T0),1],[it('R'),len(V.R),1],[it('h'),len(V.h),1]]);cv.draw()}K.onLang(upd);
})();
/* 10.1 */
(function(){
 const c=K.ctl('#p2-ctl',[{k:'T',uz:'Energiya '+it('T'),en:'Energy '+it('T'),min:.01,max:1e4,step:.01,v:1,log:true,sig:4,sl:2,u:'keV'},{k:'B',uz:'Maydon '+it('B'),en:'Field '+it('B'),min:.01,max:1e3,step:.01,v:1,log:true,sig:3,sl:2,u:'mT'}],()=>upd());let V;
 K.btns('#p2-pre',[['Kitobdagi qiymatlar','Values from the book',()=>{c.set({T:1,B:1});upd()}],['Kineskop, 25 keV','TV tube, 25 keV',()=>{c.set({T:25,B:5});upd()}]]);
 const cv=K.canvas($('#p2-c'),(g,w,h)=>{nuqtalar(g,0,0,w,h,56);const S=aylana(g,w,h,[[V.R,C.wave]]),cx=w/2,cy=h/2-6;line(g,[[cx,cy],[cx+V.R*S,cy]],{w:2});text(g,`*R* = ${lenT(V.R)}`,cx+V.R*S/2,cy-9,{align:'center',size:17,max:w});zarra(g,cx+V.R*S,cy,-1);arrow(g,cx+V.R*S,cy-10,cx+V.R*S,cy-62,{color:C.ink,w:2.4});text(g,'*v*',cx+V.R*S+8,cy-44,{size:17,max:w});text(g,'*B*',16,24,{color:C.wave,size:18})});
 function upd(){V=P0.vint(c.T*1e3,P0.me,-1,c.B*1e-3,pi/2);K.out('#p2-out',[[it('pc')+' = √('+it('T')+'('+it('T')+' + 2'+it('mc')+'²))',en(V.pc)],[t('Tezlik ','Speed ')+it('v'),tez(V.v)],[t('Radius ','Radius ')+it('R'),len(V.R),1],[t('Davr ','Period ')+it('T')+'<sub>0</sub>',vaqt(V.T0),1]]);cv.draw()}K.onLang(upd);
})();
/* 10.2 */
(function(){
 const c=K.ctl('#p3-ctl',[{k:'B',uz:'Maydon '+it('B'),en:'Field '+it('B'),min:.001,max:20,step:.001,v:1,log:true,sig:3,sl:2,u:'T'},{k:'T',uz:'Energiya '+it('T'),en:'Energy '+it('T'),min:.001,max:100,step:.001,v:1,log:true,sig:3,sl:2,u:'MeV'}],()=>upd());let V;
 K.btns('#p3-pre',[['Kitobdagi qiymatlar','Values from the book',()=>{c.set({B:1,T:1});upd()}],['Tibbiy MRT, 1,5 T','Hospital MRI, 1.5 T',()=>{c.set({B:1.5,T:.001});upd()}]]);
 const cv=K.canvas($('#p3-c'),(g,w,h)=>{const f0=V.w0/2/pi/1e9,A=axes(g,w,h,{x:[-3,2],y:[0,f0*1.15],lx:1,xl:'*T*, MeV',yl:'*f*, GHz',l:54});line(g,[[A.l,A.Y(f0)],[A.r,A.Y(f0)]],{color:C.mut,w:1.4,dash:[6,5]});text(g,t('klassik','classical'),A.r-6,A.Y(f0)-7,{align:'right',size:14,color:C.mut});line(g,fn(x=>f0/P0.kin(10**x*1e6,P0.me).g,-3,2,160,A.X,A.Y),{color:C.energy,w:2.8});dot(g,A.X(lg(c.T)),A.Y(f0/V.g),C.energy)});
 function upd(){V=P0.vint(c.T*1e6,P0.me,-1,c.B,pi/2);K.out('#p3-out',[[it('ω')+'<sub>0</sub> = '+it('eB/m'),sci(V.w0,3)+' s<sup>−1</sup>',1],[it('f')+'<sub>0</sub>',G(V.w0/2/pi/1e9,3)+' GHz'],[it('γ'),F(V.g,3)],[it('ω')+' = '+it('ω')+'<sub>0</sub>/'+it('γ'),sci(V.w,3)+' s<sup>−1</sup>',1]]);cv.draw()}K.onLang(upd);
})();
/* 10.3 */
(function(){
 const c=K.ctl('#p4-ctl',[{k:'E',uz:'Elektr maydon '+it('E'),en:'Electric field '+it('E'),min:1e3,max:1e6,step:1,v:2e4,log:true,sig:3,sl:2,u:'V/m'},{k:'v',uz:'Ion tezligi '+it('v'),en:'Ion speed '+it('v'),min:1e5,max:1e7,step:1,v:1e6,log:true,sig:3,sl:2,u:'m/s'},{k:'B',uz:'Siz qöygan maydon '+it('B'),en:'The field you set '+it('B'),min:0,max:60,step:.1,v:14,u:'mT'}],()=>upd());
 K.btns('#p4-pre',[['Kitobdagi qiymatlar','Values from the book',()=>{c.set({E:2e4,v:1e6});upd()}],['Muvozanatga keltiriş','Balance the forces',()=>{c.set({B:c.E/c.v*1e3});upd()}]]);const L=.1,q=P0.e/P0.mp;
 const og=(v,x)=>{const T=x/v;return q*(c.E-v*c.B*1e-3)*T*T/2};/* kiçik oğiş yaqinlaşişi */
 const cv=K.canvas($('#p4-c'),(g,w,h)=>{const a=26,b=w-46,X=x=>a+(b-a)*x/L,m=h/2,H=h*.3,S=H/.02;g.fillStyle=C.energy;g.fillRect(a,m+H,b-a,8);g.fillStyle=C.wave;g.fillRect(a,m-H-8,b-a,8);text(g,'+',a-16,m+H+8,{size:20,color:C.energy});text(g,'−',a-16,m-H,{size:20,color:C.wave});nuqtalar(g,a,m-H,b,m+H,56);
  g.fillStyle=C.ink;g.fillRect(b+6,0,6,m-10);g.fillRect(b+6,m+10,6,h-m-10);
  for(const[k,cl,wd]of[[.7,C.potl,1.8],[1.4,C.potl,1.8],[1,C.energy,3.2]]){const p=[];let hit=0;for(let i=0;i<=80;i++){const x=L*i/80,y=og(c.v*k,x);if(Math.abs(y*S)>H){hit=1;p.push([X(x),m-Math.sign(y)*H]);break}p.push([X(x),m-y*S])}const e=p[p.length-1];if(!hit&&Math.abs(e[1]-m)<9)p.push([w,e[1]]);line(g,p,{color:cl,w:wd});if(k!==1&&p.length>8)text(g,(k<1?'0,7':'1,4').replace(',',t(',','.'))+'*v*',p[p.length>>1][0],p[p.length>>1][1]-7,{size:14,color:C.mut,align:'center'})}zarra(g,X(0),m,1)});
 function upd(){const B=c.E/c.v,y=og(c.v,L);K.out('#p4-out',[[t('Kerakli maydon ','Required field ')+it('B = E/v'),(B>=1?G(B,3)+' T':G(B*1e3,3)+' mT'),1],[t('Elektr kuç ','Electric force ')+it('eE'),sci(P0.e*c.E)+' N'],[t('Magnit kuç ','Magnetic force ')+it('evB'),sci(P0.e*c.v*c.B*1e-3)+' N'],[t('Zarra','The particle'),Math.abs(y)<8e-4?t('teşikdan ötadi','passes through the hole'):y>0?t('elektr kuç tomonga oğadi','is pulled by the electric force'):t('magnit kuç tomonga oğadi','is pulled by the magnetic force'),1]]);cv.draw()}K.onLang(upd);
})();
/* 10.4 */
(function(){
 const c=K.ctl('#p5-ctl',[{k:'T',uz:'Proton energiyasi',en:'Proton energy',min:.01,max:100,step:.01,v:7,log:true,sig:3,sl:2,u:'TeV'},{k:'R',uz:'Egrilik radiusi '+it('R'),en:'Radius of curvature '+it('R'),min:.1,max:20,step:.001,v:2.804,log:true,sig:4,sl:3,u:'km'}],()=>upd());let B;
 K.btns('#p5-pre',[['Kitobdagi qiymatlar','Values from the book',()=>{c.set({T:7,R:2.804});upd()}],['Tevatron','Tevatron',()=>{c.set({T:.98,R:.754});upd()}],['FCC loyihasi','FCC design',()=>{c.set({T:50,R:10.4});upd()}]]);
 const pc=T=>Math.sqrt((T*1e12)**2-P0.mc2(P0.mp)**2);
 const cv=K.canvas($('#p5-c'),(g,w,h)=>{const A=axes(g,w,h,{x:[0,20],y:[0,20],xl:'*R*, '+t('km','km'),yl:'*B*, T'});for(const[b,u,e]of[[2,'temir özakli magnitlar çegarasi','limit of iron-core magnets'],[8.33,'LHC magniti','LHC magnet']]){line(g,[[A.l,A.Y(b)],[A.r,A.Y(b)]],{color:C.mut,w:1.3,dash:[6,5]});text(g,t(u,e),A.r-4,A.Y(b)-7,{align:'right',size:14,color:C.mut})}clip(g,A,()=>line(g,fn(R=>Math.min(99,P0.Bhalqa(pc(c.T),R*1e3)),.05,20,300,A.X,A.Y),{color:C.wave,w:2.8}));if(B<=20.4)dot(g,A.X(c.R),A.Y(B),C.energy);else text(g,t('nuqta grafikdan taşqarida','the point is off the graph'),A.l+14,A.t+16,{size:15,color:C.energy})});
 function upd(){B=P0.Bhalqa(pc(c.T),c.R*1e3);K.out('#p5-out',[[t('Impuls ','Momentum ')+it('pc'),G(pc(c.T)/1e12,3)+' TeV'],[it('γ'),sci(c.T*1e12/P0.mc2(P0.mp),2)],[t('Kerakli maydon ','Required field ')+it('B = p/eR'),(B>=.1?G(B,3)+' T':G(B*1e3,3)+' mT'),1],[t('Yer maydonidan','Compared with the Earth’s field'),sci(B/5e-5,1)+t(' marta kuçli',' times stronger')]]);cv.draw()}K.onLang(upd);
})();
/* 10.7 */
(function(){
 const c=K.ctl('#p6-ctl',[{k:'a',uz:'Birinçi massa',en:'First mass',min:1,max:250,step:.01,v:235,u:['m.a.b.','u']},{k:'b',uz:'Ikkinçi massa',en:'Second mass',min:1,max:250,step:.01,v:238,u:['m.a.b.','u']},{k:'U',uz:'Kuçlaniş '+it('U'),en:'Voltage '+it('U'),min:.1,max:50,step:.01,v:1,log:true,sig:3,sl:2,u:'kV'},{k:'B',uz:'Maydon '+it('B'),en:'Field '+it('B'),min:.01,max:2,step:.001,v:.2,log:true,sig:3,sl:2,u:'T'}],()=>upd());let r;
 K.btns('#p6-pre',[['Kitobdagi qiymatlar','Values from the book',()=>{c.set({a:235,b:238,U:1,B:.2});upd()}],['Uglerod 12 va 14','Carbon 12 and 14',()=>{c.set({a:12,b:14.003,U:1,B:.2});upd()}]]);
 const cv=K.canvas($('#p6-c'),(g,w,h)=>{const m=Math.max(...r),y=h-46,S=Math.min((w-50)/(2*m),(y-26)/m),x0=(w+2*m*S)/2;nuqtalar(g,0,0,w,y,56,1);line(g,[[8,y],[w-8,y]],{w:2,color:C.potl});r.forEach((q,i)=>{const cl=[C.energy,C.green][i];g.beginPath();g.arc(x0-q*S,y,q*S,0,-pi,true);g.strokeStyle=cl;g.lineWidth=2.6;g.stroke();dot(g,x0-2*q*S,y,cl,5)});zarra(g,x0,y,1);const d=2*Math.abs(r[1]-r[0]);text(g,t('dastalar orasi: ','gap between the beams: ')+lenT(d||1e-12),x0-2*Math.min(...r)*S-4,y+28,{size:16,max:w})});
 function upd(){r=[c.a,c.b].map(m=>P0.Rspek(m*P0.u,c.U*1e3,c.B));const d=2*Math.abs(r[1]-r[0]);K.out('#p6-out',[[it('R')+'<sub>1</sub>',len(r[0])],[it('R')+'<sub>2</sub>',len(r[1])],[t('Dastalar orasi','Gap between the beams'),d?len(d):'0',1],[t('Nisbiy farq ','Relative difference ')+'Δ'+it('m/m'),F(Math.abs(c.b/c.a-1)*100,2)+' %']]);cv.draw()}K.onLang(upd);
})();
})();
