/* Til tugmalari: butun saytda bir xil "til" kaliti */
(function(){const r=document.documentElement,t=document.querySelector('title'),B=document.querySelectorAll('.til button');
const set=(l,save)=>{r.dataset.til=r.lang=l;document.title=t.dataset[l];if(save)try{localStorage.setItem('til',l)}catch(e){}for(const b of B)b.setAttribute('aria-pressed',b.dataset.l===l);for(const a of document.querySelectorAll('a[data-en]'))a.href=l==='en'?a.dataset.en:a.dataset.uz};
for(const b of B)b.addEventListener('click',()=>set(b.dataset.l,true));set(r.dataset.til==='en'?'en':'uz')})();
