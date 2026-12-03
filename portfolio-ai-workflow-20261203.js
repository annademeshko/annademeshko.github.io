(()=>{
const lab=document.querySelector('.aw-lab'),scene=lab?.querySelector('.aw-scroll-scene'),pin=lab?.querySelector('.aw-scroll-pin'),row=lab?.querySelector('.aw-stages');if(!row||!scene||!pin)return;
const stages=[...row.querySelectorAll('.aw-stage')],heading=pin.querySelector('.aw-section-heading'),intro=lab.querySelector('.aw-intro'),first=[...lab.querySelectorAll('.aw-line-first')],second=[...lab.querySelectorAll('.aw-line-second')],introP=intro.querySelector('p'),dc=lab.querySelector('.dc-system'),value=lab.querySelector('.aw-editorial');
const media=matchMedia('(prefers-reduced-motion: reduce)'),ns='http://www.w3.org/2000/svg',clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},range=(v,a,b)=>smooth((v-a)/(b-a)),lerp=(a,b,t)=>a+(b-a)*t;
const parts=stages.map(st=>[st.querySelector('h4'),st.querySelector(':scope > p'),st.querySelector('.aw-output'),st.querySelector('.aw-tools')]);
const svg=document.createElementNS(ns,'svg');svg.setAttribute('class','aw-morph-svg');svg.setAttribute('aria-hidden','true');
svg.innerHTML='<defs><linearGradient id="aw-morph-metal" gradientUnits="userSpaceOnUse" x1="-11" y1="-8" x2="11" y2="8"><stop offset="0" stop-color="#525866"/><stop offset=".18" stop-color="#d8dae1"/><stop offset=".34" stop-color="#858b9b"/><stop offset=".51" stop-color="#f5f7fc"/><stop offset=".70" stop-color="#a1a7b5"/><stop offset=".81" stop-color="#7838fa"/><stop offset=".85" stop-color="#2864ff"/><stop offset=".89" stop-color="#08d9ff"/><stop offset=".92" stop-color="#44e0b5"/><stop offset=".96" stop-color="#ff9827"/><stop offset="1" stop-color="#eef1f5"/></linearGradient></defs><path class="aw-morph-shape"/>';
row.prepend(svg);const shape=svg.querySelector('.aw-morph-shape'),grad=svg.querySelector('linearGradient');
let geometry=null,raf=0,measureRaf=0,current=0,last=0;
const cache=new WeakMap();function prop(el,name,value){let data=cache.get(el);if(!data){data={};cache.set(el,data)}if(data[name]!==value){data[name]=value;el.style.setProperty(name,value)}}
function reveal(el,v){prop(el,'--aw-reveal',clamp(v).toFixed(3))}
function docTop(el){return el.getBoundingClientRect().top+scrollY}
function measure(){measureRaf=0;if(media.matches){lab.classList.remove('aw-scroll-ready');scene.classList.remove('aw-scroll-enabled');return}
const vh=innerHeight,desktop=innerWidth>850&&pin.offsetHeight+110<vh,pinTop=64,travel=desktop?Math.round(clamp(vh*.76,560,820)):0;
scene.style.setProperty('--aw-travel',travel+'px');scene.style.setProperty('--aw-pin-top',pinTop+'px');scene.classList.toggle('aw-scroll-enabled',desktop);lab.classList.add('aw-scroll-ready');
const rr=row.getBoundingClientRect(),points=stages.map(st=>{const b=st.querySelector('.aw-point').getBoundingClientRect();return{x:b.left-rr.left+b.width/2,y:b.top-rr.top+b.height/2}});
svg.setAttribute('viewBox','0 0 '+Math.max(1,rr.width)+' '+Math.max(1,rr.height));const sceneY=docTop(scene),introY=sceneY,dcY=docTop(dc)-16*(1-Number(dc.style.getPropertyValue('--aw-dc-reveal')||0)),valueY=docTop(value)-12*(1-Number(value.style.getPropertyValue('--aw-value-reveal')||1));
const stageY=stages.map(s=>sceneY+s.getBoundingClientRect().top-pin.getBoundingClientRect().top),start=sceneY-pinTop,end=start+travel;
geometry={vh,desktop,points,sceneY,introY,dcY,valueY,stageY,start,end,pinTop,travel};if(!raf){current=scrollY;last=0;}render(current);}
function requestMeasure(){if(!measureRaf)measureRaf=requestAnimationFrame(measure)}
// A single closed path. Its four tips have the same topology in the star and the thread.
// During travel, the star collapses to a 1.6px-high filament, stretches, then retracts into the next star.
function contour(left,right,height,waist){const c=(left+right)/2;return 'M '+left+' 0 C '+lerp(left,c,.78)+' '+(-waist)+' '+(c-waist)+' '+(-height*.17)+' '+c+' '+(-height)+' C '+(c+waist)+' '+(-height*.17)+' '+lerp(right,c,.78)+' '+(-waist)+' '+right+' 0 C '+lerp(right,c,.78)+' '+waist+' '+(c+waist)+' '+height*.17+' '+c+' '+height+' C '+(c-waist)+' '+height*.17+' '+lerp(left,c,.78)+' '+waist+' '+left+' 0 Z'}
function drawStar(pt,alpha){shape.setAttribute('transform','translate('+pt.x+' '+pt.y+')');shape.setAttribute('d',contour(-10,10,10,2.1));gradient(-10,10,10);shape.setAttribute('opacity',alpha.toFixed(3))}
function gradient(l,r,h){grad.setAttribute('x1',l);grad.setAttribute('y1',-h*.7);grad.setAttribute('x2',r);grad.setAttribute('y2',h*.7)}
function drawMorph(a,b,t){const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx)*180/Math.PI;
const collapse=range(t,0,.23),grow=range(t,.08,.56),retract=range(t,.45,.90),bloom=range(t,.78,1);
const l=lerp(-10,len-10,retract),r=lerp(10,len+10,grow),height=lerp(lerp(10,1.65,collapse),10,bloom),waist=lerp(lerp(2.1,1.65,collapse),2.1,bloom);
shape.setAttribute('transform','translate('+a.x+' '+a.y+') rotate('+angle+')');shape.setAttribute('d',contour(l,r,height,waist));gradient(l,r,height);shape.setAttribute('opacity','1')}
function render(y){if(!geometry||media.matches)return;const g=geometry,vh=g.vh;const introTop=g.introY-y,sceneTop=g.sceneY-y;
const ip=clamp((vh*.9-introTop)/Math.max(1,vh*.9-g.pinTop));first.forEach(el=>reveal(el,range(ip,.12,.43)));second.forEach(el=>reveal(el,range(ip,.30,.68)));reveal(introP,range(ip,.53,.90));
reveal(heading,range(ip,0,.22));
let p;if(g.desktop){p=clamp((y-g.start)/Math.max(1,g.end-g.start))*4.0}else{p=0;const anchor=y+vh*.44;const bounds=g.stageY.map((s,i)=>s-(i===0?36:8));const finish=Math.max(bounds[3]+155,g.dcY-34);bounds.push(finish);for(let i=0;i<4;i++){if(anchor>=bounds[i])p=i+clamp((anchor-bounds[i])/Math.max(1,bounds[i+1]-bounds[i]));}}
const arrive=.60;let active=Math.min(3,Math.floor(p)),phase=clamp(p-active);
stages.forEach((st,i)=>{const v=clamp(p-i),r=clamp(v/(i===3?.90:arrive));const q=parts[i];reveal(q[0],range(r,0,.25));reveal(q[1],range(r,.13,.52));reveal(q[2],range(r,.40,.73));reveal(q[3],range(r,.62,1));});
if(p<=0)drawStar(g.points[0],0);else if(active<3&&phase>arrive)drawMorph(g.points[active],g.points[active+1],range(phase,arrive,1));else drawStar(g.points[active],active===0?range(phase,0,.13):1);
// Connector must stay hidden even when its natural box is already in the viewport.
const dcVisible=range((y+vh*.92-g.dcY)/Math.max(100,vh*.18),0,1);const gate=g.desktop?range(y,g.end-8,g.end+150):range(p,3.90,4);prop(dc,'--aw-dc-reveal',(dcVisible*gate).toFixed(3));prop(value,'--aw-value-reveal',range((y+vh*.94-g.valueY)/Math.max(100,vh*.20),0,1).toFixed(3));lab.dataset.motionPhase=p.toFixed(3);
}
function tick(t){raf=0;if(media.matches||!geometry)return;const target=scrollY,dt=last?Math.min(50,t-last):16;last=t;current+= (target-current)*(1-Math.exp(-dt/155));if(Math.abs(target-current)<.35)current=target;render(current);if(current!==target)raf=requestAnimationFrame(tick);else last=0}
function onScroll(){if(!raf)raf=requestAnimationFrame(tick)}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',requestMeasure,{passive:true});media.addEventListener('change',requestMeasure);if(document.fonts?.ready)document.fonts.ready.then(requestMeasure);
if('ResizeObserver'in window){const ro=new ResizeObserver(requestMeasure);ro.observe(row);ro.observe(intro);ro.observe(dc)}
new MutationObserver(requestMeasure).observe(document.documentElement,{attributes:true,attributeFilter:['lang','data-theme','data-direction']});
lab.addEventListener('focusin',e=>{const st=e.target.closest('.aw-stage');if(st&&parseFloat(getComputedStyle(st.querySelector('.aw-tools')).opacity)<.95){const i=stages.indexOf(st);if(geometry?.desktop){scrollTo({top:geometry.start+(geometry.end-geometry.start)*(i+.60)/4,behavior:'auto'})}}});
measure();
})();