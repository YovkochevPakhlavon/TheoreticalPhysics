/* Sinfda: dars bosqiçlari va soati, öquvçi yeçimini tekşiriş; Test: javob ortidagi tasavvur */
(function(){
for(const el of document.querySelectorAll('[data-dars]')){const B=[...el.querySelectorAll('.vaqt button')],P=[...el.querySelectorAll('.bosqich')],d=B.map(b=>b.dataset.d*60),S=d.map((_,i)=>d.slice(0,i).reduce((a,b)=>a+b,0)),J=d.reduce((a,b)=>a+b,0);
 const yur=el.querySelector('[data-yur]'),out=el.querySelector('output'),qol=el.querySelector('[data-qol]');let t=0,i=0,vaqt=null;
 const f=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
 const kor=()=>{B.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));P.forEach((p,k)=>p.hidden=k!==i);yur.textContent=vaqt?K.t('Töxtatiş','Pause'):K.t('Soatni yurgiziş','Start the clock');out.textContent=`${f(t)} / ${f(J)}`;qol.textContent=t>=J?K.t('Dars tugadi','The lesson is over'):K.t(`bosqiç tugaşiga ${f(S[i]+d[i]-t)} qoldi`,`${f(S[i]+d[i]-t)} left in this stage`)};
 const bor=x=>{t=Math.min(J,x);i=Math.max(0,S.findLastIndex(s=>s<=t));kor()};
 const toxta=()=>{clearInterval(vaqt);vaqt=null;kor()};
 B.forEach((b,k)=>b.addEventListener('click',()=>bor(S[k])));
 yur.addEventListener('click',()=>{if(vaqt)return toxta();if(t>=J)t=0;let a=performance.now();vaqt=setInterval(()=>{const n=performance.now();bor(t+(n-a)/1000);a=n;if(t>=J)toxta()},250);kor()});
 el.querySelector('[data-nol]').addEventListener('click',()=>{toxta();bor(0)});K.onLang(kor)}
for(const el of document.querySelectorAll('[data-ish]')){const m=el.querySelector('.msg'),z=el.querySelector('.izoh');let s='';const yoz=()=>m.textContent=s?K.t(...s):'';
 for(const b of el.querySelectorAll('ol button'))b.addEventListener('click',()=>{const x=b.dataset.x==='1';b.parentElement.className=x?'xa':'ok';s=x?['Töğri, xato şu yerda boşlangan.','Right, this is where it goes wrong.']:['Bu satr töğri yoki oldingi satrdan kelib çiqqan. Yana qarang.','This line is right, or only follows from an earlier one. Look again.'];if(x)z.hidden=false;yoz()});K.onLang(yoz)}
const T=[...document.querySelectorAll('[data-test]')],H=K.$('#hisob');if(T.length){const st=T.map(()=>null),hisob=()=>{const j=st.filter(x=>x!==null).length;H.textContent=K.t(`${T.length} savoldan ${j} tasiga javob berildi, birinçi urinişda ${st.filter(x=>x).length} tasi töğri`,`${j} of ${T.length} answered, ${st.filter(x=>x).length} right at the first try`)};
 T.forEach((el,n)=>{const B=[...el.querySelectorAll('.var button')],Q=[...el.querySelectorAll('.nq')];B.forEach((b,i)=>b.addEventListener('click',()=>{const x=b.dataset.x==='1';if(st[n]===null)st[n]=x;b.dataset.h=x?'t':'x';Q.forEach((q,k)=>q.hidden=k!==i);if(x)B.forEach(q=>q.disabled=true);hisob()}));el.nol=()=>{B.forEach(b=>{b.disabled=false;delete b.dataset.h});Q.forEach(q=>q.hidden=true)}});
 K.$('#test-qayta').addEventListener('click',()=>{st.fill(null);T.forEach(e=>e.nol());hisob();K.$('#v-test').scrollIntoView()});K.onLang(hisob)}
})();
