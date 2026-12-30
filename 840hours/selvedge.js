'use strict';
/* Cross sections follow a bent sheet of wool, integrated by arc length. Threads on
   the cut edge follow their individual attachment points. Positions in screen heights. */
window.weaveCover=async(printed,heightMap)=>{
 const T=window.THREE,can=$('#cloth'),entry=$('#entry'),PI=Math.PI,sin=Math.sin,cos=Math.cos,TAU=PI*2;
 let renderer;
 try{renderer=new T.WebGLRenderer({canvas:can,alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true})}catch{return}
 const scene=new T.Scene(),eye=new T.OrthographicCamera(0,1.6,1,0,.01,25);eye.position.z=6;
 const tex=(im)=>{const a=new T.Texture(im);a.anisotropy=Math.min(pocket?6:16,renderer.capabilities.getMaxAnisotropy());a.needsUpdate=true;return a};
 const warp=tex(printed),bump=tex(heightMap||printed);
 const uniforms={dye:{value:warp},bump:{value:bump},now:{value:0},cursor:{value:new T.Vector2(.7,.47)},day:{value:1}};
 const fabric=new T.ShaderMaterial({side:T.DoubleSide,uniforms,
 vertexShader:`
  varying vec2 v;varying vec3 loc;varying vec3 n;varying float fold;
  attribute float shelter;
  void main(){v=uv;loc=position;n=normal;fold=shelter;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
  varying vec2 v;varying vec3 loc;varying vec3 n;varying float fold;
  uniform sampler2D dye;uniform sampler2D bump;uniform float now;uniform vec2 cursor;
  float noise(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  float valueNoise(vec2 p){
   vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
   return mix(mix(noise(i),noise(i+vec2(1.,0.)),f.x),mix(noise(i+vec2(0.,1.)),noise(i+1.),f.x),f.y);
  }
  // The source is a dye guide. Warp-to-warp undulation, compressed picks and the
  // helical piles of each thread live in physical coordinates on the cloth.
  float rib(vec2 p,float h){
   float px=max(fwidth(p.x),1e-4);
   float py=max(fwidth(p.y),1e-4);
   float mid=1.-smoothstep(.38,1.35,px);
   float small=1.-smoothstep(.33,1.1,py);
   float twist=1.-smoothstep(.13,.5,py);
   float x=p.x+.13*h+.092*sin(p.x*1.72+p.y*.028)+.096*sin(.68*p.x+.041*p.y);
   float y=p.y+.17*sin(x*3.141592+.057*p.y)+.11*sin(x*.93+.36*p.y)+.19*h;
   float coverage=1.+mid*(.134*cos(3.141592*x+.2)+.066*cos(6.283185*x-.78)+.17*h);
   if(mid>.001){
    float cells=valueNoise(vec2(x*1.73,p.y*.77));
    y+=.165*(cells-.5)+.063*sin(5.52*x+cells*2.7+.13*p.y);
    float strand=fract(y)-.5;
    float q=abs(strand)*2.;
    float volume=sqrt(max(0.,1.-q*q));
    float high=pow(max(0.,1.-abs(strand-.18)*2.),2.);
    float over=cos(3.14159265*(x+floor(y)));
    float roll=.14*volume+.18*high-.39*pow(q,4.)-.06;
    coverage+=small*(roll*1.16+.174*over+.105*(cells-.5));
    float spin=x*15.3-y*5.7+.8*sin(x*4.2+y*.64)+.95*over+.29*sin(x*17.+y*4.1);
    float curls=valueNoise(vec2(x*48.,y*3.3+2.55*sin(x*3.8))+cells);
    float wool=valueNoise(vec2(x*11.,y*14.+sin(x*4.8)*1.6)+curls*1.3);
    coverage+=twist*(.058*sin(spin)+.10*cos(2.*spin+.87*curls)+.21*(wool-.5)+.17*(curls-.5));
    // Fine, broken fibres that span adjacent picks; never raster-locked.
    float nap=valueNoise(vec2(p.x*3.6,p.y*.31));
    float fly=abs(fract(y*.62+1.24*nap+.22*sin(x*2.15+cells)+.26*x)-.5);
    float w=max(.009,.34*py);
    coverage+=twist*.55*smoothstep(.22,.91,curls)*(1.-smoothstep(.0,w,fly));
    coverage+=mid*.13*(valueNoise(vec2(x*14.,p.y*.9))-.5);
   }
   return coverage;
  }
  void main(){
   vec2 texel=vec2(1./2556.,1./4014.);
   vec3 col=texture2D(dye,v).rgb;
   vec2 grid=v*vec2(852.,6244.);
   float h=texture2D(bump,v).g-.50;
   float px=fwidth(grid.x);
   float detail=1.-smoothstep(.12,1.,px);
   vec3 edge0=texture2D(dye,v+vec2(texel.x,0.)).rgb+texture2D(dye,v-vec2(texel.x,0.)).rgb;
   vec3 edge1=texture2D(dye,v+vec2(0.,texel.y)).rgb+texture2D(dye,v-vec2(0.,texel.y)).rgb;
   col=clamp(col+(.43-.24*detail)*(col-(edge0+edge1)*.25),0.,1.);
   // Shadows and highlights stay continuous, but dye returns around one end at a time.
   if(detail>.24){
    vec2 shift=vec2(.11*sin(grid.y*.24+grid.x*.37)+.15*h,.13*cos(grid.x*2.7));
    vec2 at=(floor(grid+shift)+.5-grid)/vec2(852.,6244.);
    vec3 stepDye=texture2D(dye,v+at*.82).rgb;
    vec3 neighbours=.25*(texture2D(dye,v+vec2(texel.x*3.,0.)).rgb+texture2D(dye,v-vec2(texel.x*3.,0.)).rgb+
       texture2D(dye,v+vec2(0.,texel.y*2.)).rgb+texture2D(dye,v-vec2(0.,texel.y*2.)).rgb);
    vec3 tuft=stepDye+.42*(stepDye-neighbours);
    col=mix(col,clamp(tuft,0.,1.),smoothstep(.24,1.,detail)*.71);
   }
   vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;
   vec3 L=normalize(vec3(-.72,.56,.58));
   float lam=max(.0,dot(N,L));
   float light=(.46+.76*pow(lam,1.1))*fold;
   float fuzz=pow(max(0.,1.-abs(N.z)),2.)*.26;
   float rim=max(.0,dot(N,normalize(vec3(.82,.52,-.1))));
   float grain=noise(gl_FragCoord.xy)-.5;
   vec3 dy=col*vec3(1.055,1.0,.978);
   dy=mix(vec3(dot(dy,vec3(.3,.55,.15))),dy,1.12);
   dy*=light*clamp(rib(grid,h)+.22*h+.042*grain,.32,1.85);
   dy+=vec3(.087,.073,.057)*(rim*rim+.16)+vec3(.7,.53,.42)*fuzz;
   float selvage=min(v.x,1.-v.x);
   dy*=.72+.28*smoothstep(0.,.0028,min(v.y,selvage));
   gl_FragColor=vec4(dy,1.);
  }`});
 const nx=pocket?144:212,ny=pocket?96:138,g=new T.PlaneGeometry(1,1,nx,ny),pos=g.attributes.position;
 const sh=new T.BufferAttribute(new Float32Array(pos.count),1);g.setAttribute('shelter',sh);
 const textile=new T.Mesh(g,fabric);textile.frustumCulled=false;scene.add(textile);
 let rand=261;const rng=()=>((rand=(Math.imul(rand,1664525)+1013904223)>>>0)/4294967296);
 const fp=[],fi=[],fc=[],frays=[],samples=pocket?6:8;
 for(let block=0;block<92;block++){
  const h=.042+.01*rng(),drift=(rng()-.5)*.021;
  for(let f=0;f<11;f++){
   const ix=fp.length/3,shade=.56+.44*rng(),x=(block+.5)/92;
   const tone=new T.Color(0xfde5b8).multiplyScalar(shade);
   frays.push({ix,x,u:(f-5)*.00095,d:drift+(rng()-.5)*.012,z:(rng()-.5)*.015,k:h+(rng()-.5)*.014,a:rng()*TAU,r:.00048+.00025*rng()});
   for(let j=0;j<=samples;j++){
    const i=ix+j*2,v=(j===1?.46:.78+.22*rng());
    fp.push(0,0,0,0,0,0);fc.push(tone.r*v,tone.g*v,tone.b*v,tone.r*v*.63,tone.g*v*.63,tone.b*v*.63);
    if(j)fi.push(i-2,i-1,i,i,i-1,i+1)
   }
  }
 }
 const edge=new T.BufferGeometry(),points=new T.BufferAttribute(new Float32Array(fp),3);
 edge.setAttribute('position',points);edge.setAttribute('color',new T.Float32BufferAttribute(fc,3));edge.setIndex(fi);
 const ends=new T.Mesh(edge,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}));ends.frustumCulled=false;scene.add(ends);
 const cross=new Float32Array((nx+1)*3);
 let closing=null;
 let reflow=true,focus=-1,flight=0,A,compact=false,variant=0,st=0,alive=true,prev=0,px=0,py=0,dx=0,dy=0,ratio=1,id=0,turn=0;
 let bleed=0;
 function arrange(){
  const W=can.clientWidth,H=can.clientHeight;
  const view=entry.clientHeight;
  if(!W||!H||!view)return;
  bleed=Math.max(0,H/view-1);A=W/view;compact=A<.98||W<641&&A<1.2;variant=document.body.classList.contains('negative')?1:0;
  reflow=true;focus=-1;eye.right=A;eye.updateProjectionMatrix();ratio=Math.min(Math.max(1.42,devicePixelRatio),pocket?2:2.6,3520/Math.max(W,H),Math.sqrt(7660000/(W*H)));
  renderer.setPixelRatio(ratio);renderer.setSize(W,H,false);schedule()
 }
 function material(t){
  const turn=(compact?-1.125:-.39)+.036*sin(t*.71)+px*.048;
  const ct=cos(turn),sn=sin(turn),move=0;
  const W=compact?Math.max(.84,A*1.04):Math.max(1.29,.926*A),L=W*1.57;
  const baseX=(compact?-.295:.466)*A+px*.022+move*.115;
  const baseY=(compact?.214-.35*(A-.46):.216)+.013*sin(t*.51)+py*.018+move*.27;
  // Match the flat catalogue silhouette, then progressively release
  // cross-sections into the existing articulated cover cloth.
  const link=closing,blend=link?link.p:1;
  for(let j=ny;j>=0;j--){
   const v=1-j/ny,V=v*L;
   const open=link?smooth(.012+.117*(1-v),.92+.08*(1-v),blend):1;
   let hx=0,hz=0;
   const sway=.136*sin(3.64*V+t*.54)+.077*sin(6.9*V-1.6-t*.28)+px*.23*cos(2*V);
   const shift=.033*sin(V*4+t*.61)+.068*(1-cos(V*2.85));
   for(let i=0;i<=nx;i++){
    const u=i/nx,ix=j*(nx+1)+i;
    const wave=u*13.47+V*1.16+.38*sin(V*3.4+u*5+t*.48)+sway;
    const flutter=.12*sin(u*6.28-t*.82+V*3.8)*Math.exp(-V*1.3);
    const bend=.96*sin(wave-.94)+.36*cos(wave*2.12+.6+V*3)+.19*sin(wave*3.7+.23*t)+.18+flutter;
    if(i>0){hx+=W/nx*cos(bend);hz+=W/nx*sin(bend)}
    const Y=V+.072*cos(u*9.15+.42*sin(t+.3)+V*3)+.022*sin(wave+.4)+.0033*cos(32*u+t*.55)+.006*sin(63*u+t*.24)*(1-v)**12;
    const X=hx+shift+.0022*cos(44*V+1.5*t)*Math.exp(-u*12)-.028*sin(V*4-u*6+py);
    let x=baseX+X*ct-Y*sn,y=baseY+X*sn+Y*ct,z=hz+.052*sin(V*5+u*5+t*.4)+.009*cos(wave*3.28+V*.66);
    if(link){
     const arch=Math.sin(Math.PI*open),f=link.scale;
     x=link.cx+(u-.5)*1.42*f+(x-link.cx-(u-.5)*1.42*f)*open;
     y=link.cy+(v-.5)*2.23*f+(y-link.cy-(v-.5)*2.23*f)*open;
     x+=arch*(.044*Math.sin(u*4+v*1.6)+.036*v);
     y+=arch*((compact?.016:.068)+.034*sin(u*6+v*4-open*4));
     z=z*open+arch*.14*Math.sin(5.1*u+v*2+open*4)
    }
    pos.setXYZ(ix,x,y,z);sh.setX(ix,1.08+open*(-.238+.14*cos(wave-3.71)+.055*cos(wave*2.19+.44)));
    if(j===ny){cross[i*3]=x;cross[i*3+1]=y;cross[i*3+2]=z}
   }
  }
  pos.needsUpdate=sh.needsUpdate=true;g.computeVertexNormals();
  for(const f of frays){
   let u=f.x*nx,k=Math.floor(u)*3,h=u-Math.floor(u),x=cross[k]*(1-h)+cross[k+3]*h,y=cross[k+1]*(1-h)+cross[k+4]*h,z=cross[k+2]*(1-h)+cross[k+5]*h;
   const lean=(sn*.69+.089*sin(16*f.x+t*.72)+px*.1)*blend;
   for(let j=0;j<=samples;j++){
    let q=j/samples,d=(q-.014)*f.k*(link?link.scale*2.04*(1-blend)+W*blend:W),off=j>0&&j<3?f.u*.19:f.u;
    const xx=x+d*lean+(off+q*f.d+.0016*q*sin(f.a+q*7))*W;
    const yy=y-d*.93+off*sn*W,zz=z+q*f.z+.0031*cos(f.a+4*q)+.006*q*q;
    let r=f.r*W*(1-.46*q),a=f.ix+j*2;points.setXYZ(a,xx-r,yy,zz);points.setXYZ(a+1,xx+r,yy,zz)
   }
  }
  points.needsUpdate=true
 }
 // Locate a madder-red part of a fold in the projected mesh. We keep that
 // vertex under the lens as the fabric breathes, even if the viewer scrolls back.
 const colors=document.createElement('canvas');colors.width=nx+1;colors.height=ny+1;
 const paint=colors.getContext('2d',{willReadFrequently:true});paint.drawImage(printed,0,0,nx+1,ny+1);
 const palette=paint.getImageData(0,0,nx+1,ny+1).data;
 function advance(){
  if(focus<0){
   const tx=(compact?.5:.79)*A,ty=compact?.213:.52;
   let high=-1e5;
   for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),r=palette[4*i],g=palette[4*i+1],b=palette[4*i+2];
    const distance=Math.hypot((x-tx)/A,y-ty);
    if(x<A*.055||x>A*.955||y<.075||y>.939)continue;
    if(r<g+28||i%(nx+1)<4||i%(nx+1)>nx-4||i<(nx+1)*3||i>(ny-3)*(nx+1))continue;
    let interior=1;
    for(let v=-2;v<=2;v++)for(let u=-3;u<=3;u++){
     const off=4*(i+v*(nx+1)+u);
     const saturation=(palette[off]-palette[off+1]-.15*palette[off+2])/128;
     interior=Math.min(interior,saturation)
    }
    let score=(r-g-b*.24)*.005+interior*1.6-distance*2.3+gNormal(i)*.37;
    if(score>high){high=score;focus=i}
   }
   if(focus<0)focus=Math.floor(pos.count/2)
  }
  const v=flight;
  const zoom=Math.exp(5.24*(v*v*(3-2*v))),ww=A/zoom,hh=1/zoom;
  const f=1-Math.pow(1/zoom,1+.39*v),cx=A*.5+(pos.getX(focus)-A*.5)*f,cy=.5+(pos.getY(focus)-.5)*f;
  // Rotate about the selected stitch, so roll cannot pull it off axis.
  eye.position.x=cx;eye.position.y=cy;
  eye.left=-ww*.5;eye.right=ww*.5;eye.top=hh*.5;eye.bottom=-hh*(.5+bleed);
  eye.rotation.z=-.078*sin(PI*v);
  eye.updateProjectionMatrix()
 }
 function gNormal(i){return Math.max(0,g.attributes.normal.getZ(i))}
 window.aimCover=f=>{
   if(f!==flight){flight=f;if(f<=0)focus=-1;
    if(alive&&f>0){if(id)cancelAnimationFrame(id);frame(performance.now())}else schedule()}
 };
 window.unfoldCover=(box,p)=>{
  if(id)cancelAnimationFrame(id);id=0;
  if(!box){closing=null;reflow=true;focus=-1;prev=performance.now();schedule();return}
  closing={...box,p};flight=0;
  if(!A||reflow)arrange();
  if(id)cancelAnimationFrame(id);id=0;material(st);advance();renderer.render(scene,eye);
  entry.classList.add('woven')
 };
 const blocked=()=>document.hidden||bar.classList.contains('open')||!!document.querySelector('dialog[open]');
 function schedule(){if(!id&&!closing&&alive&&!blocked())id=requestAnimationFrame(frame)}
 const resume=new MutationObserver(schedule);
 resume.observe(bar,{attributes:true,attributeFilter:['class']});
 for(const d of document.querySelectorAll('dialog'))d.addEventListener('close',schedule);
 can.addEventListener('webglcontextrestored',arrange);
 function frame(ms){
  id=0;if(closing||!alive||blocked())return;
  if(flight===0&&!reflow&&!quiet.matches&&prev>0&&ms-prev<(pocket?31:20)){schedule();return}
  if(!quiet.matches&&flight===0&&prev>0){st+=Math.min(.066,(ms-prev)/1000)*(1-flight*.83);px+=(dx-px)*.066;py+=(dy-py)*.055}
  prev=ms;if(flight===0||reflow){material(st);reflow=false}advance();renderer.render(scene,eye);entry.classList.add('woven');
  if(!quiet.matches&&flight===0)schedule()
 }
 const sizing=new ResizeObserver(arrange);sizing.observe(entry);sizing.observe(can);new IntersectionObserver(es=>{alive=es[0].isIntersecting;if(alive)schedule()}).observe(entry);
 entry.addEventListener('pointermove',e=>{dx=e.clientX/innerWidth-.5;dy=e.clientY/innerHeight-.5});
 entry.addEventListener('pointerleave',()=>{dx=dy=0});
 document.addEventListener('visibilitychange',schedule);quiet.addEventListener('change',schedule);
 arrange()
};
