/* 2-mavzudan boşlab sahna, model va masalalar uçun umumiy qolip. Matnlar [özbekça, inglizça] juftlik bilan beriladi.
   U.sahna — avval başorat, keyin harakat, oxirida xulosa; U.viz — sürgiçli aniq model; U.masala — qiymati özgaradigan masala. */
(function(){
const U=window.U={},K_=K,C=K.C,D=Daftar,t=K.t,F=K.F,j=U.j=p=>p==null?'':typeof p==='string'?p:t(...p);
const HOL='#';
/* o: savol, opts [[id,uz,en]], hol {v,list}, ctl, T(S) davomiylik (s), tez, davom (tugagandan keyin ham yuraversin),
   boshi(S) başoratdan oldingi matn, togri(S) id, natija(S), nega(S), chiz(g,w,h,S), btn [[uz,en,fn]] */
U.sahna=(n,o)=>{const q='#q'+n,S={hol:o.hol?o.hol.v:null,c:{},tx:null,s:-1,n},T=()=>o.T?o.T(S):2;S.T=T;let tg=false;
 const bosh=()=>{S.s=K.still?T()+1e-3:0;tg=false;o.on&&o.on(S);yoz();cv.draw()};
 if(o.ctl)S.c=K.ctl(q+'-ctl',o.ctl,()=>{o.on&&o.on(S);if(S.tx!==null)bosh();else cv.draw()});
 const X=D.taxmin(q+'-t',o.savol,o.opts,v=>{S.tx=v;bosh()});
 if(o.hol)K.seg(q+'-s',o.hol.list,o.hol.v,v=>{S.hol=v;S.tx=null;S.s=-1;X.set(null);o.on&&o.on(S);yoz();cv.draw()});
 K.btns(q+'-b',[['Qayta körsatiş','Show again',()=>{if(S.tx!==null)bosh()}],...(o.btn||[]).map(b=>[b[0],b[1],()=>{b[2](S);cv.draw()}])]);
 const yoz=()=>{const R=K.$(q+'-res'),W=K.$(q+'-why'),b=K.$(q+'-b');b.firstChild.disabled=S.tx===null;
  if(S.tx===null){R.textContent=t('Avval başoratingizni tanlang.','Choose your prediction first.');W.innerHTML=o.boshi?j(o.boshi(S)):'';return}
  if(S.s<T()){R.textContent='…';W.textContent='';return}
  const ok=o.togri(S)===S.tx;R.innerHTML=(ok?t('Başoratingiz töğri çiqdi. ','Your prediction was right. '):t('Tajriba boşqaça körsatdi. ','The experiment says otherwise. '))+j(o.natija(S));W.innerHTML=j(o.nega(S))};
 S.yoz=yoz;const cv=S.cv=K.canvas(K.$('#q'+n),(g,w,h)=>o.chiz(g,w,h,S));o.on&&o.on(S);
 K.loop(cv,dt=>{if(S.tx===null){if(o.jim){S.j=(S.j||0)+dt;cv.draw()}return}if(S.s>=T()&&!o.davom)return;S.s+=dt*(o.tez||1);if(S.s>=T()&&!tg){tg=true;if(!o.davom)S.s=T()+1e-3;yoz()}cv.draw()});
 K.onLang(()=>{yoz();cv.draw()});return S};
/* o: seg {v,list}, plot {v,list}, tog [[id,uz,en,on]], ctl, pre [[uz,en,{set}|fn]], T(S) (berilmasa harakatsiz; Infinity — uzluksiz), tez, out(S), jonli (son har kadrda yangilanadi), chiz, graf, on(S) */
U.viz=(n,o)=>{const p='#v'+n,S={c:{},m:o.seg&&o.seg.v,p:o.plot&&o.plot.v,o:{},s:0,yur:!K.still,n};const T=()=>o.T?o.T(S):0;S.T=T;
 const yan=k=>{o.on&&o.on(S,k);if(o.T&&T()!==Infinity){S.s=K.still?T():0;S.yur=!K.still}chiq();chiz();tug()};S.yan=yan;
 const chiz=S.chiz=()=>{a.draw();b&&b.draw()},chiq=()=>{if(o.out)K.out(p+'-out',o.out(S))};S.chiq=chiq;
 if(o.ctl)S.c=K.ctl(p+'-ctl',o.ctl,yan);
 if(o.seg)S.seg=K.seg(p+'-s',o.seg.list,o.seg.v,v=>{S.m=v;yan('m')});if(o.plot)K.seg(p+'-plot',o.plot.list,o.plot.v,v=>{S.p=v;chiz()});
 if(o.tog)S.o=K.tog(p+'-tog',o.tog,()=>{yan('o')});
 let yb=null;const tug=()=>{if(yb)yb.textContent=S.yur&&S.s<T()?t('Töxtatiş','Pause'):T()!==Infinity&&S.s>=T()?t('Qaytadan','Again'):t('Davom etiş','Run')};
 if(o.T){yb=document.createElement('button');K.$(p+'-pre').append(yb);yb.addEventListener('click',()=>{if(S.s>=T()){S.s=0;S.yur=true;o.qayta&&o.qayta(S)}else S.yur=!S.yur;tug();chiz()})}
 if(o.pre)K.btns(p+'-pre',o.pre.map(q=>[q[0],q[1],typeof q[2]==='function'?()=>{q[2](S);yan('p')}:()=>{const{m,...r}=q[2];if(m!==undefined){S.m=m;S.seg.set(m)}S.c.set(r);yan('p')}]));
 const a=S.a=K.canvas(K.$('#c'+n),(g,w,h)=>o.chiz(g,w,h,S)),be=K.$(`#c${n}b`),b=be&&o.graf?K.canvas(be,(g,w,h)=>o.graf(g,w,h,S)):null;S.b=b;o.on&&o.on(S);
 if(o.T)K.loop(a,dt=>{if(!S.yur||S.s>=T())return;S.s+=dt*(o.tez||1);o.qadam&&o.qadam(S,dt*(o.tez||1));if(S.s>=T()){S.s=T();tug()}if(o.jonli)chiq();a.draw();if(o.jonligraf!==0&&b)b.draw()});
 if(o.T&&K.still&&T()!==Infinity)S.s=T();K.onLang(()=>{chiq();tug();chiz()});return S};
U.masala=(i,o)=>{const p='#p'+i;const c=K.ctl(p+'-ctl',o.ctl,()=>y()),y=()=>{o.out&&K.out(p+'-out',o.out(c));cv.draw()};const cv=K.canvas(K.$(p+'-c'),(g,w,h)=>o.chiz(g,w,h,c));if(o.pre)K.btns(p+'-pre',o.pre.map(q=>[q[0],q[1],()=>{typeof q[2]==='function'?q[2](c):c.set(q[2]);y()}]));K.onLang(y);return c};
/* sürgiç yozuvi: U.s('k','nomi','name',min,max,step,boş,'birlik',{qoşimça}) */
U.s=(k,uz,en,min,max,step,v,u,x)=>({k,uz,en,min,max,step,v,u,...x});
/* ---------- çiziş yordamçilari ---------- */
/* bir xil masştabli maydon, x:[a,b], y:[c,d] metrda; bir katak neça metr ekani yoziladi */
U.maydon=(g,w,h,x,y,o={})=>{const pb=o.b??30,k=Math.min((w-(o.l??52))/(x[1]-x[0]),(h-pb-22)/(y[1]-y[0])),l=(w-k*(x[1]-x[0]))/2,b=h-pb,X=v=>l+(v-x[0])*k,Y=v=>b-(v-y[0])*k;let m=1;for(const q of[.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1000])if(q*k>=15){m=q;break}D.qogoz(g,w,h,m*k,X(0),Y(0),0);if(o.yoz!==0)K.text(g,t(`1 katak = ${m<1?K.G(m*100,3)+' sm':m+' m'}`,`1 square = ${m<1?K.G(m*100,3)+' cm':m+' m'}`),w-8,o.tepa?20:h-8,{align:'right',size:14,color:C.mut});return{X,Y,k,b,m}};
U.kat=(g,w,h,k=22,kat=0)=>D.qogoz(g,w,h,k,0,0,kat);
/* çöp odamça: (x,y) — oyoq uçi, H — böyi; o.q — qöl holati ('tepa','yon','past','oldga'), o.y — yuriş fazasi, o.t — tomon ±1 */
U.odam=(g,x,y,H,o={})=>{const c=o.c||C.ink,w=o.w||Math.max(2,H*.035),r=H*.11,bel=y-H*.46,yel=y-H*.76,f=o.y===undefined?.09:.16*Math.sin(o.y),s=o.t||1,L=(...p)=>K.line(g,p,{color:c,w});L([x-f*H,y],[x,bel],[x+f*H,y]);L([x,bel],[x,y-H+2*r]);
 const q={tepa:[[x-H*.17,yel-H*.2],[x,yel],[x+H*.17,yel-H*.2]],yon:[[x-H*.24,yel+H*.03],[x,yel],[x+H*.24,yel+H*.03]],past:[[x-H*.12,yel+H*.28],[x,yel],[x+H*.12,yel+H*.28]],oldga:[[x+s*H*.3,yel+H*.02],[x,yel],[x+s*H*.28,yel+H*.09]]}[o.q||'past'];L(...q);g.beginPath();g.arc(x,y-H+r,r,0,7);g.fillStyle=C.bg;g.fill();g.lineWidth=w;g.strokeStyle=c;g.stroke()};
/* tört burçak: markazi (x,y), burilişi a */
U.quti=(g,x,y,w,h,o={})=>{g.save();g.translate(x,y);if(o.a)g.rotate(o.a);const p=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2],[-w/2,-h/2]];if(o.f!==0){K.area(g,p,C.bg);if(o.f)K.area(g,p,o.f,o.op??.16)}g.lineJoin='round';K.line(g,p,{color:o.c||C.wave,w:o.w||3});if(o.s)K.text(g,o.s,0,5,{align:'center',size:o.sz||17,color:o.c||C.wave,halo:0});g.restore()};
U.prujina=(g,a,b,n=9,r=9,c=C.ink,w=2.4)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(b[0]-a[0])/L,y=(b[1]-a[1])/L,p=[a];for(let i=0;i<=n*2;i++){const s=L*(.1+.8*i/(n*2)),q=(i%2?1:-1)*(i&&i<n*2?r:0);p.push([a[0]+x*s-y*q,a[1]+y*s+x*q])}p.push(b);g.save();g.lineJoin='round';K.line(g,p,{color:c,w});g.restore()};
/* kuç strelkasi yozuvi bilan */
U.kuch=(g,x,y,dx,dy,c,s,o={})=>{const L=Math.hypot(dx,dy);if(L<6)return;K.arrow(g,x,y,x+dx,y+dy,{color:c,w:o.w||3,head:Math.min(11,L*.6)});if(s)K.text(g,s,x+dx+(o.dx??(dx>4?10:dx<-4?-10:12)),y+dy+(o.dy??(dy>4?16:dy<-4?-4:-8)),{color:c,size:o.sz||17,align:o.al||(dx<-4?'right':'left')})};
/* tepadagi yozuv (vaqt va hokazo) */
U.t=(g,s,o={})=>K.text(g,s,o.x??14,o.y??24,{size:17,...o});
/* funksiya grafigi */
U.egri=(g,A,f,a,b,c=C.energy,o={})=>{const p=[];const n=o.n||120;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(isFinite(y))p.push([A.X(x),A.Y(y)])}K.clip(g,A,()=>D.rucka(g,p,c,{w:o.w||3,dash:o.dash,a:o.a}))};
U.nuqta=(g,A,x,y,c=C.energy,r=6,o)=>D.tup(g,A.X(x),A.Y(y),r,c,o);
U.tik=(g,A,x,c=C.mut)=>K.line(g,[[A.X(x),A.t],[A.X(x),A.b]],{w:1.5,color:c,dash:[5,4]});
U.yotiq=(g,A,y,c=C.mut)=>K.line(g,[[A.l,A.Y(y)],[A.r,A.Y(y)]],{w:1.5,color:c,dash:[5,4]});
/* böyalgan soha */
U.suyuq=(g,x,y,w,h,c=C.wave,a=.18)=>{g.save();g.globalAlpha=a;g.fillStyle=c;g.fillRect(x,y,w,h);g.restore()};
/* rangli maydon xaritasi: f(u,v), u,v∈[0,1] → [-1,1]; musbati c1, manfiysi c2 rangda */
const rgb=c=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=c;x.fillRect(0,0,1,1);return x.getImageData(0,0,1,1).data},rg={};
U.xarita=(g,x,y,w,h,nx,f,c1=C.wave,c2=C.energy,al=.62)=>{const ny=Math.max(2,Math.round(nx*h/w)),o=U.xarita.c=U.xarita.c||document.createElement('canvas'),q=o.getContext('2d');if(o.width!==nx||o.height!==ny){o.width=nx;o.height=ny}const I=q.createImageData(nx,ny),a=rg[c1]=rg[c1]||rgb(c1),b=rg[c2]=rg[c2]||rgb(c2);for(let j=0,k=0;j<ny;j++)for(let i=0;i<nx;i++,k+=4){const v=Math.max(-1,Math.min(1,f((i+.5)/nx,(j+.5)/ny))),c=v>0?a:b;I.data[k]=c[0];I.data[k+1]=c[1];I.data[k+2]=c[2];I.data[k+3]=Math.abs(v)*255*al}q.putImageData(I,0,0);g.save();g.imageSmoothingEnabled=true;g.drawImage(o,x,y,w,h);g.restore()};
/* idişdagi gaz: N zarra, joyi idiş ölçamining ulişida (idiş siqilsa ham içkarida qoladi). qadam(dt,v,W,H) öng devorga berilgan impulsni qaytaradi (v — bitta öq böylab örtaça kvadratik tezlik, piksel/s) */
U.gaz=(N,seed=7)=>{const r=U.rand(N*6,seed),nrm=(a,b)=>Math.sqrt(-2*Math.log(a+1e-9))*Math.cos(2*Math.PI*b),P=Array.from({length:N},(_,i)=>({x:r[i*6],y:r[i*6+1],a:nrm(r[i*6+2],r[i*6+3]),b:nrm(r[i*6+4],r[i*6+5])}));
 /* tanlangan n zarrada a² ning örtaçasi (köp sonda 1 ga yaqin) */
 return{P,ort:n=>P.slice(0,n).reduce((s,q)=>s+q.a*q.a,0)/n,qadam(dt,v,W,H,n=N){let J=0;for(let i=0;i<n;i++){const q=P[i];q.x+=q.a*v*dt/W;q.y+=q.b*v*dt/H;if(q.x>1){q.x=2-q.x;q.a=-q.a;J+=2*Math.abs(q.a)*v}if(q.x<0){q.x=-q.x;q.a=-q.a}if(q.y>1){q.y=2-q.y;q.b=-q.b}if(q.y<0){q.y=-q.y;q.b=-q.b}q.x=Math.max(0,Math.min(1,q.x));q.y=Math.max(0,Math.min(1,q.y))}return J},
  chiz(g,x,y,W,H,c=C.wave,r=3,n=N){g.save();g.fillStyle=c;g.beginPath();for(let i=0;i<n;i++){const q=P[i],X=x+r+q.x*(W-2*r),Y=y+r+q.y*(H-2*r);g.moveTo(X+r,Y);g.arc(X,Y,r,0,7)}g.fill();g.restore()}}};
/* strelkali asbob (manometr): 0…max, 240° yoy */
U.asbob=(g,x,y,r,v,max,s,c=C.energy)=>{const A=q=>Math.PI*(5/6+4/3*Math.max(0,Math.min(1.04,q)));g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=C.bg;g.fill();g.lineWidth=3;g.strokeStyle=C.ink;g.stroke();for(let i=0;i<=10;i++){const a=A(i/10),k=i%5?.86:.76;K.line(g,[[x+r*.95*Math.cos(a),y+r*.95*Math.sin(a)],[x+r*k*Math.cos(a),y+r*k*Math.sin(a)]],{w:i%5?1.4:2.4})}const a=A(v/max);K.line(g,[[x-r*.15*Math.cos(a),y-r*.15*Math.sin(a)],[x+r*.72*Math.cos(a),y+r*.72*Math.sin(a)]],{w:3.4,color:c});D.tup(g,x,y,4,C.ink);if(s)K.text(g,s,x,y+r*.62,{align:'center',size:Math.max(13,r*.24),color:c})};
/* termometr: ustun balandligi q (0…1) */
U.termo=(g,x,y,H,q,c=C.energy)=>{const r=8;g.beginPath();g.arc(x,y+H+r,r+3,0,7);g.fillStyle=c;g.fill();U.quti(g,x,y+H/2,10,H,{c:C.ink,w:2,f:0});U.suyuq(g,x-4,y+H*(1-q),8,H*q+4,c,1)};
/* tovuş: fr — çastota yoki [[vaqt,çastota,qattiqlik]…]; ob — obertonlar amplitudalari */
let AC=null,ong=null;U.tovush=(fr,T=1,ob=[1],q=.16)=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume&&AC.resume();U.jim();const t0=AC.currentTime+.03,v=AC.createGain(),n=ob.reduce((a,b)=>a+Math.abs(b),0)||1,o=AC.createOscillator();o.setPeriodicWave(AC.createPeriodicWave(new Float32Array(ob.length+1),new Float32Array([0,...ob.map(a=>a/n)]),{disableNormalization:true}));v.gain.setValueAtTime(0,t0);if(Array.isArray(fr)){fr.forEach(([t,f,a],i)=>{o.frequency[i?'linearRampToValueAtTime':'setValueAtTime'](f,t0+t);v.gain.linearRampToValueAtTime(q*a,t0+t+.02)});T=fr[fr.length-1][0]}else{o.frequency.value=fr;v.gain.linearRampToValueAtTime(q,t0+.03);v.gain.setValueAtTime(q,t0+T-.08)}v.gain.linearRampToValueAtTime(0,t0+T+.03);o.connect(v).connect(AC.destination);o.start(t0);o.stop(t0+T+.05);ong=o}catch(e){}};
U.jim=()=>{try{ong&&ong.stop()}catch(e){}ong=null};
/* zaryad belgisi: q>0 qizil +, q<0 kök − */
U.zar=(g,x,y,q,r=9)=>{const c=q>0?C.energy:C.wave;g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=C.bg;g.fill();g.lineWidth=Math.max(1.4,r*.2);g.strokeStyle=c;g.stroke();K.line(g,[[x-r*.55,y],[x+r*.55,y]],{color:c,w:Math.max(1.6,r*.22)});if(q>0)K.line(g,[[x,y-r*.55],[x,y+r*.55]],{color:c,w:Math.max(1.6,r*.22)})};
/* ---- elektr zanjir belgilari ---- */
const sahn=(g,x,y,a,b)=>K.area(g,[[x-a,y-b],[x+a,y-b],[x+a,y+b],[x-a,y+b]],C.bg);
/* lampa: q — yorqinligi 0…1 */
U.sariq='#f4bd1e';
U.lampa=(g,x,y,r,q=0,c=U.sariq)=>{if(q>.01){const R=r*(1.5+2.2*q),G=g.createRadialGradient(x,y,r*.4,x,y,R),z=rg[c]=rg[c]||rgb(c),A=a=>`rgba(${z[0]},${z[1]},${z[2]},${a})`;G.addColorStop(0,A(.75*q+.1));G.addColorStop(1,A(0));g.fillStyle=G;g.beginPath();g.arc(x,y,R,0,7);g.fill()}g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=C.bg;g.fill();if(q>.01){g.save();g.globalAlpha=Math.min(.85,q*.9);g.fillStyle=c;g.fill();g.restore()}g.lineWidth=2.8;g.strokeStyle=C.ink;g.stroke();const a=r*.7;K.line(g,[[x-a,y-a],[x+a,y+a]],{w:2.2});K.line(g,[[x-a,y+a],[x+a,y-a]],{w:2.2})};
/* galvanik element: tik=1 — tik simda; s=1 da musbat qutb öngda (tepada) */
U.manba=(g,x,y,{tik=0,s=1,L=22}={})=>{sahn(g,x,y,tik?L:7,tik?7:L);const l=(d,H,w)=>K.line(g,tik?[[x-H,y-d*s],[x+H,y-d*s]]:[[x+d*s,y-H],[x+d*s,y+H]],{w});l(7,L,3);l(-7,L*.55,6)};
U.rezistor=(g,x,y,L,H,{tik=0,c=C.ink,q=0}={})=>{U.quti(g,x,y,tik?H:L,tik?L:H,{c,w:2.8,f:q>0?C.energy:C.bg,op:q>0?Math.min(.8,q):1})};
/* ampermetr, voltmetr: doira va harf */
U.olchagich=(g,x,y,r,s,c=C.wave)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=C.bg;g.fill();g.lineWidth=2.6;g.strokeStyle=c;g.stroke();K.text(g,s,x,y+r*.36,{align:'center',size:r*1.05,color:c,halo:0})};
/* siniq çiziq böylab yuradigan nuqtalar: s — siljiş (px), d — oraliq */
U.oqim=(g,p,s,d=26,c=C.wave,r=3.6)=>{const q=K.walk(p);g.save();g.fillStyle=c;for(let x=((s%d)+d)%d;x<q.len;x+=d){const[a,b]=q.at(x);g.beginPath();g.arc(a,b,r,0,7);g.fill()}g.restore()};
U.kalit=(g,x,y,yoq)=>{sahn(g,x,y,18,6);K.line(g,yoq?[[x-18,y],[x+18,y]]:[[x-18,y],[x+13,y-20]],{w:3.4,color:yoq?C.green:C.energy});D.tup(g,x-18,y,4,C.ink);D.tup(g,x+18,y,4,C.ink)};
/* ---- magnit belgilari ---- */
/* kompas: a — şimoliy uçning yönalişi (radian, soat miliga teskari) */
U.kompas=(g,x,y,r,a,o={})=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=C.bg;g.fill();g.lineWidth=Math.max(1.6,r*.09);g.strokeStyle=o.c||C.ink;g.stroke();const L=r*.8,q=r*.2,c=Math.cos(a),s=-Math.sin(a),T=(z,f)=>{g.beginPath();g.moveTo(x+z*c*L,y+z*s*L);g.lineTo(x-s*q,y+c*q);g.lineTo(x+s*q,y-c*q);g.closePath();g.fillStyle=f;g.fill()};T(-1,C.wave);T(1,C.energy);if(r>14)D.tup(g,x,y,r*.07,C.bg)};
/* töğri magnit: a — N uçi yönalişi (ekran burçagi) */
U.magnit=(g,x,y,L,H,a=0)=>{g.save();g.translate(x,y);g.rotate(a);for(const[z,c,n]of[[-1,C.wave,'S'],[1,C.energy,'N']]){U.quti(g,z*L/4,0,L/2,H,{c,f:c,op:.4,w:2.8});g.save();g.translate(z*L/4,0);g.rotate(-a);K.text(g,n,0,H*.2,{align:'center',size:Math.min(24,H*.6),halo:0});g.restore()}g.restore()};
/* maydon yönalişi belgisi: s>0 bizga (⊙), s<0 bizdan nariga (⊗) */
U.belgi=(g,x,y,s,r=6,c=C.mut,w=1.6)=>{if(s>0){g.beginPath();g.arc(x,y,r*.4,0,7);g.fillStyle=c;g.fill();g.beginPath();g.arc(x,y,r,0,7);g.lineWidth=w;g.strokeStyle=c;g.stroke()}else{const k=r*.72;K.line(g,[[x-k,y-k],[x+k,y+k]],{w,color:c});K.line(g,[[x-k,y+k],[x+k,y-k]],{w,color:c})}};
/* simning kesimi, toki s işorali */
U.simk=(g,x,y,r,s)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=C.bg;g.fill();g.save();g.globalAlpha=.55;g.fillStyle=C.pass;g.fill();g.restore();g.lineWidth=Math.max(1.6,r*.16);g.strokeStyle=C.pass;g.stroke();if(s){if(s>0){g.beginPath();g.arc(x,y,r*.28,0,7);g.fillStyle=C.ink;g.fill()}else U.belgi(g,x,y,-1,r*.72,C.ink,Math.max(1.8,r*.16))}};
/* ---- tebraniş konturi ---- */
/* vertikal ğaltak: tok i>0 bölsa tepadan pastga oqadi, old tomonda çapdan öngga, demak içidagi maydon yuqoriga */
U.galtak=(g,x,y0,y1,r,n,{c=C.pass,w=3.4,i=0}={})=>{const d=(y1-y0)/n,a=Math.min(1,Math.abs(i));for(let k=0;k<n;k++){g.save();g.globalAlpha=.4;K.line(g,[[x+r,y0+d*(k+.5)],[x-r,y0+d*(k+1)]],{w:w*.7,color:c});g.restore()}
 if(a>.04){const s=i>0?1:-1,H=(y1-y0)/2,m=(y0+y1)/2;g.save();g.globalAlpha=.25+.75*a;for(const z of[-1,1])for(const q of[1,1.6]){g.beginPath();g.ellipse(x+z*(r*.5+r*.75*q),m,r*.75*q,H*(.9+.22*q),0,0,7);g.lineWidth=.6+1.6*a;g.strokeStyle=C.wave;g.stroke()}for(const z of[-.45,.45])K.arrow(g,x+z*r,m+s*H*1.05,x+z*r,m-s*H*1.1,{color:C.wave,w:1+2.6*a,head:7+6*a});g.restore()}
 for(let k=0;k<n;k++)K.line(g,[[x-r,y0+d*k],[x+r,y0+d*(k+.5)]],{w,color:c})};
/* gorizontal plastinkali kondensator: q — tepadagi plastinka zaryadi, −1…1 */
U.kond=(g,x,y,b,d,q,n=6)=>{const a=Math.min(1,Math.abs(q)),m=Math.round(a*n),s=q>0?1:-1;if(a>.04){g.save();g.globalAlpha=.25+.75*a;for(let i=0;i<4;i++){const X=x-b*.78+b*1.56*i/3;K.arrow(g,X,y-s*(d-4),X,y+s*(d-3),{color:C.energy,w:.8+1.8*a,head:5+4*a})}g.restore()}for(const z of[-1,1])K.line(g,[[x-b,y+z*d],[x+b,y+z*d]],{w:5});const r=Math.max(1,Math.min(6.5,b/n*.8));for(let i=0;i<m;i++){const j=(i%2?-1:1)*(Math.floor(i/2)+.5),X=x+j*2*b/n;U.zar(g,X,y-d-r-4,s,r);U.zar(g,X,y+d+r+4,-s,r)}};
/* yopiq kontur: çapda kondensator, öngda ğaltak yoki (o.qar) rezistor; o.q, o.i ∈ [−1;1], o.ph — oqim siljişi (px), o.R — tepadagi rezistor */
U.kontur=(g,x0,y0,x1,y1,o)=>{const ym=(y0+y1)/2,H=y1-y0,b=Math.min(44,(x1-x0)*.2),d=Math.min(17,H*.075),gr=Math.min(24,(x1-x0)*.11),c0=ym-H*.25,c1=ym+H*.25,r=o.qar?0:gr,p=[[x0,ym-d],[x0,y0],[x1-r,y0],[x1-r,c0]],q=[[x1-r,c1],[x1-r,y1],[x0,y1],[x0,ym+d]];K.line(g,p,{w:3});K.line(g,q,{w:3});if(o.ph!==undefined){U.oqim(g,p,o.ph,30,C.green,3.8);U.oqim(g,q,o.ph,30,C.green,3.8)}
 if(o.R!==undefined){U.rezistor(g,(x0+x1)/2-H*.02,y0,Math.min(70,(x1-x0)*.3),20,{q:o.R})}if(o.qar)U.rezistor(g,x1,ym,H*.36,24,{tik:1,q:o.issiq||0});if(o.qar){K.line(g,[[x1,c0],[x1,ym-H*.18]],{w:3});K.line(g,[[x1,ym+H*.18],[x1,c1]],{w:3})}else U.galtak(g,x1,c0,c1,gr,6,{i:o.i});U.kond(g,x0,ym,b,d,o.q);
 const a=Math.abs(o.i);if(a>.05){const s=o.i>0?1:-1,L=18+30*a,X=(x0+x1)/2,Y=y1-13;K.arrow(g,X+s*L/2,Y,X-s*L/2,Y,{color:C.green,w:2+3*a,head:9+5*a});K.text(g,'*I*',X,Y-10,{align:'center',size:18,color:C.green})}else K.text(g,'*I* = 0',(x0+x1)/2,y1-12,{align:'center',size:17,color:C.green})};
/* tölqin uzunligi (nm) → rgba; çetlarida körinmay ketadi */
U.rang=(l,a=1)=>{let r=0,g=0,b=0;if(l<440){r=(440-l)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else r=1;const q=l<380||l>780?0:l<420?.35+.65*(l-380)/40:l>700?1-.75*(l-700)/80:1;return`rgba(${[r,g,b].map(x=>Math.round(255*q*Math.max(0,Math.min(1,x)))).join()},${a})`};
/* spektr tasmasi (380…760 nm): f(nm) uzluksiz qismi 0…1, L — [[nm, yorqinlik]…] çiziqlar */
U.tasma=(g,x,y,w,h,f,L=[],o={})=>{const a=o.a||380,b=o.b||760,X=l=>x+(l-a)/(b-a)*w;g.save();g.fillStyle='#05070d';g.fillRect(x,y,w,h);if(f)for(let i=0;i<w;i++){const l=a+(b-a)*(i+.5)/w,q=f(l);if(q>.004){g.fillStyle=U.rang(l,Math.min(1,q));g.fillRect(x+i,y,1.4,h)}}for(const[l,q]of L){if(l<a||l>b)continue;const z=Math.min(1,.25+.75*q),W=o.w||Math.max(2,w*.0055);g.globalAlpha=.28*z;g.fillStyle=U.rang(l);g.fillRect(X(l)-W*1.5,y,W*3,h);g.globalAlpha=z;g.fillRect(X(l)-W/2,y,W,h)}g.restore();return X};
U.rand=(n,s=7)=>{let x=s;return Array.from({length:n},()=>(x=(x*16807)%2147483647)/2147483647)};
})();
