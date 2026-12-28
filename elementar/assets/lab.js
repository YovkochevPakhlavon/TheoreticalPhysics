/* Virtual laboratoriya qolipi (LAB): variant, jurnal jadvali, hisob satrlari, öquvçi çizadigan töğri çiziq, xulosa.
   Öquvçi asbob körsatkiçini özi öqib jadvalga yozadi; birinçi qatorning hisobini özi bajaradi, qolganini kompyuter davom ettiradi. */
(function(){
const L=window.LAB={},C=K.C,t=K.t,j=p=>p==null?'':typeof p==='string'?p:t(...p);
const son=L.son=s=>{s=String(s).trim().replace(/[\s\u00a0]/g,'').replace(',','.').replace('−','-').replace(/[·*x×]10\^?/,'e');return s&&isFinite(+s)?+s:NaN};
L.mos=(v,h,tol)=>Math.abs(v-h)<=tol*(1+1e-6)+1e-9;
/* variant raqami özgarsa, hammasi yangilanadi */
L.variant=on=>{const el=K.$('#l-var');let v=1;try{v=+sessionStorage.getItem('lab-variant')||1}catch(e){}el.value=v;const f=()=>{const x=Math.min(30,Math.max(1,Math.round(+el.value)||1));el.value=x;try{sessionStorage.setItem('lab-variant',x)}catch(e){}on(x)};el.addEventListener('change',f);setTimeout(f,0);return()=>+el.value};
/* o: nom, n, bosh(i) qator nomi, ust:[{k,s,d (köriniş xonalari),tur:'h' hisob,f(q,i),tol,yol(q,i)}], tek(i,k,v,J)→[ok,izoh], nam(i,J)→{k:son}, faol(i,k), on(J) */
L.jadval=(sel,o)=>{const el=K.$(sel),n=o.n,J={q:Array.from({length:n},()=>({})),el},bil={},xat={};let xab=null,xx=false,fk=null;
 el.innerHTML='<table><caption></caption><thead><tr></tr></thead><tbody></tbody></table>';const msg=document.createElement('p');msg.className='jmsg';msg.setAttribute('aria-live','polite');el.after(msg);J.msg=msg;
 const cap=el.querySelector('caption'),hr=el.querySelector('thead tr'),tb=el.querySelector('tbody'),I=[];
 for(let i=0;i<n;i++){const tr=document.createElement('tr'),a=document.createElement('td');tr.append(a);I.push({});I[i].bosh=a;
  for(const c of o.ust){const td=document.createElement('td'),x=document.createElement('input');x.type='text';x.inputMode='decimal';x.autocomplete='off';td.append(x);tr.append(td);I[i][c.k]=x;
   x.addEventListener('focus',()=>{fk=[i,c.k];if(c.tur!=='h'){J.fa=[i,c.k];o.faol&&o.faol(i,c.k)}bel()});x.addEventListener('blur',()=>{fk=null;bel()});x.addEventListener('change',()=>kir(i,c,x.value))}
  const td=document.createElement('td'),b=document.createElement('button');b.className='och';b.textContent='×';b.addEventListener('click',()=>{J.q[i]={};xab=null;yan()});td.append(b);tr.append(td);tb.append(tr);I[i].och=b}
 const olc=o.ust.filter(c=>c.tur!=='h'),his=o.ust.filter(c=>c.tur==='h');
 const tayyor=J.tayyor=i=>olc.every(c=>J.q[i][c.k]!==undefined),ket=c=>v=>(c.fm?c.fm(v):K.F(v,c.d));
 const bel=()=>{for(let i=0;i<n;i++)for(const c of o.ust)I[i][c.k].classList.toggle('faol',!!J.fa&&J.fa[0]===i&&J.fa[1]===c.k&&J.q[i][c.k]===undefined)};
 const kir=(i,c,raw)=>{const x=I[i][c.k];if(!raw.trim()){delete J.q[i][c.k];xab=null;return yan()}const v=son(raw);let ok=false,s=null;
  if(isNaN(v))s=['Son yozing, masalan 12,4.','Type a number, for example 12.4.'];
  else if(c.tur==='h'){const h=c.f(J.q[i],i,J);ok=L.mos(v,h,c.abs??(c.tol??.012)*Math.abs(h));if(!ok){xat[c.k]=(xat[c.k]||0)+1;s=c.yol(J.q[i],i,J);if(xat[c.k]>2){ok=true;s=[`Namuna: ${j(s)} = ${K.t(ket(c)(h),ket(c)(h))}`,`Worked for you: ${j(s)} = ${ket(c)(h)}`]}}if(ok)bil[c.k]=true}
  else{const r=o.tek(i,c.k,v,J);ok=r[0];s=r[1]}
  if(ok)J.q[i][c.k]=c.tur==='h'?c.f(J.q[i],i,J):v;else delete J.q[i][c.k];xab=s;xx=!ok;yan();if(!ok&&!isNaN(v)){x.value=raw;x.dataset.h='x'}
  if(ok){const k=o.ust.indexOf(c),q=o.ust.slice(k+1).find(z=>J.q[i][z.k]===undefined);const u=q?[i,q.k]:i+1<n?[i+1,o.ust[0].k]:null;if(u&&(!fk||document.activeElement===x)){const z=I[u[0]][u[1]];if(!z.disabled&&document.activeElement!==document.body)z.focus({preventScroll:true})}}};
 const yan=J.yan=()=>{for(let i=0;i<n;i++){if(tayyor(i)){for(const c of his)if(bil[c.k]||J.hamma){const h=c.f(J.q[i],i,J);if(h!=null&&isFinite(h))J.q[i][c.k]=h;else delete J.q[i][c.k]}}else for(const c of his)delete J.q[i][c.k];
   for(const c of o.ust){const x=I[i][c.k],v=J.q[i][c.k];x.value=v===undefined?'':ket(c)(v);x.readOnly=v!==undefined;if(v===undefined)delete x.dataset.h;else x.dataset.h='t';x.disabled=v===undefined&&c.tur==='h'&&(!tayyor(i)||(c.f(J.q[i],i,J)==null))}I[i].och.style.visibility=olc.length&&Object.keys(J.q[i]).length?'visible':'hidden'}
  bel();msg.innerHTML=j(xab);msg.className='jmsg'+(xx&&xab?' x':'');o.on&&o.on(J)};
 J.toliq=()=>J.q.every((q,i)=>o.ust.every(c=>q[c.k]!==undefined));J.ol=k=>J.q.map(q=>q[k]).filter(v=>v!==undefined);
 J.toza=()=>{for(const k in bil)delete bil[k];for(const k in xat)delete xat[k];J.hamma=false;J.q=J.q.map(()=>({}));J.fa=null;xab=null;yan()};
 J.namuna=()=>{J.hamma=true;for(let i=0;i<n;i++)if(olc.length&&!tayyor(i))J.q[i]={...o.nam(i,J)};xab=null;yan()};J.xabar=(s,x)=>{xab=s;xx=x;msg.innerHTML=j(xab);msg.className='jmsg'+(x?' x':'')};
 J.kor=b=>{el.hidden=msg.hidden=!b};
 /* navbatdagi böş katak: asbob şunga moslanadi */
 J.navbat=()=>{for(let i=0;i<n;i++)for(const c of olc)if(J.q[i][c.k]===undefined)return[i,c.k];return null};
 K.onLang(()=>{cap.innerHTML=j(o.nom);hr.innerHTML=`<th>${o.bosh?j(o.boshNom||''):'№'}</th>`+o.ust.map(c=>`<th>${j(c.s)}</th>`).join('')+'<th></th>';for(let i=0;i<n;i++){I[i].bosh.innerHTML=o.bosh?j(o.bosh(i)):i+1;I[i].och.setAttribute('aria-label',t('Qatorni öçiriş','Clear the row'));for(const c of o.ust)I[i][c.k].setAttribute('aria-label',`${i+1}, ${j(c.s).replace(/<[^>]+>/g,'')}`)}yan()});return J};
/* hisob satrlari: [{k,s,u,d,f() → son yoki null,tol,abs,yol}] */
L.hisob=(o,on)=>{const el=K.$('#his'),H={v:{}},R=[];let hamma=false;
 for(const c of o){const d=document.createElement('div');d.innerHTML='<label></label><input type="text" inputmode="decimal" autocomplete="off"><span class="u"></span><p class="izh"></p>';el.append(d);const x=d.querySelector('input'),lb=d.querySelector('label');x.id='his-'+c.k;lb.htmlFor=x.id;const r={c,d,x,y:d.querySelector('.izh'),lb,u:d.querySelector('.u'),n:0};R.push(r);
  x.addEventListener('change',()=>{const h=c.f(H.v);if(!x.value.trim()){delete H.v[c.k];r.xa=0;return yan()}const v=son(x.value);if(L.mos(v,h,c.abs??(c.tol??.02)*Math.abs(h))){H.v[c.k]=h;r.xa=0;r.oz=x.value}else{delete H.v[c.k];r.xa=1;if(++r.n>2){H.v[c.k]=h;r.xa=2;r.oz=null}}const s=x.value;yan();if(r.xa===1){x.value=s;x.dataset.h='x'}})}
 const fm=(c,v)=>c.fm?c.fm(v):K.F(v,c.d);
 const yan=H.yan=()=>{for(const r of R){const h=r.c.f(H.v);if(h==null||!isFinite(h)){delete H.v[r.c.k];r.xa=0;r.oz=null}else if(hamma)H.v[r.c.k]=h;else if(H.v[r.c.k]!==undefined&&!L.mos(H.v[r.c.k],h,1e-6*Math.abs(h)))delete H.v[r.c.k];
   const v=H.v[r.c.k];r.x.disabled=h==null||!isFinite(h);r.x.readOnly=v!==undefined;r.x.value=v===undefined?'':fm(r.c,v);if(v===undefined)delete r.x.dataset.h;else r.x.dataset.h='t';r.y.className='izh'+(r.xa?' x':'');r.y.innerHTML=(r.xa===1?t('Hali töğri emas. ','Not right yet. '):r.xa===2?t('Namuna sifatida hisoblab berildi. ','Worked out for you as an example. '):'')+j(r.c.yol)}on&&on(H)};
 H.toza=()=>{H.v={};hamma=false;for(const r of R){r.n=0;r.xa=0}yan()};H.namuna=()=>{hamma=true;yan()};K.onLang(()=>{for(const r of R){r.lb.innerHTML=j(r.c.s);r.u.innerHTML=j(r.c.u)}yan()});return H};
/* grafik: nuqtalar jadvaldan, töğri çiziqni öquvçi ikki uçidan uşlab qöyadi. o: x,y (funksiya), xl, yl, nuq(), uc (boşlanğiç, öqlar ulişida), fx, fy (uç koordinatasi yozuvi) */
L.grafik=o=>{const el=K.$('#grafik'),G={uc:null,mosmi:false};let A=null,u=-1;const X=()=>typeof o.x==='function'?o.x():o.x,Y=()=>typeof o.y==='function'?o.y():o.y;
 const bosh=()=>{const x=X(),y=Y();G.uc=o.uc.map(([a,b])=>[x[0]+(x[1]-x[0])*a,y[0]+(y[1]-y[0])*b])};
 const cv=G.cv=K.canvas(el,(g,w,h)=>{A=K.axes(g,w,h,{x:X(),y:Y(),xl:j(o.xl),yl:j(o.yl),l:o.l||54,t:30});if(!G.uc)bosh();const[a,b]=G.uc,k=(b[1]-a[1])/(b[0]-a[0]||1e-9);K.clip(g,A,()=>{const[x0,x1]=X();K.line(g,[[A.X(x0),A.Y(a[1]+k*(x0-a[0]))],[A.X(x1),A.Y(a[1]+k*(x1-a[0]))]],{w:2.4,color:C.wave})});
  for(const[x,y]of o.nuq())Daftar.tup(g,A.X(x),A.Y(y),5.5,C.energy);G.uc.forEach(([x,y],i)=>{const px=A.X(x),py=A.Y(y);g.beginPath();g.arc(px,py,9,0,7);g.fillStyle=C.bg;g.fill();g.lineWidth=3;g.strokeStyle=C.wave;g.stroke();const q=(k>0)===!i,yn=q?py>A.b-34:py<A.t+30;K.text(g,`(${o.fx(x)}; ${o.fy(y)})`,yn?px+(i?-16:16):px,yn?py+(q?14:-1):q?py+28:py-16,{align:i?'right':'left',size:15,color:C.wave,max:w})});o.ustiga&&o.ustiga(g,A,G)});
 G.k=()=>{const[a,b]=G.uc;return(b[1]-a[1])/(b[0]-a[0]||1e-9)};G.b=()=>G.uc[0][1]-G.k()*G.uc[0][0];
 const izoh=()=>{const P=o.nuq(),e=K.$('#g-izoh');if(P.length<2){e.innerHTML=t('Nuqtalar jadval tölgan sari paydo böladi. Keyin kök çiziqning ikki uçini suring.','The points appear as you fill in the table. Then drag the two ends of the blue line.');return}const m=EL.mnk(P),y=Y();let s=0;for(const[x]of P)s=Math.max(s,Math.abs(G.k()*x+G.b()-m.k*x-m.b));s/=y[1]-y[0];G.yaxshi=s<(o.aniq||.035);e.innerHTML=(G.yaxshi?t('Çiziq nuqtalarga yaxşi mos tuşdi. ','The line fits the points well. '):t('Çiziq hali nuqtalar orasidan ötmayapti: iloji boriça hammasiga yaqin ötkazing. ','The line does not pass among the points yet: bring it as close to all of them as you can. '))+(o.izoh?j(o.izoh(G)):'')};
 const sur=(x,y)=>{if(u<0||!A)return;const xx=X(),yy=Y(),m=(yy[1]-yy[0])/(A.b-A.t);G.uc[u]=[Math.min(xx[1],Math.max(xx[0],A.inv(x))),Math.min(yy[1],Math.max(yy[0],yy[0]+(A.b-y)*m))];cv.draw();izoh();o.on&&o.on()};
 el.addEventListener('pointerdown',e=>{if(!A)return;const d=G.uc.map(([x,y])=>Math.hypot(A.X(x)-e.offsetX,A.Y(y)-e.offsetY));u=d[0]<d[1]?0:1;if(d[u]>70)u=-1;else{try{el.setPointerCapture(e.pointerId)}catch(x){}}});el.addEventListener('pointermove',e=>{if(e.buttons)sur(e.offsetX,e.offsetY)});for(const n of['pointerup','pointercancel'])el.addEventListener(n,()=>{u=-1});
 G.eng=()=>{const P=o.nuq();if(P.length<2)return;const m=EL.mnk(P),x=X(),y=Y(),f=q=>{let v=m.k*q+m.b;v=Math.min(y[1],Math.max(y[0],v));return[(v-m.b)/m.k,v]};G.uc=o.uc.map(([a])=>f(x[0]+(x[1]-x[0])*a));cv.draw();izoh();o.on&&o.on()};
 K.btns('#g-btn',[['Eng mos çiziqni körsat','Show the best line',G.eng]]);
 G.yan=()=>{cv.draw();izoh()};G.toza=()=>{bosh();G.yan()};K.onLang(()=>{izoh();cv.draw()});return G};
/* xulosa: royxat [[uz,en]…], tek(i) → [ok,uz,en] */
L.xulosa=(list,tek)=>{const s=K.$('#x-sel'),m=K.$('#x-msg');let r=null;list.unshift(['Tanlang','Choose']);list.forEach((_,i)=>s.add(new Option('',i)));const y=()=>{list.forEach((q,i)=>s.options[i].text=j(q));m.innerHTML=r?(r[0]?t('Töğri. ','Correct. '):'')+t(r[1],r[2]):''};K.$('#x-btn').addEventListener('click',()=>{r=+s.value?tek(+s.value-1):[0,'Avval javobni tanlang.','Choose an answer first.'];y()});K.onLang(y);return{toza(){r=null;s.value=0;y()}}};
/* jurnal tugmalari */
L.tugma=(nam,toza)=>{let q=0;K.btns('#l-jb',[['Namuna bilan töldiriş','Fill in with a sample',nam],['Tozalaş','Clear',toza],['Çop etiş','Print',()=>print()]])};
/* öqituvçi jadvali: ust [[uz,en]…], qator(v) → [html…] */
L.kalit=(ust,qator)=>{const d=K.$('#kalit'),e=d.querySelector('.tb'),y=()=>{if(d.open)e.innerHTML=`<table><tr><th>${t('Variant','Variant')}</th>${ust.map(u=>`<th>${j(u)}</th>`).join('')}</tr>${Array.from({length:30},(_,i)=>`<tr><td>${i+1}</td>${qator(i+1).map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`};d.addEventListener('toggle',y);K.onLang(y)};
L.holat=()=>{let s=null;const e=K.$('#l-hol'),y=()=>{e.innerHTML=j(typeof s==='function'?s():s)};K.onLang(y);return x=>{s=x;y()}};
/* ---------- asboblar ---------- */
/* strelkali ölçagiç: 0…max, n bölim, har m-bölimda son */
L.shkala=(g,x,y,r,v,max,n,m,s,c)=>{g.save();g.beginPath();g.arc(x,y,r,Math.PI,0);g.lineTo(x+r,y+r*.28);g.lineTo(x-r,y+r*.28);g.closePath();g.fillStyle=C.bg;g.fill();g.lineWidth=3;g.strokeStyle=C.ink;g.stroke();const A=q=>Math.PI*(1.1+.8*Math.max(-.02,Math.min(1.03,q)));
 for(let i=0;i<=n;i++){const a=A(i/n),b=i%m===0,k=b?.78:i%(m/2)===0?.83:.87;K.line(g,[[x+r*.93*Math.cos(a),y+r*.93*Math.sin(a)],[x+r*k*Math.cos(a),y+r*k*Math.sin(a)]],{w:b?2.4:1.2});if(b)K.text(g,K.F(max*i/n,max*m/n%1?1:0),x+r*.67*Math.cos(a),y+r*.67*Math.sin(a)+5,{align:'center',size:Math.max(13,r*.1),halo:0})}
 const a=A(v/max);K.line(g,[[x,y],[x+r*.9*Math.cos(a),y+r*.9*Math.sin(a)]],{w:2,color:c});Daftar.tup(g,x,y,6,C.ink);K.text(g,s,x,y-r*.26,{align:'center',size:Math.max(16,r*.16),color:c,halo:0});g.restore()};
/* yorliqli raqamli tablo */
L.tablo=(g,x,y,w,h,s,c=C.ink)=>{U.quti(g,x,y,w,h,{c:C.ink,w:2.6,f:C.potl,op:.18});K.text(g,s,x,y+h*.22,{align:'center',size:h*.62,color:c,halo:0})};
})();
