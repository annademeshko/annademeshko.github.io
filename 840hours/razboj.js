'use strict';
// A vertical Pirot loom. Y is height, +Z is the weaver's side. All geometry is in metres.
window.pirotFrame=function(T,images){
 const rig=new T.Group(),root=new T.Group(),lower=new T.Group(),upper=new T.Group(),tupica=new T.Group(),bundle=new T.Group();
 rig.add(root);root.rotation.x=-.066;
 root.add(lower,upper,tupica,bundle);
 const tau=Math.PI*2,sin=Math.sin,cos=Math.cos,PI=Math.PI,vec=(...args)=>new T.Vector3(...args);
 const map=(n,linear=false)=>{const a=new T.Texture(images[n]);a.needsUpdate=true;a.anisotropy=4;
 if(!linear)a.colorSpace=T.SRGBColorSpace;a.wrapS=a.wrapT=T.RepeatWrapping;return a};
 const woodMap=map('wood.jpg'),normal=map('wood-n.jpg',true);
 const hardwood=new T.MeshStandardMaterial({map:woodMap,normalMap:normal,normalScale:new T.Vector2(.74,.74),roughness:.65,vertexColors:true});
 const nail=new T.MeshStandardMaterial({roughness:.42,metalness:.37,vertexColors:true});
 const wool=new T.MeshStandardMaterial({roughness:.98,vertexColors:true,side:T.DoubleSide});
 const color=new T.Color();
 let block,seed=9106;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function batch(obj){block={obj,bin:new Map()}}
 function bake(){
  for(const [mat,b] of block.bin){
   const g=new T.BufferGeometry();
   for(const [name,list,num] of [['position',b.p,3],['normal',b.n,3],['color',b.c,3],['uv',b.u,2]])g.setAttribute(name,new T.Float32BufferAttribute(list,num));
   g.setIndex(b.i);const mesh=new T.Mesh(g,mat);mesh.castShadow=mat!==wool;mesh.receiveShadow=true;block.obj.add(mesh)
  }
 }
 const up=vec(0,1,0),quat=(a,b)=>new T.Quaternion().setFromUnitVectors(up,vec(...b).sub(vec(...a)).normalize());
 function part(geom,pt,q,mat,shade=1,tint=0xffffff,uv='auto'){
  if(!block.bin.has(mat))block.bin.set(mat,{p:[],n:[],c:[],u:[],i:[]});
  const b=block.bin.get(mat),off=b.p.length/3,att=geom.attributes;
  const randX=rnd(),randY=rnd();
  color.setHex(tint).multiplyScalar(shade);
  let xyz=vec(),N=vec();
  for(let i=0;i<att.position.count;i++){
   xyz.fromBufferAttribute(att.position,i);N.fromBufferAttribute(att.normal,i);
   if(uv==='round'&&Math.abs(N.y)<.94)b.u.push(att.uv.getX(i)*.67+randX,xyz.y*1.35+randY);
   else if(Math.abs(N.y)>.94)b.u.push(xyz.x*2.7+randX,xyz.z*2+randY);
   else b.u.push((xyz.x+xyz.z)*1.6+randX,xyz.y*1.6+randY);
   const worn=mat===hardwood&&uv!=='round'?Math.max(0,1-Math.max(Math.abs(N.x),Math.abs(N.y),Math.abs(N.z))):0;
   if(q){xyz.applyQuaternion(q);N.applyQuaternion(q)}
   b.p.push(xyz.x+pt[0],xyz.y+pt[1],xyz.z+pt[2]);b.n.push(N.x,N.y,N.z);
   const dark=block.obj===root?(.63+.37*smooth(.0,.32,xyz.y+pt[1])):1;
   const ax=Math.abs(xyz.x+pt[0]),ay=xyz.y+pt[1];
   const recess=block.obj===root&&mat===hardwood&&ax>.795?
    .22*(1-smooth(.067,.135,Math.min(Math.abs(ay-lo),Math.abs(ay-hi)))):0;
   const shadeAt=dark*(1-recess);
   b.c.push(color.r*shadeAt*(1+.87*worn),color.g*shadeAt*(1+.62*worn),color.b*shadeAt*(1+.41*worn));
  }
  if(geom.index){for(let i of geom.index.array)b.i.push(i+off)}
  else for(let i=0;i<att.position.count;i++)b.i.push(i+off);
  geom.dispose()
 }
 function stick(a,b,r,mat=hardwood,shade=2,tint=0xffffff,rs=r,res=18){
  const h=vec(...a).distanceTo(vec(...b));if(h<1e-5)return;
  part(new T.CylinderGeometry(rs,r,h,res,1),a.map((v,i)=>(v+b[i])/2),quat(a,b),mat,shade,tint,'round')
 }
 function plank(a,b,w,d,val=2.1,bevel=.004,tint=0xffffff,mat=hardwood){
  const h=vec(...a).distanceTo(vec(...b)),s=new T.Shape(),x=w/2-bevel,z=d/2-bevel;
  s.moveTo(-x,-z);s.lineTo(x,-z);s.lineTo(x,z);s.lineTo(-x,z);s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:h-bevel*2,steps:1,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2});
  g.translate(0,0,-h/2+bevel);g.rotateX(-PI/2);part(g,a.map((v,i)=>(v+b[i])/2),quat(a,b),mat,val,tint);
 }
 function loop(x,y,z,r,wire,tint=0xceb275,axis='z',mat=nail,shade=1){
  const g=new T.TorusGeometry(r,wire,6,24);
  if(axis==='x')g.rotateY(PI/2);if(axis==='y')g.rotateX(PI/2);
  part(g,[x,y,z],null,mat,shade,tint)
 }
 function bolt(x,y,z,r=.012){
  stick([x,y,z],[x,y,z+.004],r*1.56,nail,1,0x443329);
  loop(x,y,z+.004,r*1.46,r*.10,0xa97b43);
  stick([x,y,z+.003],[x,y,z+.014],r,nail,1,0xb58a52,r,6);
  stick([x,y,z+.013],[x,y,z+.015],r*.54,nail,1,0x4c3728)
 }
 function cord(pts,r,tint=0xd4c19e,val=1,mat=wool,steps=12,sides=5){
  const path=new T.CatmullRomCurve3(pts.map(a=>vec(...a)));
  part(new T.TubeGeometry(path,steps,r,sides,false),[0,0,0],null,mat,val,tint)
 }
 const lo=.325,hi=1.927,radius=.101,rod=1.363;
 lower.position.set(0,lo,-radius);upper.position.set(0,hi,-radius);
 batch(root);
 for(const dir of [-1,1]){
  const X=.904*dir;
  plank([X,.036,-.509],[X,-.028,.455],.119,.095,1.58,.006);
  plank([X,-.019,-.097],[X,2.127,-.097],.119,.123,2.35,.007);
  plank([X,.08,-.465],[X,.815,-.129],.076,.065,1.94,.004);
  plank([X,.012,.391],[X,.51,-.079],.074,.065,2.46,.004);
  for(const y of [.34,.697,1.57,1.79,1.964,2.064]){
   stick([X,y,-.037],[X,y,-.034],.013,nail,.94,0x23170e);
   loop(X,y,-.034,.013,.0016,0x997355);
  }
  for(const y of [.119,.525,.932,1.34,1.447,1.682,2.002])bolt(X,y,-.036);
  for(const y of [lo,hi]){
   plank([X,y-.095,-.11],[X,y+.097,-.11],.139,.165,1.94,.004);
   stick([X+dir*.054,y,-.101],[dir*1.019,y,-.101],.071,hardwood,1.5,0xeccba3,.07,12);
   stick([dir*.98,y,-.101],[dir*1.013,y,-.101],.073,nail,1,0x665045,.073,20);
   stick([dir*1.015,y,-.101],[dir*1.093,y,-.101],.032,hardwood,2.2,0xffffff,.029,12);
   for(const dy of [-.046,.046])bolt(X,y+dy,-.028,.01);
   loop(dir*1.019,y,-.101,.051,.0035,0xb7894c,'x');
  }
  plank([X,rod-.051,-.066],[X,rod-.051,.235],.061,.045,2.44,.003);
  plank([X,rod-.126,.193],[X,rod+.056,.193],.064,.052,2.63,.004);
  plank([X,rod-.287,-.045],[X,rod-.055,.153],.037,.033,2.41,.003);
  bolt(X,rod-.047,.221);
  for(let i=0;i<6;i++)loop(X+dir*(.034+.004*i),rod,.149,.025,.002,0xb6a284,'x',wool);
  // Twisted figure-eight lashings between each support and heddle rod.
  for(let turn=0;turn<3;turn++){
   const way=[];
   for(let j=0;j<=32;j++){
    const a=j*PI/16,rad=.029+.0011*sin(a*7);
    way.push([X+dir*(.041+turn*.005+.013*cos(a)),rod-.018+rad*cos(2*a)*1.59,.171+.052*sin(a)])
   }
   cord(way,.0024,0xe4c89e,.95,wool,36,5)
  }
  cord([[X+dir*.049,rod+.011,.17],[X+dir*.058,rod-.027,.20],[X+dir*.062,rod-.083,.19],[X+dir*.077,rod-.123,.192]],.0026,0xc8ad7b,1,wool,14);
  stick([X,1.618,-.112],[X,1.618,.05],.015,hardwood,2.4);
  for(const z of [-.409,.346]) {
   stick([X,.048-z*.066,z],[X,.059-z*.066,z],.017,nail,.9,0x594637,.015,8)
  }
 }
 plank([-.912,.124,-.419],[.912,.124,-.419],.067,.056,1.51);
 plank([-.917,1.791,-.21],[.917,1.791,-.21],.05,.05,1.55);
 stick([-1,rod,.149],[1,rod,.149],.023,hardwood,3.8,0xffefda,.023,28);
 plank([-.976,1.618,-.001],[.976,1.618,-.001],.034,.022,3.25,.003);
 stick([-.755,1.735,-.016],[.755,1.735,-.016],.009,hardwood,2.55);
 // A fixed shed rod, with the leases and separate heddle loops.
 for(let i=0;i<142;i++){
  const a=-.705+i*.01;
  cord([[a-.002,rod-.001,.0],[a-.002,rod-.008,.1],[a-.0026,rod-.025,.153],[a-.002,rod,.174],[a+.002,rod+.025,.151],[a+.002,rod+.011,.074],[a+.002,rod,.002]],.00108,0xebdaba,.66+rnd()*.38,wool,10,4)
 }
 for(let s of [-1,1]){
  cord([[s*.76,hi+.09,-.068],[s*.69,1.878,.03],[s*.6,1.738,.037],[s*.47,1.618,.018]],.0022,0xe4cfa8,1,wool,16);
  for(let j=0;j<10;j++)loop(s*(.446+j*.005),1.618,0,.0205,.00245,0xc3ac88,'x',wool)
 }
 // Tie-offs in little groups above the upper apron beam.
 for(let i=0;i<48;i++){
  const x=(i-23.5)*.0295;
  cord([[x-.012,hi-.029,.002],[x,hi+.044,.0004],[x+.004,hi+.097,-.056],[x,hi+.107,-.108],[x+.012,hi+.008,-.207]],.0021,0xe4cfa7,.92,wool,10,4)
 }
 bake();
 for(const beam of [lower,upper]){
  batch(beam);
  stick([-.847,0,0],[.847,0,0],radius,hardwood,2.32,0xfff0d7,radius,44);
  for(let d of [-1,1]){
   stick([d*.794,0,0],[d*.827,0,0],radius+.002,nail,1,0x524033,radius+.002,32);
   for(let j of [0,.032])loop(d*(.794+j),0,0,.103,.0029,0xb2945d,'x');
   for(let k=0;k<12;k++){
    const theta=k*tau/12;
    stick([d*.811,.101*cos(theta),.101*sin(theta)],[d*.811,.105*cos(theta),.105*sin(theta)],.0046,nail,.95,0xbca077,.0038,8)
   }
   for(let j=0;j<5;j++)loop(d*(.726+.004*j),0,0,.102,.0023,0xe9d2a9,'x',wool)
  }
  bake()
 }
 batch(root);
 // The locking lever rests against the upright while weaving.
 stick([1.051,.16,-.182],[1.051,.616,.038],.017,hardwood,2.7,0xf5dfbd,.022);
 stick([1.051,.594,.027],[1.051,.644,.052],.023,nail,1,0x977044);
 stick([-1.052,1.776,-.189],[-1.052,2.099,.003],.015,hardwood,2.85,0xf8e5c4,.019);
 bake();
 // Tupica: eleven tapered teeth set into a weighted wooden stock.
 batch(tupica);
 plank([-.087,.067,0],[.087,.067,0],.059,.047,3.55,.006,0xffd69a);
 plank([-.09,.079,0],[.09,.079,0],.015,.052,2.27,.003,0xf5bc7b);
 for(const s of [-1,1]){
  bolt(s*.058,.061,.024,.005);
  plank([s*.072,.039,0],[s*.072,.095,0],.009,.053,1,.001,0x644d31,nail)
 }
 const handle=new T.LatheGeometry([[0,.088],[.023,.089],[.021,.106],[.013,.126],[.012,.186],[.016,.214],[.016,.226],[.012,.231],[0,.232]].map(q=>new T.Vector2(...q)),24);
 part(handle,[0,0,0],null,hardwood,3.4,0xffdda7,'round');loop(0,.11,0,.017,.0026,0xad814b,'y');
 for(let n=0;n<3;n++)loop(0,.199+n*.0035,0,.0145+n*.00052,.00078,0x966138,'y',hardwood,2.4);
 for(let i=-5;i<=5;i++){
  stick([i*.013,0,-.013],[i*.013,.043,-.004],.00145,nail,1,0x908675,.004,9)
 }
 bake();
 // Twisted hanks of coloured wool are separate lengths, not a flying shuttle.
 function wind(obj,tint,l=1){
  batch(obj);
  for(let i=0;i<28;i++){
   const a=tau*i/28,b=rnd(),len=.039+.013*b,coords=[];
   for(let j=0;j<=13;j++){
    const u=j/13*tau;
    const r=(.012+.006*rnd())*Math.sin(u);
    coords.push([len*Math.cos(u),r*Math.sin(a+.86*Math.cos(u))+.006*sin(a),r*Math.cos(a+.86*Math.cos(u))+.006*cos(a)])
   }
   cord(coords,.00193,tint,.62+.6*rnd(),wool,16,5)
  }
  for(let j=-3;j<=3;j++)loop(j*.0023,0,0,.0134,.0017,tint,'x',wool,.74+.42*rnd());
  bake();obj.scale.setScalar(l)
 }
 const chart=window.pirotChart(images['carpet.webp']);
 const yarnMaterial=new T.MeshStandardMaterial({roughness:.945,vertexColors:true,side:T.DoubleSide});
 yarnMaterial.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 strandAt;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n strandAt=position;');
  shader.fragmentShader='varying vec3 strandAt;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 yarnP=strandAt*1000.;
   float n=fract(52.982*fract(dot(floor(yarnP.xy*12.),vec2(.06711,.005837))))-.5;
   float t=sin(yarnP.x*.42+yarnP.z*.14);
   float crinkle=sin((yarnP.y+.136*yarnP.x+.35*t)*12.+.31*yarnP.z);
   float pile=sin(yarnP.x*1.35+yarnP.y*26.+t*9.);
   float detail=1.-smoothstep(.06,.68,length(fwidth(yarnP)));
   diffuseColor.rgb*=max(.18,1.+detail*(.44*n+.22*crinkle+.13*pile));
  `)
 };
 wind(bundle,0xffffff,.82);bundle.traverse(p=>{if(p.isMesh)p.material=yarnMaterial});
 // Flyaway fibres follow a lightly wound skein. Uneven tangents break the
 // straight outer silhouette at macro distance without baking a flat decal.
 {
  const fuzz=[],col=[];
  let seedF=48;const rand=()=>((seedF=(Math.imul(seedF,1664525)+1013904223)>>>0)/4294967296);
  for(let f=0;f<940;f++){
   const aa=rand()*tau,begin=rand()*tau,reach=.08+rand()*.65,brightness=.63+1.6*rand();
   let prev=null;
   for(let j=0;j<=5;j++){
    const u=j/5,b=begin+reach*u,r=.0207+.0031*sin(6*aa+b)+.0035*sin(u*PI)*sin(f)+.00126*(rand()-.5);
    const v=[.0504*cos(b),r*sin(b)*sin(aa+.78*cos(b))+.005*sin(aa),r*sin(b)*cos(aa+.78*cos(b))+.005*cos(aa)];
    if(j){fuzz.push(...prev,...v);for(let n=0;n<6;n++)col.push(brightness)}
    prev=v
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(fuzz,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
  const nap=new T.LineBasicMaterial({transparent:true,opacity:.27,vertexColors:true,depthWrite:false});nap.color=yarnMaterial.color;
  bundle.add(new T.LineSegments(geo,nap))
 }
 const hanks=[];
 for(let i=0;i<6;i++){
  const knot=new T.Group(),ball=new T.Group();knot.add(ball);root.add(knot);
  const reach=.043+.056*rnd(),k=.50+.24*rnd();wind(ball,0xffffff,k);ball.position.set(.007,-reach,.03);ball.rotation.z=1.33+rnd()*.53;
  batch(knot);cord([[0,.001,0],[-.005,-.014,.017],[.003,-reach*.57,.025],[.009,-reach,.03]],.0015,0xffffff,1);bake();
  const mat=wool.clone();mat.onBeforeCompile=yarnMaterial.onBeforeCompile;knot.traverse(p=>{if(p.isMesh)p.material=mat});
  hanks.push({knot,mat})
 }
 const clothMap=map('carpet.webp'),reliefMap=map('relief.webp',true);
 clothMap.wrapS=clothMap.wrapT=reliefMap.wrapS=reliefMap.wrapT=T.ClampToEdgeWrapping;
 const rugMat=new T.MeshStandardMaterial({map:clothMap,bumpMap:reliefMap,bumpScale:.00125,roughness:.96,vertexColors:true,side:T.DoubleSide});
 rugMat.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 grid=vMapUv*vec2(426.,1561.);
 float visibleWeave=1.-smoothstep(.20,.55,fwidth(grid.x));
 float spread=texture2D(bumpMap,vBumpMapUv).g-.51;
 float longitude=(grid.x+.065*spread+.07*sin(grid.y*.08))*6.283185;
 float latitude=(grid.y+.13*spread+.086*sin(grid.x*.76))*6.283185;
 float pill=cos(longitude*.5)*cos(latitude*.5);
 vec2 fibre=vMapUv*vec2(852.,6244.);
 float strands=1.-smoothstep(.24,.56,fwidth(fibre.y));
 float crossing=cos(fibre.x*3.14159265+spread*1.3);
 float y=(fibre.y+crossing*.105+spread*.12+.028*sin(2.6*fibre.x))*6.283185;
 float bulge=cos(y*.5)*crossing;
 float hairy=fract(52.982*fract(dot(floor(fibre*vec2(39.,8.)),vec2(.06711,.005837))))-.5;
 float twist=sin(7.7*fibre.x+.92*y+2.7*spread+.34*crossing);
 diffuseColor.rgb*=1.+visibleWeave*(.11*cos(longitude+.38)+.13*pill+.37*spread+.1*cos(latitude+.4)+.18*hairy);
 diffuseColor.rgb*=max(.24,1.+strands*(.28*cos(y-.91)+.23*bulge+.095*twist+.32*hairy));
 `)};
 const W=1.42,L=2.23,N=178,R=62;
 const grid=new T.PlaneGeometry(W,1,N,R);
 const mesh=new T.Mesh(grid,rugMat);mesh.frustumCulled=false;mesh.receiveShadow=true;root.add(mesh);
 const gp=grid.attributes.position,gu=grid.attributes.uv,gc=new T.BufferAttribute(new Float32Array(gp.count*3).fill(1),3);
 grid.setAttribute('color',gc);
 // Every parallel strip has a circular cross-section and its own position in the shed.
 const threads=852,rings=13,sides=7,rows=rings*sides;
 const warpShape=new T.BufferGeometry(),wn=[],wc=[],wi=[],wp=new T.BufferAttribute(new Float32Array(threads*rows*3),3);
 const wv=[];const stone=new T.Color();
 for(let i=0;i<threads;i++){
  const warm=.65+rnd()*.32;
  const x=(i+.5)*W/threads-W/2+.00010*sin(83.163*i)+.00019*sin(.512*i),r=.00050+.00009*rnd();
  stone.setHex(i%2?0xf5ebd3:0xdbcab0).multiplyScalar(warm);
  const a=rnd()*tau;
  for(let n=0;n<rings;n++)for(let m=0;m<sides;m++){
   const k=i*rows+n*sides+m,t=tau*m/sides+a;
   wp.setX(k,x+r*cos(t)+.000082*sin(.82*n+i*.771)+.00014*sin(.32*n+.41*i));wn.push(cos(t),0,sin(t));wc.push(stone.r,stone.g,stone.b);wv.push(r*sin(t)+.00029*cos(i*27.171+n*.238)+.00012*sin(2.15*i+n*.88));
   const b=m===sides-1?k+1-sides:k+1;
   if(n<rings-1)wi.push(k,k+sides,b,b,k+sides,b+sides);
  }
 }
 warpShape.setAttribute('position',wp);warpShape.setAttribute('normal',new T.Float32BufferAttribute(wn,3));
 warpShape.setAttribute('color',new T.Float32BufferAttribute(wc,3));warpShape.setIndex(wi);wp.setUsage(T.DynamicDrawUsage);
 const warpMat=new T.MeshLambertMaterial({vertexColors:true});
 // At a distance each end covers less than one pixel. Increase coverage
 // and average the light so the warp stays stable as the camera travels.
 const backingHeight={value:1080};
 warpMat.onBeforeCompile=shader=>{
   shader.uniforms.backingHeight=backingHeight;
   shader.vertexShader='uniform float backingHeight; varying float farField; varying vec3 threadPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    threadPoint=position;
    float zView=max(.001,-(modelViewMatrix*vec4(position,1.)).z);
    float pitchPixels=projectionMatrix[1][1]*backingHeight/(1200.*zView);
    farField=1.-smoothstep(.68,2.2,pitchPixels);
    transformed.x+=.000389*normal.x*farField;
   `);
   shader.fragmentShader='varying float farField; varying vec3 threadPoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float woolX=(threadPoint.x+.71)*600.;
    float woolY=threadPoint.y*950.;
    float closer=1.-smoothstep(.06,.43,fwidth(woolX));
    float twist=sin(woolY*.92+woolX*5.2);
    float hairs=sin((woolX+.10*twist)*101.+.94*cos(woolY*2.15+woolX*12.));
    float val=cos(woolX*27.+woolY*1.35+.68*twist);
    float fiber=fract(52.982*fract(dot(floor(threadPoint.xy*vec2(51200.,28000.)),vec2(.06711,.005837))))-.5;
    float ply=cos(woolX*12.3+woolY*2.15+.56*twist+.32*val);
    float fine=1.-smoothstep(.027,.14,fwidth(woolX));
    diffuseColor.rgb*=(1.-.542*farField)*(1.+closer*(.135*hairs+.16*val+.25*twist+.30*fiber+.19*ply)+fine*.181*sin(42.*woolX+6.6*woolY+1.5*ply));
   `).replace('#include <normal_fragment_begin>',`
    #include <normal_fragment_begin>
    vec3 clothFront=normalize(mat3(viewMatrix)*vec3(0.,.066,1.));
    normal=normalize(mix(normal,clothFront,.96*farField));
   `)
  };
 const warp=new T.Mesh(warpShape,warpMat);warp.frustumCulled=false;warp.receiveShadow=true;root.add(warp);warp.onBeforeRender=renderer=>{backingHeight.value=renderer.domElement.height};
 // Leading end of the weft. Loose fibres are separate strands around the plied centre.
 const flying=new T.Group();root.add(flying);
 const traces=[];
 for(let j=0;j<7;j++){
  const steps=j===0?threads*2:120;
  const strandGeo=new T.BufferGeometry(),path=new Float32Array(3*(steps+1)*5),colors=[],idx=[];
  for(let i=0;i<=steps;i++)for(let m=0;m<5;m++){
   const k=i*5+m,b=m===4?k-4:k+1;if(i<steps)idx.push(k,b,k+5,b,b+5,k+5);
   const v=.84+.16*rnd();colors.push(v,v,v)
  }
  strandGeo.setAttribute('position',new T.BufferAttribute(path,3).setUsage(T.DynamicDrawUsage));strandGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));strandGeo.setIndex(idx);
  const strand=new T.Mesh(strandGeo,new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide,vertexColors:true}));
  strand.frustumCulled=false;flying.add(strand);traces.push(strandGeo)
 }
 let work=0;
 const fringe=new T.Group();root.add(fringe);
 batch(fringe);
 for(let i=0;i<72;i++){
  const x=(i-35.5)*.0196;
  for(let j=-4;j<=4;j++){
   const r=.068+.039*rnd();
   cord([[x+j*.002,0,.001],[x,-.017,.003],[x+.002*j,-r*.52,.012],[x+j*.002+.014*(rnd()-.5),-r,.01]],.00118,0xeddfc1,.64+rnd()*.46,wool,5,3)
  }
 }
 bake();
 // One narrow tube per coloured return. Its full section represents one
 // packed pick and sits exactly one half-pitch above the last finished row.
 const seal=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,7),new T.MeshLambertMaterial(),threads);
 seal.frustumCulled=false;seal.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(seal);
 const stub=new T.Object3D();stub.rotation.z=PI*.5;
 const header=fringe.clone(true);
 header.rotation.z=Math.PI;root.add(header);
 const offWhite=wool.clone();
 for(const group of [fringe,header])group.traverse(m=>{if(m.isMesh)m.material=offWhite});
 let prevRow=-1,lastRun=null,parked=-1,previousLift=-1,fixedWarp=false;
 const dimmed=[hardwood,nail,warpMat,wool];
 function present(lift){
  const light=1-.946*smooth(.17,.95,lift);
  dimmed.forEach(mat=>mat.color.setScalar(light));
  const beam=1-smooth(.10,.74,lift);
  warp.visible=beam>0;
 }
 function tick(row,slot,u,fast=false,lift=0){
  const done=row>=chart.rows;
  const {spans,j,dir,run}=chart.resolve(row,slot);
  const pitch=chart.pitch,feed=row*pitch;
  const a=smooth(.03,.24,u)-smooth(.56,.74,u),swing=spanCurve(u);
  function spanCurve(q){return (run.end-run.i>215?smooth(.125,.681,q):smooth(.175,.603,q))}
  const down=smooth(.655,.791,u)-smooth(.825,.985,u);
  const after=Math.max(0,feed-.545),rounds=after/.12,part=rounds%1;
  const minEdge=Math.min(.545,feed),rise=.12*(part-smooth(.53,1,part));
  const plain=minEdge+rise;const held=plain+(feed-plain)*smooth(.084,1,lift);
  const edge=lo+held,wound=feed-held;
  const radiusNow=radius+.005+.008*clamp(wound/1.53);
  const z0=radiusNow-radius;
  const x0=dir>0?run.left:run.right,x1=dir>0?run.right:run.left;
  const mid=(x0+x1)*.5,span=Math.abs(x1-x0),kx=x0+(x1-x0)*swing;
  const waiting=row===0&&slot===0&&u<=.00001;
  const ready=!fast&&!done;
  const changed=prevRow!==row||previousLift!==lift;
  const active=ready?j:-1;
  if(changed){
   present(lift);previousLift=lift;
   lower.rotation.x=wound/radiusNow;upper.rotation.x=feed/.111;
   const peel=smooth(0,.35,lift),free=smooth(.72,1,lift);
   const div=36,forward=.50*peel,base=.5*free;
   const slope=(forward-base)/Math.max(.55,held);
   const tension=smooth(0,.04,held);
   const effective=held/Math.sqrt(1+slope*slope);
   const lead=lo+effective;
   for(let j=0;j<=R;j++){
    const straight=j<=div,angle=straight?0:Math.min(wound/radiusNow,(j-div)/(R-div)*5.49);
    const v=straight?1-j/div:0;
    const py=straight?lo+effective*v:lo-radiusNow*sin(angle),pz=straight?z0+base+v*(forward-base):radiusNow*cos(angle)-radius+base;
    const wovenDistance=straight?feed-held*j/div:wound-angle*radiusNow;
    for(let i=0;i<=N;i++){
     const k=j*(N+1)+i,x=(i/N-.5)*W,heat=straight?(j===0?.97:j===div?.86+.14*peel:1):.76+.06*cos(angle);
     const bend=peel*(.016*sin(8*x+v*1.52-2.5*lift)+.012*sin(16*x-v*5.2+lift));
     const arc=peel*(1-free)*sin(v*PI)*(.041+.034*cos(x*3.1+lift*6));
     const az=straight?tension*.00065*sin(x*68)*sin(j*.46):0;
     gp.setXYZ(k,x+tension*.0004*sin(j*.46+x*3)*sin(j*.36),py+.0038*peel*sin(9*x+v*4.44),pz+az+bend+arc);
     gu.setXY(k,i/N,clamp(wovenDistance/L));
     gc.setXYZ(k,heat,heat,heat)
    }
   }
   gp.needsUpdate=gu.needsUpdate=gc.needsUpdate=true;
   grid.computeVertexNormals();mesh.visible=row>0;
   fringe.visible=feed>0&&wound<.026;fringe.scale.y=smooth(0,.028,feed)*(1-smooth(.004,.026,wound));fringe.position.set(0,lo+.0045*free-wound,z0+base+.015*free);
   header.visible=done&&lift>.055;header.scale.y=smooth(.055,.32,lift);
   header.position.set(0,lead-.005,z0+forward+.014*peel);
   work=edge;prevRow=row
  }
  if(changed||lastRun!==run||parked!==active){
   seal.count=0;
   if(ready){
    for(let i=0;i<slot;i++){
     const b=spans[dir>0?i:spans.length-1-i];
     stub.scale.set(pitch*.54,b.right-b.left,pitch*.54);
     stub.position.set((b.left+b.right)/2,edge+pitch*.5,z0+.00036);
     stub.updateMatrix();seal.setMatrixAt(i,stub.matrix);seal.setColorAt(i,stone.setHex(b.shade));seal.count++
    }
    seal.instanceMatrix.needsUpdate=true;if(seal.instanceColor)seal.instanceColor.needsUpdate=true;
    yarnMaterial.color.setHex(run.shade);
    flying.children.forEach((s,i)=>s.material.color.setHex(run.shade).multiplyScalar(i===0?.96:i%2?1.32:.78))
   }
   const aims=[-.614,-.456,-.316,.312,.468,.617];
   for(let i=0;i<hanks.length;i++){
    const {knot,mat}=hanks[i];
    let best=null,loss=1;
    for(const strip of spans){
     const x=strip.left+.001;
     if(strip===run||Math.abs(x-mid)<span/2+.065)continue;
     let score=Math.abs(x-aims[i])-.4*Math.min(strip.right-strip.left,.062);
     if(score<loss&&Math.abs(x-aims[i])<.063){loss=score;best=strip}
    }
    knot.visible=ready&&!!best&&feed>.11;
    if(best){knot.position.set(best.left+.001,edge+.0002,z0+.003);mat.color.setHex(best.shade)}
   }
   parked=active;lastRun=run
  }
  // Alternate warp ends move apart only across the area of the working colour.
  if(warp.visible&&(changed||ready||!fixedWarp)){
  // The released textile comes towards us. Keep the warp on the loom.
  const warpEdge=lo+plain;
  const limit=fixedWarp&&!ready?6:rings;
  fixedWarp=!ready;
  const p=wp.array;
  for(let i=0;i<threads;i++){
   const x=(i+.5)*W/threads-W/2,d=(i%2?1:-1);
   const live=ready&&i>=run.i&&i<run.end;
   const pull=live?a*dir*d:0,depth=.009+.012*clamp(span/.11);
   const slotZ=pull*depth+d*.00064;
   const off=i*rows;
   for(let j=0;j<limit;j++){
    let yy,zz;
    if(j===0){yy=warpEdge-.0001;zz=z0-.00059}
    else if(j===1){yy=warpEdge+.004;zz=z0+slotZ*.32}
    else if(j===2){yy=warpEdge+.012;zz=z0+slotZ*.74}
    else if(j===3){yy=warpEdge+.023;zz=z0+slotZ}
    else if(j===4){yy=warpEdge+.053;zz=z0+slotZ*.71}
    else if(j===5){yy=(rod+warpEdge+.053)/2;zz=slotZ*.37+d*.004+.009}
    else if(j===6){yy=rod-.018;zz=d*.013+.009+pull*.003}
    else if(j===7){yy=rod+.011;zz=d*.014+.009+pull*.003}
    else if(j===8){yy=1.585;zz=d*.013}
    else if(j===9){yy=1.618;zz=d*.016}
    else if(j===10){yy=1.735;zz=-d*.011-.014}
    else if(j===11){yy=1.835;zz=-d*.006-.008}
    else{yy=hi+.009;zz=-.001+d*.0014}
    const begin=off+j*sides;
    for(let k=begin;k<begin+sides;k++){p[k*3+1]=yy;p[k*3+2]=zz+wv[k]}
   }
  }
  wp.needsUpdate=true;
  }
  const packed=smooth(span>.38?.649:.565,.796,u),pullout=smooth(span>.38?.648:.525,span>.38?.746:.688,u);
  const tip=.023*(1-packed)+pitch*.5;
  const nose=(1-smooth(.06,.206,u))*.029+pullout*.036;
  const riseBall=.063*smooth(.845,.98,u)+.05*(1-smooth(.03,.174,u));
  const ballSize=.29+.35*smooth(.018,.138,span);
  const carry=1-smooth(.6,.805,u);
  bundle.visible=ready&&!waiting&&u<.988;
  bundle.scale.setScalar(ballSize*(.001+.999*smooth(0,.09,u)*(1-smooth(.87,.982,u))));
  bundle.position.set(kx+dir*.008*pullout,edge+tip+.003+.012*pullout+riseBall,z0+nose+.0004);
  bundle.rotation.set(sin(u*6)*.43,dir*(.12*cos(u*6)),1.44*(1-a)+.23*sin(2*PI*u));
  flying.visible=ready&&!waiting;
  if(flying.visible)for(const [j,g] of traces.entries()){
   const attr=g.attributes.position;
   const steps=j===0?threads*2:120;
   flying.children[j].visible=!j||packed<.94;
   if(!flying.children[j].visible)continue;
   for(let i=0;i<=steps;i++){
    const q=i/steps,v=sin(q*PI),x=x0+(kx-x0)*q;
    const wind=q*(kx-x0)*1680+j*1.047+u*.86;
    const rr=(j===0?.000176+.00042*carry:.000068+.000081*carry);
    const bend=j===0?0:.000135+.00038*carry+.000043*sin(q*30+j);
    const y=edge+q*tip+q**14*(riseBall+.012*pullout)*(1-packed)+v*(.016*(1-packed))+.00012*packed*(1-q)+cos(wind)*bend;
    const z=z0+q**12*nose*(1-packed)+sin(wind)*bend+.00037*packed+(j?0:.00025)*packed*sin((x+W*.5)/W*threads*PI)*dir;
    for(let k=0;k<5;k++)attr.setXYZ(i*5+k,x,y+rr*cos(k*tau/5),z+rr*sin(k*tau/5))
   }
   attr.needsUpdate=true;g.computeVertexNormals()
  }
  const neighbor=spans[j-dir];
  const lastX=neighbor?(neighbor.left+neighbor.right)/2:mid;
  const strike=span>.38?mid+dir*.083*cos(PI*u*2):lastX+(mid-lastX)*smooth(.04,.57,u);
  tupica.visible=ready&&!waiting;
  tupica.scale.setScalar(row===0?smooth(.5,.625,u):1);
  tupica.position.set(strike,edge+.168*(1-down)+pitch,z0+.147*(1-down)+.014);
  tupica.rotation.set(.30-.26*down,-.21*strike,.032*dir*(1-down));
  return {edge,tip,kx,mid,span,spans,j,run,dir,ready,z0,lift,waiting,held,wound}
 }
 return {rig,root,tupica,bundle,lower,upper,warp,tick,chart,get height(){return work}}
};