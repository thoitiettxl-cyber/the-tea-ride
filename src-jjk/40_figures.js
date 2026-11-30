'use strict';
// ---- FIGURES: original procedural puppets Ren and Pon, outlined like inked animation cels ----
const Figures=(()=>{
 const root=new THREE.Group();root.name='figures';
 const ink=new THREE.MeshBasicMaterial({color:'#05050a',side:THREE.BackSide});
 const M={skin:Mat.make('skin',{color:'#e7b98e',rough:.65}),skin2:Mat.make('skin',{color:'#d69a73',rough:.7}),cloth:Mat.make('cloth',{color:'#111527',rough:.8}),cloth2:Mat.make('cloth',{color:'#252b45',rough:.78}),hair:Mat.make('hair',{color:'#151522',rough:.6,scale:.7}),red:Mat.make('cloth',{color:'#b5232b',rough:.78}),white:Mat.make('paper',{color:'#f5ead5',rough:.75}),paper:Mat.make('paper',{color:'#e8d8aa',rough:.88}),black:Mat.make('plain',{color:'#05050a',rough:.8}),pon:Mat.make('skin',{color:'#11101b',rough:.5}),ponBelly:Mat.make('skin',{color:'#a79eba',rough:.65}),gold:Mat.make('metal',{color:'#caa34e',rough:.42}),tear:Mat.make('ceramic',{color:'#aee9ff',emissive:'#61c9ff',emissiveI:.45,rough:.2,coat:.8})};
 function out(m,s=1.035){const q=new THREE.Mesh(m.geometry,ink);q.scale.setScalar(s);m.add(q);return q}
 function mm(g,m,p,r,s,parent){const q=Mat.mesh(g,m,{cast:true,receive:true});if(p)q.position.set(...p);if(r)q.rotation.set(...r);if(s)q.scale.set(...(Array.isArray(s)?s:[s,s,s]));(parent||root).add(q);return q}
 function joint(parent,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g}
 function capsule(parent,r,len,mat,x=0,y=0,z=0){const q=mm(new THREE.CapsuleGeometry(r,len,8,14),mat,[x,y,z],null,null,parent);out(q,1.05);return q}
 function buildRen(){const g=new THREE.Group();g.name='Ren';root.add(g);const hips=joint(g,0,.92,0),torso=joint(hips,0,.34,0),head=joint(torso,0,.43,0);
  capsule(hips,.19,.24,M.cloth,0,.02,0);capsule(torso,.20,.34,M.cloth2,0,.16,0).scale.z=.72;
  const neck=capsule(head,.065,.10,M.skin,0,-.08,0);const face=mm(Geo.sphere(.205,28,18),M.skin,[0,.08,.02],null,[1,1.08,.88],head);out(face,1.04);
  // inked hair: scalp shell + asymmetric spikes
  const scalp=mm(Geo.sphere(.215,24,14),M.hair,[0,.16,-.015],null,[1.04,.78,.94],head);out(scalp,1.03);for(let i=0;i<13;i++){const a=i/13*PI*2,u=i%2?1:.72,x=.12*Math.sin(a),z=.1*Math.cos(a)-.02;const sp=mm(new THREE.ConeGeometry(.065,.28*u,7),M.hair,[x,.28+(.03*Math.sin(i*2)),z],[.45*Math.cos(a),0,-.45*Math.sin(a)],null,head);out(sp,1.04)}
  // face details: eyes, brows, mouth; all separate so expressions can deform
  const fd={};for(const sx of[-1,1]){fd['eye'+(sx<0?'L':'R')]=mm(Geo.sphere(.035,12,8),M.white,[sx*.073,.08,.19],null,[1,1.45,.28],head);fd['pupil'+(sx<0?'L':'R')]=mm(Geo.sphere(.014,8,6),M.black,[sx*.073,.078,.207],null,[1,1.35,.25],head);fd['brow'+(sx<0?'L':'R')]=mm(Geo.box(.07,.012,.012,.004,1),M.black,[sx*.072,.135,.205],[0,0,sx*.08],null,head)}fd.mouth=mm(Geo.box(.075,.012,.012,.005,1),M.black,[0,.005,.205],null,null,head);fd.blush=mm(Geo.box(.12,.012,.01,.004,1),M.skin2,[0,.035,.202],null,null,head);for(const sx of[-1,1]){const tn='tear'+(sx<0?'L':'R');fd[tn]=mm(Geo.sphere(.018,10,7),M.tear,[sx*.072,.025,.211],null,[.7,1.8,.35],head);fd[tn].visible=false}
  // red cord bracelet
  const cord=mm(Geo.torus(.075,.012,14,7),M.red,[0,0,0],null,null,head);cord.visible=false;
  const A={hips,torso,head,fd};for(const sx of[-1,1]){const side=sx<0?'L':'R',sh=joint(torso,sx*.245,.31,0),el=joint(sh,0,-.29,0),ha=joint(el,0,-.28,0);capsule(sh,.065,.24,M.cloth2,0,-.13,0);capsule(el,.055,.23,M.cloth,0,-.12,0);capsule(ha,.052,.08,M.skin,0,-.02,0);const fist=mm(Geo.sphere(.075,14,9),M.skin,[0,-.08,0],null,[1,.85,1],ha);out(fist,1.06);A['sh'+side]=sh;A['el'+side]=el;A['ha'+side]=ha;A['fist'+side]=fist;
   const hip=joint(hips,sx*.105,-.02,0),knee=joint(hip,0,-.38,0),ank=joint(knee,0,-.37,0);capsule(hip,.075,.30,M.cloth,0,-.17,0);capsule(knee,.065,.30,M.cloth2,0,-.16,0);const foot=mm(Geo.box(.11,.065,.22,.025,2),M.black,[0,-.03,.06],null,null,ank);out(foot,1.05);A['hip'+side]=hip;A['knee'+side]=knee;A['ank'+side]=ank}
  g.userData=A;return{g,A}}
 function buildPon(){const g=new THREE.Group();g.name='Pon';root.add(g);const body=joint(g,0,.33,0),b=mm(Geo.sphere(.31,24,16),M.pon,[0,0,0],null,[1,.92,.88],body);out(b,1.05);mm(Geo.sphere(.20,16,10),M.ponBelly,[0,-.08,.18],null,[.85,.65,.25],body);const fd={};for(const sx of[-1,1]){fd['eye'+(sx<0?'L':'R')]=mm(Geo.sphere(.075,12,8),M.white,[sx*.12,.08,.24],null,[1,1.2,.25],body);fd['pupil'+(sx<0?'L':'R')]=mm(Geo.sphere(.03,8,6),M.black,[sx*.12,.075,.28],null,[1,1.2,.25],body);fd['leg'+(sx<0?'L':'R')]=capsule(body,.045,.12,M.pon,sx*.12,-.31,0)}fd.mouth=mm(Geo.box(.11,.018,.015,.006,1),M.black,[0,-.055,.275],null,null,body);const tag=mm(Geo.box(.18,.28,.012,.008,1),M.paper,[.02,.28,.13],[.35,.05,.12],null,body);out(tag,1.03);fd.tag=tag;g.userData={body,fd};return{g,A:{body,fd}}}
 const REN=buildRen(),PON=buildPon();
 const V={energy:null};
 function poseArm(A,side,shx,shz,elx){const sh=A['sh'+side],el=A['el'+side];sh.rotation.x=shx;sh.rotation.z=(side==='L'?-1:1)*shz;el.rotation.x=elx}
 function face(A,fear=0,rage=0,sad=0,happy=0){for(const side of['L','R']){const sx=side==='L'?-1:1;A.fd['eye'+side].scale.y=1.45-.5*rage-.25*sad;A.fd['pupil'+side].position.y=.078-.015*sad;A.fd['brow'+side].rotation.z=sx*(.08+.45*rage-.28*sad)+sx*.18*fear;A.fd['brow'+side].position.y=.135+.015*fear-.02*rage}A.fd.mouth.scale.x=1+.8*happy+.5*fear;A.fd.mouth.scale.y=1+3.5*happy+2.3*fear+.7*rage;A.fd.mouth.rotation.z=.08*Math.sin(sad*2)}
 function update(ctx){const t=ctx.t,st=ctx.st||Path.bird(t),q=st.state||Path.stateAt(t),rp=q.ren,cp=q.curse,pp=q.pon,C=Score.CUE;
  REN.g.position.set(rp[0],rp[1],rp[2]);REN.g.rotation.y=rp[3];const A=REN.g.userData,beat=Math.sin(t*PI*2/Score.BEAT),breath=.5+.5*Math.sin(t*1.5),fall=sm(24,28,t)*(1-sm(34,38,t)),down=sm(43.2,45,t)*(1-sm(52.8,56,t)),awake=sm(52.8,58,t),punch=pulse(t,C.BLACK-.18,.18,.55),domain=sm(C.DOMAIN,C.DOMAIN+2,t)*(1-sm(C.RELEASE-2,C.RELEASE,t)),after=sm(C.RELEASE,C.DAWN,t),clash=Score.pulses(t,[24,26.4,28.8,31.2,33.6,36,38.4,40.8],.03,.5);
  REN.g.position.y+=fall*.12+down*.05+.025*breath;REN.g.rotation.z=.2*fall-.08*down+.03*Math.sin(t*.8);A.torso.rotation.x=.18+.28*fall+.65*down-.28*awake-.18*punch;A.torso.rotation.y=.25*Math.sin(t*.7)-.35*punch;A.head.rotation.x=-.15+.35*down-.18*awake+.08*Math.sin(t*.9);A.head.rotation.y=.25*Math.sin(t*.45);
  const run=sm(24,26,t)*(1-sm(43.2,45,t)),ph=t*9;for(const side of['L','R']){const s=side==='L'?1:-1;A['hip'+side].rotation.x=.12+run*.65*Math.sin(ph+s*PI)+.7*down-.18*awake;A['knee'+side].rotation.x=Math.max(0,.65*Math.sin(ph+s*PI+.8))*run+.95*down+.12;const lift=awake*.35+punch;A['sh'+side].rotation.x=.15+run*.65*Math.sin(ph+s*PI+PI)+.75*down-lift*(side==='R'?1.45:.45);A['sh'+side].rotation.z=s*(.22+.18*breath+.55*down)+s*(side==='R'?-.25:.15)*awake;A['el'+side].rotation.x=-.35-.35*run-(side==='R'?1.15*punch:.15*awake)-.55*down}A.torso.rotation.y-=.22*clash;A.shR.rotation.x-=1.15*clash;A.elR.rotation.x-=.42*clash;
  // comic offering pose before the omen
  const home=1-sm(12,15,t);if(home>0){A.torso.rotation.x+=.25*home;A.shR.rotation.x=(-.65+.1*Math.sin(t*2))*home+(1-home)*A.shR.rotation.x;A.elR.rotation.x+=-.25*home;A.head.rotation.y+=.35*home}
  const grief=clamp(down*1.2+after*.3,0,1);for(const side of["L","R"]){const tr=A.fd["tear"+side];tr.visible=grief>.08;tr.scale.y=1.8+1.6*grief;tr.position.y=.025-.055*grief;tr.material.emissiveIntensity=.2+.8*grief}face(A,sm(12,25,t)*(1-sm(52,56,t)),awake*(1-after),down+after*.55,home*(1-sm(10,12,t)));
  // black flash hand aura scaling hook for vfx
  V.energy=awake*.6+punch+domain;
  // Pon: squash/bounce, guilty jar beat, terror, relief
  PON.g.position.set(pp[0],pp[1],pp[2]);PON.g.rotation.y=pp[3]+.2*Math.sin(t*.8);const PA=PON.g.userData,bnc=Math.abs(Math.sin(t*5.5)),comic=(1-sm(10,12,t))*sm(6,7,t),fear2=sm(12,24,t)*(1-sm(82,86,t)),relief=sm(82,86,t),loss2=sm(43.2,44,t)*(1-sm(52.8,55,t));PON.g.position.y+=.12*bnc*(comic+relief)+.03*fear2*Math.sin(t*22)-.18*loss2;PON.g.rotation.z=.18*Math.sin(t*4)*(comic+relief)+.35*fear2*Math.sin(t*15)+1.15*loss2;PA.body.scale.set(1+.18*bnc*comic,.92-.12*bnc*comic+.08*fear2,.88+.08*comic);PA.fd.tag.rotation.z=.12+.3*Math.sin(t*4+fear2*10);for(const side of['L','R']){PA.fd['eye'+side].scale.y=(1.2+.7*fear2+.25*comic)*(1-.72*loss2);PA.fd['pupil'+side].scale.setScalar(1-.35*fear2);PA.fd['leg'+side].rotation.x=.5*Math.sin(t*9)*(comic+relief+fear2)}PA.fd.mouth.scale.y=1+4*fear2+2*comic;PA.fd.mouth.scale.x=1+.5*comic;
  // jar episode: Pon dives toward jar then pops free
  if(t>7&&t<10.8){const u=sm(7,8.2,t)*(1-sm(9.7,10.8,t));PON.g.position.x=lerp(PON.g.position.x,.35,u);PON.g.position.z=lerp(PON.g.position.z,1.15,u);PON.g.position.y+=.18*u;PON.g.rotation.x=1.2*u}
 }
 Assets.add('figures',{build(){return root},update,order:30,view(){return{lanGain:.8}}});
 return{REN,PON,V};
})();
