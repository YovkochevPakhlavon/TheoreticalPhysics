/* 2-mavzu, birinçi qatlam: hayotiy sahnalar */
(function(){
const {$,t,F,G,css}=K,A=ATLAS,pi=Math.PI,rnd=Math.random,UI='Commissioner,system-ui,sans-serif';
const say=(g,s,x,y,o={})=>{g.font=`${o.b?650:500} ${o.s||15}px ${UI}`;g.textAlign=o.a||'left';g.fillStyle=o.c||'#fff';g.fillText(s,x,y);g.textAlign='left'};
/* nur manbalari: NIST maʼlumotnomasidagi kuçli çiziqlar, nm (havoda) va nisbiy yorqinlik */
const GAS=[['Vodorod','Hydrogen',[[656.3,1],[486.1,.55],[434,.32],[410.2,.2]]],['Geliy','Helium',[[447.1,.5],[471.3,.3],[492.2,.35],[501.6,.55],[587.6,1],[667.8,.6],[706.5,.35]]],['Neon','Neon',[[540.1,.5],[585.2,.8],[588.2,.5],[607.4,.6],[614.3,.7],[621.7,.55],[626.6,.6],[633.4,.65],[640.2,1],[650.7,.7],[659.9,.5],[692.9,.7],[703.2,.6]]],['Natriy','Sodium',[[568.8,.18],[589,1],[589.6,.8],[616,.14]]],['Simob','Mercury',[[404.7,.5],[435.8,.9],[546.1,1],[577,.5],[579.1,.55]]]];
const HL=[[656.3,1],[486.1,.75],[434,.55],[410.2,.45]];
/* sarlavha: vodorodning Balmer çiziqlari atlasda */
(function(){let ph=0;const p=l=>.06+.9*(l-385)/(700-385);
 const cv=K.canvas($('#band'),(g,w,h)=>{IKAT(g,0,0,w,h,u=>{let s=0;for(const[l,a]of HL)s=Math.max(s,a*(.9+.1*Math.sin(ph*.8+l))*Math.exp(-(((u-p(l))/(.018+.035*a))**2)/2));return s},u=>u*(w<700?40:90)-ph*1.3,[A.nil,A.zar,A.oq,A.qirmizi,A.tun],{step:w<700?3:4,seed:5});
  for(const[l]of HL){g.fillStyle=css(QM.waveRGB(l));g.fillRect(w*p(l)-3,h-9,6,9)}});if(!K.still)K.loop(cv,dt=>{ph+=dt;cv.draw()})})();
/* ===== 1-sahna: parda ortidagi narsa ===== */
(function(){
 let bx=0,kind=rnd()<.5?[0,1]:[1,0],open=[0,0],bl=[],q=0,qt=0,n=[0,0],bk=[0,0],mid=[0,0];const D=.13; // D: yaqinlaşiş masofasi, balandlik ulişida
 const sg=K.seg('#q1-on',[[0,'A quti','Box A'],[1,'B quti','Box B']],0,v=>{bx=v;bl=[];q=0;tell();cv.draw()});
 const go=()=>{if(K.still){for(let i=0;i<60;i++)hit(rnd()*2-1);tell();cv.draw()}else q+=60};
 K.btns('#q1-btn',[['60 ta töp otiş','Throw 60 balls',go],['Pardani oliş','Lift the curtain',()=>{open[bx]=1;tell();cv.draw()}],['Yangi qutilar','New boxes',()=>{kind=rnd()<.5?[0,1]:[1,0];open=[0,0];n=[0,0];bk=[0,0];mid=[0,0];bl=[];q=0;tell();cv.draw()}]]);
 const ang=b=>kind[bx]?QM.ruth(b*.5,D):0;
 function hit(b){const a=ang(b);n[bx]++;if(a>pi/2)bk[bx]++;else if(a>.35)mid[bx]++}
 function tell(){const N=n[bx],O=open[bx],s=kind[bx];$('#q1-res').innerHTML=N?t(`Otildi: <b>${N}</b>, buruldi: <b>${mid[bx]}</b>, orqaga qaytdi: <b>${bk[bx]}</b>`,`Thrown: <b>${N}</b>, turned aside: <b>${mid[bx]}</b>, came back: <b>${bk[bx]}</b>`):t('Hali otilmadi','Nothing thrown yet');
  $('#q1-why').textContent=O?(s?t('Bu qutida kiçik, lekin oğir toş bor ekan. Rezerford ham atomni oçib körmagan. U faqat zarralarning qaytişini sanab, atom markazida zic yadro borligini isbotlagan.','This box held a small but heavy stone. Rutherford never opened an atom either. He only counted the particles that came back, and that proved there is a dense nucleus in the middle.'):t('Bu qutida yumşoq paxta bor ekan. Tomson atomni şunday tasavvur qilgan: zaryad butun hajmga yoyilgan, urilgan zarrani qaytaradigan qattiq joyi yöq.','This box held soft cotton. Thomson pictured the atom like this: the charge is spread over the whole volume and nothing in it is hard enough to throw a particle back.'))
   :!N?t('Parda ortida nima bor: paxtami yoki toşmi? Töp otib, qayerga uçişiga qarang. Keyin ikkinçi qutini sinang.','What is behind the curtain, cotton or a stone? Throw balls and watch where they fly. Then try the other box.'):bk[bx]||mid[bx]>3?t('Köp töplar töğri ötdi, bir neçtasi esa keskin burildi. Demak, içkarida kiçik va qattiq narsa bor. Tekşirib köring.','Most balls went straight through, but a few turned sharply. So there is something small and hard inside. Check it.'):t('Hamma töp deyarli töğri ötib ketdi. Içkarida qattiq narsa yöqqa öxşaydi. Tekşirib köring.','Almost every ball went straight through. There seems to be nothing hard inside. Check it.')}
 const cv=K.canvas($('#q1'),(g,w,h)=>{const cx=w*.5,cy=h*.5,R=Math.min(h*.4,w*.26);g.fillStyle='#007c57';g.fillRect(0,0,w,h);
  /* içidagi narsa */
  if(open[bx]){if(kind[bx]){g.fillStyle=A.tun;g.beginPath();for(let i=0;i<=40;i++){const a=i/40*2*pi,r=R*.13*(1+.12*Math.sin(a*3+1)+.06*Math.sin(a*7));i?g.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a)):g.moveTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}
   else for(const[k,f]of[[1,'#ffffff'],[.72,'#ffe08a'],[.42,'#fff']]){g.fillStyle=f;g.beginPath();for(let i=0;i<=120;i++){const a=i/120*2*pi,r=R*k*(.9+.07*Math.cos(a*9)+((i&1)?.03:0));i?g.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a)):g.moveTo(cx+r,cy)}g.fill()}}
  for(const b of bl){const[x,y]=b.w.at(b.s);g.fillStyle=A.tun;g.beginPath();g.arc(cx+x*R,cy+y*R,8,0,7);g.fill();g.fillStyle=A.zar;g.beginPath();g.arc(cx+x*R,cy+y*R,6,0,7);g.fill()}
  if(!open[bx]){g.save();g.beginPath();g.roundRect(cx-R*1.12,cy-R*1.12,R*2.24,R*2.24,8);g.clip();IKAT(g,cx-R*1.12,cy-R*1.12,R*2.24,R*2.24,u=>.62+.38*Math.abs(Math.sin(u*pi*3)),u=>u*6*pi+bx*2,[bx?A.nil:A.qirmizi,A.zar,A.oq,bx?A.qirmizi:A.nil,A.tun],{vert:1,seed:bx+3,step:3});g.restore();g.lineWidth=3;g.strokeStyle='#fff';g.beginPath();g.roundRect(cx-R*1.12,cy-R*1.12,R*2.24,R*2.24,8);g.stroke();say(g,bx?'B':'A',cx,cy-R*1.12-10,{a:'center',b:1,s:19})}
  /* otuvçi */
  g.fillStyle=A.tun;g.fillRect(0,cy-R,14,2*R);for(let y=-4;y<=4;y++){g.fillStyle=A.zar;g.fillRect(14,cy+y*R/4.6-3,8,6)}});
 K.loop(cv,dt=>{if(!q&&!bl.length)return;qt+=dt;while(q&&qt>.045){qt-=.045;q--;const b=rnd()*1.9-.95,a=ang(b),X=cv.el.clientWidth*.5/Math.min(cv.el.clientHeight*.4,cv.el.clientWidth*.26);let p;if(kind[bx]){p=QM.ruthPath(b,2*D,X*1.25,90);if(!p.length)continue;p.unshift([-X,p[0][1]])}else p=[[-X,b],[X*1.05,b+(rnd()-.5)*.12]];bl.push({w:K.walk(p),s:0,b,h:0})}
  let c=false;bl=bl.filter(b=>{b.s+=dt*2.6;if(!b.h&&b.s>b.w.len*.62){b.h=1;hit(b.b);c=true}return b.s<b.w.len});if(c)tell();cv.draw()});
 K.onLang(()=>{tell();cv.draw()});
})();
/* ===== 2-sahna: yoruğlikning ştrix-kodi ===== */
(function(){
 let set=[1],ok=false;const tg=K.tog('#q2-t',GAS.map((x,i)=>[i,x[0],x[1],0]),()=>{chk();cv.draw()});
 const pick=()=>{const k=rnd()<.45?1:2,o=[];while(o.length<k){const i=Math.floor(rnd()*5);if(!o.includes(i))o.push(i)}set=o.sort();for(let i=0;i<5;i++){if(tg[i])$('#q2-t').children[i].click()}chk();cv.draw()};
 K.btns('#q2-btn',[['Boşqa lampa','Another lamp',pick]]);
 function chk(){const a=[0,1,2,3,4].filter(i=>tg[i]);ok=a.length===set.length&&a.every((v,i)=>v===set[i]);const nm=set.map(i=>t(GAS[i][0],GAS[i][1]).toLowerCase()).join(t(' va ',' and '));
  $('#q2-res').innerHTML=ok?t(`Topdingiz: <b>${nm}</b>`,`Correct: <b>${nm}</b>`):a.length?a.every(i=>set.includes(i))?t('Töğri yöldasiz, lekin hali hamma çiziqlar tuşuntirilmadi','You are on the right track, but some lines are still unexplained'):t('Tanlangan gazning hamma çiziqlari lampada yöq','Some lines of the gas you chose are missing from the lamp'):t('Lampada qaysi gaz bor?','Which gas is in the lamp?');
  $('#q2-why').textContent=ok&&set.includes(1)?t('Geliy avval Quyoşda topilgan: 1868-yilda olimlar uning spektrida heç bir maʼlum moddaga mos kelmaydigan sariq çiziqni körişdi. Yerda gazning özi 27 yildan keyin ajratib olindi.','Helium was first found in the Sun: in 1868 astronomers saw a yellow line in its spectrum that matched no known substance. On Earth the gas itself was isolated 27 years later.')
   :t('Har bir gaz faqat özining ranglarida nur soçadi. Bu xuddi döqondagi ştrix-kodga öxşaydi: çiziqlarga qarab, gazni adaşmasdan aniqlaş mumkin.','Every gas gives light only in its own colours. It works like the barcode in a shop: the lines tell you exactly which gas it is.')}
 const strip=(g,x,y,w,h,L,al=1)=>{g.fillStyle='#000';g.fillRect(x,y,w,h);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(const[l,a]of L){const X=x+(l-390)/(720-390)*w,c=QM.waveRGB(l);g.globalAlpha=al*(.25+.35*a);g.fillStyle=css(c);g.fillRect(X-3.5,y,7,h);g.globalAlpha=al*(.55+.45*a);g.fillRect(X-1.3,y,2.6,h)}g.restore()};
 const cv=K.canvas($('#q2'),(g,w,h)=>{g.fillStyle='#17103f';g.fillRect(0,0,w,h);const sm=w<700,m=sm?16:Math.max(24,(w-1180)/2+48),lx=sm?0:210,W=w-2*m-lx,x=m+lx,all=set.flatMap(i=>GAS[i][2]);
  /* lampa rangi */
  let c=[0,0,0];for(const[l,a]of all){const q=QM.waveRGB(l);c=c.map((v,i)=>v+q[i]*a)}const M=Math.max(...c);c=c.map(v=>Math.round(255*(v/M)**.8));
  const H0=sm?86:Math.min(120,h*.3),ty=sm?8:22;
  if(!sm){g.fillStyle=css(c,.22);g.beginPath();g.roundRect(m-10,ty-12,168,H0+4,26);g.fill();g.fillStyle=css(c,.35);g.beginPath();g.roundRect(m,ty,148,H0-20,20);g.fill();g.fillStyle=css(c.map(v=>Math.round(v*.55+255*.45)));g.beginPath();g.roundRect(m+12,ty+(H0-20)/2-9,124,18,9);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.roundRect(m,ty,148,H0-20,20);g.stroke()}
  strip(g,x,sm?30:ty,W,H0-20,all);say(g,t('Sirli lampa','Mystery lamp'),sm?m:x,sm?22:ty-7,{b:1,s:16});
  const y0=(sm?30:ty)+H0-20+(sm?14:20),rh=(h-y0-8)/5;
  GAS.forEach((e,i)=>{const y=y0+i*rh,hh=Math.max(14,rh-(sm?26:13)),on=tg[i];if(sm)say(g,t(e[0],e[1]),m,y+15,{s:15,b:on});else say(g,t(e[0],e[1]),x-16,y+hh/2+5,{a:'right',s:16,b:on,c:on?A.zar:'#d8d3f5'});strip(g,x,y+(sm?20:0),W,hh,e[2],on?1:.62);if(on){g.strokeStyle=A.zar;g.lineWidth=2;g.strokeRect(x-1,y+(sm?20:0)-1,W+2,hh+2)}});
  if(ok){g.strokeStyle=A.zar;g.lineWidth=3;g.strokeRect(x-2,(sm?30:ty)-2,W+4,H0-16)}});
 K.onLang(()=>{chk();cv.draw()});
})();
/* ===== 3-sahna: simobli lampa ===== */
(function(){
 const NA=6,EX=4.9;let el=[],uv=[],gl=0,coat=1,at=[],hits=0,ex=0;for(let i=0;i<NA;i++)at.push({x:(i+.75)/(NA+.5),y:.5+.24*Math.sin(i*2.4+1),g:0});
 const c=K.ctl('#q3-ctl',[{k:'E',uz:'Elektron energiyasi',en:'Energy of the electrons',min:1,max:9,step:.1,v:4,u:'eV'}],()=>{el=[];uv=[];gl=0;tell()});
 K.seg('#q3-on',[[1,'Oq qoplamali şişa','Glass with white coating'],[0,'Qoplamasiz şişa','Plain glass']],1,v=>{coat=v;tell()});
 function tell(){const y=c.E>=EX;$('#q3-out').innerHTML=[[t('Atom elektrondan oldi','The atom took from the electron'),y?F(EX,1)+' eV':'0'],[t('Elektronda qoldi','Left with the electron'),F(y?c.E-EX:c.E,1)+' eV'],[t('Lampa','The lamp'),y?coat?t('oq nur beradi','gives white light'):t('faqat ultrabinafşa','ultraviolet only'):t('qoronği','stays dark')]].map(r=>`<div><b>${r[1]}</b><span>${r[0]}</span></div>`).join('');
  $('#q3-why').textContent=!y?t('Simob atomi narxi qatʼiy döqonga öxşaydi: 4,9 eV dan bir tiyin kam bersangiz ham olmaydi. Elektron atomga urilib, butun energiyasi bilan qaytadi va lampa yonmaydi.','A mercury atom is like a shop with fixed prices: offer anything less than 4.9 eV and it refuses. The electron bounces off with all its energy, and the lamp stays dark.')
   :coat?t('Atom roppa-rosa 4,9 eV olib, uni ultrabinafşa nur qilib qaytaradi. Köz uni körmaydi, lekin şişadagi oq qoplama ultrabinafşa nurni oddiy yoruğlikka aylantiradi. Kunduzgi lampalar şunday yonadi.','The atom takes exactly 4.9 eV and returns it as ultraviolet light. The eye cannot see it, but the white coating on the glass turns ultraviolet into ordinary light. This is how fluorescent lamps work.')
   :t('Atomlar ultrabinafşa nur çiqaryapti, lekin köz uni körmaydi. Qoplamasiz lampa deyarli qoronği körinadi.','The atoms are giving off ultraviolet light, but the eye cannot see it. Without the coating the lamp looks almost dark.')}
 const born=()=>{el.push({x:-.02,y:.5+(rnd()-.5)*.5,v:1,vy:(rnd()-.5)*.1,E:c.E,h:-1,k:Math.floor(rnd()*NA)})};
 const cv=K.canvas($('#q3'),(g,w,h)=>{const m=w<700?14:Math.max(40,w*.06),x0=m,W=w-2*m,y0=h*.16,H=h*.68,X=x=>x0+x*W,Y=y=>y0+y*H;g.fillStyle='#2c3bbd';g.fillRect(0,0,w,h);
  if(gl>.02&&coat){for(let i=3;i;i--){g.fillStyle=`rgba(255,255,235,${.13*gl})`;g.beginPath();g.roundRect(x0-i*14,y0-i*11,W+i*28,H+i*22,H/2+i*10);g.fill()}}
  g.fillStyle=A.tun;g.beginPath();g.roundRect(x0,y0,W,H,H*.3);g.fill();if(coat){g.fillStyle=`rgba(255,255,240,${.1+.75*gl})`;g.beginPath();g.roundRect(x0,y0,W,H,H*.3);g.roundRect(x0+9,y0+9,W-18,H-18,H*.28);g.fill('evenodd');g.fillStyle=`rgba(255,255,240,${.16*gl})`;g.beginPath();g.roundRect(x0,y0,W,H,H*.3);g.fill()}
  g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.roundRect(x0,y0,W,H,H*.3);g.stroke();g.fillStyle='#fff';g.fillRect(x0-16,y0+H*.36,16,H*.28);g.fillRect(x0+W,y0+H*.36,16,H*.28);
  const R=Math.max(13,Math.min(24,W*.024));for(const a of at){const x=X(a.x),y=Y(a.y);if(a.g>0){g.fillStyle=`rgba(255,196,33,${a.g*.8})`;g.beginPath();for(let i=0;i<=48;i++){const q=i/48*2*pi,r=R*(1.35+.35*(i&1)*a.g+.3*a.g);i?g.lineTo(x+r*Math.cos(q),y+r*Math.sin(q)):g.moveTo(x+r*1.0,y)}g.fill()}g.fillStyle='#fff';g.beginPath();g.arc(x,y,R+2,0,7);g.fill();g.fillStyle=a.g>0?A.qirmizi:A.osmon;g.beginPath();g.arc(x,y,R,0,7);g.fill();say(g,'Hg',x,y+5,{a:'center',b:1,s:Math.round(R*.75),c:a.g>0?'#fff':'#17103f'})}
  for(const e of el){g.fillStyle='#fff';g.beginPath();g.arc(X(e.x),Y(e.y),5.5,0,7);g.fill();g.fillStyle=A.zar;g.beginPath();g.arc(X(e.x),Y(e.y),1.8+3*(e.E/9),0,7);g.fill()}
  for(const u of uv){const x=X(u.x),y=Y(u.y),L=26;K.wave(g,x-u.dx*L,y-u.dy*L,x+u.dx*L,y+u.dy*L,{color:'#b08bff',l:9,a:4,w:2.4})}
  if(uv.length&&w>560)say(g,t('ultrabinafşa nur','ultraviolet light'),x0+W-24,y0-10,{a:'right',s:14,c:'#dfe3ff'});say(g,t('elektronlar','electrons'),x0+4,y0-10,{s:14,c:'#dfe3ff'})});
 let nx=0;const step=dt=>{nx-=dt;if(nx<0){nx=.16;born()}gl*=Math.exp(-dt*.9);for(const a of at)a.g=Math.max(0,a.g-dt*1.6);
  const W=cv.el.clientWidth*.88,H=cv.el.clientHeight*.68;el=el.filter(e=>{const sp=.12+.05*Math.sqrt(e.E)*1.6;const a=at[e.k];if(e.h<0){const dx=(a.x-e.x)*W,dy=(a.y-e.y)*H,d=Math.hypot(dx,dy);e.x+=dx/d*sp*dt*1.4;e.y+=dy/d*sp*dt*1.4*W/H;if(d<24){e.h=1;const q=(rnd()-.5)*2.2;e.vx=Math.cos(q);e.vy=Math.sin(q);if(e.E>=EX){e.E-=EX;a.g=1;const an=(rnd()<.5?-1:1)*(pi/2+(rnd()-.5)*1.1);uv.push({x:a.x,y:a.y,dx:Math.cos(an),dy:Math.sin(an)})}}}else{e.x+=e.vx*sp*dt*1.4;e.y+=e.vy*sp*dt*1.4*W/H;if(e.y<.07||e.y>.93){e.vy*=-1;e.y=Math.max(.07,Math.min(.93,e.y))}}return e.x<1.01&&e.x>-.05});
  uv=uv.filter(u=>{u.x+=u.dx*dt*190/W;u.y+=u.dy*dt*190/H;if(u.y<.09||u.y>.91){if(coat)gl=Math.min(1,gl+.28);return !coat&&u.y>-.35&&u.y<1.35}return true});cv.draw()};
 if(K.still)for(let i=0;i<220;i++){if(i<219){const d=cv.draw;cv.draw=()=>{};step(.04);cv.draw=d}else step(.04)}else K.loop(cv,step);K.onLang(()=>{tell();cv.draw()});
})();
})();
