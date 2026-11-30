'use strict';
// ---- PAPER MOON score: 100 BPM, 40 bars = 96 s. One event list drives picture and sound. ----
const Score=(()=>{
 const BEAT=.6,BAR=2.4,BARS=40,DUR=BARS*BAR,S={BEAT,BAR,BARS,DUR};
 const names=['koto','voice','voice2','bass','taiko','wood','shake','bell','chord','strings','curse','paper','step','hit','breath','silence'];
 const T=S.tracks={};names.forEach(n=>T[n]=[]);
 const add=(tr,t,d,m,v,x)=>{const e=Object.assign({t,d,m,v},x);T[tr].push(e);return e};
 const SEC=S.SEC=[['HOME',0,5],['OMEN',5,10],['ATTACK',10,18],['LOSS',18,22],['AWAKEN',22,29],['DOMAIN',29,34],['AFTER',34,40]];
 S.sec=t=>{const b=t/BAR;for(const s of SEC)if(b<s[2])return s[0];return'AFTER'};S.t0=n=>SEC.find(s=>s[0]===n)[1]*BAR;S.t1=n=>SEC.find(s=>s[0]===n)[2]*BAR;
 const CH={Dm:[38,45,50,53,57,62,65,69],Bb:[34,41,46,50,53,58,62,65],Gm:[31,38,43,46,50,55,58,62],A:[33,40,45,49,52,57,61,64],F:[29,36,41,45,48,53,57,60],C:[36,43,48,52,55,60,64,67],Em:[28,35,40,43,47,52,55,59],Asus:[33,40,45,50,52,57,62,64]};
 const PROG=S.PROG=['Dm','Dm','Bb','Gm','Dm','Dm','Bb','A','Dm','Dm','Gm','Bb','Dm','A','Dm','Bb','Gm','A','Dm','Dm','Bb','C','Dm','Dm','Bb','Gm','Dm','A','A','Dm','Bb','Gm','Dm','A','Dm','Bb','Gm','Dm','Dm','Dm'];
 S.chordAt=t=>{const b=clamp(Math.floor(t/BAR),0,BARS-1),n=PROG[b];return{name:n,notes:CH[n],root:CH[n][0],bar:b}};
 S.scaleAt=()=>[50,53,55,57,60,62,65];
 S.quant=(m,t)=>{const sc=S.scaleAt(t);let best=m,bd=99;for(let o=-2;o<=3;o++)for(const s of sc){const q=s+o*12,d=Math.abs(q-m);if(d<bd){bd=d;best=q}}return best};
 for(let b=0;b<BARS;b++)add('chord',b*BAR,BAR,CH[PROG[b]][0],1,{name:PROG[b],notes:CH[PROG[b]],bar:b});
 const mel=(tr,bar0,M,tp,v)=>{for(let k=0;k<M.length;k++)M[k].forEach(n=>add(tr,(bar0+k)*BAR+n[0]*BEAT,n[1]*BEAT,n[2]+tp,v))};
 // fragile paper-moon motif, then its heroic inversion in the domain
 const M1=[[[0,1.5,69],[1.5,.5,67],[2,1,65],[3,1,62]],[[0,2,65],[2,.5,67],[2.5,.5,69],[3,1,72]],[[0,1.5,74],[1.5,.5,72],[2,1,69],[3,1,67]],[[0,3,65],[3,1,62]]];
 const M2=[[[0,.75,62],[.75,.75,65],[1.5,.5,69],[2,1.5,74]],[[0,1,77],[1,.5,74],[1.5,.5,72],[2,2,74]],[[0,1,72],[1,.5,74],[1.5,.5,77],[2,1,79],[3,1,81]],[[0,3,79],[3,1,74]]];
 mel('voice',0,M1,0,.7);mel('voice',18,M1.slice(0,2),0,.82);mel('voice',22,M2,0,.9);mel('voice',29,M2,0,1);mel('voice2',31,M2,-12,.65);mel('voice',34,M1.slice(0,2),0,.65);
 // plucked answer / talisman motif
 for(let b=0;b<BARS;b++){const t0=b*BAR,ch=CH[PROG[b]],sec=S.sec(t0+.01);if(sec==='LOSS')continue;const dense=sec==='DOMAIN'?16:sec==='ATTACK'||sec==='AWAKEN'?8:4;for(let i=0;i<dense;i++){const r=[0,2,4,5,7,5,4,2][i%8];add('koto',t0+i*BAR/dense,1.4,ch[Math.min(7,r)],(i%4===0?.72:.42)*(sec==='HOME'?.62:sec==='DOMAIN'?1:.85),{r,b,n:i})}}
 // bass and harmony
 for(let b=0;b<BARS;b++){const t0=b*BAR,ch=CH[PROG[b]],sec=S.sec(t0+.01),lo=m=>m>45?m-12:m;if(sec==='LOSS'){add('bass',t0,1.8,lo(ch[0]),.55);continue}add('bass',t0,sec==='DOMAIN'?.55:1.2,lo(ch[0]),sec==='DOMAIN'?.95:.72);if(sec==='ATTACK'||sec==='AWAKEN'||sec==='DOMAIN'){add('bass',t0+2*BEAT,.55,lo(ch[1]),.78);add('bass',t0+3.5*BEAT,.28,lo(ch[2]),.5)}}
 for(let b=0;b<BARS;b++){const sec=S.sec(b*BAR+.01),v={HOME:.28,OMEN:.45,ATTACK:.75,LOSS:.22,AWAKEN:1,DOMAIN:1.2,AFTER:.45}[sec];add('strings',b*BAR,BAR,0,v,{notes:CH[PROG[b]].slice(1,6),low:CH[PROG[b]].slice(0,5),bar:b})}
 // percussion: silence, ritual hits, panic, canon
 const tk=(b,beat,v,sz)=>add('taiko',b*BAR+beat*BEAT,.6,0,v,{sz:sz||1});
 for(let b=10;b<18;b++){tk(b,0,b===10?1.1:.9,1);tk(b,1.5,.55);tk(b,2,.75,.9);tk(b,3,.45,.8);if(b%2)tk(b,3.5,.55,.8)}
 for(let i=0;i<24;i++)tk(21,i/4,.18+i*.025,.85);
 for(let b=22;b<26;b++){tk(b,0,.9);tk(b,2,.7);tk(b,3.5,.5)}tk(26,0,1.25,1.25); // black flash bar
 for(let b=29;b<34;b++){tk(b,0,1.05,1.05);tk(b,1,.55);tk(b,1.5,.5);tk(b,2,.9);tk(b,3,.65);tk(b,3.5,.5)}tk(39,0,.7,1.1);
 for(let b=6;b<34;b++){const sec=S.sec(b*BAR+.01);if(sec==='LOSS')continue;const n=sec==='DOMAIN'?16:sec==='ATTACK'||sec==='AWAKEN'?12:8;for(let i=0;i<n;i++)add('shake',b*BAR+i*BAR/n,0,0,i%(n/4)===0?.55:.25)}
 for(let b=2;b<34;b++){const sec=S.sec(b*BAR+.01);if(sec==='LOSS')continue;add('wood',b*BAR+BEAT,0,0,sec==='HOME'?.65:.45,{hi:0});add('wood',b*BAR+3*BEAT,0,0,.5,{hi:1})}
 // bells mark memory/lights/domain pulses
 for(const b of [0,1,3,5,8,12,18,19,20,21,22,24,26,29,30,31,32,33,34,35,36,37,38,39]){const ch=CH[PROG[b]];add('bell',b*BAR,2.8,ch[6]+(ch[6]<70?12:0),b>=29?.72:b>=18?.5:.32)}
 // curse noise, steps, paper strikes, black-flash silence gate
 for(const t of [12,14.4,16.8,19.2,21.6,24,26.4,28.8,31.2,33.6,36,38.4,40.8,43.2])add('curse',t,1.2,0,.7);
 for(let t=24;t<43.2;t+=.6)add('step',t,0,0,1,{foot:Math.round(t/.6)%2,run:t>30});
 for(let i=0;i<4;i++)add('paper',i*BEAT,.18,0,.75,{k:i});add('paper',43.2,.28,0,1,{tear:1});add('paper',95.1,.2,0,1,{seal:1});
 add('hit',62.4,1.4,0,1.25,{black:1});add('hit',69.6,1.0,0,.9,{domain:1});add('hit',81.6,1.4,0,.65,{release:1});add('silence',62.12,.33,0,1);
 names.forEach(n=>T[n].sort((a,b)=>a.t-b.t).forEach((e,i)=>e.i=i));
 S.CUE={OPEN:0,HOME:6,OMEN:12,ATTACK:24,LOSS:43.2,AWAKEN:52.8,BLACK:62.4,DOMAIN:69.6,RELEASE:81.6,DAWN:88.8,PRINT:92.4,SEAL:95.1};
 const liveEv={};names.forEach(n=>liveEv[n]=[]);
 S.live=(tr,e,o)=>{const L=liveEv[tr]||(liveEv[tr]=[]),g=BEAT/4,ev=Object.assign({d:.6,m:62,v:.8,live:1},e);if(!(o&&o.now))ev.t=Math.ceil((ev.t+.008)/g)*g;L.push(ev);if(L.length>64)L.shift();if(S.onLive)S.onLive(tr,ev);return ev};
 S.clearLive=()=>{for(const k in liveEv)liveEv[k].length=0};
 const idxAt=(A,t)=>{let lo=0,hi=A.length;while(lo<hi){const m=(lo+hi)>>1;if(A[m].t<=t)lo=m+1;else hi=m}return lo-1};
 S.last=(tr,t)=>{const A=T[tr],i=idxAt(A,t);return i>=0?A[i]:null};
 S.next=(tr,t)=>{const A=T[tr],i=idxAt(A,t);return i+1<A.length?A[i+1]:null};
 S.recent=(tr,t,w)=>{const A=T[tr],out=[];for(let i=idxAt(A,t);i>=0&&A[i].t>t-w;i--)out.push(A[i]);const L=liveEv[tr];if(L)for(const e of L)if(e.t<=t&&e.t>t-w)out.push(e);return out};
 S.env=(tr,t,decay=.35,filt)=>{let s=0;const w=decay*5,A=T[tr];for(let i=idxAt(A,t);i>=0&&A[i].t>t-w;i--)if(!filt||filt(A[i]))s+=A[i].v*Math.exp(-(t-A[i].t)/decay);const L=liveEv[tr];if(L)for(const e of L)if(e.t<=t&&e.t>t-w&&(!filt||filt(e)))s+=e.v*Math.exp(-(t-e.t)/decay);return s};
 S.beat=t=>{const b=t/BEAT,i=Math.floor(b);return{i,f:b-i}};S.bar=t=>{const b=t/BAR,i=Math.floor(b);return{i,f:b-i}};
 S.pulses=(t,arr,a,d)=>{let z=0;for(const x of arr)z=Math.max(z,pulse(t,x-a,a,d));return z};S.level=keyedLin([[0,.12],[6,.25],[12,.4],[24,.85],[43.2,.18],[52.8,.35],[61.8,.9],[62.1,.08],[62.4,1],[69.6,1],[81.6,.4],[88.8,.25],[96,.05]]);
 S.sing=t=>{const A=T.voice,i=idxAt(A,t);if(i<0)return{m:69,a:0};const e=A[i],u=t-e.t,p=i>0?A[i-1]:e,g=sm(0,.07,u),a=e.v*sm(0,.06,u)*(1-sm(e.d-.02,e.d+.25,u));return{m:lerp(Math.abs(p.m-e.m)<9?p.m:e.m,e.m,g)+.16*Math.sin(u*31)*sm(.2,.55,u),a,e}};
 return S;
})();
