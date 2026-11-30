'use strict';
// ---- THE GRIEF-EATER: bone mask, liquid shadow body, wrong-jointed arms and hungry tendrils ----
const Curse=(()=>{
 const root=new THREE.Group();root.name='curse';const ink=new THREE.MeshBasicMaterial({color:'#020207',side:THREE.BackSide});
 const M={flesh:Mat.make('skin',{color:'#181126',rough:.34,coat:.5}),mask:Mat.make('ceramic',{color:'#ded1b6',rough:.34,coat:.45}),eye:Mat.make('plain',{color:'#050007',rough:.6}),tooth:Mat.make('ceramic',{color:'#f0e3c0',rough:.38}),red:Mat.make('plain',{color:'#300008',emissive:'#d71933',emissiveI:.35,rough:.4}),violet:Mat.make('plain',{color:'#130022',emissive:'#6b22ff',emissiveI:.45,rough:.5})};
 function out(q,s=1.04){const o=new THREE.Mesh(q.geometry,ink);o.scale.setScalar(s);q.add(o)}
 function mm(g,m,p,r,s,parent){const q=Mat.mesh(g,m,{cast:true,receive:true});if(p)q.position.set(...p);if(r)q.rotation.set(...r);if(s)q.scale.set(...(Array.isArray(s)?s:[s,s,s]));(parent||root).add(q);return q}
 function joint(parent,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g}
 const g=new THREE.Group();root.add(g);const body=joint(g,0,2.3,0);
 const core=mm(Geo.sphere(1.15,32,20),M.flesh,[0,0,0],null,[1.05,1.55,.82],body);out(core,1.035);
 // wrong anatomy: rib-like hoops and violet emotional veins
 for(let i=0;i<7;i++){const rib=mm(Geo.torus(.78+i*.035,.025,24,6),M.violet,[0,.55-i*.19,.02],[PI/2+.08*Math.sin(i),0,0],null,body);rib.scale.z=.7}
 const head=joint(body,0,1.65,.05),mask=mm(Geo.sphere(.66,30,18),M.mask,[0,0,.18],null,[1.0,1.25,.42],head);out(mask,1.04);
 const eyes=[],mouth=new THREE.Group();head.add(mouth);mouth.position.set(0,-.12,.56);
 for(const sx of[-1,1]){const e=mm(Geo.sphere(.105,12,8),M.eye,[sx*.25,.16,.55],null,[1,1.55,.28],head);eyes.push(e);const brow=mm(Geo.box(.28,.055,.045,.01,1),M.mask,[sx*.24,.34,.53],[0,0,sx*.22],null,head)}
 for(let i=0;i<9;i++){const x=(i-4)*.085,tooth=mm(new THREE.ConeGeometry(.035,.18,7),M.tooth,[x,0,0],[PI,0,0],null,mouth);if(i%2)tooth.rotation.x=0,tooth.position.y=-.04}
 // arms are separate chains so they can claw, whip and recoil
 const arms=[];function arm(sx,z,seed){const rootj=joint(body,sx*.78,.48,z),el=joint(rootj,0,-.86,0),wr=joint(el,0,-.82,0);for(const [j,l,r] of[[rootj,.68,.12],[el,.66,.095]]){const q=mm(new THREE.CapsuleGeometry(r,l,8,12),M.flesh,[0,-l/2,0],null,null,j);out(q,1.045)}const hand=mm(Geo.sphere(.16,14,9),M.flesh,[0,-.08,0],null,[1,.7,1.15],wr);out(hand,1.05);for(let k=0;k<4;k++)mm(new THREE.ConeGeometry(.025,.22,6),M.tooth,[(k-1.5)*.055,-.19,.04],[PI,0,(k-1.5)*.2],null,wr);arms.push({rootj,el,wr,hand,sx,seed})}
 arm(-1,.05,.1);arm(1,.05,.8);arm(-1,-.28,1.7);arm(1,-.28,2.6);
 // hungry tendrils: bead chains updated procedurally every frame
 const tendrils=[];for(let k=0;k<8;k++){const beads=[],a=joint(g,0,0,0);for(let i=0;i<7;i++){const r=.12*(1-i/8);const q=mm(Geo.sphere(r,10,7),M.flesh,[0,0,0],null,null,a);beads.push(q)}tendrils.push({beads,a,seed:k*.77})}
 // shadow pool below body
 const pool=mm(new THREE.CircleGeometry(2.8,48),Mat.make('plain',{color:'#030208',rough:.9}),[0,.022,0],[-PI/2,0,0],[1,.65,1],g);pool.receiveShadow=true;
 function update(ctx){const t=ctx.t,c=Path.stateAt(t).curse,C=Score.CUE,rise=sm(11.5,19,t),hit=pulse(t,C.BLACK-.04,.04,.75),dead=sm(C.RELEASE-2,C.RELEASE+1.5,t),gone=sm(C.RELEASE+1.5,C.RELEASE+4,t),clash=Score.pulses(t,[24,26.4,28.8,31.2,33.6,36,38.4,40.8],.03,.5);
  g.visible=t>9.5&&gone<1;g.position.set(c[0],c[1],c[2]);g.rotation.y=c[3];const sc=(.15+.85*rise)*(1-.75*dead);g.scale.setScalar(sc);g.rotation.z=.06*Math.sin(t*.8)+.25*hit;
  body.position.y=2.3+.25*Math.sin(t*1.15)+hit*.4+dead*.8;body.rotation.x=.12*Math.sin(t*.9)-hit*.6+dead*.8-.36*clash;body.position.z=.24*clash;body.rotation.z=.12*Math.sin(t*.73);
  head.rotation.x=.15*Math.sin(t*1.6)-.25*hit;head.rotation.y=.25*Math.sin(t*.63);mouth.scale.set(1+.2*Math.sin(t*3),1+.8*sm(20,27,t)*(1-dead),1);eyes.forEach((e,i)=>e.scale.y=1.55+.3*Math.sin(t*5+i));M.violet.emissiveIntensity=.45+dead*1.5+clash*.35;
  const attack=sm(20,24,t)*(1-dead),rage=sm(52.8,60,t)*(1-dead);arms.forEach((a,i)=>{const w=t*(1.1+i*.18)+a.seed,sw=Math.sin(w),sw2=Math.sin(w*1.7+.5);a.rootj.rotation.x=.35+.5*sw*attack-.65*hit+.3*dead;a.rootj.rotation.z=a.sx*(.65+.35*sw2*attack+.25*rage);a.el.rotation.x=-.7-.55*Math.max(0,Math.sin(w+1.2))*attack+1.1*hit;a.wr.rotation.x=.3*Math.sin(w*2.3);a.hand.scale.setScalar(1+.4*attack+.5*hit)});
  tendrils.forEach((tn,k)=>{const baseA=k/8*PI*2+t*.15;for(let i=0;i<tn.beads.length;i++){const u=i/6,r=(1-u)*.9+.15,x=Math.sin(baseA+u*2.3)*1.15*(1-u*.25),z=-.15+Math.cos(baseA+u*1.8)*.75,y=2.1-u*(1.9+.7*Math.sin(t+k))+(.18*Math.sin(t*2.4+k+u*4));tn.beads[i].position.set(x,y,z);tn.beads[i].scale.setScalar((1-u*.55)*(1+.25*hit)*(1-dead*.7))}});
  pool.scale.set(1+.3*attack, .65+.2*attack,1);pool.material.opacity=.9;pool.rotation.z=t*.04;
 }
 Assets.add('curse',{build(){return root},update,order:32});
 return{root:g};
})();
