'use strict';
// A single native scroll range. The displayed distance follows scrollTop with
// a pair of finite-response filters. No wheel thresholds, chapter locks or snaps.
function createReel({rooms,render,reduce}){
 const road=document.createElement('div');road.id='pathLength';road.setAttribute('aria-hidden','true');document.body.append(road);
 let glide=null;
 let list=[],sum=0,value=0,inner=0,target=0,prev=0,id=0,sign=0,touch=false,started=false,stretch=null;
 const natural=[.045,5.45,1.98,2.14,.69,.66,.19,0],between=[3.36,2.68,1.12,1.18,1.87,1.96,.68];
 const pad=[0,.02,.04,.025,.16,.17,0,0];
 let position={room:0,p:0,seg:-1,scroll:0};
 let viewWidth=innerWidth,viewHeight=innerHeight,baseHeight=innerHeight,resizeTimer=0;
 function layout(){
  const h=innerHeight,unit=Math.max(575,Math.min(1060,baseHeight)),small=innerWidth<700;
  list=[];sum=0;
  for(let i=0;i<rooms.length;i++){
   const content=Math.max(0,Array.from(rooms[i].children).reduce((h,el)=>h+el.offsetHeight,0)-rooms[i].clientHeight);
   const length=Math.round(natural[i]*unit*(small&&i>0?.89:1));
   const span=Math.round(between[i]*unit*(reduce.matches?.25:small?.89:1))||0;
   list.push({pos:sum,length,content,end:sum+length+content,span});
   sum+=length+content+span
  }
  road.style.height=(sum+h+(stretch?.size||0))+'px'
 }
 function at(i,p=pad[i]){return list[i].pos+list[i].length*p}
 function unpack(y){
  for(let i=0;i<list.length;i++){
   const z=list[i];
   if(y<=z.end||i===list.length-1){
    const sc=clamp(y-z.pos-z.length,0,z.content);
    return {room:i,seg:-1,p:clamp((y-z.pos)/Math.max(1,z.length)),scroll:sc}
   }
   if(y<z.end+z.span){
    const t=(y-z.end)/z.span;
    return {room:i+Number(t>=.5),seg:i,p:t,scroll:z.content}
   }
  }
 }
 function offset(pos){
  if(pos.seg>=0){const z=list[pos.seg];return z.end+z.span*pos.p}
  return at(pos.room,pos.p)+Math.min(list[pos.room].content,pos.scroll)
 }
 function paint(){
  let y=value;
  if(stretch){
   const b=stretch,a=y-b.base;
   if(a<0||a>b.size){
    const subtract=a>0?b.size:0;stretch=null;layout();
    value-=subtract;inner-=subtract;target-=subtract;y=value;native(target);b.exit()
   }else{
    position={room:1,seg:-1,p:b.at,local:clamp(a/b.size),scroll:0};
    render(position);return
   }
  }
  position=unpack(clamp(y,0,sum));render(position)
 }
 function native(y){window.scrollTo({top:Math.round(y),left:0,behavior:'instant'})}
 function aim(y,snap=false){
  target=clamp(y,0,sum+(stretch?.size||0));
  if(snap||reduce.matches){
   value=inner=target;sign=0;if(id)cancelAnimationFrame(id);id=0;paint()
  }else if(!id){prev=performance.now();id=requestAnimationFrame(tick)}
 }
 function tick(t){
  id=0;if(document.hidden||document.querySelector('dialog[open],#show.open'))return;
  const dt=clamp(t-prev,1,85);prev=t;
  const ms=glide?.ms||(touch?40:76);
  // Exact critically damped integration for constant input, even on a slow frame.
  const a=dt/ms,b=Math.exp(-a);
  value=target+(value-target+(inner-target)*a)*b;
  inner=target+(inner-target)*b;
  if(Math.abs(value-target)<.16&&Math.abs(inner-target)<.16)value=inner=target;
  paint();if(value===target)glide=null;else if(!id)id=requestAnimationFrame(tick)
 }
 function follow(){
  if(!started||document.querySelector('dialog[open],#show.open'))return;
  const y=clamp(scrollY,0,sum+(stretch?.size||0)),d=y-target;
  if(Math.abs(d)<.53)return;
  if(glide){glide=null;inner=value}
  const dir=Math.sign(d);
  if(dir!==sign&&Math.abs(d)>1){inner=value}
  sign=dir;aim(y)
 }
 function jump(y,snap){
  glide=null;sign=0;inner=value;const dest=clamp(Math.round(y),0,sum+(stretch?.size||0));
  native(dest);aim(dest,snap)
 }
 function clearStudy(){
  if(!stretch)return;
  const old=stretch;stretch=null;value=target=inner=old.base;layout();native(target);old.exit()
 }
 function study(exit){
  if(!stretch){
   const p=position.seg===-1&&position.room===1?position.p:pad[1];
   stretch={at:p,base:at(1,p),size:Math.round(innerHeight*1.35),exit};layout()
  }
  jump(stretch.base+stretch.size*.36,true)
 }
 function go(k,immediate=false,p=pad[k]){
  if(k<0||k>=rooms.length)return;
  clearStudy();const dest=at(k,p),from=position.room;
  const crossing=(from===4&&k===5||from===5&&k===4||from===5&&k===6||from===6&&k===5||position.seg===5&&(k===5||k===6)||position.seg===4&&(k===4||k===5));
  if(crossing&&!immediate&&!reduce.matches){jump(dest,false);glide={ms:306};return}
  const far=Math.abs(dest-value)>innerHeight*1.6;
  jump(dest,immediate||far);
  if(!immediate&&!reduce.matches&&from!==k&&far)
   rooms[k].animate([{opacity:.63,translate:'0 5px'},{opacity:1,translate:'none'}],{duration:420,easing:'cubic-bezier(.18,.57,.23,1)'})
 }
 // Safari changes available height while a swipe is in flight. Keep a stable
 // timeline and remap both the visible frame and the native destination.
 function resize(){
  clearTimeout(resizeTimer);
  if(!started)return;
  const s=stretch,old=position,oldWidth=viewWidth;
  const end=Math.abs(target-sum)<1&&target>0;
  const dest=s?null:unpack(target);
  viewWidth=innerWidth;viewHeight=innerHeight;
  if(oldWidth!==viewWidth||Math.abs(baseHeight-viewHeight)>200||!pocket)baseHeight=viewHeight;
  if(s)stretch=null;
  layout();
  if(s){
   const delta=s.base;
   s.base=at(1,s.at);stretch=s;layout();
   const shift=s.base-delta;value+=shift;inner+=shift;target+=shift
  }else{
   const next=end&&Math.abs(value-target)<.55?sum:offset(old);
   inner=clamp(inner+next-value,0,sum);value=next;
   target=end?sum:offset(dest);
   if(Math.abs(target-next)<.55)inner=target=value
  }
  if(Math.abs(scrollY-target)>.75)native(target);
  paint();
  if((value!==target||inner!==target)&&!id)aim(target)
 }
 function settle(){
  clearTimeout(resizeTimer);
  resizeTimer=setTimeout(resize,155)
 }
 window.addEventListener('scroll',()=>{if(viewHeight!==innerHeight)settle()},{passive:true});
 window.addEventListener('scroll',follow,{passive:true});
 window.addEventListener('touchstart',()=>{touch=true},{passive:true});
 window.addEventListener('wheel',()=>{touch=false},{passive:true});
 window.addEventListener('resize',()=>{
  if(!started)return;
  if(viewWidth!==innerWidth||!pocket)resize();
  else settle()
 });
 // Insets can change without window.innerHeight changing, including on iOS
 // when the browser toolbar comes back. Watch the actual reading surfaces.
 if(window.ResizeObserver){
  const pageSize=new ResizeObserver(settle);
  for(const sheet of rooms)for(const leaf of sheet.children)pageSize.observe(leaf,{box:'border-box'})
 }
 window.addEventListener('pageshow',settle);
 reduce.addEventListener('change',resize);
 function resume(){if(started&&!document.hidden)aim(target)}
 function lock(){
  if(!started)return;
  if(id)cancelAnimationFrame(id);id=0;glide=null;sign=0;inner=target=value;native(value)
 }
 document.addEventListener('visibilitychange',resume);
 document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',resume));
 layout();
 return {start(){layout();started=true},go,resize,study,clearStudy,paint,lock,
  advance(dir){const p=position;go(p.seg>=0?p.seg+Number(dir>0):p.room+dir)},
  seek(i,f){clearStudy();jump(at(i,clamp(f)),true)},
  seekBetween(i,f){const z=list[i];jump(z.end+z.span*clamp(f),true)},
  get state(){return position},get spans(){return list},get distance(){return value},get destination(){return target}
 }
}
