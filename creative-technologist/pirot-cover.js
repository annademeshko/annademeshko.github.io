'use strict';
// A 16:10 study of the moving frontispiece in /840hours/selvedge.js.
// Keep its yarn shading, cross sections and individual ends. The portfolio
// supplies the local pointer, visibility and clock instead of the full tour.
window.createPirotCover=function(can,printed,heightMap){
 const T=window.THREE, sin=Math.sin, cos=Math.cos, TAU=2*Math.PI;
 const pocket=matchMedia('(pointer:coarse)').matches||can.clientWidth<520;
 const renderer=new T.WebGLRenderer({canvas:can,alpha:true,antialias:true,powerPreference:'low-power'});
 const scene=new T.Scene(),eye=new T.OrthographicCamera(0,1.6,1,0,.01,25);eye.position.z=6;
 const tex=(im)=>{const a=new T.Texture(im);a.anisotropy=Math.min(pocket?4:8,renderer.capabilities.getMaxAnisotropy());a.needsUpdate=true;return a};
 const warp=tex(printed),bump=tex(heightMap||printed);
 const uniforms={dye:{value:warp},bump:{value:bump},texel:{value:new T.Vector2(1/printed.naturalWidth,1/printed.naturalHeight)}};
 const fabric=new T.ShaderMaterial({side:T.DoubleSide,uniforms,
 vertexShader:`
  varying vec2 v;varying vec3 loc;varying vec3 n;varying float fold;
  attribute float shelter;
  void main(){v=uv;loc=position;n=normal;fold=shelter;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
  varying vec2 v;varying vec3 loc;varying vec3 n;varying float fold;
  uniform sampler2D dye;uniform sampler2D bump;uniform vec2 texel;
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
   if(mid==0.)return 1.;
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
    if(twist==0.)return coverage+mid*.13*(valueNoise(vec2(x*14.,p.y*.9))-.5);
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
 const nx=pocket?104:148,ny=pocket?72:100,g=new T.PlaneGeometry(1,1,nx,ny),pos=g.attributes.position;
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
 for(const a of [pos,g.attributes.normal,sh,points])a.setUsage(T.DynamicDrawUsage);
 // Each tassel keeps its own twist. Only its anchor, lean and width change.
 const thread=new Float32Array(fp.length/6*5);
 for(const f of frays){
  const u=f.x*nx;
  f.knot=Math.floor(u)*3;f.blend=u-Math.floor(u);
  for(let j=0;j<=samples;j++){
   const k=(f.ix/2+j)*5,q=j/samples,off=j>0&&j<3?f.u*.19:f.u;
   thread[k]=(q-.014)*f.k;
   thread[k+1]=off+q*f.d+.0016*q*sin(f.a+q*7);
   thread[k+2]=off;
   thread[k+3]=q*f.z+.0031*cos(f.a+4*q)+.006*q*q;
   thread[k+4]=f.r*(1-.46*q)
  }
 }
 const falloff=Float32Array.from({length:nx+1},(_,i)=>Math.exp(-12*i/nx));
 const edgeRipple=new Float32Array(nx+1),weave=new Float32Array(nx+1);
 let A=1.6,px=0,py=0;
 function material(t){
  const turn=-.39+.036*sin(t*.71)+px*.048;
  const ct=cos(turn),sn=sin(turn);
  const W=Math.max(1.29,.926*A),L=W*1.57;
  const baseX=.466*A+px*.022;
  const baseY=.216+.013*sin(t*.51)+py*.018;
  const pulse=.42*sin(t+.3);
  for(let i=0;i<=nx;i++){
   const u=i/nx;
   weave[i]=.0033*cos(32*u+t*.55);edgeRipple[i]=.006*sin(63*u+t*.24)
  }
  for(let j=ny;j>=0;j--){
   const v=1-j/ny,V=v*L;
   let hx=0,hz=0;
   const sway=.136*sin(3.64*V+t*.54)+.077*sin(6.9*V-1.6-t*.28)+px*.23*cos(2*V);
   const shift=.033*sin(V*4+t*.61)+.068*(1-cos(V*2.85));
   const ripple=(1-v)**12,flutterAmp=.12*Math.exp(-V*1.3);
   const shiftAmp=.0022*cos(44*V+1.5*t);
   for(let i=0;i<=nx;i++){
    const u=i/nx,ix=j*(nx+1)+i;
    const wave=u*13.47+V*1.16+.38*sin(V*3.4+u*5+t*.48)+sway;
    const flutter=flutterAmp*sin(u*6.28-t*.82+V*3.8);
    const bend=.96*sin(wave-.94)+.36*cos(wave*2.12+.6+V*3)+.19*sin(wave*3.7+.23*t)+.18+flutter;
    if(i>0){hx+=W/nx*cos(bend);hz+=W/nx*sin(bend)}
    const Y=V+.072*cos(u*9.15+pulse+V*3)+.022*sin(wave+.4)+weave[i]+edgeRipple[i]*ripple;
    const X=hx+shift+shiftAmp*falloff[i]-.028*sin(V*4-u*6+py);
    const x=baseX+X*ct-Y*sn,y=baseY+X*sn+Y*ct,z=hz+.052*sin(V*5+u*5+t*.4)+.009*cos(wave*3.28+V*.66);
    pos.setXYZ(ix,x,y,z);sh.setX(ix,.842+.14*cos(wave-3.71)+.055*cos(wave*2.19+.44));
    if(j===ny){cross[i*3]=x;cross[i*3+1]=y;cross[i*3+2]=z}
   }
  }
  pos.needsUpdate=sh.needsUpdate=true;g.computeVertexNormals();
  for(const f of frays){
   const k=f.knot,h=f.blend,x=cross[k]*(1-h)+cross[k+3]*h,y=cross[k+1]*(1-h)+cross[k+4]*h,z=cross[k+2]*(1-h)+cross[k+5]*h;
   const lean=(sn*.69+.089*sin(16*f.x+t*.72)+px*.1);
   for(let j=0;j<=samples;j++){
    const a=f.ix+j*2,b=a/2*5,d=thread[b]*W;
    const xx=x+d*lean+thread[b+1]*W;
    const yy=y-d*.93+thread[b+2]*sn*W,zz=z+thread[b+3];
    const r=thread[b+4]*W;points.setXYZ(a,xx-r,yy,zz);points.setXYZ(a+1,xx+r,yy,zz)
   }
  }
  points.needsUpdate=true
 }
 let width=0,height=0,prev=0,st=0;
 // Follow Safari's 60 Hz callbacks. Skip only the closer ticks on ProMotion.
 const fpsStep=pocket?14:20;
 const resize=()=>{
  width=can.clientWidth;height=can.clientHeight;
  if(!width||!height)return;
  A=width/height;eye.right=A;eye.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(Math.max(1.42,devicePixelRatio),2,1780/width,Math.sqrt(1760000/(width*height))));
  renderer.setSize(width,height,false)
 };
 const clock=(ms,x,y)=>{
  if(prev&&ms>=prev&&ms-prev<fpsStep)return;
  if(!width||!height)resize();
  if(!width||!height||renderer.getContext().isContextLost())return;
  const dt=prev?Math.min(.066,Math.max(0,(ms-prev)/1000)):0;
  prev=ms;st+=dt;
  const catchUp=1-Math.exp(-3.9*dt);
  px+=(x-.5-px)*catchUp;py+=(y-.5-py)*catchUp;
  material(st);renderer.render(scene,eye);
  if(!can.classList.contains('woven'))can.classList.add('woven')
 };
 const reset=()=>{width=height=prev=0};
 if('ResizeObserver'in window)new ResizeObserver(reset).observe(can);
 else window.addEventListener('resize',reset);
 can.addEventListener('webglcontextlost',e=>{e.preventDefault();can.classList.remove('woven')});
 can.addEventListener('webglcontextrestored',reset);
 return clock
};
