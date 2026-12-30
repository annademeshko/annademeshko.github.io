/* Down to the parquet. A small version of 840hours/object.js for Studio Notes.
 * Keep the original wool, fringe, landing shader and Cycles projection together.
 * In this view the bounds belong to the figure, not the browser viewport. */
'use strict';
window.createKilimStudy=function(canvas,image){
 const width=1.42,length=2.23;
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
 const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);
 cam.position.z=4;
   scene.add(new THREE.HemisphereLight(0xfffcf4,0xffeee0,1.81));
   const key=new THREE.DirectionalLight(0xfffcf9,2.38);key.position.set(-2.2,2.9,3.8);scene.add(key);
   const tex=im=>{const t=new THREE.Texture(im);t.needsUpdate=true;t.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy());return t};
   const map=tex(image);map.colorSpace=THREE.SRGBColorSpace;
 const fabric=new THREE.MeshStandardMaterial({map,roughness:.96});
   const edge=new THREE.MeshStandardMaterial({color:0x461e19,roughness:1});
   const box=new THREE.BoxGeometry(width,length,.006,86,134,1),p=box.attributes.position,uv=box.attributes.uv,norm=box.attributes.normal;
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i),c=p.getZ(i);
    if(norm.getZ(i)<-.9)uv.setX(i,1-uv.getX(i));
    p.setXYZ(i,a+.002*a*Math.sin(29*b)+.0018*Math.sin(7*b),b+.0014*Math.cos(a*31)*b,c+wave(a,b));
   }
   box.computeVertexNormals();
   const group=new THREE.Group();group.add(new THREE.Mesh(box,[edge,edge,edge,edge,fabric,fabric]));group.add(fringe());scene.add(group);
 for(const node of group.children)node.frustumCulled=false;
 function wave(a,b){return .004*Math.cos(9*a+3*b)+.0023*Math.sin(18*a+2*b)+.0045*a*Math.sin(5*b)+.012*Math.pow(a/.71,8)*Math.cos(6*b)}
 // Each bundle exits the woven edge, gathers at a knot, then separates into split wool ends.
 function fringe(){
  let seed=5050;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const position=[],color=[],index=[],col=new THREE.Color();
  for(let sign of [-1,1])for(let i=0;i<71;i++){
   const a=(i-35)*.02,b=sign*length/2,sz=.078+.024*rand(),splay=.023*(rand()-.5);
   for(let j=0;j<13;j++){
    const dx=(j-6)*.0015,reach=sz+.025*rand(),curl=.003+rand()*.007,f=rand()*6.28,spread=(rand()-.5)*.026+splay;
    const shade=.44+rand()*.48;
    col.setRGB(shade,shade*.85,shade*.64);
    for(let n=0;n<11;n++){
     let t=n/10,q=Math.max(0,(t-.2)/.8),start=position.length/3,px=a+dx*(.18+.82*Math.abs(1-Math.min(t*5,1)))+spread*q+curl*q*Math.sin(f+q*4);
     let py=b+sign*(t*reach-.003),pz=wave(a,b)+.002*Math.sin(q*7+f)+.008*q*q,r=.00096*(1-.48*t);
     position.push(px-r,py,pz,px+r,py,pz+.00036);
     const k=n===2?.69:1;color.push(col.r*k,col.g*k,col.b*k,col.r*k*.9,col.g*k*.9,col.b*k*.9);
     if(n)index.push(start-2,start-1,start,start,start-1,start+1)
    }
   }
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(position,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(color,3));geo.setIndex(index);
  return new THREE.Mesh(geo,new THREE.MeshBasicMaterial({side:THREE.DoubleSide,vertexColors:true}))
 }
 const U={stageAt:{value:-1},screenSize:{value:[1,1]},centre:{value:[0,0]},projection:{value:[0,0,1,1]},night:{value:0}};
 const vs=`
  uniform float stageAt;
  uniform vec2 screenSize,centre;
  uniform vec4 projection;
  varying float woolLight;
  float easeK(float a,float b,float t){return smoothstep(a,b,t);}
  vec4 lowerKilim(vec3 point){
   float t=stageAt;
   float spin=easeK(.01,.65,t), pitch=easeK(.125,.731,t);
   float view=easeK(.07,.69,t);
   float a=spin*1.570796327;
   vec2 xy=mat2(cos(a),sin(a),-sin(a),cos(a))*point.xy;
   // The edge nearest the sofa takes the weight first. A low wave travels
   // towards the viewer. Loose fringe settles just after the woven edge.
   float along=clamp(.5-xy.y/1.42,0.,1.);
   float delay=.157*along+.024*sin(3.9*xy.x+.7)+.016*xy.x;
   float contact=t-delay;
   float fold=1.-easeK(.474,.754,contact);
   float billow=sin(3.14159265*easeK(.01,.76,t));
   float height=.64*fold*easeK(.18,.48,t);
   float flutter=.058*sin(xy.x*4.+xy.y*3.1-9.*t)+.026*sin(xy.x*8.6+1.6*xy.y+7.5*t);
   float ripple=.056*exp(-pow(abs((contact-.702)*17.),2.))*(1.-easeK(.844,.935,t));
   float fringe=easeK(1.11,1.235,abs(point.y));
   float loose=fringe*.059*sin(10.*point.x-13.*t)*billow;
   float bend=flutter*(billow+.38*fold*view)+loose;
   float phi=1.570796327*(1.-pitch);
   float z=point.z*(1.-.84*easeK(.598,.94,t))+bend;
   float up=sin(phi)*xy.y+cos(phi)*z+height+ripple;
   float dep=cos(phi)*xy.y-sin(phi)*z;
   float yaw=.085283*view, el=.367635*view;
   float right=xy.x*cos(yaw)-dep*sin(yaw);
   float forward=xy.x*sin(yaw)+dep*cos(yaw);
   float vert=forward*sin(el)+up*cos(el);
   float dist=forward*cos(el)-up*sin(el);
   float w=1.+projection.w*dist;
   vec2 screen=centre+(vec2(right,-vert)*projection.z-projection.xy*projection.w*dist)/w;
   woolLight=1.+.118*billow*sin(xy.x*4.+xy.y*3.1-9.*t)-.093*billow*cos(xy.x*8.6+1.6*xy.y+7.5*t)
       -.26*exp(-pow(abs((contact-.749)*22.),2.));
   vec2 ndc=vec2(2.,-2.)*(screen/screenSize-.5);
   return vec4(ndc*w,dist*.27,w);
  }`;
 function tailor(m,materialId){
  const before=m.onBeforeCompile,prior=before.toString();
  m.customProgramCacheKey=()=>prior+'-pirotStudy'+materialId;
  m.onBeforeCompile=function(code,context){
   before.call(this,code,context);
   Object.assign(code.uniforms,U);
   code.vertexShader=vs+'\n'+code.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    woolLight=1.;
    if(stageAt>=0.)gl_Position=lowerKilim(mat3(modelMatrix)*transformed);
   `);
   code.fragmentShader='uniform float stageAt,night;varying float woolLight;\n'+code.fragmentShader.replace('#include <opaque_fragment>',`
    if(stageAt>=0.){
     float f=smoothstep(.22,.91,stageAt);
     vec3 tone=mix(vec3(.81,.698,.56),vec3(.324,.215,.146),night);
     outgoingLight*=mix(vec3(1.),tone,f)*woolLight;
    }
    #include <opaque_fragment>
   `);
  }
 }
 [fabric,edge,group.children[1].material].forEach(tailor);
 const smooth=(a,b,v)=>THREE.MathUtils.smoothstep(v,a,b);
 const cast=document.getElementById('kilimShadow');
 let W,H,ratio;
 return function render(t,dusk,w,h,parquet){
  const px=Math.min(2,devicePixelRatio,2200/Math.max(w,h));
  if(W!==w||H!==h||ratio!==px){
   W=w;H=h;ratio=px;
   U.screenSize.value=[W,H];renderer.setPixelRatio(ratio);renderer.setSize(W,H,false)
  }
  const pw=Math.max(W,H*1.6),ph=pw/1.6;
  const p={w:pw,h:ph,x:(W-pw)*.5+pw*.5052361,y:(H-ph)*.62+ph*.66969};
  U.stageAt.value=t;
  const q=smooth(.018,.668,t),tilt=smooth(.07,.69,t),cx=W/2,cy=H/2;
  const start=Math.min(W/1.49,H/2.54),end=p.w*40/36/4.6022739;
  const narrow=1-smooth(.78,1.31,W/H);
  const clearance=smooth(.038,.275,t)*(1-smooth(.34,.59,t));
  const scale=(start+(end-start)*q)*(1-.187*narrow*clearance);
  U.centre.value=[cx+(p.x-cx)*q,cy+(p.y-cy)*q];
  U.projection.value=[p.w*.0052361,p.h*.16969,scale,tilt/4.6022739];U.night.value=+dusk;
  // The last percent of the shot hands the contact shadows to the offline render.
  const blend=smooth(.932,.994,t),rise=1-smooth(.51,.91,t);
  for(const layer of parquet)layer.style.opacity=String(1-smooth(.932,.955,t));
  cast.style.opacity=String(smooth(.26,.64,t)*(.33-.115*rise)*(1-smooth(.932,.955,t)));
  cast.style.filter='blur('+(3+rise*33)+'px)';
  cast.style.transform='translate('+rise*p.w*.034+'px,'+rise*p.h*.012+'px) scale('+(1-.052*rise)+')';
  canvas.style.opacity=String(1-blend);
  renderer.render(scene,cam)
 }
};
