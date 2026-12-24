/* Atlas (ikat) naqşi: har bir ip — tölqin funksiyaning bitta nuqtasi.
   amp(u) — |ψ| (0..1), ph(u) — faza. Naqşning kengligi amplitudani, "közlari" fazani körsatadi.
   Tiniqlik: naqş çeti vektor çiziq, yarim şaffof qatlam yöq, ranglar orasida ingiçka töq kontur bor. */
(function(){
let s=11;const J=Float32Array.from({length:2048},()=>{s=(s*16807)%2147483647;return s/2147483647*2-1});
const L=[1,.74,.47,.22],M=[.1,.28,.62,1];
/* pal: [asos, tashqi, örta, içki, markaz] */
window.IKAT=(g,x,y,w,h,amp,ph,pal,o={})=>{
 const d=g.getTransform().a||1,px=q=>Math.round(q*d)/d,v=o.vert;x=px(x);y=px(y);w=px(w);h=px(h);
const len=v?h:w,wid=v?w:h,st=o.step||2,n=Math.ceil(len/st),H=wid/2,c=(v?x:y)+H,sd=o.seed||0,ln=o.line??Math.max(1.2,Math.min(2.6,wid*.02)),z=o.zig??Math.max(1.2,Math.min(4.5,wid*.022));
 if(pal[0]){g.fillStyle=pal[0];g.fillRect(x,y,w,h)}
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.lineJoin='miter';g.miterLimit=3;
 const A=[],P=[];for(let i=0;i<=n;i++){const u=i/n;A.push(Math.max(0,Math.min(1,amp(u))));P.push((1-Math.cos(ph(u)))/2)}
 const pt=(i,r)=>v?g.lineTo(c+r,y+i/n*len):g.lineTo(x+i/n*len,c+r);
 for(let k=0;k<4;k++){
  /* har qatlam — uzluksiz bölaklar; çetida atlasga xos mayda tişçalar */
  const r=A.map((a,i)=>{const q=H*.95*a*L[k]*(1-M[k]*P[i]);return q<.7?0:q+((i&1)?z:0)*(.55+.45*J[((i>>1)*7+k*331+sd*97)&2047])*Math.min(1,q/(4*z))*(k<3?1:.7)});
  g.beginPath();for(let i=0;i<=n;i++){if(!r[i])continue;let e=i;while(e<n&&r[e+1])e++;const p=Math.max(0,i-1),q=Math.min(n,e+1);
   v?g.moveTo(c,y+p/n*len):g.moveTo(x+p/n*len,c);for(let j=i;j<=e;j++)pt(j,Math.min(r[j],H+4));pt(q,0);for(let j=e;j>=i;j--)pt(j,-Math.min(r[j],H+4));g.closePath();i=e+1}
  g.strokeStyle=o.ink||'#17103f';g.lineWidth=2*ln;g.stroke();g.fillStyle=pal[k+1];g.fill()}
 g.restore()};
window.ATLAS={qirmizi:'#d00f45',zar:'#ffc421',nil:'#2338d8',tun:'#17103f',zumrad:'#008f63',oq:'#fff',pushti:'#ff7d9d',osmon:'#45aaff'};
})();
