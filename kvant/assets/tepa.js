/* Mavzu boşidagi ekran: şu mavzuning manzarasi bitta-bitta uriliş bilan yiğiladi. Bosilsa, noldan boşlanadi */
(function(){const el=K.$('#band');if(!el)return;const b=K.$('#band-son');let n=0;const yoz=()=>{b.textContent=n.toLocaleString('en-US').replace(/,/g,'\u202f')};
const e=NUQTA.ekran(el,{n:+el.dataset.n,dona(v){if(v!==n){n=v;yoz()}}});yoz();
el.addEventListener('click',()=>e.boshla());K.$('#band-qayta').addEventListener('click',()=>e.boshla())})();
