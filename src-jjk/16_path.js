'use strict';
// ---- dramatic state rail: deterministic positions/actions for Ren, Pon and the curse. Keeps the Path.bird interface used by Main. ----
(()=>{const N={t:0,el:8,az:-60,sun:[.55,.7,1.25],zen:[.010,.026,.078],mid:[.030,.055,.15],hor:[.070,.092,.20],hs:[.13,.17,.34],gnd:[.040,.050,.080],fog:.0018,env:.68,ex:1.52,moon:1};
const D={t:96,el:26,az:165,sun:[4.4,3.1,1.8],zen:[.12,.28,.55],mid:[.35,.45,.62],hor:[1.1,.66,.38],hs:[1.7,.9,.42],gnd:[.32,.24,.18],fog:.0012,env:.65,ex:1.18,moon:0};
Sky.K.length=0;Sky.K.push({...N,t:0},{...N,t:52.8},{...N,t:69.6,ex:1.58,fog:.0015},{...N,t:81.6,hor:[.09,.10,.18],ex:1.38},{t:88.8,el:16,az:150,sun:[2.2,1.6,1.2],zen:[.045,.10,.25],mid:[.20,.28,.42],hor:[.88,.48,.32],hs:[1.3,.65,.32],gnd:[.18,.13,.13],fog:.0014,env:.66,ex:1.34,moon:.7},D);})();
const Path=(()=>{
 const CUE=Score.CUE,DUR=Score.DUR,WATER=-.9;
 const key=(ks,t)=>{if(t<=ks[0][0])return ks[0].slice(1);for(let i=1;i<ks.length;i++)if(t<=ks[i][0]){const a=ks[i-1],b=ks[i],u=sm(a[0],b[0],t);return a.slice(1).map((x,j)=>lerp(x,b[j+1],u))}return ks[ks.length-1].slice(1)};
 const RENK=[[0,0,0,1.1,0],[12,0,0,1.1,0],[24,-.3,0,.8,-.2],[28,-2.8,0,2.4,.6],[34,-1.2,0,1.5,.1],[39,.4,0,-.2,-.3],[43.2,-.2,0,1.4,.2],[52.8,-.2,0,1.4,.2],[58,.0,0,.3,0],[62.4,.35,0,-1.2,0],[69.6,.35,0,-1.4,0],[81.6,.1,0,.5,.2],[96,.4,0,1.3,.1]];
 const CURSEK=[[0,0,-4,-18,0],[12,0,-2.5,-13,0],[21,0,-.8,-8,0],[24,.5,0,-4.8,0],[30,1.6,0,-1.6,0],[39,1.2,0,-2.4,0],[43.2,2.2,0,-.4,0],[52.8,2.5,0,-.6,0],[62.35,.8,0,-2.7,0],[63.2,-1.2,1.2,-6.5,0],[69.6,-.4,.7,-4.8,0],[81.6,-.4,1.1,-4.8,0],[96,-.8,2.0,-7,0]];
 const PONK=[[0,.75,0,1.35,0],[8,.9,0,1.0,0],[12,.65,0,1.2,0],[22,.2,0,2.1,0],[31,1.4,0,2.2,0],[38,1.8,0,1.4,0],[43.2,1.8,0,1.6,0],[52.8,1.4,0,1.9,0],[62.4,1.2,0,2.0,0],[81.6,1.0,0,1.7,0],[88.8,.8,0,1.4,0],[96,.9,0,1.5,0]];
 const stateAt=t=>({ren:key(RENK,t),curse:key(CURSEK,t),pon:key(PONK,t)});
 const out=()=>({pos:V3(),vel:V3(),yaw:PI,pitch:0,roll:0});
 function bird(t,o){o=o||out();const a=stateAt(clamp(t-.04,0,DUR)).ren,b=stateAt(clamp(t+.04,0,DUR)).ren,p=stateAt(t).ren;o.t=t;o.pos.set(p[0],p[1],p[2]);o.vel.set((b[0]-a[0])/.08,(b[1]-a[1])/.08,(b[2]-a[2])/.08);o.speed=o.vel.length();o.yaw=p[3];o.pitch=0;o.roll=0;o.mode=t<24?'home':t<43.2?'run':t<52.8?'fallen':t<69.6?'awaken':t<81.6?'domain':'after';o.phase=t/Score.BEAT;o.wing=0;o.legs=0;o.flap=0;o.water=WATER;o.state=stateAt(t);return o}
 const posAt=t=>{const p=stateAt(t).ren;return[p[0],p[1],p[2]]};
 return{bird,posAt,stateAt,WATER,V:1.5,PIER_END:-86.6,zOf:()=>0,dz:()=>0,xAt:t=>posAt(t)[0],sAt:t=>t,HOLD:[]};
})();
