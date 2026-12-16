
// Track chart transitions. Preserve the formatted text in the DOM for exports and assistive technology.
const chartMotion=(()=>{
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const groups=new Map(), active=new Set(), pending=new WeakMap();
 const each=(node,selector)=>Array.from(node.querySelectorAll(selector));
 const clamp=v=>Math.min(1,Math.max(0,v));
 const out=t=>1-(1-t)**3;
 const smooth=t=>t*t*(3-2*t);
 const percent=n=>Math.max(0,n).toFixed(3)+'%';
 const format=new Intl.NumberFormat('en-US',{maximumFractionDigits:0});
 const num=n=>format.format(n).replaceAll(',','\u2009');
 const selector='.kpi,.widget,.drillCharts>.card,.largeChart,#sample,.tiles>.demo-state>.card';
 let frame=0,large=false;

 function tick(time){
   frame=0;
   for(const g of active){
     if(!g.el.isConnected){active.delete(g);continue}
     if(g.start===null)g.start=time;
     const t=time-g.start;
     let running=false;
     for(const tween of g.tweens){
       if(tween.done)continue;
       const p=clamp((t-tween.delay)/tween.ms);
       if(p!==tween.last)tween.draw(p);
       tween.last=p;
       if(p<1)running=true;else tween.done=true
     }
     if(!running)finish(g)
   }
   if(active.size)frame=requestAnimationFrame(tick)
 }
 function detach(g){
   observer?.unobserve(g.el);
   pending.delete(g.el);
   active.delete(g);
   delete g.el.dataset.entering
 }
 function finish(g){
   detach(g);
   for(const t of g.tweens)if(!t.done)t.draw(1);
   g.tweens.length=0;g.seen=true
 }
 function start(g){
   if(!g.el.isConnected)return detach(g);
   if(media.matches||document.hidden)return finish(g);
   observer?.unobserve(g.el);pending.delete(g.el);
   g.seen=true;
   if(!g.tweens.length)return;
   g.el.dataset.entering='running';active.add(g);
   if(!frame)frame=requestAnimationFrame(tick)
 }
 const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
   for(const e of entries){
     const g=pending.get(e.target);
     if(g&&e.isIntersecting&&e.intersectionRect.height>0&&e.intersectionRect.width>0)start(g)
   }
 },{threshold:[0,.08,.2]}):null;
 function tween(g,ms,delay,draw){
   draw(0);g.tweens.push({ms,delay,draw,last:0,done:false})
 }
 function counter(g,node,key,delay=0){
   const text=node.firstChild;
   if(!text||text.nodeType!==3)return;
   const source=text.nodeValue, match=source.match(/^([\d\u2009 ,]+(?:\.\d+)?)(k| d|%)?$/);
   if(!match)return;
   const unit=match[2]||'',value=Number(match[1].replace(/[^\d.]/g,'')),fixed=match[1].includes('.');
   if(!Number.isFinite(value))return;
   const k=key+unit;
   const prev=g.before?.values.get(k);
   g.values.set(k,value);
   if(value===prev||(!g.fresh&&prev===undefined)||media.matches)return;
   const from=prev??0,show=n=>(fixed?n.toFixed(1):num(n))+unit;
   const mask=document.createElement('span');mask.className='count-face';
   mask.textContent=source;mask.setAttribute('aria-label',source);text.replaceWith(mask);
   tween(g,g.fresh?820:445,delay,t=>{
     if(t===1){g.values.set(k,value);mask.replaceWith(text);return}
     const n=from+(value-from)*out(t);g.values.set(k,n);
     const label=show(n);if(mask.dataset.now!==label)mask.dataset.now=label
   })
 }
 function spark(g,svg,delay){
   if(!g.fresh||media.matches)return;
   const line=svg.querySelector('path:nth-of-type(2)'),area=svg.querySelector('path');
   if(!line)return;
   const length=line.getTotalLength(),marker=document.createElementNS('http://www.w3.org/2000/svg','circle');
   marker.setAttribute('fill','currentColor');marker.setAttribute('r','2.3');svg.append(marker);
   line.style.strokeDasharray=length+' '+length;
   tween(g,790,delay,t=>{
     const x=1-(1-t)**2.1,pt=line.getPointAtLength(length*x);
     line.style.strokeDashoffset=String(length*(1-x));
     area.style.clipPath=`inset(0 ${percent(100-pt.x/92*100)} 0 0)`;
     marker.setAttribute('cx',pt.x);marker.setAttribute('cy',pt.y);marker.style.opacity=String(Math.min(t*10,(1-t)*5,1));
     if(t===1){line.style.strokeDasharray=line.style.strokeDashoffset=area.style.clipPath='';marker.remove()}
   })
 }
 function radial(g,ring){
   const arcs=each(ring,'circle'),values=arcs.map((el,i)=>{
     let dash=el.getAttribute('stroke-dasharray'),offset=el.getAttribute('stroke-dashoffset');
     let target=[-Number(offset),parseFloat(dash)],prev=g.before?.values.get('arc'+i);
     g.values.set('arc'+i,target);
     return {el,dash,offset,target,prev}
   });
   const changed=values.some(({prev,target})=>!prev||prev[0]!==target[0]||prev[1]!==target[1]);
   if(!changed&&!g.fresh)return;
   const sweep=g.fresh||values.length!==g.before?.arcs;
   g.arcs=values.length;
   tween(g,sweep?975:460,g.fresh?40:0,t=>{
     const p=smooth(t),end=100*(1-(1-t)**1.85);
     values.forEach(({el,dash,offset,target:[a,len],prev},i)=>{
       const pos=sweep||!prev?a:prev[0]+(a-prev[0])*p;
       const width=sweep||!prev?Math.max(0,Math.min(len,end-pos)):prev[1]+(len-prev[1])*p;
       el.setAttribute('stroke-dasharray',t===1?dash:width+' 100');
       el.setAttribute('stroke-dashoffset',t===1?offset:String(-pos));
       g.values.set('arc'+i,[pos,width])
     })
   })
 }
 function bar(g,row,index){
   const id=row.dataset.do||String(index),track=row.querySelector('i'),label=row.querySelector('b');
   if(!track||!label)return;
   const previous=g.before?.values.get('bar'+id);
   const widths=each(track,'em').map(el=>[el,el.style.width,parseFloat(el.style.width)||0,el.style.backgroundColor||'single']);
   const target=new Map(widths.map(([, ,v,key])=>[key,v]));
   g.values.set('bar'+id,target);
   const delay=g.fresh?Math.min(index,9)*44:Math.min(index,7)*13;
   counter(g,label,'total'+id,delay);
   if(g.fresh||!previous){
     track.style.transformOrigin='0 50%';
     tween(g,g.fresh?705:340,delay,t=>{
       const p=out(t);
       track.style.transform=t===1?'':`scaleX(${p})`;
       if(t===1)track.style.transformOrigin='';
       g.values.set('bar'+id,t===1?target:new Map(widths.map(([, ,v,key])=>[key,v*p])))
     })
   }else if(widths.some(([, ,v,key])=>v!==previous.get(key))){
     tween(g,410,delay,t=>{
       const now=new Map();
       widths.forEach(([el,raw,value,key])=>{
         const a=previous.get(key)||0,v=a+(value-a)*smooth(t);
         el.style.width=t===1?raw:percent(v);now.set(key,v)
       });
       g.values.set('bar'+id,now)
     })
   }
 }
 function stack(g,el,i){
   const col=el.firstElementChild,label=el.dataset.day;
   const target=each(col,'i').map(n=>parseFloat(n.style.height));
   const previous=g.before?.values.get('week'+label);
   g.values.set('week'+label,target);
   if(!previous){
     const d=g.fresh?90+i*51:i*21;
     tween(g,g.fresh?710:400,d,t=>{
       col.style.transform=t===1?'':`scaleY(${out(t)})`;
       g.values.set('week'+label,t===1?target:target.map(v=>v*out(t)))
     })
   }else if(target.some((v,j)=>v!==previous[j])){
     const slices=each(col,'i'),exact=slices.map(n=>n.style.height);
     tween(g,430,i*10,t=>{
       const now=target.map((v,j)=>previous[j]+(v-previous[j])*smooth(t));
       slices.forEach((s,j)=>s.style.height=t===1?exact[j]:percent(now[j]));
       g.values.set('week'+label,now)
     })
   }
 }
 function plan(el,before,offset){
   const type=el.querySelector('.donut,.trend,.barlist,.policies,.ranking,.metric,.compact,.kpiMain')?.className;
   if(!before?.seen||type!==before.type)before=null;
   const g={el,type,before,values:new Map(),arcs:before?.arcs,seen:false,tweens:[],start:null,fresh:!before};
   const delay=g.fresh?offset:0;
   each(el,'.big,.metric strong,.ring strong').forEach((n,i)=>counter(g,n,'number'+i,delay));
   each(el,'.spark').forEach(n=>spark(g,n,delay+30));
   each(el,'.ring').forEach(n=>radial(g,n));
   each(el,'.stat,.policy').forEach((n,i)=>bar(g,n,i));
   each(el,'.week').forEach((n,i)=>stack(g,n,i));
   each(el,'.legend b').forEach((n,i)=>{if(!g.fresh)counter(g,n,'part'+i);else g.values.set('part'+i+(n.textContent.includes('%')?'%':''),Number(n.textContent.replace(/\D/g,'')))});
   g.before=null;
   return g
 }
 function clear(container){
   for(const g of groups.get(container)?.values()||[])detach(g);
   groups.delete(container)
 }
 function mount(container,scope,instant=false,replay=''){
   const previous=groups.get(container),next=new Map();
   clear(container);
   const elements=container.id==='sample'?[container]:each(container,selector);
   elements.forEach((el,i)=>{
     const key=scope+'|'+(el.dataset.chartId||'block-'+i);
     const prior=replay&&el.dataset.chartId===replay?null:previous?.get(key);
     const g=plan(el,prior,el.matches('.kpi')?i*56:0);
     next.set(key,g);
     if(!g.tweens.length||instant||media.matches||document.hidden||!observer)return finish(g);
     if(!g.fresh)return start(g);
     el.dataset.entering='waiting';pending.set(el,g);observer.observe(el)
   });
   groups.set(container,next)
 }
 function settle(){
   for(const map of groups.values())for(const g of map.values())if(g.tweens.length)finish(g)
 }
 media.addEventListener('change',()=>{if(media.matches)settle()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)settle()});
 window.addEventListener('pagehide',settle);
 function expand(on){
   if(on&&!large){
     for(const [container,map] of groups){
       if(!container.isConnected||container.inert||container.closest('[inert]')&&container.id!=='sample')continue;
       for(const [key,g] of map){
         if(!g.seen||g.tweens.length||!g.el.isConnected)continue;
         const next=plan(g.el,null,0);
         map.set(key,next);
         if(!next.tweens.length||media.matches||document.hidden||!observer){finish(next);continue}
         pending.set(next.el,next);observer.observe(next.el)
       }
     }
   }
   large=on
 }
 return {mount,clear,expand,settle}
})();

// Shared hover states for the chart, its key and the matching application in the detail table.
const chartFocus=(()=>{
 let scope=null,last='';
 function release(){
   if(!scope)return;
   scope.querySelectorAll('.data-bright,.data-soft,.data-row').forEach(el=>el.classList.remove('data-bright','data-soft','data-row'));
   scope.querySelectorAll('.readout').forEach(el=>el.remove());
   scope=null;last=''
 }
 function spot(el,index){
   el.classList.add(index?'data-bright':'data-soft')
 }
 function focus(target){
   if(!(target instanceof Element))return release();
   const piece=target.closest('.ring circle,.legend>div,.week i,.week,.key small,.stat,.table tbody tr[data-row]');
   if(!piece)return release();
   const root=piece.closest('.widget,.largeChart')||piece.closest('#main');
   if(!root)return release();
   const donut=piece.closest('.donut'),week=piece.closest('.week');
   let i=-1;
   if(donut||piece.matches('.key small'))i=[...piece.parentElement.children].indexOf(piece);
   const id=donut?'ring-'+i:week?'week-'+week.dataset.day:piece.matches('.key small')?'level-'+i:piece.dataset.do||'app:'+piece.dataset.row;
   if(scope===root&&last===id)return;
   release();scope=root;last=id;
   if(donut){
     const rows=donut.querySelectorAll('.legend>div'),arcs=donut.querySelectorAll('.ring circle');
     if(!rows[i]||!arcs[i])return;
     arcs.forEach((v,j)=>spot(v,i===j));rows.forEach((v,j)=>spot(v,i===j));
     const ring=donut.querySelector('.ring'),readout=document.createElement('span'),label=document.createElement('small');
     readout.className='readout';readout.setAttribute('aria-hidden','true');
     label.textContent=rows[i].childNodes[1]?.textContent.trim()||'';
     if(label.textContent.length>12)label.textContent=label.textContent.split(' — ')[0].replace('Fix available','Available').replace('Workaround only','Workaround');
     readout.textContent=rows[i].querySelector('b').textContent;
     readout.append(label);ring.append(readout)
   }else if(week){
     root.querySelectorAll('.week').forEach(v=>spot(v,v===week))
   }else if(piece.matches('.key small')){
     root.querySelectorAll('.key small').forEach((v,j)=>spot(v,i===j));
     root.querySelectorAll('.week>div,.barlist .stat>i').forEach(col=>Array.from(col.children).forEach((v,j)=>spot(v,i===j)))
   }else if(id.startsWith('app:')){
     root.querySelector(`[data-row="${id.slice(4)}"]`)?.classList.add('data-row');
     root.querySelector(`.barlist [data-do="${id}"]`)?.classList.add('data-row')
   }
 }
 document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&!e.buttons)focus(e.target)});
 document.addEventListener('pointerout',e=>{if(!e.relatedTarget)release()});
 document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))focus(e.target)});
 for(const event of ['pointerdown','scroll','focusout'])document.addEventListener(event,release,true);
 window.addEventListener('blur',release);
 return {release}
})();
