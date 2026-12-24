/* 7-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F}=K,A=ATLAS,pi=Math.PI,rnd=Math.random,UI='Commissioner,system-ui,sans-serif';
const say=(g,s,x,y,o={})=>{g.font=`${o.b?650:500} ${o.s||15}px ${UI}`;g.textAlign=o.a||'left';g.fillStyle=o.c||'#1a1440';g.fillText(s,x,y);g.textAlign='left'};
const big=x=>{const e=Math.floor(x),m=10**(x-e);return `${F(m,0)}·10<sup>${String(e)}</sup>`};
/* ===== sarlavha: atlas ustidan yugurayotgan tölqin ===== */
(function(){
 const seg=[{w:.34,V:2.4}],W=9,mk=()=>new QM.Packet({x0:-34,x1:34,dx:.04,E:1.6,sigma:1.25,xc:-7.4,segs:seg,mu:1});let P=mk(),wait=0,acc=0;
 if(K.still)while(P.t*P.v<12)P.step(5);
 const cv=K.canvas($('#band'),(g,w,h)=>{const at=u=>{const i=Math.round((u*2*W-W-P.x0)/P.dx);return[P.re[i],P.im[i]]};
  IKAT(g,0,0,w,h,u=>{const z=at(u);return Math.min(1,Math.hypot(z[0],z[1])*1.28)},u=>{const z=at(u);return Math.atan2(z[1],z[0])},[A.qirmizi,A.oq,A.zar,A.nil,A.oq],{step:w<700?3:4,seed:3});
  const x=(W)/(2*W)*w,b=Math.max(14,.34/(2*W)*w);for(let y=0,k=0;y<h;y+=9,k++){g.fillStyle=k&1?A.tun:A.oq;g.fillRect(x,y,b,9)}g.fillStyle=A.tun;g.fillRect(x-3,0,3,h);g.fillRect(x+b,0,3,h)});
 if(!K.still)K.loop(cv,dt=>{if(P.t*P.v>16.5){wait+=dt;if(wait>.5){P=mk();wait=0}}else{acc+=dt*2.7/P.v/P.dt;const n=Math.min(12,Math.floor(acc));acc-=n;P.step(n)}cv.draw()});
 $('#band').addEventListener('click',()=>{P=mk();wait=0});
})();
/* ===== 1-sahna: tepalik ===== */
(function(){
 const V0=2,W=5.8,SG=.9;let who='e',P=null,ball=null,fin=null,hits=[],N=0,ok=0,flash=null,q=[],wasStill=K.still;
 const c=K.ctl('#h1-ctl',[{k:'f',uz:'Turtki kuçi',en:'Strength of the push',min:20,max:95,step:1,v:60,u:'%'},{k:'w',uz:'Tepalik qalinligi',en:'Thickness of the hill',min:.2,max:1,step:.05,v:.3,u:'nm'},{k:'g',uz:'Taxminingiz: 100 tadan neçtasi ötadi?',en:'Your guess: how many of 100 get across?',min:0,max:100,step:1,v:50,u:['ta','']}],k=>{if(k==='g'){tell();return}clear()});
 K.seg('#h1-who',[['e','Elektron','Electron'],['b','Tennis topi','Tennis ball']],'e',v=>{who=v;c.show('w',v==='e');clear()});
 const segs=()=>QM.hill(V0,c.w),wide=()=>2*c.w,mk=()=>new QM.Packet({x0:-22,x1:22,dx:.02,E:c.f/100*V0,sigma:SG,xc:-3.3-.0,segs:segs(),mu:1});
 /* yakuniy taqsimot bir marta hisoblanadi, "qayd etiş" şundan tanlab olinadi */
 function final(){if(fin)return fin;const p=mk(),L=wide(),end=7.4/p.v;while(p.t<end)p.step(10);let a=[],s=0;for(let i=0;i<p.N;i++){s+=p.re[i]**2+p.im[i]**2;a.push(s)}return fin={a,s,x0:p.x0,dx:p.dx,T:p.prob(L/2,1e9)/(s*p.dx),L}}
 function pick(){const d=final();let x,k=0;const u0=rnd()*d.s;const side=(()=>{let lo=0,hi=d.a.length-1;while(lo<hi){const m=lo+hi>>1;d.a[m]<u0?lo=m+1:hi=m}return d.x0+lo*d.dx>d.L/2})();
  do{const u=rnd()*d.s;let lo=0,hi=d.a.length-1;while(lo<hi){const m=lo+hi>>1;d.a[m]<u?lo=m+1:hi=m}x=d.x0+lo*d.dx;k++}while((x>d.L/2)!==side||(k<400&&(x<-W+.15||x>W+d.L-.15)));if(x<-W||x>W+d.L)x=side?d.L+W*.7:-W*.7;return[x,side]}
 function clear(){hits=[];N=ok=0;q=[];P=ball=fin=flash=null;tell();cv.draw()}
 function add(x,s){hits.push({x,s,y:0});N++;if(s)ok++}
 function tell(){const e=who==='e';$('#h1-res').innerHTML=N?t(`Otildi: <b>${N}</b>, narigi tomonda: <b>${ok}</b>`,`Thrown: <b>${N}</b>, on the far side: <b>${ok}</b>`):t('Hali otilmadi','Nothing thrown yet');
  $('#h1-fill').style.width=(N?100*ok/N:0)+'%';$('#h1-mark').style.left=c.g+'%';
  $('#h1-why').innerHTML=!e?t(`Tennis topi uçun ham ötiş ehtimolligi nolga teng emas. Lekin bu sonda verguldan keyin taxminan ${big(Math.log10(-QM.ballLgT(c.f/100)))} ta nol turadi. Olam yaralganidan beri otsangiz ham, top qaytaveradi.`,`Even for a tennis ball the chance is not exactly zero. But it is a decimal with about ${big(Math.log10(-QM.ballLgT(c.f/100)))} zeros before its first digit. Throw since the beginning of the universe and the ball will still come back.`)
   :N>=100?t(`Hisob böyiça ehtimollik ${F(100*final().T,0)} %, sizda ${F(100*ok/N,0)} % çiqdi. Har bir elektron qayerda paydo bölişini oldindan bilib bölmaydi, lekin yuztasining natijasini aytsa böladi.`,`The calculation gives ${F(100*final().T,0)} %; you got ${F(100*ok/N,0)} %. Nobody can tell where a single electron will turn up, but the result for a hundred can be predicted.`)
   :t('Avval taxmin qiling, keyin 100 marta oting. Yoyilgan naqş elektronning qayerda topiliş ehtimolini körsatadi, nuqta esa u haqiqatan topilgan joy.','Make a guess first, then throw 100 times. The woven cloud shows where the electron may be found; the dot is where it actually turned up.')}
 const one=()=>{if(q.length)return;if(who==='b'){ball={x:-W+.4,d:1,t:0};if(K.still){ball=null;add(-W+.6,false);tell()}}else if(K.still){add(...pick());tell()}else{P=mk();flash=null}cv.draw()};
 const many=()=>{P=ball=null;for(let i=0;i<100;i++)q.push(who==='b'?[-W+.3+rnd()*3.2,false]:pick());if(K.still){q.forEach(z=>add(...z));q=[];tell()}cv.draw()};
 K.btns('#h1-btn',[['Otiş','Throw',one],['100 marta otiş','Throw 100 times',many],['Tozalaş','Clear',clear]]);
 const cv=K.canvas($('#h1'),(g,w,h)=>{const L=who==='e'?wide():1.1,l=-W,r=L+W,X=x=>(x-l)/(r-l)*w,gr=h-46,Ht=gr-52,V=x=>x<0||x>L?0:Math.sin(pi*x/L)**2,yE=gr-Ht*c.f/100;
  g.fillStyle=A.zar;g.fillRect(0,0,w,h);
  /* tepalik va yer */
  for(let x=0,i=0;x<w;x+=3,i++){const v=V(l+x/w*(r-l)),y=gr-Ht*v+(v>.02?((i*37)%7-3)*.9:0);g.fillStyle=i&1?'#0b6f52':A.zumrad;g.fillRect(x,y,3,h-y);if(v>.12){g.fillStyle=A.oq;g.globalAlpha=.85;g.fillRect(x,gr-Ht*v*.46+((i*17)%5)*2,3,Ht*v*.09);g.globalAlpha=1;g.fillStyle=A.qirmizi;g.fillRect(x,gr-Ht*v*.24+((i*29)%5)*2,3,Ht*v*.12)}}
  g.setLineDash([7,6]);g.strokeStyle='#1a1440';g.lineWidth=1.6;g.beginPath();g.moveTo(0,yE);g.lineTo(w,yE);g.stroke();g.setLineDash([]);
  say(g,w<600?t('kuçi yetadigan balandlik','as high as it can climb'):t('turtki kuçi yetadigan balandlik','as high as the push can take it'),12,yE-9,{s:14});
  /* topilgan joylar */
  const bw=9,cols={};let mx=1;for(const p of hits){const k=Math.round(X(p.x)/bw);cols[k]=(cols[k]||0)+1;mx=Math.max(mx,cols[k])}const st=Math.min(8,(gr-60)*.62/mx),cc={};
  for(const p of hits){const k=Math.round(X(p.x)/bw);cc[k]=(cc[k]||0)+1;const base=gr-Ht*V(p.x);g.fillStyle=p.s?A.qirmizi:A.nil;g.beginPath();g.arc(k*bw,base-cc[k]*st+st/2,Math.max(1.6,Math.min(4,st/2+.4)),0,7);g.fill()}
  if(P){const M=.62,am=x=>{const i=Math.round((x-P.x0)/P.dx);return Math.hypot(P.re[i],P.im[i])*M*1.45},fa=x=>{const i=Math.round((x-P.x0)/P.dx);return Math.atan2(P.im[i],P.re[i])},hh=Math.min(150,2*Math.min(yE-20,gr-yE+34));IKAT(g,0,yE-hh/2,w,hh,u=>am(l+u*(r-l)),u=>fa(l+u*(r-l)),[null,A.tun,A.qirmizi,A.oq,A.nil],{step:3,seed:5})}
  if(flash){g.strokeStyle='#1a1440';g.lineWidth=2.5;for(let k=0;k<8;k++){const a=k*pi/4,z=8+flash.t*60;g.beginPath();g.moveTo(X(flash.x)+Math.cos(a)*z,yE+Math.sin(a)*z);g.lineTo(X(flash.x)+Math.cos(a)*(z+9),yE+Math.sin(a)*(z+9));g.stroke()}g.fillStyle=flash.s?A.qirmizi:A.nil;g.beginPath();g.arc(X(flash.x),yE,7,0,7);g.fill()}
  if(who==='b'&&!q.length){const b=ball||{x:-W+.7},R=15,px=X(b.x),py=gr-Ht*V(b.x)-R,dx=.02,sl=(V(b.x+dx)-V(b.x-dx))*Ht/((X(dx)-X(-dx))),nx=-sl/Math.hypot(1,sl);const cx=px+nx*R*(V(b.x)>0?1:0),cy=py;g.save();g.translate(cx,cy);g.rotate((X(b.x)-X(-W))/R);g.fillStyle='#d9ee4a';g.beginPath();g.arc(0,0,R,0,7);g.fill();g.strokeStyle='#1a1440';g.lineWidth=2;g.stroke();g.strokeStyle='#fff';g.lineWidth=2.5;for(const s of[-1,1]){g.beginPath();g.arc(s*R*1.25,0,R*.85,s>0?pi*.72:-pi*.28,s>0?pi*1.28:pi*.28);g.stroke()}g.restore()}
  say(g,t('bu tomon','this side'),12,h-16,{c:'#fff',s:14});say(g,t('narigi tomon','far side'),w-12,h-16,{c:'#fff',s:14,a:'right'})});
 K.loop(cv,dt=>{if(q.length){for(let i=0;i<2&&q.length;i++)add(...q.pop());tell();cv.draw();return}
  if(P){P.step(Math.max(1,Math.round(dt/2.6*7.4/P.v/P.dt)));if(P.t>=7.4/P.v){const[x,s]=pick();P=null;flash={x,s,t:0}}cv.draw()}
  else if(flash){flash.t+=dt;if(flash.t>.55){add(flash.x,flash.s);flash=null;tell()}cv.draw()}
  else if(ball){const f=c.f/100;for(let i=0;i<4;i++){const V=ball.x>0&&ball.x<1.1?Math.sin(pi*ball.x/1.1)**2:0,v=Math.sqrt(Math.max(0,f-V));if(ball.d>0&&(v<.03)){ball.d=-1}ball.x+=ball.d*Math.max(v,.035)*dt*1.35}if(ball.d<0&&ball.x<-2.4-rnd()){add(ball.x,false);ball=null;tell()}cv.draw()}});
 K.onLang(()=>{tell();cv.draw()});if(!K.still)setTimeout(one,900);
})();
/* ===== 2-sahna: fleşka ===== */
(function(){
 let ch='Q',age=0,rise=1;const NE=12,dv=[.05,-.13,.11,-.04,.16,-.09,.02,-.15],AG=[[0,'hozir','now'],[3600,'1 soat','1 hour'],[86400,'1 sutka','1 day'],[QM.YR/12,'1 oy','1 month'],[QM.YR,'1 yil','1 year'],[10*QM.YR,'10 yil','10 years'],[100*QM.YR,'100 yil','100 years']];
 const c=K.ctl('#h2-ctl',[{k:'a',uz:'Himoya qatlami qalinligi',en:'Thickness of the protective layer',min:3,max:6,step:.05,v:4.3,u:'nm'}],()=>upd());
 const ag=K.seg('#h2-age',AG,0,v=>{age=v;upd()}),inp=$('#h2-in');inp.value=ch;
 const bits=()=>[...Array(8)].map((_,i)=>ch.charCodeAt(0)>>(7-i)&1),left=i=>Math.exp(-age/QM.flashTau(c.a+dv[i])),read=i=>bits()[i]===0?(left(i)>.5?0:1):1;
 const pos=[...Array(8)].map(()=>new Float32Array(NE));
 const goal=(i,k)=>bits()[i]===0&&(k+.5)/NE<left(i)?1:0;pos.forEach((p,i)=>p.forEach((_,k)=>p[k]=goal(i,k)));
 function upd(){const b=[...Array(8)].map((_,i)=>read(i)),v=parseInt(b.join(''),2),bad=b.filter((x,i)=>x!==bits()[i]).length,c2=v===255?null:v>32&&v<127||v>160?String.fromCharCode(v):'?';$('#h2-w').textContent=ch;const o=$('#h2-r');o.textContent=c2||t('böş','blank');o.classList.toggle('bad',bad>0);o.classList.toggle('sm',!c2);
  $('#h2-why').textContent=bad===0?(age?t('Harf joyida: elektronlar qatlam ortida qolgan.','The letter is safe: the electrons stayed behind the layer.'):t('Harf yozildi. Endi vaqtni oldinga suring yoki qatlamni yupqalaştiring.','The letter is written. Now move time forward or make the layer thinner.')):c2?t(`${bad} ta katakdan elektronlar sizib çiqdi va harf özgarib qoldi.`,`Electrons leaked out of ${bad} cell${bad>1?'s':''} and the letter changed.`):t('Hamma elektronlar sizib çiqdi, xotira böşab qoldi.','All the electrons leaked out and the memory is blank.');
  $('#h2-v').innerHTML=t(`Bu qatlam orqali yoziş uçun unga taxminan <b>${F(c.a,1)} V</b> kuçlaniş tuşişi kerak. Qatlam qalinlaşsa, bu kuçlaniş ham oşadi.`,`To write through this layer, about <b>${F(c.a,1)} V</b> must drop across it. The thicker the layer, the higher that voltage.`);
  if(K.still)for(let i=0;i<8;i++)for(let k=0;k<NE;k++)pos[i][k]=goal(i,k);cv.draw()}
 const write=()=>{const v=(inp.value.match(/[A-Za-z0-9]/g)||[]).pop();if(v)ch=v;inp.value=ch;age=0;ag.set(0);rise=0;for(const p of pos)p.fill(0);upd()};
 inp.addEventListener('input',()=>{if(/[A-Za-z0-9]/.test(inp.value))write()});inp.addEventListener('focus',()=>inp.select());inp.addEventListener('change',()=>inp.value=ch);K.btns('#h2-btn',[['Qayta yoziş','Write again',write]]);
 const cv=K.canvas($('#h2'),(g,w,h)=>{const gap=w<600?5:16,cw=(w-gap*9)/8,top=26,ft=top+46,fh=Math.min(96,h*.3),ox=10+(c.a-3)/3*52,base=ft+fh+ox,b=bits();
  for(let i=0;i<8;i++){const x=gap+i*(cw+gap),r=read(i),wrong=r!==b[i],R=(X,Y,W2,H2,f)=>{g.fillStyle=f;g.fillRect(X,Y,W2,H2)};
   R(x,top,cw,26,'#8f9bf0');R(x,top+26,cw,20,'#4454d6');R(x,ft,cw,fh,A.tun);
   for(let y=0;y<ox;y+=3)R(x,ft+fh+y,cw,3,(y/3)&1?'#fff':'#dfe3ff');
   R(x,base,cw,44,'#1a2478');
   const nx=cw<60?3:4,ny=NE/nx,rr=Math.min(cw/nx,fh/ny)*.3;for(let k=0;k<NE;k++){const p=pos[i][k],X0=x+cw*((k%nx)+.5)/nx,y1=ft+fh*(Math.floor(k/nx)+.5)/ny,y0=base+22;if(p<=.02&&b[i]===1)continue;g.globalAlpha=p<.02?.28:1;g.fillStyle=A.zar;g.beginPath();g.arc(X0,y0+(y1-y0)*p,rr,0,7);g.fill();g.globalAlpha=1}
   g.font=`700 ${cw<60?24:32}px ${UI}`;g.textAlign='center';g.fillStyle=wrong?A.zar:'#fff';g.fillText(r,x+cw/2,base+44+(cw<60?32:40));if(wrong){g.strokeStyle=A.zar;g.lineWidth=3;g.strokeRect(x-1,top-1,cw+2,base+44-top+2)}g.textAlign='left'}
  say(g,t('elektron saqlanadigan kataklar','cells that store electrons'),gap,17,{c:'#fff',s:14});if(w>700)say(g,t('oq yöl: himoya qatlami','white band: the protective layer'),w-gap,17,{c:'#fff',s:14,a:'right'})});
 K.loop(cv,dt=>{let ch2=false;for(let i=0;i<8;i++)for(let k=0;k<NE;k++){const G=goal(i,k),p=pos[i][k];if(Math.abs(G-p)>.001){pos[i][k]=G>p?Math.min(G,p+dt*(1.1+.5*((k*7)%5)/5)):Math.max(G,p-dt*(.8+.7*((k*3)%5)/5));ch2=true}}if(ch2)cv.draw()});
 K.onLang(upd);
})();
/* ===== 3-sahna: Quyoş ===== */
(function(){
 let on=1,lum=1,ph=0,pr=-1,dir=1,n=0,boom=0;
 K.seg('#h3-on',[[1,'Tunnel effekti bor','Tunnelling on'],[0,'Tunnel effekti yöq','Tunnelling off']],1,v=>{on=v;if(K.still)lum=on;upd()});
 const c=K.ctl('#h3-ctl',[{k:'T',uz:'Quyoş markazidagi harorat',en:'Temperature at the centre of the Sun',min:8,max:25,step:.1,v:15,u:['million K','million K']}],()=>upd());
 function upd(){const s=QM.sun(c.T),r=s.rate/QM.sun(15).rate;$('#h3-out').innerHTML=[[t('Tasodifiy yaqinlaşişda ikki protonning uçraşiş ehtimolligi','Chance that two protons meet in a random collision'),on?t('100 000 tadan ','')+F(s.P*1e5,1)+t(' ta',' in 100,000'):K.S(s.lgClassic,1)],[t('Klassik fizikada töxtaydigan masofa, yadro ölçami taxminan 1 fm','Where they stop in classical physics; a nucleus is about 1 fm'),F(s.near,0)+' fm'],[t('Birlaşiş tezligi, 15 million K dagiga nisbatan','Fusion rate compared with 15 million K'),on?F(r,r<1?2:1)+t(' marta',' times'):'0']].map(x=>`<div><b>${x[1]}</b><span>${x[0]}</span></div>`).join('');
  $('#h3-why').textContent=on?t('Protonlar bir-birini itaradi va yadro ölçamidan ming marta uzoqda töxtaşi kerak edi. Tunnel effekti tufayli ular qolgan masofadan ham ötib keta oladi, natijada yadrolar birlaşib energiya ajraladi.','Protons repel each other and should stop a thousand nuclear sizes apart. Tunnelling lets them cross the remaining distance, the nuclei fuse and energy is released.'):t('Tunnel effekti bölmasa, protonlar yarim yölda qaytadi. 15 million daraja ham yetmaydi: klassik fizikaga köra 10 milliard daraja atrofida harorat kerak edi. Quyoş yonmaydi.','Without tunnelling the protons turn back half-way. Even 15 million degrees is not enough: classical physics would need around 10 billion. The Sun does not shine.');cv.draw()}
 let J=Float32Array.from({length:720},(_,i)=>Math.sin(i*12.9898)*43758.5453%1);
 const cv=K.canvas($('#h3'),(g,w,h)=>{const sm=w<640,cx=sm?w/2:w*.27,cy=sm?h*.3:h/2,R=Math.min(sm?h*.2:h*.272,w*.2),L=lum*(.55+.45*Math.min(1.6,(QM.sun(c.T).rate/QM.sun(15).rate)**.3)),mix=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join()})`,k=Math.min(1,lum);
  g.fillStyle='#250711';g.fillRect(0,0,w,h);
  /* atlas nurlar */
  const cols=[mix([52,18,28],[181,18,62],k),mix([44,16,24],[247,189,42],k),mix([38,14,20],[255,255,255],k),mix([34,12,18],[239,111,143],k)],ext=[1.75,1.42,1.16,.72];
  for(let q=0;q<4;q++){g.strokeStyle=cols[q];g.lineWidth=2*pi*R*ext[q]/360*1.25;for(let i=0;i<360;i++){const a=i*pi/180,wv=.5+.5*Math.cos(i*pi/180*24+(q&1?pi:0)-ph*.9),r=R*(q<3?1+(ext[q]-1)*(.45+.55*wv)*L:ext[q]*(.9+.1*wv))*(1+J[(i*3+q*91)%720]*.03);g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.stroke()}}
  /* markaz kattalaştirilgan */
  const x0=sm?22:w*.56,x1=w-(sm?22:36),y=sm?h*.78:h*.5,m=(x0+x1)/2,rp=sm?15:20,near=on&&pr>=1?0:1;
  g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1.5;const z=R*.16;g.strokeRect(cx-z,cy-z,2*z,2*z);g.beginPath();if(sm){g.moveTo(cx-z,cy+z);g.lineTo(x0,y-54);g.moveTo(cx+z,cy+z);g.lineTo(x1,y-54)}else{g.moveTo(cx+z,cy-z);g.lineTo(x0,y-84);g.moveTo(cx+z,cy+z);g.lineTo(x0,y+84)}g.stroke();const hh=sm?54:84;g.fillStyle='#3a0c1b';g.fillRect(x0,y-hh,x1-x0,2*hh);
  const half=(x1-x0)/2-rp-8,stop=half*.34,d=boom>0?rp*.55:Math.abs(pr)*half<0?0:pr<0?half+(stop-half)*(1+pr):on&&n%2===1?stop*(1-pr)+rp*.55*pr:stop+(half-stop)*pr;
  if(boom>0){g.strokeStyle=A.zar;g.lineWidth=3;const e=1-boom;for(let i=0;i<20;i++){const a=i*pi/10,u=rp+e*hh*.6;g.globalAlpha=boom;g.beginPath();g.moveTo(m+Math.cos(a)*u,y+Math.sin(a)*u);g.lineTo(m+Math.cos(a)*(u+14),y+Math.sin(a)*(u+14));g.stroke()}g.globalAlpha=1}
  if(boom<=0){g.setLineDash([3,6]);g.strokeStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(m-stop,y-hh+22);g.lineTo(m-stop,y+hh-14);g.moveTo(m+stop,y-hh+22);g.lineTo(m+stop,y+hh-14);g.stroke();g.setLineDash([])}
  for(const s of[-1,1]){g.fillStyle=A.zar;g.beginPath();g.arc(m+s*d,y,rp,0,7);g.fill();g.fillStyle='#250711';g.font=`700 ${rp*1.2}px ${UI}`;g.textAlign='center';g.fillText('+',m+s*d,y+rp*.42);g.textAlign='left'}
  say(g,t('markazda ikkita proton','two protons at the centre'),x0+10,y-hh+17,{c:'#fff',s:13.5})});
 K.loop(cv,dt=>{ph+=dt*(lum>.02?1:0);const G=on;lum+=(G-lum)*Math.min(1,dt*1.6);if(boom>0){boom-=dt*1.1;if(boom<=0){pr=-1;n++}}else{const sp=pr<0?(.35+.9*Math.abs(pr)):on&&n%2===1?2.6:.45+.8*pr;pr+=dt*sp;if(pr>=1){if(on&&n%2===1)boom=1;else{pr=-1;n++}}}cv.draw()});
 K.onLang(upd);
})();
})();
