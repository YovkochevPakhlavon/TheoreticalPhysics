/* Mavzu boşidagi plastinka: şu mavzuning harakati */
(function(){const el=K.$('#band');if(!el)return;const H=el.parentElement.querySelector('.head');
Chaqnash.plastinka(el,{n:+el.dataset.n,joy:(w,h)=>{if(innerWidth>860)return{cx:w*.73,cy:h*.5,S:Math.min(h*.45,w*.16)};const b=[...H.children].pop().getBoundingClientRect().bottom-el.getBoundingClientRect().top;return{cx:w/2,cy:(h+b)/2,S:Math.min(w*.29,Math.max(40,(h-b)*.5-14))}}})})();
/* siğmagan formulalarni kiçraytiriş (72 % gaça), undan uzuni yonga suriladi */
(function(){const mos=()=>document.querySelectorAll('.eq .katex-display,.dq .katex-display').forEach(e=>{if(!e.offsetParent)return;const k=e.querySelector('.katex');if(!k)return;k.style.fontSize='';const r=e.scrollWidth/e.clientWidth;if(r>1.004)k.style.fontSize=Math.max(.72,.99/r)*1.08+'em'});
addEventListener('resize',mos);addEventListener('hashchange',()=>setTimeout(mos,30));document.addEventListener('click',()=>setTimeout(mos,60));if(document.fonts)document.fonts.ready.then(mos);K.onLang(()=>setTimeout(mos,30));setTimeout(mos,300)})();
