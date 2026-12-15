/* Approved Signal / Trace + Portal. Enhance existing contact actions, not their destinations. */
(() => {
  'use strict';
  const root=document.documentElement;
  const navs=[...document.querySelectorAll('.contact-dock.contact-dock--glass')];
  if(!navs.length)return;
  const labels={cv:'CV',linkedin:'LinkedIn',telegram:'Telegram',meeting:'Meeting',email:'Email'};
  const accents={cv:'#A39BE7',linkedin:'#0A66C2',telegram:'#26A5E4',meeting:'#A6ABF1',email:'#EA4335'};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const star='<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0 Q8.8 7.2 16 8 Q8.8 8.8 8 16 Q7.2 8.8 0 8 Q7.2 7.2 8 0Z"/></svg>';
  function classify(item){
    if(item.hasAttribute('data-cv'))return 'cv';
    if(item.hasAttribute('data-copy-email'))return 'email';
    if(item.hasAttribute('data-booking-link'))return 'meeting';
    if(item.href?.includes('linkedin.com'))return 'linkedin';
    if(item.href?.includes('t.me')||item.href?.includes('telegram'))return 'telegram';
    return null;
  }
  navs.forEach(nav=>{
    const items=[...nav.querySelectorAll('.dock-item')].map(item=>({item,key:classify(item)}));
    if(items.length!==5||items.some(x=>!x.key))return;
    const track=nav.querySelector('.morph-items')||nav;
    const indicator=document.createElement('span');
    indicator.className='contact-signal';indicator.setAttribute('aria-hidden','true');
    indicator.innerHTML='<span class="signal-core">'+star+'</span>';
    const line=document.createElement('span');line.className='contact-track';line.setAttribute('aria-hidden','true');
    const trail=document.createElement('span');trail.className='contact-trail';trail.setAttribute('aria-hidden','true');
    track.append(line,trail,indicator);
    let lastX=null,activeItem=null,coreAnimation=null,trailAnimation=null,leaveTimer=0;
    const deactivate=()=>{
      clearTimeout(leaveTimer);
      leaveTimer=setTimeout(()=>{
        if(track.contains(document.activeElement)||items.some(({item})=>item.matches(':hover')))return;
        track.classList.remove('signal-active');activeItem=null;lastX=null;
      },100);
    };
    track.addEventListener('pointerleave',deactivate,{passive:true});
    track.addEventListener('focusout',deactivate);
    items.forEach(({item,key})=>{
      item.dataset.channel=key;
      // Preserve the actual links and the existing clipboard implementation.
      // Keep visible and accessible contact names in English in every locale.
      item.removeAttribute('data-aria-ru');item.removeAttribute('data-aria-en');
      item.setAttribute('aria-label',key==='email'?'Email — copy address':labels[key]);
      const mark=document.createElement('span');mark.className='contact-trace-mark';
      mark.setAttribute('aria-hidden','true');
      mark.innerHTML='<span class="contact-command"><span class="cmd-open">[</span><span class="contact-command-text">'+labels[key]+'</span><span class="cmd-close">]</span></span>';
      if(key==='email')mark.querySelector('.contact-command').insertAdjacentHTML('beforeend','<span class="contact-copy-status">Copied</span>');
      item.prepend(mark);
      const move=()=>{
        clearTimeout(leaveTimer);
        const r=item.getBoundingClientRect(),t=track.getBoundingClientRect();
        // Scale-independent local coordinate during the existing dock morph.
        const x=(r.left+r.width/2-t.left)*track.clientWidth/Math.max(1,t.width);
        if(activeItem===item&&Math.abs((lastX??x)-x)<.5)return;
        activeItem=item;
        const previous=lastX??x,distance=x-previous;
        track.style.setProperty('--signal-x',x+'px');
        track.style.setProperty('--signal-accent',accents[key]);
        track.classList.add('signal-active');
        lastX=x;
        coreAnimation?.cancel();trailAnimation?.cancel();
        if(reduced.matches||!indicator.animate)return;
        if(Math.abs(distance)>1){
          trail.style.left=Math.min(previous,x)+'px';trail.style.width=Math.abs(distance)+'px';
          trail.style.transformOrigin=distance>0?'right center':'left center';
          trail.style.setProperty('--trail-direction',distance>0?'90deg':'270deg');
          trailAnimation=trail.animate([{transform:'scaleX(1)',opacity:.9},{transform:'scaleX(.18)',opacity:.45,offset:.55},{transform:'scaleX(0)',opacity:0}],{duration:480,easing:'cubic-bezier(.18,.75,.22,1)'});
        }
        coreAnimation=indicator.querySelector('.signal-core').animate([{transform:'scale(1.6,.48)'},{transform:'scale(.85,1.1)',offset:.65},{transform:'scale(1)'}],{duration:350,easing:'cubic-bezier(.2,.8,.2,1)'});
      };
      item.addEventListener('pointerenter',move,{passive:true});
      item.addEventListener('focus',move);
      item.addEventListener('blur',deactivate);
      item.addEventListener('pointerleave',deactivate,{passive:true});
      if(key==='email'){
        const announce=document.createElement('span');announce.className='contact-announcement';announce.setAttribute('role','status');announce.setAttribute('aria-live','polite');nav.append(announce);
        new MutationObserver(()=>{announce.textContent=item.classList.contains('is-copied')?'Email address copied':'';}).observe(item,{attributes:true,attributeFilter:['class']});
      }
    });
    const trigger=nav.querySelector('.morph-trigger');
    if(trigger){
      const portal=document.createElement('span');portal.className='contact-fold';portal.setAttribute('aria-hidden','true');
      portal.innerHTML='<span class="fold-spark">'+star+'</span><span class="fold-label">Contacts</span>';
      trigger.append(portal);
      if(root.lang==='ru')portal.querySelector('.fold-label').textContent='Контакты';
      // When the existing morph hides the contact list, reset the marker.
      const anchor=nav.closest('.morph-dock');
      if(anchor)new MutationObserver(()=>{
        if(anchor.classList.contains('is-side')&&!anchor.classList.contains('is-open')){
          track.classList.remove('signal-active');activeItem=null;lastX=null;
          coreAnimation?.cancel();trailAnimation?.cancel();
        }
      }).observe(anchor,{attributes:true,attributeFilter:['class']});
    }
    nav.classList.add('contact-trace-ready');
  });
  root.classList.add('contact-trace');
})();
