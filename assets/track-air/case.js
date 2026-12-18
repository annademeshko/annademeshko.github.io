(()=>{
 const root=document.documentElement;
 const all=Array.from(document.querySelectorAll('.cp-demo'));
 const phone=matchMedia('(max-width:630px),(pointer:coarse)');
 const inside=d=>d.querySelector('iframe');
 const get=(d,name)=>d.querySelector('.cp-'+name);
 const dark=()=>root.dataset.theme==='dark';
 let live=null,origin=null,at=0;
 function tell(d,data={}){
   inside(d).contentWindow?.postMessage({channel:'track-air',dark:dark(),large:live===d,display:live===d?get(d,'view').clientWidth/(d.scale||1):1440,...data},location.origin)
 }
 function mount(d){
   const old=inside(d),f=old.cloneNode(false);
   f.addEventListener('load',()=>tell(d));
   f.loading='lazy';
   const url=new URL(old.src),opts=new URLSearchParams(url.hash.slice(1));
   opts.set('restart',Date.now());url.hash=opts;f.src=url.href;
   old.replaceWith(f);
 }
 function size(d,align=false){
   const v=get(d,'view'), sheet=get(d,'sheet'), f=inside(d),big=live===d;
   let w=v.clientWidth,h=v.clientHeight;if(!w||!h)return;
   let W=1440,H=Number(d.dataset.height),z=w/W;
   if(big){
    W=Math.max(320,Math.ceil(w));H=Math.max(360,Math.ceil(h));
    d.fit=Math.min(w/W,h/H);
    z=Math.max(d.fit,Math.min(1.6,d.zoom||1));
    d.scale=z;get(d,'fit').textContent=Math.round(100*z)+'%';
    get(d,'minus').disabled=z<=d.fit+.001;get(d,'plus').disabled=z>=1.599;
   }
   f.style.width=W+'px';f.style.height=H+'px';f.style.transform='scale('+z+')';
   sheet.style.width=Math.round(W*z)+'px';sheet.style.height=Math.round(H*z)+'px';
   if(big&&align){
    v.scrollLeft=v.scrollTop=0;
   }
   if(big)tell(d);
   const small=(d.hasAttribute('data-compare')||phone.matches||d.classList.contains("cp-small"))&&!big;
   f.inert=small;f.tabIndex=small?-1:0;
   get(d,'tap').tabIndex=small&&!d.hasAttribute('data-compare')?0:-1;
 }
 function hideRest(d,on){
   for(let p=d;p&&p!==document.body;p=p.parentElement){
     for(const el of p.parentElement.children){
       if(el===p||el.matches('script,style,link'))continue;
       if(on&&!el.inert){el.inert=true;el.dataset.cpInert=''}
       if(!on&&el.hasAttribute('data-cp-inert')){el.inert=false;delete el.dataset.cpInert}
     }
   }
 }
 function open(d,from){
   if(live)return;
   live=d;origin=from;
   const tip=get(d,'tip').querySelector('span');
   d.originalHint=tip.textContent;tip.textContent=inside(d).title.replace(/^Track · /,'');at=scrollY;d.zoom=0;
   inside(d).loading='eager';
   d.classList.add('cp-live');root.classList.add('cp-lock');
   const player=get(d,'player');
   if(player.showPopover){player.setAttribute('popover','manual');player.showPopover()}
   get(d,'player').setAttribute('role','dialog');get(d,'player').setAttribute('aria-modal','true');
   hideRest(d,true);size(d,true);tell(d);get(d,'close').focus({preventScroll:true});
 }
 function close(){
   if(!live)return;
   const d=live;live=null;hideRest(d,false);get(d,'tip').querySelector('span').textContent=d.originalHint;
   const player=get(d,'player');
   if(player.hasAttribute('popover')){player.hidePopover();player.removeAttribute('popover')}
   d.classList.remove('cp-live');root.classList.remove('cp-lock');get(d,'player').removeAttribute('role');get(d,'player').removeAttribute('aria-modal');
   const v=get(d,'view');v.scrollLeft=v.scrollTop=0;size(d);tell(d,{resetFocus:true});
   window.scrollTo({top:at,behavior:'instant'});origin?.focus({preventScroll:true});
 }
 const resize=new ResizeObserver(entries=>entries.forEach(e=>size(e.target.closest('.cp-demo'))));
 function ready(d){
   const jump=d.jump;
   if(jump){d.jump=null;tell(d,jump)}else tell(d)
 }
 window.addEventListener('message',e=>{
   const m=e.data;if(e.origin!==location.origin||m?.channel!=='track-air')return;
   const d=all.find(p=>inside(p).contentWindow===e.source);if(!d)return;
   if(m.type==='ready')ready(d);
   if(m.type==='region'&&['table','right','center'].includes(m.region)){
     d.region=m.region;
     if(live===d)size(d,true);
   }
   if(m.type==='escape'&&live===d)close();
   if(m.type==='wheel'&&!live&&Number.isFinite(m.delta))window.scrollBy({top:m.delta,behavior:'instant'})
 });
 for(const d of all){
   const f=inside(d);get(d,'player').setAttribute('aria-label',f.title);
   f.addEventListener('load',()=>tell(d));
   for(const a of ['open','tap'])get(d,a).onclick=e=>open(d,e.currentTarget);
   get(d,'open').setAttribute('aria-label',get(d,'open').textContent.trim());
   get(d,'close').onclick=close;
   get(d,'reset').onclick=()=>{d.jump=null;d.region=null;mount(d);size(d,true);const r=d.querySelector('input[type=range]');if(r){r.value=50;r.dispatchEvent(new Event('input'))}};
   for(const [name,n] of [['minus',-.15],['plus',.15],['fit',0]]){
      get(d,name).onclick=()=>{d.zoom=n?Math.min(1.6,Math.max(d.fit,d.scale+n)):d.fit;size(d,true)}
   }
   resize.observe(get(d,'view'));size(d);
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 window.addEventListener('resize',()=>{if(live)size(live,true)});
 new MutationObserver(()=>all.forEach(d=>tell(d))).observe(root,{attributes:true,attributeFilter:['data-theme']});
})();