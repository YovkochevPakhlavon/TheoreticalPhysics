/* Mavzu boşi: şu mavzuning eskizi qöl bilan çizilgandek paydo böladi; bosilsa, qaytadan çiziladi */
(function(){const el=K.$('#band');if(!el)return;const H=el.parentElement.querySelector('.head');let q=K.still?1:0;
const cv=K.canvas(el,(g,w,h)=>{const keng=innerWidth>860,b=keng?0:[...H.children].pop().getBoundingClientRect().bottom-el.getBoundingClientRect().top;const k=24*Math.max(.6,Math.round((keng?Math.min(w*.43/12,(h-30)/8):Math.min((w-24)/12,(h-b-20)/8))/24*4)/4);
 const x=keng?Math.min(w/2+620,w-24)-12*k:(w-12*k)/2,y=keng?(h-8*k)/2:b+(h-b-8*k)/2;Daftar.eskiz(g,el.dataset.n,Math.round(x/24)*24,Math.round(y/24)*24,k,q)});
if(!K.still)K.loop(cv,dt=>{if(q<1){q=Math.min(1,q+dt/3.4);cv.draw()}});
el.parentElement.addEventListener('click',e=>{if(e.target===el){q=K.still?1:0;cv.draw()}})})();
/* siğmagan formulalarni kiçraytiriş (72 % gaça), undan uzuni yonga suriladi */
(function(){const mos=()=>document.querySelectorAll('.eq .katex-display').forEach(e=>{if(!e.offsetParent)return;const k=e.querySelector('.katex');if(!k)return;k.style.fontSize='';const r=e.scrollWidth/e.clientWidth;if(r>1.004)k.style.fontSize=Math.max(.72,.99/r)*1.08+'em'});
addEventListener('resize',mos);addEventListener('hashchange',()=>setTimeout(mos,30));document.addEventListener('click',()=>setTimeout(mos,60));if(document.fonts)document.fonts.ready.then(mos);K.onLang(()=>setTimeout(mos,30));setTimeout(mos,300)})();
