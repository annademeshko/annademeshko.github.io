(()=>{
 const root=document.documentElement;
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const panelButtons=all('.session [role=tab]'),panels=all('.session [role=tabpanel]');
 function select(i,focus){
  panelButtons.forEach((b,j)=>{
   const active=i===j;
   b.setAttribute('aria-selected',active);b.tabIndex=active?0:-1;
   panels[j].hidden=!active;
  });
  if(focus)panelButtons[i].focus({preventScroll:true});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   panels[i].animate?.([{opacity:0.65,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:225,easing:'ease-out'});
 }
 panelButtons.forEach((b,i)=>{
  b.onclick=()=>select(i,false);
  b.addEventListener('keydown',e=>{
   const n=panelButtons.length;
   let j=({ArrowUp:(i+n-1)%n,ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,ArrowDown:(i+1)%n,Home:0,End:n-1})[e.key];
   if(j===undefined)return;
   e.preventDefault();select(j,true);
  })
 });
 const zoom=$('#am-zoom'),detail=$('.detail');
 all('.zoom').forEach(btn=>btn.onclick=()=>{
  const item=btn.firstElementChild.cloneNode(true);
  item.querySelector('img').loading='eager';
  detail.replaceChildren(item);zoom.showModal();
 });
 zoom.addEventListener('click',e=>{if(e.target===zoom||detail.contains(e.target)) zoom.close()});
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),reset=$('.reset');
 const models=all('.feeling').map(el=>{
  const slider=el.querySelector('input'),id=+el.dataset.glass,canvas=el.querySelector('canvas');
  return {el,id,canvas,ctx:canvas.getContext('2d'),slider,display:el.querySelector('.value'),
   phase:id===1?1.3:0.02,base:+slider.defaultValue,prev:-1,until:0,tick:0};
 });
 let gl,raf=0,visible=false;
 // A shared offscreen renderer draws both shapes from Amaurel's own WebGL shader.
 function paint(m,now){
  const n=+m.slider.value, power=n/100;
  if(!m.ctx||!gl)return;
  const props=ke(m.id);
  if(!reduce.matches && m.tick) m.phase+=Math.max(0,Math.min(0.08,(now-m.tick)/1000))*props[8]*(.65+.6*power);
  m.tick=now;
  const t=reduce.matches?(m.id===1?1.3:.02):m.phase;
  const size=m.canvas.width;
  const frame=gl(size,t,power,props,props.slice(5,8),0,0);
  m.ctx.clearRect(0,0,size,size);
  m.ctx.drawImage(frame,0,0);
  m.el.classList.add('live');
  m.prev=n;
 }
 function draw(now){
  raf=0;
  if(!visible||document.hidden||gl===false)return;
  let ongoing=false;
  try{
   if(gl===undefined)gl=Ne();
   if(!gl)return;
   for(const m of models){
    const moving=!reduce.matches&&now<m.until;
    if(+m.slider.value!==m.prev || moving && now-m.tick>=40)paint(m,now);
    ongoing=ongoing||moving;
   }
  }catch{gl=false;for(const m of models)m.el.classList.remove('live')}
  if(ongoing)request();
 }
 function request(){if(!raf && visible)raf=requestAnimationFrame(draw)}
 function update(m){
  const n=m.slider.value+'%';
  m.display.textContent=n;
  m.slider.style.setProperty('--pct',n);m.slider.setAttribute('aria-valuetext',n);
  m.until=performance.now()+1200;
  reset.disabled=models.every(item=>+item.slider.value===item.base);
  request();
 }
 for(const m of models)m.slider.oninput=()=>update(m);
 reset.addEventListener('click',()=>models.forEach(m=>{m.slider.value=m.base;update(m)}));
 reduce.addEventListener('change',()=>{for(const m of models)m.prev=-1;request()});
 function watch(v){
  visible=v;
  if(v){models.forEach(m=>{m.until=performance.now()+2850;m.tick=0});request()}
 }
 if('IntersectionObserver' in window)new IntersectionObserver(([e])=>watch(e.isIntersecting),{threshold:.12}).observe($('.demo'));
 else watch(true);
 document.addEventListener('visibilitychange',request);
 var Ce=[[.5,.225,.915],[.965,.11,.14],[.087,.49,.966],[0,.654,.434],[1,.49,.03]],we=null;function ke(e){if(e<5){let t=[0,0,0,0,0];return t[e]=1,[...t,...Ce[e],[.54,1.48,.63,1.08,1.65][e],1,1,0,0,0,0,0,...Array(8).fill(0)]}if(e<8){let e=ke(0),t=ke(2),n=ke(3);return e.map((e,r)=>.23*e+.49*t[r]+.28*n[r])}throw new RangeError()}function Ne(){let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!0});if(!t)return!1;e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),we=!1}),e.addEventListener(`webglcontextrestored`,()=>{we=null});let n=t.createProgram();function r(e,r){let i=t.createShader(e);if(t.shaderSource(i,r),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(i));t.attachShader(n,i)}if(r(t.VERTEX_SHADER,`#version 300 es
 out vec2 uv;
 void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=v*2.-1.;gl_Position=vec4(uv,0.,1.);}`),r(t.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec2 uv;out vec4 frag;
 uniform float t,p,u[5],res;
 uniform vec3 tint;
 uniform vec2 tilt;
 uniform vec4 form, motion;
 uniform float coeff[8];
 float sq(float x){return x*x;}
 float band(float a,float w){return exp(-sq(a/w));}
 void main(){
 vec2 pos=uv*1.30;
 float sad=u[0],nerv=u[1],calm=u[2],joy=u[3],wow=u[4];
 float breath=sin(t*1.4);
 pos.y+=sad*(.16+.056*sin(t))-.055*joy*sin(2.1*t)-.038*wow*sin(2.65*t);
 pos+=nerv*.026*vec2(sin(t*4.2),cos(t*3.3));
 pos-=tilt*.09;
 float more=motion.z;
 float spin=form.z+motion.x*sin(.82*t+.13);
 float cs=cos(spin),sn=sin(spin);
 pos.y-=motion.y*.44*sin(t*1.14);
 pos=mat2(cs,-sn,sn,cs)*pos/form.xy;
 pos/=1.+more*(.023+.022*p)*cos(1.63*t+.2);
 
 pos.y/=1.-sad*.41-nerv*.18-calm*.038;
 pos.x/=1.+.06*sad;
 pos/=1.+(.016+.038*p)*breath+calm*.037*breath+wow*.027*sin(t*3.);
 float a=atan(pos.y,pos.x),r=length(pos);
 float twist=.21*sin(.83*t)+.18*tilt.x+.08*joy*sin(1.7*t)+wow*t*.24+nerv*.156*sin(2.32*t);
 float h=a+twist;
 float wave=sad*.062*cos(2.*h+.45)+nerv*.117*sin(3.*h+.63)+calm*.053*cos(4.*h+.53)+joy*.104*sin(5.*h)+wow*.119*sin(7.*h-.53);
 float theta=a-1.57079633+more*(.054+.042*p)*sin(t*1.32+a*2.);
 float z=cos(theta),c0=1.,c1=z;
 float extra=0.;
 for(int i=0;i<8;i++){
   extra+=coeff[i]*c1;
   float next=2.*z*c1-c0;
   c0=c1;c1=next;
 }
 wave+=extra*(1.+.11*sin(t*2.1))+.021*more*sin(4.*a+2.03*t);
 float wrinkle=sin(2.*a-t+.45*cos(3.*a+t*.74));
 float swell=cos(3.*a+t*.77+tilt.y);
 float size=.644+.064*(p-.5)+wave*(.72+.35*p)+.043*wrinkle+.018*swell+nerv*.032*sin(5.*a+3.46*t);
 float thick=.286+.066*cos(2.*a-t*1.23+.6*wrinkle)+.038*sin(3.*h+t)+.021*sin(4.*a-1.6*t)+.016*p;
 thick+=form.w+.017*more*sin(a+t+.31);
 thick=max(.09,thick);
 float d=(r-size)/thick;
 float mask=1.-smoothstep(.968,1.015,abs(d));
 float phi=2.*a+.65*wrinkle-t*1.23;
 float f=cos(phi);
 float folded=.64*sin(phi+.9*d)+.18*swell;
 float k=abs(d);
 float nz=sqrt(max(.001,1.-d*d));
 vec2 slope=vec2(dFdx(d),dFdy(d))*res*.43;
 vec3 N=normalize(vec3(slope*d*.29+pos*.13,nz+.012));
 vec3 R=reflect(vec3(0.,0.,-1.),N);
 float rim=pow(1.-nz,1.3);
 vec3 light=mix(tint,vec3(1),.68);
 vec3 dark=tint*.62+vec3(.014,.028,.074);
 vec3 chroma=mix(tint,tint.gbr,.096+.093*sin(a+t));
 vec3 col=mix(chroma,light,.4+.28*sin(phi*.9+.1*a*2.+d*2.)+.18*R.y);
 float ink=.45*band(d-folded,.37)+.33*band(d+.75,.26)+.24*band(d-.84,.18);
 col=mix(col,dark,ink*.86);
 col=mix(col,light,.67*band(d-.48*cos(phi+.62),.245));
 col=mix(col,light,.37*band(d+.24+.43*sin(phi-.64),.25));
 float ribbon=band(d-folded,.032)+band(d-.6*cos(phi-.73),.023);
 float fibers=pow(.5+.5*cos(68.*d+6.*sin(phi+2.*d)),6.)*.115;
 float spec=pow(max(0.,dot(R,normalize(vec3(-.43,.74,.53)))),13.);
 float strip=band(R.y-.5*R.x-.75,.074)*smoothstep(-.4,.15,R.z);
 float shine=spec*.88+strip*.63+.36*band(k-.91,.031)+.79*band(k-.977,.018)+fibers+ribbon*.28;
 col=mix(col,vec3(1.),min(.96,shine));
 col+=u[0]*u[3]*vec3(2.6,-.18,.75)*sin(a*2.-t*.71);
 float opacity=mask*(.81+.16*ink-.11*f+.12*rim);
 float film=band(r-size-.044*swell,.26)*.23;
 vec3 base=mix(light,col,mask);
 float membrane=(r-.57-.125*sin(2.*a+t*1.33)-wave*.76-.06*wrinkle)/.335;
 float mm=1.-smoothstep(.97,1.015,abs(membrane));
 float glint=band(membrane-.83,.075)+band(membrane+.94,.034);
 vec3 sheet=mix(tint,vec3(1.),.56+.31*cos(3.*a-.8*t+membrane*2.7));
 vec3 second=mix(sheet,vec3(1.),glint*.79);
 float A=max(film,opacity);
 float B=mm*(.39+.22*glint+.17*sin(a*2.+t));
 float total=A+B*(1.-A);
 vec3 finalColor=(base*A*(1.-B*.28)+second*B*(1.-A*.72))/max(.001,total);
 frag=vec4(finalColor,total);
 }`),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw Error(t.getProgramInfoLog(n));t.useProgram(n);let i=[`t`,`p`,`res`,`u[0]`,`tint`,`tilt`,`form`,`motion`,`coeff[0]`].map(e=>t.getUniformLocation(n,e));return(n,r,a,o,s,c,l)=>(e.width!==n&&(e.width=e.height=n,t.viewport(0,0,n,n)),t.uniform1f(i[0],r),t.uniform1f(i[1],a),t.uniform1f(i[2],n),t.uniform1fv(i[3],o.slice(0,5)),t.uniform4fv(i[6],o.slice(9,13)),t.uniform4f(i[7],o[13],o[14],o[15],0),t.uniform1fv(i[8],o.slice(16,24)),t.uniform3fv(i[4],s),t.uniform2f(i[5],c,l),t.drawArrays(t.TRIANGLES,0,3),e)}
})();
