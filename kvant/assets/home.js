/* Boş sahifa: ikki tirqişli tajriba va har mavzuning kiçik ekrani */
(function(){
const $=K.$,s=$('#son'),soz={kuzat:false};let n=0;const yoz=()=>{s.textContent=n.toLocaleString('en-US').replace(/,/g,'\u202f')};
const e=NUQTA.ekran($('#ekran'),{n:0,zich:26,sozla:soz,vaqt:16,chaq:5,dona(v){if(v!==n){n=v;yoz()}}});yoz();
K.seg('#kuzat',[[0,'Kuzatilmaydi','Not watched'],[1,'Kuzatiladi','Watched']],0,v=>{soz.kuzat=!!v;e.boshla();ayt()});
K.btns('#ish',[['Noldan boşlaş','Start from zero',()=>e.boshla()]]);$('#ekran').addEventListener('click',()=>e.boshla());
const ayt=()=>{$('#ayt').textContent=soz.kuzat?K.t('Har bir elektronning yöli aniqlandi, yöl-yöl manzara yöqoldi.','The path of every electron is known, and the stripes are gone.'):K.t('Hech kim qaramaganda elektronlar yöl-yöl bölib tuşadi.','When nobody watches, the electrons land in stripes.').replace('Hech','Heç')};K.onLang(ayt);
/* kiçik ekranlar: körinişi bilan yiğila boşlaydi */
for(const c of document.querySelectorAll('.katak canvas')){const q=NUQTA.ekran(c,{n:+c.dataset.n,zich:20,ol:1.6,vaqt:7,chaq:2.6}),a=c.closest('a');if(a)a.addEventListener('pointerenter',()=>{if(q.tugadi&&!K.still)q.boshla()})}
})();
