'use strict';
// ---- CURSED ENERGY / DOMAIN / MEMORY VFX: procedural particles, ribbons, hit waves and paper spirits ----
const VFX=(()=>{
 const root=new THREE.Group();root.name='vfx';const C=Score.CUE;
 // one CPU-driven point cloud serves curse motes, heroic aura, petals and rising lights
 const N=760,pos=new Float32Array(N*3),col=new Float32Array(N*3),size=new Float32Array(N),alpha=new Float32Array(N),seed=new Float32Array(N);for(let i=0;i<N;i++)seed[i]=rng(700+i)();
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('aColor',new THREE.BufferAttribute(col,3));geo.setAttribute('aSize',new THREE.BufferAttribute(size,1));geo.setAttribute('aAlpha',new THREE.BufferAttribute(alpha,1));
 const pmat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`attribute vec3 aColor;attribute float aSize,aAlpha;varying vec3 vC;varying float vA;void main(){vC=aColor;vA=aAlpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*(420./max(1.,-mv.z));gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying vec3 vC;varying float vA;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);float a=smoothstep(.5,.08,d)*vA;gl_FragColor=vec4(vC*a,a);}`});
 const pts=new THREE.Points(geo,pmat);pts.frustumCulled=false;root.add(pts);const impactL=Lan.add({x:.5,y:1.8,z:-2,r:9,color:[2.6,.32,.16],gain:1});
 // blue/red cursed-energy ribbons around Ren's right fist
 const ribbons=[];function ribbon(color,rad,len,off){const ps=[];for(let i=0;i<28;i++){const u=i/27,a=u*PI*4+off;ps.push([Math.cos(a)*rad*(1+u), -u*len, Math.sin(a)*rad*(1+u)])}const m=new THREE.Mesh(Geo.tube(ps,.025,5),new THREE.MeshBasicMaterial({color,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));root.add(m);ribbons.push(m)}ribbon(new THREE.Color(.25,1.5,2.6),.11,.8,0);ribbon(new THREE.Color(2.2,.08,.12),.14,.9,2.1);ribbon(new THREE.Color(2.7,.12,.25),.18,1.0,4.2);
 // hit shockwaves / black flash ring
 const rings=[];for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,.025+i*.018,8,96),new THREE.MeshBasicMaterial({color:i?new THREE.Color(2,.04,.02):new THREE.Color(3,3,3),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));root.add(r);rings.push(r)}
 // domain: concentric endless torii made from one instanced box system
 const dg=new THREE.Group();root.add(dg);const unit=Geo.box(1,1,1,.01,1),dm=Mat.make('lacquer',{color:'#7e1020',emissive:'#3b0010',emissiveI:.45,rough:.48});const inst=new THREE.InstancedMesh(unit,dm,180);inst.castShadow=inst.receiveShadow=true;dg.add(inst);{const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),P=new THREE.Vector3(),E=new THREE.Euler();let n=0;for(let k=0;k<36;k++){const a=k/36*PI*2,rad=5.8+(k%3)*2.3,cx=Math.sin(a)*rad,cz=-2+Math.cos(a)*rad,yaw=a+PI/2;const put=(lx,y,lz,sx,sy,sz)=>{P.set(cx+Math.cos(yaw)*lx,y,cz+Math.sin(yaw)*lx+lz);E.set(0,yaw,0);Q.setFromEuler(E);S.set(sx,sy,sz);M.compose(P,Q,S);inst.setMatrixAt(n++,M)};put(-.55,1.15,0,.14,2.3,.16);put(.55,1.15,0,.14,2.3,.16);put(0,2.25,0,1.55,.18,.2);put(0,2.48,0,1.75,.12,.24);put(0,1.82,0,1.2,.12,.16)}inst.count=n}
 const boundary=new THREE.Mesh(new THREE.SphereGeometry(16,48,24),new THREE.MeshBasicMaterial({color:new THREE.Color(.08,0,.015),transparent:true,opacity:0,side:THREE.BackSide,depthWrite:false}));dg.add(boundary);
 // memory paper cranes and warm hand-silhouette motifs
 const memg=new THREE.Group();root.add(memg);const cranes=[];const craneM=Mat.make('paper',{color:'#ffdca4',emissive:'#ff9b4a',emissiveI:.8,rough:.8,double:true});for(let i=0;i<14;i++){const cr=new THREE.Group();const body=new THREE.Mesh(new THREE.ConeGeometry(.09,.28,4),craneM);body.rotation.z=PI/2;cr.add(body);for(const sx of[-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(.32,.12),craneM);w.position.set(sx*.11,.03,0);w.rotation.z=sx*.35;cr.add(w)}memg.add(cr);cranes.push(cr)}
 // curse impact lines: sparse white/red slashes
 const slashM=new THREE.MeshBasicMaterial({color:new THREE.Color(3,3,3),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});const slashes=[];for(let i=0;i<10;i++){const q=new THREE.Mesh(new THREE.PlaneGeometry(1,.035),slashM.clone());root.add(q);slashes.push(q)}
 function update(ctx){const t=ctx.t,st=ctx.st||Path.bird(t),q=st.state||Path.stateAt(t),rp=q.ren,cp=q.curse,awake=clamp(sm(C.AWAKEN-.25,C.AWAKEN+.25,t)*1.25,0,1),black=pulse(t,C.BLACK-.12,.12,.5),black2=pulse(t,C.BLACK-.02,.02,1.2),domain=sm(C.DOMAIN-.8,C.DOMAIN+1,t)*(1-sm(C.RELEASE-1.5,C.RELEASE,t)),release=sm(C.RELEASE,C.RELEASE+3,t),memory=sm(C.LOSS,C.LOSS+2,t)*(1-sm(C.AWAKEN-1,C.AWAKEN,t)),curseOn=sm(12,20,t)*(1-sm(C.RELEASE,C.RELEASE+3,t));
  // particles. Each seed chooses a behavior mix but remains deterministic.
  for(let i=0;i<N;i++){const s=seed[i],u=(s*997+t*(.03+s*.11))%1;let x=0,y=-99,z=0,r=0,g=0,b=0,sz=0,a=0;
   if(i<220&&curseOn>0){const ang=s*PI*2+t*(.25+s),rr=(1.1+s*2.2)*(1-release*1.6);x=cp[0]+Math.cos(ang)*rr;y=cp[1]+1.2+s*3.2+Math.sin(t*2+s*9)*.25;z=cp[2]+Math.sin(ang)*rr*.72;r=.16+s*.10;g=.01;b=.22+s*.12;sz=.035+s*.075;a=curseOn*(.18+.65*s)*(1-release)}
   else if(i<430&&awake>0){const j=i-220,ss=seed[j],ang=ss*PI*2+t*(2.2+ss*2);x=rp[0]+.25+Math.cos(ang)*(.18+ss*.45);y=rp[1]+.8+ss*1.0+Math.sin(t*6+ss)*.12;z=rp[2]+Math.sin(ang)*(.18+ss*.45);const hot=black2+r*.0;x=lerp(x,rp[0]+.25,black2*.4);r=.10+black2*1.5;g=.55-black2*.45;b=1.15-black2*1.0;sz=.025+ss*.055+black2*.05;a=awake*(.25+.65*ss)}
   else if(i<600&&release>0){const j=i-430,ss=seed[j+90],ang=ss*PI*2+t*.35,rr=1+ss*4*(1+release);x=cp[0]+Math.cos(ang)*rr;y=cp[1]+1+ss*2+release*2.4;z=cp[2]+Math.sin(ang)*rr;r=.06;g=.015;b=.02;sz=.035+ss*.09;a=release*(1-sm(3,5,release))* .65}
   else if(i>=600){const j=i-600,ss=seed[j+200],u2=(t*.08+ss)%1;x=-6+ss*12+Math.sin(t+j)*.2;y=1+u2*8;z=-5+seed[j+300]*7;r=.12+ss*.35;g=.42;b=1.0;sz=.025+ss*.045;a=sm(86,90,t)*(1-ss*.35)}
   const k=i*3;pos[k]=x;pos[k+1]=y;pos[k+2]=z;col[k]=r;col[k+1]=g;col[k+2]=b;size[i]=sz*13;alpha[i]=clamp(a,0,1)}
  geo.attributes.position.needsUpdate=true;geo.attributes.aColor.needsUpdate=true;geo.attributes.aSize.needsUpdate=true;geo.attributes.aAlpha.needsUpdate=true;
  // ribbons attach to right hand region
  const fist=[rp[0]+.28*Math.cos(rp[3]),rp[1]+1.15,rp[2]-.28*Math.sin(rp[3])];ribbons.forEach((m,i)=>{m.position.set(...fist);m.rotation.set(t*(2+i)+i,rp[3],i*.8);m.material.opacity=(awake*.38+black*.9+domain*.30)*(i===0?.65:.9);m.scale.setScalar(.65+awake*.45+black*1.0)});
  Lan.pos(impactL,(rp[0]+cp[0])*.5,1.7,(rp[2]+cp[2])*.5);Lan.level(impactL,black2*1.15+domain*.18);rings.forEach((r,i)=>{const u=sm(C.BLACK+i*.08,C.BLACK+.55+i*.08,t);r.visible=u>0&&u<1;r.position.set(cp[0],1.4,cp[2]+1.2);r.rotation.set(PI/2+.1*i,0,rp[3]);r.scale.setScalar(.3+u*8+i*.8);r.material.opacity=(1-u)*black2*.9});
  // domain overlay and torii rotation
  dg.visible=domain>.01;dg.position.set(rp[0],0,rp[2]-2);dg.rotation.y=t*.025;dg.scale.setScalar(.8+.25*domain);boundary.material.opacity=domain*.55;dm.emissiveIntensity=.35+domain*.9+.15*Math.sin(t*8);inst.count=Math.floor(180*domain);
  memg.visible=memory>.01;cranes.forEach((cr,i)=>{const ss=seed[i+500],u=(t*.06+ss)%1;cr.position.set(-2.8+ss*5.6,.8+u*3.2,1.3-ss*2.8);cr.rotation.set(.3*Math.sin(t+i),t*.3+i,.35*Math.sin(t*1.7+i));cr.scale.setScalar(.7+ss*.5);cr.visible=memory>.02});memg.traverse(o=>{if(o.material)o.material.opacity=memory});
  slashes.forEach((q,i)=>{const u=pulse(t,C.BLACK+i*.018,.018,.16);q.visible=u>0;q.position.set(cp[0]+(seed[i]-.5)*3,1.2+seed[i+3]*2,cp[2]+1.5);q.rotation.set(seed[i+5]*.5,rp[3],seed[i+7]*PI);q.scale.set(1.5+seed[i]*3,1,1);q.material.opacity=u*.9});
 }
 Assets.add('vfx',{build(){return root},update,order:45});
 return{root};
})();
