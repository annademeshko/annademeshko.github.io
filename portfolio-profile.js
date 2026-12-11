/* Multilingual Decode greeting. Only the greeting is rewritten; identity is static. */
(() => {
  'use strict';
  const root=document.documentElement;
  const copy=document.querySelector('.home-page .intro-copy');
  const title=copy?.querySelector('#intro-title');
  if(!title)return;
  const ru=root.lang==='ru';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const mobile=matchMedia('(max-width:640px)');
  const languages=[
    ['en','Hello,'],['ru','Привет,'],['es','Hola,'],['fr','Salut,'],['it','Ciao,'],
    ['de','Hallo,'],['pt','Olá,'],['nl','Hoi,'],['sv','Hej,'],['pl','Cześć,'],
    ['cs','Ahoj,'],['sr','Здраво,'],['fi','Moi,'],['tr','Merhaba,'],
    ['zh-CN','你好,'],['ja','こんにちは,'],['ga','Dia duit,']
  ];
  const ordered=ru?[languages[1],languages[0],...languages.slice(2)]:languages;
  const name=ru?'я Анна Демешко':'I’m Anna Demeshko';
  const maxSize=36;
  let index=0,visible=true,ready=false,playing=true,timer=0,decodeFrame=0,resizeFrame=0,lastWidth=-1,widths=[];
  const pauseLabel=ru?'Приостановить приветствия':'Pause greetings';
  title.setAttribute('aria-label',ru?'Анна Демешко':'Anna Demeshko');
  title.innerHTML='<button type="button" class="hero-hello"><span class="hero-hello-reserve" aria-hidden="true"></span><span class="hero-greeting-text" aria-hidden="true"></span></button><span class="hero-static-name"></span>';
  const toggle=title.querySelector('.hero-hello'),slot=title.querySelector('.hero-greeting-text');
  const reserve=title.querySelector('.hero-hello-reserve'),identity=title.querySelector('.hero-static-name');
  toggle.setAttribute('aria-label',pauseLabel);toggle.setAttribute('aria-pressed','false');
  identity.textContent=name;
  function width(i){if(widths[i])title.style.setProperty('--greeting-width',Math.ceil(widths[i])+'px');}
  function show(){slot.lang=ordered[index][0];slot.textContent=ordered[index][1];width(index);}
  function stop(){
    clearTimeout(timer);timer=0;
    if(decodeFrame)cancelAnimationFrame(decodeFrame);decodeFrame=0;show();
  }
  function fit(){
    title.classList.add('hero-fit');
    reserve.replaceChildren(...ordered.map(([language,text])=>{const el=document.createElement('span');el.lang=language;el.textContent=text;return el;}));
    const available=Math.max(1,copy.clientWidth-(mobile.matches?4:12));
    title.style.setProperty('--hero-title-size',maxSize+'px');title.style.removeProperty('--greeting-width');
    const largest=Math.max(...[...reserve.children].map(node=>node.getBoundingClientRect().width));
    const nameWidth=identity.getBoundingClientRect().width;
    const gap=parseFloat(getComputedStyle(title).columnGap)||maxSize*.22;
    const fitted=Math.min(maxSize,Math.floor(maxSize*available/Math.max(1,largest+nameWidth+gap+1)*10)/10);
    title.style.setProperty('--hero-title-size',fitted+'px');
    widths=[...reserve.children].map(node=>node.getBoundingClientRect().width);
    width(index);title.getBoundingClientRect();title.classList.remove('hero-fit');
  }
  function schedule(){
    clearTimeout(timer);
    if(ready&&visible&&playing&&!document.hidden&&!reduce.matches)timer=setTimeout(advance,1250);
  }
  function advance(){
    if(!ready||!playing||reduce.matches||!visible||document.hidden)return;
    stop();index=(index+1)%ordered.length;
    const [language,target]=ordered[index];
    slot.lang=language;width(index);
    const glyphs='·+×◇:',duration=270,start=performance.now();let lastStep=-1;
    function tick(now){
      const progress=Math.min(1,(now-start)/duration),step=Math.floor(progress*10);
      if(step!==lastStep){
        lastStep=step;const settled=Math.floor(target.length*progress);
        slot.textContent=[...target].map((c,i)=>i<settled||c===' '||/[,.!]/.test(c)?c:glyphs[(i+step)%glyphs.length]).join('');
      }
      if(progress<1&&!document.hidden&&visible&&playing)decodeFrame=requestAnimationFrame(tick);
      else{decodeFrame=0;show();schedule();}
    }
    decodeFrame=requestAnimationFrame(tick);
  }
  toggle.addEventListener('click',()=>{
    playing=!playing;stop();toggle.setAttribute('aria-pressed',String(!playing));
    toggle.setAttribute('aria-label',playing?pauseLabel:(ru?'Продолжить приветствия':'Resume greetings'));schedule();
  });
  function resize(){
    cancelAnimationFrame(resizeFrame);
    resizeFrame=requestAnimationFrame(()=>{if(copy.clientWidth===lastWidth)return;lastWidth=copy.clientWidth;stop();fit();schedule();});
  }
  window.addEventListener('resize',resize,{passive:true});
  mobile.addEventListener('change',()=>{stop();fit();schedule();});
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)schedule();else stop();},{threshold:.15}).observe(copy);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else schedule();});
  reduce.addEventListener('change',()=>{stop();schedule();});
  show();fit();
  const face=getComputedStyle(title);
  Promise.allSettled([
    document.fonts.load(face.fontWeight+' 24px '+face.fontFamily,ordered.map(v=>v[1]).join(' ')+name),
    document.fonts.load('400 24px "Greeting Noto SC"','你好'),
    document.fonts.load('400 24px "Greeting Noto JP"','こんにちは'),
    document.fonts.load('400 16px "Golos Text"','Анна Демешко Hello')
  ]).then(()=>document.fonts.ready).then(()=>{
    fit();lastWidth=copy.clientWidth;ready=true;root.dataset.profileReady='true';schedule();window.dispatchEvent(new Event('resize'));
  });
})();
