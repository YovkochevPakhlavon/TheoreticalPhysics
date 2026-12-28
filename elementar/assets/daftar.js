/* Daftar: katak qoğoz, kök ruçka bilan başorat çiziş, qizil ruçka bilan haqiqiy yöl, qölyozma yozuv */
(function(){
const D=window.Daftar={},C=K.C,root=document.documentElement;
/* daftar / doska */
const tema=()=>root.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),bel=()=>{for(const b of document.querySelectorAll('.yuza button'))b.setAttribute('aria-pressed',b.dataset.y===tema())};
for(const b of document.querySelectorAll('.yuza button'))b.addEventListener('click',()=>{root.dataset.theme=b.dataset.y;try{localStorage.setItem('elementar-yuza',b.dataset.y)}catch(e){}bel()});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',bel);bel();
D.doska=()=>tema()==='dark';
/* katak: k — tomoni (px), (x0,y0) — çiziqlardan biri ötadigan nuqta; kat — har neçançi çiziq töqroq */
D.qogoz=(g,w,h,k,x0=0,y0=0,kat=0)=>{const f=(a,m,v)=>{for(let i=Math.ceil(-a/k);a+i*k<=m;i++){const p=Math.round(a+i*k)+.5;g.globalAlpha=kat&&i%kat===0?1:.5;g.beginPath();v?(g.moveTo(p,0),g.lineTo(p,h)):(g.moveTo(0,p),g.lineTo(w,p));g.stroke()}};g.save();g.lineWidth=1;g.strokeStyle=C.line;f(x0,w,1);f(y0,h,0);g.restore()};
/* yumaloq uçli ruçka çiziği; q — necha qismi çizilgani (0..1) */
D.rucka=(g,p,c,o={})=>{if(p.length<2)return;const n=o.q===undefined?p.length:Math.max(2,Math.ceil(p.length*o.q));g.save();g.lineCap=g.lineJoin='round';g.globalAlpha=o.a??1;K.line(g,n<p.length?p.slice(0,n):p,{color:c,w:o.w||3,dash:o.dash});g.restore()};
D.yoz=(g,s,x,y,o={})=>{g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);g.font=`${o.s||17}px Yozuv,Andika,cursive`;g.textAlign=o.a||'left';if(o.halo!==0){g.strokeStyle=C.bg;g.lineWidth=5;g.lineJoin='round';g.strokeText(s,0,0)}g.fillStyle=o.c||C.wave;g.fillText(s,0,0);const W=g.measureText(s).width;g.restore();return W};
/* töp yoki şarça: qizil yoki kök böyoqda, ruçkada tuşirilgandek */
D.tup=(g,x,y,r,c,o={})=>{g.save();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=o.bosh?C.bg:c;g.globalAlpha=o.a??1;g.fill();g.lineWidth=o.w||2;g.strokeStyle=c;g.stroke();g.restore()};
/* ştrixlangan yer: çiziqdan pastga qiya çiziqçalar */
D.yer=(g,x0,x1,y,c=C.ink)=>{K.line(g,[[x0,y],[x1,y]],{color:c,w:2});g.save();g.globalAlpha=.45;for(let x=x0+9;x<x1;x+=13)K.line(g,[[x,y],[x-9,y+9]],{color:c,w:1.2});g.restore()};
/* ikki uçli ölçov strelkasi */
D.ulcov=(g,a,b,c,s,o={})=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<14)return;const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];K.arrow(g,...m,...a,{color:c,w:1.5,head:8});K.arrow(g,...m,...b,{color:c,w:1.5,head:8});if(s)K.text(g,s,m[0]+(o.dx||0),m[1]+(o.dy??-8),{color:c,align:o.al||'center',size:o.s||16})};
/* qöl bilan çiziş. joy() — çiziş mumkin bölgan soha [x0,y0,x1,y1]; bitdi(nuqtalar) */
D.qalam=(el,o)=>{let P=null;const ic=(x,y)=>{const j=o.joy();return x>=j[0]&&y>=j[1]&&x<=j[2]&&y<=j[3]};
 el.addEventListener('pointerdown',e=>{if(!ic(e.offsetX,e.offsetY)||(o.mumkin&&!o.mumkin()))return;try{el.setPointerCapture(e.pointerId)}catch(x){}P=[[e.offsetX,e.offsetY]];o.boshi&&o.boshi();o.chiz(P)});
 el.addEventListener('pointermove',e=>{if(!P)return;const L=P[P.length-1];for(const q of(e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e])){const x=q.offsetX??e.offsetX,y=q.offsetY??e.offsetY;if(Math.hypot(x-L[0],y-L[1])>2)P.push([x,y])}o.chiz(P)});
 for(const n of['pointerup','pointercancel'])el.addEventListener(n,()=>{if(!P)return;const p=P;P=null;o.bitdi(D.silliq(p))})};
/* qöl titroğini yumşatiş */
D.silliq=p=>{for(let k=0;k<3&&p.length>4;k++)p=p.map((q,i)=>i&&i<p.length-1?[(p[i-1][0]+2*q[0]+p[i+1][0])/4,(p[i-1][1]+2*q[1]+p[i+1][1])/4]:q);return p};
/* siniq çiziqning x dagi y i (birinçi ötiş); topilmasa null */
D.yda=(p,x)=>{for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i];if((a<=x&&c>=x)||(a>=x&&c<=x))return c===a?b:b+(d-b)*(x-a)/(c-a)}return null};
/* ikki egri çiziq orasidagi örtaça va eng katta masofa: a ning har nuqtasidan b gaça */
D.farq=(a,b)=>{let S=0,M=0,n=0;const q=K.walk(a),m=60;for(let i=0;i<=m;i++){const[x,y]=q.at(q.len*i/m);let d=1e9;for(let j=1;j<b.length;j++){const[u,v]=b[j-1],dx=b[j][0]-u,dy=b[j][1]-v,L=dx*dx+dy*dy||1,s=Math.max(0,Math.min(1,((x-u)*dx+(y-v)*dy)/L));d=Math.min(d,Math.hypot(x-u-s*dx,y-v-s*dy))}S+=d;n++;M=Math.max(M,d)}return{ort:S/n,max:M}};
/* başorat tugmalari: birini tanlagaç, on(kalit) */
D.taxmin=(id,savol,opts,on)=>{const el=K.$(id);el.innerHTML=`<b></b><span class="seg" id="${el.id}-s"></span>`;K.onLang(()=>el.firstChild.textContent=K.t(...savol));return K.seg('#'+el.id+'-s',opts,null,on)};
/* tangalar urilgandagi qisqa ovoz */
let ac=null;D.taq=(f=1900)=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;o.type='triangle';v.gain.setValueAtTime(.22,t);v.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+.18)}catch(e){}};
if(document.fonts)document.fonts.load('17px Yozuv','aşğ').then(K.redraw,()=>{});
})();
