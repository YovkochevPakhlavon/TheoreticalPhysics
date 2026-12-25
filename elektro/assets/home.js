/* Boş sahifa: varaqdagi maydon tanlangan mavzuga almaşadi */
(function(){
const el=K.$('#varaq'),iz=K.$('#izoh'),q=Qirindi.varaq(el,{n:0,k:1.15,joy:(w,h)=>({cx:w/2,cy:h*.5,S:Math.min(w,h)*.5})});
const I={0:['Magnit maydoni. Magnitni suring, uçidan tutib aylantiring.','The field of a magnet. Drag it, or turn it by one end.'],
101:['Ersted 1820-yilda kaşf etgan: tokli sim ham magnit. Magnit va simni suring.','Oersted found in 1820 that a wire with a current is a magnet too. Drag the magnet and the wire.'],
106:['Mumkin bölgan yöllar köp, tabiat esa bittasini tanlaydi.','Many paths are possible; nature picks one.'],
108:['Elektr maydon tezlatadi, magnit maydon buradi. Manbalarni suring.','The electric field speeds a charge up, the magnetic field turns it. Drag the sources.'],
124:['Dielektrik şar: içidagi maydon kuçsizlangan.','A dielectric sphere: the field inside is weaker.'],
125:['Yuqori çastotali tok simning yuzasidan oqadi.','A high-frequency current flows near the surface of the wire.'],
1:['Manba va uyurma: maydon bir joydan çiqadi, boşqa joyda aylanadi. Suring.','A source and a vortex: the field flows out of one and circles round the other. Drag them.'],
2:['Anizotrop kristall: maydon bir öq böylab kuçli. Qizil öqni buring.','An anisotropic crystal: the field is stronger along one axis. Turn the red axis.'],
3:['Minkovskiy tekisligi: giperbolalar va yoruğlik çiziqlari.','The Minkowski plane: hyperbolas and light lines.'],
4:['Tekis tezlanuvçan raketaning dunyo çiziği va gorizonti.','The world line of a uniformly accelerated rocket, and its horizon.'],
5:['Kondensator orasidan uçib ötayotgan elektron.','An electron flying between the plates of a capacitor.'],
6:['Yer magnit maydoni va unga öralgan zarralar.','The Earth’s magnetic field, with particles winding round it.'],
7:['Tez uçayotgan zaryad: maydoni harakatga köndalang siqilgan. Suring.','A fast charge: its field is squeezed towards the plane across the motion. Drag it.'],
8:['Töqnaşuvdan soçilgan zarralarning izlari.','Tracks of particles thrown out by a collision.'],
9:['Toraygan yöldagi oqim: kirgan zaryad çiqib ketadi.','Flow through a narrowing: whatever charge goes in comes out.'],
10:['Magnit oqimi özgarsa, atrofida uyurmaviy elektr maydon paydo böladi. Suring.','When magnetic flux changes, a circling electric field appears round it. Drag it.'],
11:['Solenoid: maydon deyarli butunlay içkarida.','A solenoid: almost all of the field is inside.'],
12:['Uçta zaryad maydoni. Zaryadlarni suring.','The field of three charges. Drag the charges.'],
13:['Ötkazgiç yuzasida maydon çiziqlari tik turadi. Zaryadni suring.','Field lines meet a conductor at right angles. Drag the charge.'],
14:['Kondensator: energiya plastinalar orasidagi maydonda.','A capacitor: the energy is in the field between the plates.'],
15:['Kvadrupol: maydoni uzoqda juda tez susayadi. Zaryadlarni suring.','A quadrupole: far away its field dies out very fast. Drag the charges.'],
16:['Qarama-qarşi tokli ikki sim. Simlarni suring.','Two wires with opposite currents. Drag the wires.'],
17:['Energiya simga yon tomondan, maydon orqali kiradi.','Energy enters a wire from the side, through the field.'],
18:['Yassi tölqin: qirindilar elektr maydonga ergaşadi.','A plane wave: the filings follow the electric field.'],
19:['Harakatdagi manba: oldinda tölqinlar ziç, orqada siyrak.','A moving source: waves are crowded in front and spread out behind.'],
20:['Tebranayotgan zaryadlardan uzilib çiqayotgan maydon.','The field breaking away from oscillating charges.']};
let n=0;const ber=k=>{if(k===n)return;n=k;q.set(k);yoz();for(const l of L)l.classList.toggle('on',+l.dataset.n===k)},yoz=()=>{iz.textContent=K.t(...I[n])};K.onLang(yoz);
const L=[...document.querySelectorAll('[data-n]')];
/* varaq ekranda turganda, röyxatning örtasidagi mavzu tanlanadi; siçqonça va klaviatura undan ustun */
let qol=0;const orta=()=>{if(performance.now()<qol)return;const kun=document.querySelector('.royxat').getBoundingClientRect(),keng=matchMedia('(min-width:901px)').matches,y=keng?innerHeight*.45:el.getBoundingClientRect().bottom+innerHeight*.16;if(L[0].getBoundingClientRect().top>y+(keng?60:30)){ber(0);return}let b=L[0],d=1e9;for(const l of L){const r=l.getBoundingClientRect(),e=Math.abs(r.top+r.height/2-y);if(e<d){d=e;b=l}}ber(+b.dataset.n)};
addEventListener('scroll',orta,{passive:true});
for(const l of L){l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){qol=performance.now()+900;ber(+l.dataset.n)}});l.addEventListener('focusin',()=>{qol=performance.now()+900;ber(+l.dataset.n)});l.addEventListener('click',()=>{qol=performance.now()+1500;ber(+l.dataset.n)})}
})();
