'use strict';
viewer=(()=>{
 const art=$('#art'),base=$('#pedestal'),detail=$('#study'),surface=$('#stage3'),frame=document.createElement('div'),label=$('.side');
 const width=1.42,length=2.23,marks=[[.5,.173],[.498,.438],[.657,.835]],names=['Kuveri','Sovra','Bombe'];
 let image,relief,renderer,ctx,canvas,scene,group,cam,ready=false,near=false,shown=false;
 let W=0,H=0,ratio=1,unit=1,scale=1,zoom=1,x=0,y=0,side=0,rot=0,entry=0,tab=-1,anim=0,turning=0,raf=0,wasFront=true;
 const points=new Map();
 art.classList.add('busy');frame.id='glass';frame.setAttribute('aria-hidden','true');
 const pic=src=>new Promise((resolve,reject)=>{const a=new Image();a.decoding='async';a.fetchPriority='high';a.onload=()=>resolve(a);a.onerror=()=>{if(src.startsWith('mobile/')){a.onerror=reject;a.src='assets/'+src.slice(7)}else reject()};a.src=src});
 async function init(){
  if(location.protocol==='file:')await new Promise(ok=>{const s=document.createElement('script');s.src='lib/file-textures.js';s.onload=s.onerror=ok;document.head.appendChild(s)});
  const source=k=>window.embeddedCloth?.[k]||asset(k);
  [image,relief]=await Promise.all([pic(source('carpet.webp')),pic(source('relief.webp')).catch(()=>null)]);
  if(window.weaveCover)window.weaveCover(image,relief).then(()=>requestDraw()).catch(e=>console.warn(e));
  try{
   renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
   canvas=renderer.domElement;scene=new THREE.Scene();cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);cam.position.z=4;
   scene.add(new THREE.HemisphereLight(0xfffcf4,0xffeee0,1.81));
   const key=new THREE.DirectionalLight(0xfffcf9,2.38);key.position.set(-2.2,2.9,3.8);scene.add(key);
   const tex=im=>{const t=new THREE.Texture(im);t.needsUpdate=true;t.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy());return t};
   const map=tex(image);map.colorSpace=THREE.SRGBColorSpace;
   const fabric=new THREE.MeshStandardMaterial({map,roughness:.96,bumpMap:relief?tex(relief):null,bumpScale:.00125});
   // Extra yarn detail is filtered by its size on screen so it disappears at distance.
   fabric.onBeforeCompile=shader=>{
    const wool=`
    #include <map_fragment>
    vec2 clothUV=vMapUv*vec2(1.42,2.23);
    // Shade pairs of warp ends and bundles of four weft passages.
    vec2 cells=clothUV*vec2(600./2.,2800./4.);
    float seen=1.0-smoothstep(.22,.55,fwidth(cells.x));
    if(seen>.001){
     float undulation=.024*sin(51.*clothUV.y+31.*clothUV.x)+.03*sin(113.*clothUV.y-77.*clothUV.x);
     float residual=texture2D(bumpMap,vBumpMapUv).g-.50;
     float s=(cells.x+undulation+.085*residual)*6.2831853;
     float p1=(cells.y+.055*sin(cells.x*.43)+.049*sin(cells.x*.135+cells.y*.092)+.08*residual)*6.2831853;
     float roll=cos(.5*s)*cos(.5*p1);
     float ridge=.14*cos(s+.54)+.064*cos(2.*s+1.6)+.21*roll;
     float across=1.-smoothstep(.24,.54,fwidth(cells.y));
     float hair=fract(52.982*fract(dot(floor(clothUV*7800.),vec2(.06711056,.00583715))))-.50;
     float twist=sin(s*1.35-p1*1.52+roll+residual*2.7);
     float light=1.+seen*(ridge+across*(.16*cos(p1+1.05)+.084*twist+.24*hair)+.32*residual);
     diffuseColor.rgb*=max(.52,light);
     diffuseColor.rgb+=vec3(.008,.006,.004)*seen*across*max(.0,hair+.4*roll);
    }`;
    if(relief)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',wool)
   };
   const edge=new THREE.MeshStandardMaterial({color:0x461e19,roughness:1});
   const box=new THREE.BoxGeometry(width,length,.006,86,134,1),p=box.attributes.position,uv=box.attributes.uv,norm=box.attributes.normal;
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i),c=p.getZ(i);
    if(norm.getZ(i)<-.9)uv.setX(i,1-uv.getX(i));
    p.setXYZ(i,a+.002*a*Math.sin(29*b)+.0018*Math.sin(7*b),b+.0014*Math.cos(a*31)*b,c+wave(a,b));
   }
   box.computeVertexNormals();
   group=new THREE.Group();group.add(new THREE.Mesh(box,[edge,edge,edge,edge,fabric,fabric]));group.add(fringe());scene.add(group);
   [fabric,edge,group.children[1].material].forEach(tailor);
   for(const node of group.children)node.frustumCulled=false;
   canvas.addEventListener('webglcontextrestored',dirty)
  }catch(e){renderer=null;canvas=document.createElement('canvas');ctx=canvas.getContext('2d')}
  art.prepend(canvas);art.append(frame);art.classList.remove('busy');ready=true;
  if(pageNo===6&&reel.state.seg<0)dock(true);
  canvas.setAttribute('role','img');events();setLang();size();dirty();requestDraw()
 }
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
 // Use the display mesh (including each knot) for the whole descent. The
 // destination is the Cycles camera, not a viewport-relative rectangle.
 const exhibition=$('#object .portrait');
 const parquet=$('#parquet'),cast=$('#cast'),picture=room.querySelector('.roomPhoto');
 let docked=false,raising=false,flying=false,phase=0,flightW=0,flightH=0,sourceBox,plate;
 const U={riseAt:{value:-1},stageAt:{value:-1},screenSize:{value:[1,1]},centre:{value:[0,0]},projection:{value:[0,0,1,1]},night:{value:0}};
 const vs=`
  uniform float stageAt,riseAt;
  uniform vec2 screenSize,centre;
  uniform vec4 projection;
  varying float woolLight;
  float easeK(float a,float b,float t){return smoothstep(a,b,t);}
  // Lift the left short edge first. Integrate the bend along the length
  // so the arch costs projected length rather than stretching the print.
  vec4 liftKilim(vec3 pt){
   float t=riseAt;
   float yaw=easeK(.24,.854,t)*1.570796327;
   float lens=1.-easeK(.25,.85,t);
   float swing=sin(3.14159265*easeK(.072,.906,t));
   float tail=easeK(1.11,1.235,abs(pt.y));
   float h=pt.y+1.115;
   float stepY=h*.125,run=0.,rise=0.,theta=0.;
   for(int k=0;k<8;k++){
    float s=(float(k)+.5)*stepY;
    float w=clamp(s/2.23,0.,1.);
    float contact=.374-.309*w+.022*sin(4.7*pt.x+2.2*w);
    theta=1.570796327*easeK(contact,.834-.308*w,t);
    theta+=swing*(.08*sin(s*4.1-t*6.+pt.x*3.4)+.036*sin(9.*s+pt.x*5.-3.*t));
    run+=cos(theta)*stepY;
    rise+=sin(theta)*stepY;
   }
   float curl=swing*(.084*sin(4.1*pt.x+1.4*pt.y+6.6*t)+.042*cos(pt.x*8.-pt.y*2.+4.*t));
   float tassel=tail*.065*swing*sin(11.*pt.x-16.*t);
   float normal=pt.z*(.16+.84*easeK(.08,.38,t))+curl+tassel;
   float along=run-1.115*cos(yaw)-normal*sin(theta);
   float up=rise-1.115*sin(yaw)+normal*cos(theta);
   float right=pt.x*sin(yaw)-along*cos(yaw);
   float depth=pt.x*cos(yaw)+along*sin(yaw);
   float angle=.085283*lens,el=.367635*lens;
   float X=right*cos(angle)-depth*sin(angle),Y=depth*cos(angle)+right*sin(angle);
   float V=Y*sin(el)+up*cos(el),dist=Y*cos(el)-up*sin(el);
   float w=1.+projection.w*dist;
   vec2 screen=centre+(vec2(X,-V)*projection.z-projection.xy*projection.w*dist)/w;
   woolLight=1.+swing*(.115*sin(4.1*pt.x+1.4*pt.y+6.6*t)-.086*cos(8.*pt.x-pt.y*2.+4.*t)-.135*cos(theta));
   return vec4(vec2(2.,-2.)*(screen/screenSize-.5)*w,dist*.25,w);
  }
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
  m.customProgramCacheKey=()=>prior+'-floor10'+materialId;
  m.onBeforeCompile=function(code,context){
   before.call(this,code,context);
   Object.assign(code.uniforms,U);
   code.vertexShader=vs+'\n'+code.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    woolLight=1.;
    if(riseAt>=0.)gl_Position=liftKilim(mat3(modelMatrix)*transformed);
    else if(stageAt>=0.)gl_Position=lowerKilim(mat3(modelMatrix)*transformed);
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
 function canLand(){
  if(!ready||!renderer||shown)return false;
  const images=parquet.querySelectorAll('img');
  return images[room.classList.contains('dusk')?1:0].naturalWidth>0
 }
 function flightSize(){
  sourceBox=(raising?exhibition:art).getBoundingClientRect();const b=picture.getBoundingClientRect();
  const w=Math.max(b.width,b.height*1.6),h=w/1.6,dx=(b.width-w)*.5,dy=(b.height-h)*.62;
  plate={w,h,x:b.left+dx+w*.5052361,y:b.top+dy+h*.66969};
  flightW=innerWidth;flightH=innerHeight;
  U.screenSize.value=[flightW,flightH];
  Object.assign(cast.style,{width:w+'px',height:h+'px',left:dx+'px',top:dy+'px'});
  renderer.setPixelRatio(Math.min(2,devicePixelRatio,3000/Math.max(flightW,flightH),Math.sqrt(4610000/(flightW*flightH))));
  renderer.setSize(flightW,flightH,false)
 }
 function dock(on){
  if(!ready||!renderer||shown||on===docked)return;
  docked=on;exhibition.classList.toggle('onWall',on);
  (on?exhibition:base).prepend(art);
  if(on)entry=0;
  size();if(on)paint()
 }
 function lift(t){
  const a=sourceBox,p=plate;
  const q=smooth(.188,.862,t),perspective=1-smooth(.25,.85,t),lifted=smooth(.073,.473,t);
  const x=a.x+a.width/2,y=a.y+a.height/2;
  const breadth=Math.min(a.width/1.49,a.height/2.54),floor=p.w*40/36/4.6022739;
  const compact=1-smooth(.77,1.33,flightW/flightH);
  const middle=smooth(.024,.362,t)*(1-smooth(.57,.917,t));
  const size=(floor+(breadth-floor)*q)*(1-(.11+.17*compact)*middle);
  U.stageAt.value=1-smooth(.155,.79,t);U.riseAt.value=t;
  U.centre.value=[p.x+(x-p.x)*q+middle*p.w*(.054-.041*compact),p.y+(y-p.y)*q-middle*flightH*.028];
  U.projection.value=[p.w*.0052361,p.h*.16969,size,perspective/4.6022739];
  U.night.value=+room.classList.contains('dusk');
  const start=smooth(.002,.047,t);
  parquet.style.opacity=String(smooth(.033,.050,t));
  cast.style.opacity=String(.34*(1-smooth(.162,.525,t)));
  cast.style.filter='blur('+(3+lifted*27)+'px)';
  cast.style.transform='translate('+lifted*p.w*.12+'px,'+lifted*p.h*.027+'px) scale('+(1-.46*lifted)+',1)';
  canvas.style.opacity=String(start);
  canvas.style.filter=t>.405?'drop-shadow(.4rem .82rem .8rem rgba(52,12,5,'+.26*smooth(.405,.81,t)+'))':'none';
  if(raf)cancelAnimationFrame(raf);paint()
 }
 function land(t,rising=false){
  if(!flying){
   raising=rising;
   flying=true;canvas.classList.add('flyingKilim');$('#start').append(canvas);
   parquet.style.visibility='visible';flightSize()
  }
  if(flightW!==innerWidth||flightH!==innerHeight)flightSize();
  phase=t;if(raising){lift(t);return}
  U.stageAt.value=t;U.riseAt.value=-1;
  const a=sourceBox,p=plate,dusk=room.classList.contains('dusk');
  const q=smooth(.018,.668,t),tilt=smooth(.07,.69,t),cx=a.x+a.width/2,cy=a.y+a.height/2;
  const start=Math.min(a.width/1.49,a.height/2.54),end=p.w*40/36/4.6022739;
  const narrow=1-smooth(.78,1.31,flightW/flightH);
  const clearance=smooth(.038,.275,t)*(1-smooth(.34,.59,t));
  const scale=(start+(end-start)*q)*(1-.187*narrow*clearance);
  U.centre.value=[cx+(p.x-cx)*q,cy+(p.y-cy)*q];
  U.projection.value=[p.w*.0052361,p.h*.16969,scale,tilt/4.6022739];U.night.value=+dusk;
  // The last percent of the shot hands the contact shadows to the offline render.
  const blend=smooth(.932,.994,t),rise=1-smooth(.51,.91,t);
  parquet.style.opacity=String(1-smooth(.932,.955,t));
  cast.style.opacity=String(smooth(.26,.64,t)*(.33-.115*rise));
  cast.style.filter='blur('+(3+rise*33)+'px)';
  cast.style.transform='translate('+rise*p.w*.034+'px,'+rise*p.h*.012+'px) scale('+(1-.052*rise)+')';
  canvas.style.opacity=String(1-blend);
  canvas.style.filter=t<.43?'drop-shadow(.4rem .82rem .8rem rgba(52,25,5,'+.21*(1-smooth(0,.43,t))+'))':'none';
  if(raf)cancelAnimationFrame(raf);paint()
 }
 function restore(){
  if(!flying)return;
  raising=flying=false;U.riseAt.value=U.stageAt.value=-1;canvas.classList.remove('flyingKilim');
  canvas.style.removeProperty('opacity');canvas.style.removeProperty('filter');art.prepend(canvas);
  parquet.style.visibility='hidden';size()
 }
 function size(){
  if(flying){flightSize();land(phase,raising);return}
  if(!ready)return;
  W=art.clientWidth;H=art.clientHeight;if(!W||!H)return;
  ratio=Math.min(2.5,devicePixelRatio,3200/Math.max(W,H));
  unit=Math.min(W/1.49,H/2.54);
  if(!shown&&!journey&&(selected>=0||view!==rest)){still();view=framing(selected)}
  if(renderer){renderer.setPixelRatio(ratio);renderer.setSize(W,H,false)}
  else{canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio)}
  dirty()
 }
 const ring=document.createElement('span');
 ring.className='locate';ring.ariaHidden='true';base.append(ring);
 let located=-1;
 // Keep the gallery camera separate from the free pan/zoom in the study.
 const wide=matchMedia('(min-width:801px) and (min-aspect-ratio:1.051) and (min-height:541px)');
 const choices=$$('#kilim [data-m]'),whole=$('#wholeKilim');
 let selected=-1,flight=null,journey=null;
 const rest={u:0,v:0,log:0,crop:0,trim:0};
 let view=rest;
 function framing(n){
  if(n<0||!unit)return rest;
  const [u,v]=marks[n],span=Math.min(W,H*(n===0?1.32:1));
  // A chest spans both rows. A table and a bomb each occupy one cell.
  const extent=[1.035,.436,.256][n];
  const z=Math.min(9,Math.max(1.48,span/extent/unit));
  const aperture=span*(n===0?.73:1);
  return {u:(u-.5)*width,v:(v-.5)*length,log:Math.log(z),crop:Math.max(0,(H-aperture)/2),trim:Math.max(0,(W-span)/2)}
 }
 function moveView(a,b,t){
  if(t===1)return b;
  const mix=k=>a[k]+(b[k]-a[k])*t;
  // Pull back a little on long moves across the field.
  const easeOut=Math.min(a.log,b.log,Math.hypot(a.v-b.v,a.u-b.u)*1.12);
  return {u:mix('u'),v:mix('v'),log:mix('log')-easeOut*16*t*t*(1-t)*(1-t),crop:mix('crop'),trim:mix('trim')}
 }
 function describeChoice(){
  const panel=$('#kilim .description'), active=selected>=0;
  panel.querySelector('.label').innerHTML=active?T.motif+' / 0'+(selected+1):T.kLabel;
  panel.querySelector('h2').innerHTML=active?'<em>'+names[selected]+'</em>':T.both;
  const body=panel.querySelector('p');
  if(!active){body.innerHTML=T.bothText;return}
  body.replaceChildren(...T.tales[selected].split('\n\n').map((line,i)=>{
   const part=document.createElement('span');
   part.style.display='block';
   if(i)part.style.marginTop='.6em';
   part.textContent=line;
   return part
  }))
 }
 function showChoice(n){
  selected=n;describeChoice();
  choices.forEach((b,i)=>{
   if(wide.matches)b.setAttribute('aria-pressed',String(n===i));
   else b.removeAttribute('aria-pressed')
  });
  whole.hidden=n<0;
  base.classList.toggle('magnified',n>=0);
  located=-1;traceMotif()
 }
 function still(){
  if(flight)flight();
  flight=null
 }
 function select(n,instant=false){
  still();journey=null;
  const start=view,end=framing(n);
  showChoice(n);
  if(instant||quiet.matches||!ready){view=end;dirty();return}
  flight=tween(n<0?480:start===rest?670:710,t=>{
   view=moveView(start,end,t);
   if(t===1)flight=null
  },true)
 }
 function resetView(){
  if(selected<0)return;
  const prev=choices[selected];
  if(document.activeElement===whole)prev.focus({preventScroll:true});
  select(-1)
 }
 whole.onclick=resetView;
 wide.addEventListener('change',()=>select(-1,true));
 quiet.addEventListener('change',()=>select(selected,true));
 // Spend the first part of the existing scroll on the return to full size.
 // Join the normal flight with the same timing once the rug starts bending.
 function galleryPosition(pos){
  const {room,seg,p}=pos;
  if(seg<0&&room===4){
   if(journey)select(journey.index,true);
   return pos
  }
  if((seg!==3&&seg!==4)||quiet.matches||journey&&journey.seg!==seg){
   if(selected>=0||view!==rest||journey)select(-1,true);
   return pos
  }
  if(!journey&&(selected>=0||view!==rest)){
   still();journey={seg,start:view,index:selected};showChoice(-1)
  }
  if(!journey)return pos;
  const d=seg===4?p:1-p;
  if(d<.15){
   view=moveView(journey.start,rest,smooth(0,.15,d));dirty();
   return {room:4,seg:-1,p:seg===4?1:0,scroll:0}
  }
  if(view!==rest){view=rest;dirty()}
  if(d>=.36){journey=null;return pos}
  const travel=d*smooth(.15,.36,d);
  return {...pos,p:seg===4?travel:1-travel}
 }
 showChoice(-1);
 function traceMotif(){
  const where=marks[located];
  if(!where||shown||selected>=0||view!==rest||flying||journey){ring.classList.remove('active');return}
  const angle=rot*Math.PI+entry*.51;
  const px=(where[0]-.5)*width*unit*Math.cos(angle);
  const py=(where[1]-.5)*length*unit;
  ring.style.setProperty('--spot',unit*[.43,.225,.161][located]+'px');
  ring.style.width=located===0?unit*.99+'px':'var(--spot)';ring.style.marginLeft=located===0?-unit*.495+'px':'calc(-.5 * var(--spot))';
  ring.style.transform='translate3d('+px+'px,'+py+'px,0)';
  ring.classList.add('active')
 }
 $$('[data-m]').forEach((el,i)=>{
  const reset=()=>{located=-1;traceMotif()};
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){located=i;traceMotif()}});
  el.addEventListener('pointerleave',reset);
  el.addEventListener('focus',()=>{located=i;traceMotif()});
  el.addEventListener('blur',reset);
  el.addEventListener('click',reset)
 });
 new ResizeObserver(size).observe(art);
 function dirty(){if(!raf)raf=requestAnimationFrame(paint)}
 function paint(){
  raf=0;if(!ready||!W||!H||(!near&&!shown&&!flying&&!docked))return;
  traceMotif();
  const inline=!shown&&!docked&&!flying&&view!==rest;
  const crop=inline?view.crop:0,trim=inline?view.trim:0;
  const clip=crop>.1||trim>.1?'inset('+crop.toFixed(2)+'px '+trim.toFixed(2)+'px)':'';
  if(clip||canvas.style.clipPath)canvas.style.clipPath=clip;
  scale=unit*(shown?zoom:inline?Math.exp(view.log):1);const angle=rot*Math.PI+(shown?0:entry*.51);
  const face=Math.cos(angle)>=0,back=face?1:-1;
  if(face!==wasFront){wasFront=face;label.textContent=face?T.face:T.back;kilim.classList.toggle('reverse',!face)}
  const u=shown?x:inline?view.u:0,v=shown?y:inline?view.v:0;
  if(renderer){
   cam.left=-W/2/scale;cam.right=-cam.left;cam.top=H/2/scale;cam.bottom=-cam.top;cam.updateProjectionMatrix();
   group.rotation.y=angle;group.rotation.z=shown?0:.015*Math.sin(angle);
   group.position.set(-u*Math.cos(angle),v,0);renderer.render(scene,cam)
  }else{
   const a=Math.cos(angle);
   ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
   ctx.setTransform(scale*ratio*a,0,0,scale*ratio,W*ratio/2,H*ratio/2);
   ctx.translate(-u,-v);ctx.drawImage(image,-width/2,-length/2,width,length);
   for(let i=-425;i<426;i++){ctx.strokeStyle=i%3?'#dac9ad':'#ae9778';ctx.lineWidth=.00128;ctx.beginPath();
    for(let s of [-1,1]){ctx.moveTo(i/600,s*length/2);ctx.lineTo(i/600+(i%12-6)*-.0014,s*1.133);ctx.lineTo(i/600+.005*Math.cos(i*.5),s*(1.206+.012*Math.sin(123*i)))}
    ctx.stroke()
   }
  }
  frame.style.display=shown&&tab===-1&&Math.abs(Math.cos(angle))>.998?'block':'none';
  frame.style.setProperty('--sz',(.1*scale)+'px');
  $('#out').disabled=zoom<=1.001;$('#in').disabled=zoom>=8.995;
  $('#flip').setAttribute('aria-pressed',String(!face));$('#turn').setAttribute('aria-pressed',String(!face));
 }
 function setLang(){
  describeChoice();
  label.textContent=wasFront?T.face:T.back;
  if(canvas)canvas.setAttribute('aria-label','Kuveri, Damsko srce, sovre i bombe, 2021 · '+(shown?T.move:T.zoom));
  frame.dataset.caption='≈ '+T.hour;
  $('#insLabel').textContent=tab===-1?T.estimate:T.motif+'   /   0'+(tab+1);
  $('#insHead').innerHTML=tab===-1?'10 × 10 <em>'+T.cm+'</em>':names[tab];
  const copy=$('#insDesc');
  copy.replaceChildren(...(tab===-1?T.move:T.tales[tab]).split('\n\n').map(line=>{
   const span=document.createElement('span');span.textContent=line;return span
  }));
  detail.querySelector('.read').scrollTop=0;
  $$('[data-tab]').forEach(n=>n.setAttribute('aria-pressed',Number(n.dataset.tab)===tab))
 }
 function tween(ms,fn,immediatePaint=false){
  let id,start=performance.now();const run=t=>{const k=quiet.matches?1:clamp((t-start)/ms);fn(k*k*(3-2*k));
   if(immediatePaint&&k>0){if(raf)cancelAnimationFrame(raf);paint()}
   else dirty();
   if(k<1)id=requestAnimationFrame(run)};run(start);return ()=>cancelAnimationFrame(id)
 }
 function turn(){
  if(turning)turning();const r=rot;side=1-side;turning=tween(880,t=>rot=r+(side-r)*t)
 }
 function stop(){if(anim)anim();anim=null}
 function confine(){
  const m=tab===-1?.052:.015;
  x=clamp(x,-Math.max(0,width/2-Math.max(m,Math.min(width/2,W*.39/(zoom*unit)))),Math.max(0,width/2-Math.max(m,Math.min(width/2,W*.39/(zoom*unit)))));
  const v=Math.max(0,length/2-Math.max(m,Math.min(length/2,H*.36/(zoom*unit))));y=clamp(y,-v,v)
 }
 function focusTo(z,a,b,ms=670){
  stop();const z0=zoom,x0=x,y0=y;anim=tween(ms,t=>{zoom=z0+(z-z0)*t;x=x0+t*(a-x0);y=y0+t*(b-y0);confine()})
 }
 function pick(n,immediate=false){
  tab=n;setLang();const target=marks[n]||[.479,.456];
  const z=n===-1?(W<610?4.8:4.2):[clamp(.992*W/(unit*width),1.48,2.52),3.95,4.85][n];
  const a=(target[0]-.5)*width,b=(target[1]-.5)*length;
  if(immediate){zoom=z;x=a;y=b;confine();dirty()}else focusTo(z,a,b)
 }
 function open(n=-1){
  if(shown||!ready)return;
  still();shown=true;surface.append(art);detail.showModal();size();pick(n,true);
 }
 detail.addEventListener('close',()=>{shown=false;points.clear();stop();x=y=0;zoom=1;(docked?exhibition:base).prepend(art);if(docked)entry=0;size();setLang()});
 $('#flip').onclick=$('#turn').onclick=turn;
 $('#details').onclick=()=>open(selected);
 $('[data-detail]').onclick=()=>open();
 choices.forEach((b,i)=>b.onclick=()=>{
  if(wide.matches)select(selected===i?-1:i);
  else open(i)
 });
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||e.defaultPrevented||selected<0||catalogue.open||$('dialog[open]'))return;
  e.preventDefault();resetView()
 });
 $$('[data-tab]').forEach(b=>b.onclick=()=>pick(+b.dataset.tab));
 $('#out').onclick=()=>focusTo(clamp(zoom/1.4,1,9),x,y,260);
 $('#in').onclick=()=>focusTo(clamp(zoom*1.4,1,9),x,y,260);
 $('#fit').onclick=()=>focusTo(1,0,0,420);
 function change(factor,U,V,dx=0,dy=0){
  stop();const z=clamp(zoom*factor,1,9);
  const sign=side?-1:1;
  x+=sign*((U-W*.5)*(1/zoom-1/z)-dx/zoom)/unit;
  y+=((V-H*.5)*(1/zoom-1/z)-dy/zoom)/unit;
  zoom=z;confine();dirty()
 }
 function events(){
  let down;
  const local=e=>{const b=art.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
  const pos=()=>{const [a,b]=[...points.values()];return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]:[...a,0]};
  canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;down=local(e);points.set(e.pointerId,down);canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{
   if(!points.has(e.pointerId)||!shown)return;
   const [u,v,d]=pos();points.set(e.pointerId,local(e));const [a,b,h]=pos();
   change(d&&h?h/d:1,a,b,a-u,b-v)
  });
  canvas.onpointerup=e=>{
   if(!shown&&points.has(e.pointerId)){const [u,v]=local(e);if(Math.hypot(down[0]-u,down[1]-v)<9){if(selected>=0)resetView();else open()}}
   points.delete(e.pointerId)
  };
  canvas.onpointercancel=canvas.onlostpointercapture=e=>points.delete(e.pointerId);
  canvas.onwheel=e=>{if(!shown)return;e.preventDefault();change(Math.exp(-e.deltaY*(e.ctrlKey?.009:.002)*(e.deltaMode===1?14:1)),...local(e))};
  canvas.ondblclick=e=>{if(shown)change(zoom>5?.5:1.75,...local(e))}
 }
 detail.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest('.read'))return;
  const step=Math.min(W,H)*.09;
  const keys={'+':'in','=':'in','-':'out','0':'fit',r:'turn'};
  if(keys[e.key]){e.preventDefault();$('#'+keys[e.key]).click()}
  const dirs={ArrowLeft:[step,0],ArrowRight:[-step,0],ArrowUp:[0,step],ArrowDown:[0,-step]};
  if(dirs[e.key]){e.preventDefault();change(1,W/2,H/2,...dirs[e.key])}
 });
 init().catch(()=>{art.classList.remove('busy');art.style.background='center / contain no-repeat url(assets/full.jpg)'});
 return{canLand,land,dock,restore,galleryPosition,update(k,r,h){
  const was=near;near=k<1.24*h&&r>-h*.2;
  const e=quiet.matches?0:smooth(0,h,k);
  if(near&&(!was||entry!==e)){entry=e;dirty()}
 },setLang}
})();
requestDraw();
