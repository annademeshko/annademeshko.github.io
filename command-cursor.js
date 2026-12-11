/* Command cursor. Native hotspot and event-driven, contextual label. */
(() => {
  'use strict';
  const root=document.documentElement;
  const fine=matchMedia('(hover: hover) and (pointer: fine)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ru=()=>root.lang==='ru';
  function icon(ink,edge){
    const path='M14 3V10 M14 18V25 M3 14H10 M18 14H25';
    const body='<path d="'+path+'" stroke="'+edge+'" stroke-width="3.6" fill="none" stroke-linecap="square" stroke-linejoin="miter"/><path d="'+path+'" stroke="'+ink+'" stroke-width="1.6" fill="none" stroke-linecap="square" stroke-linejoin="miter"/><circle cx="14" cy="14" r="2" fill="'+ink+'" stroke="'+edge+'" stroke-width=".8"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">'+body+'</svg>';
  }
  const label=document.createElement('div');
  label.id='command-cursor-label';label.setAttribute('aria-hidden','true');
  label.innerHTML='<div class="cl-plate"><span class="cl-status"></span><span class="cl-text"></span><svg class="cl-action" viewBox="0 0 16 16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>';
  document.body.append(label);
  const title=label.querySelector('.cl-text'),action=label.querySelector('.cl-action path');
  const actions={
    open:'M3.5 8H12 M8 4L12 8L8 12',
    external:'M4 12L12 4 M5 4H12V11',
    copy:'M5 5H12V12H5Z M3 10V3H10',
    zoom:'M7 3.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7 M9.6 9.6L13 13 M7 5V9 M5 7H9',
    close:'M4 4L12 12 M12 4L4 12'
  };
  const make=(kind,text,type='')=>({kind,text,type});
  function stateFor(kind){
    if(kind==='case')return make('case',ru()?'Смотреть кейс':'View case','open');
    if(kind==='spotify')return make('spotify',ru()?'Открыть Spotify':'Open Spotify','external');
    return make('you',ru()?'Ты':'You');
  }
  function classify(el){
    if(!el||!(el instanceof Element))return null;
    if(el.closest('input,textarea,select,[contenteditable="true"],iframe,video[controls]'))return null;
    if(document.querySelector('.concept-marquee.is-dragging')&&el.closest('.concept-marquee'))return null;
    if(el.closest('.now-playing,a[href*="open.spotify.com"]'))return stateFor('spotify');
    if(el.closest('.case-link,.case-card'))return stateFor('case');
    if(el.closest('.concept-card,.concept-marquee__tile')){
      const tile=el.closest('.concept-card,.concept-marquee__tile');
      return make(tile.dataset.palette==='spotify-vibe'?'spotify-concept':'concept',ru()?'Смотреть концепт':'View concept','open');
    }
    if(el.closest('.concept-fullscreen__close,.nova-lightbox__close,.remate-dialog button,.lightbox.is-open'))return make('close',ru()?'Закрыть':'Close','close');
    if(el.closest('.study-image,.remate-zoom,.nova-opening-phone,.nova-flow-card img,.nova-pair img,.nova-triple img,.nova-kitchen img,.nova-asyncline img'))return make('zoom',ru()?'Увеличить':'Zoom in','zoom');
    const dock=el.closest('.dock-item');
    if(dock){
      const channel=dock.dataset.channel;
      if(channel==='email'||dock.hasAttribute('data-copy-email'))return make('email',ru()?'Скопировать email':'Copy email','copy');
      if(channel==='cv'||dock.hasAttribute('data-cv'))return make('link','CV','external');
      if(channel==='meeting'||dock.hasAttribute('data-booking-link'))return make('meeting','Meeting','external');
      if(channel==='linkedin'||dock.href?.includes('linkedin.com'))return make('linkedin','LinkedIn','external');
      if(channel==='telegram'||dock.href?.includes('t.me'))return make('telegram','Telegram','external');
    }
    if(el.closest('.morph-trigger'))return make('link',ru()?'Контакты':'Contacts','open');
    if(el.closest('.theme-btn'))return make('control',ru()?'Сменить тему':'Switch theme');
    if(el.closest('.lang-btn'))return make('control',ru()?'Сменить язык':'Switch language');
    const a=el.closest('a[href]');
    if(a){
      if(a.getAttribute('href')?.startsWith('#'))return make('link',ru()?'Перейти':'Go to','open');
      if(a.target==='_blank')return make('link',ru()?'Открыть ссылку':'Open link','external');
      return make('link',ru()?'Перейти':'Open','open');
    }
    if(el.closest('button:not([disabled]),[role="button"],summary'))return make('control',ru()?'Выбрать':'Select','open');
    return stateFor('you');
  }
  let x=0,y=0,hasPointer=false,raf=0,currentKey='',labelSize=[0,0],active=false;
  function hide(){label.classList.remove('cl-visible');currentKey='';}
  function update(){
    raf=0;
    if(!active||!hasPointer||document.hidden){hide();return;}
    const target=document.elementFromPoint(x,y),state=classify(target);
    if(!state){hide();return;}
    const key=[state.kind,state.text,state.type].join('|');
    if(key!==currentKey){
      currentKey=key;label.dataset.kind=state.kind;
      title.textContent=state.text;label.dataset.action=state.type||'none';
      action.setAttribute('d',actions[state.type]||'');
      labelSize=[label.offsetWidth,label.offsetHeight];
    }
    const offset=18;
    const maxX=document.documentElement.clientWidth,maxY=innerHeight;
    let left=x+offset,top=y+offset;
    if(left+labelSize[0]+5>maxX)left=x-offset-labelSize[0];
    if(top+labelSize[1]+5>maxY)top=y-offset-labelSize[1];
    left=Math.max(4,Math.min(left,maxX-labelSize[0]-4));
    top=Math.max(4,Math.min(top,maxY-labelSize[1]-4));
    label.style.transform='translate3d('+Math.round(left)+'px,'+Math.round(top)+'px,0)';
    label.classList.add('cl-visible');
  }
  function schedule(){if(!raf)raf=requestAnimationFrame(update);}
  function sync(){
    active=fine.matches;
    root.classList.toggle('command-cursor-enabled',active);
    if(!active){hide();root.style.removeProperty('--command-cursor-native');return;}
    const dark=root.dataset.theme!=='light';
    const svg=icon(dark?'#f4f4f7':'#141419',dark?'#111114':'#ffffff');
    root.style.setProperty('--command-cursor-native','url("data:image/svg+xml,'+encodeURIComponent(svg)+'") '+'14 14, auto');
    currentKey='';schedule();
  }
  document.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'){hasPointer=false;hide();return;}
    x=e.clientX;y=e.clientY;hasPointer=true;if(active)schedule();
  },{passive:true});
  document.addEventListener('pointerover',e=>{
    if(e.pointerType==='mouse'){x=e.clientX;y=e.clientY;hasPointer=true;if(active)schedule();}
  },{passive:true});
  document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!reduced.matches)label.classList.add('cl-pressed');},{passive:true});
  window.addEventListener('pointerup',()=>{label.classList.remove('cl-pressed');if(active)schedule();},{passive:true});
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget){hasPointer=false;hide();}},{passive:true});
  window.addEventListener('pointercancel',()=>{label.classList.remove('cl-pressed');hide();},{passive:true});
  window.addEventListener('blur',()=>{hasPointer=false;hide();});
  window.addEventListener('scroll',()=>{if(active&&hasPointer)schedule();},{passive:true,capture:true});
  window.addEventListener('resize',()=>{currentKey='';if(active)schedule();},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){hasPointer=false;hide();}});
  fine.addEventListener('change',sync);
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-theme','lang']});
  document.fonts?.ready.then(()=>{currentKey='';if(active)schedule();});
  sync();
})();
