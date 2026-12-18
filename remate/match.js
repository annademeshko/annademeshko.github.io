/* The phone in the article and in the viewer share a renderer.
   Everything in the demo is local. No payment, link or notification is sent. */
(() => {
 'use strict';
 const article=document.querySelector('.remate-case .case-study');
 const modal=document.querySelector('.remate-dialog');
 if(!article||!modal)return;
 const ru=document.documentElement.lang==='ru';
 const local=(a,b)=>ru?a:b;
 const setup=['signup','enter-code','about-you','sport','goals','level-experience','level-result','location'];
 const courts=['courts','club-slot','choose-court','checkout-court','booked-court'];
 const pages=['explore','explore-instant','join','level-experience','level-result',...setup.slice(0,5),'location','checkout-hold','youre-in','fourth-joined','expired','join-second-late','fourth-joined-second-late','join-friend','checkout-2-spots','its-on','who-is-plus-one','add-card','pay-with','booked-match','accept','app-clip',...courts,'tournaments','tournament-day','city-picker'];
 const defaults={
   'explore-instant':['explore',1],'fourth-joined':['paid',1],
   'join-second-late':['join',1],'fourth-joined-second-late':['paid',1],
   explore:['explore',1],join:['join',1],'join-friend':['join',2],
   'checkout-hold':['pay',1],'checkout-2-spots':['pay',2],
   'youre-in':['hold',1],'its-on':['paid',2],'who-is-plus-one':['guest',2],
   'booked-match':['invite',1],'app-clip':['clip',1],
   'add-card':['card',1],'pay-with':['method',2]
 };
 function stateForFile(name){
   const [page,count]=defaults[name]||[name,1];
   return {page,count,instant:name==='explore-instant',late:name.endsWith('-late'),second:name.includes('-second'),method:0,guest:0,named:false,split:true,copied:false,save:false};
 }
 function screenKey(s){
   const alt=s.count===2;
   let key=({join:alt?'join-friend':'join',pay:alt?'checkout-2-spots':'checkout-hold',paid:alt?'its-on':'fourth-joined',
     hold:'youre-in',invite:'booked-match',clip:'app-clip',guest:'who-is-plus-one',method:alt?'pay-with':'pay-one',card:alt?'card-two':'add-card'})[s.page]||s.page;
   if(['method','pay'].includes(s.page)&&s.method)key+='-m'+s.method;
   if(s.page==='card'&&s.save)key+='-save';
   if((s.page==='guest'&&s.guest)||(s.page==='paid'&&alt&&s.named))key+='-g'+s.guest;
   if(['booked-court','checkout-court'].includes(s.page)&&!s.split)key+='-full';
   if(['invite','booked-court'].includes(s.page)&&s.copied)key+='-copied';
   if(s.second&&['join','pay','paid','method','card'].includes(s.page))key+='-second';
   if(s.rooftop&&['choose-court','checkout-court','booked-court'].includes(s.page))key+='-roof';
   if(s.checked&&s.page==='tournament-day')key+='-checked';
   if(s.instant&&s.page==='explore')key+='-instant';
   if(s.late&&s.second&&['join','pay','paid','method','card'].includes(s.page))key+='-late';
   return key;
 }
 const src=k=>'/assets/remate/screens-58/'+k+'.webp';
 const names={
  explore:['Поиск матча','Find a game'],join:['Выбор мест','Choose spots'],pay:['Подтверждение','Review booking'],
  hold:['Место в резерве','Spot held'],paid:['Матч подтверждён','Match confirmed'],invite:['Приглашение','Invitation'],
  taken:['Место заняли','Last spot taken'],expired:['Игра отменена','Match cancelled'],guest:['Выбор гостя','Pick a guest'],clip:['У друга в App Clip','Friend’s App Clip'],
  accept:['Приглашение в App Clip','Invite in App Clip'],card:['Добавление карты','Add a card'],method:['Способ оплаты','Payment method'],
  courts:['Выбор клуба','Find a club'],'club-slot':['Свободное время','Pick a time'],'choose-court':['Выбор корта','Choose a court'],
  'checkout-court':['Оплата корта','Court payment'],'booked-court':['Бронь корта','Court booking']
 };
 const key=a=>a.getAttribute('href').split('/').pop().split('.')[0];
 const list=[...article.querySelectorAll('.remate-zoom')];
 const caption=a=>a.parentElement.querySelector('figcaption').textContent;
 for(const a of list)a.setAttribute('aria-haspopup','dialog');
 const btn=(k,l)=>'<button type="button" class="rm-tool" data-rm="'+k+'">'+l+'</button>';
 const zone=(k,x,y,w,h,l)=>'<button type="button" class="rm-zone" data-rm="'+k+'" data-bounds="'+[x,y,w,h].join(',')+'" aria-label="'+l+'"></button>';
 // Enlarge small hotspots in the scaled browser preview. Keep each hit area
 // anchored to its control, separating neighbours if the zoom is very small.
 function placeZones(){
   const w=stage.clientWidth;
   if(!w)return;
   const scale=w/428;
   const items=[...stage.querySelectorAll('.rm-zone')].map(el=>{
     const [x,y,a,b]=el.dataset.bounds.split(',').map(Number);
     const width=Math.max(44,a*scale),height=Math.max(44,b*scale);
     return {el,x:(x+13+a/2)*scale,y:(y+13+b/2)*scale,width,height};
   });
   for(let pass=0;pass<14;pass++){
     let changed=false;
     for(let i=0;i<items.length;i++){
       const a=items[i];
       for(const b of items.slice(i+1)){
         const dx=(a.width+b.width)/2-Math.abs(a.x-b.x);
         const dy=(a.height+b.height)/2-Math.abs(a.y-b.y);
         if(dx<.02||dy<.02)continue;
         const axis=dx<dy&&Math.abs(a.x-b.x)>Math.abs(a.y-b.y)?'x':'y';
         const delta=((axis==='x'?dx:dy)+.1)/2*(a[axis]<b[axis]?-1:1);
         a[axis]+=delta;b[axis]-=delta;changed=true;
       }
     }
     if(!changed)break;
   }
   for(const {el,x,y,width,height} of items){
     el.style.cssText='left:'+(x-width/2)+'px;top:'+(y-height/2)+'px;width:'+width+'px;height:'+height+'px';
   }
 }
 let trigger,at,s,keyboard=false;
 document.addEventListener('keydown',e=>{if(e.key==='Tab'||e.key==='Enter'||e.key===' ')keyboard=true},true);
 document.addEventListener('pointerdown',()=>{keyboard=false},true);
 modal.classList.add('rm-view');
 modal.innerHTML='<header class="rm-bar"><strong aria-live="polite"></strong>'+btn('close',local('Закрыть','Close'))+'</header><div class="rm-stage"></div><footer class="rm-bar"></footer>';
 const heading=modal.querySelector('strong'),stage=modal.querySelector('.rm-stage'),footer=modal.querySelector('footer');
 new ResizeObserver(placeZones).observe(stage);
 const cache=new Map();
 function warm(keys){
   for(const k of keys)if(!cache.has(k)){const img=new Image();img.src=src(k);cache.set(k,img)}
 }
 function update(){
   let tools='',controls='';
   const page=s.page;
   const current=list[at];
   modal.dataset.page=page;
   const back=zone('back',16,60,52,52,'Back');
   const cta=l=>zone('next',20,776,362,56,l);
   const cross=zone('close',334,60,52,52,'Close');
   const cancel=zone('back',334,60,52,52,'Back');
   const restart=btn('again',local('Сначала','Restart'));
   const previous=btn('back',local('Назад','Back'));
   const copy=zone('copy',40,656,322,60,s.copied?'Copied':'Copy invitation');
   if(['explore','courts','tournaments'].includes(page)){
     controls=zone('city',228,62,154,52,'Barcelona');
     if(page!=='explore')controls+=zone('games',12,120,76,56,'Games');
     if(page!=='courts')controls+=zone('courts',88,120,78,56,'Courts');
     if(page!=='tournaments')controls+=zone('tournaments',166,120,128,56,'Tournaments');
   }
   switch(page){
     case 'explore':
       controls+=zone('all',20,192,110,52,'All games')+zone('instant',130,192,192,52,'Instant confirmation');
       if(!s.instant)controls+=zone('next',20,352,362,188,'Nick Club · 20:00 · €7');
       controls+=zone('second',20,s.instant?352:556,362,188,'Club Tennis Barcino · 21:30 · €9');
       tools=(s.instant?btn('all',local('Все игры','All games')):btn('next','20:00 · €7'))+btn('second','21:30 · €9');
       warm(['explore','explore-instant','join','join-second','courts']);break;
     case 'join':
       controls=back;
       if(!s.second){
         controls+=zone(s.count===1?'pair':'solo',250,238,84,88,s.count===1?'Add a friend':'Remove friend')+zone('solo',20,496,181,52,'Just me')+zone('pair',201,496,181,52,'Me and a friend');
         tools=btn('solo',local('Одно место','One spot'))+btn('pair',local('Два места','Two spots'));
         warm(['join','join-friend','checkout-hold','checkout-2-spots']);
       }else{tools=btn('back',s.late?local('К отмене','Back'):local('К матчам','Games'));warm([s.late?'checkout-hold-second-late':'checkout-hold-second'])}
       controls+=cta('Review booking');break;
     case 'pay':
       controls=back+zone('method',20,508,362,64,'Payment method')+cta(s.second?'Pay €9':s.count===1?'Reserve spot':'Pay for two');
       tools=s.late?btn('taken',local('Место заняли','Spot taken')):previous;warm(s.late?['fourth-joined-second-late','pay-one-second-late','taken']:s.second?['fourth-joined-second','pay-one-second']:['youre-in','its-on','pay-with','pay-one']);break;
     case 'hold':case 'invite':
       controls=(page==='invite'?cancel+copy:cross+zone('next',282,444,84,88,'Invite a friend'))+cta(page==='invite'?'Preview invitation':'Invite a friend');
       tools=btn('filled',local('Состав собран','Full match'))+btn('expire',local('Время вышло','Time’s up'));warm(['expired','fourth-joined','booked-match','accept']);break;
     case 'taken':
       controls=cross+cta('Done');tools=restart;break;
     case 'expired':
       controls=cross+zone('next',20,454,362,208,'See another match')+cta('View the 21:30 match');
       tools=restart;warm(['join-second-late']);break;
     case 'paid':
       controls=cross+(page==='paid'&&s.count===2?zone('next',282,444,84,88,'Choose guest'):'')+cta(s.count===2?'Choose guest':'Done');tools=restart;break;
     case 'guest':case 'method':
       controls=zone('back',334,page==='guest'?324:306,52,52,'Back');
       for(let i=0;i<3;i++)controls+=zone('pick'+i,20,page==='guest'?440+i*80:422+i*80,362,72,page==='guest'?['Nil','Pau','Iris'][i]:['Visa','Mastercard','Apple Pay'][i]);
       if(page==='method')controls+=zone('add',20,662,362,72,'Add a card');
       controls+=cta('Confirm choice');tools=previous;break;
     case 'card':
       controls=zone('back',334,306,52,52,'Back')+zone('save',20,640,362,98,'Save for next time')+cta('Use demo card');
       tools=previous;break;
     case 'accept':
       controls=cta('Join and pay €7');tools=btn('back',local('К приглашению','Invitation'));break;
     case 'clip':
       controls=zone('filled',20,776,362,56,'Done');tools=btn('filled',local('К организатору','Back to host'));break;
     case 'courts':
       controls+=zone('next',20,336,362,184,'Padel Top Sant Martí');
       tools=btn('next',local('Выбрать клуб','Select club'));warm(['club-slot']);break;
     case 'club-slot':
       controls=back+zone('next',268,524,114,64,'19:30')+cta('Choose a court');
       tools=btn('back',local('К клубам','Clubs'));warm(['choose-court','choose-court-roof']);break;
     case 'choose-court':
       controls=back+zone('indoor',20,212,362,252,'Indoor · €32')+zone('roof',20,480,362,252,'Rooftop · €28')+cta('Continue');
       tools=btn('indoor',local('Корт 4','Court 4'))+btn('roof',local('Корт 7','Court 7'));warm(['checkout-court','checkout-court-roof']);break;
     case 'checkout-court':
       controls=back+zone('split',20,336,362,80,'Split four ways')+zone('whole',20,416,362,80,'Pay for everyone')+cta('Pay €'+(s.rooftop?s.split?7:28:s.split?8:32));
       tools=btn('split',local('Своя доля','My share'))+btn('whole',local('Весь корт','Full court'));
       warm(['checkout-court','checkout-court-full','booked-court','booked-court-full'].map(k=>k+(s.rooftop?'-roof':'')));break;
     case 'booked-court':controls=cross+copy+cta('Done');tools=restart;break;
     case 'signup':
       controls=cross+zone('next',20,468,362,56,'Send code')+zone('next',342,758,58,62,'Continue from keyboard');tools=btn('next',local('По почте','Use email'));break;
     case 'enter-code':
       controls=back+zone('back',237,343,145,44,'Change email')+zone('next',101,554,200,50,'Use code from email');
       tools=btn('next',local('Подставить код','Use code'));break;
     case 'about-you':case 'sport':case 'goals':case 'level-experience':case 'level-result':
       controls=back+cta(page==='level-experience'?'See my level':'Continue');
       if(page==='sport')controls+=zone('city',20,664,362,76,'Choose city');
       if(page==='level-result')controls+=zone('back',60,706,282,48,'Review my answers');
       tools=btn('next',local('Далее','Continue'));break;
     case 'location':
       controls=back+zone('games',20,708,362,56,'Show nearby games')+zone('city',20,776,362,56,'Choose an area');
       tools=btn('games',local('К матчам','Games'));break;
     case 'city-picker':
       controls=cancel+zone('back',20,288,362,64,'Barcelona')+zone('games',20,776,362,56,'Show nearby games');
       tools=previous;break;
     case 'tournaments':
       controls+=zone('next',20,260,362,364,'Autumn Open');
       tools=btn('next',local('День турнира','Tournament day'));break;
     case 'tournament-day':
       controls=back+(s.checked?'':zone('checkin',20,416,362,52,'Check in'));
       tools=previous;break;
   }
   const title=names[page]?local(...names[page]):caption(list.find(a=>key(a)===page)||current);
   heading.textContent=(controls?local('Прототип · ','Prototype · '):'')+title;
   const k=screenKey(s);
   const target=list.findIndex(a=>key(a)===k);
   if(target!==-1)at=target;
   const img=stage.querySelector('img')||document.createElement('img');
   img.alt=target===-1?title:list[target].querySelector('img').alt;
   img.src=src(k);stage.replaceChildren(img);stage.insertAdjacentHTML('beforeend',controls);placeZones();
   footer.innerHTML=btn('prev','←')+'<div>'+tools+'</div>'+btn('after','→');
   footer.firstElementChild.setAttribute('aria-label',local('Предыдущий экран','Previous screen'));
   footer.lastElementChild.setAttribute('aria-label',local('Следующий экран','Next screen'));
   let active=page==='explore'?(s.instant?'instant':'all'):page==='choose-court'?(s.rooftop?'roof':'indoor'):page==='join'?(s.count===1?'solo':'pair'):page==='checkout-court'?(s.split?'split':'whole'):page==='guest'?'pick'+s.guest:page==='method'?'pick'+s.method:page==='card'&&s.save?'save':'';
   for(const b of modal.querySelectorAll('button[data-rm]')){
     if(['all','instant','indoor','roof','pair','solo','split','whole','pick0','pick1','pick2','save'].includes(b.dataset.rm))b.setAttribute('aria-pressed',String(b.dataset.rm===active));
   }
 }
 function openSlide(i){
  at=(i+list.length)%list.length;
  s=stateForFile(key(list[at]));
  update();
 }
 function action(k){
   if(k==='close')return modal.close();
   if(k==='prev'||k==='after')return openSlide(at+(k==='prev'?-1:1));
   if(k==='again')s=stateForFile(courts.includes(s.page)?'courts':s.second?'explore':'join');
   if(['games','courts','tournaments'].includes(k))s=stateForFile(k==='games'?'explore':k);
   if(k==='instant'||k==='all')s.instant=k==='instant';
   if(k==='second')s={...stateForFile('join'),second:true,instant:s.instant};
   if(k==='taken'&&s.late&&s.page==='pay')s.page='taken';
   if(k==='city'){s.from=s.page;s.page='city-picker'}
   if(k==='checkin')s.checked=true;
   if(k==='roof'||k==='indoor'){s.rooftop=k==='roof';s.copied=false}
   if(k==='split'||k==='whole'){s.split=k==='split';s.copied=false}
   if(k==='copy')s.copied=true;
   if(k==='solo'||k==='pair'){s.count=k==='pair'?2:1;s.named=false}
   if(k==='method'){s.prevMethod=s.method;s.page='method'}
   if(k==='add')s.page='card';
   if(k==='save')s.save=!s.save;
   if(k==='expire')s.page='expired';
   if(k==='filled'){s.page='paid';s.guest=0}
   if(k==='back'&&s.page==='method')s.method=s.prevMethod??0;
   if(k==='back'&&s.page==='guest')s.guest=s.prevGuest??0;
   if(k==='back'&&setup.includes(s.page))s.page=setup[setup.indexOf(s.page)-1]||'signup';
   else if(k==='back')s.page=({'city-picker':s.from||'explore','tournament-day':'tournaments',join:s.late?'expired':'explore',pay:'join',method:'pay',guest:'paid',card:'method',invite:'hold',accept:'invite','club-slot':'courts','choose-court':'club-slot','checkout-court':'choose-court'})[s.page]||'join';
   if(k.startsWith('pick'))s[s.page==='guest'?'guest':'method']=Number(k.slice(-1));
   if(k==='next'){
    switch(s.page){
     case 'explore':s=stateForFile('join');break;
     case 'tournaments':s.page='tournament-day';break;
     case 'join':s.page='pay';break;
     case 'pay':s.page=s.second||s.count===2?'paid':'hold';break;
     case 'hold':s.page='invite';break;
     case 'invite':s.page='accept';break;
     case 'accept':s.page='clip';break;
     case 'paid':if(s.count===1)return modal.close();s.prevGuest=s.guest;s.page='guest';break;
     case 'guest':s.named=true;s.page='paid';break;
     case 'card':s.method=3;s.page='pay';break;
     case 'method':s.page='pay';break;
     case 'expired':s=stateForFile('join-second-late');break;
     case 'taken':return modal.close();
     case 'booked-court':return modal.close();
     default:if(setup.includes(s.page))s.page=setup[setup.indexOf(s.page)+1]||'explore';
     else if(courts.includes(s.page))s.page=courts[courts.indexOf(s.page)+1];
    }
   }
   update();
 }
 article.addEventListener('click',ev=>{
   const a=ev.target.closest('.remate-zoom');
   if(!a||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.altKey||ev.shiftKey)return;
   ev.preventDefault();trigger=a;
   openSlide(list.indexOf(a));modal.showModal();placeZones();document.documentElement.classList.add('rm-lock');
   modal.querySelector('[data-rm=close]').focus({preventScroll:true});
 });
 modal.addEventListener('click',ev=>{
   const b=ev.target.closest('[data-rm]');
   if(b){const k=b.dataset.rm;action(k);
     if(modal.open&&ev.detail===0)(modal.querySelector('[data-rm="'+k+'"]')||modal.querySelector('[data-rm=close]')).focus({preventScroll:true});
   }else if(ev.target===modal)modal.close();
 });
 modal.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();action(e.key==='ArrowRight'?'after':'prev')}});
 modal.addEventListener('close',()=>{document.documentElement.classList.remove('rm-lock');stage.replaceChildren();if(keyboard)trigger?.focus({preventScroll:true});else if(document.activeElement===trigger)trigger.blur()});

 // Route selectors let the preview open on a particular decision.
 const play=new URLSearchParams(location.search).get('play');
 const to=({'1':'join',games:'explore',instant:'explore-instant',expired:'expired',backup:'join-second-late',courts:'courts',split:'checkout-court',invite:'booked-match',hold:'youre-in',signup:'signup',tournament:'tournaments'})[play];
 if(to){
   const startLink=list.find(a=>key(a)===to);
   const detail=startLink?.closest('details');
   if(detail)detail.open=true;
   startLink?.click();
 }
 const revealGroup=()=>{
   const dest=document.getElementById(location.hash.slice(1));
   const group=dest?.closest('.remate-extra');
   if(group&&!group.open){group.open=true;requestAnimationFrame(()=>dest.scrollIntoView({block:'start'}))}
 };
 window.addEventListener('hashchange',revealGroup);revealGroup();
 let start=null;
 stage.addEventListener('touchstart',ev=>{start=ev.touches.length===1?ev.touches[0]:null},{passive:true});
 stage.addEventListener('touchend',ev=>{
   if(!start)return;
   const dx=ev.changedTouches[0].clientX-start.clientX,dy=ev.changedTouches[0].clientY-start.clientY;
   if(Math.abs(dx)>68&&Math.abs(dx)>Math.abs(dy)*1.6)action(dx<0?'after':'prev');
   start=null;
 },{passive:true});
 const dock=document.querySelector('.case-nav');
 const rows=[...article.querySelectorAll('.remate-phones,.remate-film,.remate-motion,.job-map')];
 if(dock){
   let task=0;
   const checkDock=()=>{
     task=0;
     const rect=dock.getBoundingClientRect();
     const overlap=rows.some(row=>{const box=row.getBoundingClientRect();return box.height>0&&box.top<rect.bottom+14&&box.bottom>rect.top-122;});
     dock.classList.toggle('rm-out',overlap);
   };
   const queue=()=>{if(!task)task=requestAnimationFrame(checkDock)};
   window.addEventListener('scroll',queue,{passive:true});
   window.addEventListener('resize',queue,{passive:true});
   article.addEventListener('toggle',queue,true);
   new ResizeObserver(queue).observe(article);
   queue();
 }
})();
