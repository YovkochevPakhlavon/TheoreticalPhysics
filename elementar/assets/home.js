/* Boş sahifa: stoldan dumalab tuşgan şarçaning yölini avval öquvçi (kök), keyin tabiat (qizil) çizadi */
(function(){
const el=K.$('#varaq'),C=K.C;let G=null,qol=null,farq=null,t=-1,holat='kut',nom=null;
const p=K.ctl('#h-ctl',[{k:'h',uz:'Stol balandligi',en:'Height of the table',min:.4,max:1.6,step:.1,v:1,u:'m'},{k:'v',uz:'Şarça tezligi',en:'Speed of the ball',min:.5,max:4,step:.1,v:2.4,u:['m/s','m/s']}],()=>{if(nom)tayyor(nom);else toza()});
const o=()=>EL.otish(p.v,0,p.h);
/* joylaşuv: k — 10 sm lik katak */
const joy=(w,h)=>{const keng=innerWidth>860,T=el.getBoundingClientRect().top,P=document.querySelector('.kir p').getBoundingClientRect().bottom-T,B=keng?h-46:P+300;const Q=document.querySelector('.kir p').getBoundingClientRect(),R0=Math.max(Q.left+446,Q.right),k=keng?Math.max(12,Math.floor(Math.min((h-120)/17.5,(w-R0-46)/31))):Math.max(10,Math.floor(Math.min(255/17.5,w*.76/20))),x0=keng?R0+30+k*7:w*.24;return{k,s:k*10,x0,y:B,X:x=>x0+x*k*10,Y:y=>B-y*k*10,w,keng}};
const yol=()=>{const a=o(),r=[];for(let i=0;i<=80;i++)r.push(a.at(a.T*i/80));return r};
const px=q=>q.map(([x,y])=>[G.X(x),G.Y(y)]);
function toza(){qol=null;farq=null;nom=null;t=-1;holat='kut';natija();cv.draw()}
function boshla(){farq=Daftar.farq(yol(),qol.map(([x,y])=>[x,y]));holat='uc';t=K.still?9:-.55;natija();cv.draw()}
/* odamlar köp çizadigan uç hil yöl */
const tur={togri:()=>{const L=o().L;return[[0,p.h],[L,0]]},burchak:()=>{const L=o().L;return[[0,p.h],[L*.8,p.h],[L*.86,p.h*.93],[L*.88,0]]},egri:()=>{const L=o().L;return Array.from({length:41},(_,i)=>{const x=i/40;return[x*L*1.12,p.h*(1-x**1.7)]})}};
function tayyor(n){nom=n;qol=tur[n]();boshla()}
function natija(){const R=K.$('#h-res');if(holat==='kut'){R.textContent='';return}const a=o();if(t<a.T&&!K.still){R.textContent='';return}
 const d=farq.ort*100,L=qol[qol.length-1],tus=L[1]<.12?L[0]-a.L:null,s=d<4?K.t('Deyarli ustma-ust!','Almost on top of each other!'):K.t(`Çizmangiz haqiqiy yöldan örtaça ${K.F(d,0)} sm çetda.`,`Your drawing is ${K.F(d,0)} cm off the real path on average.`);
 R.textContent=s+' '+K.t(`Şarça ${K.F(a.T,2)} s da ${K.F(a.L,2)} m nariga tuşdi`,`The ball landed ${K.F(a.L,2)} m away after ${K.F(a.T,2)} s`)+(tus===null||Math.abs(tus)<.04?'.':K.t(`, siz ${K.F(Math.abs(tus)*100,0)} sm ${tus>0?'uzoqroqni':'yaqinroqni'} körsatdingiz.`,`; you pointed ${K.F(Math.abs(tus)*100,0)} cm ${tus>0?'too far':'too short'}.`))}
const cv=K.canvas(el,(g,w,h)=>{G=joy(w,h);const{k,X,Y}=G,a=o(),st=C.ink;Daftar.qogoz(g,w,h,k*2,G.x0,G.y,5);
 if(G.keng)K.line(g,[[Math.max(26,w/2-600),0],[Math.max(26,w/2-600),h]],{color:C.energy,w:1.2});
 Daftar.yer(g,G.keng?G.x0-k*8:0,w,G.y);
 /* stol */
 const u=G.keng?7:Math.min(8,(G.x0-6)/k);K.line(g,[[X(0),Y(p.h)],[X(0)-u*k,Y(p.h)]],{color:st,w:4});K.line(g,[[X(0)-k*.9,Y(p.h)],[X(0)-k*.9,G.y]],{color:st,w:3});if(G.keng)K.line(g,[[X(0)-u*k+k*.9,Y(p.h)],[X(0)-u*k+k*.9,G.y]],{color:st,w:3});
 K.text(g,`*h* = ${K.F(p.h,1)} m`,X(0)-k*1.3,(Y(p.h)+G.y)/2,{align:'right',size:G.keng?16:13});
 if(qol)Daftar.rucka(g,px(qol),C.wave,{w:3.4});
 const q=px(yol());if(t>0)Daftar.rucka(g,q,C.energy,{w:3.4,q:Math.min(1,t/a.T)});
 if(t>=a.T){for(let i=1;i*.1<a.T;i++){const[x,y]=a.at(i*.1);Daftar.tup(g,X(x),Y(y),k*.42,C.energy,{bosh:1})}K.text(g,`*l* = ${K.F(a.L,2)} m`,X(a.L/2),G.y+27,{align:'center',color:C.energy,size:17})}
 const b=t<0?[t*p.v*(holat==='uc'?1:0)-(holat==='uc'?0:.28),p.h]:a.at(Math.min(t,a.T));Daftar.tup(g,X(b[0]),Y(b[1])-k*.5,k*.5,holat==='uc'?C.energy:C.wave);
 if(holat==='kut'){K.arrow(g,X(-.24)+k*.6,Y(p.h)-k*.5,X(-.24)+k*(1+p.v),Y(p.h)-k*.5,{color:C.green,w:2.6});Daftar.yoz(g,K.t('şu yerdan boşlab çizing','start drawing here'),X(0)+k*1.6,Y(p.h)-k*2.4,{s:G.keng?19:15});K.line(g,[[X(0)+k*2.6,Y(p.h)-k*1.9],[X(0)+k*1.2,Y(p.h)-k*.9]],{color:C.wave,w:2,dash:[2,5]})}});
Daftar.qalam(el,{joy:()=>[G.x0-G.k*2,0,G.w,G.y+20],mumkin:()=>!!G,chiz:P=>{holat='chiz';t=-1;nom=null;K.$('#h-res').textContent='';qol=[[0,p.h],...P.slice(1).map(([x,y])=>[(x-G.x0)/G.s,Math.max(0,(G.y-y)/G.s)])];cv.draw()},bitdi:P=>{if(P.length<6)return toza();qol=[[0,p.h],...P.slice(1).map(([x,y])=>[(x-G.x0)/G.s,Math.max(0,(G.y-y)/G.s)])];boshla()}});
K.btns('#h-btn',[['Töğri çiziq','Straight line',()=>tayyor('togri')],['Avval oldinga, keyin tik','Forward, then down',()=>tayyor('burchak')],['Egri çiziq','A curve',()=>tayyor('egri')],['Öçiriş','Erase',toza]]);
K.loop(cv,dt=>{if(holat!=='uc'||t>o().T+.05)return;t+=dt*.42;if(t>=o().T)natija();cv.draw()});K.onLang(()=>{natija();cv.draw()});
for(const q of document.querySelectorAll('.kontakt canvas'))K.canvas(q,(g,w,h)=>{const k=w/12;Daftar.qogoz(g,w,h,k,0,0);Daftar.eskiz(g,q.dataset.n,0,0,k)});
})();
