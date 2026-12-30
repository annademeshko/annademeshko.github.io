'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b)), smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
// Keep one asset size across rotation. The zoom dialog always uses the source photograph.
const pocket=matchMedia('(max-width:760px), (pointer:coarse) and (max-width:1100px)').matches;
const asset=name=>pocket?'mobile/'+name.replace(/\.jpg$/,'.webp'):'assets/'+name;
function revealImages(group){
 for(const im of group.querySelectorAll('img[data-src]:not([src])')){
  const src=im.dataset.src;
  const local=pocket&&!src.endsWith('loom-menu.jpg')&&src!=='assets/cover.jpg';
  im.loading='eager';im.decoding='async';
  im.onload=()=>{if(group===room||group===obj)requestDraw()};
  if(local)im.onerror=()=>{im.onerror=null;im.src=src};
  im.src=local?asset(src.slice(7)):src
 }
}
const quiet=matchMedia('(prefers-reduced-motion: reduce)'),url=new URL(location.href);
let lang=Object.hasOwn(words,url.searchParams.get('lang'))?url.searchParams.get('lang'):'en',T=words[lang];
const story=$('#story'),kilim=$('#kilim'),room=$('#room'),obj=$('#object'),stage=$('.stage'),bar=$('#show'),intro=$('.opening'),cover=$('#cover'),cloth=$('#cloth'),rail=$('#pathbar');
let workshop=null,viewer=null,position=0,prev=-10,ticking=false,span=1,ac,live=false;
const bookText={
 en:{pages:['Cover','Loom','Thread','Pattern','Kilim','At home','Details','History'],nav:'Index',sound:['Sound off','Sound on'],back:'Start',pause:'Pause',play:'Play',again:'Replay',parts:'Parts of the loom',move:'Drag to rotate',tour:['Follow a thread','Watch the weft','See the comb','See the roller','Return to the loom'],picks:'One pass',pace:'Time-lapse',slow:'Slow down',sample:'Study',start:'Watch the weaving'},
 ru:{pages:['Начало','Станок','Нить','Узор','Килим','Дома','Об изделии','История'],nav:'Главы',sound:['Звук выкл.','Звук вкл.'],back:'В начало',pause:'Пауза',play:'Смотреть',again:'Повторить',parts:'Детали станка',move:'Потяни, чтобы повернуть',tour:['Проследить путь нити','Как проходит уток','Как работает гребень','Как движется вал','Вернуться к станку'],picks:'Один проход',pace:'Ускорить',slow:'Замедлить',sample:'Разбор',start:'Как ткут килим'},
 sr:{pages:['Početak','Razboj','Nit','Šara','Ćilim','Kod kuće','O ćilimu','Istorija'],nav:'Poglavlja',sound:['Bez zvuka','Sa zvukom'],back:'Na početak',pause:'Pauza',play:'Pokreni',again:'Ponovi',parts:'Delovi razboja',move:'Prevuci za okretanje',tour:['Prati nit','Prati potku','Kako radi tupica','Kako radi valjak','Vrati se na razboj'],picks:'Jedan prolaz',pace:'Ubrzaj',slow:'Uspori',sample:'Detalj',start:'Pogledaj tkanje'}
};
const leaves=[$('#entry'),$('#apparatus'),$('#threads'),$('#ornament'),kilim,room,obj,$('#chronicle')];
const slugs=['start','loom','threads','ornament','kilim','room','object','history'];
let guide=bookText[lang],pageNo=-1;
function caption(x,t){x.setAttribute('aria-label',t);x.title=t}
function updateBar(){
 $('.views').setAttribute('aria-label',guide.parts);
 catalogue.sync()
}
function choose(l){
 writeHistory(l);
 lang=l;T=words[l];guide=bookText[l];document.documentElement.lang=l==='sr'?'sr-Latn':l;
 $$('[data-i]').forEach(x=>{x.innerHTML=T[x.dataset.i]||''});
 $$('[data-title]').forEach(x=>{x.title=T[x.dataset.title];x.setAttribute('aria-label',x.title)});
 $('#msg').setAttribute('aria-label',T.message);
 $('#apparatus').setAttribute('aria-label',T.loomTitle);
 $('#fibre').setAttribute('aria-label',T.pass.replace(/<[^>]+>/g,''));
 $('#seek0').setAttribute('aria-label',T.pass.replace(/<[^>]+>/g,''));
 $('#seek1').setAttribute('aria-label',T.memory.replace(/<[^>]+>/g,''));
 updateBar();
 $('#inquiry').href=l==='en'?'https://kilim.rs/en/product/chests-ladys-heart-tables-and-bombs-2021/':'https://kilim.rs/proizvod/kuveri-damsko-srce-sovre-i-bombe-2021/';
 $('#sources a').href=$('#inquiry').href;
 if(viewer)viewer.setLang();if(workshop)workshop.translate();refresh();requestAnimationFrame(()=>reel.resize());
}
function addressPage(i){
 if(catalogue.author||location.protocol==='file:'&&!location.hash)return;
 try{const u=new URL(location.href);u.searchParams.delete('view');const detail=i===1?Number($('[data-camera][aria-pressed="true"]')?.dataset.camera):0;u.hash=detail?['','warp','weft','comb','roller'][detail]:i?slugs[i]:'';history.replaceState(null,'',u)}catch{}
}
// On request, let the last object become the cover. This is a return
// action, not an extra scroll stop. A new gesture immediately takes over.
let homecoming=null;
function finishHome(){
 if(!homecoming)return;
 cancelAnimationFrame(homecoming.id);
 homecoming=null;viewer?.dock(false);root.removeAttribute('data-homecoming');
 entry.style.removeProperty('--revealed');entry.style.removeProperty('--paint');
 obj.style.removeProperty('--retire');obj.style.removeProperty('--swap');
 window.unfoldCover?.(null);rail.style.opacity=1;
 rooms[6].style.cssText='';rooms[6].classList.remove('isHere');rooms[6].inert=true;
 rooms[0].inert=catalogue.open;
}
function returnHome(){
 const holder=$('#object .portrait'),panel=rooms[6],first=rooms[0];
 const b=holder.getBoundingClientRect(),scroll=panel.scrollTop,H=innerHeight;
 if(quiet.matches||!window.unfoldCover||!holder.classList.contains('onWall')||b.bottom<0||b.top>=H||homecoming){
  finishHome();reel.go(0,true);return
 }
 const box={cx:(b.left+b.width/2)/H,cy:1-(b.top+b.height/2)/H,scale:Math.min(b.width/1.49,b.height/2.54)/H};
 // The real surface stays visible underneath until the meshes coincide.
 reel.go(0,true);viewer.dock(true);
 root.setAttribute('data-homecoming','');
 panel.classList.add('isHere');panel.scrollTop=scroll;panel.inert=first.inert=true;
 homecoming={id:0,width:innerWidth};
 if(live)score.resolve();
 const epoch=performance.now();
 function travel(ms){
  if(!homecoming)return;
  const t=clamp((ms-epoch)/1720);
  entry.style.setProperty('--paint',smooth(.106,.164,t));
  entry.style.setProperty('--revealed',smooth(.545,.939,t));
  obj.style.setProperty('--retire',1-smooth(.002,.234,t));obj.style.setProperty('--swap',1-smooth(.16,.19,t));
  window.unfoldCover(box,clamp((t-.19)/.81));
  if(t===1){finishHome();return}
  homecoming.id=requestAnimationFrame(travel)
 }
 travel(epoch)
}
function interruptHome(){if(homecoming)finishHome()}
for(const event of ['wheel','touchstart','hashchange'])window.addEventListener(event,interruptHome,{passive:true});
document.addEventListener('keydown',interruptHome,true);
document.addEventListener('pointerdown',interruptHome,true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)interruptHome()});
quiet.addEventListener('change',interruptHome);
function goPage(i,immediate=false){
 catalogue.close();
 if(document.activeElement.closest?.('.leafFrame'))document.activeElement.blur();
 if(i===0&&reel.state.room===7&&reel.state.seg<0){
  reel.go(0,true);
  if(!quiet.matches)rooms[0].animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'});
  if(live)score.resolve();return
 }
 if(i===0&&reel.state.room===6&&reel.state.seg<0){returnHome();return}
 reel.go(i,immediate===true)
}
$('#openHistory').onclick=()=>{$('#about').close();goPage(7,true)};
$('#prev').onclick=()=>reel.advance(-1);
$('#next').onclick=()=>{if(reel.state.seg<0&&pageNo===7)goPage(0,'index');else reel.advance(1)};
$$('button[data-page]').forEach(x=>x.onclick=()=>goPage(+x.dataset.page));
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();goPage(Math.max(0,slugs.indexOf(a.hash.slice(1))),'index')}));

document.addEventListener('keydown',e=>{
 if(catalogue.open||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.target.closest('input,textarea,select,video,[role="slider"],[contenteditable]')||$('dialog[open]'))return;
 if(e.key==='Escape'){
  if(millNode.classList.contains('focus'))workshop.detail(0);
  else if(reel.state.seg>=0)goPage(reel.state.room);
  return
 }
 if(!$('#languages').hidden||!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
 e.preventDefault();if(e.repeat)return;
 if(e.key==='Home'||e.key==='End')goPage(e.key==='Home'?0:7);
 else if(e.key==='ArrowRight'&&pageNo===7&&reel.state.seg<0)goPage(0);
 else reel.advance(e.key==='ArrowRight'?1:-1)
});
$$('dialog').forEach(d=>{d.querySelector('[data-close]').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d&&d.id!=='study'){let b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}})});
const draft=$('#msg'),drafts={};function updateLetter(){drafts[lang]=draft.value;$('#mail').href='mailto:hello@kilim.rs?subject='+encodeURIComponent('Pirotski ćilim • Kuveri, Damsko srce, sovre i bombe (2021)')+'&body='+encodeURIComponent(draft.value);$('#copy').textContent=T.copy}
$('#write').onclick=()=>{draft.value=drafts[lang]??T.letter;updateLetter();$('#letter').showModal()};draft.oninput=updateLetter;
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(draft.value)}catch{draft.select();if(!document.execCommand('copy'))return}$('#copy').textContent=T.copied};
$$('[data-light]').forEach(b=>b.onclick=()=>{room.classList.toggle('dusk',b.dataset.light==='1');bar.classList.toggle('evening',room.classList.contains('dusk'));catalogue.theme();$$('[data-light]').forEach(x=>x.setAttribute('aria-pressed',x===b));});
// Field recordings are triggered by the gestures visible on screen.
// The strings answer the shapes: a return, nested steps and a pair.
// Original chamber miniature in seven. The same clock continues under
// every room, including a reverse scrub. The three accents span 2 + 2 + 3.
function threadMusic(c,bus,string){
 const sum=c.createGain(),veil=c.createGain(),roomTone=c.createGain(),amb=c.createGain();
 const voices=Array.from({length:5},()=>c.createGain());
 const shapes=[
 //  lower strings, answering plucks, pipe, bow, high strings
  [.83,.38,.72,.69,.15], [.93,.91,.32,.38,.09], [.49,.69,.49,.42,.76],
  [.71,.71,.94,.46,.54], [.60,.31,.83,.68,.49], [.61,.33,.32,.91,.16],
  [.78,.12,.55,.69,.18]
 ];
 const darkHouse=[.48,.13,.19,1,.08];
 const tune=(p,to,time)=>p.setTargetAtTime(to,c.currentTime,time);
 const rate=24000,tau=2*Math.PI,Hz=n=>440*Math.pow(2,(n-69)/12);
 const filter=(type,hz,q=.55)=>{
  const node=c.createBiquadFilter();node.type=type;node.frequency.value=hz;node.Q.value=q;return node
 };
 const warmth=filter('lowpass',3720),body=filter('highpass',58);
 sum.connect(body);body.connect(warmth);warmth.connect(veil);veil.connect(roomTone);
 roomTone.gain.value=.93;veil.gain.value=0;roomTone.connect(bus);
 // Sparse stereo reflections only when an instrument is sounding.
 for(const [s,position,gain] of [[.078,.53,.19],[.123,-.72,.17],[.204,.36,.15],[.358,-.20,.109],[.564,.54,.08]]){
  const d=c.createDelay(.7),lp=filter('lowpass',2920-1150*s),p=c.createStereoPanner(),tap=c.createGain(),feedback=c.createGain();
  d.delayTime.value=s;p.pan.value=position;tap.gain.value=gain;feedback.gain.value=.39;
  amb.connect(d);d.connect(lp);lp.connect(tap);tap.connect(p);p.connect(sum);lp.connect(feedback);feedback.connect(d)
 }
 voices.forEach((v,i)=>{
  const w=c.createGain();w.gain.value=[.49,.62,1,.78,.85][i];v.connect(sum);v.connect(w);w.connect(amb)
 });
 // Fingered wooden pipe. A lip transient, finger lift, very small changes
 // in pressure and pitch at the start and end of each breath.
 const cache=new Map();
 function tone(kind,n,dur,grace){
  const key=[kind,n,dur,grace].join(':');
  if(cache.has(key))return cache.get(key);
  const isPipe=kind===2,len=Math.ceil(rate*dur),b=c.createBuffer(1,len,rate);
  const a=b.getChannelData(0),f=Hz(n),speed=5.01+.23*Math.sin(n);
  let ph=0,air=0,air2=0,seed=3207+n*141;
  const attack=isPipe?Math.min(.086,dur*.23):.62,tail=isPipe?Math.min(.215,dur*.32):.88;
  for(let i=0;i<len;i++){
   const t=i/rate,end=dur-t,gate=smooth(0,attack,t)*smooth(0,tail,end);
   const wobble=Math.sin(tau*(speed*t+Math.sin(7*t+n)*.043)+.5*n);
   if(isPipe){
    const lift=grace*(1-smooth(.043,.079,t));
    const cents=lift-.31*Math.exp(-42*t)-.17*(1-smooth(0,.15,end))+.054*wobble*smooth(.17,.55,t)+.028*Math.sin(10.3*t);
    ph+=tau*f/rate*(1+cents*.05776);
    const x=Math.sin(ph),y=Math.cos(ph),harm=x*y*2;
    seed=Math.imul(seed,1664525)+1013904223>>>0;
    air+=.31*(seed/2147483648-1-air);air2+=.12*(air-air2);
    const edge=(.057+.094*(1-smooth(.01,.14,t)))*(air-air2);
    const voice=x+(.229+.053*wobble)*harm+.122*x*(3-4*x*x)+.049*(2*harm*(1-2*x*x))+.026*Math.sin(5*ph-.4);
    a[i]=gate*(.77+.029*wobble+.08*Math.sin(3.2*t+.45))*(voice+edge)
   }else{
    ph+=tau*f*(1+.0018*wobble+.00097*Math.sin(t*2.7+n))/rate;
    const x=Math.sin(ph),y=Math.cos(ph);
    const voice=x+.26*Math.sin(ph*1.0037+.72)+.37*x*y+.146*Math.sin(3*ph+.2)+.066*Math.cos(4*ph+.5)+.055*Math.sin(5*ph+t*.82);
    a[i]=gate*(.55+.04*Math.sin(t*3.65))*voice
   }
  }
  if(cache.size>42)cache.delete(cache.keys().next().value);
  cache.set(key,b);return b
 }
 const eighth=60/148,bar=eighth*7;
 const ground=[38,38,41,36,43,41,36,38,38,45,43,38,41,36,43,38];
 const reply=[57,53,60,55,62,57,55,57,53,60,62,57,60,55,58,57];
 const melody=[
  [[.95,69,1.92,0],[3,67,.94,0],[4,65,2.77,2]],
  [[.03,64,1.68,0],[2,62,3.8,2]],
  [],[[1.98,60,1.2,0],[3.3,62,.7,0],[4,64,2.1,1]],
  [[0,67,3.18,2],[4.13,65,1.58,0],[5.77,64,1.18,0]],
  [[0,65,4.52,-1]],[],
  [[1,69,1.1,0],[2.16,65,1.67,0],[4.03,62,2.34,2]],
  [],[[.47,64,1.38,0],[2,69,2.35,-2],[4.29,72,1.05,0],[5.39,69,1.2,0]],
  [[0,67,3.38,2],[4,62,2.23,0]],
  [],[[1.97,65,1.1,0],[3.14,64,.78,0],[4.01,60,1.78,2]],
  [[0,62,1.65,0],[2,64,2.93,1]],
  [[.49,67,1.41,0],[2.02,65,1.96,2],[4,64,2.72,0]],
  [[0,62,5.33,2]]
 ];
 let clock=0,barNo=0,timer,on=false,chapter=-1,previousMode='',dusk=false;
 const notes=new Set();
 function write(i,n,at,level,side,dur=0,turn=0){
  if(at<c.currentTime-.07)return;
  const src=c.createBufferSource(),g=c.createGain(),p=c.createStereoPanner();
  src.buffer=dur?tone(i,n,dur*eighth,turn):string(n);
  p.pan.value=side;g.gain.value=level;
  src.connect(g);g.connect(p);p.connect(voices[i]);
  src.onended=()=>{notes.delete(src);src.disconnect();g.disconnect();p.disconnect()};
  notes.add(src);src.start(Math.max(c.currentTime+.004,at))
 }
 function orchestrate(k,start){
  const j=k%16,cycle=Math.floor(k/16),root=ground[j],answer=reply[j];
  const touch=Math.sin(k*2.04),at=beat=>start+beat*eighth;
  const mode=(cycle+j)%4;
  write(0,root,at(0),.141+.008*touch,-.21);
  write(0,root+12,at(.078),.066,.16);
  if(j!==7&&j!==15)write(1,answer,at(2.02+.025*touch),.096,.36);
  if(mode!==2)write(1,root+19,at(4.02),.085,-.33);
  if(mode===0||mode===2)write(4,answer+12,at(4.14),.078,.25);
  if(mode===0)write(4,root+24,at(6.09),.055,-.25);
  if(j%2===0)write(3,j===4||j===10?43:38,start,.083,.05,15.8);
  if(j%4===1)write(3,45,start+.09,.046,.36,9.5);
  const line=melody[j];
  if(!(cycle%2===1&&j%3===0))for(const [beat,n,d,turn] of line){
   write(2,n,at(beat)+.009*touch,(n>68?.036:.041)*(d<1.3?.89:1),-.11+.065*touch,d,turn)
  }
  if(cycle%2===1&&!line.length&&j===6)write(2,67,at(2),.034,.09,3.16,2)
 }
 function update(pos,force=false){
  const s=Math.min(6,pos.seg<0?pos.room:pos.seg+smooth(.058,.962,pos.p));
  const night=room.classList.contains('dusk');
  const mode=catalogue.open?'menu':$('dialog[open]')?'read':'play';
  if(force||mode!==previousMode){
   tune(roomTone.gain,mode==='menu'?.37:mode==='read'?.30:.91,.21);
   previousMode=mode
  }
  if(!force&&Math.abs(chapter-s)<.008&&night===dusk)return;
  const a=Math.floor(s),b=Math.min(6,a+1),f=s-a;
  const left=a===5&&night?darkHouse:shapes[a],right=b===5&&night?darkHouse:shapes[b];
  for(let i=0;i<voices.length;i++){
   const v=left[i]*(1-f)+right[i]*f;
   if(force&&!on)voices[i].gain.value=v;
   else tune(voices[i].gain,v,.43)
  }
  const warmthAt=night?1820:2780;
  tune(warmth.frequency,3700+(warmthAt-3700)*Math.max(0,1-Math.abs(5-s)),.37);
  chapter=s;dusk=night
 }
 function play(){
  if(!on)return;
  update(reel.state);
  if(clock<c.currentTime-.15)clock=c.currentTime+.05;
  if(clock<c.currentTime+.57){orchestrate(barNo++,clock);clock+=bar}
 }
 function toggle(active){
  if(on===active)return;
  clearInterval(timer);veil.gain.cancelScheduledValues(c.currentTime);
  if(active){
   update(reel.state,true);on=true;clock=c.currentTime+.16;
   veil.gain.setTargetAtTime(1,c.currentTime,.37);
   play();timer=setInterval(play,135)
  }else{
   on=false;tune(veil.gain,0,.022);
   for(const v of notes)v.stop(c.currentTime+.12)
  }
 }
 return {toggle,update}
}
function acousticRoom(c){
 const bus=c.createGain(),send=c.createGain(),out=c.createGain(),guard=c.createDynamicsCompressor();
 guard.threshold.value=-12;guard.knee.value=9;guard.ratio.value=3.5;guard.attack.value=.004;guard.release.value=.19;
 const low=c.createBiquadFilter();low.type='highpass';low.frequency.value=43;low.Q.value=.58;
 bus.connect(low);low.connect(guard);guard.connect(out);out.connect(c.destination);out.gain.value=0;
 const pan=(node,x,to=bus)=>{const a=c.createStereoPanner();a.pan.value=x;node.connect(a);a.connect(to);return a};
 const gain=(v)=>{const a=c.createGain();a.gain.value=v;return a};
 // Short, dark wooden reflections. No continuous sources or noise floor.
 for(const [ms,side,mix] of [[37,-.76,.18],[56,.62,.155],[91,-.36,.108],[138,.59,.071],[233,-.49,.048]]){
  const tap=c.createDelay(.3),wall=c.createBiquadFilter(),loss=gain(.40),roomGain=gain(mix);
  tap.delayTime.value=ms*.001;wall.type='lowpass';wall.frequency.value=3550-7*ms;wall.Q.value=.27;
  send.connect(tap);tap.connect(wall);wall.connect(loss);loss.connect(tap);wall.connect(roomGain);pan(roomGain,side)
 }
 const clips={},pitches=new Map(),voices=new Set(),recent=new Map();
 for(const [name,data] of Object.entries(typeof loomCuts==='undefined'?{}:loomCuts)){
  const s=atob(data),n=s.length>>1,b=c.createBuffer(1,n,24000),a=b.getChannelData(0);
  for(let i=0,j=0;i<n;i++,j+=2)a[i]=((s.charCodeAt(j)|s.charCodeAt(j+1)<<8)<<16>>16)/32768;
  clips[name]=b
 }
 let paused=true,prior,offTask,stroke=0;
 function allow(key,span){
  const t=c.currentTime;
  if(t-(recent.get(key)??-10)<span)return false;
  recent.set(key,t);return true
 }
 function play(b,amp,x=0,rate=1,at=0,wet=.12,group='',to=x){
  if(!b||paused||!live||document.hidden)return;
  const start=c.currentTime+.006+at,src=c.createBufferSource(),g=gain(amp);
  src.buffer=b;src.playbackRate.value=rate;src.connect(g);
  const p=pan(g,x);
  if(to!==x){p.pan.setValueAtTime(x,start);p.pan.linearRampToValueAtTime(to,start+b.duration*.86/rate)}
  const w=gain(wet);p.connect(w);w.connect(send);
  const v={src,g,start,group};voices.add(v);
  src.onended=()=>{voices.delete(v);src.disconnect();g.disconnect();p.disconnect();w.disconnect()};
  src.start(start)
 }
 function release(group){
  const t=c.currentTime;
  for(const v of voices)if(!group||v.group===group){
   const f=v.g.gain;f.cancelScheduledValues(t);f.setTargetAtTime(0,t,.038);
   v.src.stop(v.start>t?t+.001:t+.19)
  }
 }
 // Two courses, a slightly stiff string, and a short soundboard response.
 // Build each note only once. The bridge attenuates upper partials faster.
 function string(key){
  if(pitches.has(key))return pitches.get(key);
  const hz=440*2**((key-69)/12),sr=24000;
  const b=c.createBuffer(1,Math.floor(sr*(2.94-hz*.00072)),sr),data=b.getChannelData(0),N=data.length;
  const mode=(freq,amp,decay,phase,attack)=>{
   const w=2*Math.PI*freq/sr,r=Math.exp(-decay/sr),q=2*Math.cos(w)*r,k=r*r;
   const limit=Math.min(N,Math.ceil(sr*8.6/decay)),rise=Math.round(sr*attack);
   let a=amp*Math.sin(phase-w)/r,d=amp*Math.sin(phase);
   for(let i=0;i<limit;i++){
    data[i]+=i<rise?d*i/rise:d;
    const z=q*d-k*a;a=d;d=z
   }
  };
  for(let i=1;i<=13;i++){
   const part=hz*i*Math.sqrt(1+.000104*i*i);
   const v=Math.sin((.172+.015*Math.sin(key))*Math.PI*i)*Math.exp(-.042*i)/Math.pow(i,1.22);
   const loss=1.39+hz*.00086+i**1.6*.59;
   mode(part,v,loss,.23*i,.0041/(1+.11*i));
   if(i<6)mode(part*1.0039,v*.393,loss*.88,.48*i+.85,.010)
  }
  for(const [f,v,dec] of [[111,.103,28],[207,.181,39],[385,.092,34],[527,.079,41],[969,.082,65],[1377,.068,105],[2431,.042,153]])mode(f,v,dec,f*.02,.002);
  let mx=0;
  for(let i=0;i<N;i++)mx=Math.max(mx,Math.abs(data[i]));
  for(let i=0;i<N;i++)data[i]*=.87/mx*Math.min(1,(N-i)/1050);
  pitches.set(key,b);return b
 }
 function pluck(key,vol,x=0,delay=0,group='string'){
  play(string(key),vol,x,1,delay,.94,group)
 }
 const music=threadMusic(c,bus,string);
 // Each contour follows a feature of the textile.
 const figures=[
  [[0,50,.92,-.34],[.106,57,.56,-.1],[.416,65,.61,.23],[.81,57,.41,.07],[1.04,50,.61,-.3]],
  [[0,53,.85,-.32],[.122,57,.62,-.16],[.394,62,.76,.04],[.804,69,.42,.29],[.966,65,.46,.13],[1.254,62,.26,-.04]],
  [[0,45,.74,-.25],[.039,60,.48,-.15],[.45,53,.65,.25],[.482,65,.5,.14],[.923,62,.43,0]],
  [[0,50,.9,-.24],[.085,57,.69,.08],[.425,64,.55,.31],[.92,62,.59,.02]],
  [[0,45,.69,-.32],[.315,62,.55,.12],[.455,69,.29,.26]],
  [[0,50,.79,-.08],[.15,57,.56,.19],[.59,62,.35,.29]]
 ];
 function figure(n,size=.35){
  release('phrase');
  for(const [,key] of figures[n])string(key);
  for(const [delay,key,vol,x] of figures[n])pluck(key,vol*size,x,delay+.019,'phrase')
 }
 function knock(vol,x,delay=0){
  const j=stroke++%6;
  play(clips.tap,[.38,.27,.39,.33,.23,.36][j]*vol,x,[.89,.72,1.03,.96,.79,.91][j],delay,.26);
  play([clips.oak,clips.touch,clips.rib,clips.oak,clips.rib,clips.touch][j],
   [.191,.186,.115,.201,.132,.179][j]*vol,x,[.69,.67,.59,.78,.70,.87][j],delay+.013,.35)
 }
 function sweep(x,to,amp=.16,speed=1){
  play(clips.sweep,amp,x,speed,0,.13,'cloth',to)
 }
 function pick(row,u,fast,prevRow,prevU){
  if(paused||!live||document.hidden||catalogue.open||$('dialog[open]')||Math.abs(row-prevRow)>2100)return;
  const r=row+u,a=prevRow+prevU;if(r===a)return;
  const across=k=>Math.floor(a-k)!==Math.floor(r-k);
  if(fast){
   if(row===prevRow)return;
   if(Math.floor(row/1024)!==Math.floor(prevRow/1024)&&allow('beam',1.25))play(clips.ratchet,.23,-.27,.87,0,.26);
   if(allow('rapid',.26+.066*(1-Math.sin(Math.PI*row/6244))))knock(.44,.19*Math.sin(row));
   if(allow('tension',1.64))pluck([50,57,60,65,57,62][Math.floor(row/1050)%6],.115,.14);
   return
  }
  const sign=(row%2?-1:1)*Math.sign(r-a);
  if(across(.79)&&allow('beat',.162))knock(1,sign*.15);
  else if(across(.107)&&allow('yarn',.267)){
   play(clips.slide,.055,-.5*sign,.87,0,.11,'cloth',.5*sign);
   pluck([50,57,53,60,62][row%5],.197,-.32*sign)
  }else if(across(.54)&&allow('pull',.32))pluck(row%2?62:57,.131,.28*sign)
 }
 function motion(v){
  music.update(v);
  const last=prior;prior=v;
  if(paused||!last||document.hidden||catalogue.open||$('dialog[open]'))return;
  const s=v.seg;
  if(s<0){
   if(v.room!==last.room||last.seg>=0||v.p===last.p)return;
   if(v.room===2||v.room===3){
    const tones=v.room===2?[50,57,62,64,57,53,50]:[53,57,62,65,69,65,62,57,53];
    const spot=t=>Math.round(t*(tones.length-1)),now=spot(v.p);
    if(now!==spot(last.p)&&allow('shape',.155))pluck(tones[now],v.room===3?.237:.183,.72*(v.p-.5))
   }
   return
  }
  const a=last.seg===s?last.p:last.room===s?0:last.room===s+1?1:v.p;
  const b=v.p;if(a===b||Math.abs(b-a)>.68)return;
  const dir=b>a?1:-1;
  const cross=(t,hold=.42)=>((a<t&&b>=t)||(a>t&&b<=t))&&allow(s+'-'+t,hold);
  if(s===4){
   if(cross(.266))sweep(-dir*.38,dir*.44,.068,1.05);
   if(cross(.676,.61)){
    if(dir>0){
     play(clips.lay,.479,-.09,.86,0,.4,'cloth',.19);
     play(clips.slide,.057,.32,1.16,.121,.11,'cloth',-.24)
    }else play(clips.sweep,.091,.38,.84,0,.21,'cloth',-.38)
   }
   if(dir>0&&cross(.945,1.5))figure(5,.247);
   return
  }
  if(s===0){
   if(cross(.245))pluck(57,.204,-.33);
   if(cross(.398))pluck(62,.218,.14);
   if(cross(.535))pluck(65,.179,.31);
   if(cross(.736))pluck(50,.279,-.08)
  }
  if(s===1&&cross(.42))pluck(53,.206,.11);
  if(s===2&&cross(.49))pluck(57,.177,-.15);
  if(s===3&&cross(.57))figure(4,.25);
  if(s===5){
   if(cross(.162,.65))sweep(.34*dir,-.22*dir,.068,1.06);
   if(dir>0&&cross(.53))pluck(57,.149,-.13);
   if(dir>0&&cross(.865,1.7))figure(5,.19);
   if(dir<0&&cross(.103,.6))play(clips.lay,.42,.04,.89,0,.32,'cloth')
  }
 }
 function suspend(on){
  paused=on;music.toggle(!on);clearTimeout(offTask);const v=out.gain;v.cancelScheduledValues(c.currentTime);
  if(on){
   v.setTargetAtTime(0,c.currentTime,.015);release();prior=null;
   offTask=setTimeout(()=>{if(paused)c.suspend().catch(()=>{})},215)
  }else{
   prior=reel.state;recent.clear();v.setTargetAtTime(.90,c.currentTime,.008)
  }
 }
 document.addEventListener('visibilitychange',()=>{
  if(!live)return;
  if(document.hidden)suspend(true);
  else c.resume().then(()=>{if(live&&!document.hidden)suspend(false)})
 });
 document.addEventListener('click',e=>{
  if(paused||!live)return;
  const b=e.target.closest('button');
  if(!b)return;
  music.update(reel.state);
  if(b.matches('[data-tab],[data-m],#details,[data-detail]')){
   const n=Number(b.dataset.tab??b.dataset.m??-1);figure(n<0?4:n,.359)
  }else if(b.matches('#flip,#turn')){
   const d=b.getAttribute('aria-pressed')==='true'?-1:1;
   sweep(-.46*d,.42*d,.082,1.23);pluck(57,.176,-.27*d);pluck(62,.143,.29*d,.33)
  }else if(b.matches('[data-camera]')){
   const k=+b.dataset.camera;
   if(k===4)play(clips.ratchet,.34,-.23,.84,.095,.23);
   if(k===1||k===2)pluck(k===1?50:57,.183,k===1?-.22:.22,.09);
   if(k===3)play(clips.touch,.21,.15,.78,.08,.23)
  }else if(b.matches('[data-light]')){
   const eve=b.dataset.light==='1';
   play(clips.tap,.137,.41,1.46,0,.12);pluck(eve?45:57,.199,.1,.036)
  }else if(b.matches('[data-go]')&&b.closest('#listing'))release('phrase')
 });
 $('#study').addEventListener('close',()=>release('phrase'));
 return {motion,pick,suspend,greet:()=>figure(3,.248),resolve:()=>{sweep(-.3,.51,.048,.91);figure(3,.204)}}
}
let score;
$('#sound').onclick=async()=>{
 if(live){live=false;score.suspend(true)}
 else{
  try{
   if(!score){ac??=new(window.AudioContext||window.webkitAudioContext)();score=acousticRoom(ac)}
   live=true;await ac.resume();
   if(live&&!document.hidden){score.suspend(false);score.greet()}
  }catch{live=false}
 }
 $('#sound').setAttribute('aria-pressed',String(live));updateBar()
};
const action=$('#action'),pat=$('#pattern'),ca=action.getContext('2d'),cp=pat.getContext('2d');
// Resolve the image directly into the display's pixel grid. Only frames
// near the current pick are retained at full resolution, including offline.
const shots=[],best=new Image(),bare=new Image(),woven=new Image();
let lastFrame=-1,lastMask=-1,lastNeed=21,lastStory=-1;
function loadImg(im,name){
 if(im.hasAttribute('src'))return;
 im.decoding='async';
 im.onload=()=>{lastFrame=-1;lastMask=-1;requestDraw()};
 if(pocket)im.onerror=()=>{im.onerror=null;im.src='assets/'+name};
 im.src=asset(name)
}
function primeScene(i,s){
 if(s===0||s===1||s<0&&i===1){
  if(!depthTried){depthTried=true;dive=fibreDepth($('#warpDive'))}
  loadImg(best,'close.jpg')
 }
 if(i===2||s===1||s===2)loadImg(best,'close.jpg');
 if(s===2||s===3||i===3||s<0&&i===2){loadImg(bare,'field.jpg');loadImg(woven,'pattern.jpg')}
 if(s>=3&&s<6||i===4||i===5)revealImages(room);
 if(s>=4||i===5||i===6)revealImages(obj)
}
function loaded(im){return !!(im&&im.complete&&im.naturalWidth>0)}
const lookAhead=pocket?3:5,cacheLimit=lookAhead+3;
function stock(n){
 if(n<0||n>47||shots[n])return;
 const im=shots[n]=new Image();im.decoding='async';
 im.onload=()=>{if(shots[n]===im&&Math.abs(n-lastNeed)<2){lastFrame=-1;requestDraw()}};
 im.onerror=()=>{im.onerror=null;im.src='threads/'+String(n+1).padStart(2,'0')+'.jpg'};
 im.src=pocket?'mobile/'+String(n+1).padStart(2,'0')+'.webp':'threads/'+String(n+1).padStart(2,'0')+'.jpg?v=warp'
}
function takeFrame(n){
 if(n!==lastNeed||!shots[n]){
  const dir=n<lastNeed?-1:1;
  lastNeed=n;
  stock(n);stock(n-dir);
  for(let i=1;i<=lookAhead;i++)stock(n+dir*i);
  if(shots.filter(Boolean).length>cacheLimit){
   const cost=i=>(i-n)*dir>=0?Math.abs(i-n):Math.abs(i-n)+lookAhead;
   const keep=shots.map((im,i)=>im?i:-1).filter(i=>i>=0).sort((a,b)=>cost(a)-cost(b));
   for(let i of keep.slice(cacheLimit)){shots[i].onload=null;shots[i].onerror=null;shots[i]=null}
  }
 }
 if(n===21&&loaded(best))return best;
 if(loaded(shots[n]))return shots[n];
 for(let i=1;i<48;i++){
  if(loaded(shots[n-i]))return shots[n-i];
  if(loaded(shots[n+i]))return shots[n+i]
 }
 return best
}
function sizePlate(canvas,ctx){
 const W=Math.max(2,canvas.clientWidth),H=Math.max(2,canvas.clientHeight);
 const ratio=Math.min(Math.max(1.6,devicePixelRatio),pocket?2.25:3,3456/Math.max(W,H),Math.sqrt(7700000/(W*H)));
 const w=Math.round(W*ratio),h=Math.round(H*ratio);
 if(canvas.width!==w||canvas.height!==h){
  canvas.width=w;canvas.height=h;
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  return true
 }return false
}
function project(canvas,ctx,im,zoom=1,x=.5,y=.5){
 if(!loaded(im))return;
 const w=canvas.width,h=canvas.height;
 const scale=Math.max(w/im.naturalWidth,h/im.naturalHeight)*zoom;
 const a=w/scale,b=h/scale;
 ctx.drawImage(im,clamp(x*im.naturalWidth-a*.5,0,Math.max(0,im.naturalWidth-a)),clamp(y*im.naturalHeight-b*.5,0,Math.max(0,im.naturalHeight-b)),a,b,0,0,w,h)
}
// Match the 85 mm camera in the original Blender sequence. For each
// fractional frame, project both exposures to the same plane of warp ends.
// This keeps the cream fibres in register as the red pick passes behind them.
const opticalTrack=[];
function macroEye(f){
 if(opticalTrack[f])return opticalTrack[f];
 const t=f/47,a=smooth(0,1,t),b=smooth(.53,.94,t),V=THREE.Vector3;
 const center=new V(-5.91+9.57*smooth(0,.54,t)-1.29*smooth(.54,1,t),
  3.24+.55*smooth(0,.27,t)-2.67*b+.19*Math.sin(t*9.24),.17+.67*b);
 const span=13.45*Math.pow(47/13.45,a),distance=span*85/36;
 const z=new V(-.43+.61*a,-.248+.12*a,1).normalize();
 const x=new V(0,1,0).cross(z).normalize().applyAxisAngle(z,-.25+.376*a);
 const y=z.clone().cross(x);
 const eye={x,y,z,center,span,distance,origin:center.clone().addScaledVector(z,distance)};
 if(Number.isInteger(f))opticalTrack[f]=eye;
 return eye
}
function reprojection(im,from,to,alpha){
 const w=action.width,h=action.height,unit=1.099*Math.max(w,h*16/9);
 function sample(x,y){
  const ray=from.z.clone().multiplyScalar(-from.distance)
   .addScaledVector(from.x,from.span*x).addScaledVector(from.y,-from.span*y);
  const point=from.origin.clone().addScaledVector(ray,-from.origin.z/ray.z).sub(to.origin);
  const k=unit*85/36/-point.dot(to.z);
  return [point.dot(to.x)*k,-point.dot(to.y)*k]
 }
 const [x,y]=sample(0,0),[a,b]=sample(.25,0),[c,d]=sample(0,.25);
 ca.save();ca.globalAlpha=alpha;
 ca.setTransform((a-x)*4/unit,(b-y)*4/unit,(c-x)*4/unit,(d-y)*4/unit,x+w/2,y+h/2);
 ca.drawImage(im,-unit/2,-unit*9/32,unit,unit*9/16);ca.restore()
}
function thread(f){
 if(sizePlate(action,ca))lastFrame=-1;
 if(lastFrame===f)return;
 lastFrame=f;
 const i=Math.floor(f),shot=takeFrame(i),next=i===20&&loaded(best)?best:shots[i+1];
 if(!loaded(shot))return;
 if(!window.THREE){project(action,ca,shot);return}
 const lens=macroEye(f),blend=smooth(.29,.71,f-i);
 const at=shot===best?21:shots.indexOf(shot);
 if(blend<1||!loaded(next))reprojection(shot,macroEye(Math.abs(at-f)<1.1?at:f),lens,1);
 if(blend>0&&loaded(next))reprojection(next,macroEye(i+1),lens,blend)
}
pat.width=16;pat.height=9;
function surface(full){
 if(!loaded(woven)||!loaded(bare))return;
 const desired=Math.min(woven.naturalWidth,Math.max(2048,16*Math.ceil(Math.max(pat.clientWidth,pat.clientHeight*16/9)*Math.max(1.5,devicePixelRatio)/16)));
 if(pat.width!==desired){pat.width=desired;pat.height=Math.round(desired*9/16);cp.imageSmoothingQuality='high';lastMask=-1}
 const w=pat.width,h=pat.height;
 if(Math.abs(full-lastMask)<.00025)return;lastMask=full;
 if(full===1){cp.drawImage(woven,0,0,w,h);return}
 cp.drawImage(bare,0,0,w,h);if(full===0)return;
 cp.save();cp.beginPath();cp.moveTo(0,h);let x=0;
 // Teeth are grouped by colour return. Each block advances in short, staggered picks.
 for(let i=0;x<w;i++){
  const r=Math.sin(i*12.98);
  const a=.06*Math.cos(i*.72)+.058*Math.sin(i*.33)+.037*r;
  const y=Math.round(h*clamp(1-full-(a+.009*Math.sin(full*116+i*.71))*smooth(0,.145,full)*(1-smooth(.83,1,full)))*.5)*2;
  cp.lineTo(x,y);x+=Math.round((23+12*Math.sin(i*173.6)+14*r*r)*w/1400);cp.lineTo(x,y)
 }
 cp.lineTo(w,h);cp.closePath();cp.clip();cp.drawImage(woven,0,0,w,h);cp.restore()
}
// The same distance drives the image, the control and the accessible value.
function study(i,p){
 const s=$('#seek'+i),max=i?100:47;
 s.value=p*max;s.style.setProperty('--pos',p*100+'%');
 s.setAttribute('aria-valuetext',Math.round(p*100)+'%');
 if(i)surface(p);else thread(p*47)
}
for(let i=0;i<2;i++){
 const s=$('#seek'+i);
 s.oninput=()=>reel.seek(i+2,+s.value/(i?100:47))
}
document.addEventListener('visibilitychange',requestDraw);
$$('dialog').forEach(d=>d.addEventListener('close',requestDraw));
const entry=$('#entry'),millNode=$('#apparatus'),lensImage=$('#fibreGate'),lensPaint=lensImage.getContext('2d');
const meter=$('#flightMeter'),label=$('#flightLabel'),root=document.documentElement;
const rooms=leaves.map((leaf,i)=>{
 const sheet=document.createElement('div');sheet.className='leafFrame';leaf.before(sheet);sheet.append(leaf);

 return sheet
});
const stageNames={
 ru:['Волокна шерсти','Между нитями','Основа и уток','Орнамент','Килим в доме','Об изделии','Ткачихи Пирота'],
 en:['Wool fibres','Between the threads','Warp and weft','The pattern','The kilim at home','Details','Pirot’s weavers'],
 sr:['Vlakna vune','Između niti','Osnova i potka','Šara','Ćilim u domu','O ćilimu','Pirotske ćilimarke']
};
let dive,depthTried=false,sceneKey='',pendingScroll=0,readyToWrite=false;
const reel=createReel({rooms,render:renderStory,reduce:quiet});
const catalogue=createCatalogue();
function mark(i,dark){
 if(pageNo!==i){
  pageNo=i;root.dataset.page=bar.dataset.hall=i;
  bar.classList.toggle('mill',i===1);updateBar()
 }
 if(bar.classList.contains('dark')!==dark){
  bar.classList.toggle('dark',dark);rail.classList.toggle('onDark',dark);
  catalogue.theme()
 }
 bar.classList.toggle('atCover',!dark&&i===0);
}
function showFrames(a,b=-1){
 for(let i=0;i<rooms.length;i++){
  const r=rooms[i],shown=i===a||i===b;
  r.inert=!shown||b>=0;r.classList.toggle('isHere',shown);
  r.style.cssText='';
 }
}
function setMeter(seg){
 meter.hidden=seg<0;meter.setAttribute('aria-hidden',String(seg<0));
 if(seg>=0){
  meter.setAttribute('role','slider');meter.tabIndex=0;
  meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax','100')
 }else{meter.tabIndex=-1;meter.removeAttribute('role')}
}
function scrub(e){
 const s=reel.state.seg;if(s<0)return;
 const r=meter.getBoundingClientRect();
 reel.seekBetween(s,clamp((e.clientX-r.left)/r.width,.001,.999))
}
let scrubStart=null;
meter.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 scrubStart={x:e.clientX,y:e.clientY,id:e.pointerId,drag:e.pointerType==='mouse'};
 meter.setPointerCapture(e.pointerId);if(scrubStart.drag)scrub(e)
};
meter.onpointermove=e=>{
 const g=scrubStart;if(g?.id!==e.pointerId)return;
 if(!g.drag){
  const x=Math.abs(e.clientX-g.x),y=Math.abs(e.clientY-g.y);
  if(Math.max(x,y)<7)return;
  if(x<=y){scrubStart=null;return}
  g.drag=true
 }
 scrub(e)
};
meter.onpointerup=e=>{
 const g=scrubStart;scrubStart=null;
 if(g?.id===e.pointerId&&(g.drag||Math.hypot(e.clientX-g.x,e.clientY-g.y)<7))scrub(e)
};
meter.onpointercancel=meter.onlostpointercapture=()=>{scrubStart=null};
meter.onkeydown=e=>{
 const s=reel.state.seg;if(s<0)return;
 if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'].includes(e.key)){
  e.preventDefault();
  reel.seekBetween(s,e.key==='Home'?0:e.key==='End'?1:reel.state.p+(['ArrowRight','ArrowUp'].includes(e.key)?.025:-.025))
 }
};
function coverPose(p){
 const home=smooth(.008,.127,p);
 entry.style.setProperty('--letter',1-home);
 intro.style.opacity=1-home;intro.style.transform='translateY('+(-50-14*home)+'%)';
 if(window.aimCover)aimCover(clamp(p/.356));
 entry.style.setProperty('--zoom',1+smooth(0,.35,p)*7);
 lensImage.style.opacity=loaded(best)?smooth(dive?.358:.25,dive?.455:.39,p):0;
 if(p>(dive?.349:.246)&&p<.80){
  const up=smooth(.53,.755,p);
  sizePlate(lensImage,lensPaint);
  // Retreat along a vertical end to the bare section above the last pick.
  const scale=1.22+1.05*(1-smooth(.39,.634,p))+1.62*up;
  project(lensImage,lensPaint,best,scale,.476+.034*up,.48-.335*up)
 }
}
function pose(s,p,i,mount){
 const a=rooms[s],b=rooms[s+1];
 if(mount){
  root.dataset.moving=bar.dataset.moving=s;showFrames(s,s+1);setMeter(s);rail.hidden=false;
  if(s===0)a.style.zIndex=2;
  if(s===1){b.style.zIndex=2;stock(0);stock(1)}
  if(s>1)workshop?.see(false,1,0,false,1)
 }
 const carrying=s===4&&!quiet.matches&&viewer?.canLand();
 const lifting=s===5&&!quiet.matches&&viewer?.canLand();
 if(s===5){
  root.toggleAttribute('data-lifting',!!lifting);
  if(!lifting){viewer?.restore();room.style.removeProperty('--room-shade')}
 }
 if(s===4&&!carrying){viewer?.restore();a.style.opacity='';room.style.removeProperty('--room-shade')}
 const dark=s===0?p>.135:s===1||s===2||s===3&&p<.52||s===4&&p>(carrying?.358:.48)||s===5&&p<(lifting?.54:.45);
 mark(i,dark);
 const name=stageNames[lang][s],pc=Math.round(p*100);
 if(label.textContent!==name||mount||i!==pendingScroll){
  $('#previous').textContent=guide.pages[s];
  $('#nextLabel').textContent=guide.pages[s+1];pendingScroll=i;
  $('#prev').setAttribute('aria-label',guide.pages[s]);$('#next').setAttribute('aria-label',guide.pages[s+1]);
  label.textContent=name;meter.setAttribute('aria-label',name)
 }
 meter.style.setProperty('--depth',(p*100).toFixed(3)+'%');
 meter.setAttribute('aria-valuenow',pc);meter.setAttribute('aria-valuetext',name+' · '+pc+'%');
 const from=smooth(0,s===1?.176:.212,p),to=smooth(.79,1,p);
 a.style.setProperty('--text',1-from);b.style.setProperty('--text',to);
 a.style.setProperty('--lift',(-12*from)+'px');b.style.setProperty('--lift',(12*(1-to))+'px');
 rail.style.opacity=s===0?smooth(.114,.205,p):1;rail.inert=catalogue.open||s===0&&p<.123;
 if(s===0){
  a.style.opacity=1-smooth(.695,.797,p);
  coverPose(p);
  workshop?.see(p>.65,.595+.405*clamp((p-.729)/.271),0,true,0);
  dive?.(clamp((p-.241)/.421))
 }else if(s===1){
  workshop?.see(p<.55,1,smooth(0,.416,p),true,1);
  b.style.opacity=smooth(.34,.524,p);
  b.style.transform='scale('+(1+.31*(1-smooth(.63,.995,p)))+')';
  if(p>.15)thread(0);
  dive?.(clamp((p-.267)/.625))
 }else if(s===6){
  if(mount)dive?.(0);
  const t=quiet.matches?p:smooth(0,1,p);
  a.style.transform='translateY('+(-t*18)+'%)';
  b.style.transform=quiet.matches?'none':'translateY('+((1-t)*100)+'%)';
  b.style.opacity=quiet.matches?t:1
 }else if(carrying){
  if(mount)dive?.(0);
  a.style.transform=b.style.transform='none';
  a.style.opacity=String(1-smooth(.015,.226,p));
  b.style.opacity=smooth(.095,.58,p);
  b.style.setProperty('--text',smooth(.805,.994,p));
  room.style.setProperty('--room-shade',smooth(.768,.982,p));
  viewer.update(0,innerHeight,innerHeight);
  viewer.land(p);
 }else if(lifting){
  if(mount)dive?.(0);
  a.style.transform=b.style.transform='none';
  b.style.opacity=smooth(.301,.704,p);
  b.style.setProperty('--text',smooth(.603,.936,p));
  b.style.setProperty('--lift',(22*(1-smooth(.592,.968,p)))+'px');
  room.style.setProperty('--room-shade',1-smooth(.005,.237,p));
  viewer.update(0,innerHeight,innerHeight);
  viewer.land(p,true)
 }else{
  if(mount)dive?.(0);
  const blend=smooth(.27,.73,p),depart=smooth(0,.73,p),enter=smooth(.27,1,p);
  const k=[0,0,.135,.12,.19,.075][s],m=[0,0,.19,.082,.14,.065][s];
  a.style.transform='scale('+(1+k*depart)+')';
  b.style.transform='scale('+(1+m*(1-enter))+')';
  b.style.opacity=blend;
  if(s===2){study(0,1);study(1,0)}
  if(s===3){study(1,1);viewer?.update((1-enter)*innerHeight,innerHeight,innerHeight)}
  if(s===4)viewer?.update(0,innerHeight,innerHeight)
 }
}
function renderStory(pos){
 if(homecoming&&(pos.room!==0||pos.seg>=0))finishHome();
 if(live)score.motion(pos);
 if(viewer)pos=viewer.galleryPosition(pos);
 const {seg:s,p,room:i}=pos;
 if(i===0&&(s<0||s===0&&p<=.14)&&pocket){
  const origin=Math.max(0,scrollY)+'px';
  if(root.style.getPropertyValue('--origin')!==origin)root.style.setProperty('--origin',origin)
 }
 const key=s>=0?'travel'+s:'page'+i,mount=key!==sceneKey;
 if(mount){
  if(sceneKey==='travel4'||sceneKey==='travel5'){viewer?.restore();root.removeAttribute('data-lifting');room.style.removeProperty('--room-shade')}
  if(sceneKey==='page6')viewer?.dock(false);
  sceneKey=key;primeScene(i,s);
  if(document.activeElement.closest('.leafFrame'))document.activeElement.blur();
  for(let k=0;k<rooms.length;k++)rooms[k].scrollTop=k===s?pos.scroll:0;
  if(s<0){
   delete root.dataset.moving;delete bar.dataset.moving;
   dive?.(0);setMeter(-1);showFrames(i);mark(i,i>0&&i!==4&&i!==6&&i!==7);
   rail.hidden=!i;rail.style.opacity=1;rail.inert=catalogue.open;updateBar();
   if(i===0)coverPose(0);
   if(i===6)viewer?.dock(true);
   if(i===1){stock(0);stock(1)}
   if(readyToWrite)addressPage(i)
  }
 }
 if(s>=0){pose(s,p,i,mount);return}
 const sheet=rooms[i];
 if(Math.abs(sheet.scrollTop-pos.scroll)>.5)sheet.scrollTop=pos.scroll;
 if(i===1||mount)workshop?.see(i===1,i?1:0,0,false,i===1?p:i?1:0,pos.local);
 if(i===2||i===3)study(i-2,p);
 if(i===4||mount)viewer?.update((4-i)*innerHeight,(5-i)*innerHeight,innerHeight)
}
function requestDraw(){if(!ticking){ticking=true;requestAnimationFrame(()=>{ticking=false;if(readyToWrite)reel.paint()})}}
function refresh(){
 if(homecoming&&homecoming.width!==innerWidth)finishHome();
 lastFrame=lastMask=-1;
 for(let i=0;i<2;i++)caption($('#seek'+i),guide.pages[i+2]);
 requestDraw()
}
window.addEventListener('resize',refresh);window.addEventListener('pageshow',refresh);
quiet.addEventListener?.('change',refresh);
function restorePage(){
 const current=location.hash.slice(1),index=slugs.indexOf(current);
 const which=['','warp','weft','comb','roller'].indexOf(current);
 const dest=which>0||current==='apparatus'?1:index>=0?index:new URL(location.href).searchParams.get('view')==='loom'?1:0;
 reel.go(dest,true);
 if(which>0)workshop?.detail(which)
}
history.scrollRestoration='manual';
showFrames(0);mark(0,false);rail.hidden=true;choose(lang);
window.addEventListener('hashchange',()=>{if(location.hash==='#author')catalogue.showAuthor(true,true);else{catalogue.close(true);restorePage()}});
document.addEventListener('DOMContentLoaded',()=>{
 reel.start();restorePage();readyToWrite=true;
 // Warm the next step only after the cover can actually be seen.
 if(!navigator.connection?.saveData&&reel.state.room===0){
  const next=()=>{if(pageNo!==0||document.hidden||catalogue.open)return;
   if(!entry.classList.contains('woven'))return;
   workshop?.warm();loadImg(best,'close.jpg')
  };
  setTimeout(next,2400);
 }
 if(location.hash==='#author')catalogue.showAuthor(true,true);
 document.fonts.ready.then(()=>{reel.resize();refresh()})
},{once:true});
