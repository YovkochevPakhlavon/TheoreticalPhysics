/* 6-mavzu, ikkinçi qatlam: aniq modellar va masalalar */
(function(){
const {$,t,F,G,C,text,line,dot,axes,fn,clip,arrow,it}=K,{sin,cos,sqrt,PI:pi,abs,hypot:hyp,min,max}=Math,S=MX.SIS,g0=MX.g0,RAD=pi/180;
const sub=(a,b)=>it(a)+'<sub>'+b+'</sub>',J=(x,n=3)=>(abs(x)<5e-4?'0':G(x,n))+' J';

/* ===== 6.1. Tört sistema ===== */
(function(){
 let sis='may',y,y0,tt=0,yur=true,tut=false,pl='e',E0=0;const H={t:[],T:[],U:[],L:[],E:[],q:[],q2:[]},iz=Chaqnash.iz(.07,40);
 const P=[{k:'m',uz:'Massa '+it('m'),en:'Mass '+it('m'),min:.1,max:5,step:.1,v:1,u:'kg',s:['may','par']},{k:'m1',uz:'Massa '+sub('m',1),en:'Mass '+sub('m',1),min:.1,max:5,step:.1,v:1,u:'kg',s:['nar','ara']},{k:'m2',uz:'Massa '+sub('m',2),en:'Mass '+sub('m',2),min:.1,max:5,step:.1,v:1,u:'kg',s:['nar','ara']},{k:'l',uz:'Uzunlik '+it('l'),en:'Length '+it('l'),min:.5,max:2,step:.05,v:1.5,u:'m',s:['may','nar','ara']},{k:'k',uz:'Parabola koeffitsiyenti '+it('k'),en:'Parabola coefficient '+it('k'),min:.1,max:2,step:.05,v:.6,u:'m⁻¹',s:['par']},{k:'u',uz:'Ipni tortiş tezligi −'+it('l̇'),en:'Speed of pulling in −'+it('l̇'),min:-.3,max:.3,step:.01,v:0,u:'m/s',s:['may']},{k:'a',uz:'Boşlanğiç burçak '+sub('φ',0),en:'Initial angle '+sub('φ',0),min:-170,max:170,step:1,v:40,u:'°',s:['may','nar','ara']},{k:'x',uz:'Boşlanğiç joy '+sub('x',0),en:'Initial position '+sub('x',0),min:-1.5,max:1.5,step:.01,v:1.1,u:'m',s:['par']},{k:'f',uz:'Çaqnaşlar',en:'Flashes',min:4,max:40,step:1,v:14,u:['marta/s','per s'],s:['may','nar','par','ara']}];
 const c=K.ctl('#v1-ctl',P,k=>{if(k==='f'){iz.T=1/c.f;return}bosh()});
 const pr=()=>({m:c.m,m1:c.m1,m2:c.m2,l:c.l,k:c.k,u:c.u,lmin:.35*c.l,lmax:2.2});
 const kor=()=>{for(const q of P)c.show(q.k,q.s.includes(sis));for(const s of['may','nar','par','ara'])$('#v1-f-'+s).hidden=s!==sis};
 function bosh(){const a=c.a*RAD;y=sis==='par'?[c.x,0]:sis==='ara'?[-c.m1/(c.m1+c.m2)*c.l*sin(a),0,a,0]:[sis==='nar'&&abs(a)<.02?.02:a,0];tt=0;for(const k in H)H[k]=[];iz.toza();yoz();const e=S[sis].E(pr(),0,y);E0=e.T+e.U;if(K.still){for(let i=0;i<400;i++)qad(.02);}out();cv.draw();p2.draw()}
 function yoz(){const e=S[sis].E(pr(),tt,y);H.t.push(tt);H.T.push(e.T);H.U.push(e.U);H.L.push(e.T-e.U);H.E.push(e.T+e.U);H.q.push(sis==='par'?y[0]:sis==='ara'?y[0]:y[0]/RAD);H.q2.push(sis==='ara'?y[2]/RAD:0);if(H.t.length>1400)for(const k in H)H[k].shift()}
 function qad(d){y=MX.yur(S[sis].f(pr()),tt,y,d,.004);tt+=d;yoz();iz.qosh(tt,S[sis].nuq(pr(),tt,y))}
 K.seg('#v1-s',[['may','Mayatnik','Pendulum'],['nar','Sterjen','Rod'],['par','Parabola','Parabola'],['ara','Arava va yuk','Trolley and load']],'may',v=>{sis=v;c.set({a:v==='nar'?25:v==='ara'?60:40});kor();bosh()});
 K.btns('#v1-btn',[['Pauza','Pause',()=>{yur=!yur}],['Boşidan','Start again',bosh]]);
 let V={S:100,ox:0,oy:0};
 const cv=K.canvas($('#c1'),(g,w,h)=>{const p=pr(),l=c.l;let Q;if(sis==='may')Q={S:min(w/4.6,(h-40)/(c.u<0?2.35:max(l,abs(c.a)>90?2*l:l)+.35)),ox:w/2,oy:c.u<0||abs(c.a)<=90?26:h/2};else if(sis==='nar')Q={S:min(w/4.4,(h-40)/(2*l+.2)),ox:w/2,oy:h/2};else if(sis==='par'){const M=max(.6,abs(c.x)*1.08);Q={S:min(w/(2*M+.7),(h-52)/(c.k*M*M+.25)),ox:w/2,oy:h-30}}else{const tp=abs(c.a)>90;Q={S:min(w/(2*l+1.6),(h-52)/(tp?2*l+.3:l+.35)),ox:w/2,oy:tp?h/2:30}}V=Q;
  const X=u=>Q.ox+u*Q.S,Y=u=>Q.oy-u*Q.S,R=.075*min(Q.S,170),r1=m=>R*(.72+.42*Math.cbrt(m));
  if(sis==='may')AS.tayanch(g,X(-.5),Y(0),X(.5),Y(0));
  if(sis==='nar'){const q=l*1.06;line(g,[[X(-q),Y(0)],[X(q),Y(0)]],{w:2,color:C.potl});line(g,[[X(0),Y(q)],[X(0),Y(-q)]],{w:2,color:C.potl})}
  if(sis==='par'){const M=(w/2-10)/Q.S;line(g,fn(x=>p.k*x*x,-M,M,120,X,Y),{w:2,color:C.potl})}
  if(sis==='ara')line(g,[[8,Y(0)],[w-8,Y(0)]],{w:2,color:C.potl});
  const el=sis==='nar'?[0,1]:[0,1],bol=(q,i)=>sis==='may'?(i===1?[c.m,'o']:null):sis==='par'?[c.m,'o']:sis==='nar'?(i===0?[c.m2,'y']:[c.m1,'o']):(i===0?[c.m2,'y']:[c.m1,'o']);
  iz.chiz(g,(q,a)=>{if(q.length>1)Chaqnash.chiz(g,X(q[0][0]),Y(q[0][1]),X(q[1][0]),Y(q[1][1]),.26*a,'w',1.3);q.forEach((n,i)=>{const b=bol(q,i);if(b)Chaqnash.top(g,X(n[0]),Y(n[1]),r1(b[0])*.92,b[1],.7*a)})});
  const q=S[sis].nuq(p,tt,y);if(q.length>1)line(g,[[X(q[0][0]),Y(q[0][1])],[X(q[1][0]),Y(q[1][1])]],{w:2.2,color:C.ink});q.forEach((n,i)=>{const b=bol(q,i);if(b)Chaqnash.top(g,X(n[0]),Y(n[1]),r1(b[0]),b[1])});
  if(sis==='nar'||sis==='ara'){const o=sis==='nar'?[c.m2,c.m1]:[c.m2,c.m1];q.forEach((n,i)=>text(g,'*m*_'+(i?1:2),X(n[0])+r1(o[i])+7,Y(n[1])-r1(o[i])-2,{size:16,max:w}))}
  if(sis==='ara'){const xm=X(0);line(g,[[xm,Y(0)-8],[xm,min(h-6,Y(-l*1.05))]],{w:1.2,color:C.mut,dash:[5,6]})}
  AS.masstab(g,16,h-14,Q.S)});
 const p2=K.canvas($('#c1b'),(g,w,h)=>{const o={W:8,l:52};if(pl==='e')AS.ozish(g,w,h,H.t,[{v:H.T,c:C.wave,n:'*T*'},{v:H.U,c:C.energy,n:'*U*'},{v:H.E,c:C.ink,n:'*E*',w:1.6}],{...o,yl:'J'});else if(pl==='l')AS.ozish(g,w,h,H.t,[{v:H.L,c:C.violet,n:'*L*'},{v:H.E,c:C.ink,n:'*E*',w:1.6}],{...o,yl:'J'});else AS.ozish(g,w,h,H.t,sis==='ara'?[{v:H.q2,c:C.wave,n:'*φ*'}]:[{v:H.q,c:C.wave,n:sis==='par'?'*x*':'*φ*'}],{...o,nol:1,yl:sis==='par'?'*x*, m':'*φ*, '+t('daraja','degrees')})});
 K.seg('#v1-plot',[['e','T, U, E','T, U, E'],['l','L, E','L, E'],['q','Koordinata','Coordinate']],'e',v=>{pl=v;p2.draw()});
 function out(){const p=pr(),e=S[sis].E(p,tt,y),E=e.T+e.U,q=sis==='may'?S.may.l(p,tt):0;K.out('#v1-out',[[t('Kinetik ','Kinetic ')+it('T'),J(e.T)],[t('Potensial ','Potential ')+it('U'),J(e.U)],[t('Lagranj funksiyasi ','Lagrangian ')+it('L = T − U'),J(e.T-e.U),1],[t('Energiya ','Energy ')+it('E = T + U'),J(E)+(abs(E-E0)<1e-3*max(1,abs(E0))?t(' (saqlanadi)',' (conserved)'):t(' (özgardi)',' (changed)'))],sis==='may'&&[t('Impuls ','Momentum ')+sub('p','φ'),G(abs(c.m*q*q*y[1])<5e-4?0:c.m*q*q*y[1],3)+' kg·m²/s'],sis==='may'&&c.u&&[t('Arqon uzunligi ','Rope length ')+it('l'),F(q,2)+' m'],sis==='ara'&&[sub('p','x')+t(' (saqlanadi)',' (conserved)'),(abs(S.ara.px(p,y))<1e-3?'0':G(S.ara.px(p,y),3))+' kg·m/s'],sis==='ara'&&[t('Kiçik tebraniş davri','Period of small oscillations'),F(2*pi/sqrt(g0/c.l*(1+c.m1/c.m2)),2)+' s'],[t('Siklik koordinata','Cyclic coordinate'),sis==='ara'?it('x'):t('yöq','none')]])}
 AS.sur(cv,()=>{const q=S[sis].nuq(pr(),tt,y),n=q[q.length-1];return[[V.ox+n[0]*V.S,V.oy-n[1]*V.S]]},(i,px,py)=>{tut=true;const X=(px-V.ox)/V.S,Y=(V.oy-py)/V.S;if(sis==='par')c.set({x:X});else if(sis==='may')c.set({a:Math.round(Math.atan2(X,-Y)/RAD)});else if(sis==='nar'){const u=max(-1,min(1,X/c.l));c.set({a:Math.round((y[0]>pi/2||y[0]<-pi/2?Math.sign(u)*180-Math.asin(u)/RAD:Math.asin(u)/RAD))})}else c.set({a:Math.round(Math.atan2(X-y[0],-Y)/RAD)});bosh()},()=>{tut=false});
 let s=0;K.loop(cv,dt=>{if(K.still||!yur||tut)return;qad(dt);cv.draw();s+=dt;if(s>.1){s=0;out();p2.draw()}});iz.T=1/c.f;kor();bosh();K.onLang(()=>{out();cv.draw();p2.draw()});
})();

/* ===== 6.2. Qöş mayatnik ===== */
(function(){
 let a,b,tt=0,tut=false,yur=true,ajr=0,pl='d';const iz=Chaqnash.iz(.045,44),H={t:[],d:[],a:[],b:[]};
 const c=K.ctl('#v2-ctl',[{k:'l1',uz:sub('l',1),en:sub('l',1),min:.3,max:1.5,step:.05,v:1,u:'m'},{k:'l2',uz:sub('l',2),en:sub('l',2),min:.3,max:1.5,step:.05,v:1,u:'m'},{k:'m1',uz:sub('m',1),en:sub('m',1),min:.1,max:5,step:.1,v:1,u:'kg'},{k:'m2',uz:sub('m',2),en:sub('m',2),min:.1,max:5,step:.1,v:1,u:'kg'},{k:'a1',uz:'Boşlanğiç '+sub('φ',1),en:'Initial '+sub('φ',1),min:-180,max:180,step:1,v:120,u:'°'},{k:'a2',uz:'Boşlanğiç '+sub('φ',2),en:'Initial '+sub('φ',2),min:-180,max:180,step:1,v:140,u:'°'},{k:'d',uz:'Boşlanğiç farq '+it('δ'),en:'Initial difference '+it('δ'),min:1e-6,max:5,step:1e-6,v:.1,log:true,sig:2,sl:1,u:'°'}],()=>bosh());
 const p=()=>({l1:c.l1,l2:c.l2,m1:c.m1,m2:c.m2}),far=()=>{const w=x=>abs(Math.atan2(sin(x),cos(x)));return hyp(w(a[0]-b[0]),w(a[2]-b[2]))/RAD};
 function yoz(){H.t.push(tt);H.d.push(Math.log10(max(1e-9,far())));H.a.push(a[2]/RAD);H.b.push(b[2]/RAD);if(H.t.length>4000)for(const k in H)H[k].shift()}
 function bosh(){a=[c.a1*RAD,0,c.a2*RAD,0];b=[(c.a1+c.d)*RAD,0,c.a2*RAD,0];tt=ajr=0;for(const k in H)H[k]=[];iz.toza();yoz();if(K.still)for(let i=0;i<500;i++)qad(.02);out();cv.draw();p2.draw()}
 function qad(d){const f=S.qos.f(p());a=MX.yur(f,0,a,d,.002);b=MX.yur(f,0,b,d,.002);tt+=d;yoz();if(!ajr&&far()>30)ajr=tt;iz.qosh(tt,[S.qos.nuq(p(),0,a),S.qos.nuq(p(),0,b)])}
 K.btns('#v2-btn',[['Pauza','Pause',()=>{yur=!yur}],['Katta oğiş','Large swing',()=>{c.set({a1:120,a2:140});bosh()}],['Kiçik oğiş','Small swing',()=>{c.set({a1:12,a2:-9});bosh()}],['Farqni 10 marta kamaytiriş','Make the difference 10 times smaller',()=>{c.set({d:c.d/10});bosh()}]]);
 let V={S:1};const cv=K.canvas($('#c2'),(g,w,h)=>{const L=c.l1+c.l2,Sx=min(w,h-20)/(2*L+.25),ox=w/2,oy=h/2;V={S:Sx,ox,oy};const X=u=>ox+u*Sx,Y=u=>oy-u*Sx,R=m=>max(4,.05*Sx*L*(.7+.35*Math.cbrt(m)));
  iz.chiz(g,(q,al)=>q.forEach((n,j)=>{const k=j?'y':'o',f=j?.55:.7;Chaqnash.chiz(g,X(n[0][0]),Y(n[0][1]),X(n[1][0]),Y(n[1][1]),.13*al,'w',1);Chaqnash.chiz(g,X(n[1][0]),Y(n[1][1]),X(n[2][0]),Y(n[2][1]),.16*al,'w',1);Chaqnash.top(g,X(n[2][0]),Y(n[2][1]),R(c.m2)*.8,k,f*al)}));
  [b,a].forEach((z,j)=>{const n=S.qos.nuq(p(),0,z),k=j?'o':'y';line(g,n.map(q=>[X(q[0]),Y(q[1])]),{w:2,color:j?C.ink:C.potl});Chaqnash.top(g,X(n[1][0]),Y(n[1][1]),R(c.m1)*.9,k);Chaqnash.top(g,X(n[2][0]),Y(n[2][1]),R(c.m2),k)});dot(g,ox,oy,C.potl,4);AS.masstab(g,16,h-14,Sx)});
 const p2=K.canvas($('#c2b'),(g,w,h)=>{if(pl==='d'){const n=H.t.length,W=max(12,H.t[n-1]),lo=Math.floor(Math.log10(c.d))-1,A=axes(g,w,h,{x:[0,W],y:[lo,3],lg:1,xl:'*t*, s',yl:t('farq, daraja','difference, degrees')});clip(g,A,()=>line(g,H.t.map((q,i)=>[A.X(q),A.Y(H.d[i])]),{color:C.violet,w:2.2}));line(g,[[A.l,A.Y(Math.log10(30))],[A.r,A.Y(Math.log10(30))]],{w:1.2,color:C.mut,dash:[5,5]});text(g,'30°',A.r-4,A.Y(Math.log10(30))-6,{align:'right',size:14,color:C.mut})}else AS.ozish(g,w,h,H.t,[{v:H.b,c:C.energy,n:'2'},{v:H.a,c:C.wave,n:'1'}],{W:12,yl:'*φ*_2, '+t('daraja','degrees'),l:56})});
 K.seg('#v2-plot',[['d','Farq','Difference'],['f','Ikkala burçak','Both angles']],'d',v=>{pl=v;p2.draw()});
 function out(){const e=S.qos.E(p(),0,a);K.out('#v2-out',[[t('Vaqt','Time'),F(tt,1)+' s'],[t('Hozirgi farq','Difference now'),(far()<1e-3?K.sci(far(),1):G(far(),2))+'°',1],[t('Farq 30° dan oşgan vaqt','Difference passed 30° at'),ajr?F(ajr,1)+' s':t('hali yöq','not yet'),1],[t('Energiya (1-mayatnik)','Energy (pendulum 1)'),J(e.T+e.U,4)]])}
 AS.sur(cv,()=>S.qos.nuq(p(),0,a).slice(1).map(n=>[V.ox+n[0]*V.S,V.oy-n[1]*V.S]),(i,x,y)=>{tut=true;const u=(x-V.ox)/V.S,v=(V.oy-y)/V.S;if(i===0)c.set({a1:Math.round(Math.atan2(u,-v)/RAD)});else{const q=c.a1*RAD;c.set({a2:Math.round(Math.atan2(u-c.l1*sin(q),-(v+c.l1*cos(q)))/RAD)})}bosh()},()=>{tut=false});
 let s=0;K.loop(cv,dt=>{if(K.still||!yur||tut)return;qad(dt);cv.draw();s+=dt;if(s>.12){s=0;out();p2.draw()}});bosh();K.onLang(()=>{out();cv.draw();p2.draw()});
})();

/* ===== 6.3. Aylanayotgan parabola ===== */
(function(){
 let y,f=0,tt=0,yur=true,lab=true,yaw=0,pl='u',uch=false;const RM=1.6,iz=Chaqnash.iz(.06,60),H={t:[],E:[],h:[]};
 const c=K.ctl('#v3-ctl',[{k:'k',uz:'Parabola koeffitsiyenti '+it('k'),en:'Parabola coefficient '+it('k'),min:.1,max:1,step:.01,v:.4,u:'m⁻¹'},{k:'w',uz:'Burçak tezlik '+it('ω'),en:'Angular velocity '+it('ω'),min:0,max:6,step:.01,v:2,u:'s⁻¹'},{k:'r',uz:'Boşlanğiç joy '+sub('r',0),en:'Initial position '+sub('r',0),min:0,max:1.5,step:.01,v:1,u:'m'}],()=>bosh()),m=1;
 const p=()=>({m,k:c.k,w:c.w}),wk=()=>sqrt(2*g0*c.k),Ue=r=>m*(g0*c.k-c.w*c.w/2)*r*r,qiy=()=>{const e=S.par.E(p(),0,y),T0=m/2*c.w**2*y[0]**2;return{E:e.T+e.U,h:e.T-2*T0+e.U,T2:e.T-T0,T0,U:e.U}};
 function yoz(){const q=qiy();H.t.push(tt);H.E.push(q.E);H.h.push(q.h);if(H.t.length>1200)for(const k in H)H[k].shift()}
 function bosh(){y=[c.r,0];f=tt=0;uch=false;for(const k in H)H[k]=[];iz.toza();yoz();if(K.still)for(let i=0;i<300;i++)qad(.02);out();cv.draw();p2.draw()}
 function qad(d){if(uch)return;const z=MX.yur(S.par.f(p()),0,y,d,.003);tt+=d;f+=c.w*d;if(abs(z[0])>RM){uch=true;y=[Math.sign(z[0])*RM,z[1]];out()}else y=z;yoz();iz.qosh(tt,[y[0],f])}
 K.seg('#v3-k',[['l','Laboratoriyadan','From the laboratory'],['s','Sim bilan birga','Rotating with the wire']],'l',v=>{lab=v==='l';cv.draw()});
 K.btns('#v3-btn',[['Pauza','Pause',()=>{yur=!yur}],['ω = ω_kr','ω = ω_cr',()=>{c.set({w:wk()});bosh()}],['Boşidan','Start again',bosh]]);{const b=$('#v3-btn').children[1];K.onLang(()=>{b.innerHTML=it('ω')+' = '+sub('ω',t('kr','cr'))})}
 const PIT=.42,cv=K.canvas($('#c3'),(g,w,h)=>{const zm=c.k*RM*RM,Sx=min((w-30)/(2*RM+.1),(h-60)/(zm+2*RM*sin(PIT)*.62+.1)),ox=w/2,oy=h-34-RM*sin(PIT)*Sx*.35,P=(r,a,z)=>[ox+r*cos(a)*Sx,oy-(z*cos(PIT)+r*sin(a)*sin(PIT))*Sx];
  const A=(lab?f:0)+yaw;line(g,[[ox,oy+16],[ox,oy-(zm+.12)*cos(PIT)*Sx]],{w:1.3,color:C.mut,dash:[5,5]});
  for(const r of[RM/2,RM]){const q=[];for(let i=0;i<=60;i++)q.push(P(r,i/60*2*pi,c.k*r*r));line(g,q,{w:1,color:C.line})}
  const sim=(a,cl,wd,al=1)=>{g.globalAlpha=al;const q=[];for(let i=-40;i<=40;i++){const r=RM*i/40;q.push(P(r,a,c.k*r*r))}line(g,q,{w:wd,color:cl});g.globalAlpha=1};
  iz.chiz(g,(q,al)=>{const n=P(q[0],(lab?q[1]:0)+yaw,c.k*q[0]*q[0]);Chaqnash.top(g,n[0],n[1],max(4,.05*Sx),'o',.75*al)});
  sim(A,C.ink,2.4);const n=P(y[0],A,c.k*y[0]*y[0]);Chaqnash.top(g,n[0],n[1],max(6,.075*Sx),'o');
  if(uch)text(g,t('munçoq simdan çiqib ketdi','the bead has left the wire'),w/2,22,{align:'center',size:16,color:C.wave})});
 {let q=null;const e=cv.el;e.style.cursor='grab';e.addEventListener('pointerdown',v=>{q=v.clientX;try{e.setPointerCapture(v.pointerId)}catch(x){}});e.addEventListener('pointermove',v=>{if(q===null)return;yaw+=(v.clientX-q)*.008;q=v.clientX;cv.draw()});for(const n of['pointerup','pointercancel'])e.addEventListener(n,()=>q=null)}
 const p2=K.canvas($('#c3b'),(g,w,h)=>{if(pl==='u'){const M=m*g0*c.k*RM*RM,A=axes(g,w,h,{x:[-RM,RM],y:[-M*1.05,M*1.1],xl:'*r*, m',yl:'J'});clip(g,A,()=>{line(g,fn(r=>m*g0*c.k*r*r,-RM,RM,80,A.X,A.Y),{color:C.potl,w:1.6,dash:[6,5]});line(g,fn(Ue,-RM,RM,80,A.X,A.Y),{color:C.energy,w:2.8});const q=qiy();line(g,[[A.l,A.Y(q.h)],[A.r,A.Y(q.h)]],{color:C.violet,w:1.6});dot(g,A.X(y[0]),A.Y(Ue(y[0])),C.wave)});text(g,'*U*',A.X(-RM*.8),A.Y(m*g0*c.k*(RM*.8)**2)-6,{size:16,color:C.potl,align:'left'});text(g,'*U*_{eff}',A.X(RM*.72),A.Y(Ue(RM*.72))+(Ue(1)>0?22:-10),{size:16,color:C.energy,max:w});text(g,'*h*',A.l+8,A.Y(qiy().h)-7,{size:16,color:C.violet})}else AS.ozish(g,w,h,H.t,[{v:H.E,c:C.wave,n:'*E*'},{v:H.h,c:C.violet,n:'*h*'}],{W:8,nol:1,yl:'J',l:52})});
 K.seg('#v3-plot',[['u','Uₑff(r)','Uₑff(r)'],['e','E va h','E and h']],'u',v=>{pl=v;p2.draw()});{const b=$('#v3-plot').children[0];K.onLang(()=>{b.innerHTML=sub('U','eff')+'('+it('r')+')'})}
 function out(){const q=qiy(),W=wk();K.out('#v3-out',[[t('Kritik tezlik ','Critical value ')+sub('ω',t('kr','cr'))+' = √(2'+it('gk')+')',F(W,2)+' s<sup>−1</sup>',1],[t('Tub nuqtasi ','The bottom '),abs(c.w-W)<.006?t('befarq muvozanat','neutral equilibrium'):c.w<W?t('turğun','stable'):t('noturğun','unstable'),1],[sub('T',2),J(q.T2)],[sub('T',0),J(q.T0)],[it('E')+' = '+sub('T',2)+' + '+sub('T',0)+' + '+it('U'),J(q.E)],[it('h')+' = '+sub('T',2)+' − '+sub('T',0)+' + '+it('U'),J(q.h)]])}
 let s=0;K.loop(cv,dt=>{if(K.still||!yur)return;qad(dt);cv.draw();s+=dt;if(s>.1){s=0;out();p2.draw()}});bosh();K.onLang(()=>{out();cv.draw();p2.draw()});
})();

/* ===== Masalalar ===== */
/* 6.1 (173) */
(function(){
 const c=K.ctl('#p1-ctl',[{k:'m',uz:'Har bir jism massasi '+it('m'),en:'Mass of each body '+it('m'),min:.1,max:10,step:.1,v:1,u:'kg'},{k:'k',uz:'Koeffitsiyent '+it('k'),en:'Coefficient '+it('k'),min:.5,max:100,step:.5,v:4,u:'N/m'},{k:'s',uz:'Boşlanğiç çözilişi '+sub('s',0),en:'Initial stretch '+sub('s',0),min:0,max:50,step:1,v:30,u:['sm','cm']},{k:'V',uz:'Umumiy tezlik '+it('V'),en:'Common velocity '+it('V'),min:-1,max:1,step:.05,v:.2,u:'m/s'}],()=>upd());let W;
 const cv=K.canvas($('#p1-c'),(g,w,h)=>{const s=c.s/100,Tm=max(3*2*pi/W,.5),q=(t,j)=>c.V*t+j*s/2*cos(W*t),m=max(s*.7,.05),lo=min(0,c.V*Tm)-m,hi=max(0,c.V*Tm)+m,A=axes(g,w,h,{x:[0,Tm],y:[lo,hi],xl:'*t*, s',yl:'*q*, m',l:52});line(g,fn(t=>c.V*t,0,Tm,2,A.X,A.Y),{color:C.potl,w:1.6,dash:[6,5]});for(const[j,cl,k]of[[-1,C.energy,'y'],[1,C.wave,'o']]){line(g,fn(t=>q(t,j),0,Tm,300,A.X,A.Y),{color:cl,w:2});g.globalCompositeOperation='lighter';for(let i=0;i<=36;i++)Chaqnash.top(g,A.X(Tm*i/36),A.Y(q(Tm*i/36,j)),5,k,.7);g.globalCompositeOperation='source-over';text(g,'*q*_'+(j<0?1:2),A.X(0)+8,Math.min(A.b-7,A.Y(q(0,j))+(j<0?22:-10)),{size:16,color:cl})}});
 function upd(){W=S.ikki.w(c.m,c.k);K.out('#p1-out',[[it('ω')+' = 2√('+it('k/m')+')',G(W,3)+' s<sup>−1</sup>',1],[t('Davr ','Period ')+it('T'),AS.vaqt(2*pi/W),1],[t('Har birining amplitudasi ','Amplitude of each ')+sub('s',0)+'/2',F(c.s/2,1)+t(' sm',' cm')],[t('Eng katta nisbiy tezlik','Greatest relative speed'),G(c.s/100*W,3)+' m/s'],[t('Prujina energiyasi ','Energy of the spring ')+it('ks')+'<sub>0</sub>²',J(c.k*(c.s/100)**2)]]);cv.draw()}upd();K.onLang(upd);
})();
/* 6.2 (175) */
(function(){
 const c=K.ctl('#p2-ctl',[{k:'l',uz:'Uzunlik '+it('l'),en:'Length '+it('l'),min:.1,max:70,step:.01,v:1,log:true,sig:3,sl:2,u:'m'},{k:'a',uz:'Amplituda '+sub('φ',0),en:'Amplitude '+sub('φ',0),min:1,max:175,step:1,v:60,u:'°'}],()=>upd());let P=[];
 K.btns('#p2-pre',[['Masaladagi: 1 m, 60°','As in the problem: 1 m, 60°',()=>{c.set({l:1,a:60});upd()}],['Fuko mayatnigi, 67 m','Foucault’s pendulum, 67 m',()=>{c.set({l:67,a:3});upd()}]]);
 const cv=K.canvas($('#p2-c'),(g,w,h)=>{const T0=2*pi*sqrt(c.l/g0),A=axes(g,w,h,{x:[0,3*T0],y:[-c.a*1.15,c.a*1.15],xl:'*t*, s',yl:'*φ*, '+t('daraja','degrees'),l:54});line(g,fn(t=>c.a*cos(2*pi*t/T0),0,3*T0,240,A.X,A.Y),{color:C.potl,w:1.7,dash:[6,5]});line(g,P.map(q=>[A.X(q[0]),A.Y(q[1])]),{color:C.wave,w:2.4});g.globalCompositeOperation='lighter';for(let i=0;i<P.length;i+=10)Chaqnash.top(g,A.X(P[i][0]),A.Y(P[i][1]),5,'o',.75);g.globalCompositeOperation='source-over'});
 function upd(){const T0=2*pi*sqrt(c.l/g0),T=MX.mayDavr(c.l,c.a*RAD);P=[];let y=[c.a*RAD,0],n=360,d=3*T0/n;for(let i=0;i<=n;i++){P.push([i*d,y[0]/RAD]);y=MX.yur(S.may.f({l:c.l,m:1}),0,y,d,T0/400)}K.out('#p2-out',[[t('Kiçik burçak formulasi ','Small-angle formula ')+sub('T',0),G(T0,4)+' s'],[t('Aniq davr ','Exact period ')+it('T'),G(T,4)+' s',1],[t('Farq','Difference'),'+'+F((T/T0-1)*100,(T/T0-1)<.01?3:1)+' %'],[t('Tubdagi tezlik','Speed at the bottom'),G(sqrt(2*g0*c.l*(1-cos(c.a*RAD))),3)+' m/s']]);cv.draw()}upd();K.onLang(upd);
})();
/* 6.3 (177) */
(function(){
 const c=K.ctl('#p3-ctl',[{k:'k',uz:'Koeffitsiyent '+it('k'),en:'Coefficient '+it('k'),min:.05,max:3,step:.01,v:.5,u:'m⁻¹'},{k:'x',uz:'Boşlanğiç joy '+sub('x',0),en:'Initial position '+sub('x',0),min:.05,max:2,step:.01,v:1,u:'m'}],()=>upd());let P=[],T=1;
 const cv=K.canvas($('#p3-c'),(g,w,h)=>{const M=c.x*1.18,Sx=min((w-40)/(2*M),(h-64)/(c.k*M*M+.02)),X=u=>w/2+u*Sx,Y=z=>h-36-z*Sx,L=(w/2-8)/Sx;line(g,fn(x=>c.k*x*x,-L,L,100,X,Y),{w:2,color:C.potl});g.globalCompositeOperation='lighter';for(const x of P)Chaqnash.top(g,X(x),Y(c.k*x*x)-6,8,'o',.8);g.globalCompositeOperation='source-over';text(g,'*x*_0',X(c.x),Y(c.k*c.x*c.x)-22,{align:'center',size:16,max:w});AS.masstab(g,14,h-10,Sx);text(g,t(`çaqnaşlar orasi ${F(T/24,3)} s`,`flash interval ${F(T/24,3)} s`),w-12,h-10,{align:'right',size:14,color:C.mut})});
 function upd(){const f=S.par.f({m:1,k:c.k});let y=[c.x,0],t0=0,d=1e-3/Math.sqrt(c.k+.1);while(y[0]>0){y=MX.rk4(f,0,y,d);t0+=d}t0+=y[0]/abs(y[1]);T=4*t0;P=[];y=[c.x,0];for(let i=0;i<=12;i++){P.push(y[0]);y=MX.yur(f,0,y,T/24,T/2000)}const w=sqrt(2*g0*c.k);K.out('#p3-out',[[t('Tubdagi tezlik ','Speed at the bottom ')+it('v = x')+'<sub>0</sub>√(2'+it('gk')+')',G(c.x*w,3)+' m/s',1],[t('Kiçik tebranişlar davri ','Period of small oscillations ')+'2π/√(2'+it('gk')+')',G(2*pi/w,3)+' s',1],[t('Şu amplitudadagi aniq davr','Exact period at this amplitude'),G(T,3)+' s'],[t('Tubdagi egrilik radiusi ','Radius of curvature at the bottom ')+'1/2'+it('k'),AS.len(1/(2*c.k))]]);cv.draw()}upd();K.onLang(upd);
})();
/* 6.4 (178) */
(function(){
 const c=K.ctl('#p4-ctl',[{k:'m1',uz:'Yuk '+sub('m',1),en:'Load '+sub('m',1),min:.1,max:20,step:.1,v:2,u:'kg'},{k:'m2',uz:'Arava '+sub('m',2),en:'Trolley '+sub('m',2),min:.1,max:20,step:.1,v:1,u:'kg'},{k:'l',uz:'Ip '+it('ℓ'),en:'String '+it('ℓ'),min:.2,max:5,step:.05,v:1,u:'m'},{k:'a',uz:'Oğiş '+sub('φ',0),en:'Tilt '+sub('φ',0),min:1,max:80,step:1,v:30,u:'°'}],()=>upd());let W;
 const cv=K.canvas($('#p4-c'),(g,w,h)=>{const M=c.m1+c.m2,a=c.a*RAD,xt=f=>-c.m1/M*c.l*sin(f),Sx=min((w-60)/(2*c.l*sin(a)+.25*c.l),(h-86)/(c.l*1.08)),X=u=>w/2+u*Sx,Y=u=>40-u*Sx;line(g,[[10,Y(0)],[w-10,Y(0)]],{w:2,color:C.potl});line(g,[[w/2,18],[w/2,h-26]],{w:1.2,color:C.mut,dash:[5,6]});
  let y=[xt(a),0,a,0];const f=S.ara.f({m1:c.m1,m2:c.m2,l:c.l}),T=2*pi/W,n=11,Q=[];let tp=0;const d=T/400;{let z=y,s=0;while(!(z[3]>=0&&s>d*3)&&s<3*T){z=MX.rk4(f,0,z,d);s+=d}tp=s}for(let i=0;i<=n;i++){Q.push([y[0],y[2]]);y=MX.yur(f,0,y,tp/n,d)}
  g.globalCompositeOperation='lighter';for(const[x,q]of Q){const u=x+c.l*sin(q),v=-c.l*cos(q);Chaqnash.chiz(g,X(x),Y(0),X(u),Y(v),.4,'w',1.3);Chaqnash.top(g,X(x),Y(0),7+2*Math.cbrt(c.m2),'y',.7);Chaqnash.top(g,X(u),Y(v),7+3*Math.cbrt(c.m1),'o',.8)}g.globalCompositeOperation='source-over';
  const x0=X(xt(a)),x1=X(-xt(a));if(x1-x0>26){arrow(g,x0,18,x1,18,{color:C.energy,w:1.8,head:8})}text(g,'Δ*x* = '+AS.toza(AS.len(2*c.m1*c.l*sin(a)/M)),max(x1,x0)+12,23,{size:15,color:C.energy,max:w});AS.masstab(g,14,h-10,Sx)});
 function upd(){W=sqrt(g0/c.l*(1+c.m1/c.m2));const M=c.m1+c.m2,T0=2*pi*sqrt(c.l/g0);K.out('#p4-out',[[it('ω'),G(W,3)+' s<sup>−1</sup>'],[t('Davr ','Period ')+it('T'),G(2*pi/W,3)+' s',1],[t('Arava mahkamlansa','With the trolley fixed'),G(T0,3)+' s'],[t('Arava siljişi ','Travel of the trolley ')+'Δ'+it('x'),AS.len(2*c.m1*c.l*sin(c.a*RAD)/M),1]]);cv.draw()}upd();K.onLang(upd);
})();
/* 6.5 Atvud */
(function(){
 const c=K.ctl('#p5-ctl',[{k:'m1',uz:'Yuk '+sub('m',1),en:'Load '+sub('m',1),min:.1,max:10,step:.05,v:1.2,u:'kg'},{k:'m2',uz:'Yuk '+sub('m',2),en:'Load '+sub('m',2),min:.1,max:10,step:.05,v:1,u:'kg'},{k:'M',uz:'Blok massasi '+it('M'),en:'Mass of the pulley '+it('M'),min:0,max:10,step:.05,v:.4,u:'kg'}],()=>upd());let a;
 const cv=K.canvas($('#p5-c'),(g,w,h)=>{const R=34,cx=w*.5,cy=50,top=cy+26,bot=h-24,H=bot-top-30,T=.1;g.beginPath();g.arc(cx,cy,R,0,7);g.fillStyle=C.pot;g.fill();g.lineWidth=3;g.strokeStyle=C.potl;g.stroke();const Lx=cx-R,Rx=cx+R,r=m=>8+7*Math.cbrt(m)/1.6;
  line(g,[[cx,0],[cx,cy]],{w:3,color:C.potl});dot(g,cx,cy,C.potl,4);const tx=Math.sqrt(2*1/max(.05,abs(a))),n=Math.min(40,Math.floor(tx/T)),Q=u=>u*H;/* 1 m yöl, çaqnaş 0,1 s */
  const s=Math.sign(a),y1=u=>s>=0?top+15+Q(u):bot-15-Q(u),y2=u=>s>=0?bot-15-Q(u):top+15+Q(u);line(g,[[Lx,cy],[Lx,y1(1)]],{w:1.5,color:C.potl});line(g,[[Rx,cy],[Rx,y2(1)]],{w:1.5,color:C.potl});g.globalCompositeOperation='lighter';for(let i=0;i<=(a?n:0);i++){const u=min(1,abs(a)*(i*T)**2/2);Chaqnash.top(g,Lx,y1(u),r(c.m1)*.8,'o',.7);Chaqnash.top(g,Rx,y2(u),r(c.m2)*.8,'y',.7)}g.globalCompositeOperation='source-over';
  text(g,'*m*_1',Lx-r(c.m1)-12,y1(0)+6,{align:'right',size:17,color:C.wave});text(g,'*m*_2',Rx+r(c.m2)+12,y2(0)+6,{size:17,color:C.energy});AS.masstab(g,14,h-10,H/1,60);if(!a)text(g,t('muvozanat','equilibrium'),w-12,h-10,{align:'right',size:15,color:C.mut});else text(g,t('çaqnaş har 0,1 s','a flash every 0.1 s'),w-12,h-10,{align:'right',size:14,color:C.mut})});
 function upd(){a=(c.m1-c.m2)*g0/(c.m1+c.m2+c.M/2);K.out('#p5-out',[[t('Tezlaniş ','Acceleration ')+it('ẍ'),(a?G(a,3):'0')+' m/s²',1],[sub('N',1),G(c.m1*(g0-a),3)+' N'],[sub('N',2),G(c.m2*(g0+a),3)+' N'],[t('1 m yölga ketgan vaqt','Time to cover 1 m'),a?AS.vaqt(sqrt(2/abs(a))):'∞']]);cv.draw()}upd();K.onLang(upd);
})();
})();
