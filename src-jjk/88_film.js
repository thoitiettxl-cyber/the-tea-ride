'use strict';
// ---- FILM DIRECTION: bar-line cuts, negative space, low-angle combat grammar and hand-held impact shake ----
const Film=(()=>{const C=Score.CUE,V={p:V3(),q:V3(),fov:40,focus:8,ap:.012,roll:0,near:.12,box:30},p=V3(),q=V3(),tmp=V3();const E=(a,b,t)=>sm(a,b,t),world=(P,Q,F,o={})=>{V.p.set(...P);V.q.set(...Q);V.fov=F;V.focus=o.fd||V.p.distanceTo(V.q);V.ap=o.ap===undefined?.012:o.ap;V.box=o.box||30;V.roll=o.roll||0};const rp=t=>Path.stateAt(t).ren,cp=t=>Path.stateAt(t).curse,pp=t=>Path.stateAt(t).pon;
 const SHOTS=[
 [0,6,t=>{const u=E(3.8,6,t),D=lerp(17,9,u);world([lerp(-4,1,u),lerp(5.2,2.2,u),D],[0,2.1,-1.5],lerp(34,42,u),{ap:.018,box:32})}],
 [6,9.6,t=>{const u=(t-6)/3.6;world([lerp(-3.1,-2.5,u),1.75,lerp(5.2,4.3,u)],[.35,.82,1.12],42,{ap:.012,fd:4.2,box:13})}],
 [9.6,12,t=>{const u=E(9.6,12,t);world([lerp(2.9,3.4,u),1.55,lerp(4.1,3.5,u)],[.35,.76,1.1],42,{ap:.010,fd:3.7,box:13,roll:.02})}],
 [12,16.8,t=>{const u=E(12,16.8,t);world([lerp(-5.8,-4.4,u),lerp(3.7,2.7,u),lerp(4.8,3.8,u)],[0,3.1,-5.7],lerp(39,45,u),{ap:.012,box:26})}],
 [16.8,21.6,t=>{const u=E(16.8,21.6,t);world([lerp(4.9,3.8,u),1.15,lerp(2.3,1.6,u)],[0,2.4,-5.2],44,{ap:.009,box:26,roll:-.025})}],
 [21.6,24,t=>{const u=(t-21.6)/2.4;world([lerp(-1.9,-1.1,u),2.1,lerp(3.2,2.6,u)],[0,1.4,-1.4],35,{ap:.018,box:16})}],
 [24,28.8,t=>{const u=E(24,28.8,t),r=rp(t),c=cp(t);world([r[0]+lerp(3.8,2.8,u),lerp(.7,1.2,u),r[2]+lerp(4.5,3.5,u)],[lerp(r[0],c[0],.35),1.5,lerp(r[2],c[2],.35)],47,{ap:.008,box:25,roll:.035})}],
 [28.8,33.6,t=>{const u=(t-28.8)/4.8,r=rp(t),c=cp(t);world([lerp(c[0],r[0],.45)+2.4,2.9,lerp(c[2],r[2],.45)+3.8],[r[0],1.3,r[2]-.4],52,{ap:.007,box:28,roll:-.045})}],
 [33.6,38.4,t=>{const u=E(33.6,38.4,t),r=rp(t),q=pp(t);world([q[0]+lerp(-3.2,-2.4,u),1.25,q[2]+lerp(2.7,2.1,u)],[lerp(q[0],r[0],.68),1.15,lerp(q[2],r[2],.68)],42,{ap:.010,fd:3.4,box:16})}],
 [38.4,43.2,t=>{const u=E(38.4,43.2,t),r=rp(t),c=cp(t);world([lerp(c[0]+2.4,r[0]-2.2,u),lerp(2.8,1.1,u),lerp(c[2]+3.4,r[2]+3.0,u)],[r[0],1.25,r[2]],49,{ap:.009,box:24,roll:.06})}],
 [43.2,48,t=>{const u=E(43.2,48,t),r=rp(t),q=pp(t);world([r[0]+lerp(-2.6,-1.8,u),lerp(2.1,1.55,u),r[2]+lerp(3.2,2.5,u)],[lerp(r[0],q[0],.22),.95,lerp(r[2],q[2],.22)],lerp(42,36,u),{ap:.012,fd:3.2,box:14})}],
 [48,52.8,t=>{const u=E(48,52.8,t);world([lerp(-2.8,-1.5,u),1.15,lerp(2.7,1.9,u)],[.15,1.15,.95],32,{ap:.02,fd:2.5,box:10,roll:-.02})}],
 [52.8,57.6,t=>{const u=E(52.8,57.6,t),r=rp(t);world([r[0]+lerp(1.7,.9,u),lerp(.65,1.0,u),r[2]+lerp(2.3,1.8,u)],[r[0],1.25,r[2]-.15],40,{ap:.018,box:15,roll:.025})}],
 [57.6,62.4,t=>{const u=E(57.6,62.4,t),r=rp(t),c=cp(t);world([lerp(r[0]+3.4,c[0]+2.2,u),1.35,lerp(r[2]+3.1,c[2]+2.8,u)],[lerp(r[0],c[0],.35),1.35,lerp(r[2],c[2],.35)],50,{ap:.008,box:24,roll:-.04})}],
 [62.4,64.8,t=>{const u=(t-62.4)/2.4,r=rp(t),c=cp(t);world([r[0]+lerp(3.2,2.3,u),lerp(1.9,1.55,u),r[2]+lerp(3.2,2.5,u)],[lerp(r[0],c[0],.58),1.55,lerp(r[2],c[2],.58)],lerp(38,43,u),{ap:.009,fd:4.2,box:16,roll:.055})}],
 [64.8,69.6,t=>{const u=E(64.8,69.6,t),c=cp(t);world([lerp(c[0]-4,c[0]-2,u),lerp(3.1,1.6,u),lerp(c[2]+4.8,c[2]+3.2,u)],[c[0],1.8,c[2]],46,{ap:.009,box:25,roll:-.07})}],
 [69.6,74.4,t=>{const u=E(69.6,74.4,t),r=rp(t);world([r[0]+lerp(5.5,3.8,u),lerp(2.7,2.1,u),r[2]+lerp(6.3,4.5,u)],[r[0],1.6,r[2]-1.4],54,{ap:.007,box:34,roll:.025})}],
 [74.4,79.2,t=>{const u=(t-74.4)/4.8,r=rp(t),c=cp(t);world([c[0]+lerp(2.6,1.4,u),lerp(1.4,1.9,u),c[2]+lerp(2.8,2.1,u)],[lerp(c[0],r[0],.3),1.6,lerp(c[2],r[2],.3)],42,{ap:.014,box:22})}],
 [79.2,81.6,t=>{const u=(t-79.2)/2.4,r=rp(t);world([r[0]+lerp(1.4,.8,u),lerp(1.0,1.35,u),r[2]+lerp(2.2,1.7,u)],[r[0],1.45,r[2]-.6],36,{ap:.014,box:14})}],
 [81.6,86.4,t=>{const u=E(81.6,86.4,t),r=rp(t),c=cp(t);world([lerp(5.2,3.6,u),lerp(3.8,2.6,u),lerp(6.5,5.2,u)],[lerp(c[0],r[0],.35),1.35,lerp(c[2],r[2],.35)],lerp(48,43,u),{ap:.010,box:28,roll:-.018})}],
 [86.4,91.2,t=>{const u=E(86.4,91.2,t),r=rp(t);world([r[0]+lerp(-2.8,-1.8,u),lerp(1.2,1.6,u),r[2]+lerp(2.7,2.1,u)],[r[0],1.15,r[2]],39,{ap:.018,box:17})}],
 [91.2,96.1,t=>{const u=smoother(91.2,95.8,t),D=lerp(7.5,12.5,u);world([lerp(1.2,-2.6,u),lerp(1.7,3.5,u),D],[0,2.0,-2.5],lerp(42,34,u),{ap:.012*(1-u),box:30})}]
 ];
 const free={yaw:0,pitch:0,zoom:1,tyaw:0,tpitch:0,tzoom:1,hold:0,ride:0,tride:0};
 function update(ctx){const t=ctx.t;let sh=SHOTS[SHOTS.length-1];for(const s of SHOTS)if(t<s[1]){sh=s;break}V.near=.12;V.shot=sh;sh[2](t);
  // print is a storytelling device: closed sheet, memory, black-frame punctuation, final seal
  const open=1-sm(3.5,5.4,t),memory=sm(44.1,45.6,t)*(1-sm(52.1,52.8,t)),close=sm(C.PRINT,C.PRINT+1.2,t),hitpr=pulse(t,C.BLACK-.02,.035,.09);const pr=clamp(open+memory*.72+close+hitpr*.35,0,1);LU.uPrint.value=Film.printLock===undefined?pr:Film.printLock;Post.fin.uBorder.value=clamp(open+memory*.5+close,0,1);Post.fin.uSeal.value=t<5?sm(2.4,2.8,t)*(1-sm(3.4,4,t)):clamp((t-C.SEAL)/.16);
  const B=Post.fin.uBlocks.value,k=i=>sm(0,.16,t-i*Score.BEAT);if(t<5)B.set(k(0),k(1),k(2),k(3));else B.set(1,1,1,1);
  Post.fin.uFade.value=t<.2?1-sm(0,.2,t):sm(95.65,96,t);Post.fin.uFlash.value=pulse(t,C.BLACK-.025,.05,.24)*1.2+pulse(t,C.DOMAIN,.08,.8)*.12+pulse(t,C.RELEASE,.1,1.5)*.08;
  // optional look-around (same interaction contract as the source film)
  free.hold=Math.max(0,free.hold-ctx.dt);if(free.hold<=0){free.tyaw*=Math.exp(-1.1*ctx.dt);free.tpitch*=Math.exp(-1.1*ctx.dt);free.tzoom=1+(free.tzoom-1)*Math.exp(-.8*ctx.dt)}const kk=1-Math.exp(-9*ctx.dt);free.yaw+=(free.tyaw-free.yaw)*kk;free.pitch+=(free.tpitch-free.pitch)*kk;free.zoom+=(free.tzoom-free.zoom)*kk;free.ride+=(free.tride-free.ride)*(1-Math.exp(-4*ctx.dt));
  p.copy(V.p);q.copy(V.q);if(Math.abs(free.yaw)+Math.abs(free.pitch)+Math.abs(free.zoom-1)>1e-4){const pv=tmp.set(ctx.st.pos.x,ctx.st.pos.y+1.4,ctx.st.pos.z),d=p.clone().sub(pv),R=d.length()*free.zoom,th=Math.atan2(d.x,d.z)+free.yaw,ph=clamp(Math.asin(clamp(d.y/d.length(),-1,1))+free.pitch,-.35,1.35);d.set(Math.sin(th)*Math.cos(ph),Math.sin(ph),Math.cos(th)*Math.cos(ph)).multiplyScalar(R);p.copy(pv).add(d);q.lerp(pv,clamp(Math.abs(free.yaw)+Math.abs(free.pitch),0,1));V.focus=p.distanceTo(pv)}
  const amp=clamp(V.focus*.0015,.0005,.015),impact=Score.env('taiko',t,.14)*.014+pulse(t,C.BLACK,.02,.25)*.15+pulse(t,C.DOMAIN,.03,.5)*.035;p.x+=(Math.sin(t*1.31)+.55*Math.sin(t*2.9+1))*amp;p.y+=(Math.sin(t*1.7+2)+.45*Math.sin(t*3.7))*amp*.7+impact*Math.sin(t*47)*.25;p.z+=Math.sin(t*1.1+4)*amp*.6+impact*Math.sin(t*39+1)*.2;
  const cam=ctx.cam;cam.position.copy(p);cam.up.set(0,1,0);cam.near=V.near;cam.far=900;const asp=cam.aspect,base=16/9;cam.fov=asp<base?Math.min(100,2*Math.atan(Math.tan(deg(V.fov)/2)*lerp(base/asp,1,asp<1?.42:.25))*180/PI):V.fov;cam.updateProjectionMatrix();cam.lookAt(q);if(V.roll)cam.rotateZ(V.roll);cam.updateMatrixWorld();LU.uPrintC.value.x=.5;LU.uPrintC.value.y=.47}
 function view(ctx){return{focus:V.focus,aperture:V.ap,lightFocus:tmp.copy(V.q).setY(Math.max(.4,V.q.y)).clone(),lightBox:V.box,shafts:.55+sm(86,94,ctx.t)*.45,lanGain:.65+sm(82,88,ctx.t)*.55}}
 return{update,view,SHOTS,free,V,printLock:undefined};
})();
