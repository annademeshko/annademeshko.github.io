'use strict';
// A patch of dyed wool in front of the macro lens. Tube and halo vertices are
// built once. The eye travels between the two picks, not through their surface.
function fibreDepth(canvas){
 const T=window.THREE;
 let gl;
 try{gl=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})}catch{return null}
 const camera=new T.PerspectiveCamera(49,1,.009,30),world=new T.Scene();
 const {sin,cos,PI}=Math,tau=PI*2;
 let seed=501;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const points=[],uv=[],norm=[],ix=[],hair=[],hue=[];
 const approach={value:0};
 const cord=new T.ShaderMaterial({
  uniforms:{approach},
  vertexShader:`
   varying vec3 N,P,D;
   attribute vec3 yarn;
   void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    N=normal;P=position;D=yarn;
   }`,
  fragmentShader:`
   uniform float approach;
   varying vec3 N,P,D;
   float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
   float noise(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
   }
   void main(){
    float u=D.x,v=D.y,cream=step(.0,D.z);
    float b=abs(D.z);
    float ply=3.*v+7.5*u+.38*sin(4.*u+.8*b);
    float core=.5+.5*cos(ply);
    float slub=noise(vec2(7.*u,5.*v));
    float path=v+2.35*u+.075*sin(ply)+.195*slub+.042*sin(16.*u+v);
    float ridge=noise(vec2(12.*u,43.*path));
    float wisp=noise(vec2(31.*u,117.*path+1.6*ridge));
    float fuzz=noise(vec2(65.*u,282.*path+2.*wisp));
    vec3 n=normalize(N);
    vec3 d=normalize(vec3(-.31,.81,.62));
    vec3 eye=normalize(cameraPosition-P);
    float wrap=clamp(.17+.86*dot(n,d),0.,1.);
    float rim=pow(1.-clamp(dot(n,eye),0.,1.),2.);
    float fibers=.57+.17*slub+.28*ridge+.26*wisp+.17*fuzz;
    fibers*=.82+.19*core+.08*sin(path*74.+.74*ridge);
    float shade=(.53+.54*wrap+.17*max(0.,n.z))*mix(.56,1.,smoothstep(-.155,.24,P.z));
    float occlude=mix(.45,1.,smoothstep(.0,.18,abs(sin(P.y*8.974))));
    shade*=mix(1.,occlude,cream);
    vec3 dye=mix(vec3(.661,.044,.058),vec3(.798,.669,.491),cream)*(.825+.235*fract(b));
    // The dyed weft initially hides the pale warp. Its return is visible
    // only as the optical axis lines up with the opening.
    vec3 red=vec3(.527,.046,.054);
    dye=mix(red*(.92+.19*fract(b)),dye,smoothstep(.04,.31,approach));
    vec3 tint=dye*shade*fibers+vec3(1.,.73,.54)*(.055*rim+.075*wrap*pow(max(0.,wisp),2.));
    gl_FragColor=vec4(tint,1.);
   }`
 });
 function strand(warp,k){
  const pitch=warp?.70:.35,margin=(k+.5)*pitch;
  const seed=rand(),radius=warp?.149+seed*.018:.154+seed*.012;
  const sign=(k&1)?1:-1,length=warp?9.2:17;
  const segments=pocket?(warp?112:144):(warp?166:210),sides=pocket?16:23;
  function spine(s){
   const along=sin(s*(warp?PI/.35:PI/.70));
   const z=(warp?-.138:.144)*sign*along+.012*sin(6.7*s+18*seed);
   const shift=margin+.0085*sin(5*s+seed*3)+.005*sin(s*13+seed*8);
   return warp?[shift,s,z]:[s,shift,z]
  }
  function position(s,a,loose=0){
   const [x,y,z]=spine(s);
   const r=radius*(.992+.045*cos(a*3+7.5*s+seed)+.029*cos(4.09*s+seed*15)+.018*sin(19*s+3.1*seed))+loose;
   return [x+(warp?r*cos(a):0),y+(warp?0:r*cos(a)),z+r*sin(a)]
  }
  const stride=sides+1;
  for(let i=0;i<=segments;i++){
   const s=(i/segments-.5)*length;
   for(let j=0;j<=sides;j++){
    const a=tau*j/sides,id=points.length/3,co=position(s,a);
    points.push(...co);norm.push(warp?cos(a):0,warp?0:cos(a),sin(a));
    uv.push(s,a+seed*.24,(warp?1:-1)*(1+seed));
    if(i&&j){const t=id-stride;if(!warp)ix.push(t-1,t,id,id,id-1,t-1);else ix.push(t-1,id-1,id,id,t,t-1)}
   }
  }
  const count=Math.round((Math.abs(k+.5)<3?240:58)*(pocket?.75:1));
  for(let j=0;j<count;j++){
   const at=(rand()-.5)*Math.min(length,Math.abs(k+.5)<3?4.7:8);
   const a=PI*rand(),width=.09+rand()*.63,peak=rand()**4*.059+.007;
   const shade=rand()*.59+.59;
   let from=position(at,a,-.007);
   const tone=warp?[.87,.76,.58]:[.872,.206,.14];
   for(let i=1;i<=12;i++){
    const p=i/12,q=at+p*width,v=a-2.15*p*width+.094*sin(6.28*p+seed);
    const to=position(q,v,peak*sin(PI*p)+.005*sin(p*15)-.008);
    hair.push(...from,...to);
    for(let b=0;b<2;b++)hue.push(tone[0]*shade,tone[1]*shade,tone[2]*shade);
    from=to
   }
  }
 }
 for(let i=-11;i<11;i++)strand(false,i);
 for(let i=-10;i<10;i++)strand(true,i);
 const g=new T.BufferGeometry(),floats=(a)=>new T.Float32BufferAttribute(a,3);
 g.setAttribute('position',floats(points));g.setAttribute('normal',floats(norm));g.setAttribute('yarn',floats(uv));g.setIndex(ix);
 world.add(new T.Mesh(g,cord));
 const fuzz=new T.BufferGeometry();fuzz.setAttribute('position',floats(hair));fuzz.setAttribute('color',floats(hue));
 const wisps=new T.LineSegments(fuzz,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.36,depthWrite:false}));world.add(wisps);
 let w=0,h=0,previous=-1;
 function show(t){
  if(t<=0||t>=1){canvas.hidden=true;previous=-1;return}
  canvas.hidden=false;
  const W=innerWidth,H=innerHeight;
  if(t===previous&&W===w&&H===h)return;
  previous=t;
  if(w!==W||h!==H){
   w=W;h=H;gl.setPixelRatio(Math.min(pocket?1.9:2.2,Math.max(1.32,devicePixelRatio),Math.sqrt(4.2e6/(W*H))));gl.setSize(W,H,false);
   camera.aspect=W/H;camera.updateProjectionMatrix()
  }
  const z=7.15*Math.exp(-4.42*t)-.026-.70*smooth(.635,.988,t);
  const retreat=1-smooth(.08,.76,t);
  camera.position.set(.22*retreat,.082*retreat,z);
  camera.rotation.set(.039*retreat,-.062*retreat,.096*retreat-.033*sin(tau*t));
  approach.value=t;
  canvas.style.opacity=smooth(.004,.109,t)*(1-smooth(.84,.97,t));
  gl.render(world,camera)
 }
 return show
}
