'use strict';
workshop=(()=>{
 const sin=Math.sin,cos=Math.cos,T=window.THREE,box=$('#playfield'),loom=$('#apparatus'),canvas=$('#shuttle'),slider=$('#hours'),buttons=$$('[data-camera]');
 const lens=$('#sequence'),reset=$('#zeroView');
 let copy=words[lang],view=0,mode=0,render,scene,cam,frame,ground,light,loaded=false,inview=false,initDone=false,fail=false;
 let selection=null,returning=false,queued=0;
 const passes=6244,seconds=1.82;
 const counter=$('#currentPick');
 const modes={en:['Row','Time-lapse','Back to yarn','Section','of','Skip'],ru:['Ряд','Таймлапс','К нитям','Участок','из','Пропустить'],sr:['Red','Ubrzano','Nazad na nit','Deo','od','Preskoči']};
 let row=0,slot=0,u=0,fast=false,now=0,arrival=1,travelling=false,entryProgress=0,approach=0,raf=0,angle=0,tilt=0,magnify=1,hold=null;
 let pan=0,drawn=-1,previous=-1,lastWidth=0,lastHeight=0,fullHeight=0,topMargin=0,enter=0,frameMs=0,lastPass=-1;
 let eye=[.43,.125,2.52,0,1.027,0],first=true;
 // Work starts on an empty warp. The first 9 border picks remain fully
 // resolved. The integral of the rate joins continuously into the time-lapse.
 const introHold=1.52,firstPick=4.25,lambda=.86,picksClose=9;
 const earlyD=lambda*firstPick,joinAt=introHold+firstPick+Math.log1p(earlyD*(picksClose-1))/lambda;
 const joinRate=lambda*(picksClose-1+1/earlyD),sweep=20.5;
 const endWeave=joinAt+sweep,filmEnd=endWeave+4.85;
 let storyClock=0,released=0,progress=0,localAt=-1;
 function cue(t){
  if(t<introHold)return [0,0,false,0];
  if(t<joinAt){
   const active=t-introHold;
   const f=active<firstPick?active/firstPick:1+Math.expm1((active-firstPick)*lambda)/earlyD;
   return [Math.floor(f),f%1,false,0]
  }
  if(t<endWeave){
   const k=(t-joinAt)/sweep;
   const f=picksClose+(passes-picksClose)*k*k*(3-2*k)+sweep*joinRate*k*(1-k)*(1-k);
   return [Math.min(passes-1,Math.floor(f)),0,true,0]
  }
  return [passes,0,true,smooth(endWeave+.42,filmEnd-.30,t)]
 }
 function setFilm(q){
  const before=fast,prevU=u,prevRow=row;
  storyClock=now=filmEnd*clamp((q-.019)/.963);
  [row,u,fast,released]=cue(storyClock);slot=0;
  if(inview&&live&&!travelling)score.pick(row,u,fast,prevRow,prevU)
  if(before!==fast){drawn=-1;state()}
 }
 function authored(mark,S){
  const t=storyClock,hand=mobile();
  const base=pose0();
  const xStart=smooth(.84,2.14,t),wide=smooth(4.18,5.75,t);
  // Stay on the working end through the shed. Close the travel before reversing.
  const x=xStart*(1-wide)*(t<introHold+firstPick?mark.kx:0)*(hand?.933:.887);
  const eyeA=.31+.055*sin(t*.54);
  const tissue=Math.max(.165,.318/S);
  const low=Math.max(.96,2.50/S);
  const span=mark.held,lowEdge=.325;
  const ramp=smooth(joinAt+1.4,joinAt+5.9,t);
  const h=lowEdge+.064+span*.43;
  const wideShot=Math.max(1.64,2.66/S);
  const lifted=smooth(endWeave-.68,filmEnd-.42,t);
  const bridge=(a,b,c)=>a+(b-a)*c;
  let d=bridge(base[2],tissue,xStart);
  d=bridge(d,low,wide);
  d=bridge(d,wideShot,ramp);
  const travel=smooth(joinAt+4.5,joinAt+14,t);
  const orbit=bridge(.23,-.216,travel)+.052*sin(t*.58);
  let alpha=bridge(eyeA,-.22,xStart);
  alpha=bridge(alpha,orbit,wide);
  let elevation=bridge(.083,.194,xStart);
  elevation=bridge(elevation,.118+.057*sin(t*.48),wide);
  const frameY=bridge(base[4],.359+span*.48,xStart);
  const focus=bridge(frameY,h,wide)-.022*ramp;
  const aimZ=bridge(-.03,-.014,xStart);
  const liftY=.325+span*.5;
  const targetY=bridge(focus,liftY,smooth(endWeave+.28,filmEnd-1.0,t));
  const moveD=bridge(d,Math.max(3.68,1.85/S),lifted);
  return [bridge(alpha,.016,lifted),bridge(elevation,.017,lifted),moveD,
    x, targetY-.055*lifted,bridge(aimZ,.4,lifted)]
 }
 const mobile=()=>pocket||innerWidth<=800||innerWidth/innerHeight<=1.05;
 const pose0=()=>[.36+.043*sin(now*.62),.1+.018*cos(now*.33),mobile()?Math.max(3.13,2.72/cam.aspect):Math.max(3.59,3.98/cam.aspect),0,1.023,-.03];
 // Settle on a return of red weft with a little room on every side.
 // Use the chart itself so the centre of the lens stays on dyed yarn.
 let landing;
 function redEnd(){
  if(landing)return landing;
  let rank=-1e5;
  for(let n=2660;n<=3440;n+=18){
   const spans=frame.chart.line(n);
   for(const a of spans){
    if(a.id!==1)continue;
    const x=(a.left+a.right)/2;
    if(Math.abs(x)>.38)continue;
    let room=(a.right-a.left)/2;
    for(const dy of [-90,-45,45,90]){
     const near=frame.chart.line(n+dy).find(d=>d.id===1&&d.left<=x&&d.right>=x);
     if(!near){room=0;break}
     room=Math.min(room,x-near.left,near.right-x)
    }
    const score=Math.min(room,.078)-.077*Math.abs(x)-.038*Math.abs(n-3100)*frame.chart.pitch;
    if(score>rank){
     rank=score;landing=new T.Vector3(x,.325+n*frame.chart.pitch,.505)
    }
   }
  }
  landing=frame.root.localToWorld(landing||new T.Vector3(0,1.44,.505));
  return landing
 }
 function cameraPose(dt,mark){
  const {edge,kx,mid,span,z0}=mark,S=cam.aspect;
  const height=edge*.99782;
  const anchor=z0-.06595*edge;
  const band=clamp(span*1.72,.128,.39);
  const shots=[pose0(),[.61,.192,Math.max(.36,.44/S),mid,height+.075,anchor],[-.265,.137,Math.max(band,band*1.48/S),mid*.86+kx*.14,height+.018,anchor+.008],[.502,.25,Math.max(.482,.512/S),mid,height+.131,anchor+.040],[-.48,.131,Math.max(.685,.87/S),.39,.443,-.062]];
  const cinematic=view===0;
  const goal=cinematic?authored(mark,S):shots[view].slice();
  if(approach>0&&!view){
   const x=redEnd(),k=smooth(.008,.66,approach);
   goal[3]+=(x.x-goal[3])*k;goal[4]+=(x.y-goal[4])*k;goal[5]+=(x.z-goal[5])*k
  }
  if(mobile()&&view>0)goal[2]*=1.05;
  goal[0]+=angle;goal[1]=clamp(goal[1]+tilt,-.45,1.18);goal[2]/=magnify;
  if(mobile())goal[2]*=view?1.07:1+.105*smooth(.8,2,storyClock)*Number(cinematic);
  const k=quiet.matches||first||!returning&&!hold?1:1-Math.exp(-dt*(hold?17:7));first=false;
  if(returning&&goal.every((v,i)=>Math.abs(v-eye[i])<.001)&&Math.abs(pan-(view?1:0))<.001)returning=false;
  for(let i=0;i<6;i++)eye[i]+=(goal[i]-eye[i])*k;
  const reveal=1-arrival;
  const dolly=[-.128,.023,.027,-.038,1.098,-.056];
  const [a,e,f,x,y,z]=reveal>0?eye.map((v,i)=>i===2?dolly[i]*Math.pow(v/dolly[i],arrival):dolly[i]+(v-dolly[i])*(i<2?arrival:Math.pow(arrival,4.7))):eye;
  const dist=f*.5/Math.tan(cam.fov*Math.PI/360);
  // The cloth remains in the same 3D scene until the macro plate resolves.
  cam.zoom=Math.exp((view?1.06:5.15)*approach);
  cam.near=Math.min(.028,dist*.085);
  cam.position.set(x+dist*Math.cos(e)*Math.sin(a),y+dist*Math.sin(e),z+dist*Math.cos(e)*Math.cos(a));cam.lookAt(x,y,z);
  const target=view>0?1:0;pan+=(target-pan)*k;
  if(Math.abs(pan-target)<.00015)pan=target;
  const mx=mobile()?0:pan*.045*arrival;
  const my=arrival*(mobile()?-.032:-.021)*(1-smooth(0,.66,approach));
  // Extend the frustum above and below the normal phone crop during a flight.
  // The lens and the yarn stay at the same scale when that crop opens.
  const expand=Math.max(1-smooth(.70,.963,entryProgress),smooth(0,.64,approach));
  const offset=topMargin+(fullHeight*.5-lastHeight*.5-topMargin)*expand;
  cam.setViewOffset(lastWidth,lastHeight,-mx*lastWidth,-my*lastHeight-offset,lastWidth,fullHeight);
  if(fullHeight>lastHeight){
   const below=fullHeight-lastHeight-topMargin;
   canvas.style.setProperty('--openTop',(topMargin-(topMargin+68)*expand)+'px');
   canvas.style.setProperty('--openEnd',(below-(below+68)*expand)+'px')
  }
  loom.classList.toggle('orbit',!!hold||magnify>1.18||Math.abs(eye[0])>1.3||Math.abs(eye[1])>.39||pan>.08);
  const close=view!==0||magnify>1.24;
  if(box.classList.contains('magnified')!==close)box.classList.toggle('magnified',close);
  return returning||goal.some((v,i)=>Math.abs(v-eye[i])>.00015)
 }
 function say(el,t){el.setAttribute('aria-label',t);el.title=t}
 function state(){
  lens.querySelector('span').textContent=guide.tour[view];
  loom.classList.toggle('lapse',fast);
  $('#pullBack').disabled=magnify<=.78;$('#nearer').disabled=magnify>=2.45
 }
 function labels(){
  $('#loomLabel').textContent=view?guide.sample+'    '+String(view).padStart(2,'0')+' / 04':copy.loom;
  $('#loomTitle').textContent=view?copy.viewNames[view]:copy.loomTitle;
  $('#loomExplain').textContent=copy.viewNotes[view];
  loom.classList.toggle('focus',view!==0);
  buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===view));b.querySelector('span').textContent=copy.viewNames[i]});
  state()
 }
 function translate(){
  copy=words[lang];labels();say(reset,copy.reset);say(slider,copy.hours);say(canvas,guide.move);
  $('#rotateHint span').textContent=guide.move;$('#reviewTime').title=words[lang].info
 }
 function look(i){
  if(view!==i&&!quiet.matches)for(let el of [$('#loomTitle'),$('#loomExplain')])el.animate([{opacity:.75,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:230,easing:'ease-out'});
  view=i;angle=tilt=0;magnify=1;labels();draw();returning=true
 }
 // Keep the film untouched while the visitor studies a real colour return.
 function studyRun(){
  if(selection)return selection;
  let score=-Infinity;
  for(let n=2470;n<3140;n+=6){
   frame.chart.line(n).forEach((a,j)=>{
    if(a.id!==1)return;
    const width=a.right-a.left;
    const rank=-Math.abs((a.right+a.left)*.5)*.8-Math.abs(width-.089);
    if(rank>score){selection=[n,j];score=rank}
   })
  }
  return selection||[2598,0]
 }
 function exitStudy(){
  look(0);localAt=-1;drawn=lastPass=previous=-1;setFilm(progress);addressPage(1)
 }
 function detail(i){
  if(!loaded){queued=i;return}
  if(!i){reel.clearStudy();if(view)exitStudy();reel.paint();return}
  drawn=lastPass=previous=-1;look(i);reel.study(exitStudy);addressPage(1)
 }
 buttons.forEach((b,i)=>b.onclick=()=>detail(i));
 lens.onclick=()=>detail(view===4?0:view+1);
 reset.onclick=()=>{angle=tilt=0;magnify=1;returning=true;state();draw()};
 function zoom(k){returning=true;magnify=clamp(magnify*k,.78,2.45);state();draw()}
 $('#pullBack').onclick=()=>zoom(1/1.26);$('#nearer').onclick=()=>zoom(1.26);
 slider.oninput=()=>reel.seek(1,+slider.value/1000);
 $('#reviewTime').onclick=()=>$('#about').showModal();
 canvas.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;hold={x:e.clientX,y:e.clientY,a:angle,b:tilt};canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(!hold||!canvas.hasPointerCapture(e.pointerId))return;const x=e.clientX-hold.x,y=e.clientY-hold.y;
  if(Math.abs(x)+Math.abs(y)<3||e.pointerType==='touch'&&Math.abs(y)>Math.abs(x)*1.12)return;
  angle=hold.a-x*.008;tilt=clamp(hold.b+y*.005,-.59,.88);state();draw()
 };
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>{hold=null;returning=true;draw()};
 canvas.ondblclick=()=>zoom(magnify>1?1/magnify:1.55);
 canvas.onkeydown=e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  
  if(e.key==='+'||e.key==='=')return zoom(1.26);if(e.key==='-')return zoom(.8);
  if(!['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(e.key))return;e.preventDefault();
  if(e.key==='ArrowLeft')angle+=.17;if(e.key==='ArrowRight')angle-=.17;if(e.key==='ArrowUp')tilt+=.1;if(e.key==='ArrowDown')tilt-=.1;state();draw()
 };
 function readOut(mark){
  const n=mark.run,den=mark.spans.length;
  const amount=Math.min(1,(row+(row>=passes||fast?0:(slot+u)/den))/passes);
  slider.value=progress*1000;slider.style.setProperty('--progress',progress*100+'%');
  if(lastPass===row*1000+slot&&counter.lang===lang&&counter.dataset.mode===String(fast))return;
  lastPass=row*1000+slot;
  const time=amount*840,txt=modes[lang];
  $('#elapsed').textContent=String(Math.floor(time));
  const label=txt[0]+' '+Math.min(row+1,passes);
  const local=mark.ready&&den>1?' · '+(slot+1)+'/'+den:' / '+passes;
  counter.lang=lang;counter.dataset.mode=String(fast);
  counter.style.setProperty('--dye',mark.ready?'#'+n.shade.toString(16).padStart(6,'0'):'#ebe2d3');
  counter.textContent=label+local;
  counter.title=label+' '+txt[4]+' '+passes+(mark.ready?' · '+txt[3]+' '+(slot+1)+' '+txt[4]+' '+den:'');
  slider.setAttribute('aria-valuetext',Math.floor(time)+' '+words[lang].unit+' · '+counter.title);
  loom.dataset.row=row;loom.dataset.slot=slot;loom.dataset.sections=den;
  loom.dataset.dye=mark.ready?n.shade.toString(16).padStart(6,'0'):'';
 }
 function draw(){if(loaded&&inview&&!raf&&!document.hidden)raf=requestAnimationFrame(anim)}
 function anim(stamp){
  raf=0;if(!inview||!loaded||document.hidden)return;
  const dt=previous<0?.016:Math.min(.182,Math.max(.001,(stamp-previous)*.001));previous=stamp;
  if(document.querySelector('dialog[open]')){previous=-1;return}
  const motionID=row*10000+slot*10+(fast?2:u)+released*4;
  if(drawn!==motionID){
   frame.mark=frame.tick(row,slot,u,fast,released);drawn=motionID;loom.classList.toggle('finished',row>=passes)
  }
  const mark=frame.mark;readOut(mark);
  loom.classList.toggle('screening',!view&&storyClock>1.3);
  loom.classList.toggle('firstWeft',!view&&storyClock>1&&storyClock<6.45);
  loom.classList.toggle('empty',mark.waiting);
  const settle=cameraPose(dt,mark);
  render.render(scene,cam);
  if(settle)draw();else previous=-1
 }
 function shadow(x,z,rx,rz,opacity){
  const g=document.createElement('canvas');g.width=g.height=144;
  const ctx=g.getContext('2d'),d=ctx.createRadialGradient(72,72,0,72,72,72);
  for(const [t,k] of [[0,1],[.28,.68],[.58,.22],[.83,.045],[1,0]])d.addColorStop(t,'rgba(49,27,9,'+(opacity*k)+')');
  ctx.fillStyle=d;ctx.fillRect(0,0,144,144);
  const tex=new T.CanvasTexture(g);tex.colorSpace=T.SRGBColorSpace;
  const mesh=new T.Mesh(new T.PlaneGeometry(rx,rz),new T.MeshBasicMaterial({transparent:true,map:tex,depthWrite:false,side:T.DoubleSide}));
  mesh.rotation.x=-Math.PI*.5;mesh.position.set(x,-.046,z);scene.add(mesh)
 }
 function size(){
  if(!render)return;labels();
  const w=box.clientWidth,h=box.clientHeight,open=travelling&&mobile();
  const height=open?loom.clientHeight:h,margin=open?box.offsetTop:0;
  if(!w||!h||lastWidth===w&&lastHeight===h&&height===fullHeight&&topMargin===margin)return;
  lastWidth=w;lastHeight=h;topMargin=margin;fullHeight=height;
  canvas.style.height=open?height+'px':'';
  canvas.style.top=open?-margin+'px':'';
  canvas.classList.toggle('uncropped',open);
  render.setPixelRatio(Math.min(pocket?2.75:2.5,Math.max(1.5,devicePixelRatio),3120/Math.max(w,height),Math.sqrt((pocket?2300000:6760000)/(w*height))));
  render.setSize(w,height,false);cam.aspect=w/h;cam.updateProjectionMatrix();draw()
 }
 const script=f=>new Promise((resolve,reject)=>{let s=document.createElement('script');s.src=f;s.onload=resolve;s.onerror=reject;document.head.appendChild(s)});
 async function create(){
  if(initDone)return;initDone=true;if(!T||(!window.WebGLRenderingContext&&!window.WebGL2RenderingContext))return recorded();
  const images={};
  if(location.protocol==='file:'){
   const inProgress=document.querySelector('script[src="lib/file-textures.js"]');
   if(!window.embeddedCloth)await(inProgress?new Promise(res=>{inProgress.addEventListener('load',res,{once:true});inProgress.addEventListener('error',res,{once:true})}):script('lib/file-textures.js'));
   await script('lib/file-wood.js')
  }
  await Promise.all(['wood.jpg','wood-n.jpg','carpet.webp','relief.webp'].map(async name=>{
   const im=new Image();im.src=window.embeddedCloth?.[name]||window.oak?.[name]||asset(name);
   try{await im.decode()}catch(e){if(!pocket)throw e;im.src='assets/'+name;await im.decode()}images[name]=im
  }));
  render=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  canvas.addEventListener('webglcontextrestored',()=>{drawn=previous=lastPass=-1;draw()});
  scene=new T.Scene();cam=new T.PerspectiveCamera(29,1,.028,24);
  scene.add(new T.HemisphereLight(0xfff7f0,0xeea46d,1.04));
  light=new T.DirectionalLight(0xffefdf,2.86);light.position.set(-2.6,4.35,3.8);scene.add(light);
  const fill=new T.DirectionalLight(0xffe6d0,2.68);fill.position.set(1.8,2,-3.3);scene.add(fill);const edgeLight=new T.DirectionalLight(0xffe3c9,1.25);edgeLight.position.set(-1.3,1.8,-1.7);scene.add(edgeLight);
  frame=window.pirotFrame(T,images);scene.add(frame.rig);
  shadow(0,-.055,3.28,1.84,.24);shadow(.115,-.23,2.94,1.18,.19);
  for(let d of [-1,1]){shadow(.9*d,0,.39,1.53,.61);shadow(.9*d,-.08,.25,1.48,.93);shadow(.9*d,.329,.28,.66,.55);shadow(.9*d,-.354,.28,.60,.59)}
  size();new ResizeObserver(size).observe(box);loaded=true;
  if(queued&&inview&&!travelling)detail(queued);queued=0;
  if(inview){anim(performance.now())}
  $('#loadingFrame').hidden=true
 }
 let video=null;
 function recorded(){
  if(video)return;
  loom.classList.add('film');
  $('#loadingFrame').hidden=true;canvas.hidden=true;
  video=document.createElement('video');video.playsInline=true;video.muted=true;video.loop=false;video.controls=false;video.preload='metadata';
  video.setAttribute('aria-label',copy.loomTitle);video.src='assets/loom.mp4?v=warp';box.append(video);
  video.addEventListener('loadedmetadata',seekVideo);video.addEventListener('seeked',seekVideo)
 }
 function seekVideo(){
  if(!video||!isFinite(video.duration)||video.seeking)return;
  const t=progress*Math.max(0,video.duration-.05);
  if(Math.abs(video.currentTime-t)>.016)video.currentTime=t
 }
 function see(exposed,entry,zoom,busy,q,local=-1){
  const was=inview,old=arrival,prior=approach,held=travelling,oldQ=progress,oldLocal=localAt;
  inview=exposed;travelling=busy;entryProgress=entry;
  if(held!==busy&&mobile()&&render)size();
  arrival=smooth(.595,.988,entry);approach=zoom;
  if(!initDone&&(exposed||busy))create().catch(()=>{fail=true;recorded()});
  progress=q;localAt=local;
  if(video){if(inview)seekVideo();return}
  if(!inview){previous=-1;return}
  if(view&&local>=0){
   const lastR=row,lastU=u,wasFast=fast;
   [row,slot]=studyRun();now=local*5;
   fast=false;released=0;
   if(view===4){row+=Math.floor(local*1660);slot=0;fast=true;u=0}
   else u=view===1?.018+.337*(smooth(0,.35,local)-smooth(.66,1,local)):
       view===2?.138+.514*smooth(.018,.85,local)+.317*smooth(.87,1,local):
       .61+.372*smooth(.06,.89,local)
   if(wasFast!==fast)state();
   if(live&&oldLocal>=0)score.pick(row,u,fast,lastR,lastU)
  }else{
   setFilm(q);
   if(busy){if(angle||tilt||magnify!==1){angle=tilt=0;magnify=1;state()}returning=false;hold=null}
  }
  if(loaded&&(!was||arrival!==old||prior!==zoom||held!==busy||q!==oldQ||local!==oldLocal||drawn<0||counter.lang!==lang)){
   if(raf)cancelAnimationFrame(raf);
   anim(performance.now())
  }
 }
 document.addEventListener('visibilitychange',()=>{previous=-1;draw()});
 for(let d of $$('dialog'))d.addEventListener('close',()=>{previous=-1;draw()});
 quiet.addEventListener('change',()=>{state();draw()});
 translate();requestDraw();
 return {see,translate,detail,warm(){if(!initDone&&T&&window.WebGL2RenderingContext)create().catch(()=>{if(inview||travelling){fail=true;recorded()}else initDone=false})},release(){hold=null}}
})();
