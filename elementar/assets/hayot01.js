/* 1-mavzu, hayotiy sahnalar: kitob va qoğoz, ikki tanga, savatga töp */
(function(){
const C=K.C,t=K.t,F=K.F,D=Daftar,INF=Infinity;
/* ---------- 1. Kitob va qoğoz ---------- */
(function(){const H=1.5,SEK=.4,VT={kitob:EL.chegara(.5,.035,1.2),varaq:EL.chegara(.005,.0624,1.2),gijim:EL.chegara(.005,.0028,.5)};
 let hol='varaq',tx=null,s=-1;const g0=()=>hol==='oy'?1.62:9.8,vtQ=()=>({varaq:VT.varaq,gijim:VT.gijim,ustida:VT.kitob,oy:INF})[hol],vtK=()=>hol==='oy'?INF:VT.kitob;
 const TQ=()=>EL.tushVaqti(H,vtQ(),g0()),TK=()=>EL.tushVaqti(H,vtK(),g0()),oxir=()=>Math.max(TQ(),TK());
 const T=D.taxmin('#q1-t',['Başoratingiz: qaysi biri oldin tuşadi?','Your prediction: which lands first?'],[['kitob','Kitob','The book'],['qogoz','Qoğoz','The paper'],['birga','Birga','Together']],v=>{tx=v;s=K.still?99:0;yoz();cv.draw()});
 K.seg('#q1-s',[['varaq','Tekis varaq','Flat sheet'],['gijim','Ğijimlangan','Crumpled'],['ustida','Kitob ustida','On top of the book'],['oy','Oyda, havosiz','On the Moon, no air']],hol,v=>{hol=v;tx=null;s=-1;T.set(null);yoz();cv.draw()});
 function yoz(){const R=K.$('#q1-res'),W=K.$('#q1-why');if(tx===null){R.textContent=t('Avval başoratingizni tanlang.','Choose your prediction first.');W.textContent=t(`Balandlik ${F(H,1)} m. Uçiş ${F(1/SEK,1)} marta sekinlaştirib körsatiladi.`,`The height is ${F(H,1)} m. The fall is shown ${F(1/SEK,1)} times slower.`);return}
  if(s<oxir()){R.textContent='…';W.textContent='';return}
  const a=TK(),b=TQ(),h=Math.abs(a-b)<.05?'birga':a<b?'kitob':'qogoz',ok=h===tx;
  R.textContent=(ok?t('Başoratingiz töğri çiqdi. ','Your prediction was right. '):t('Tajriba boşqaça körsatdi. ','The experiment says otherwise. '))+(h==='birga'?t(`Kitob ${F(a,2)} s, qoğoz ${F(b,2)} s: deyarli birga.`,`Book ${F(a,2)} s, paper ${F(b,2)} s: practically together.`):t(`Kitob ${F(a,2)} s da, qoğoz ${F(b,2)} s da tuşdi.`,`The book took ${F(a,2)} s, the paper ${F(b,2)} s.`));
  W.textContent={varaq:t('Sabab oğirlikmi? Şu varaqning özini ğijimlab, tajribani takrorlang: massasi özgarmaydi.','Is weight the reason? Crumple this very sheet and repeat the experiment: its mass does not change.'),
   gijim:t('Qoğozning massasi öşa 5 gramm, natija esa boşqa. Demak, uni massasi emas, havo uşlab turgan ekan.','The paper still has a mass of 5 grams, yet the result is different. So it was the air that held it back, not its small mass.'),
   ustida:t('Kitob oldidagi havoni surib boradi, qoğozga havo deyarli tegmaydi. Oğir jism tezroq tuşganida, kitob qoğozdan ajralib ketar edi.','The book pushes the air aside, and hardly any air reaches the paper. If heavy bodies fell faster, the book would pull away from the paper.'),
   oy:t('1971-yilda “Apollon-15” astronavti Deyvid Skott Oyda bolğa va patni birga qöyib yuborgan. Ular bir vaqtda tuşgan.','In 1971 Apollo 15 astronaut David Scott let go of a hammer and a feather together on the Moon. They landed at the same time.')}[hol]}
 const cv=K.canvas(K.$('#q1'),(g,w,h)=>{const yer=h-34,k=(yer-74)/H,Y=y=>yer-y*k,keng=w>700,xk=w*(keng?.4:.3),xq=hol==='ustida'?xk:w*(keng?.6:.68),kat=k/10;D.qogoz(g,w,h,kat*2>18?kat:kat*2,0,yer,5);D.yer(g,0,w,yer);
  const u=Math.max(0,s),yk=Math.max(0,H-EL.tush(u,vtK(),g0())),yq=Math.max(0,H-EL.tush(u,vtQ(),g0()));
  /* ölçov tasmasi */
  for(let i=1;i<=3;i++){K.line(g,[[14,Y(i*.5)],[26,Y(i*.5)]],{w:2,color:C.mut});K.text(g,F(i*.5,1)+' m',32,Y(i*.5)+5,{size:15,color:C.mut})}
  for(const[x,vt,c]of[[xk,vtK(),C.wave],[xq,vtQ(),C.energy]]){if(hol==='ustida'&&x===xq&&c===C.energy)continue;for(let q=0;q<=u+1e-6;q+=.1){const y=H-EL.tush(q,vt,g0());if(y<=0)break;K.line(g,[[x-62,Y(y)],[x-50,Y(y)]],{color:c,w:2})}}
  const kb=(x,y)=>{g.save();g.translate(x,Y(y));g.fillStyle=C.bg;g.fillRect(-40,-20,80,20);K.line(g,[[-40,-20],[40,-20],[40,0],[-40,0],[-40,-20]],{color:C.wave,w:3});K.line(g,[[-40,-5],[40,-5]],{color:C.wave,w:1.4});K.line(g,[[-40,-9],[40,-9]],{color:C.wave,w:1.4});g.restore()};
  kb(xk,yk);const tb=hol==='ustida'?23:0,q=u/ (TQ()||1),sal=hol==='varaq'&&yq>0&&u>0?Math.sin(u*7)*Math.min(1,u*3):0;
  if(hol==='gijim'){const p=[];for(let i=0;i<=14;i++){const a=i/14*2*Math.PI,r=13+3.4*Math.sin(i*5.3);p.push([xq+r*Math.cos(a),Y(yq)-14+r*Math.sin(a)])}K.area(g,p,C.bg);K.line(g,p,{color:C.energy,w:2.4});K.line(g,[[xq-6,Y(yq)-18],[xq+2,Y(yq)-11],[xq+7,Y(yq)-19]],{color:C.energy,w:1.6})}
  else{const x=xq+sal*26,p=[];for(let i=0;i<=16;i++){const a=i/16-.5;p.push([x+a*62,Y(yq)-3-tb+a*sal*22-(sal?5*Math.cos(a*Math.PI):0)])}D.rucka(g,p,C.energy,{w:3.4})}
  K.text(g,t('kitob, 500 g','book, 500 g'),xk,hol==='ustida'?Y(yk)-36:Y(yk)-30,{align:'center',color:C.wave,size:15});if(hol!=='ustida')K.text(g,t('qoğoz, 5 g','paper, 5 g'),xq,Y(yq)-(hol==='gijim'?38:24),{align:'center',color:C.energy,size:15});
  if(s>=0)K.text(g,`*t* = ${F(Math.min(u,oxir()),2)} s`,w-14,26,{align:'right',size:18})});
 K.loop(cv,dt=>{if(s<0||s>=oxir()+.01)return;s+=dt*SEK;if(s>=oxir())yoz();cv.draw()});K.btns('#q1-b',[['Yana taşlaş','Drop again',()=>{if(tx===null)return;s=K.still?99:0;yoz();cv.draw()}]]);K.onLang(()=>{yoz();cv.draw()})})();
/* ---------- 2. Ikki tanga ---------- */
(function(){const H=.8,SEK=.16;let s=-1,tx=null,ovoz=true,ur=false;const c=K.ctl('#q2-ctl',[{k:'v',uz:'Urilgan tanganing tezligi',en:'Speed of the flicked coin',min:.4,max:3,step:.1,v:1.8,u:['m/s','m/s']}],()=>{if(tx!==null)qoy();else cv.draw();yoz()}),T0=EL.tushVaqti(H,INF);
 const qoy=()=>{s=K.still?9:0;ur=false;yoz();cv.draw()};
 D.taxmin('#q2-t',['Başoratingiz: qaysi tanga polga oldin uriladi?','Your prediction: which coin hits the floor first?'],[['tik','Tik tuşgani','The one that drops'],['ot','Otilgani','The one that is flicked'],['birga','Birga','Both together']],v=>{tx=v;qoy()});
 K.btns('#q2-b',[['Yana uriş','Flick again',()=>{if(tx!==null)qoy()}]]);K.tog('#q2-o',[['o','Ovoz','Sound',true]],()=>{ovoz=!ovoz});
 function yoz(){const R=K.$('#q2-res'),W=K.$('#q2-why');if(tx===null){R.textContent=t('Avval başoratingizni tanlang.','Choose your prediction first.');W.textContent=t('Tangalar 0,8 m balandlikdan tuşadi, harakat 6 marta sekinlaştirilgan.','The coins fall from 0.8 m; the motion is slowed down 6 times.');return}
  if(s<T0){R.textContent='…';W.textContent='';return}
  R.textContent=(tx==='birga'?t('Başoratingiz töğri çiqdi. ','Your prediction was right. '):t('Tajriba boşqaça körsatdi. ','The experiment says otherwise. '))+t(`Ikkalasi ${F(T0,2)} s da tuşdi, bitta “taq” eşitildi.`,`Both landed after ${F(T0,2)} s, with a single click.`);
  W.textContent=t(`Otilgan tanga ${F(c.v*T0,2)} m nariga ketdi, lekin har onda ikkinçisi bilan bir balandlikda edi. Tezlikni özgartiring: uzoqlik özgaradi, vaqt esa yöq.`,`The flicked coin travelled ${F(c.v*T0,2)} m, yet at every moment it was level with the other one. Change the speed: the distance changes, the time does not.`)}
 const cv=K.canvas(K.$('#q2'),(g,w,h)=>{const yer=h-32,k=Math.min((yer-64)/H,(w-150)/(1.3+.1)),x0=Math.max(110,w/2-k*.62),X=x=>x0+x*k,Y=y=>yer-y*k,kt=k/10;D.qogoz(g,w,h,kt>=16?kt:kt*2,x0,yer,kt>=16?5:0);D.yer(g,0,w,yer);
  K.line(g,[[0,Y(H)],[x0-8,Y(H)]],{color:C.ink,w:5});K.line(g,[[x0-34,Y(H)],[x0-34,yer]],{color:C.ink,w:3});K.text(g,`*h* = ${F(H,1)} m`,x0-44,(Y(H)+yer)/2,{align:'right',size:16});
  const u=Math.max(0,Math.min(s,T0)),y=q=>H-4.9*q*q,tn=(x,yy,cc,a)=>{g.save();g.globalAlpha=a;g.beginPath();g.ellipse(x,yy-4,11,4.5,0,0,7);g.fillStyle=C.bg;g.fill();g.lineWidth=2.6;g.strokeStyle=cc;g.stroke();g.restore()};
  for(let q=.05;q<=u+1e-6;q+=.05){K.line(g,[[X(0),Y(y(q))-4],[X(c.v*q),Y(y(q))-4]],{color:C.mut,w:1.2,dash:[4,4]});tn(X(0),Y(y(q)),C.wave,.5);tn(X(c.v*q),Y(y(q)),C.energy,.5)}
  if(s>0)D.rucka(g,K.fn(q=>q,0,u,30,q=>X(c.v*q),q=>Y(y(q))-4),C.energy,{w:1.8,a:.6});
  if(s<=0){const L=[[X(0)-90,Y(H)-13],[X(0)+16,Y(H)-13]];K.line(g,L,{color:C.pass,w:6});tn(X(0)+4,Y(H)-15,C.wave,1);tn(X(0)-14,Y(H),C.energy,1);K.text(g,t('çizğiç','ruler'),X(0)-70,Y(H)-24,{size:15,color:C.pass})}else{tn(X(0),Y(y(u)),C.wave,1);tn(X(c.v*u),Y(y(u)),C.energy,1)}
  if(s>=0)K.text(g,`*t* = ${F(u,2)} s`,w-14,26,{align:'right',size:18})});
 K.loop(cv,dt=>{if(s<0||s>T0+.01)return;s+=dt*SEK;if(s>=T0&&!ur){ur=true;if(ovoz)D.taq();yoz()}cv.draw()});K.onLang(()=>{yoz();cv.draw()})})();
/* ---------- 3. Savatga töp ---------- */
(function(){const X0=6.1,Y0=1.8,Y1=3,R=.225,r=.12;let G=null,qol=null,uc=null,s=-1;
 /* çiziq boşidagi yönaliş: birinçi 1 m gaça */
 const burchak=q=>{const b=q.find(p=>Math.hypot(p[0],p[1]-Y0)>.9)||q[q.length-1];return Math.atan2(b[1]-Y0,b[0])};
 function hisob(al){const v=EL.kerakTezlik(X0,Y1-Y0,al);if(!v)return{al};const o=EL.otish(v,al,Y0),T=X0/(v*Math.cos(al)),kir=Math.atan2(9.8*T-v*Math.sin(al),v*Math.cos(al)),P=Array.from({length:61},(_,i)=>o.at(T*i/60));return{al,v,o,T,kir,P,teshik:2*R*Math.sin(Math.max(0,kir))}}
 const boshla=()=>{uc=hisob(burchak(qol));s=K.still?9:0;yoz();cv.draw()},toza=()=>{qol=uc=null;s=-1;yoz();cv.draw()};
 const namuna=a=>{const u=hisob(EL.rad(a));qol=u.P;boshla()};
 K.btns('#q3-b',[['Töğri nişonga','Straight at the hoop',()=>{qol=[[0,Y0],[X0,Y1]];boshla()}],['Past yoy, 30°','A low arc, 30°',()=>namuna(30)],['Örtaça yoy, 52°','A medium arc, 52°',()=>namuna(52)],['Öçiriş','Erase',toza]]);
 function yoz(){const A=K.$('#q3-res'),W=K.$('#q3-why'),N=K.$('#q3-n');if(!uc){A.textContent=t('Qöldan savatgaça töpning yölini çizing.','Draw the path of the ball from the hands to the hoop.');W.textContent=t('Yoki tayyor çizmalardan birini tanlang.','Or choose one of the ready drawings.');N.innerHTML='';return}
  if(!uc.v){A.textContent=t('Bunday yöl bilan savatga yetib bölmaydi.','No throw can reach the hoop that way.');W.textContent=t(`Çiziq ${F(EL.deg(uc.al),0)}° ostida boşlangan, savat esa qöldan 11° yuqorida körinadi. Töp öz nişonidan faqat pastga oğadi, şuning uçun 11° dan balandroqqa otiş kerak, tezlik qança bölmasin.`,`Your line starts at ${F(EL.deg(uc.al),0)}°, while the hoop is seen 11° above the hands. The ball only ever drops below its aim, so you must throw higher than 11°, whatever the speed.`);N.innerHTML='';return}
  const f=D.farq(qol,uc.P);A.textContent=t(`Çizmangiz haqiqiy uçişdan örtaça ${F(f.ort*100,0)} sm farq qildi.`,`Your drawing differs from the real flight by ${F(f.ort*100,0)} cm on average.`);
  W.textContent=uc.teshik<2*r?t('Lekin töp savatga juda yotiq keladi: unga qaragan teşik töpdan tor, töp halqaga uriladi. Balandroq yoy çizing.','But the ball comes in too flat: seen from the ball, the opening is narrower than the ball itself, so it hits the rim. Draw a higher arc.'):t('Töp savatga yuqoridan kiradi: teşik unga yetarlica keng.','The ball comes in from above, and the opening is wide enough for it.');
  N.innerHTML=K.nrow([[t('boşlanğiç tezlik','launch speed'),F(uc.v,2)+t(' m/s',' m/s')],[t('otiş burçagi','launch angle'),F(EL.deg(uc.al),0)+'°'],[t('savatga kiriş burçagi','angle of entry'),F(EL.deg(uc.kir),0)+'°'],[t('töpga körinadigan teşik (töp 24 sm)','opening as the ball sees it (ball 24 cm)'),F(uc.teshik*100,0)+t(' sm',' cm')]])}
 const cv=K.canvas(K.$('#q3'),(g,w,h)=>{const yer=h-26,k=Math.min((w-40)/8,(h-46)/6.4),x0=(w-k*7.2)/2+k*.4,X=x=>x0+x*k,Y=y=>yer-y*k;G={X,Y,k,x0,yer};D.qogoz(g,w,h,k/2,x0,yer,2);D.yer(g,0,w,yer);
  /* öyinçi */
  const o=(x,y)=>[X(x),Y(y)];K.line(g,[o(-.62,0),o(-.42,.85),o(-.2,0)],{color:C.ink,w:3});K.line(g,[o(-.42,.85),o(-.42,1.42)],{color:C.ink,w:3});K.line(g,[o(-.42,1.35),o(-.2,1.5),o(-.04,1.72)],{color:C.ink,w:3});g.beginPath();g.arc(X(-.42),Y(1.6),k*.14,0,7);g.lineWidth=3;g.strokeStyle=C.ink;g.stroke();
  /* savat */
  K.line(g,[o(X0+.62,0),o(X0+.62,3.1)],{color:C.ink,w:4});K.line(g,[o(X0+R+.12,2.9),o(X0+R+.12,3.95)],{color:C.ink,w:4});K.line(g,[o(X0+R+.12,3),o(X0+.62,3)],{color:C.ink,w:3});K.line(g,[o(X0-R,Y1),o(X0+R,Y1)],{color:C.pass,w:5});for(let i=0;i<=4;i++)K.line(g,[o(X0-R+i*R/2,Y1),o(X0-R*.55+i*R*.275,Y1-.42)],{color:C.mut,w:1.4});
  if(qol)D.rucka(g,qol.map(p=>o(...p)),C.wave,{w:3.4});
  let b=[0,Y0];if(uc&&uc.v&&s>=0){const q=Math.min(1,s/uc.T);D.rucka(g,uc.P.map(p=>o(...p)),C.energy,{w:3,q:Math.max(.02,q)});b=uc.o.at(Math.min(s,uc.T))}
  if(uc&&!uc.v){const L=EL.otish(9,uc.al,Y0),T=Math.min(L.T,X0/(9*Math.cos(uc.al)));D.rucka(g,Array.from({length:40},(_,i)=>o(...L.at(T*i/39))),C.energy,{w:3,q:Math.max(.02,Math.min(1,s/T))});b=L.at(Math.min(Math.max(0,s),T))}
  D.tup(g,...o(...b),k*r,C.pass,{bosh:1,w:3});if(!qol){D.yoz(g,t('töpdan boşlab çizing','draw from the ball'),X(.5),Y(2.55),{s:w>700?19:15});K.line(g,[[X(.45),Y(2.45)],[X(.12),Y(2)]],{color:C.wave,w:2,dash:[2,5]})}
  K.text(g,'6,1 m'.replace(',',t(',','.')),X(X0/2),yer-10,{align:'center',size:15,color:C.mut})});
 const metr=P=>P.map(([x,y])=>[(x-G.x0)/G.k,(G.yer-y)/G.k]);
 /* çizma töpdan sal nariroqda boşlangan bölsa, boşini töpga suramiz: uçi joyida qoladi, yönalişi deyarli özgarmaydi */
 const ula=P=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const S=L[L.length-1]||1,dx=P[0][0],dy=P[0][1]-Y0;return P.map((p,i)=>[p[0]-dx*(1-L[i]/S),p[1]-dy*(1-L[i]/S)])};
 D.qalam(K.$('#q3'),{joy:()=>[G.X(-1.2),G.Y(Y0+1.5),G.X(1.5),G.Y(Y0-1.2)],mumkin:()=>!!G,chiz:P=>{uc=null;s=-1;qol=metr(P);cv.draw()},bitdi:P=>{if(P.length<5)return toza();qol=ula(metr(P));boshla()}});
 K.loop(cv,dt=>{if(!uc||s<0||s>2)return;s+=dt*.6;cv.draw()});K.onLang(()=>{yoz();cv.draw()})})();
})();
