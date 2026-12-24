/* 7-mavzu: tunnel effekti. Hisoblar physics.js da. */
(function(){
const {$,t,F,G,S,C,line,area,text,dot,axes,clip,fn}=K,L10=Math.LN10,LN2=Math.log10(Math.LN2);
const it=s=>`<i class="mm">${s}</i>`,eps=1e-9;
const playLab=(b,on)=>{b.textContent=on?t('Töxtatiş','Pause'):t('Davom ettiriş','Play')};
/* ================= 7.1 töşiq ================= */
(function(){
 let P=null,Tr=null,W=10,run=!K.still,done=false,ph=0,acc=0,curve=[];
 const c=K.ctl('#v1-ctl',[
  {k:'E',uz:'Energiya '+it('E'),en:'Energy '+it('E'),min:.1,max:10,step:.01,v:1,u:'eV'},
  {k:'V',uz:'Töşiq balandligi '+it('V')+'<sub>0</sub>',en:'Barrier height '+it('V')+'<sub>0</sub>',min:.1,max:10,step:.01,v:2,u:'eV'},
  {k:'a',uz:'Töşiq kengligi '+it('a'),en:'Barrier width '+it('a'),min:.05,max:3,step:.01,v:.3,u:'nm'},
  {k:'w',uz:'Töşiqlar orasi',en:'Gap between barriers',min:.1,max:4,step:.01,v:.8,u:'nm'},
  {k:'m',uz:'Zarra massasi '+it('m'),en:'Particle mass '+it('m'),min:.05,max:5,step:.01,v:1,log:true,u:['mₑ','mₑ']}],k=>{upd(k!=='E')});
 const mode=K.seg('#v1-mode',[['p','Tölqin paketi','Wave packet'],['s','Statsionar holat','Stationary state']],'p',()=>{reset();out();cv.draw()});
 const shape=K.seg('#v1-shape',[[1,'Bitta töşiq','One barrier'],[2,'Qöş töşiq','Double barrier']],1,()=>upd(true));
 const mag=K.seg('#v1-mag',[[1,'×1','×1'],[10,'×10','×10'],[100,'×100','×100']],1,()=>cv.draw());
 const lg=K.seg('#v1-log',[[0,'Oddiy şkala','Linear scale'],[1,'Logarifmik','Logarithmic']],0,()=>pl.draw());
 const segs=()=>shape.v===1?[{w:c.a,V:c.V}]:[{w:c.a,V:c.V},{w:c.w,V:0},{w:c.a,V:c.V}],len=()=>shape.v===1?c.a:2*c.a+c.w;
 /* tor rezonans çöqqilarini aniqlaştiriş */
 function peaks(){if(shape.v===1)return;const f=E=>Math.log10(QM.transfer(E,segs(),c.m).T),add=[];for(let i=1;i<curve.length-1;i++)if(curve[i][1]>curve[i-1][1]&&curve[i][1]>=curve[i+1][1]){let a=curve[i-1][0],b=curve[i+1][0];for(let k=0;k<60;k++){const u=a+(b-a)/3,v=b-(b-a)/3;f(u)<f(v)?a=u:b=v;add.push([u,f(u)],[v,f(v)])}}curve=curve.concat(add).sort((p,q)=>p[0]-q[0])}
 function reset(){const k=Math.sqrt(c.m*c.E/QM.H2M),L=len();
  if(mode.v==='p'){const s=Math.max(1.2,5/k);W=Math.max(9*s,L*1.6);const xc=-5*s;P=new QM.Packet({x0:-3.1*W,x1:3.1*W+L,dx:Math.min(.25/k,.025*s,c.a/4),E:c.E,sigma:s,xc,segs:segs(),mu:c.m});P.end=(-xc+L+6.2*s)/P.v;P.peak=1/(Math.sqrt(2*Math.PI)*s);done=false;
   if(K.still){while(P.t<P.end)P.step(10);done=true}}
  else{P=null;W=Math.max(2.2*L,3.2*2*Math.PI/k)}}
 function upd(all){c.show('w',shape.v===2);Tr=QM.transfer(c.E,segs(),c.m);if(all){curve=[];const n=1600;for(let i=1;i<=n;i++){const E=10*i/n;curve.push([E,Math.log10(QM.transfer(E,segs(),c.m).T)])}peaks()}
  reset();out();cv.draw();pl.draw();lab()}
 const lnT=()=>shape.v===1?QM.lnTrect(c.E,c.V,c.a,c.m):Math.log(Tr.T);
 function out(){const l=lnT(),k=QM.kap(c.V,c.E,c.m),un=c.E<c.V;
  K.out('#v1-out',[[t('Ötiş koeffitsiyenti ','Transmission coefficient ')+it('T'),S(l/L10),1],[t('Qaytiş koeffitsiyenti ','Reflection coefficient ')+it('R'),1-Math.exp(l)<1e-12?'0':S(Math.log10(1-Math.exp(l)))],
   [t('Klassik zarra uçun ','For a classical particle ')+it('T'),un?'0':'1'],un&&[it('κ'),F(k,2)+' nm<sup>−1</sup>'],un&&[it('κa'),F(k*c.a,2)],
   un&&shape.v===1&&[t('Taqribiy formula','Approximate formula'),(k*c.a>1?S(QM.lnTthick(c.E,c.V,c.a,c.m)/L10):t(it('κa')+' kiçik, yaramaydi','not valid, '+it('κa')+' is small'))],
   mode.v==='p'&&[t('Paketning ötgan qismi','Transmitted part of the packet'),'<span id="v1-live"></span>']]);live()}
 const live=()=>{const e=$('#v1-live');if(e&&P)e.textContent=F(100*P.prob(len(),1e9),2)+' %'};
 const cv=K.canvas($('#c1'),(g,w,h)=>{const L=len(),l=-W,r=L+W,X=x=>(x-l)/(r-l)*w,pk=mode.v==='p',y0=pk?h-34:h*.62,Vm=Math.max(c.V,c.E)*1.22,top=pk?40:34,Y=v=>y0-v/Vm*(y0-top);
  let x=0;for(const s of segs()){if(s.V){g.fillStyle=C.pot;const a=X(x),b=Math.max(X(x+s.w),a+3);g.globalAlpha=.75;g.fillRect(a,Y(s.V),b-a,y0-Y(s.V));g.globalAlpha=1;line(g,[[a,y0],[a,Y(s.V)],[b,Y(s.V)],[b,y0]],{color:C.potl,w:1.6})}x+=s.w}
  line(g,[[0,y0],[w,y0]],{color:C.mut,w:1});line(g,[[0,Y(c.E)],[w,Y(c.E)]],{color:C.energy,w:1.8,dash:[8,6]});
  const M=mag.v,m=[],e=[],N=Math.min(1400,Math.round(w*1.5));
  if(pk){const q=(y0-top-6)/(P.peak*2.3);const run=(a,b,k)=>{const p=[];for(let i=Math.round((a-P.x0)/P.dx),z=Math.round((b-P.x0)/P.dx);i<=z;i++){const d=P.re[i]**2+P.im[i]**2;p.push([X(P.x0+i*P.dx),y0-Math.min(d*q*k,y0+4)])}area(g,[[p[0][0],y0],...p,[p[p.length-1][0],y0]],C.wave,.2);line(g,p,{color:C.wave,w:2.4})};
   run(l,L,1);run(L,r,M);
   const a=P.prob(-1e9,0),b=P.prob(L,1e9);text(g,t('çapda ','left ')+F(100*a,1)+' %',12,22,{size:16});text(g,t('ongda ','right ').replace('ong','öng')+F(100*b,2)+' %',w-12,22,{size:16,align:'right'});
   text(g,F(P.t,1)+' fs',w/2,h-10,{size:15,align:'center',color:C.mut})}
  else{let mx=4.1;for(let i=0;i<=120;i++){const z=QM.psi(Tr,L*i/120);mx=Math.max(mx,(z[0]**2+z[1]**2)*1.06)}const u=(y0-top)/Math.min(mx,14),co=Math.cos(ph),si=Math.sin(ph),sg=(a,b,k)=>{const A=[],B=[];for(let i=0;i<=N;i++){const x=a+(b-a)*i/N,z=QM.psi(Tr,x);A.push([X(x),y0-(z[0]*co+z[1]*si)*u*Math.sqrt(k)]);B.push([X(x),y0-(z[0]**2+z[1]**2)*u*k])}line(g,B,{color:C.green,w:1.8});line(g,A,{color:C.wave,w:2.4})};
   sg(l,L,1);sg(L,r,M);text(g,'Re *ψ*',12,h-12,{color:C.wave,size:16});text(g,'|*ψ*|²',72,h-12,{color:C.green,size:16})}
  if(M>1)text(g,'×'+M,X(L)+8,pk?44:h-12,{size:15,color:C.mut});
  text(g,'*E*',w-14,Y(c.E)+(c.E>c.V*.9&&c.E<c.V*1.2||!pk?-7:-7),{align:'right',color:C.energy,size:16});
  text(g,'*V*_0',X(L/2),Math.max(14,Y(c.V)-8),{align:'center',size:16})});
 const pl=K.canvas($('#c1b'),(g,w,h)=>{const lo=Math.max(-14,Math.min(-2,Math.floor(Math.min(...curve.filter(p=>p[0]>.3).map(p=>p[1]))))),A=axes(g,w,h,{x:[0,10],y:lg.v?[lo,.15]:[0,1.05],lg:!!lg.v,xl:'*E*, eV',yl:'*T*'});pl.A=A;
  line(g,[[A.X(c.V),A.t],[A.X(c.V),A.b]],{color:C.potl,w:1.4,dash:[4,4]});text(g,'*V*_0',A.X(c.V),A.t-6,{align:'center',size:14,max:w});
  clip(g,A,()=>line(g,curve.map(p=>[A.X(p[0]),A.Y(lg.v?Math.max(p[1],lo-1):10**p[1])]),{color:C.wave,w:2.4}));
  const l=lnT()/L10;dot(g,A.X(c.E),A.Y(lg.v?Math.max(l,lo):10**l),C.energy)});
 K.drag($('#c1b'),x=>{c.set({E:Math.round(pl.A.inv(x)*100)/100});upd(false)});
 const pb=$('#v1-play'),lab=()=>playLab(pb,run&&!done);pb.addEventListener('click',()=>{if(done){reset();run=true}else run=!run;lab()});$('#v1-re').addEventListener('click',()=>{reset();run=true;lab();cv.draw()});
 const go=(q,s,m)=>{if(s)shape.set(s);if(m)mode.set(m);c.set(q);run=!K.still;upd(true)};
 K.btns('#v1-pre',[['Tunnel ötiş','Tunnelling',()=>go({E:1,V:2,a:.3,m:1},1,'p')],['Rezonans ötiş ('+'E > V₀)','Resonant transmission (E > V₀)',()=>go({V:2,a:.5,m:1,E:2+Math.PI**2*QM.H2M/.25},1,'s')],
  ['Rezonans tunnellaş (qöş töşiq)','Resonant tunnelling (double barrier)',()=>{const V=3,a=.2,w=.8,sg=[{w:a,V},{w,V:0},{w:a,V}];let b=0,E=0;for(let e=1;e<2;e+=.0002){const T=QM.transfer(e,sg,1).T;if(T>b){b=T;E=e}}go({V,a,w,m:1,E},2,'s')}],
  ['GaAs dagi elektron','Electron in GaAs',()=>go({m:.067,V:.3,E:.1,a:3},1,'p')]]);
 K.loop(cv,dt=>{if(!run)return;if(P){if(P.t>=P.end){if(!done){done=true;lab();live()}return}acc+=dt*P.end/7/P.dt;const n=Math.min(60,Math.floor(acc));acc-=n;P.step(n);live()}else ph+=dt*2.4;cv.draw()});
 upd(true);K.onLang(()=>{out();cv.draw();pl.draw();lab()});
})();
/* ================= Kulon töşiği (7.2 va 8.5) ================= */
const NUC=[['²³²Th',90,232,4.081,1.405e10*QM.YR],['²²⁸Th',90,228,5.52,1.9116*QM.YR],['²²⁴Ra',88,224,5.789,3.6319*86400],['²²⁰Rn',86,220,6.404,55.6],['²¹⁶Po',84,216,6.906,.145],['²¹²Po',84,212,8.955,2.99e-7],['²³⁸U',92,238,4.27,4.468e9*QM.YR],['²³⁴U',92,234,4.859,2.455e5*QM.YR],['²³⁰Th',90,230,4.77,75380*QM.YR],['²²⁶Ra',88,226,4.871,1602*QM.YR],['²²²Rn',86,222,5.59,3.8235*86400],['²¹⁸Po',84,218,6.115,186],['²¹⁴Po',84,214,7.833,1.643e-4],['²¹⁰Po',84,210,5.407,138.376*86400]];
function coulomb(g,w,h,o){const {r,E,Z}=o,rm=o.rm||r.b*1.35,low=o.low||h-24,A={l:46,r:w-12,t:22,b:low},ymax=Math.max(r.B*1.12,E*1.3),X=x=>A.l+x/rm*(A.r-A.l),Y=y=>A.t+(ymax-y)/(ymax+8)*(A.b-A.t),V=x=>2*Z*QM.KE2/x;
 for(let v=0;v<=ymax;v+=10){line(g,[[A.l,Y(v)],[A.r,Y(v)]],{color:v?C.line:C.mut,w:1});text(g,F(v,0),A.l-6,Y(v)+5,{align:'right',size:14,color:C.mut,halo:0})}
 if(r.R<r.b){const p=fn(V,r.R,r.b,80,X,Y);area(g,[...p,[X(r.R),Y(E)]],C.energy,.2)}
 line(g,[[A.l,Y(-6)],[X(r.R),Y(-6)],[X(r.R),Y(r.B)],...fn(V,r.R,rm,160,X,Y)],{color:C.potl,w:2.4});
 line(g,[[A.l,Y(E)],[A.r,Y(E)]],{color:C.energy,w:2,dash:[8,6]});text(g,'*E* = '+F(E,2)+' MeV',A.r,Y(E)-8,{align:'right',color:C.energy,size:15});
 if(r.R<r.b){line(g,[[X(r.b),Y(E)],[X(r.b),Y(0)]],{color:C.mut,w:1,dash:[3,4]});text(g,'*b*',X(r.b),Y(0)+17,{align:'center',size:16})}text(g,'*R*',X(r.R)+5,Y(0)+17,{size:16});text(g,'*V*(*r*), MeV',4,14,{size:15});
 return{X,Y,A}}
(function(){
 let i=6;const sel=$('#v2-iso');NUC.forEach((n,j)=>sel.add(new Option(n[0],j)));sel.value=i;
 const c=K.ctl('#v2-ctl',[{k:'E',uz:'Alfa-zarra energiyasi '+it('E'),en:'Alpha-particle energy '+it('E'),min:3.5,max:10,step:.01,v:NUC[i][3],u:'MeV'},{k:'r',uz:'Radius koeffitsiyenti '+it('r')+'<sub>0</sub>',en:'Radius coefficient '+it('r')+'<sub>0</sub>',min:1.1,max:1.6,step:.01,v:1.2,u:'fm'}],()=>upd());
 const Zd=()=>NUC[i][1]-2,Ad=()=>NUC[i][2]-4;let r;
 const pick=j=>{i=j;sel.value=j;c.set({E:NUC[j][3]});upd()};sel.addEventListener('change',()=>pick(+sel.value));
 function upd(){r=QM.alpha(Zd(),Ad(),c.E,c.r);const n=NUC[i],own=Math.abs(c.E-n[3])<.005,d=r.lgTau+LN2-Math.log10(n[4]);
  K.out('#v2-out',[[t('Hisoblangan yarim yemiriliş davri','Calculated half-life'),K.time(r.lgTau+LN2),1],[t('Tajribada','Measured'),K.time(Math.log10(n[4]))],own&&[t('Farqi, tartib','Difference, orders of magnitude'),F(d,1)],[t('Yadro radiusi ','Nuclear radius ')+it('R'),F(r.R,2)+' fm'],[t('Töşiqdan çiqiş nuqtasi ','Exit point ')+it('b'),F(r.b,1)+' fm'],[t('Gamov omili ','Gamow factor ')+it('G'),F(r.G,1)],[t('Ötiş ehtimolligi ','Transmission probability ')+'e<sup>−2'+it('G')+'</sup>',S(-2*r.G/L10,2)]]);cv.draw();pl.draw()}
 const cv=K.canvas($('#c2'),(g,w,h)=>{const mid=h*.62,o=coulomb(g,w,h,{r,E:c.E,Z:Zd(),low:mid,rm:Math.max(75,r.b*1.15)}),{X,A}=o,b0=h-26,t0=mid+40,D=48,Y=v=>t0+(-v)/D*(b0-t0);
  text(g,t('Topiliş ehtimolligi (logarifmik şkala)','Probability of finding it (logarithmic scale)'),4,t0-17,{size:14,max:w});
  for(let v=0;v>=-D;v-=16){line(g,[[A.l,Y(v)],[A.r,Y(v)]],{color:C.line,w:1});text(g,`10^{${v?'−'+-v:0}}`,A.l-6,Y(v)+5,{align:'right',size:13,color:C.mut,halo:0})}
  const p=[[A.l,Y(0)],[X(r.R),Y(0)]];let s=0;const N=160;const kp=x=>Math.sqrt(Math.max(0,2*Zd()*QM.KE2/x-c.E)*2*QM.MAL)/QM.HBC;for(let j=0;j<N;j++){const d=(r.b-r.R)/N,x=r.R+(j+.5)*d;s+=kp(x)*d;p.push([X(x+d/2),Y(-2*s/L10)])}p.push([A.r,p[p.length-1][1]]);line(g,p,{color:C.wave,w:2.6});
  text(g,'*r*, fm',A.r,h-6,{align:'right',size:15});for(let v=0;v<=70;v+=10)if(X(v)<A.r-52)text(g,F(v,0),X(v),h-6,{align:'center',size:13,color:C.mut,halo:0})});
 const pts=()=>NUC.map(n=>[(n[1]-2)/Math.sqrt(n[3]),Math.log10(n[4])]);
 const pl=K.canvas($('#c2b'),(g,w,h)=>{const A=pl.A=axes(g,w,h,{x:[26,46],y:[-9,21],lg:true,xl:'*Z*/√*E*, MeV^{−1/2}',yl:t('Yarim yemiriliş davri, s','Half-life, s')});
  clip(g,A,()=>line(g,fn(x=>QM.alpha(Zd(),Ad(),(Zd()/x)**2,c.r).lgTau+LN2,26,46,120,A.X,A.Y),{color:C.wave,w:2.2}));
  pts().forEach((p,j)=>dot(g,A.X(p[0]),A.Y(p[1]),j===i?C.energy:C.green,j===i?7:5));const p=pts()[i];text(g,NUC[i][0],A.X(p[0])+(p[0]>41?-10:10),A.Y(p[1])+(p[0]>41?-8:16),{size:15,align:p[0]>41?'right':'left'});
  const x=Zd()/Math.sqrt(c.E),y=r.lgTau+LN2;g.beginPath();g.arc(A.X(x),A.Y(y),7,0,7);g.strokeStyle=C.wave;g.lineWidth=2.5;g.stroke()});
 $('#c2b').addEventListener('click',e=>{let b=0,m=1e9;pts().forEach((p,j)=>{const d=Math.hypot(pl.A.X(p[0])-e.offsetX,pl.A.Y(p[1])-e.offsetY);if(d<m){m=d;b=j}});if(m<30)pick(b)});
 K.onLang(upd);
})();
/* ================= 7.3 kuçli maydon ================= */
function triangle(g,w,h,W,Fl,xm){const top=24,b=h-30,X=x=>46+(x+.12*xm)/(1.12*xm)*(w-58),Y=v=>top+(W*1.18-v)/(W*1.18+W*.75)*(b-top),x2=W/Fl;
 g.fillStyle=C.pot;g.globalAlpha=.75;g.fillRect(46,Y(0),X(0)-46,b-Y(0));g.globalAlpha=1;
 area(g,[[X(0),Y(0)],[X(0),Y(W)],[X(Math.min(x2,xm)),Y(Math.max(0,W-Fl*xm))],[X(Math.min(x2,xm)),Y(0)]],C.energy,.2);
 g.save();g.beginPath();g.rect(46,0,w-58,b);g.clip();line(g,[[X(0),b],[X(0),Y(W)],[X(xm),Y(W-Fl*xm)]],{color:C.potl,w:2.4});g.restore();
 line(g,[[46,Y(0)],[w-12,Y(0)]],{color:C.energy,w:2,dash:[8,6]});line(g,[[46,b],[w-12,b]],{color:C.mut,w:1});
 for(let v=-2;v<=W;v+=2)text(g,F(v,0),40,Y(v)+5,{align:'right',size:14,color:C.mut,halo:0});
 const st=xm>3.5?1:xm>1.5?.5:.2;for(let v=0;v<=xm-st*.4;v+=st)text(g,F(v,st<1?1:0),X(v),b+16,{align:'center',size:14,color:C.mut,halo:0});
 text(g,t('*x*, nm','*x*, nm'),w-12,h-2,{align:'right',size:15});text(g,'*V*(*x*), eV',4,14,{size:15});if(X(0)>84)text(g,t('metall','metal'),(46+X(0))/2,Y(0)+22,{align:'center',size:14,bg:C.pot,halo:0,max:X(0)+18});text(g,'*W*',X(0)-8,Y(W)+6,{align:'right',size:16});if(x2<xm*.97)text(g,'*x*_2',X(x2)+4,Y(0)-8,{size:16});text(g,'*E*',w-14,Y(0)-8,{align:'right',color:C.energy,size:16})}
(function(){
 const M={m:{F:5},a:{F:15}};let r;
 const c=K.ctl('#v3-ctl',[{k:'F',uz:'Maydon kuçlanganligi '+it('ℰ'),en:'Field strength '+it('ℰ'),min:1,max:40,step:.1,v:5,u:'V/nm'},{k:'W',uz:'Çiqiş işi '+it('W'),en:'Work function '+it('W'),min:2,max:6,step:.05,v:4.5,u:'eV'}],()=>upd());
 const mode=K.seg('#v3-mode',[['m','Metall','Metal'],['a','Vodorod atomi','Hydrogen atom']],'m',v=>{c.set({F:M[v].F});upd()});
 const calc=f=>mode.v==='m'?QM.field2G(c.W,f):2*QM.atomField(f).G;
 function upd(){const at=mode.v==='a';M[mode.v].F=c.F;c.show('W',!at);r=at?QM.atomField(c.F):{G:QM.field2G(c.W,c.F)/2,x1:0,x2:c.W/c.F};
  $('#v3-pt').textContent=t('Ötiş ehtimolligi va teskari maydon','Transmission probability against inverse field');
  K.out('#v3-out',[[t('Ötiş ehtimolligi ','Transmission probability ')+it('T')+' ≈ e<sup>−2'+it('G')+'</sup>',r.over?t('töşiq yöq','no barrier'):S(-2*r.G/L10),1],['2'+it('G'),r.over?'0':G(2*r.G,3)],[t('Töşiq kengligi','Barrier width'),r.over?'0':F(r.x2-r.x1,2)+' nm'],[t('Maydon','Field'),S(Math.log10(c.F)+9,2)+' V/m'],at&&[t('Töşiq yöqoladigan maydon','Field that removes the barrier'),S(Math.log10(13.605693**2/4/QM.KE2)+9,2)+' V/m']]);cv.draw();pl.draw()}
 const cv=K.canvas($('#c3'),(g,w,h)=>{if(mode.v==='m')return triangle(g,w,h,c.W,c.F,3);
  const a=-.5,b=1.5,top=20,bt=h-28,lo=-46,hi=16,X=x=>46+(x-a)/(b-a)*(w-58),Y=v=>top+(hi-v)/(hi-lo)*(bt-top),V=x=>-QM.KE2/Math.abs(x)-c.F*x,E=-13.6;
  for(let v=-40;v<=10;v+=10){line(g,[[46,Y(v)],[w-12,Y(v)]],{color:v?C.line:C.mut,w:1});text(g,F(v,0),40,Y(v)+5,{align:'right',size:14,color:C.mut,halo:0})}
  g.save();g.beginPath();g.rect(46,top,w-58,bt-top);g.clip();if(!r.over)area(g,[...fn(V,r.x1,Math.min(r.x2,b),120,X,Y),[X(Math.min(r.x2,b)),Y(E)],[X(r.x1),Y(E)]],C.energy,.2);
  line(g,fn(V,a,-.012,200,X,Y),{color:C.potl,w:2.4});line(g,fn(V,.012,b,400,X,Y),{color:C.potl,w:2.4});g.restore();
  line(g,[[46,Y(E)],[w-12,Y(E)]],{color:C.energy,w:2,dash:[8,6]});dot(g,X(0),bt-4,C.wave,6);
  text(g,'*E* = '+F(-13.6,1)+' eV',52,Y(E)-8,{color:C.energy,size:15});text(g,'*V*(*x*), eV',4,14,{size:15});
  for(let v=-.4;v<1.45;v+=.4)text(g,F(Math.abs(v)<.01?0:v,1),X(v),bt+17,{align:'center',size:14,color:C.mut,halo:0});text(g,'*x*, nm',w-12,h-1,{align:'right',size:15,halo:0})});
 const pl=K.canvas($('#c3b'),(g,w,h)=>{const at=mode.v==='a',x=at?[.02,.35]:[0,.7],lo=-Math.ceil(calc(1/x[1])/L10/5)*5,A=axes(g,w,h,{x,y:[lo,1],lg:true,xl:'1/*ℰ*, nm/V',yl:'*T*'});
  clip(g,A,()=>line(g,fn(q=>-calc(1/q)/L10,Math.max(x[0],.0251),x[1],120,A.X,A.Y),{color:C.wave,w:2.4}));if(1/c.F<=x[1])dot(g,A.X(1/c.F),A.Y(-calc(c.F)/L10),C.energy)});
 K.onLang(upd);
})();
/* ================= 7.4 STM ================= */
(function(){
 const N=96,SZ=3.2,LA=.32,AD=[1.92,1.12],VC=[.96,2.24];let run=!K.still,x=0,row=0,filled=K.still?N:0,drag=false,img=null;
 const gs=(a,b,p,s)=>Math.exp(-((a-p[0])**2+(b-p[1])**2)/(2*s*s));
 const H=(a,b)=>.022*(Math.cos(2*Math.PI*a/LA)+Math.cos(2*Math.PI*b/LA))/2*(1-gs(a,b,VC,.12))-.10*gs(a,b,VC,.11)+.15*gs(a,b,AD,.13);
 const noise=(()=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;return Float64Array.from({length:N*N},()=>Math.sqrt(-2*Math.log(r()))*Math.cos(6.2832*r()))})();
 const c=K.ctl('#v4-ctl',[{k:'d',uz:'Igna va sirt orasi '+it('d'),en:'Needle–surface distance '+it('d'),min:.3,max:1,step:.01,v:.5,u:'nm'},{k:'W',uz:'Çiqiş işi '+it('W'),en:'Work function '+it('W'),min:3,max:6,step:.05,v:4.5,u:'eV'}],()=>upd());
 const mode=K.seg('#v4-mode',[['h','Özgarmas balandlik','Constant height'],['i','Özgarmas tok','Constant current']],'h',()=>upd());
 const k2=()=>2*QM.kap(c.W,0,1),pre=2*QM.kap(4,0,1)*.5,I=g=>Math.exp(pre-k2()*g);           // nA
 const sig=(a,b,n)=>mode.v==='h'?Math.max(0,I(c.d-H(a,b))+.001*n):c.d+H(a,b)+.001*n/(k2()*I(c.d));
 const at=(j,i)=>sig((i+.5)*SZ/N,(j+.5)*SZ/N,noise[j*N+i]),yr=()=>(row+.5)*SZ/N;
 const fI=v=>v>=1?G(v,3)+' nA':v>=.001?G(v*1000,3)+' pA':G(v*1000,2)+' pA';
 function build(){img=new Float64Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++)img[j*N+i]=at(j,i)}
 function upd(){build();const q=k2();$('#v4-pt').textContent=mode.v==='h'?t('Şu qatordagi tok','Current along this row'):t('Şu qatorda igna balandligi','Needle height along this row');$('#v4-ml').textContent=mode.v==='h'?t('Sirt tasviri: oçiq rang, tok katta','Surface image: lighter means a larger current'):t('Sirt tasviri: oçiq rang, igna baland','Surface image: lighter means a higher needle');
  K.out('#v4-out',[[t('Tok, masofa ','Current at distance ')+it('d'),fI(I(c.d)),1],['2'+it('κ'),F(q,1)+' nm<sup>−1</sup>'],[t('Masofa 0,1 nm ortsa, tok kamayadi','If the distance grows by 0.1 nm, the current falls'),t(F(Math.exp(q*.1),1)+' marta',F(Math.exp(q*.1),1)+' times')]]);cv.draw();mp.draw();pl.draw()}
 const cv=K.canvas($('#c4'),(g,w,h)=>{const s=Math.min(w/SZ,(h-24)/1.45),x0=(w-SZ*s)/2,X=a=>x0+a*s,base=h-.34*s,Y=z=>base-z*s,y=yr(),J=Math.round(y/LA)*LA;
  const p=[];for(let a=-.4;a<=SZ+.4;a+=.02)p.push([X(a),Y(H(a,y))]);
  for(const [dz,al] of [[-.3,.35],[0,.8]])for(let i=-1;i<=11;i++){const a=i*LA+(dz?LA/2:0),v=!dz&&Math.hypot(a-VC[0],J-VC[1])<.1;if(v)continue;g.globalAlpha=al;g.beginPath();g.arc(X(a),Y(dz-.16),.155*s,0,7);g.fillStyle=C.pot;g.fill();g.strokeStyle=C.potl;g.lineWidth=1.2;g.stroke()}g.globalAlpha=1;
  const near=Math.abs(y-AD[1])<.2;if(near){g.beginPath();g.arc(X(AD[0]),Y(.0),.15*s,0,7);g.fillStyle=C.green;g.globalAlpha=.75;g.fill();g.globalAlpha=1}
  line(g,p,{color:C.wave,w:2.2});
  const hh=H(x,y),z=mode.v==='h'?c.d:c.d+hh,cur=I(z-hh),al=Math.max(0,Math.min(1,(Math.log10(cur)+4)/5));
  line(g,[[X(0),Y(c.d)],[X(SZ),Y(c.d)]],{color:C.line,w:1,dash:[4,4]});
  g.save();g.globalAlpha=.15+.85*al;line(g,[[X(x),Y(z)],[X(x),Y(hh)]],{color:C.energy,w:1+9*al});g.restore();
  const tz=Y(z);g.beginPath();g.moveTo(X(x)-.05*s,tz-.09*s);g.lineTo(X(x)-.42*s,-10);g.lineTo(X(x)+.42*s,-10);g.lineTo(X(x)+.05*s,tz-.09*s);g.closePath();g.fillStyle=C.pot;g.fill();g.strokeStyle=C.potl;g.lineWidth=1.6;g.stroke();g.beginPath();g.arc(X(x),tz-.08*s,.08*s,0,7);g.fillStyle=C.pot;g.fill();g.stroke();
  text(g,t('tok ','current ')+fI(cur),w-12,22,{align:'right',size:16,color:C.energy});text(g,'*d* = '+F(z-hh,2)+' nm',12,22,{size:16})});
 const mp=K.canvas($('#c4m'),(g,w,h)=>{let a=1e9,b=-1e9;const n=filled,sc=mode.v==='h'?v=>v**.35:v=>v;for(let j=0;j<Math.max(1,n);j++)for(let i=0;i<N;i++){const v=sc(img[j*N+i]);a=Math.min(a,v);b=Math.max(b,v)}
  g.fillStyle=C.soft;g.fillRect(0,0,w,h);const q=w/N,A=[10,28,56],B=[120,176,226],D=[255,250,235];
  for(let j=0;j<n;j++)for(let i=0;i<N;i++){const u=(sc(img[j*N+i])-a)/(b-a||1),k=u<.5?[A,B,u*2]:[B,D,u*2-1];g.fillStyle=`rgb(${[0,1,2].map(m=>Math.round(k[0][m]+(k[1][m]-k[0][m])*k[2])).join()})`;g.fillRect(Math.floor(i*q),Math.floor(j*q),Math.ceil(q),Math.ceil(q))}
  line(g,[[0,(row+.5)*q],[w,(row+.5)*q]],{color:C.energy,w:2});dot(g,x/SZ*w,(row+.5)*q,C.energy,5)});
 const pl=K.canvas($('#c4b'),(g,w,h)=>{const v=[];for(let i=0;i<N;i++)v.push(img[row*N+i]*(mode.v==='h'?(I(c.d)<.1?1000:1):1));let a=Math.min(...v),b=Math.max(...v);const pad=(b-a)*.12||.01;a-=pad;b+=pad;if(mode.v==='h'&&a<0)a=0;
  const A=axes(g,w,h,{x:[0,SZ],y:[a,b],l:54,xl:'*x*, nm',yl:mode.v==='h'?(I(c.d)<.1?'*I*, pA':'*I*, nA'):'*z*, nm'});line(g,v.map((q,i)=>[A.X((i+.5)*SZ/N),A.Y(q)]),{color:C.wave,w:2.2});line(g,[[A.X(x),A.t],[A.X(x),A.b]],{color:C.energy,w:1.4})});
 const all=()=>{cv.draw();mp.draw();pl.draw()},pb=$('#v4-play');pb.addEventListener('click',()=>{run=!run;if(run&&filled>=N){filled=0;row=0;x=0}playLab(pb,run)});
 K.drag($('#c4'),q=>{const w=$('#c4').clientWidth,h=$('#c4').clientHeight,s=Math.min(w/SZ,(h-24)/1.45);run=false;playLab(pb,run);x=Math.max(0,Math.min(SZ,(q-(w-SZ*s)/2)/s));all()});
 K.drag($('#c4m'),(a,b)=>{const w=$('#c4m').clientWidth;run=false;filled=N;playLab(pb,run);x=Math.max(0,Math.min(SZ,a/w*SZ));row=Math.max(0,Math.min(N-1,Math.floor(b/w*N)));all()});
 K.loop(cv,dt=>{if(!run)return;x+=dt*SZ/.7;if(x>=SZ){x=0;filled=Math.min(N,row+2);if(row+2>=N){run=false;filled=N;row=33;x=AD[0];playLab(pb,run)}else row+=2}all()});
 if(K.still){row=33;x=AD[0]}K.onLang(()=>{upd();playLab(pb,run)});
})();
/* ================= Masalalar ================= */
(function(){ // 6.5
 const s=$('#p1-m');const c=K.ctl('#p1-ctl',[{k:'E',uz:'Energiya '+it('E'),en:'Energy '+it('E'),min:.05,max:10,step:.05,v:1,u:'eV',d:2},{k:'V',uz:'Balandlik '+it('V')+'<sub>0</sub>',en:'Height '+it('V')+'<sub>0</sub>',min:.1,max:10,step:.05,v:2,u:'eV',d:2},{k:'a',uz:'Kenglik '+it('a'),en:'Width '+it('a'),min:.05,max:2,step:.01,v:.5,u:'nm'}],()=>upd());
 s.innerHTML='<option value="1"></option><option value="2"></option>';s.addEventListener('change',()=>upd());const mu=()=>s.value==='2'?QM.MP:1;
 const cv=K.canvas($('#p1-c'),(g,w,h)=>{const un=c.E<c.V,f=a=>QM.lnTrect(c.E,c.V,a,mu())/L10,lo=Math.min(-1,un?f(2)*1.05:Math.min(...Array.from({length:200},(_,i)=>f((i+1)/100)))*1.2),A=axes(g,w,h,{x:[0,2],y:[lo,-lo*.03],lg:true,l:58,xl:t('*a*, nm','*a*, nm'),yl:'*T*'});
  if(un)clip(g,A,()=>line(g,fn(a=>QM.lnTthick(c.E,c.V,a,mu())/L10,0,2,60,A.X,A.Y),{color:C.green,w:2,dash:[6,5]}));line(g,fn(f,0,2,300,A.X,A.Y),{color:C.wave,w:2.4});dot(g,A.X(c.a),A.Y(f(c.a)),C.energy);
  text(g,t('aniq','exact'),A.r,A.t+2,{align:'right',color:C.wave,size:15});if(un)text(g,t('taqribiy','approximate'),A.r,A.t+20,{align:'right',color:C.green,size:15})});
 function upd(){const l=QM.lnTrect(c.E,c.V,c.a,mu()),k=QM.kap(c.V,c.E,mu()),un=c.E<c.V;K.out('#p1-out',[[t('Aniq formula, ','Exact formula, ')+it('T'),S(l/L10),1],[t('Taqribiy formula, ','Approximate formula, ')+it('T'),un?S(QM.lnTthick(c.E,c.V,c.a,mu())/L10):t(it('E')+' > '+it('V')+'<sub>0</sub>, yaramaydi','not valid for '+it('E')+' > '+it('V')+'<sub>0</sub>')],un&&[it('κ'),S(Math.log10(k)+9)+' m<sup>−1</sup>'],un&&[it('κa'),F(k*c.a,2)],[t('Kenglik ikki marta ortsa, ','If the width doubles, ')+it('T'),S(QM.lnTrect(c.E,c.V,2*c.a,mu())/L10)]]);cv.draw()}
 K.onLang(()=>{s.options[0].text=t('Elektron','Electron');s.options[1].text=t('Proton','Proton');upd()});
})();
(function(){ // 6.12
 const c=K.ctl('#p2-ctl',[{k:'W',uz:'Çiqiş işi '+it('W'),en:'Work function '+it('W'),min:2,max:6,step:.05,v:4.5,u:'eV'},{k:'D',uz:'Masofa ortişi Δ'+it('d'),en:'Increase in distance Δ'+it('d'),min:0,max:.3,step:.005,v:.1,u:'nm'},{k:'p',uz:'Tokni ölçaş aniqligi',en:'Accuracy of the current',min:.1,max:20,step:.1,v:2,u:'%'}],()=>upd());const q=()=>2*QM.kap(c.W,0,1);
 const cv=K.canvas($('#p2-c'),(g,w,h)=>{const A=axes(g,w,h,{x:[0,.3],y:[0,1.05],xl:'Δ*d*, nm',yl:'*I* / *I*_0'});line(g,fn(x=>Math.exp(-q()*x),0,.3,120,A.X,A.Y),{color:C.wave,w:2.4});const y=Math.exp(-q()*c.D);line(g,[[A.X(c.D),A.b],[A.X(c.D),A.Y(y)],[A.l,A.Y(y)]],{color:C.energy,w:1.3,dash:[4,4]});dot(g,A.X(c.D),A.Y(y),C.energy)});
 function upd(){const r=Math.exp(q()*c.D);K.out('#p2-out',[[t('Tok kamayadi','The current falls by a factor of'),t(G(r,3)+' marta',G(r,3)),1],[t('Vertikal aniqlik','Vertical accuracy'),G(Math.log1p(c.p/100)/q()*1000,2)+' pm',1],['2'+it('κ'),F(q(),1)+' nm<sup>−1</sup>']]);cv.draw()}K.onLang(upd);
})();
(function(){ // 8.4
 const c=K.ctl('#p3-ctl',[{k:'W',uz:'Çiqiş işi '+it('W'),en:'Work function '+it('W'),min:2,max:6,step:.05,v:4.5,u:'eV'},{k:'F',uz:'Maydon '+it('ℰ'),en:'Field '+it('ℰ'),min:1,max:20,step:.1,v:5,u:['10⁹ V/m','10⁹ V/m']}],()=>upd());
 const cv=K.canvas($('#p3-c'),(g,w,h)=>triangle(g,w,h,c.W,c.F,2));
 function upd(){const q=QM.field2G(c.W,c.F);K.out('#p3-out',[[t('Ötiş ehtimolligi ','Transmission probability ')+it('T'),S(-q/L10,2),1],['2'+it('G'),F(q,1)],[t('Töşiq kengligi ','Barrier width ')+it('x')+'<sub>2</sub>',F(c.W/c.F,2)+' nm'],[t('Maydon ikki marta oşsa, ','If the field doubles, ')+it('T'),S(-q/2/L10,2)]]);cv.draw()}K.onLang(upd);
})();
(function(){ // 8.5
 const c=K.ctl('#p4-ctl',[{k:'E',uz:'Energiya '+it('E'),en:'Energy '+it('E'),min:3.5,max:10,step:.01,v:8.95,u:'MeV'},{k:'Z',uz:'Qoldiq yadro zaryadi '+it('Z'),en:'Daughter charge '+it('Z'),min:70,max:100,step:1,v:82},{k:'A',uz:'Qoldiq yadro massa soni '+it('A'),en:'Daughter mass number '+it('A'),min:160,max:260,step:1,v:208},{k:'r',uz:'Radius koeffitsiyenti',en:'Radius coefficient',min:1.1,max:1.6,step:.01,v:1.2,u:'fm'}],()=>upd());let r;
 K.btns('#p4-pre',[['²¹²Po','²¹²Po',()=>{c.set({E:8.95,Z:82,A:208,r:1.2});upd()}],['²³⁸U','²³⁸U',()=>{c.set({E:4.27,Z:90,A:234,r:1.2});upd()}]]);
 const cv=K.canvas($('#p4-c'),(g,w,h)=>coulomb(g,w,h,{r,E:c.E,Z:c.Z,low:h-8}));
 function upd(){r=QM.alpha(c.Z,c.A,c.E,c.r);K.out('#p4-out',[[t('Yaşaş vaqti ','Lifetime ')+it('τ')+t(', taqribiy formula',', approximate formula'),K.time(r.lgTauA),1],[t('Yaşaş vaqti ','Lifetime ')+it('τ')+t(', aniq integral',', exact integral'),K.time(r.lgTau),1],[it('G')+t(', taqribiy va aniq',', approximate and exact'),F(r.Ga,1)+' / '+F(r.G,1)],[it('R')+t(' va ',' and ')+it('b'),F(r.R,2)+' / '+F(r.b,1)+' fm'],[it('k'),F(r.k,3)+' fm<sup>−1</sup>']]);cv.draw()}K.onLang(upd);
})();
(function(){ // 8.8
 const c=K.ctl('#p5-ctl',[{k:'E',uz:'Energiya '+it('E'),en:'Energy '+it('E'),min:.05,max:10,step:.05,v:1,u:'eV',d:2},{k:'V',uz:'Balandlik '+it('V')+'<sub>0</sub>',en:'Height '+it('V')+'<sub>0</sub>',min:.1,max:10,step:.05,v:2,u:'eV',d:2},{k:'L',uz:'Kenglik '+it('L'),en:'Width '+it('L'),min:.1,max:3,step:.01,v:1,u:'nm'}],()=>upd());
 const cv=K.canvas($('#p5-c'),(g,w,h)=>{const m=c.L*.85,A=axes(g,w,h,{x:[-m,m],y:[0,Math.max(c.V,c.E)*1.15],xl:'*x*, nm',yl:'*V*, eV'}),V=x=>Math.abs(x)<c.L/2?c.V*(1-4*x*x/c.L/c.L):0;
  line(g,[[A.X(-m),A.b],[A.X(-c.L/2),A.b],[A.X(-c.L/2),A.Y(c.V)],[A.X(c.L/2),A.Y(c.V)],[A.X(c.L/2),A.b]],{color:C.green,w:1.8,dash:[6,5]});
  if(c.E<c.V){const q=c.L/2*Math.sqrt(1-c.E/c.V);area(g,fn(V,-q,q,60,A.X,A.Y),C.energy,.2)}line(g,fn(V,-m,m,240,A.X,A.Y),{color:C.potl,w:2.4});line(g,[[A.l,A.Y(c.E)],[A.r,A.Y(c.E)]],{color:C.energy,w:2,dash:[8,6]});text(g,'*E*',A.r,A.Y(c.E)-7,{align:'right',color:C.energy,size:16})});
 function upd(){const un=c.E<c.V,q=Math.PI*Math.sqrt(1/QM.H2M)*(c.V-c.E)*c.L/(4*Math.sqrt(c.V));K.out('#p5-out',[[t('Parabolik töşiq, ','Parabolic barrier, ')+it('T'),un?S(-2*q/L10,2):t(it('E')+' ≥ '+it('V')+'<sub>0</sub>, formula yaramaydi','not valid for '+it('E')+' ≥ '+it('V')+'<sub>0</sub>'),1],un&&[it('G'),F(q,2)],[t('Töğri burçakli töşiq, ','Rectangular barrier, ')+it('T'),S(QM.lnTrect(c.E,c.V,c.L,1)/L10,2)]]);cv.draw()}K.onLang(upd);
})();
})();
