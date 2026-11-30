'use strict';
// ---- SHRINE ROOF STAGE: stone tiles, torii, paper talismans, lanterns, moon and sleeping city ----
const Stage=(()=>{
 const root=new THREE.Group();root.name='stage';const C=Score.CUE;
 const mats={stone:Mat.make('stone',{color:'#596075',rough:.92,scale:.9}),stone2:Mat.make('stone',{color:'#3f465d',rough:.95}),wood:Mat.make('wood',{color:'#4b2230',rough:.7,scale:1.2}),red:Mat.make('lacquer',{color:'#9d1e24',rough:.42,coat:.5}),paper:Mat.make('paper',{color:'#e8d8aa',rough:.88,double:true}),paper2:Mat.make('paper',{color:'#cdb682',rough:.9,double:true}),ink:Mat.make('plain',{color:'#090913',rough:.9}),rope:Mat.make('cloth',{color:'#b59b61',rough:.9}),metal:Mat.make('metal',{color:'#232635',rough:.5}),city:Mat.make('plain',{color:'#11182a',rough:.9}),warm:Mat.make('paper',{color:'#ffd890',emissive:'#ff9a3c',emissiveI:1.8,rough:.8}),moon:Mat.make('paper',{color:'#f5e8c4',emissive:'#c9d7ff',emissiveI:1.2,rough:.8})};
 const inkMat=new THREE.MeshBasicMaterial({color:'#05050a',side:THREE.BackSide});

 // glsl-studies library adaptations: torn-paper deckle noise from fibres/04 and damped spring wind response from common/wind.glsl.
 function fract(x){return x-Math.floor(x)} function gsHash12(x0,y0){let x=fract(x0*.1031),y=fract(y0*.1030),z=fract(x0*.0973);const d=x*(y+33.33)+y*(z+33.33)+z*(x+33.33);x+=d;y+=d;z+=d;return fract((x+y)*z)}
 function gsVnoise2(x,y){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);return lerp(lerp(gsHash12(ix,iy),gsHash12(ix+1,iy),sx),lerp(gsHash12(ix,iy+1),gsHash12(ix+1,iy+1),sx),sy)}
 function gsFbm2(x,y){let s=0,a=.5;for(let i=0;i<4;i++){s+=a*gsVnoise2(x,y);const nx=.8*x-.6*y+5.7,ny=.6*x+.8*y+11.3;x=nx*2.05;y=ny*2.05;a*=.5}return s}
 function tearLineX(y,seed){return .08*Math.sin(y*2.6+seed*1.7)+.05*Math.cos(y*5.8-seed)+(gsFbm2(y*6.5+seed*3.1,1.7)-.5)*.16}
 function tornTagGeometry(w,h,seed){const sh=new THREE.Shape(),n=7;sh.moveTo(-w/2,h/2);sh.lineTo(w/2,h/2);sh.lineTo(w/2,-h/2+.03);for(let i=n;i>=0;i--){const u=i/n,x=lerp(-w/2,w/2,u),tear=(tearLineX(u*2.1,seed)-.02)*.11;sh.lineTo(x,-h/2+.035+Math.max(0,tear))}sh.closePath();const g=new THREE.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:false});g.translate(0,0,-.006);g.computeVertexNormals();return g}
 function windSpringHarmonic(phase,n){const ratio=n/3.35,realPart=1-ratio*ratio,loss=2*.24*ratio;return(realPart*Math.cos(n*phase)+loss*Math.sin(n*phase))/(realPart*realPart+loss*loss)}
 function windResponse(seconds,period,intensity,flutterPhase){const strength=clamp(intensity,0,1);if(!strength||period<=0)return[0,0,0];const phase=TAU*((seconds%period)/period);let gust=.5-.5*Math.cos(phase);gust*=gust;gust*=gust;const bend=(35-56*windSpringHarmonic(phase,1)+28*windSpringHarmonic(phase,2)-8*windSpringHarmonic(phase,3)+windSpringHarmonic(phase,4))/128,load=strength*gust,flutter=sm(.18,.76,load);return[strength*bend,.16*load+.43*flutter*Math.sin(8*phase+flutterPhase-.55),flutter*Math.sin(8*phase+flutterPhase-1.18)]}

 function mesh(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1,outline=0){const q=Mat.mesh(g,m,{cast:true,receive:true});q.position.set(x,y,z);q.rotation.set(rx,ry,rz);q.scale.setScalar(s);root.add(q);if(outline){const o=new THREE.Mesh(g,inkMat);o.scale.setScalar(1+outline);q.add(o)}return q}
 // roof plane and oversized stone tiles
 mesh(Geo.box(19,.28,15,.08,2),mats.stone,0,-.16,.5,0,0,0,1);
 const tileG=Geo.box(1.72,.055,1.72,.04,2),tiles=new THREE.InstancedMesh(tileG,mats.stone2,80);tiles.receiveShadow=tiles.castShadow=true;root.add(tiles);{let n=0,M=new THREE.Matrix4();for(let ix=-4;ix<=4;ix++)for(let iz=-3;iz<=4;iz++){if(n>=80)break;M.makeRotationY(((ix+iz)%2)*.012);M.setPosition(ix*1.9+.07*Math.sin(iz*3), .025, iz*1.86+.05*Math.sin(ix*5));tiles.setMatrixAt(n++,M)}tiles.count=n}
 // parapet and steps
 for(const z of [-6.9,7.9])mesh(Geo.box(19,.7,.35,.06,2),mats.stone,0,.25,z);
 for(const x of [-9.3,9.3])mesh(Geo.box(.35,.7,15,.06,2),mats.stone,x,.25,.5);
 for(let i=0;i<5;i++)mesh(Geo.box(5.5-i*.55,.22,1.0,.04,1),mats.stone,0,-.15-i*.22,-7.4-i*.75);
 // torii gate, intentionally monumental
 const torii=new THREE.Group();root.add(torii);torii.position.set(0,0,-5.7);
 function tmesh(g,m,x,y,z,rx=0,ry=0,rz=0,s=1){const q=Mat.mesh(g,m,{cast:true,receive:true});q.position.set(x,y,z);q.rotation.set(rx,ry,rz);q.scale.setScalar(s);torii.add(q);return q}
 for(const x of [-2.8,2.8]){tmesh(Geo.cyl(.24,.30,5.8,20),mats.red,x,2.9,0);tmesh(Geo.cyl(.34,.38,.35,20),mats.ink,x,.22,0)}
 tmesh(Geo.box(7.2,.42,.55,.05,2),mats.red,0,5.65,0);tmesh(Geo.box(8.0,.32,.7,.05,2),mats.ink,0,6.02,0);tmesh(Geo.box(5.7,.28,.42,.04,2),mats.red,0,4.72,0);tmesh(Geo.box(.38,1.1,.38,.03,1),mats.red,0,5.12,0);
 // shrine posts and beams at back edges
 for(const x of [-7.8,7.8]){mesh(Geo.cyl(.16,.19,3.5,14),mats.wood,x,1.75,5.7);mesh(Geo.box(2.2,.28,.42,.03,1),mats.wood,x,3.4,5.7)}
 // moon disc and its cut-paper halo
 const moon=mesh(new THREE.CircleGeometry(3.1,64),mats.moon,-4.2,9.8,-20,0,0,0,1);moon.material=moon.material.clone();moon.material.fog=false;const halo=mesh(new THREE.RingGeometry(3.2,3.65,64),Mat.make('paper',{color:'#e7d9b8',emissive:'#8fb2ff',emissiveI:.45,double:true}),-4.2,9.8,-20.02,0,0,0,1);halo.material.fog=false;
 // sleeping city: instanced dark slabs + warm windows
 const cityG=Geo.box(1,1,1,.01,1),city=new THREE.InstancedMesh(cityG,mats.city,90);root.add(city);{const R=rng(33),M=new THREE.Matrix4();for(let i=0;i<90;i++){const x=-38+R()*76,z=-34-R()*32,h=2+R()*9,w=1.2+R()*3.2;M.makeScale(w,h,w);M.setPosition(x,h/2-1.2,z);city.setMatrixAt(i,M)}}
 const winG=Geo.box(.12,.12,.02,0,0),winM=Mat.make('plain',{color:'#ffbf69',emissive:'#ff9c3f',emissiveI:1.4}),wins=new THREE.InstancedMesh(winG,winM,260);root.add(wins);{const R=rng(34),M=new THREE.Matrix4();for(let i=0;i<260;i++){const x=-36+R()*72,z=-33-R()*28,y=.3+R()*5.5;M.makeScale(1+R()*1.5,1+R()*1.5,1);M.setPosition(x,y,z+.51);wins.setMatrixAt(i,M)}}
 // lantern posts, visible lamps and entries in the shared light field
 const lamps=[];for(let i=0;i<10;i++){const x=-8+i*1.8,z=i%2?-5.8:6.6,y=1.45;mesh(Geo.cyl(.035,.045,2.1,8),mats.wood,x,1.05,z);const lamp=mesh(Geo.sphere(.22,16,10),mats.warm,x,y,z,0,0,0,1);lamp.scale.y=1.25;const li=Lan.add({x,y,z,r:5.5,color:[1.8,.72,.26],gain:.8});lamps.push({lamp,li,seed:i*.37})}
 // paper talismans on ropes: individually articulated, each with an ink stroke made from geometry
 const talis=[];function talisman(x,y,z,ry,i){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;root.add(g);const p=Mat.mesh(tornTagGeometry(.26,.48,i+1),i%3?mats.paper:mats.paper2,{cast:true,receive:true});g.add(p);const stroke=Mat.mesh(Geo.box(.035,.28,.014,.005,1),mats.ink,{cast:false,receive:false});stroke.position.z=.006;g.add(stroke);const dot=Mat.mesh(Geo.box(.11,.035,.015,.004,1),mats.red,{cast:false,receive:false});dot.position.set(0,.12,.007);g.add(dot);talis.push({g,p,stroke,dot,x,y,z,ry,seed:i*.61,lit:1})}
 for(let i=0;i<28;i++){const u=i/27,x=lerp(-8.2,8.2,u),z=i%2?-4.9:4.8,y=2.6+.35*Math.sin(u*PI*3);talisman(x,y,z,(i%2?.2:-.2),i)}
 // ropes as sagging tubes
 for(const z of [-4.9,4.8]){const pts=[];for(let i=0;i<=16;i++){const u=i/16;pts.push([lerp(-8.5,8.5,u),2.92+.14*Math.sin(u*PI*4),z])}mesh(Geo.tube(pts,.018,6),mats.rope)}
 // offering table/rice jar for the comic beat
 mesh(Geo.box(1.4,.12,.7,.04,2),mats.wood,.7,.45,1.2);for(const x of[.15,1.25])mesh(Geo.box(.12,.8,.12,.03,1),mats.wood,x,.05,1.2);
 const jar=mesh(Geo.lathe([[.0,0],[.25,.02],[.34,.16],[.28,.42],[.20,.52],[.16,.58]],24),Mat.make('ceramic',{color:'#30465f',rough:.35,coat:.6}),.35,.72,1.15);
 // soft cinematic fills tied to the rooftop action
 const fillA=Lan.add({x:0,y:2.2,z:3.4,r:7,color:[.55,.8,1.8],gain:.78}),fillB=Lan.add({x:.6,y:1.2,z:1.1,r:4,color:[2.0,.75,.25],gain:.72});
 // memory talisman: larger, warm, torn later
 const charm=new THREE.Group();root.add(charm);const chp=Mat.mesh(Geo.box(.42,.68,.018,.012,1),mats.paper,{cast:true,receive:true});charm.add(chp);const redcord=Mat.mesh(Geo.torus(.12,.018,16,6),Mat.make('cloth',{color:'#c72e2e',rough:.85}),{cast:true,receive:true});redcord.position.y=.42;redcord.rotation.x=PI/2;charm.add(redcord);const chStroke=Mat.mesh(Geo.box(.055,.42,.022,.006,1),mats.ink,{cast:false,receive:false});chStroke.position.z=.012;charm.add(chStroke);charm.position.set(.15,1.2,.95);
 function update(ctx){const t=ctx.t;
   // lantern dying / returning light
   lamps.forEach((o,i)=>{const die=i/10*8+12.5,off=sm(die,die+.7,t)*(1-sm(82+i*.35,84+i*.35,t)),base=(1-off)*(0.75+.12*Math.sin(t*3+o.seed));Lan.level(o.li,base);o.lamp.material.emissiveIntensity=.25+1.8*base;o.lamp.scale.setScalar(.92+.12*base);o.lamp.scale.y=1.2});
   talis.forEach(o=>{const fear=sm(12,24,t)*(1-sm(82,88,t));const wr=windResponse(t+o.seed,3.4,.34+.58*fear,o.seed*6.1);o.g.rotation.z=.04+wr[0]*.9+wr[2]*.18*fear;o.g.rotation.x=.05+wr[1]*.45;const burn=sm(24+o.seed*.35,25+o.seed*.35,t)*(1-sm(83+o.seed*.2,86+o.seed*.2,t));o.p.scale.y=1-.75*burn;o.p.material=burn>.5?mats.paper2:mats.paper;});
   const mem=sm(43.2,45.2,t)*(1-sm(52.0,52.8,t));charm.visible=t<62||t>81.6;charm.position.set(.15+.15*Math.sin(t*.5),1.2+.025*Math.sin(t*1.4),.95);charm.rotation.set(.12*Math.sin(t*.9),.25*Math.sin(t*.6),.08*Math.sin(t*.8));chp.scale.y=1-.48*sm(43.2,45.4,t);redcord.scale.setScalar(1+.08*Math.sin(t*2));charm.traverse(q=>{if(q.material&&q.material.emissive)q.material.emissiveIntensity=mem*.8});
   moon.scale.setScalar(1+.015*Math.sin(t*.25));halo.rotation.z=t*.01;Lan.level(fillA,.58+.22*sm(52,62,t));Lan.level(fillB,.72+.28*sm(86,92,t));
 }
 Assets.add('stage',{build(){return root},update,order:10});
 return{root,lamps,talis,charm};
})();
