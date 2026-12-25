/* Mavzu boşidagi varaq: qirindilar sarlavha turgan joyni boş qoldiradi */
(function(){const el=K.$('#band');if(!el)return;const H=el.parentElement.querySelector('.head'),kiçik=()=>innerWidth<861;
const q=Qirindi.varaq(el,{n:+el.dataset.n,k:1.1,kes:true,joy:(w,h)=>{if(!kiçik())return{cx:w*.735,cy:h*.5,S:Math.min(h*.5,w*.2)};const b=[...H.children].pop().getBoundingClientRect().bottom-el.getBoundingClientRect().top;return{cx:w/2,cy:(h+b)/2+4,S:Math.min(w*.46,Math.max(40,(h-b)*.5-8))}},
bosh:()=>{const r=el.getBoundingClientRect();return[...H.children].map(e=>{const R=document.createRange();R.selectNodeContents(e);const b=[...R.getClientRects()].filter(q=>q.width>2);if(!b.length)return[0,0,0,0];const m=12;return[Math.min(...b.map(q=>q.left))-r.left-m,Math.min(...b.map(q=>q.top))-r.top-m*.6,Math.max(...b.map(q=>q.right))-r.left+m,Math.max(...b.map(q=>q.bottom))-r.top+m*.6]})}});
K.onLang(()=>q.yangi());if(document.fonts)document.fonts.ready.then(()=>q.yangi())})();

/* siğmagan formulalarni kiçraytiriş (72 % gaça), undan uzuni yonga suriladi */
(function(){const mos=()=>document.querySelectorAll('.eq .katex-display,.dq .katex-display').forEach(e=>{if(!e.offsetParent)return;const k=e.querySelector('.katex');if(!k)return;k.style.fontSize='';const r=e.scrollWidth/e.clientWidth;if(r>1.004)k.style.fontSize=Math.max(.72,.99/r)*1.08+'em'});
addEventListener('resize',mos);addEventListener('hashchange',()=>setTimeout(mos,30));document.addEventListener('click',()=>setTimeout(mos,60));if(document.fonts)document.fonts.ready.then(mos);K.onLang(()=>setTimeout(mos,30));setTimeout(mos,300)})();
