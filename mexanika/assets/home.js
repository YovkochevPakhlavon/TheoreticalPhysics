/* Boş sahifa: uşlab, qöyib yuborsa böladigan qöş mayatnik va har mavzuning kontakt nusxasi */
(function(){
const el=K.$('#plastinka'),p=Chaqnash.plastinka(el,{n:0,joy:(w,h)=>w>860?{cx:w*.7,cy:h*.47,S:Math.min(h*.47,w*.27)}:(()=>{const T=el.getBoundingClientRect().top,a=document.querySelector('.kir p').getBoundingClientRect().bottom-T,b=K.$('#h-ctl').getBoundingClientRect().top-T;return{cx:w/2,cy:(a+b)/2,S:Math.min(w*.47,(b-a)/2)}})()});
const c=K.ctl('#h-ctl',[{k:'f',uz:'Çaqnaş tezligi',en:'Flash rate',min:5,max:60,step:1,v:28,u:['marta/s','per s']},{k:'n',uz:'Suratdagi çaqnaşlar soni',en:'Flashes on the photograph',min:1,max:120,step:1,v:46,u:''}],()=>{p.T=1/c.f;p.N=c.n;if(K.still){p.yangi();p.cv.draw()}});
/* şarçani uşlaş: ikkala burçak siçqonçaga qarab topiladi */
const f=e=>{const J=p.joy,x=(e.offsetX-J.cx)/J.S/.47,y=(-(e.offsetY-J.cy)/J.S-.06)/.47,r=Math.min(1.999,Math.hypot(x,y)),a=Math.atan2(x,-y),b=Math.acos(r/2);p.R.boshla(a-b,a+b);p.toza();p.cv.draw()};let on=false;
el.addEventListener('pointerdown',e=>{const J=p.joy;if(Math.hypot(e.offsetX-J.cx,e.offsetY-J.cy)>J.S*1.15)return;on=p.tutildi=true;el.setPointerCapture(e.pointerId);f(e)});
el.addEventListener('pointermove',e=>{if(on)f(e);else{const J=p.joy;el.style.cursor=J&&Math.hypot(e.offsetX-J.cx,e.offsetY-J.cy)<J.S*1.15?'grab':''}});
for(const n of['pointerup','pointercancel'])el.addEventListener(n,()=>{if(!on)return;on=p.tutildi=false;if(K.still){p.yangi();p.cv.draw()}});
el.addEventListener('touchstart',e=>{const q=el.getBoundingClientRect(),t=e.touches[0],J=p.joy;if(Math.hypot(t.clientX-q.left-J.cx,t.clientY-q.top-J.cy)<J.S*1.15)e.preventDefault()},{passive:false});
for(const q of document.querySelectorAll('.kontakt canvas'))Chaqnash.suratcha(q,+q.dataset.n);
})();
