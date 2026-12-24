/* Til tugmalari (kvant bölimi bilan bir xil "til" kaliti) */
(function(){const r=document.documentElement,B=document.querySelectorAll('.til button');
const set=(l,save)=>{r.dataset.til=r.lang=l;document.title=l==='en'?'Theoretical physics':'Nazariy fizika';if(save)try{localStorage.setItem('til',l)}catch(e){}for(const b of B)b.setAttribute('aria-pressed',b.dataset.l===l)};
for(const b of B)b.addEventListener('click',()=>set(b.dataset.l,true));set(r.dataset.til==='en'?'en':'uz')})();
