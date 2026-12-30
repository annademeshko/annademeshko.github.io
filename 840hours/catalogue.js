'use strict';
// Exhibition navigation adapted from Before Pixels. The two exhibitions have
// independent room lists and the woven portrait uses each edition's dye.
const captions840={
 ru:{
  coverTitle:'Цифровая выставка',onCover:'Анна Демешко',authorLink:'Об авторе',source:'Об экспонатах',close:'Закрыть',language:'Язык',
  names:['840 Hours','Ткацкий станок','Нить за нитью','По памяти','Две стороны килима','Килим в доме','Об изделии'],
  plates:['Пиротский килим, 2021','Вертикальный станок, 3D-реконструкция','Основа и уток, крупный план','Фрагмент орнамента','Две стороны килима','Килим в интерьере, 3D-визуализация','Kilim Arts & Crafts, Пирот'],
  authorName:'Анна Демешко',authorRole:'Продуктовый дизайнер и цифровая художница',portraitAlt:'Тканый портрет Анны Демешко в красных тонах',
  email:'Написать на почту',linkedin:'Написать в LinkedIn',backTo:'Вернуться к выставке',
 },
 en:{
  coverTitle:'Digital exhibition',onCover:'By Anna Demeshko',authorLink:'About the creator',source:'Exhibition notes',close:'Close',language:'Language',
  names:['840 Hours','The loom','Thread by thread','From memory','Two sides of a kilim','At home','Object details'],
  plates:['Pirot kilim, 2021','Upright loom, 3D reconstruction','Warp and weft, close-up','Detail of the pattern','Both sides of the kilim','Kilim in a room, 3D study','Kilim Arts & Crafts, Pirot'],
  authorName:'Anna Demeshko',authorRole:'Product designer and digital artist',portraitAlt:'Woven portrait of Anna Demeshko in red',
  email:'Email me',linkedin:'Message me on LinkedIn',backTo:'Back to the exhibition',
 },
 sr:{
  coverTitle:'Digitalna izložba',onCover:'Ana Demeško',authorLink:'O autorki',source:'O eksponatima',close:'Zatvori',language:'Jezik',
  names:['840 Hours','Pirotski razboj','Nit po nit','Po sećanju','Dva lica ćilima','Ćilim u domu','O ćilimu'],
  plates:['Pirotski ćilim, 2021.','Vertikalni razboj, 3D rekonstrukcija','Osnova i potka izbliza','Detalj šare','Oba lica ćilima','Ćilim u enterijeru, 3D prikaz','Kilim Arts & Crafts, Pirot'],
  authorName:'Ana Demeško',authorRole:'Dizajnerka digitalnih proizvoda i digitalna umetnica',portraitAlt:'Tkani portret Ane Demeško u crvenim tonovima',
  email:'Pišite mi',linkedin:'Javite mi se na LinkedInu',backTo:'Nazad na izložbu',
 }
};
function createCatalogue(){
for(const code of Object.keys(captions840)){
 captions840[code].names.push(pirotStories[code].name);
 captions840[code].plates.push({ru:'Фрагмент килима, Пирот, 2021',en:'Kilim detail, Pirot, 2021',sr:'Detalj ćilima, Pirot, 2021.'}[code])
}
 const show=$('#show'),listing=$('#listing'),author=$('#creator'),toggle=$('#openIndex'),contents=$('#contents');
 const area=$('#start'),thumb=$('#thumbnail'),slot=$('#aside'),notes=$('#about');
 const langs=$('#languages'),key=$('#language'),options=$$('[data-locale]');
 const bookends=['full.jpg','loom-menu.jpg','close.jpg','pattern.jpg','carpet.webp','day.jpg','cover.jpg','pattern.jpg'];
 const narrow=matchMedia('(max-width:760px), (max-height:500px) and (orientation:landscape)');
 let open=false,authorView=false,fromIndex=false,exitElement=null,preview=-1,copy,keyboard=false,priorHash='',ticket=0;
 const name=i=>captions840[lang].names[i];
 const lowerEdge=document.createElement('div');
 lowerEdge.id='lowEdge';lowerEdge.setAttribute('aria-hidden','true');
 const browserColour=$('meta[name=theme-color]');
 function theme(){
  const panel=$('dialog[open]');
  const extend=!panel&&!open&&!show.classList.contains('dark')&&show.dataset.hall==='0';
  if(extend&&lowerEdge.isConnected)lowerEdge.remove();
  else if(!extend&&!lowerEdge.isConnected)document.body.append(lowerEdge);
  const palette=getComputedStyle(show);
  const colour=panel?(panel.id==='fibre'?'#160804':palette.getPropertyValue('--paper')):palette.getPropertyValue('--back');
  const next=colour.trim();
  if(!next)return;
  if(browserColour.content!==next)browserColour.content=next;
  const css=document.documentElement.style;
  if(css.getPropertyValue('--rim')!==next)css.setProperty('--rim',next)
 }
 const dialogColour=new MutationObserver(theme);
 dialogColour.observe(show,{attributes:true,attributeFilter:['class','data-hall','data-moving']});
 window.addEventListener('pageshow',theme);
 document.addEventListener('visibilitychange',theme);
 for(const d of $$('dialog'))dialogColour.observe(d,{attributes:true,attributeFilter:['open']});
 function hash(value){
  try{const u=new URL(location.href);u.hash=value;history.replaceState(null,'',u)}catch{}
 }
 function thumbnail(i,force=false){
  if(i<0||!open||authorView)return;
  const changed=preview!==i;
  preview=i;$('#menuCap').textContent=copy.plates[i];
  const id=++ticket;
  if(narrow.matches)return;
  const src='assets/'+bookends[i];
  if(thumb.getAttribute('src')===src&&!force)return;
  const image=new Image();image.src=src;
  const paint=()=>{
   if(id!==ticket||!open||authorView)return;
   thumb.src=src;slot.dataset.position=i;
   if(changed&&!quiet.matches){
    thumb.getAnimations().forEach(x=>x.cancel());
    thumb.animate([{clipPath:'inset(0 0 98% 0)',transform:'translateY(14px)'},{clipPath:'inset(0 0 0 0)',transform:'translateY(0)'}],{duration:450,easing:'cubic-bezier(.13,.74,.15,1)'})
   }
  };
  if(image.complete&&image.naturalWidth)paint();else image.onload=paint
 }
 for(let i=0;i<slugs.length;i++){
  const b=document.createElement('button');b.type='button';b.dataset.go=i;
  b.onmouseenter=b.onfocus=()=>thumbnail(i);contents.append(b)
 }
 const items=[...contents.children],barButtons=$$('#bars button');
 narrow.addEventListener('change',()=>thumbnail(preview,true));
 function sync(){
  const localised=copy!==captions840[lang];
  copy=captions840[lang];
  const i=Math.max(0,pageNo);
  if(localised){
   $$('[data-x]').forEach(x=>{
    const v=T[x.dataset.x]??copy[x.dataset.x];
    if(x.dataset.x==='bio1'){
     const [a,b]=v.split('[Before Pixels]'),link=document.createElement('a');
     link.href='https://annademeshko.com/before-pixels/?lang='+(lang==='ru'?'ru':'en');
     link.textContent='Before Pixels';link.target='_blank';link.rel='noopener noreferrer';
     x.replaceChildren(a,link,b)
    }else x.textContent=v
   });
   $('#creatorTitle').textContent=copy.authorName.replace(' ','\n');
   $('#annaThread').setAttribute('aria-label',copy.portraitAlt);
   $('#wordmark').setAttribute('aria-label','840 Hours · '+guide.back);
   for(const el of [langs,key])el.setAttribute('aria-label',copy.language);
   key.querySelector('span').textContent=lang.toUpperCase();key.title=copy.language;
   options.forEach(b=>b.setAttribute('aria-checked',String(b.dataset.locale===lang)));
   for(const el of [listing,$('#bars'),rail])el.setAttribute('aria-label',guide.nav);
   items.forEach((b,j)=>{const small=document.createElement('span');small.textContent='0'+j;small.setAttribute('aria-hidden','true');b.replaceChildren(small,name(j))});
   barButtons.forEach((b,j)=>b.setAttribute('aria-label',name(j+1)));
   if(open&&preview>=0)$('#menuCap').textContent=copy.plates[preview]
  }
  const action=open?copy.close:guide.nav;
  $('#indexLabel').textContent=action;toggle.setAttribute('aria-label',action);
  toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-controls',authorView?'creator':'listing');
  $('#sndLabel').textContent=guide.sound[+live];caption($('#sound'),guide.sound[+live]);
  items.forEach((b,j)=>{b.classList.toggle('here',j===i);b.setAttribute('aria-current',j===i?'page':'false')});
  barButtons.forEach((b,j)=>{b.classList.toggle('selected',j+1===i);b.setAttribute('aria-current',j+1===i?'step':'false')});
  const travel=show.dataset.moving;
  $('#counter').textContent='0'+i;
  $('#previous').textContent=travel!=null?guide.pages[+travel]:guide.pages[i-1]||guide.back;
  $('#nextLabel').textContent=travel!=null?guide.pages[+travel+1]:guide.pages[i+1]||guide.back;
  for(const [id,btn] of [['#prev','#previous'],['#next','#nextLabel']])$(id).setAttribute('aria-label',$(btn).textContent);
  document.title=authorView?copy.authorName+' · 840 Hours':i?name(i)+' · 840 Hours':'840 Hours · '+copy.coverTitle;
  theme()
 }
 function menu(value,focus=true){
  if(open===value)return;
  if(value){reel.lock();area.inert=true;rail.inert=true}
  open=value;show.classList.toggle('open',open);listing.inert=!open;
  document.documentElement.toggleAttribute('data-gallery',open);
  if(open){
   listing.scrollTop=0;thumbnail(Math.max(0,pageNo),true);
   if(!quiet.matches)items.forEach((b,k)=>{
    b.getAnimations().filter(x=>x instanceof Animation&&!('transitionProperty' in x)).forEach(x=>x.cancel());
    b.animate([{translate:'0 .45em',clipPath:'inset(0 0 100% 0)'},{translate:'0 0',clipPath:'inset(0 0 -12% 0)'}],{duration:480,delay:k*42,easing:'cubic-bezier(.15,.64,.18,1)',fill:'backwards'})
   });
   if(keyboard&&focus)items[Math.max(0,pageNo)].focus({preventScroll:true})
  }else{
   area.inert=false;rail.inert=reel.state.seg===0&&reel.state.p<.123;
   if(keyboard&&focus)toggle.focus({preventScroll:true});
   requestDraw()
  }
  sync()
 }
 function showAuthor(on,direct=false,home=false){
  if(on===authorView)return;
  if(on){
   priorHash=direct?'':location.hash;fromIndex=open&&!direct;
   exitElement=direct?toggle:document.activeElement;
   if(!open)menu(true,false);
   authorView=true;listing.inert=true;show.classList.add('authored');
   author.hidden=false;author.inert=false;author.scrollTop=0;
   weaveCreator();sync();$('#creatorTitle').focus({preventScroll:true});
   if(!quiet.matches){
    author.animate([{opacity:0},{opacity:1}],{duration:370,easing:'ease-out'});
    $('.portraitStudy').animate([{opacity:0,clipPath:'inset(0 0 94% 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:870,easing:'cubic-bezier(.2,.62,.22,1)'});
    $('.artistText').animate([{opacity:0,translate:'0 17px'},{opacity:1,translate:'0 0'}],{duration:640,delay:125,fill:'backwards',easing:'cubic-bezier(.2,.62,.22,1)'})
   }
  }else{
   authorView=false;author.hidden=true;author.inert=true;show.classList.remove('authored');
   if(fromIndex&&!home){listing.inert=false;sync();thumbnail(preview,true)}
   else menu(false);
   if(!home&&keyboard)exitElement?.focus({preventScroll:true})
  }
  if(!direct)hash(on?'author':priorHash)
 }
 function languages(visible,focus=true){
  langs.hidden=!visible;key.setAttribute('aria-expanded',String(visible));
  if(visible){
   if(!quiet.matches)langs.animate([{opacity:0,translate:'0 -6px'},{opacity:1,translate:'0 0'}],{duration:270,easing:'cubic-bezier(.16,.76,.17,1)'});
   if(keyboard)options.find(o=>o.dataset.locale===lang)?.focus({preventScroll:true})
  }else if(focus&&keyboard)key.focus({preventScroll:true})
 }
 function close(direct=false){
  languages(false,false);if(authorView)showAuthor(false,direct,true);else menu(false,false)
 }
 function sources(){revealImages(notes);notes.showModal();notes.scrollTop=0;notes.querySelector('article').scrollTop=0}
 $('#creditsBtn').onclick=sources;
 document.addEventListener('pointerdown',()=>{keyboard=false},true);
 $$('[data-artist]').forEach(b=>b.onclick=()=>showAuthor(true));
 $('#returnExhibit').onclick=()=>showAuthor(false,false,true);
 toggle.onclick=()=>authorView?showAuthor(false):menu(!open);
 $$('[data-go]').forEach(b=>b.onclick=()=>{const i=+b.dataset.go;
  if(b.parentElement===contents&&reel.state.room===i&&reel.state.seg===-1){close();if(keyboard)toggle.focus({preventScroll:true});return}
  goPage(i,!(i===5&&reel.state.room===4||i===4&&reel.state.room===5||i===5&&reel.state.room===6||i===6&&reel.state.room===5));if(keyboard)toggle.focus({preventScroll:true})
 });
 key.onclick=()=>languages(langs.hidden);
 key.onkeydown=e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();e.stopPropagation();languages(true)}};
 options.forEach(o=>o.onclick=()=>{
  const l=o.dataset.locale;languages(false);
  if(lang!==l){
   try{const u=new URL(location.href);u.searchParams.set('lang',l);history.replaceState(null,'',u)}catch{}
   choose(l);
   if(!quiet.matches)key.firstElementChild.animate([{opacity:0},{opacity:1}],{duration:240})
  }
 });
 langs.onkeydown=e=>{
  const i=options.indexOf(document.activeElement);
  const j=({ArrowDown:i+1,ArrowUp:i-1,Home:0,End:options.length-1})[e.key];
  if(j!=null){e.preventDefault();e.stopPropagation();options[(j+options.length)%options.length].focus()}
  if(e.key==='Tab')languages(false,false)
 };
 for(const ev of ['pointerdown','focusin'])document.addEventListener(ev,e=>{
  if(!langs.hidden&&!e.target.closest('.langsWrap'))languages(false,false)
 },true);
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||$('dialog[open]'))return;
  keyboard=true;
  if(!langs.hidden){
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();languages(false)}
   return
  }
  if(!open)return;
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();if(authorView)showAuthor(false);else menu(false);return}
  if(!authorView&&['ArrowUp','ArrowDown','Home','End'].includes(e.key)){
   const i=items.indexOf(document.activeElement);
   const j=e.key==='Home'?0:e.key==='End'?items.length-1:i<0?Math.max(0,pageNo):(i+(e.key==='ArrowDown'?1:items.length-1))%items.length;
   e.preventDefault();items[j].focus()
  }
  if(e.key==='Tab'){
   const tabbable=[...show.querySelectorAll('button,a[href]')].filter(b=>b.tabIndex>=0&&!b.closest('[inert]')&&b.getClientRects().length);
   const start=tabbable[0],end=tabbable.at(-1);
   if(e.shiftKey&&document.activeElement===start||!e.shiftKey&&document.activeElement===end){e.preventDefault();(e.shiftKey?end:start).focus()}
  }
 },true);
 return {sync,close,sources,showAuthor,theme,get open(){return open},get author(){return authorView}}
}
