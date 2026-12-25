/* 3-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F,G,C,text,line,arrow,dot}=K,{sin,cos,sqrt,PI:pi,abs,min,max,hypot:hyp,atan2}=Math,RAD=pi/180;

/* ===== 1-sahna: samolyot yöli ===== */
(function(){
 const T0=[69.24,41.3],J={ny:[[-73.78,40.64],'Nyu-York','New York'],to:[[139.8,35.6],'Tokio','Tokyo'],lo:[[-.12,51.5],'London','London'],vk:[[-123.2,49.2],'Vankuver','Vancouver'],si:[[103.99,1.36],'Singapur','Singapore']};let j='ny',B=J.ny[0],nom=()=>j?t(J[j][1],J[j][2]):t('tanlangan nuqta','the chosen point'),f=0;const st={yaw:0,pit:.6};
 const sg=K.seg('#q1-s',Object.entries(J).map(([k,v])=>[k,v[1],v[2]]),'ny',v=>{j=v;B=J[v][0];bosh()});
 /* xaritadagi töğri kesma: uzunligi ds²=R²(dθ²+sin²θ dφ²) dan */
 const tog=f=>[T0[0]+(B[0]-T0[0])*f,T0[1]+(B[1]-T0[1])*f],uzT=()=>{let s=0,p=YER.xyz(...tog(0));for(let i=1;i<=400;i++){const q=YER.xyz(...tog(i/400));s+=hyp(p[0]-q[0],p[1]-q[1],p[2]-q[2]);p=q}return s*YER.R};
 function bosh(){const m=YER.yoy(T0,B,.5);st.yaw=m[0]*RAD;st.pit=max(.15,min(1.2,m[1]*RAD*.8));f=0;ayt();cv.draw()}
 function ayt(){const a=YER.kat(T0,B)*YER.R,b=uzT();$('#q1-res').textContent=t(`Yoy böylab ${AS.son(Math.round(a/10)*10)} km, xaritadagi töğri çiziq böylab ${AS.son(Math.round(b/10)*10)} km`,`Along the arc ${AS.son(Math.round(a/10)*10)} km, along the straight line on the map ${AS.son(Math.round(b/10)*10)} km`);
  $('#q1-why').textContent=b-a>150?t(`Xaritada “egri” yöl ${AS.son(Math.round((b-a)/10)*10)} km qisqa. Sabab: yassi xarita şimolni çözib körsatadi. ${F(60,0)}-kenglikda bir gradus uzunlik ekvatordagidan ikki marta qisqa.`,`The “curved” route on the map is ${AS.son(Math.round((b-a)/10)*10)} km shorter. The reason: a flat map stretches the north. At latitude 60 one degree of longitude is half as long as on the equator.`):t('Bu yönalişda ikki yöl deyarli bir xil: farq kenglik özgarmay, uzoq şarqqa yoki ğarbga uçganda katta böladi.','In this direction the two routes are almost the same: the difference is large when you fly far east or west at the same latitude.')}
 let M={};const cv=K.canvas($('#q1'),(g,w,h)=>{const tor=w<700,mw=tor?w-16:min(w*.6,(h-30)*2),mh=mw/2,mx=tor?8:16,my=tor?8:(h-mh)/2,X=u=>mx+(u+180)/360*mw,Y=k=>my+(90-k)/180*mh,gr=tor?min(w*.4,(h-mh-34)/2):min((w-mw-60)/2,h/2-16),gx=tor?w/2:mx+mw+(w-mx-mw)/2,gy=tor?mh+14+gr+8:h/2;M={X,Y,mx,my,mw,mh};
  g.save();g.beginPath();g.rect(mx,my,mw,mh);g.clip();g.fillStyle='rgba(94,214,205,.06)';g.fillRect(mx,my,mw,mh);YER.xarita(g,X,Y,C.pot);for(let u=-180;u<=180;u+=30)line(g,[[X(u),my],[X(u),my+mh]],{w:.7,color:C.line});for(let k=-60;k<=60;k+=30)line(g,[[mx,Y(k)],[mx+mw,Y(k)]],{w:.7,color:C.line});
  const n=26,yo=i=>YER.yoy(T0,B,i/n),uz=(p,q)=>abs(p-q)>180;line(g,[[X(T0[0]),Y(T0[1])],[X(B[0]),Y(B[1])]],{w:2,color:C.energy,dash:[7,5]});g.globalCompositeOperation='lighter';for(let i=0;i<=n;i++){const p=yo(i);Chaqnash.top(g,X(p[0]),Y(p[1]),3.6,'o',.85)}g.restore();
  /* globus */const P=AS.kamera(st.yaw,st.pit,gr,gx,gy);g.beginPath();g.arc(gx,gy,gr,0,7);const a=g.createRadialGradient(gx-gr*.35,gy-gr*.35,gr*.1,gx,gy,gr);a.addColorStop(0,'rgba(94,214,205,.2)');a.addColorStop(1,'rgba(94,214,205,.04)');g.fillStyle=a;g.fill();YER.globus(g,P,gx,gy,gr,C.pot);g.strokeStyle=C.potl;g.lineWidth=1.2;g.beginPath();g.arc(gx,gy,gr,0,7);g.stroke();
  const tr=(q,m,o)=>{let p=[];for(let i=0;i<=m;i++){const z=P(...YER.xyz(...q(i/m)));if(z[2]>0)p.push(z);else{if(p.length>1)line(g,p,o);p=[]}}if(p.length>1)line(g,p,o)};for(let u=0;u<360;u+=30)tr(s=>[u,-90+180*s],40,{w:.7,color:C.line});for(let k=-60;k<=60;k+=30)tr(s=>[360*s,k],72,{w:.7,color:C.line});
  tr(tog,120,{w:2,color:C.energy,dash:[7,5]});g.save();g.globalCompositeOperation='lighter';for(let i=0;i<=n;i++){const z=P(...YER.xyz(...yo(i)));if(z[2]>0)Chaqnash.top(g,z[0],z[1],3.8,'o',.85)}g.restore();
  for(const[p,s]of[[T0,t('Toşkent','Tashkent')],[B,nom()]]){dot(g,X(p[0]),Y(p[1]),C.ink,5);text(g,s,X(p[0]),Y(p[1])+20,{size:14,align:'center',max:mx+mw});const z=P(...YER.xyz(...p));if(z[2]>0)dot(g,z[0],z[1],C.ink,5)}
  const p=YER.yoy(T0,B,f),z=P(...YER.xyz(...p));Chaqnash.top(g,X(p[0]),Y(p[1]),7,'o');if(z[2]>0)Chaqnash.top(g,z[0],z[1],7,'o')});
 AS.sur(cv,()=>[[M.X(B[0]),M.Y(B[1])]],(i,x,y)=>{const u=max(-179,min(179,(x-M.mx)/M.mw*360-180)),k=max(-85,min(85,90-(y-M.my)/M.mh*180));if(YER.kat(T0,[u,k])>.05&&YER.kat(T0,[u,k])<3.05){B=[u,k];j=null;for(const b of $('#q1-s').children)b.setAttribute('aria-pressed',false);bosh()}},null,30);
 K.loop(cv,dt=>{if(K.still)return;f+=dt/7;if(f>1)f=0;cv.draw()});K.onLang(()=>{ayt();cv.draw()});bosh();
})();

/* ===== 2-sahna: minora krani ===== */
(function(){
 const H=46,L=55;let q=[18,.4,-22],v=[0,0,0],tt=0;const st={yaw:-1.05,pit:.2},iz=Chaqnash.iz(1.3,46);
 const c=K.ctl('#q2-ctl',[{k:'f',uz:'Strelaning aylanişi',en:'Turning of the jib',min:-1,max:1,step:.05,v:.6,u:['marta/min','rpm']},{k:'r',uz:'Aravaça (strela böylab)',en:'Trolley (along the jib)',min:-2,max:2,step:.1,v:.8,u:'m/s'},{k:'z',uz:'Kanat (yuqoriga)',en:'Cable (upwards)',min:-2,max:2,step:.1,v:.4,u:'m/s'}],()=>{ayt()});
 K.btns('#q2-btn',[['Faqat aylaniş','Turning only',()=>{c.set({r:0,z:0,f:.6});ayt()}],['Hammasi birga','All together',()=>{c.set({r:.8,z:.4,f:.6});ayt()}],['Töxtatiş','Stop',()=>{c.set({r:0,z:0,f:0});ayt()}]]);
 function qad(d){const u=[c.r*s[0],c.f*2*pi/60,c.z*s[1]];/* çegaraga yetsa, yönaliş almaşadi */if(q[0]+u[0]*d>L-2)s[0]*=-1;if(q[0]+u[0]*d<5)s[0]*=-1;if(q[2]+u[2]*d>-4)s[1]*=-1;if(q[2]+u[2]*d<-H+3)s[1]*=-1;v=[c.r*s[0],q[0]*c.f*2*pi/60,c.z*s[1]];q=[max(5,min(L-2,q[0]+v[0]*d)),q[1]+c.f*2*pi/60*d,max(-H+3,min(-4,q[2]+v[2]*d))];tt+=d;iz.qosh(tt,[...q])}const s=[1,1];
 function ayt(){const V=hyp(...v);$('#q2-res').textContent=t(`Yukning tezligi ${F(V,2)} m/s: aylanişdan ${F(abs(v[1]),2)}, aravaçadan ${F(abs(v[0]),2)}, kanatdan ${F(abs(v[2]),2)}`,`Speed of the load ${F(V,2)} m/s: ${F(abs(v[1]),2)} from turning, ${F(abs(v[0]),2)} from the trolley, ${F(abs(v[2]),2)} from the cable`);
  $('#q2-why').textContent=t(`Yuk markazdan ${F(q[0],0)} m uzoqda. Strelaning uçida turgan yuk markazga yaqin turganidan bir neça marta tez yuradi, burçak tezlik esa bitta. Şuning uçun krançi yuk uzoqda bölsa, strelani sekinroq buradi.`,`The load is ${F(q[0],0)} m from the axis. At the end of the jib a load moves several times faster than near the tower, with the same angular velocity. That is why the operator turns more slowly when the load is far out.`)}
 const cv=K.canvas($('#q2'),(g,w,h)=>{const ss=abs(sin(st.pit)),S=min(w/(2*L+10),(h-34)/((H+7)*cos(st.pit)+L*ss*1.05+L*ss*.5)),P=AS.kamera(st.yaw,st.pit,S,w/2,h-16-L*ss*S),l=(a,b,o)=>line(g,[P(...a),P(...b)],o);
  /* yer */for(let k=1;k<=5;k++){const p=[];for(let i=0;i<=60;i++)p.push(P(k*L/5*cos(i*pi/30),k*L/5*sin(i*pi/30),0));line(g,p,{w:.8,color:C.line})}for(let k=0;k<12;k++)l([0,0,0],[L*cos(k*pi/6),L*sin(k*pi/6),0],{w:.6,color:C.line});
  const Z=u=>H+u,e=[cos(q[1]),sin(q[1])],X=(r,z)=>[r*e[0],r*e[1],z];
  /* minora */const m=1.1;for(const[a,b]of[[m,m],[m,-m],[-m,m],[-m,-m]])l([a,b,0],[a,b,H+5],{w:1.6,color:C.potl});for(let z=0;z<H;z+=4){l([m,m,z],[-m,m,z+4],{w:1,color:C.pot});l([-m,-m,z],[m,-m,z+4],{w:1,color:C.pot})}
  /* strela */l(X(-14,H),X(L,H),{w:3,color:C.potl});l(X(-14,H),X(0,H+7),{w:1.2,color:C.potl});l(X(L*.9,H),X(0,H+7),{w:1.2,color:C.potl});l(X(0,H),X(0,H+7),{w:3,color:C.potl});{const p=P(...X(-13,H));g.fillStyle=C.pot;g.fillRect(p[0]-2.4*S,p[1],4.8*S,4*S)}
  g.save();g.globalCompositeOperation='lighter';iz.chiz(g,(k,a)=>{const p=P(k[0]*cos(k[1]),k[0]*sin(k[1]),Z(k[2]));Chaqnash.top(g,p[0],p[1],max(3,.9*S),'o',.75*a)});g.restore();
  const T=X(q[0],H),Y=X(q[0],Z(q[2])),p=P(...Y),y0=P(...X(q[0],0));l(T,Y,{w:1.4,color:C.ink});{const a=P(...T);g.fillStyle=C.ink;g.fillRect(a[0]-4,a[1]-3,8,6)}line(g,[p,y0],{w:1,color:C.mut,dash:[3,6]});dot(g,y0[0],y0[1],C.mut,3);l([0,0,0],X(q[0],0),{w:1.2,color:C.mut,dash:[5,5]});
  const k=11,f=[-e[1],e[0]],ok=(d,cl,wd)=>{const b=P(Y[0]+d[0]*k,Y[1]+d[1]*k,Y[2]+d[2]*k);if(hyp(b[0]-p[0],b[1]-p[1])>4)arrow(g,p[0],p[1],b[0],b[1],{color:cl,w:wd})};ok([v[1]*f[0],v[1]*f[1],0],C.energy,2.6);ok([v[0]*e[0],v[0]*e[1],0],C.violet,2.6);ok([0,0,v[2]],C.green,2.6);ok([v[0]*e[0]+v[1]*f[0],v[0]*e[1]+v[1]*f[1],v[2]],C.ink,2.2);Chaqnash.top(g,p[0],p[1],max(6,1.5*S),'o')});
 AS.aylantir(cv,st,()=>cv.draw());let u=0;if(K.still)for(let i=0;i<600;i++)qad(.05);K.loop(cv,dt=>{if(K.still)return;qad(dt*4);cv.draw();u+=dt;if(u>.2){u=0;ayt()}});K.onLang(()=>{ayt();cv.draw()});ayt();
})();

/* ===== 3-sahna: vintsimon zina ===== */
(function(){
 let f=0,yo=0;const st={yaw:.5,pit:.38};
 const c=K.ctl('#q3-ctl',[{k:'R',uz:'Öqdan qança uzoqda yuramiz',en:'How far from the axis we walk',min:.4,max:1.6,step:.05,v:1.3,u:'m'},{k:'h',uz:'Bir aylanişda kötariliş',en:'Rise in one turn',min:2,max:4,step:.1,v:2.8,u:'m'},{k:'y',uz:'Silindrni yoyiş',en:'Unrolling the cylinder',min:0,max:100,step:1,v:0,u:'%'}],()=>{ayt();cv.draw()});
 const Rt=1.7,uz=R=>hyp(2*pi*R,c.h);let nish=null;
 K.btns('#q3-btn',[['Yoyib körsatiş','Unroll it',()=>{nish=c.y>50?0:100;if(K.still){c.set({y:nish});nish=null;ayt();cv.draw()}}]]);
 function ayt(){const a=uz(c.R),n=atan2(c.h,2*pi*c.R)/RAD;$('#q3-res').textContent=t(`Bir aylaniş: ${F(a,2)} m yöl, ${F(c.h,1)} m kötariliş, qiyaligi ${F(n,0)}°`,`One turn: ${F(a,2)} m of path, ${F(c.h,1)} m of rise, slope ${F(n,0)}°`);
  $('#q3-why').textContent=c.y>60?t(`Yoyilgan silindr oddiy töğri törtburçak, zina esa unda töğri çiziq: ${F(a,2)}² = (2π·${F(c.R,2)})² + ${F(c.h,1)}². Pifagor teoremasi egri sirtda ham işladi, çunki silindrni çözmasdan yoyiş mumkin.`,`The unrolled cylinder is a plain rectangle, and the staircase on it is a straight line: ${F(a,2)}² = (2π·${F(c.R,2)})² + ${F(c.h,1)}². The theorem of Pythagoras worked on a curved surface, because a cylinder can be unrolled without stretching.`):t(`Iç tomonda (0,4 m) xuddi şu balandlikka ${F(uz(.4),2)} m yurib çiqamiz, lekin zina ${F(atan2(c.h,.8*pi)/RAD,0)}° tik. Taşqi tomonda yöl uzunroq va yotiqroq.`,`On the inner side (0.4 m) we gain the same height in ${F(uz(.4),2)} m, but the stairs are ${F(atan2(c.h,.8*pi)/RAD,0)}° steep. On the outer side the path is longer and gentler.`)}
 const cv=K.canvas($('#q3'),(g,w,h)=>{const u=c.y/100,k=max(1e-4,1-u),R=c.R,H=c.h,S=min((h-50)/(4.4),(w-30)/(4+u*2*pi*R*.95)),yw=st.yaw*(1-u),pt=st.pit*(1-u),P0=AS.kamera(yw,pt,S,w/2,h/2+H*S/2);
  /* silindr yoyilganda egriligi k/R: yoy uzunligi s, markaz böyiça simmetrik */const J=(r,a,z)=>{const s=(a-pi)*r,b=s*k/r,q=r/k;return P0(q*cos(b)-q+r*(1-u),q*sin(b),z)};
  const n=22;
  if(u<.35){g.globalAlpha=1-u/.35;line(g,[P0(-R*0,0,-.05),P0(0,0,H+.5)],{w:7,color:C.potl});for(let i=0;i<n;i++){const a=2*pi*i/n,b=2*pi*(i+1)/n,z=H*(i+1)/n,p=[[.1,a],[Rt,a],[Rt,b],[.1,b]].map(([r,f])=>P0(r*cos(f-pi),r*sin(f-pi),z));g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=C.pot;g.fill();g.strokeStyle=C.potl;g.lineWidth=1;g.stroke()}g.globalAlpha=1}
  /* R radiusli silindr sirti */const N=48,sir=(z)=>Array.from({length:N+1},(_,i)=>J(R,2*pi*i/N,z));g.globalAlpha=.1+.14*u;g.fillStyle=C.energy;{const a=sir(0),b=sir(H);for(let i=0;i<N;i++){g.beginPath();g.moveTo(a[i][0],a[i][1]);g.lineTo(a[i+1][0],a[i+1][1]);g.lineTo(b[i+1][0],b[i+1][1]);g.lineTo(b[i][0],b[i][1]);g.fill()}}g.globalAlpha=1;line(g,sir(0),{w:1.4,color:C.energy});line(g,sir(H),{w:1.4,color:C.energy});if(u>.05)for(const a of[0,2*pi])line(g,[J(R,a,0),J(R,a,H)],{w:1.4,color:C.energy});
  g.save();g.globalCompositeOperation='lighter';const m=34;for(let i=0;i<=m;i++){const q=J(R,2*pi*i/m,H*i/m);Chaqnash.top(g,q[0],q[1],5,'o',.8)}g.restore();
  const q=J(R,2*pi*f,H*f);Chaqnash.top(g,q[0],q[1],9,'o');
  if(u>.9){const a=J(R,0,0),b=J(R,2*pi,0),d=J(R,2*pi,H);line(g,[a,b],{w:2.4,color:C.energy});line(g,[b,d],{w:2.4,color:C.green});text(g,'2π*R* = '+F(2*pi*R,2)+' m',(a[0]+b[0])/2,a[1]+20,{align:'center',size:16,color:C.energy,max:w});text(g,F(H,1)+' m',b[0]-8,(b[1]+d[1])/2,{align:'right',size:16,color:C.green,max:w})}});
 AS.aylantir(cv,st,()=>cv.draw());K.loop(cv,dt=>{if(K.still)return;f+=dt/6;if(f>1)f=0;if(nish!==null){const d=nish-c.y;if(abs(d)<1.2){c.set({y:nish});nish=null}else c.set({y:Math.round((c.y+Math.sign(d)*max(1,abs(d)*min(1,dt*2.6)))*10)/10});ayt()}cv.draw()});if(K.still)f=.4;K.onLang(()=>{ayt();cv.draw()});ayt();
})();
})();
