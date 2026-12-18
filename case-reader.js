(()=>{
const article=document.querySelector('article.case-study');
if(!article)return;
const ru=document.documentElement.lang==='ru';
const name=location.pathname.split('/').filter(Boolean).pop();
const indexes={
 amaurel:[[2,'Mixed feelings','Смешанные чувства'],[3,'Visual design','Визуальный язык'],[4,'Note entry','Заметка'],[5,'Session mode','Режим встречи']],
 elsewhere:[[2,'Research','Исследование'],[3,'Product design','Логика продукта'],[4,'Interface','Интерфейс'],[5,'Key decision','Ключевое решение'],[6,'Payment status','Статусы'],[7,'Other scenarios','Другие сценарии']],
 remate:[[2,'Research','Исследование'],[3,'Find a match','Поиск игры'],[5,'Payments','Оплата'],[7,'Invitations','Приглашения'],[8,'Book a court','Бронь корта']],
 track:[[1,'Research','Исследование'],[2,'Chart details','Детализация'],[3,'Templates','Шаблоны'],[4,'Library','Библиотека'],[5,'Editing','Настройка'],[6,'States','Состояния']],
 nova:[[2,'Requirements','Требования'],[3,'Resume','Возврат'],[4,'Verification','Проверка'],[6,'Deposit','Депозит'],[7,'Validation','Прототип']],
 copilot:[[1,'Research','Исследование'],[2,'Review','Решение'],[3,'Scan mode','Режим проверки'],[4,'Stages','Статусы']]
};
if(!indexes[name])return;
if (article.querySelector('h2#job-graph') && article.querySelector('h2#prototype')) {
  const overview=indexes[name];
  indexes[name]=[overview[0],[2,'Job Graph','Job Graph'],[3,'Prototype','Прототип'],
    ...overview.slice(1).map(([i,en,r])=>[i+2,en,r])];
}
const heads=[...article.querySelectorAll('h2')];
const links=[[0,'Overview','О проекте'],...(['track','copilot'].includes(name)?[]:[[1,'Context','Контекст']]),...indexes[name],[heads.length-1,...(name==='elsewhere'?['Next steps','Что дальше']:['Outcome','Результат'])]];
if(article.dataset.chapters==='compact'){
  links.splice(0,links.length,...heads.map((h,i)=>[i,h.textContent.trim(),h.textContent.trim()]));
}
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
["Владивосток","Я родилась на Дальнем Востоке, во Владивостоке. А после школы переехала на другой конец страны, в Петербург."],
["Санкт-Петербург","Здесь я выучилась на прикладного лингвиста, а потом окончила магистратуру по информационной безопасности в ИТМО (самый лучший университет, на мой взгляд)."],
["Черногория","Потом я переехала в Черногорию. Почти два года жила там, работала ML-инженером и занималась компьютерным зрением."],
["Белград","А затем был Белград. Здесь я перешла в дизайн и начала проектировать мобильные приложения на фрилансе."],
["Древний Рим","Моя Римская империя — это Римская империя."],
["Средневековье","Вижу замок — и мне уже надо знать, кто его построил и что там происходило. А если в истории замешаны тамплиеры или Тевтонский орден, я пропала."],
["Мир вокруг","Путешествую, рисую эскизы, играю на скрипке и фортепиано, катаюсь на сноуборде и учу квенья. Да, эльфийский."],
["Создаю продукты","Люблю, когда из «А что, если…» получается «Смотри, работает!». Рисую эскиз, с помощью ИИ пишу код прототипа и проверяю идею с пользователями."]
]:[
['Vladivostok','I was born in the Russian Far East, on the Pacific coast.'],
['St Petersburg','I moved across the country and spent seven years here. I studied linguistics, then earned a master’s in information security.'],
['Montenegro','I spent nearly two years in Montenegro. While living there, I worked as a machine learning engineer specialising in computer vision.'],
['Belgrade','In Belgrade, I designed mobile apps as a freelancer. One question I worked on in remate was who pays if the fourth player never shows up.'],
['Ancient Rome','My Roman Empire is the Roman Empire.'],
['Medieval history','Show me a castle and I’ll want to know who built it. I’m particularly drawn to the Knights Templar and the Teutonic Order.'],
['Exploring the world','I travel, sketch, play the violin and piano, and snowboard in winter. I’m also learning Quenya. Yes, Elvish.'],
['Building products','I sketch an idea, then use AI to help me code a prototype. I test my assumptions with people, refine the design and build the app.']
];
const pi=Math.PI,sin=Math.sin,cos=Math.cos,cl=x=>Math.max(0,Math.min(x,1)),ease=x=>cl(x)**2*(3-2*cl(x));
const productIndex=entries.length-1;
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
 // Golden Horn: twin splayed pylons, cargo cranes and a passing ship.
 for(let x of [293,707]){
  for(let d of [-1,1]){
   const X=u=>x+d*u;
   path(1,X(4),246,X(4),192,X(31),36,X(38),36,X(13),193,X(15),246,X(4),246);
   line(2,X(35),39,X(9),189);
   for(let j=0;j<15;j++)line(2,X(36-j*1.17),45+j*6.4,X(201-j*11.7),187);
   for(let j=0;j<3;j++){
    line(4,X(31-j*1.8),42+j*10,X(38-j*1.8),42+j*10);
    motion(4,(p,t,a)=>p.alpha-=a*.44*(.5+.5*cos(t*2.7-j*.88)));
   }
  }
  box(1,x-21,237,42,10);line(1,x-12,156,x+12,156);
 }
 for(let x of [83,144,845,898]){
  const y=122+12*cos(x);
  path(1,x-8,187,x-4,y,x+4,y,x+9,187);
  path(1,x-20,y+11,x+42,y-23,x-3,y+17,x-20,y+11);
  line(2,x+39,y-20,x+39,y+8);line(2,x-3,y,x-9,y-14);line(2,x-9,y-14,x+31,y-16);
 }
 path(1,418,231,565,231,550,245,431,245,418,231);
 box(1,445,219,66,12);box(2,454,211,28,8);line(2,462,202,462,211);
 for(let x=452;x<507;x+=8)line(2,x,224,x+3,224);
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
 // Tiered baroque belfry and needle spire between the bridge leaves.
 const cx=490;
 for(let [y,w,h] of [[174,25,69],[141,18,31],[115,12,24],[96,7,17]]){
  box(1,cx-w,y,2*w,h);
  box(1,cx-w-4,y-4,2*w+8,4);
  for(let d of [-1,1])line(2,cx+d*(w-4),y+2,cx+d*(w-4),y+h);
  arc(2,cx,y+10,w*.34,7);box(2,cx-w*.34,y+10,w*.68,h*.38)
 }
 path(1,465,170,472,155,472,170,508,170,508,155,515,170);
 arc(1,cx,92,8,11);path(1,486,83,490,20,494,83);line(2,490,11,490,27);
 path(2,490,17,483,12,487,20,495,15);
 arc(1,cx,199,10,10,0,2*pi);line(2,490,199,496,195);line(2,490,199,487,193);
 for(let x of [444,563]){
  const h=x===444?186:163;
  box(1,x-17,h,34,243-h);arc(1,x,h,17,22);
  box(2,x-5,h-31,10,10);arc(1,x,h-31,5,7);line(2,x,h-48,x,h-38);line(2,x-4,h-44,x+4,h-44);
  for(let i=-1;i<=1;i++){arc(2,x+i*10,h+11,3,6);box(2,x+i*10-3,h+11,6,14)}
 }
 box(1,515,211,95,32);path(1,515,211,539,197,590,197,610,211);
 for(let x=523;x<609;x+=10)line(2,x,219,x,236);
 for(let x of [145,844]){
  box(1,x-24,148,48,55);arc(1,x,148,24,26);line(1,x,111,x,122);
  for(let i=-2;i<3;i++)line(2,x+i*9,155,x+i*9,199)
 }
 }else if(k===2){
 ridge([0,94,58,66,156,121,218,92,289,134,355,113,480,191,585,133,681,99,728,109,822,47,868,73,920,52,1000,92],8);
 town(12,332,242,5);town(627,970,242,9);
 // Kotor: paired belfries with open arches, rose window and vaulted porch.
 for(const x of [408,544]){
  const y=x===408?92:98;
  box(1,x-18,y,36,243-y);
  for(let h of [y,y+34,y+67,194])box(1,x-21,h-4,42,4);
  for(let h of [y+13,y+46])for(let u of [x-7,x+7]){
   arc(1,u,h,4.7,8);box(2,u-4.7,h,9.4,14)
  }
  path(1,x-17,y-5,x-12,y-13,x-8,y-23,x+8,y-23,x+12,y-13,x+17,y-5);
  arc(1,x,y-23,8,10);line(2,x,y-44,x,y-33);line(2,x-4,y-40,x+4,y-40);
  for(let u of [x-12,x+12])line(2,u,y+69,u,242);
  arc(2,x,215,7,11);box(2,x-7,215,14,28);
 }
 path(1,426,151,476,124,526,151);path(2,426,157,476,130,526,157);
 for(let r of [5,17,20])arc(1,476,166,r,r,0,2*pi);
 for(let i=0;i<12;i++){let a=i*pi/6;line(2,476+5*cos(a),166+5*sin(a),476+17*cos(a),166+17*sin(a))}
 box(1,426,195,100,6);
 for(let x=428;x<526;x+=6)line(2,x,188,x,195);
 line(2,426,188,526,188);
 arc(1,476,244,48,41);arc(2,476,244,43,36);
 arc(1,476,228,12,14);box(2,464,228,24,15);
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
 town(16,190,243,5);town(685,748,190,6);town(899,952,190,6);
 path(1,59,222,247,222,398,200,608,200,701,186,945,186,987,221);
 for(let x of [380,591,680,850]){box(1,x,166,38,77);box(1,x-3,159,44,8);for(let i=6;i<36;i+=9)line(2,x+i,178,x+i,188)}
 tower(506,123,20,198,34);arc(2,506,149,9,9,0,2*pi);line(2,506,149,512,151);
 motion(2,(p,t,a)=>{p[2]+=a*(6.32*cos(.32+t*pi/30)-6);p[3]+=a*(6.32*sin(.32+t*pi/30)-2)});
 // Kalemegdan: Victor column, ramparts and the dome of Saint Sava.
 for(let [x,y,w,h] of [[315,192,52,16],[321,182,40,10],[327,95,28,87],[320,88,42,7],[325,82,32,6]])box(1,x,y,w,h);
 for(let x=332;x<355;x+=6)line(2,x,98,x,178);
 path(1,331,82,336,59,333,39,338,34,336,29,337,24,344,23,346,28,344,34,352,39,354,56,351,59,348,42,347,60,350,82,345,82,340,62,336,82,331,82);
 path(1,334,39,325,45,312,43,312,39,324,40,335,35);
 path(1,312,40,307,31,302,29,307,28,313,32,317,40);line(2,352,56,356,81);
 for(let x of [759,874,816]){
  let w=x===816?41:20,y=x===816?101:144;
  box(1,x-w,y,w*2,185-y);arc(1,x,y,w,w*.96);arc(2,x,y,w*.55,w*.96);
  line(1,x,y-w*.96-15,x,y-w*.96);line(2,x-5,y-w*.96-10,x+5,y-w*.96-10);
  line(2,x-w,y+5,x+w,y+5);
  for(let u=x-w+7;u<x+w-3;u+=10){arc(2,u,y+16,3,6);line(2,u-3,y+16,u-3,y+26);line(2,u+3,y+16,u+3,y+26)}
 }
 arc(1,816,180,31,42);arc(2,816,180,20,29);box(1,807,163,18,22);

 path(1,75,246,365,246,401,242,589,242,680,246,947,246);
 path(2,242,229,379,209,379,244);line(2,418,222,591,222);
 for(let x of [448,481,514,547]){arc(2,x,235,6,8);line(2,x-6,235,x-6,242);line(2,x+6,235,x+6,242)}
 for(let x=733;x<936;x+=16)box(2,x,180,8,6);
 for(let x of [628,730,911]){line(2,x,210,x,238);line(2,x+4,210,x+4,238)}
 for(let j=0;j<4;j++)arc(1,102+j*72,245,35,20);
 for(let j=0;j<27;j++)line(2,439+j*8,209,439+j*8,215)
 }else if(k===4){
  // Colosseum. Project the bays onto an ellipse, then step down the ruined outer wall.
  const bays=18;
  const X=i=>500+270*sin((i/bays-.5)*2.65);
  const Y=(i,y)=>y+((i/bays-.5)*2)**2*(155-y)*.19;
  function cornice(i,j,y,g=1){
   const pts=[];
   for(let q=i;q<=j;q+=.25)pts.push(X(q),Y(q,y));
   path(g,...pts)
  }
  for(const [tier,base] of [245,186,128].entries()){
   const end=tier===2?10:bays;
   cornice(0,end,base);cornice(0,end,base-5,2);
   for(let i=0;i<end;i++){
    const l=X(i),r=X(i+1),mid=(l+r)/2,w=r-l;
    const foot=Y(i+.5,base-5),spring=Y(i+.5,base-31);
    const vault=(g,inset)=>{
     const pts=[mid-w*inset,foot];
     for(let q=0;q<=14;q++){
      const a=pi*q/14;
      pts.push(mid-w*inset*cos(a),spring-(tier===0?17:15)*sin(a))
     }
     path(g,...pts,mid+w*inset,foot)
    };
    vault(1,.33);
    if(w>18){
     vault(0,.23);
     line(2,l,Y(i,base-5),l,Y(i,base-52));
     line(2,l-w*.08,spring,l+w*.08,spring);
     line(2,l-w*.10,Y(i,base-51),l+w*.10,Y(i,base-51));
     if(!tier){
      line(4,mid-w*.21,foot-3,mid+w*.21,foot-3);
      motion(4,(p,t,a)=>p.alpha=1-a+a*(.09+.91*Math.pow(.5+.5*cos(t*1.65-i*.47),6)));
     }
    }
   }
  }
  cornice(10,bays,129);cornice(10,bays,124,2);cornice(0,10,71);cornice(0,10,66,2);
  cornice(0,9,29);cornice(0,9,34,2);
  for(let i=0;i<9;i++){
   let x=X(i+.5),w=(X(i+1)-X(i))*.15;
   line(2,X(i),Y(i,34),X(i),Y(i,66));
   if(i%2===0)box(1,x-w,Y(i+.5,44),2*w,14);
   for(let q of [.2,.7])line(2,X(i+q),Y(i+q,30),X(i+q),Y(i+q,25))
  }
  path(1,X(9),29,505,40,516,40,519,54,532,55,X(10),Y(10,66),X(10),Y(10,129));
  line(1,X(0),Y(0,29),X(0),Y(0,245));line(1,X(bays),Y(bays,124),X(bays),Y(bays,245));
  // Distant inner ring, behind the broken edge.
  path(2,X(10),71,546,72,548,85,558,86,561,94,581,94,587,86,636,87,640,93,692,98,708,113,743,117,X(bays),Y(bays,124));
  for(let x=575;x<704;x+=18){
   let y=110+(x-578)*.069;
   arc(2,x,y,6,9);line(2,x-6,y,x-6,124);line(2,x+6,y,x+6,124)
  }
  for(let [x,h] of [[85,57],[221,55],[806,68],[849,107],[939,88]]){
   const bottom=241,y=bottom-h;
   path(2,x-2,bottom,x,y+19,x-13,y+8,x,y+14,x+12,y+7,x+3,y+20,x+2,bottom);
   const p=[];
   for(let i=0;i<=48;i++){
    let a=pi*i/24;
    p.push(x+(.32*h+1.4*cos(11*a))*cos(a),y+(.13*h+1.5*sin(9*a))*sin(a))
   }
   path(1,...p);motion(1,(p,t,a)=>shift(p,a*2.7*sin(t*1.6+x),a*sin(t+x)));
  }
  // Fragment of a temple and worn paving in the foreground.
  for(let x of [115,151,187]){
   box(1,x-10,230,20,11);box(1,x-7,124,14,106);box(1,x-11,117,22,7);
   for(let d of [-3,3])line(2,x+d,126,x+d,227)
  }
  path(1,98,117,98,100,172,100,180,104,197,105,202,117,98,117);line(2,99,110,197,110);
  line(2,24,243,243,243);line(2,757,243,986,243);
  for(let i=0;i<5;i++){
   let y=251+i*i*3.1;
   for(let x=40+(i%2)*35;x<948;x+=94){
    line(0,x,y,x+65+15*sin(x),y);
    if(i>0)line(0,x+30,y,x+30+(x-500)*.045,y+i*4)
   }
  }
 }else if(k===5){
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
 }else if(k===6){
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
 if(k<6&&k!==4)for(let j=0;j<42;j++){let x=60+(j*137)%852,y=256+(j*31)%48;let w=12+49*(1+sin(j*3.2));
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
 if(k<6)for(let j=0;j<5;j++){let x=106+(j*79+k*81)%760,y=k===4?15+4*sin(j*3):53+25*sin(j*4+k);path(3,x,y,x+7,y+3,x+11,y+7,x+16,y+3,x+24,y+1);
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
const sun=[[534,118],[722,111],[328,91],[294,114],[743,65],[529,81],[306,72],[495,160]];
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
 if(k===productIndex-1)animateProduct(reduce.matches?0:ease((t-.58)/.42));
 const active=k+Math.round(t);
 // Return outgoing strokes to their original coordinates before morphing.
 if(current>=0&&current!==active)for(const run of motions[current])run(0);
 const amount=reduce.matches?0:1-ease(Math.min(t,1-t)/.46);
 for(const run of motions[active])run(amount);
 if(active!==current){
  current=active;controls.forEach((b,i)=>i===active?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
  $('.travel-copy strong').textContent=entries[active][0];$('.travel-copy span').textContent=entries[active][1];
  $('.travel-question').innerHTML=(russian?['Откуда <em>я родом?</em>','Чем я <em>увлекаюсь?</em>','Как я воплощаю <em>идеи в жизнь?</em>']:['Where do I <em>come from?</em>','What draws <em>me in?</em>','How do I bring <em>ideas to life?</em>'])[active===productIndex?2:active>=4?1:0];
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
   if(k===productIndex-1&&t===1)continue;
   ctx.globalAlpha=.94;ctx.fillRect(sun[k+t][0]-r,sun[k+t][1]+y,2*r,h);continue;
  }
  for(let j=0;j<4;j++){
   const id=row*4+j,phase=id*2.399963,delay=.16*row/26+.08*j/3+.055*(1+sin(phase));
   const u=cl((ease((raw-.12)/.76)-delay)/.65),q=ease(u),open=sin(pi*q),w=r/2;
   const a=phase+q*pi*.72,rx=cos(a)*(42+id%11*5),ry=sin(a)*(30+id%7*4);
   const length=w*(1-.82*open),offset=(j-1.5)*w;
   const destX=k===productIndex-1?495+cos(phase)*80:sun[k+1][0]+offset;
   const destY=k===productIndex-1?160+sin(phase)*80:sun[k+1][1]+y;
   const x=mix(sun[k][0]+offset,destX,q)+rx*open;
   const yy=mix(sun[k][1]+y,destY,q)+ry*open-18*open;
   ctx.save();ctx.translate(x,yy);ctx.rotate(open*(.62*sin(a)+.2));
   ctx.globalAlpha=.94*(1-.24*open)*(k===productIndex-1?1-ease((u-.62)/.38):1);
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
 if(position!==last||live&&(position>productIndex-1.5||now-lastPaint>=32)){paint(position);last=position;lastPaint=now}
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
;(() => {
 const map = document.querySelector('.job-map');
 if (!map) return;
 const jobs = [...map.querySelectorAll('.jm-node')];
 const paths = [...map.querySelectorAll('path[data-source]')];
 const details = [...map.querySelectorAll('.jm-detail')];
 const branches = [[0,1,2,3,4,5],[0,2,3],[1,4,5],[0,2],[0,1,3,4],[1,5]];
 function choose(index) {
   const on = branches[index];
   jobs.forEach((job,i)=>{
     job.setAttribute('aria-pressed',String(i===index));
     job.removeAttribute('data-in');job.removeAttribute('data-out');
     details[i].hidden = i!==index;
   });
   paths.forEach((edge,i)=>{
     edge.toggleAttribute('data-lit',on.includes(i));
     if(!on.includes(i))return;
     jobs[+edge.dataset.source].setAttribute('data-out','');
     jobs[+edge.dataset.target].setAttribute('data-in','');
   });
 }
 jobs.forEach((job,i)=>{
   job.addEventListener('click',()=>{
     choose(i);
     if(!matchMedia('(max-width:680px)').matches) return;
     const bottom=details[i].getBoundingClientRect().bottom;
     const inset=window.visualViewport?.height || innerHeight;
     const delta=Math.min(job.getBoundingClientRect().top-68,bottom+101-inset);
     if(delta>0)window.scrollBy({top:Math.ceil(delta),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
   });
   job.addEventListener('keydown',event=>{
     if(event.altKey || event.ctrlKey || event.metaKey)return;
     const nav={'ArrowRight':(i+1)%6,'ArrowLeft':(i+5)%6,'ArrowUp':[0,0,0,1,1,2][i],'ArrowDown':[1,3,5,3,4,5][i],'Home':0,'End':5};
     if(!Object.hasOwn(nav,event.key))return;
     event.preventDefault();
     jobs[nav[event.key]].focus({preventScroll:true});
     choose(nav[event.key]);
   });
 });
 choose(4);
})();
