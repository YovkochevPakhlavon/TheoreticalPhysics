/* Til tugmalari: butun saytda bir xil "til" kaliti */
(function(){const r=document.documentElement,t=document.querySelector('title'),B=document.querySelectorAll('.til button');
const set=(l,save)=>{r.dataset.til=r.lang=l;document.title=t.dataset[l];if(save)try{localStorage.setItem('til',l)}catch(e){}for(const b of B)b.setAttribute('aria-pressed',b.dataset.l===l);for(const a of document.querySelectorAll('a[data-en]'))a.href=l==='en'?a.dataset.en:a.dataset.uz};
for(const b of B)b.addEventListener('click',()=>set(b.dataset.l,true));set(r.dataset.til==='en'?'en':'uz')})();
/* töliq ekran: sahifaning özi. Havola bosilsa brauzer töliq ekrandan çiqaradi, şuning uçun keyingi sahifada birinçi bosişda qaytadan yoqiladi */
(()=>{const d=document.documentElement,T=document.querySelector('.til');if(!T||!d.requestFullscreen||!document.fullscreenEnabled)return;
const b=document.createElement('button'),X=v=>{try{if(v===undefined)return sessionStorage.getItem('toliq');v?sessionStorage.setItem('toliq',1):sessionStorage.removeItem('toliq')}catch(e){}},yoq=()=>d.requestFullscreen().catch(()=>X(0));
b.type='button';b.className='toliq';b.style.cssText='display:flex;align-items:center';let ket=false;
const y=()=>{const f=document.fullscreenElement,s=d.dataset.til==='en'?(f?'Leave full screen':'Full screen'):(f?'Töliq ekrandan çiqiş':'Töliq ekran');b.title=s;b.setAttribute('aria-label',s);b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(f?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5')+'"/></svg>'};
addEventListener('pagehide',()=>{ket=true});addEventListener('pageshow',()=>{ket=false});
document.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement===d)X(1);else if(!document.fullscreenElement)setTimeout(()=>{if(!ket)X(0)},300);y()});
b.addEventListener('click',()=>{document.fullscreenElement?document.exitFullscreen():yoq()});new MutationObserver(y).observe(d,{attributes:true,attributeFilter:['data-til']});
if(X())document.addEventListener('click',e=>{if(!b.contains(e.target)&&!e.target.closest('a[href],.fs')&&!document.fullscreenElement&&X())yoq()},{once:true,capture:true});y();T.append(b)})();
