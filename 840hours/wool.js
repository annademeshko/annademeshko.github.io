'use strict';
(()=>{
 const modal=$('#fibre'),surface=$('#macroSurface'),photo=$('#woolPhoto'),zoomIn=$('#woolIn'),zoomOut=$('#woolOut');
 const fingers=new Map();
 let x=0,y=0,z=1,w=0,h=0,W=0,H=0,maxZoom=4;
 function drawPhoto(){
  const X=Math.max(0,(w*z-W)/2),Y=Math.max(0,(h*z-H)/2);
  x=clamp(x,-X,X);y=clamp(y,-Y,Y);
  photo.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+z+')';
  zoomIn.disabled=z>=maxZoom-.001;zoomOut.disabled=z<=1.001;
 }
 function size(){
  if(!modal.open)return;
  W=surface.clientWidth;H=surface.clientHeight;let aspect=photo.naturalWidth/Math.max(1,photo.naturalHeight)||16/9;
  w=Math.max(W,H*aspect);h=w/aspect;maxZoom=Math.max(1,Math.min(4,photo.naturalWidth*1.02/w));z=clamp(z,1,maxZoom);
  Object.assign(photo.style,{width:w+'px',height:h+'px',left:((W-w)*.5)+'px',top:((H-h)*.5)+'px'});
  drawPhoto()
 }
 function move(f=1,u=W/2,v=H/2,dx=0,dy=0){
  const k=clamp(z*f,1,maxZoom)/z;
  x=(x+dx)*k+(1-k)*(u-W/2);
  y=(y+dy)*k+(1-k)*(v-H/2);
  z*=k;drawPhoto()
 }
 const reset=()=>{x=y=0;z=1;size()};
 $('#fibreLook').onclick=()=>{if(!photo.hasAttribute('src'))photo.src=photo.dataset.src;modal.showModal();reset()};
 zoomIn.onclick=()=>move(1.38);zoomOut.onclick=()=>move(1/1.38);$('#woolFit').onclick=reset;
 new ResizeObserver(size).observe(surface);
 photo.onload=size;
 modal.addEventListener('close',()=>fingers.clear());
 surface.onwheel=e=>{e.preventDefault();move(Math.exp(-e.deltaY*(e.ctrlKey?.009:.0025)),e.clientX,e.clientY)};
 surface.ondblclick=e=>move(z>1.3?1/z:2,e.clientX,e.clientY);
 const midpoint=()=>{const [a,b]=[...fingers.values()];return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]:[...a,0]};
 surface.onpointerdown=e=>{if(e.button)return;fingers.set(e.pointerId,[e.clientX,e.clientY]);surface.setPointerCapture(e.pointerId)};
 surface.onpointermove=e=>{if(!fingers.has(e.pointerId))return;const [u,v,d]=midpoint();fingers.set(e.pointerId,[e.clientX,e.clientY]);const [U,V,D]=midpoint();move(d&&D?D/d:1,U,V,U-u,V-v)};
 surface.onpointerup=surface.onpointercancel=surface.onlostpointercapture=e=>fingers.delete(e.pointerId);
 modal.onkeydown=e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  const keys={'=':zoomIn,'+':zoomIn,'-':zoomOut,'0':$('#woolFit')},d={ArrowLeft:[50,0],ArrowRight:[-50,0],ArrowUp:[0,50],ArrowDown:[0,-50]};
  if(keys[e.key]){e.preventDefault();keys[e.key].click()}
  else if(d[e.key]){e.preventDefault();move(1,W/2,H/2,...d[e.key])}
 }
})();
