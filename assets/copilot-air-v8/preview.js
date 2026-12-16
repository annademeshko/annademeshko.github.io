(()=>{
 const resize=new ResizeObserver(entries=>{
   for(const {target,contentRect:{width,height}} of entries){
     if(!width||!height)continue;
     const frame=target.firstElementChild;
     frame.style.transform='scale('+Math.max(width/1536,height/864)+')';
   }
 });
 for(const target of document.querySelectorAll('[data-air-preview]')){
    const f=document.createElement('iframe');
    f.inert=true;f.tabIndex=-1;f.setAttribute('aria-hidden','true');
    f.loading=target.closest('.theme-compare')?'eager':'lazy';
    f.title='CoPilot '+target.dataset.airPreview;
    f.style.cssText='display:block;position:absolute;inset:0;width:1536px;height:864px;transform-origin:0 0;max-width:none;max-height:none;pointer-events:none;border:0';
    f.src='/assets/copilot-air-v8/app.html#view=parameters&still&theme='+target.dataset.airPreview;
    target.replaceChildren(f);resize.observe(target);
 }
})();