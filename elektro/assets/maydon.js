/* Elektrodinamika hisoblari (brauzerda va node da bir xil işlaydi). SI, energiya eV da. */
const EM=(function(){
const c=299792458,e=1.602176634e-19,me=9.1093837e-31,mp=1.67262192e-27,u=1.66053907e-27,sq=Math.sqrt;
const o={c,e,me,mp,u,mc2:m=>m*c*c/e};
/* kinetik energiya T (eV) -> γ, β, v, p (kg·m/s), pc (eV) */
o.kin=(T,m)=>{const E0=o.mc2(m),g=1+T/E0,b=sq(T*(T+2*E0))/(T+E0),pc=sq(T*(T+2*E0));return{g,b,v:b*c,pc,p:pc*e/c}};
/* bir jinsli B da vint çiziq; a — burçak (radian), z — zaryad (e birlikda) */
o.vint=(T,m,z,B,a)=>{const k=o.kin(T,m),w=Math.abs(z)*e*B/(k.g*m),T0=2*Math.PI/w;return{...k,w,T0,w0:Math.abs(z)*e*B/m,R:k.p*Math.sin(a)/(Math.abs(z)*e*B),h:k.v*Math.cos(a)*T0}};
o.Bhalqa=(pc,R)=>pc/(c*R);
/* mass-spektrometr: faqat U bilan tezlatilgan yoki v=E/B0 filtridan ötgan ion */
o.Rspek=(m,U,B,z=1)=>sq(2*m*U/(z*e))/B;o.Rfilt=(m,v,B,z=1)=>m*v/(z*e*B);
/* Boris qadami, c=1, B va E lar q/m ga köpaytirilgan; u=γv */
o.boris=(s,E,B,dt)=>{const h=dt/2;let x=s.u[0]+E[0]*h,y=s.u[1]+E[1]*h,z=s.u[2]+E[2]*h;const g=sq(1+x*x+y*y+z*z),t=B.map(b=>b*h/g),k=2/(1+t[0]**2+t[1]**2+t[2]**2);
 const a=x+y*t[2]-z*t[1],b=y+z*t[0]-x*t[2],d=z+x*t[1]-y*t[0];x+=k*(b*t[2]-d*t[1]);y+=k*(d*t[0]-a*t[2]);z+=k*(a*t[1]-b*t[0]);s.u=[x+E[0]*h,y+E[1]*h,z+E[2]*h];const G=sq(1+s.u[0]**2+s.u[1]**2+s.u[2]**2);s.x[0]+=s.u[0]/G*dt;s.x[1]+=s.u[1]/G*dt;s.x[2]+=s.u[2]/G*dt;s.g=G;return s};
/* kesişgan maydonlar: E=ε ŷ, B=ẑ (cB=1, ω0=1), musbat (z=1) yoki manfiy zaryad, boşlanğiç tezlik v0 x̂; nuqtalar [t,x,y,vx,vy,γ] */
o.kesish=(eps,v0,z,tm,n=2400,vy=0)=>{const g=1/sq(1-v0*v0-vy*vy),s={x:[0,0,0],u:[g*v0,g*vy,0],g},P=[[0,0,0,v0,vy,g]],dt=tm/n,k=Math.max(1,Math.ceil(dt/.02));for(let i=1;i<=n;i++){for(let j=0;j<k;j++)o.boris(s,[0,z*eps,0],[0,0,z],dt/k);P.push([i*dt,s.x[0],s.x[1],s.u[0]/s.g,s.u[1]/s.g,s.g])}return P};
/* Yer dipoli: C — Styormer uzunligi (Yer radiusida), tezlik 1; b ekvatorda şimolga (+z) */
o.dipol=(x,y,z)=>{const r2=x*x+y*y+z*z,k=r2**-2.5;return[-3*x*z*k,-3*y*z*k,(r2-3*z*z)*k]};
o.styor=(p,C2,z,ds0=.2)=>{const[x,y,w]=p.x,r=sq(x*x+y*y+w*w),b=o.dipol(x,y,w),B=C2*sq(b[0]**2+b[1]**2+b[2]**2),ds=Math.min(ds0,.25/B,Math.max(.03,.3*(r-.95))),h=ds*C2*z/2,t=[b[0]*h,b[1]*h,b[2]*h],k=2/(1+t[0]**2+t[1]**2+t[2]**2),v=p.v;
 const a=v[0]+v[1]*t[2]-v[2]*t[1],q=v[1]+v[2]*t[0]-v[0]*t[2],d=v[2]+v[0]*t[1]-v[1]*t[0];p.v=[v[0]+k*(q*t[2]-d*t[1]),v[1]+k*(d*t[0]-a*t[2]),v[2]+k*(a*t[1]-q*t[0])];p.x=[x+p.v[0]*ds,y+p.v[1]*ds,w+p.v[2]*ds];return ds};
return o})();
if(typeof module!=='undefined')module.exports=EM;
