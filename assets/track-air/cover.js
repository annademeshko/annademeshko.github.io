(()=>{
 const resize=new ResizeObserver(entries=>{
   for(const {target,contentRect:{width,height}} of entries){
     if(!width||!height)continue;
     const frame=target.firstElementChild;
     frame.style.transform='scale('+Math.max(width/1440,height/942)+')';
   }
 });
 for(const target of document.querySelectorAll('[data-track-preview]')){
    const f=document.createElement('iframe');
    f.inert=true;f.tabIndex=-1;f.setAttribute('aria-hidden','true');
    f.loading='lazy';
    f.title='Track · Security overview';
    f.style.cssText='display:block;position:absolute;inset:0;width:1440px;height:942px;transform-origin:0 0;max-width:none;max-height:none;pointer-events:none;border:0';
    const dark=()=>document.documentElement.dataset.theme==='dark';
    const paint=()=>f.contentWindow?.postMessage({channel:'track-air',dark:dark()},location.origin);
    f.addEventListener('load',paint);
    f.src='/assets/track-air/app.html?v=2#view=dashboard&theme='+(dark()?'dark':'light');
    new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    target.replaceChildren(f);resize.observe(target);
 }
})();