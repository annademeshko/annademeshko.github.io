(()=>{
const article=document.querySelector('article.case-study');
if(!article)return;
const ru=document.documentElement.lang==='ru';
const name=location.pathname.split('/').filter(Boolean).pop();
const indexes={
 remate:[[2,'Research','Исследование'],[3,'Find a match','Поиск игры'],[5,'Payments','Оплата'],[7,'Invitations','Приглашения'],[8,'Book a court','Бронь корта']],
 track:[[2,'UX audit','Аудит'],[3,'Priorities','Приоритеты'],[4,'Drill-down','Детализация'],[5,'Templates','Шаблоны'],[7,'Editing','Настройка'],[8,'States','Состояния']],
 nova:[[2,'Requirements','Требования'],[3,'Resume','Возврат'],[4,'Verification','Проверка'],[6,'Deposit','Депозит'],[7,'Validation','Прототип']],
 copilot:[[2,'Research','Исследование'],[3,'Decisions','Решения'],[4,'Priorities','Приоритеты'],[5,'Testing','Тестирование'],[6,'Delivery','Реализация']]
};
if(!indexes[name])return;
const heads=[...article.querySelectorAll('h2')];
const links=[[0,'Overview','О проекте'],[1,'Context','Контекст'],...indexes[name],[heads.length-1,'Outcome','Результат']];
const nav=document.createElement('nav');nav.id='reader';const label=ru?'Разделы':'Sections';nav.setAttribute('aria-label',ru?'Разделы кейса':'Case sections');
nav.innerHTML='<button type="button" aria-expanded="false" aria-controls="chapters"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M2 4h.3M2 9h.3M2 14h.3M6 4h10M6 9h10M6 14h7"/></svg>'+label+'</button><div id="chapters" class="chapters"></div>';
const btn=nav.firstChild,menu=nav.lastChild;const toggle=v=>btn.setAttribute('aria-expanded',String(v));
btn.onclick=()=>toggle(btn.getAttribute('aria-expanded')!=='true');
const pairs=links.map(([i,en,r])=>{const h=heads[i];if(!h.id)h.id=en.toLowerCase();const a=document.createElement('a');a.textContent=ru?r:en;a.href='#'+h.id;menu.append(a);a.onclick=()=>{toggle(false);h.tabIndex=-1;h.focus({preventScroll:true})};return [h,a]});
document.body.append(nav);
document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target))toggle(false)});
nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true'){toggle(false);btn.focus()}});
let last=-1,queued=false;function update(){queued=false;let i=0;pairs.forEach(([h],j)=>{if(h.getBoundingClientRect().top<=Math.max(108,innerHeight*.28))i=j});if(i!==last){pairs[last]?.[1].removeAttribute('aria-current');pairs[i][1].setAttribute('aria-current','location');last=i}}
function tick(){if(!queued){queued=true;requestAnimationFrame(update)}}
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);addEventListener('load',tick);update();
})()
;(()=>{
const journey=document.querySelector('#about-me .journey');if(!journey)return;
const $=q=>journey.querySelector(q),canvas=$('canvas'),ctx=canvas.getContext('2d');
const russian=document.documentElement.lang==='ru';
const entries=russian?[
['Владивосток','Я родилась на Дальнем Востоке, на берегу Тихого океана.'],
['Санкт-Петербург','За семь лет в Петербурге я изучила лингвистику и окончила магистратуру по информационной безопасности.'],
['Черногория','Почти два года жила в Черногории. Работала ML-инженером и занималась компьютерным зрением.'],
['Белград','На фрилансе проектировала мобильные приложения. В remate решала, кто платит за корт, если четвёртый игрок не придёт.'],
['Средневековье','Стоит мне увидеть замок, и я уже хочу знать, кто его построил. Особенно интересуюсь историей тамплиеров и Тевтонского ордена.'],
['Мир вокруг','Путешествую, учу языки и узнаю, как живут люди в разных странах. Играю на скрипке и фортепиано, зимой катаюсь на сноуборде.'],
['Создаю продукты','Рисую эскиз и с помощью ИИ пишу код прототипа. Проверяю гипотезы с пользователями, дорабатываю дизайн и превращаю идею в приложение.']
]:[
['Vladivostok','I was born in the Russian Far East, on the Pacific coast.'],
['St Petersburg','I moved across the country and spent seven years here. I studied linguistics, then earned a master’s in information security.'],
['Montenegro','I spent nearly two years in Montenegro. While living there, I worked as a machine learning engineer specialising in computer vision.'],
['Belgrade','In Belgrade, I designed mobile apps as a freelancer. One question I worked on in remate was who pays if the fourth player never shows up.'],
['Medieval history','Show me a castle and I’ll want to know who built it. I’m particularly drawn to the Knights Templar and the Teutonic Order.'],
['Exploring the world','I love travelling, learning languages and finding out how people live. Back home, I play the violin and piano. In winter, I snowboard.'],
['Building products','I sketch an idea, then use AI to help me code a prototype. I test my assumptions with people, refine the design and build the app.']
];
const pi=Math.PI,sin=Math.sin,cos=Math.cos,cl=x=>Math.max(0,Math.min(x,1)),ease=x=>cl(x)**2*(3-2*cl(x));
const petals=[],bars=[],motions=entries.map(()=>[]);
function generate(k){
 const groups=[[],[],[],[],[]];
 const path=(g,...p)=>groups[g].push(p);
 const motion=(g,fn)=>{
  const p=groups[g].at(-1),src=p.slice();
  motions[k].push(amount=>{
   p.alpha=1;p.glow=0;
   for(let i=0;i<src.length;i++)p[i]=src[i];
   if(amount)fn(p,clock,amount);
  });
 };
 const line=(g,x,y,u,v)=>path(g,x,y,u,v);
 const arc=(g,x,y,a,b,start=pi,end=2*pi)=>{let p=[];for(let i=0;i<=24;i++){let t=start+(end-start)*i/24;p.push(x+a*cos(t),y+b*sin(t))}path(g,...p)};
 const box=(g,x,y,w,h)=>path(g,x,y+h,x,y,x+w,y,x+w,y+h);
 function tower(x,y,w,b,spire){
  box(1,x-w,y,w*2,b-y);path(1,x-w-4,y,x,y-spire,x+w+4,y,x-w-4,y);
  line(2,x,y-spire-10,x,y);line(2,x-w,y+6,x+w,y+6);
  for(let i=-1;i<=1;i++){let a=x+i*w*.55;arc(2,a,y+21,2.4,5);box(2,a-2.4,y+21,4.8,11)}
  for(let h=y+43;h<b-6;h+=17)line(2,x-1,h,x-1,h+6)
 }
 function town(x,u,y,seed){
  for(let j=0;x<u;j++){let w=12+Math.abs(sin(j*57+seed))*21,h=9+Math.abs(cos(j*32+seed))*22;
   path(0,x,y,x,y-h,x+w*.42,y-h-5,x+w,y-h,x+w,y);
   for(let a=x+5;a<x+w-3;a+=6)line(0,a,y-h+5,a,y-h+9);x+=w+2}
 }
 function ridge(points,rows){
 for(let j=0;j<rows;j++){let p=[];for(let i=0;i<points.length-2;i+=2){
 let [x,y,a,b]=points.slice(i,i+4);
 for(let t=0;t<1;t+=.08){let X=x+(a-x)*t,Y=y+(b-y)*t;p.push(X,Y+(245-Y)*j/(rows+2)+sin(X*.081+j*.8)*3+sin(X*.27)*1.3)}}
 path(0,...p)}
 }
 if(k===0){
 ridge([0,154,100,181,173,165,238,183,327,208,382,198,475,234,617,227,768,164,846,175,949,145,1000,164],5);
 town(40,245,242,5);town(774,960,242,3);
 for(let x of [307,693]){
 path(1,x-28,247,x-4,38,x+4,38,x+28,247,x+19,247,x,106,x-19,247,x-28,247);
 line(1,x-17,204,x+17,204);line(2,x-21,235,x+21,235);
 for(let j=0;j<17;j++)for(let d of [-1,1])line(2,x+d*(5+j*.52),47+j*5.2,x+d*(184-8.8*j),187);
 for(let j=0;j<4;j++){
  line(4,x-5-j,49+j*11,x+5+j,49+j*11);
  motion(4,(p,t,a)=>p.alpha-=a*.44*(.5+.5*cos(t*2.7-j*.88)));
 }
 }
 for(let y of [187,192,195])line(1,6,y,994,y);
 for(let x of [67,139,220,780,861,933])box(2,x,195,5,50);
 }else if(k===1){
 town(30,216,232,3);town(772,940,232,4);
 for(let d of [-1,1]){
 const X=a=>500+d*a;
 path(1,X(491),204,X(205),204,X(90),82,X(80),84,X(185),220,X(491),220);
 for(let j=0;j<14;j++){let a=j/14;line(2,X(205-115*a),204-122*a,X(185-105*a),220-136*a);line(2,X(205-115*a),204-122*a,X(185-105*(a+1/14)),220-136*(a+1/14))}
 for(let i of [204,334,464]){box(1,X(i)-12,218,24,28);if(i<460)arc(1,X(i+65),244,54,22)}
 for(let i=231;i<480;i+=46){let x=X(i);line(2,x,182,x,203);arc(2,x,179,3,4,0,2*pi);motion(2,(p,t,a)=>p.glow=a*(.55+.45*sin(t*1.65+x*.022)))}
 }
 tower(531,151,15,243,29);box(1,524,101,14,24);line(1,531,27,531,105);path(1,524,101,531,57,538,101);
 arc(1,531,173,8,8,0,2*pi);line(2,531,172,535,170);
 for(let x of [420,568]){box(1,x,202,48,41);arc(1,x+24,202,24,31);line(2,x+24,158,x+24,172);for(let a=5;a<48;a+=8)line(2,x+a,210,x+a,239)}
 for(let x of [145,844]){box(1,x-24,148,48,55);arc(1,x,148,24,26);line(1,x,111,x,122);for(let i=-2;i<3;i++)line(2,x+i*9,155,x+i*9,199)}
 }else if(k===2){
 ridge([0,94,58,66,156,121,218,92,289,134,355,113,480,191,585,133,681,99,728,109,822,47,868,73,920,52,1000,92],8);
 town(12,332,242,5);town(627,970,242,9);
 tower(414,147,17,243,34);tower(539,147,17,243,34);
 path(1,431,243,431,191,476,166,522,191,522,243);
 arc(1,476,198,12,12,0,2*pi);arc(1,476,226,11,14);box(2,465,226,22,17);
 for(let j=0;j<12;j++){let a=j*pi/6;line(2,476,198,476+11*cos(a),198+11*sin(a))}
 town(334,390,243,2);town(556,620,243,3);
 path(1,749,235,766,170,766,235,749,235,790,235,784,242,746,242,739,235,749,235);path(2,771,186,771,231,790,231,771,186);
 const rock=(p,t,a)=>{
  const angle=.049*sin(1.9*t)*a;
  for(let i=0;i<p.length;i+=2){
   const x=p[i]-766,y=p[i+1]-239;
   p[i]+=a*12*sin(.52*t)-y*angle;
   p[i+1]+=a*2.1*sin(1.9*t+.9)+x*angle;
  }
 };
 motion(1,rock);motion(2,rock)
 }else if(k===3){
 ridge([0,192,110,179,200,197,311,177,422,161,515,190,733,136,923,145,1000,171],4);
 town(16,190,243,5);town(672,943,190,6);
 path(1,59,222,247,222,398,200,608,200,701,186,945,186,987,221);
 for(let x of [380,591,680,850]){box(1,x,166,38,77);box(1,x-3,159,44,8);for(let i=6;i<36;i+=9)line(2,x+i,178,x+i,188)}
 tower(506,123,20,198,34);arc(2,506,149,9,9,0,2*pi);line(2,506,149,512,151);
 motion(2,(p,t,a)=>{p[2]+=a*(6.32*cos(.32+t*pi/30)-6);p[3]+=a*(6.32*sin(.32+t*pi/30)-2)});
 tower(787,101,13,157,49);
 for(let j=0;j<4;j++)arc(1,102+j*72,245,35,20);
 for(let j=0;j<27;j++)line(2,439+j*8,209,439+j*8,215)
 }else if(k===4){
 ridge([0,186,127,162,200,182,300,169,480,179,646,155,722,141,860,165,965,135,1000,151],5);
 for(let x of [280,385,615,720])tower(x,x===385||x===615?103:153,25,244,x===385||x===615?58:42);
 box(1,410,142,180,102);for(let x=410;x<586;x+=16)box(2,x,135,9,7);
 path(1,468,244,468,205,478,186,500,174,522,186,532,205,532,244);
 for(let i=0;i<8;i++)line(2,475+i*7,203-19*sin(i*pi/7),475+i*7,243);
 for(let x of [310,644]){box(1,x,181,46,63);for(let j=0;j<5;j++)box(2,x+j*10,175,6,6)}
 for(let x of [385,615]){
  let flag=[x,46,x,23];
  for(let i=1;i<=16;i++)flag.push(x+i*31/16,23+i*6/16);
  for(let i=15;i>=0;i--)flag.push(x+i*31/16,36-i*7/16);
  path(4,...flag);
  motion(4,(p,t,a)=>{
   for(let i=4;i<p.length;i+=2){
    let u=(p[i]-x)/31;
    p[i+1]+=a*u*(4.4*sin(4*t-6*u+x)+1.4*sin(6*t-9*u));
    p[i]-=a*u*1.6*(1+cos(4*t+x));
   }
  });
 }
 }else if(k===5){
 ridge([0,151,135,105,260,165,371,96,460,164,580,80,708,130,870,85,1000,164],4);
 path(1,5,217,127,164,190,183,300,123,338,137,451,39,533,106,558,93,645,163,730,131,780,157,888,114,995,201);
 path(1,380,101,419,84,409,116,455,83,490,114,483,87,519,97);
 path(2,451,39,442,68,455,83,440,121,460,149,442,181);
 path(2,558,93,555,125,611,171,579,161,596,180);
 for(let j=0;j<13;j++)line(2,452+j*4,45+j*3.25,478+j*4,75+j*3);
 for(let i=0;i<6;i++){let p=[];for(let x=0;x<=1000;x+=10)p.push(x,219+24*sin(x/166+3)+i*(6+2*cos(x/100)));path(0,...p)}
 for(let [x,h] of [[121,47],[164,72],[202,37],[227,52],[739,45],[778,66],[809,50],[861,87],[903,52]]){
 let y=219+24*sin(x/166+3);line(1,x,y-h,x,y);
 for(let j=1;j<=6;j++){let w=h*(.04+j*.028),u=y-h+j*h*.123;path(2,x-w,u+w*.91,x,u,x+w,u+w*.91)}
 }
 for(let off of [0,5]){let p=[];for(let j=0;j<=96;j++){let z=j/96;p.push(572+off+(10+z*85)*sin(11*z),200+z*107)}path(off?3:4,...p)}
 for(let i=0;i<2;i++)line(1,691,131+i*3,985,28+i*3);
 const lift=(p,t,a)=>{const dx=46*a*sin(t*.24);shift(p,dx,-dx*103/294)};
 for(let x of [761,910]){let y=131-(x-691)*103/294;path(1,x,y,x,y+11,x-7,y+16,x-15,y+16,x-19,y+22,x-19,y+39,x-14,y+44,x+14,y+44,x+19,y+39,x+19,y+22,x+15,y+16,x-7,y+16);line(2,x-19,y+33,x+19,y+33);motion(1,lift);motion(2,lift);line(2,x,y+16,x,y+33);motion(2,lift)}
 for(let j=0;j<36;j++){let x=76+(j*157)%843,y=41+(j*47)%144;line(3,x,y,x+.7,y+1);
  motion(3,(p,t,a)=>{
   const h=(y+t*(10+j%9))%273;
   if(a<1)p.alpha=Math.abs(2*a-1);
   a=a>.5?1:0;
   shift(p,a*(9*sin(t*.86+j)+4*sin(t*.4+j)),a*(h-y));
   p.alpha-=a*(1-ease(h/24)*ease((273-h)/44));
  })}
 }else{
 const rect=(g,x,y,w,h,r)=>{let p=[];for(let j=0;j<4;j++)for(let n=0;n<=8;n++){let a=pi*(1+j/2+n/16);p.push(x+(j===0||j===3?r:w-r)+r*cos(a),y+(j<2?r:h-r)+r*sin(a))}path(g,...p,p[0],p[1])};
 const ring=(g,x,y,r)=>arc(g,x,y,r,r,0,2*pi);
 const wave=(x,y,n,dx,h,g)=>{for(let i=0;i<n;i++){let a=3+h*Math.sin(pi*i/(n-1))*(.48+.38*cos(i*.77)+.12*sin(i*1.9));line(g,x+i*dx,y-a,x+i*dx,y+a);if(g===4)bars.push([groups[g].at(-1),i,a])}};
 for(let j=0;j<17;j++)for(let i=0;i<15;i++)line(0,68+j*16,48+i*16,69+j*16,48+i*16);
 rect(1,111,82,178,154,14);line(2,128,103,179,103);line(3,128,111,158,111);
 rect(3,128,128,144,55,2);wave(135,155,27,5,21,1);
 for(let x of [128,272])for(let y of [128,183])rect(4,x-3,y-3,6,6,0);
 ring(2,200,209,14);path(2,197,203,205,209,197,215,197,203);line(2,165,204,165,214);line(2,235,204,235,214);
 path(1,256,166,269,210,277,193,296,191,256,166);
 motion(1,(p,t,a)=>shift(p,a*6*sin(t*1.4),a*4*sin(t*1.8)));
 for(let j=0;j<18;j++){let p=[],a=j*pi/18;for(let i=0;i<=80;i++){let t=i*pi/40,x=107*cos(t),y=51*sin(t);p.push(495+x*cos(a)-y*sin(a),160+x*sin(a)+y*cos(a))}const group=j%3===0?4:3;groups[group].push(p);petals.push([p,p.slice()])}
 path(1,470,176,483,143,486,143,499,176);line(1,475,165,494,165);line(1,511,143,511,176);line(1,505,143,517,143);line(1,505,176,517,176);
 for(let x of [313,618]){line(2,x,160,x+56,160);path(2,x+48,152,x+56,160,x+48,168)}
 rect(1,702,22,146,276,24);rect(2,707,27,136,266,20);rect(2,757,35,36,7,3.5);
 path(1,724,57,730,63,736,57);for(let x of [815,820,825])ring(2,x,60,1);
 wave(721,119,37,3,44,4);
 line(2,722,172,775,172);line(3,775,172,828,172);ring(4,775,172,3);
 ring(1,775,214,21);path(1,770,205,784,214,770,223,770,205);
 for(let x of [731,819]){let d=x<775?-1:1;path(2,x-5*d,207,x+5*d,214,x-5*d,221,x-5*d,207);line(2,x+6*d,207,x+6*d,221)}
 line(2,752,284,798,284);
 for(let x of [868,894,921]){let y=114+(x-868)*1.6;path(2,x-6,y,x,y-2,x+2,y-9,x+4,y-2,x+10,y,x+4,y+2,x+2,y+9,x,y+2,x-6,y);
  motion(2,(p,t,a)=>{
   const pulse=a*(.5+.5*sin(t*2.8-x*.073));
   p.alpha-=.62*pulse;
   for(let i=0;i<p.length;i+=2){p[i]-=.38*pulse*(p[i]-x-2);p[i+1]-=.38*pulse*(p[i+1]-y)}
  })
 }
 }
 if(k<5)for(let j=0;j<42;j++){let x=60+(j*137)%852,y=256+(j*31)%48;let w=12+49*(1+sin(j*3.2));
  let ripple=[];
  for(let i=0;i<=10;i++)ripple.push(x+w*i/10,y);
  path(3,...ripple);
  motion(3,(p,t,a)=>{
   const phase=t*(1.46+j%4*.19)+j*2.4;
   p.alpha-=a*.52*(.5+.5*sin(phase));
   for(let i=0;i<p.length;i+=2){
    p[i]+=a*(10*cos(phase*.63)+.14*w*(i/20-.5)*sin(phase));
    p[i+1]+=a*(1.45*sin(phase-p[i]*.095)+.6*cos(phase));
   }
  })}
 if(k<5)for(let j=0;j<5;j++){let x=106+(j*79+k*81)%760,y=53+25*sin(j*4+k);path(3,x,y,x+7,y+3,x+11,y+7,x+16,y+3,x+24,y+1);
  motion(3,(p,t,a)=>{
   if(a<1)p.alpha=Math.abs(2*a-1);
   a=a>.5?1:0;
   const glide=(t*(22+j*1.5)+x+40)%1080-40;
   const beat=(.5+.5*sin(t*(6+j*.31)+j))*(.55+.45*cos(t*1.6+j));
   shift(p,a*(glide-x),a*(7*sin(t*.87+j)+2*beat));
   p[1]+=a*12*beat;p[9]+=a*11*beat;
   p[3]+=a*4*beat;p[7]+=a*4*beat;
  })}
 return groups
}
const scenes=entries.map((_,k)=>generate(k).map(group=>group.sort((a,b)=>a[0]-b[0])));
const sun=[[534,118],[722,111],[328,91],[294,114],[529,81],[306,72],[495,160]];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let current=-1,frame=0,last=-1,goal=0,position=0;
const nav=$('.waypoints');
let pin=0,jumpFrame=0,layoutWidth=innerWidth,heldScene=null,release=0;
function releaseScene(){heldScene=null;clearTimeout(release)}
function keepScene(){
 if(layoutWidth!==innerWidth){
  if(visible && current>=0 && !jumpFrame)heldScene=current;
  layoutWidth=innerWidth;
 }
 if(heldScene===null)return;
 clearTimeout(release);release=setTimeout(releaseScene,450)
}
function cancelJump(){releaseScene();cancelAnimationFrame(jumpFrame);jumpFrame=0}
for(const ev of ['wheel','touchstart','keydown','pointerdown'])addEventListener(ev,cancelJump,{passive:true});
function jump(i){
 cancelJump();
 const ratio=i/(entries.length-1),start=performance.now(),from=scrollY;
 const duration=reduce.matches?0:460+Math.abs(i-current)*85;
 function step(now){
  const r=journey.getBoundingClientRect(),to=scrollY+r.top-pin+ratio*(r.height-$('.panorama').offsetHeight)*.94;
  const f=duration?ease((now-start)/duration):1;
  window.scrollTo({top:from+(to-from)*f,behavior:'instant'});
  if(f<1)jumpFrame=requestAnimationFrame(step);else jumpFrame=0;
 }
 jumpFrame=requestAnimationFrame(step)
}
const controls=entries.map(([label],i)=>{let b=document.createElement('button');b.type='button';b.setAttribute('aria-label',label);b.title=label;b.onclick=()=>jump(i);nav.append(b);return b});
let visible=false,lastPaint=0,clock=0,previous=0;
function shift(p,x,y){for(let i=0;i<p.length;i+=2){p[i]+=x;p[i+1]+=y}}
function animateProduct(amount){
 const a=clock*pi/16,c=cos(a),s=sin(a);
 for(const [p,src] of petals){
  for(let i=0;i<src.length;i+=2){
   const x=src[i]-495,y=src[i+1]-160;
   p[i]=src[i]+amount*(x*(c-1)-y*s);
   p[i+1]=src[i+1]+amount*(x*s+y*(c-1));
  }
 }
 for(const [p,i,base] of bars){
  const envelope=sin(pi*i/36);
  const amplitude=3+44*envelope*(.49+.26*cos(.53*i-4.9*clock)+.14*sin(.91*i+6.6*clock)+.1*cos(.21*i-2.7*clock));
  const h=base+(amplitude-base)*amount;
  p[1]=119-h;p[3]=119+h;
 }
}
function paint(pos){
 const k=Math.min(entries.length-2,Math.floor(pos)),raw=pos-k,t=reduce.matches?Math.round(raw):ease((raw-.22)/.56);
 if(k===5)animateProduct(reduce.matches?0:ease((t-.58)/.42));
 const active=k+Math.round(t);
 // Return outgoing strokes to their original coordinates before morphing.
 if(current>=0&&current!==active)for(const run of motions[current])run(0);
 const amount=reduce.matches?0:1-ease(Math.min(t,1-t)/.46);
 for(const run of motions[active])run(amount);
 if(active!==current){
  current=active;controls.forEach((b,i)=>i===active?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
  $('.travel-copy strong').textContent=entries[active][0];$('.travel-copy span').textContent=entries[active][1];
  $('.travel-question').innerHTML=(russian?['Откуда <em>я родом?</em>','Чем я <em>увлекаюсь?</em>','Как я воплощаю <em>идеи в жизнь?</em>']:['Where do I <em>come from?</em>','What draws me <em>in?</em>','How do I bring <em>ideas to life?</em>'])[active===6?2:active>=4?1:0];
 }
 if(pos!==last||reduce.matches)$('.travel-copy').style.opacity=1-Math.pow(sin(pi*t),6)*.6;
 const scale=canvas.width/1000;
 ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,1000,320);
 const mix=(a,b,q=t)=>a+(b-a)*q,ink=getComputedStyle($('.panorama')).color;
 const pink=document.documentElement.dataset.theme==='pink'?'#39112d':'#e92e8c';
 ctx.save();ctx.fillStyle=pink;
 // Split each stripe into small ribbons. Stagger the flight along the arc.
 for(let row=0;row<27;row++){
  const y=row*3-39,r=Math.sqrt(1600-y*y),h=2.7-(y+39)/49;
  if(raw<=.12||raw>=.88||reduce.matches){
   if(k===5&&t===1)continue;
   ctx.globalAlpha=.94;ctx.fillRect(sun[k+t][0]-r,sun[k+t][1]+y,2*r,h);continue;
  }
  for(let j=0;j<4;j++){
   const id=row*4+j,phase=id*2.399963,delay=.16*row/26+.08*j/3+.055*(1+sin(phase));
   const u=cl((ease((raw-.12)/.76)-delay)/.65),q=ease(u),open=sin(pi*q),w=r/2;
   const a=phase+q*pi*.72,rx=cos(a)*(42+id%11*5),ry=sin(a)*(30+id%7*4);
   const length=w*(1-.82*open),offset=(j-1.5)*w;
   const destX=k===5?495+cos(phase)*80:sun[k+1][0]+offset;
   const destY=k===5?160+sin(phase)*80:sun[k+1][1]+y;
   const x=mix(sun[k][0]+offset,destX,q)+rx*open;
   const yy=mix(sun[k][1]+y,destY,q)+ry*open-18*open;
   ctx.save();ctx.translate(x,yy);ctx.rotate(open*(.62*sin(a)+.2));
   ctx.globalAlpha=.94*(1-.24*open)*(k===5?1-ease((u-.62)/.38):1);
   ctx.fillRect(-length/2-.2,0,length+.4,h+open*.55);ctx.restore()
  }
 }
 ctx.restore();
 ctx.lineJoin='round';ctx.lineCap='round';
 const weight=canvas.clientWidth<540?1.52:1;
 function draw(a,b,g,i){
 if((t===1&&!b)||(t===0&&!a))return;
 const left=a||b,right=b||a;
 const u=ease(t+(sin(i*7.7+g)*.11)*sin(pi*t));
 const n=Math.max(left.length,right.length)/2;
 const at=(p,j,z)=>{let x=j*(p.length/2-1)/(n-1),m=Math.floor(x)*2+z;return mix(p[m],p[m+2]??p[m],x%1)};
 const base=mix(left[0],right[0],u);
 const opacity=(a?1:u)*(b?1:1-u);if(opacity<.003)return;
 ctx.globalAlpha=[.36,.98,.79,.53,1][g]*opacity;
 ctx.strokeStyle=g===4?pink:ink;ctx.lineWidth=[.85,1.65,1.03,1.12,2.1][g]*weight;
 ctx.beginPath();
 const stroke=t<.5?a:b;
 ctx.globalAlpha*=stroke?.alpha??1;
 if(t===0||t===1){
  ctx.moveTo(stroke[0],stroke[1]);
  for(let j=2;j<stroke.length;j+=2)ctx.lineTo(stroke[j],stroke[j+1]);
  ctx.stroke();
  if(stroke.glow){
   ctx.fillStyle=pink;ctx.globalAlpha=stroke.glow*.9;ctx.fill();
   ctx.beginPath();ctx.arc(stroke[0]-3,179,7,0,2*pi);ctx.globalAlpha*=.16;ctx.fill()
  }
  return
 }
 for(let j=0;j<n;j++){
 let x=mix(at(left,j,0),at(right,j,0),u),y=mix(at(left,j,1),at(right,j,1),u);
 if(!a||!b){x=mix(base,x,opacity);y=mix(247,y,opacity)}
 y+=sin(pi*u)*(sin(x*.016+i*.49)*18-14);
 if(!j)ctx.moveTo(x,y);else ctx.lineTo(x,y)
 }
 ctx.stroke()
 }
 for(let g of [0,1,2,3,4]){
 let A=scenes[k][g],B=scenes[k+1][g],n=Math.max(A.length,B.length);
 for(let i=0;i<n;i++){
 let pick=L=>Math.floor((i+1)*L.length/n)>Math.floor(i*L.length/n)?L[Math.floor(i*L.length/n)]:null;
 draw(pick(A),pick(B),g,i)
 }}
 ctx.globalAlpha=1;
 const fade=ctx.createLinearGradient(0,0,1000,0);
 ['transparent','black','black','transparent'].forEach((v,i)=>fade.addColorStop([0,.09,.91,1][i],v));
 ctx.globalCompositeOperation='destination-in';ctx.fillStyle=fade;ctx.fillRect(0,0,1000,320);ctx.globalCompositeOperation='source-over'
}
function tick(now){
 frame=0;position=reduce.matches?goal:position+(goal-position)*.22;if(Math.abs(goal-position)<.001)position=goal;
 const live=visible&&!reduce.matches&&!document.hidden;
 if(live&&previous)clock+=Math.min(.08,(now-previous)/1000);
 previous=live?now:0;
 if(position!==last||live&&(position>5.5||now-lastPaint>=32)){paint(position);last=position;lastPaint=now}
 if(goal!==position||live)frame=requestAnimationFrame(tick)
}
function update(force=false){
 if(force===true){keepScene();pin=Math.max(0,Math.floor((innerHeight-$('.panorama').offsetHeight)/2)-10);journey.parentElement.style.setProperty("--pin",pin+"px")}
 const rect=journey.getBoundingClientRect();
 if(heldScene!==null&&!jumpFrame){
  let diff=rect.top-pin+heldScene/(entries.length-1)*(rect.height-$('.panorama').offsetHeight)*.94;
  if(Math.abs(diff)>1)scrollTo({top:scrollY+diff,behavior:'instant'})
 }
 goal=(entries.length-1)*cl((pin-rect.top)/Math.max(1,(rect.height-$('.panorama').offsetHeight)*.94));
 if(heldScene!==null)goal=heldScene;
 if(force===true){let w=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2.5));canvas.width=w;canvas.height=Math.round(w*.32);position=goal;last=-1}
 if(!frame&&last!==goal)frame=requestAnimationFrame(tick)
}
function wake(){previous=0;last=-1;update()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(canvas);
document.addEventListener('visibilitychange',wake);
reduce.addEventListener('change',wake);
new ResizeObserver(()=>update(true)).observe($('.panorama'));
new MutationObserver(()=>update(true)).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
addEventListener('resize',()=>update(true));addEventListener('scroll',update,{passive:true});addEventListener('load',()=>update(true));update(true);
})();