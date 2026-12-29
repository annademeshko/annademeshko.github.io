const apps={},media={"pic":"/assets/product-20261229/pic.webp","tbefore":"/assets/product-20261229/tbefore.webp","tdash":"/assets/product-20261229/tdash.webp","aa1":"/assets/product-20261229/aa1.webp","aa2":"/assets/product-20261229/aa2.webp","aa3":"/assets/product-20261229/aa3.webp","aa4":"/assets/product-20261229/aa4.webp","aa5":"/assets/product-20261229/aa5.webp","aa6":"/assets/product-20261229/aa6.webp","aa7":"/assets/product-20261229/aa7.webp","r1":"/assets/product-20261229/r1.webp","r2":"/assets/product-20261229/r2.webp","r3":"/assets/product-20261229/r3.webp","r4":"/assets/product-20261229/r4.webp","r5":"/assets/product-20261229/r5.webp","r6":"/assets/product-20261229/r6.webp","r7":"/assets/product-20261229/r7.webp","copilot-dark":"/assets/product-20261229/copilot-dark.webp","track-dark":"/assets/product-20261229/track-dark.webp","copilot-light":"/assets/product-20261229/copilot-light.webp","track-light":"/assets/product-20261229/track-light.webp","e0":"/assets/product-20261229/e0.svg","e1":"/assets/product-20261229/e1.svg","e2":"/assets/product-20261229/e2.svg","stage":"/assets/product-20261229/stage.png","feedback":"/assets/product-20261229/feedback.png?v=air33","badges":"/assets/product-20261229/badges.png","row":"/assets/product-20261229/row.png?v=air33","evidence":"/assets/product-20261229/evidence.png","inline":"/assets/product-20261229/inline.png","field":"/assets/product-20261229/field.png?v=air33","check":"/assets/product-20261229/check.png?v=air33","filters":"/assets/product-20261229/filters.png?v=air33","indicators":"/assets/product-20261229/indicators.png","select":"/assets/product-20261229/select.png","severity":"/assets/product-20261229/severity.png","dashboard":"/assets/product-20261229/dashboard.png","option":"/assets/product-20261229/option.png?v=air33","segment":"/assets/product-20261229/segment.png?v=air33","tabs":"/assets/product-20261229/tabs.png?v=air33","search":"/assets/product-20261229/search.png?v=air33","dropdown":"/assets/product-20261229/dropdown.png?v=air33","dates":"/assets/product-20261229/dates.png","pagination":"/assets/product-20261229/pagination.png?v=air33","sidebar":"/assets/product-20261229/sidebar.png","account":"/assets/product-20261229/account.png","switches":"/assets/product-20261229/switches.png","trlight":"/assets/product-20261229/trlight.png?v=air33","trdark":"/assets/product-20261229/trdark.png?v=air33","colight":"/assets/product-20261229/colight.png?v=air33","codark":"/assets/product-20261229/codark.png?v=air33","button":"/assets/product-20261229/button.png?v=air33","feelings":"/assets/product-20261229/feelings.png","chips":"/assets/product-20261229/chips.png","pick":"/assets/product-20261229/pick.png","slider":"/assets/product-20261229/slider.png","tile":"/assets/product-20261229/tile.png","rating":"/assets/product-20261229/rating.png","diary":"/assets/product-20261229/diary.png","phrase":"/assets/product-20261229/phrase.png","amaicons":"/assets/product-20261229/amaicons.png","amafield":"/assets/product-20261229/amafield.png","amacta":"/assets/product-20261229/amacta.png","tabbar":"/assets/product-20261229/tabbar.png","setting":"/assets/product-20261229/setting.png","sharing":"/assets/product-20261229/sharing.png","charts":"/assets/product-20261229/charts.png","x1":"/assets/product-20261229/x1.webp","x2":"/assets/product-20261229/x2.webp","x5":"/assets/product-20261229/x5.webp","x6":"/assets/product-20261229/x6.webp","x7":"/assets/product-20261229/x7.webp","x8":"/assets/product-20261229/x8.webp","x9":"/assets/product-20261229/x9.webp","x10":"/assets/product-20261229/x10.webp","x11":"/assets/product-20261229/x11.webp","x12":"/assets/product-20261229/x12.webp","x13":"/assets/product-20261229/x13.webp","x16":"/assets/product-20261229/x16.webp","x17":"/assets/product-20261229/x17.webp","x19":"/assets/product-20261229/x19.webp","x20":"/assets/product-20261229/x20.webp","x21":"/assets/product-20261229/x21.webp","x22":"/assets/product-20261229/x22.webp","x23":"/assets/product-20261229/x23.webp","x24":"/assets/product-20261229/x24.webp","x25":"/assets/product-20261229/x25.webp"},stills={"detailsLight":"/assets/product-20261229/view-detailsLight.webp","detailsDark":"/assets/product-20261229/view-detailsDark.webp","reviewLight":"/assets/product-20261229/view-reviewLight.webp","reviewDark":"/assets/product-20261229/view-reviewDark.webp","failureLight":"/assets/product-20261229/view-failureLight.webp","failureDark":"/assets/product-20261229/view-failureDark.webp","dashboardLight":"/assets/product-20261229/view-dashboardLight.webp","dashboardDark":"/assets/product-20261229/view-dashboardDark.webp","drillLight":"/assets/product-20261229/view-drillLight.webp","drillDark":"/assets/product-20261229/view-drillDark.webp","emptyLight":"/assets/product-20261229/view-emptyLight.webp","emptyDark":"/assets/product-20261229/view-emptyDark.webp","editLight":"/assets/product-20261229/view-editLight.webp","editDark":"/assets/product-20261229/view-editDark.webp","copilotemptyLight":"/assets/product-20261229/view-copilotemptyLight.webp","copilotemptyDark":"/assets/product-20261229/view-copilotemptyDark.webp"};
const root=document.documentElement;
const $=q=>document.querySelector(q);
const $$=q=>Array.from(document.querySelectorAll(q));
const img=(k,alt='',cls='')=>'<img data-asset="'+k+'" alt="'+alt+'" class="'+cls+'" draggable="false">';
const labels={copilot:'CoPilot',track:'Track 2.0',remate:'Remate',amaurel:'Amaurel',elsewhere:'Elsewhere',concepts:'Концепты',about:'Обо мне',cv:'Резюме',home:'Проекты'};
const star='<svg class="star" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M50 0C53 34 66 47 100 50C66 53 53 66 50 100C47 66 34 53 0 50C34 47 47 34 50 0Z"/></svg>';
const diag='<svg class="diag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M4.5 19.5l15-15M5 4.5h14.5V19"/></svg>';
const shots={remate:['r1','r2','r3'],amaurel:['aa1','aa2','aa3'],elsewhere:['e0','e1','e2']};
const alt={"r1":"Бронирование с временным резервом 7 €","r2":"Место забронировано до 17:30","r3":"Все четыре игрока в сборе, оплата прошла","r4":"Открытые матчи по времени","r5":"Матчи, для подтверждения которых не хватает одного игрока","r6":"Отмена брони и снятие резерва","r7":"Альтернативный матч рядом с первым клубом","aa1":"Выбор нескольких чувств","aa2":"Раздельные оценки радости и тревоги","aa3":"Записи за неделю","aa4":"Исходный текст голосовой заметки","aa5":"Редактирование подсказок","aa6":"Выбор записей для показа","aa7":"Блокировка дневника после сессии","e0":"Сравнение двух вариантов по аренде и залогу","e1":"Из-за задержки перевода не хватает 300 €","e2":"Два способа разделить залог","tbefore":"Увеличенный график без списка владельцев","tdash":"Изначальный дашборд Track"};
const scenes={"copilot":{"parameters":"Очередь","details":"Код","review":"История","setup":"Запуск","failure":"Часть данных","reports":"Отчёты","empty":"Старт","clean":"Чисто","loading":"Загрузка","offline":"Сбой"},"track":{"dashboard":"Риски","drill":"Приложения","empty":"Первый вход","library":"Виджеты","edit":"Макет","settings":"Настройки","states":"Состояния"}};
const board=(project,scene,context='')=>'<div class="board '+context+'" data-project="'+project+'" data-scene="'+scene+'"></div>';
function phones(keys,linked=true) {
 return '<div class="phones count'+keys.length+'">'+keys.map(k=>linked?'<button data-zoom="'+k+'" aria-label="Увеличить '+alt[k]+'">'+img(k,alt[k])+'</button>':img(k,alt[k])).join('')+'</div>'
}
function cover(id,linked=false) {
 if(shots[id])return '<div class="art '+id+'">'+phones(shots[id],linked)+'</div>';
 return '<div class="art '+id+'">'+'<img class="cover" data-poster="'+id+'" alt="'+(id==='copilot'?'Очередь отчётов и панель проверки CoPilot':'Дашборд безопасности приложений в Track')+'" src="'+media[id+'-'+root.dataset.theme]+'">'+'</div>';
}

const linked='https://www.linkedin.com/in/anna-demeshko-534755238/';
const evidence={"copilot":{"main":"6–8 ч  →  2–3 ч","caption":"Время разбора крупного сканирования по оценке аналитиков, с учётом автоматизации.","stage":"В продакшене","out":"Время разбора крупного сканирования по оценке аналитиков, с учётом автоматизации."},"track":{"main":"Один клик","caption":"От графика рисков до приложений и их владельцев.","stage":"Вышло в Track 2.0","out":"От графика рисков до приложений и их владельцев."},"remate":{"main":"7 € в резерве, списано 0 €","caption":"Пример отмены матча в прототипе бронирования.","stage":"Передано в разработку","out":"Пример отмены матча в прототипе бронирования."},"amaurel":{"main":"Два нажатия","caption":"Чтобы сохранить эмоцию с экрана «Сейчас» без оценки и заметки.","stage":"Запущено на русском и английском","out":"Чтобы сохранить эмоцию с экрана «Сейчас» без оценки и заметки."},"elsewhere":{"main":"Один бюджет, две квартиры","caption":"Сдвигаешь дату поступления денег, и оба прогноза обновляются.","stage":"Прототип для iOS","out":"Сдвигаешь дату поступления денег, и оба прогноза обновляются."}};
const resultLine=(id,link=false)=>{
 const c=evidence[id],tag=link?'a':'div';
 return '<'+tag+' class="outcomeLine"'+(link?' href="#'+id+'/result"':'')+'><span class="resultMetric">'+c.main+(link?'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg>':'')+'</span><span class="resultNote">'+(link?c.out:c.caption)+'</span></'+tag+'>'
};
const exhibit={
copilot:`<div class="proof" aria-label="Оценка аналитиков для одного крупного сканирования">
 <div class="proofLabel">Время разбора крупного сканирования</div>
 <div class="band"><div>До CoPilot <strong>6–8 часов</strong></div><i style="--hi:100%;--lo:75%"></i></div>
 <div class="band now"><div>С CoPilot <strong>2–3 часа</strong></div><i style="--hi:37.5%;--lo:25%"></i></div>
 <div class="ticks" aria-hidden="true"><span>0</span><span>2</span><span>4</span><span>6</span><span>8 ч</span></div>
 <div class="proofLabel">Штриховка показывает диапазон оценок аналитиков.</div>
</div>`,
track:`<div class="proof">
 <div class="proofLabel">Что открывается по клику на график</div>
 <div class="proofPair"><span>Раньше</span><strong>Тот же график крупнее</strong></div>
 <div class="proofPair"><span>Track 2.0</span><strong>Приложения, владельцы и исправления</strong></div>
 <div class="proofLabel">В ссылке сохраняются период, уровень критичности и сортировка.</div>
</div>`,
remate:`<div class="proof">
 <div class="proofLabel">Пример бронирования · 7 € с игрока</div>
 <div class="proofPair"><span>3 из 4 игроков</span><strong>7 € в резерве</strong></div>
 <div class="proofPair"><span>4 из 4 игроков</span><strong>Списано 7 €</strong></div>
 <div class="proofPair"><span>Матч отменён</span><strong>Резерв снят</strong></div>
</div>`,
amaurel:`<div class="proof">
 <div class="proofLabel">После перезагрузки · обе языковые версии</div>
 <div class="proofPair"><span>Две оценки</span><strong>Обе сохранены</strong></div>
 <div class="proofPair"><span>Исходная заметка</span><strong>Без изменений</strong></div>
 <div class="proofPair"><span>Исправленная мысль</span><strong>Сохранена</strong></div>
 <div class="proofLabel">Одна тестовая запись с имитацией хранилища Telegram.</div>
</div>`,
elsewhere:`<div class="proof">
 <div class="proofLabel">Пример · 900 € поступят после срока внесения залога</div>
 <div class="proofPair"><span>Maple</span><strong>Не хватает 300 €</strong></div>
 <div class="proofPair"><span>Parkside</span><strong>Остаётся 630 €</strong></div>
 <div class="proofLabel">Изначально есть 2 500 €. Только в Parkside сохранится резерв в 500 €.</div>
</div>`
};

const projects=[["copilot","Очередь отчётов остаётся на экране, пока аналитик сверяет выводы ИИ с кодом и историей решений.","Единственный дизайнер продукта","AppSec Solutions · 2025"],["track","Я изменила поведение графика. Теперь инженер может найти ответственную команду и отправить ей отфильтрованный список проблем.","Продуктовый дизайнер","AppSec Solutions · 2026"],["remate","Я спроектировала бронирование места и оплату для тех, кто ищет компанию для игры в падел.","Старший продуктовый дизайнер","Контракт · iOS"],["amaurel","Я придумала и разработала дневник в Telegram, где можно записать сразу несколько чувств и оценить каждое отдельно.","Дизайн и разработка","Telegram Mini App"],["elsewhere","Я придумала, как сравнить две квартиры по аренде и залогу, если из-за задержки перевода переезд может сорваться.","Продуктовый дизайнер","Свой проект · iOS"]];
const forward='<svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><path d="M2 16h26.5m-11-11 11 11-11 11"/></svg>';
// Homepage only. The floating details are separate renders at their own pixel densities.
const homePreviews={
 'inspection':['co-code',606,484,[576,772,1200],'(min-width: 1400px) 386px, (min-width: 1200px) calc(29.179vw - 23.343px), (min-width: 810px) calc(48.6vw - 38.88px), calc(48.6vw - 19.44px)'],
 'copilot-light':['co-list',1536,864,[1056,1396,2112],'(min-width: 1400px) 698px, (min-width: 1200px) calc(52.834vw - 42.267px), (min-width: 810px) calc(88vw - 70.4px), calc(88vw - 35.2px)'],
 'selection':['tr-list',1440,942,[1056,1380,2112],'(min-width: 1400px) 690px, (min-width: 1200px) calc(52.234vw - 41.787px), (min-width: 810px) calc(87vw - 69.6px), calc(87vw - 34.8px)'],
 'track-light':['tr-chart',378,298,[576,714,1200],'(min-width: 1400px) 357px, (min-width: 1200px) calc(27.018vw - 21.614px), (min-width: 810px) calc(45vw - 36px), calc(45vw - 18px)']
};
function homeImage(name){
 const preview=homePreviews[name];
 if(!preview)return img(name);
 const [key,w,h,widths,sizes]=preview;
 const url=width=>'/assets/product-20261229/home/'+key+'-'+width+'.webp';
 const srcset=widths.map(width=>url(width)+' '+width+'w').join(', ');
 const loading=key.startsWith('tr-')?'lazy':'eager';
 return `<img data-asset="${name}" alt="" draggable="false" width="${w}" height="${h}" loading="${loading}" decoding="async" sizes="${sizes}" srcset="${srcset}" src="${url(widths[1])}">`;
}
function crop(name,slot){return '<span class="'+slot+'">'+homeImage(name)+'</span>'}
Object.assign(media,{inspection:stills.detailsDark,selection:stills.drillLight});
function tile(id){
 let frames={copilot:['inspection','copilot-light'],track:['selection','track-light'],remate:['r1','r2','r3'],amaurel:['aa1','aa2','aa3'],elsewhere:['e0','e1','e2'],concepts:['x2','x9','x6']}[id];
 return '<div class="tile '+id+'" aria-hidden="true"><div class="canvas">'+frames.map((file,i)=>crop(file,'shot cut'+i)).join('')+'</div></div>'
}
function projectRow([id,about,role,tags]){
 return '<a class="piece split" id="item-'+id+'" href="#'+id+'"><div class="summary"><h2>'+labels[id]+forward+'</h2><p>'+about+'</p><div class="credit"><span>'+role+'</span><span>'+tags+'</span><span class="delivery">'+evidence[id].stage+'</span></div>'+resultLine(id)+'</div>'+tile(id)+'</a>'
}
function home(){return `<div class="wrap studio"><section class="helloY split">
<h1><span class="nametext">Анна Демешко</span><svg class="autograph" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 484 94" fill="none" stroke="currentColor" stroke-width="2.85" stroke-linecap="round" stroke-linejoin="round">
 <g transform="translate(-2,16) rotate(-2.3)">
  <path d="M6 69C14 54 46 20 62 8Q69 3 68 10C65 26 44 66 48 73"/>
  <path stroke-width="2" d="M67.2 7Q63 30 55 42Q45 64 48 73"/>
  <path stroke-width="2" d="M12 53Q22 45 80 38"/>
  <path d="M75 41Q79 39 76 45L65 67Q91 36 96 40C99 43 83 63 89 65Q94 67 109 46Q115 37 110 46L100 65C112 52 128 35 129 41C130 47 116 64 122 65Q126 66 140 51"/>
  <path d="M159 45C156 32 125 61 133 65C139 69 158 45 162 40C146 67 150 70 174 51"/>
  <path stroke-width="2.15" d="M197 70C199 59 221 18 222 10Q223 6 220 9Q201 45 194 74"/>
  <path d="M190 27C194 14 223 5 241 10C274 20 228 68 194 68C184 68 179 64 187 58C194 53 203 51 214 50"/>
  <path d="M231 57C246 54 263 34 251 39C238 44 224 68 238 65Q249 64 269 40L257 64C267 52 284 35 282 44L273 63C283 52 296 38 298 42C301 46 284 68 294 66Q301 65 311 53"/>
  <path d="M304 56C319 52 333 35 323 39C309 44 297 70 312 65C325 62 343 37 346 37Q339 40 342 53C345 67 329 69 327 65Q326 63 330 62L354 49"/>
  <path d="M352 51C365 43 393 6 386 7C378 8 351 58 348 65Q373 35 375 44C375 50 364 64 369 66C374 68 395 41 402 27"/>
  <path d="M385 55C401 42 423 6 418 9C412 9 385 56 381 66Q396 46 412 40Q401 43 392 54C404 73 410 62 425 45"/>
  <path d="M435 42C430 36 409 58 416 65C424 71 443 42 435 40C426 38 420 63 453 53Q469 48 481 42"/>
 </g>
</svg></h1>
<div class="helloText"><p><span>Senior Product Designer&nbsp;&amp; Creative&nbsp;Technologist</span><br>5+ лет опыта</p>
<p>Проектирую сложные B2B-сервисы и&nbsp;мобильные приложения. Веду дизайн от&nbsp;первых интервью до&nbsp;запуска. Собираю прототипы в&nbsp;коде и&nbsp;создаю собственные продукты.</p><div class="baseCity">Калининград, Россия &nbsp;·&nbsp; Открыта к переезду</div>
<div class="reach"><div class="address"><a href="mailto:annademeshko.v@gmail.com">annademeshko.v@gmail.com</a><button type="button" class="copyEmail" title="Скопировать почту" aria-label="Скопировать почту"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.2"/><path d="M4.6 13H4a1.65 1.65 0 0 1-1.6-1.65V4A1.65 1.65 0 0 1 4.1 2.4h7.25A1.65 1.65 0 0 1 13 4v.6"/></svg><span role="status"></span></button></div>
<div class="socials"><a href="${linked}" rel="noopener" target="_blank">LinkedIn${diag}</a><a href="https://t.me/annademeshko" rel="noopener" target="_blank">Telegram${diag}</a></div></div></div>
</section>
<section id="projects" aria-label="Проекты">${projects.map(projectRow).join('')}</section>${concepts()}</div>`}
function about(){return `<div class="wrap bio"><section class="bioStart split"><figure class="portraitPhoto"><img data-asset="pic" width="400" height="400" alt="Анна Демешко" fetchpriority="high"></figure><div class="story"><h1>Анна Демешко</h1><p class="bioRole"><span>Senior&nbsp;Product&nbsp;Designer&nbsp;&amp; Creative&nbsp;Technologist</span><small>5+ лет опыта</small><small>Калининград, Россия</small></p>
<p><span>Мне всегда было интересно, как устроены вещи.</span> Как аналитик решает, с&nbsp;какой из&nbsp;тысяч уязвимостей начать? Как с&nbsp;помощью циркуля начертить окно-розу Шартрского собора?</p>
<p>Я&nbsp;выросла во&nbsp;Владивостоке, переехала в&nbsp;Петербург изучать лингвистику, а&nbsp;потом окончила магистратуру ИТМО по&nbsp;информационной безопасности.</p>
<p>Оба образования пригодились мне в&nbsp;работе над <a href="#copilot">CoPilot</a>, ИИ-помощником для аналитиков безопасности. Можно ли написать «Ошибка», если две проверки из&nbsp;трёх уже дали результат? Я&nbsp;разделила статусы проверок и&nbsp;сохранила доступ к&nbsp;готовым результатам. Теперь аналитик видит, какой запрос повторить, и&nbsp;может продолжить работу.</p>
<p>Дневник эмоций <a href="#amaurel">Amaurel</a> я&nbsp;сама спроектировала, разработала и&nbsp;запустила в&nbsp;Telegram на&nbsp;русском и&nbsp;английском. У&nbsp;каждого чувства своя шкала, поэтому в&nbsp;одной записи можно отметить и&nbsp;сильную радость, и&nbsp;лёгкую тревогу.</p>
<div class="aboutlinks"><a href="#cv">Резюме</a><a href="mailto:annademeshko.v@gmail.com">Почта</a><a href="https://www.linkedin.com/in/anna-demeshko-534755238/" target="_blank" rel="noopener">LinkedIn</a><a href="https://t.me/annademeshko" target="_blank" rel="noopener">Telegram</a></div></div></section>
<section class="bioBlock split"><h2>Искусство и технологии</h2><div><p>Чтобы разобраться с&nbsp;окном-розой, я&nbsp;взяла циркуль и&nbsp;двумя дугами начертила один лепесток. В&nbsp;коде повторила его двенадцать раз и&nbsp;повернула получившееся кольцо на&nbsp;15°. Лепестки встали точно между ромбами.</p>
<p>Так появилась интерактивная выставка <a href="https://annademeshko.com/chartres/" target="_blank" rel="noopener">The Geometry of Faith ↗</a>. В&nbsp;ней можно проследить за&nbsp;построением узора, а&nbsp;потом рассмотреть собор в&nbsp;3D. Я&nbsp;сама изучаю источники, проектирую взаимодействие и&nbsp;пишу код для своих выставок.</p><div class="aboutlinks"><a class="artlink" href="https://annademeshko.com/creative-technologist/" target="_blank" rel="noopener">Мои интерактивные выставки ↗</a></div></div></section>
<section class="bioBlock split"><h2>Немного личного</h2><div><p>В&nbsp;путешествиях я могу надолго застрять перед одним витражом. Играю на&nbsp;скрипке и&nbsp;фортепиано, люблю учить языки и&nbsp;даже немного разбираюсь в&nbsp;эльфийском.</p><div class="aboutlinks"><a href="https://open.spotify.com/playlist/14TdC0nbL1qSOms0uueJ5V" target="_blank" rel="noopener">Мой плейлист в Spotify ↗</a></div></div></section>
<section class="bioBlock split"><h2>Опыт работы</h2><div class="experience"><div><h3>AppSec Solutions</h3><p>Старший продуктовый дизайнер<br>Сентябрь 2024 — август 2026</p></div><div><h3>Фриланс</h3><p>Продуктовый и UX/UI-дизайнер<br>Январь 2022 — август 2026</p></div><div><h3>Positron / Grokhotov Studio</h3><p>UX/UI-дизайнер<br>Январь 2023 — декабрь 2024</p></div></div></section></div>`}


// The same set of views stays available when a prototype is expanded.
const inRussian=root.lang==='ru';
const shorten=inRussian?{failure:'Данные',offline:'Сбой',before:'До'}:
 {details:'Code',review:'History',parameters:'Queue',setup:'Start scan',failure:'Partial results',empty:'First run',clean:'Clear',offline:'Error',dashboard:'Overview',drill:'Applications',edit:'Layout',settings:'Settings',states:'Data states'};
const viewLabel=(id,scene)=>{
 const full=scene==='before'?(inRussian?'До изменений':'Before'):scenes[id][scene],short=shorten[scene];
 return short&&short!==full?'<span class="longName">'+full+'</span><span class="shortName">'+short+'</span>':full
};
const demo=(id,list,note,compare='')=>`<figure class="demo"><div class="tools"><div class="screenPicker" role="group" aria-label="Экраны прототипа">${list.map((scene,i)=>`<button data-load="${scene}" aria-pressed="${!i}">${viewLabel(id,scene)}</button>`).join('')}${compare?'<button data-before="'+compare+'" aria-pressed="false">'+viewLabel(id,'before')+'</button>':''}</div><button type="button" aria-haspopup="dialog" data-expand aria-label="Развернуть прототип"><span class="expandWord">Развернуть</span><svg class="expandGlyph" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 8V2.5H8M12 2.5H17.5V8M17.5 12V17.5H12M8 17.5H2.5V12"/></svg></button></div><div class="theatre">${board(id,list[0],'live')}${compare?'<button class="before" hidden data-original="'+compare+'">'+img(compare,alt[compare])+'</button>':''}</div><figcaption>${note}</figcaption></figure>`;
const panel=(ref,label,title,html,visual='')=>`<section class="chapter" id="${ref}"><div class="sectioncopy split"><div class="chapterHead"><div class="kicker"><span>${label.slice(0,2)}</span>${label.slice(5)}</div><h2>${title}</h2></div><div class="prose">${html}</div></div>${visual}</section>`;
const leads={
 copilot:"Я спроектировала рабочее место аналитика, где можно сверить выводы ИИ с кодом и решениями коллег по похожим случаям.",
 track:"Я связала график рисков со списком приложений, чтобы инженер мог сразу найти команду, которая отвечает за исправление.",
 remate:"Я спроектировала поиск матчей по паделу и бронирование места. Ещё до подтверждения игрок видит, когда с него спишут деньги.",
 amaurel:"Я создала дневник для тех моментов, когда мне трудно описать своё состояние одним словом.",
 elsewhere:"Я придумала, как сравнить две квартиры по сумме, которая останется на счёте в день внесения залога."};
const roles={
 copilot:['Единственный продуктовый дизайнер','В команде 5 человек','AppSec Solutions · 2025'],
 track:['Продуктовый дизайнер','В команде 7 человек','AppSec Solutions · 2026'],
 remate:['Старший продуктовый дизайнер','В команде 7 человек, из них двое дизайнеров','iOS · Испания'],
 amaurel:['Дизайн и разработка','Личный проект','Мини-приложение в Telegram · 2026'],
 elsewhere:['Продуктовый дизайнер','Вместе с iOS-разработчиком','В разработке']
};
const intro=(id)=>`<section class="caseStart"><h1>${labels[id]}</h1><div class="caseIntro"><div class="caseLead"><p>${leads[id]}</p>${resultLine(id,true)}</div><div class="who">${roles[id].map(s=>'<div>'+s+'</div>').join('')}<div class="stageLine">${evidence[id].stage}</div><div class="jump"><button type="button" class="short" aria-pressed="false">Кратко</button>${['copilot','track','amaurel'].includes(id)?'<a href="#'+id+'/system">Дизайн-система <span>↓</span></a>':''}</div></div></div></section>`;
const toc=(items)=>`<nav class="contents" aria-label="Разделы кейса"><a href="#projects" class="allwork">← Проекты</a><select aria-label="Перейти к разделу"><option value="">Разделы</option>${items.map(([id,text])=>'<option value="'+id+'">'+text+'</option>').join('')}</select>${items.map(([id,text])=>'<a href="#'+id+'">'+text+'</a>').join('')}<button id="brief" aria-pressed="false">Кратко</button></nav>`;
const context={"copilot":{"title":"Что изменилось для аналитиков?","body":"Чтобы проверить предупреждение, аналитики переключались между вкладками и теряли нужную строку в очереди. Вместе с продакт-менеджером, аналитиком и двумя инженерами мы примерно за месяц выпустили первую версию. В ней можно пройти весь путь от настройки сканирования до решения по уязвимости.","stat":"От настройки до проверки","sub":"Очередь остаётся на экране. Аналитик может свериться с кодом, узнать, почему коллега отклонил похожее предупреждение, и решить, применимы ли его доводы в этот раз."},"track":{"title":"Чего не хватало на графике?","body":"Раньше по клику на столбец дашборд просто увеличивал график. Чтобы назначить ответственного за исправление, инженеру приходилось заново настраивать фильтры и искать нужные приложения. Я изменила этот переход.","stat":"Три шаблона дашборда","sub":"Для каждой роли я выбрала свой набор показателей на первом экране. Во всех трёх шаблонах одинаково работают фильтры и переход к списку приложений."},"remate":{"title":"Кто платит, если четвёртый игрок не найдётся?","body":"Игрок хочет сыграть сегодня вечером. Клуб подтвердит бронь корта, только когда наберутся четверо. Я спроектировала поиск матчей, бронирование и оплату так, чтобы игрок без команды ещё до оплаты понимал, что ему гарантировано.","stat":"Проверка бронирования","sub":"Я передала сценарии разработчикам. Позже на отдельном прототипе проверила, что произойдёт, если два игрока одновременно попытаются заново забронировать последнее место."},"amaurel":{"title":"Дневник, который всегда под рукой","body":"На психотерапии мне предложили вести дневник. Блокнота под рукой обычно не было, а к вечеру я уже оценивала день целиком. Я создала Amaurel, чтобы записывать чувства в тот момент, когда их испытываю, и возвращаться к ним позже.","stat":"Одна запись, два чувства","sub":"В одной записи я могу отдельно оценить радость и тревогу. Если я меняю интенсивность одного чувства, оценка второго остаётся прежней."},"elsewhere":{"title":"Хватит ли мне денег на квартиру подешевле?","body":"Когда я планировала переезд за границу, я попробовала сдвинуть в расчётах дату оплаты за фриланс на несколько дней. Остаток на конец месяца не изменился. А в день внесения залога денег уже не хватало.","stat":"Цена задержки","sub":"В этом примере за квартиру с меньшей арендной платой нужно сразу внести на 930 € больше. Если деньги придут вовремя, у меня останется 600 €. Если перевод задержится на два дня, мне не хватит 300 €."}};
const summary=id=>{const c=context[id];return '<section class="overview split"><div><h2>'+c.title+'</h2><p>'+c.body+'</p></div><div><h2>'+c.stat+'</h2><p>'+c.sub+'</p></div></section>'};
const study=(id,opening,sections,media,full,next)=>`<article class="wrap study ${id}-study">${opening}<div class="leadart">${media}${shots[id]?'<p class="galleryHint">Откройте макет и листайте экраны влево или вправо.</p>':''}</div>${toc(sections)}<div class="deep">${summary(id)}${full.replace('id="result"','id="result" data-proof="'+id+'"')}</div><a class="next" href="#${next}"><span>Следующий кейс</span><h2>${labels[next]} ${diag}</h2></a></article>`;
const brief=(what,why,outcome)=>`<div class="brief" hidden><div><h3>Мой вклад</h3><p>${what}</p></div><div><h3>Ключевое решение</h3><p>${why}</p></div><div><h3>Результат</h3><p>${outcome}</p></div></div>`;
const figure=(keys,note)=>'<figure class="mobile-gallery"><div class="phoneMat">'+phones(keys)+'</div><figcaption>'+note+'</figcaption></figure>';
Object.assign(alt,{"colight":"CoPilot в светлой теме","codark":"CoPilot в тёмной теме","trlight":"Track в светлой теме","trdark":"Track в тёмной теме","feedback":"Результаты анализа при загрузке, отсутствии данных, фильтрации, ошибке, ограничении доступа и отсутствии уязвимостей","stage":"Пять состояний этапа анализа","button":"Пять стилей кнопок, у каждого по пять состояний","row":"Состояния строки отчёта № 246","select":"Режим сканирования, фильтр по критичности и меню виджета","severity":"Пять уровней критичности в выбранном и невыбранном состояниях","dashboard":"Состояния переключателя дашбордов","feelings":"21 символ из библиотеки эмоций Amaurel","chips":"Набор меток для 21 эмоции","tile":"Варианты карточек эмоций","slider":"Ползунки интенсивности","evidence":"Два состояния списка проверок","inline":"Информационные сообщения, подтверждения, ошибки и предупреждения","field":"Состояния поля ввода","check":"Варианты флажка, включая частичный выбор","filters":"Состояния фильтров","indicators":"Индикаторы найденных уязвимостей, критических проблем, заблокированных компонентов и времени","option":"Состояния пункта меню","segment":"Переключатель периода","tabs":"Состояния вкладок навигации","search":"Состояния поиска","dropdown":"Состояния поля выбора","dates":"Состояния календаря","pagination":"Состояния номеров страниц","sidebar":"Варианты боковой панели CoPilot","account":"Кнопка меню аккаунта","switches":"Переключатель фильтров дашборда","pick":"Выбраны тревога и радость","rating":"Две независимые оценки интенсивности чувств","diary":"Варианты записей в дневнике","phrase":"Подсказки для начала записи","amaicons":"Библиотека иконок Amaurel","amafield":"Состояния полей заметки и поиска","amacta":"Действия «Сохранить», «Добавить» и «Удалить»","tabbar":"Варианты панели вкладок","setting":"Строки списка настроек","sharing":"Выбор полей, которыми можно поделиться","charts":"Выбор даты и графики в обеих темах"});
const kitGroups={"copilot":[["Результаты",["stage","feedback","inline"],"Если один этап завершился с ошибкой, остальные результаты всё равно доступны. Каждое сообщение подсказывает аналитику, что можно сделать дальше."],["Очередь",["row","tabs","search","pagination"],"Выбранная строка сохраняет заливку, даже когда фокус переходит на другую. Синий контур показывает, какая строка или вкладка отреагирует на нажатие клавиши."],["Проверка",["evidence","check","badges"],"Галочкой аналитик отмечает проверенные данные. Решение по уязвимости видно по метке. Синий контур в третьем столбце чекбоксов показывает фокус клавиатуры."],["Поля ввода",["field","filters","dropdown","option"],"У поля поиска справа вверху синий контур показывает фокус клавиатуры, в нижнем ряду красная граница указывает на ошибку. Галочка в меню остаётся у выбранного пункта при перемещении фокуса."],["Действия",["button","segment"],"У каждого стиля кнопки пять состояний. В четвёртом столбце синий контур имитирует клавиатурный фокус. Он отстоит от края на 2 px и не меняет размер кнопки."],["Навигация",["sidebar","account"],"По выделенному разделу и имени текущего аккаунта аналитик понимает, где находится, даже когда переходит из очереди в настройки."]],"track":[["Меню",["dashboard","select","option"],"Галочка остаётся у выбранного пункта. По синему контуру видно, какой пункт сработает при нажатии Enter."],["Критичность",["severity","filters","check"],"Галочками отмечены уровни критичности, которые входят в выборку. Синий контур в третьем столбце чекбоксов показывает клавиатурный фокус."],["Метрики",["indicators","segment","dates"],"При смене периода обновляются все четыре показателя. Заливка отмечает выбранный период, синий контур — фокус клавиатуры."],["Навигация",["search","tabs","account","pagination"],"В поиске, вкладках и пагинации синий контур показывает фокус клавиатуры. Подчёркивание остаётся у активной вкладки, даже когда фокус переходит на другую."],["Настройки",["dropdown","switches","field"],"У открытого списка стрелка смотрит вверх. Внешний синий контур показывает фокус клавиатуры, а красная граница поля указывает на ошибку."],["Действия",["button","inline"],"Основное и необратимое действия различаются цветом заливки. В четвёртом столбце показан фокус клавиатуры. Синий контур отстоит от кнопки на 2 px и исчезает, когда фокус уходит."]],"amaurel":[["Эмоции",["feelings","chips"],"Для каждой из 21 эмоции я использовала один и тот же символ и на экране выбора, и на маленькой метке в дневнике."],["Сила эмоций",["tile","slider","pick","rating"],"Два чувства можно испытывать с разной силой. В итоговой записи у каждого чувства рядом стоят цветовая метка, название и оценка."],["Заметки",["phrase","amafield","amacta"],"Начать заметку помогает короткая фраза. Если писать не хочется, поле можно оставить пустым и сохранить только эмоции."],["Дневник",["diary","sharing"],"Человек сам выбирает, какими полями записи поделиться. Например, на сеансе с психологом можно показать оценки, а текст заметки оставить при себе."],["Динамика",["charts"],"Я сравнила одну и ту же неделю в светлой и тёмной темах. Дни недели, выбранная дата и линия графика остаются на своих местах."],["Навигация",["tabbar","setting","amaicons"],"В нижней панели и настройках я использовала одинаковые подписи, иконки и состояния выбора. Все иконки собрала на одном листе, сохранив исходные векторные контуры."]]};
const figSizes={"badges":[2670,264],"stage":[2670,282],"trlight":[2607,1464],"button":[2670,1080],"row":[3000,660],"evidence":[1872,708],"inline":[2880,552],"feedback":[3306,1584],"field":[2667,516],"severity":[3015,468],"check":[2664,552],"filters":[2640,300],"indicators":[1920,996],"dashboard":[2946,312],"tabs":[2340,300],"option":[2946,492],"select":[3000,900],"segment":[2340,300],"dates":[2850,288],"pagination":[2790,270],"search":[2892,312],"dropdown":[2946,498],"account":[2802,336],"trdark":[2607,1464],"switches":[2880,300],"sidebar":[2865,2634],"colight":[2607,1464],"pick":[1368,300],"codark":[2607,1464],"feelings":[3300,2005],"chips":[3081,1026],"slider":[1251,1116],"rating":[1266,516],"phrase":[3444,912],"tile":[1776,1239],"diary":[2496,1680],"amafield":[3120,780],"amaicons":[3050,2005],"amacta":[3372,798],"sharing":[2466,399],"charts":[3300,2195],"setting":[2388,1848],"tabbar":[2460,702]};
const airNotes={
 "button": "В четвёртом столбце показан клавиатурный фокус. Синий контур появляется только в этом состоянии.",
 "check": "В третьем столбце показан фокус клавиатуры. Галочка означает выбор, чёрточка — частичный выбор.",
 "field": "Справа вверху поле в фокусе. Красная граница в нижнем ряду указывает на ошибку.",
 "dropdown": "Справа вверху список открыт. Слева внизу показано поле в фокусе.",
 "filters": "Третий фильтр открыт. Стрелка указывает вверх.",
 "tabs": "Подчёркнута активная вкладка. Синий контур у четвёртой вкладки показывает фокус клавиатуры.",
 "segment": "Выбран второй сегмент. Фокус клавиатуры на четвёртом.",
 "row": "Синий контур слева внизу показывает фокус клавиатуры. Заливка отмечает выбранную строку.",
 "option": "Галочкой отмечен выбранный пункт. Синий контур показывает, где сейчас фокус клавиатуры.",
 "pagination": "Заливка обозначает текущую страницу, синий контур — фокус клавиатуры.",
 "search": "Справа показано поле поиска в фокусе."
};
function kitArt(k){
 const [w,h]=figSizes[k];
 return '<button type="button" class="specimen '+k+'" data-zoom="'+k+'" aria-label="Увеличить изображение «'+alt[k]+'»"><img data-asset="'+k+'" width="'+w+'" height="'+h+'" decoding="async" alt="'+alt[k]+'"></button>'
}
function samples(product,n){
 const [label,keys,copy]=kitGroups[product][n];return '<div class="specimens '+product+' stack'+n+'">'+keys.map(kitArt).join('')+'</div>'
}
function uiKit(product){
 const groups=kitGroups[product];return '<figure class="kit" data-kit="'+product+'"><div class="kitTop"><h3>'+(product==='amaurel'?'UI-кит Amaurel':'Дизайн-система Air')+'</h3><div class="kitTabs" role="group" aria-label="Наборы компонентов в Figma">'+groups.map(([label],i)=>'<button data-spec="'+i+'" aria-pressed="'+(!i)+'">'+label+'</button>').join('')+'</div></div><div class="kitMat">'+samples(product,0)+'</div><figcaption aria-live="polite">'+groups[0][2]+'</figcaption></figure>'+modeDemo(product)
}
function switchset(k,label,keys,active){return '<div class="modeSet" role="group" aria-label="'+label+'">'+keys.map((v,i)=>'<button data-mode="'+k+'" data-value="'+i+'" aria-pressed="'+(active===i)+'">'+v+'</button>').join('')+'</div>'}
function modeDemo(product){
 const ama=product==='amaurel',first=+(product==='copilot');
 return '<section class="modes split" data-demo="'+product+'"><div class="described"><h3>'+(ama?'Один экран на двух языках':'Одна кнопка в двух продуктах')+'</h3><p>'+(ama?'Я разделила настройки языка и темы. Включите тёмную тему и посмотрите, как на экране помещаются более длинные русские подписи.':'В обоих продуктах я использовала один семантический токен для основного действия. При смене продукта меняются цвет и радиус скругления кнопки, а при смене темы меняется контраст.')+'</p><div class="variants">'+(ama?switchset('language','Язык',['English','Русский'],1):switchset('product','Продукт',['Track','CoPilot'],first))+switchset('appearance','Тема',['Светлая','Тёмная'],0)+'</div></div><div class="modeArt" aria-live="polite">'+modeSample(ama,ama?1:first,0)+'</div></section>'
}
function modeSample(am,choice,dark){
 const colors=am?(dark?['#E6F5F1','#F1F3F6','#11161D']:['#192523','#191D25','#F4F5F7']):[choice?(dark?'#2E4A81':'#213864'):(dark?'#3654C4':'#3C5ED5'),dark?'#F3F7FF':'#14213A',dark?'#24324B':'#FFFFFF'];
 let key=(choice?'co':'tr')+(dark?'dark':'light');
 const art=am?'<div class="previewNote '+(dark?'night':'')+'" lang="'+(choice?'ru':'en')+'"><div><span>'+(choice?'Текущая неделя':'Current week')+'</span><b>'+(choice?'На этой неделе записей нет':'No entries this week')+'</b><strong>'+(choice?'Сделать запись':'Add an entry')+'</strong></div></div>':kitArt(key);
 return art+'<div class="tints">'+(am?['Control/action','Text/primary','Surface/canvas']:['action/primary','text/primary','surface/raised']).map((t,i)=>'<span><i style="background:'+colors[i]+'"></i>'+t+'<small>'+colors[i]+'</small></span>').join('')+'</div>'
}
const cpLayouts=`<div class="lab layoutlab"><div class="layouts">${['На весь экран','Узкая панель','Две панели'].map((s,i)=>'<button data-layout="'+i+'" aria-pressed="'+(i===2)+'"><span class="mini l'+i+'"><i></i><b></b></span>'+s+'</button>').join('')}</div><p id="reason" aria-live="polite">Аналитик может расширить панель с кодом и при этом видеть, на каком отчёте остановился в очереди.</p></div>`;
const cpStates=`<div class="lab statuslab"><div class="kicker">CoPilot · Отчёт № 246 · Демо-данные</div><div class="choices"><button data-state="0" aria-pressed="true">Рекомендации не пришли вовремя</button><button data-state="1" aria-pressed="false">Рекомендации доступны</button></div>
<div class="rows" id="stateRows" aria-live="polite"></div></div>`;


function copilot(){return study('copilot',
intro('copilot'),
[['layouts','Компоновка'],['history','Решения'],['eng','Разработка'],['system','Дизайн-система'],['result','Итоги']],
demo('copilot',['details','review','parameters'],'<span class="regularNote">Интерактивный прототип на тестовых данных. Откройте срабатывание и сопоставьте код с выводами прошлой проверки.</span><span class="touchNote">Нажмите на макет и откройте «Историю», чтобы сверить код с прошлым решением. Данные тестовые.</span>'),
brief('Я работала с продакт-менеджером, аналитиком и двумя разработчиками. Спроектировала настройку сканирования, очередь отчётов, просмотр кода и историю решений.','Когда сервис рекомендаций не отвечал, результаты двух проверок уже были готовы. Я дала каждому этапу свой статус, чтобы аналитики могли сразу приступить к разбору.','По оценке аналитиков, с CoPilot разбор крупного скана занимал 2–3 часа вместо 6–8. В эту оценку входит и автоматический анализ.')+
panel('layouts','01 / Проектирование интерфейса','Сколько места нужно для кода?',
`<p>В полноэкранном режиме для кода хватало места, зато пропадала очередь. Чтобы найти следующий отчёт, аналитику приходилось закрывать текущий. На примере одного срабатывания я сравнила три варианта компоновки.</p>
${cpLayouts}<p>Узкая панель казалась удобной, пока я не открыла её на экране шириной 1440 пикселей. Параметры перенеслись на третью строку, и без прокрутки кода уже не было видно. В варианте с двумя панелями одновременно видны и выбранный отчёт в очереди, и нужный фрагмент кода.</p>`)+
panel('history','02 / Решения аналитика','Отклонённое предупреждение появилось снова',
`<p>На прошлой неделе аналитик отклонил предупреждение, потому что библиотеку использовали только в тестах. На этой неделе она появилась в новой сборке. Если просто повторить прошлое решение, можно пропустить реальную угрозу.</p>
<p>Я разделила <b>историю обнаружений</b> и <b>историю решений</b>. Первая показывает, когда сканер находил библиотеку, вторая — кто и почему принял решение. Обоснование прошлого решения я поставила рядом со списком проверок для текущей сборки.</p><p>Даже если отметить оба пункта, срабатывание останется открытым. Когда состав сборки ещё под вопросом, аналитик может оставить комментарий и вернуться позже. Чтобы подтвердить или отклонить срабатывание, нужно отдельное действие.</p>
<details><summary>Как я пришла к этому решению</summary><p>Я разобрала сценарий повторной проверки на примере тестового срабатывания № 1902. Ещё я сравнила, как GitHub Code Scanning показывает ссылки на код, а SonarQube — историю действий. Мне было важно понять, сможет ли аналитик заметить, что изменилось с прошлой сборки.</p></details>`,
demo('copilot',['review','details'],'Тестовое срабатывание № 1902. Проверьте, применимо ли прежнее решение к текущей сборке.'))+
panel('eng','03 / Работа с разработкой','Что показать, если один из сервисов не отвечает?',
`<p>На первый релиз у нас было около месяца. Вместе с бэкенд-разработчиком мы разобрали, какие этапы можно запускать независимо и что вернёт каждый из них. Рядом с выбором отчёта я разместила переключатель между быстрой и углублённой проверкой.</p>
<p>В отчёте № 246 оба анализатора закончили работу, а сервис рекомендаций не ответил вовремя. Из-за общего статуса «Ошибка» аналитик мог заново запустить всё сканирование. Я оставила доступ к обоим результатам и показала, к какому сервису нужно повторить запрос.</p>`,
demo('copilot',['failure','setup','reports'],'Попробуйте открыть результаты завершённых проверок, пока сервис рекомендаций недоступен.'))+
panel('system','04 / Дизайн-система','Один отчёт и три вида статусов',
`<p>Я разделила статусы отчёта, отдельных сервисов и решения аналитика. Даже при сбое одного сервиса в отчёте могут быть полезные данные. Аналитик может ещё не приступить к проверке, хотя сканирование уже завершилось.</p>
${cpStates}
<p>Я описала эти сочетания в дизайн-системе и проверила их вместе с фронтенд-разработчиком. Если сканер ничего не нашёл, интерфейс предлагает вернуться к очереди. Если связь прервалась, можно повторить запрос.</p>`,
uiKit('copilot')+'<details class="otherStates"><summary>Проверьте разные состояния в CoPilot</summary>'+demo('copilot',['empty','clean','loading','offline'],'Сравните, что интерфейс предлагает сделать в каждом случае.')+'</details>')+
panel('result','05 / Итоги','Как изменилось время разбора',
`<p>По оценке аналитиков, разбор крупного скана занимал <b>6–8 часов до запуска CoPilot и 2–3 часа после</b>. Оценка охватывает весь процесс, включая автоматический анализ. Сколько времени сэкономила сама компоновка, мы отдельно не измеряли.</p><p>Я оставила на одном экране очередь, код и предыдущее решение. При сбое сервиса рекомендаций результаты двух завершённых проверок оставались доступны.</p><p>В следующем тесте я бы изменила состав сборки и проверила, заметят ли аналитики разницу, прежде чем снова отклонить предупреждение. Время я бы сравнивала только для верных решений.</p>`),'track')}
const priorities=`<div class="lab priority"><div class="kicker">Одна и та же неделя · Тестовые данные</div><div class="choices"><button data-sev="0" aria-pressed="true">Критические и высокие</button><button data-sev="1" aria-pressed="false">Только критические</button></div><div class="bars"><span>auth-service</span><i><b></b></i><strong>49</strong><span>payments-api</span><i><b></b></i><strong>32</strong></div><p id="leader" aria-live="polite"></p></div>`;
function track(){return study('track',
intro('track'),
[['scope','Приоритеты'],['owner','Передача задачи'],['roles','Шаблоны'],['shared','Настройки'],['system','Дизайн-система'],['result','Итоги']],
demo('track',['dashboard','drill'],'<span class="regularNote">Изучите новый дашборд или переключитесь на прежнюю версию Track. В прототипе использованы тестовые данные.</span><span class="touchNote">Нажмите на макет, чтобы попробовать фильтры на тестовых данных. Вкладка «До» покажет прежний дашборд.</span>','tdash'),
brief('Я провела аудит дашборда, разобрала задачи инженеров и тимлидов и спроектировала библиотеку виджетов, настройки и экраны детализации.','При переходе от графика к списку приложений я сохранила фильтры по периоду и уровню критичности. По ссылке владелец приложения открывает ту же выборку.','Мы выпустили три шаблона дашбордов. Теперь с графика можно сразу перейти к списку приложений и их владельцев, а владельцу отправить ссылку с нужными фильтрами. Экономию времени мы не измеряли.')+
panel('scope','01 / Приоритеты','Какое приложение проверить первым?',
`<p>Я попробовала провести еженедельный разбор на старом дашборде. Казалось логичным начать с приложения, у которого на графике самая длинная полоса. Но стоило оставить только критические уязвимости, и первым в списке оказалось другое приложение.</p>
${priorities}<p>Я сохранила выбранный период при смене уровня критичности. Так инженер может сравнить данные за одну и ту же неделю и объяснить, почему один сервис стоит проверить раньше другого. Если у виджета свой период, даты видны рядом с заголовком.</p>`)+
panel('owner','02 / Работа с командой','Одного графика для передачи задачи мало',
`<p>Над дашбордом я работала с продакт-менеджером, аналитиками и разработчиками. По спецификации системного аналитика я определила, какие данные оставить в обзоре и что ещё понадобится инженеру для разбора конкретного срабатывания.</p>
<p>В этом примере под фильтр по уровню критичности попадают <b>32 из 208</b> срабатываний в payments-api. Рядом с обоими числами я указала владельца приложения и показала, есть ли готовое исправление. Даже если его пока нет, инженер знает, к кому обратиться.</p>
<p>На скриншоте цифры быстро устаревают, а получателю приходится заново настраивать фильтры. Ссылка сохраняет период, фильтры и порядок сортировки. По мере поступления новых данных цифры обновляются.</p>
<details><summary>Что я изучила перед проектированием</summary><p>Я посмотрела, как в GitLab устроен переход от графика к уязвимостям и как в Snyk отбирают проблемы с готовым исправлением. Мне хотелось, чтобы в Track инженер, открывший ссылку, сразу видел владельца приложения и условия отбора.</p></details>`,
demo('track',['drill','dashboard'],'Сравните увеличенный график в старой версии с новым экраном. Попробуйте отфильтровать таблицу и найти владельца приложения.','tbefore'))+
panel('roles','03 / Задачи пользователей','Три способа начать работу с дашбордом',
`<p>На общем для всех дашборде каждому приходилось искать нужные данные среди чужих показателей. У пустого экрана была другая проблема. Прежде чем увидеть первые данные, нужно было разобраться в библиотеке виджетов.</p>
<p>За основу первого экрана я взяла вопросы, которые задают на разборе инженеры и тимлиды. Шаблоны можно изменить, а если команда уже знает, что ей нужно, она может собрать дашборд с нуля.</p>
<dl class="rolelist"><div><dt>Инженер AppSec</dt><dd>В каких приложениях больше всего критических уязвимостей?</dd></div><div><dt>Инженер DevSecOps</dt><dd>Где блокируются пакеты?</dd></div><div><dt>Тимлид</dt><dd>Какие политики срабатывают чаще всего?</dd></div></dl>
<p>Я выбрала каталог с предпросмотром. В нём можно понять, что показывает незнакомая метрика, увидеть уже добавленные виджеты и выбрать сразу несколько новых. Отдельный мастер настройки не понадобился.</p>`,
demo('track',['empty','library'],'Откройте готовый дашборд или изучите библиотеку виджетов.'))+
panel('shared','04 / Правила взаимодействия','Один человек меняет дашборд для всей команды',
`<p>Если передвинуть виджет, его положение изменится у всех, кто пользуется дашбордом. Я вынесла перестановку виджетов в отдельный режим, где можно отменить или сохранить все изменения разом. Для одного виджета есть боковая панель с предпросмотром. Там можно сменить тип графика, период или число строк.</p>
<p>На всех графиках я сохранила одинаковые названия и цвета для пяти уровней критичности. Для пустого виджета я предусмотрела три сценария. Если за неделю ничего не произошло, можно расширить период. Если запрос завершился с ошибкой, его можно повторить. Если не хватает прав, можно запросить доступ. Остальные виджеты продолжают работать.</p>`,
demo('track',['edit','settings','states'],'Попробуйте переместить виджеты, посмотреть, как изменится график после настройки, или сравнить три причины отсутствия данных.'))+
panel('system','05 / Дизайн-система','Общая библиотека для Track и CoPilot',
`<p>В библиотеке Air в Figma я настроила два независимых параметра. <b>Продукт</b> определяет, какие элементы управления используются в Track и CoPilot. <b>Тема</b> переключает светлую и тёмную палитры. Разработчик может сравнить одну и ту же кнопку во всех четырёх вариантах.</p>
<p>В дашборде я по-разному оформила команды и выбор значений. В фильтре можно отметить несколько уровней критичности. При выборе другого дашборда он открывается вместо текущего. Удаление виджета я оформила как отдельное действие.</p>`,uiKit('track'))+
panel('result','06 / Итоги','От графика до владельца за один клик',
`<p>Мы выпустили <b>три шаблона дашбордов</b>. Раньше по клику на график открывалась его увеличенная копия. Теперь открывается список приложений и их владельцев с теми же фильтрами. Инженер может отправить владельцу ссылку на эту выборку.</p>
<p>В нашем примере владельцу нужно проверить <b>32 из 208 срабатываний — только критического и высокого уровня</b>. Важнее правильно определить объём работы, чем выиграть несколько секунд при передаче задачи.</p><p>Время передачи задачи мы не измеряли. Я бы сравнила два варианта — ссылку и скриншот — и проверила, найдёт ли получатель нужного владельца и все 32 срабатывания.</p>`),'remate')}


function remate(){return study('remate',
intro('remate'),
[['research','Исследование'],['money','Оплата'],['cancel','Отмена'],['result','Итог']],cover('remate',true),
brief('Я участвовала в восьми интервью и спроектировала поиск матчей, бронирование и оплату.','Я сохранила сортировку по времени. Тем, кто хочет сразу знать, состоится ли игра, добавила фильтр по матчам, где не хватает одного игрока.','Передала макеты в разработку и собрала прототип. В нём можно подтвердить матч, дождаться четвёртого игрока или найти замену отменённой игре.')+
panel('research','01 / Исследование','Если я запишусь, матч состоится?',
`<p>Я участвовала в восьми интервью и спроектировала весь путь от поиска свободного места на корте до оплаты.</p><p>Ещё я сравнила Padel Mates и Playtomic. В испанском App Store мне попался отзыв игрока, которому пришлось звонить в клуб. На матч записались трое, а игру отменили раньше, чем он ожидал. Я решила проверить, что можно понять из нашей карточки ещё до бронирования.</p>
<p>В первой версии мы писали «Осталось два места». Если я приду одна, всё ещё нужен четвёртый игрок. Если с подругой, матч уже можно подтвердить. Я изменила карточку, чтобы она показывала, сколько игроков будет в группе после моей записи.</p><p>Если всегда поднимать наверх матчи, где осталось одно место, парам будет сложнее найти соперников. Я сохранила сортировку по времени и добавила фильтр для тех, кому важно сразу получить подтверждение.</p>`,
figure(['r4','r5'],'Полное расписание и матчи, которым для подтверждения не хватает одного игрока.'))+
panel('money','02 / Оплата','Место забронировано. А игра?',
`<p>Пока в группе трое, банк резервирует деньги до появления четвёртого игрока. Потратить эту сумму уже нельзя. Поэтому на экране оплаты я поставила рядом сумму и крайний срок подтверждения матча. Те же данные есть в билете.</p>
<p>Если игрок бронирует два места и этим закрывает группу, сумма меняется, а банк списывает деньги сразу. Игрок видит оба условия до подтверждения брони.</p>`,
figure(['r2','r3'],'На билетах видно, в какой момент банк списывает зарезервированные 7 €. Каждый экран можно открыть целиком.'))+
panel('cancel','03 / После отмены','Как спасти вечер, если матч отменили',
`<p>В первом варианте после отмены игроку приходилось начинать поиск заново. Я сохранила дату, уровень игры и радиус поиска, чтобы сразу предложить другой матч поблизости. Время и цена могут отличаться, поэтому новую бронь игрок подтверждает сам.</p>`,
figure(['r6','r7'],'За отменённую игру деньги не списываются. Новый матч нужно подтвердить отдельно.'))+
panel('result','04 / Итог','Если последнее место уже заняли',
`<p>Я передала в разработку сценарии поиска, бронирования и оплаты. В следующем прототипе проверила, что произойдёт, если во время повторного бронирования другой человек займёт последнее место.</p><p>Игрок видит, что банк разблокировал деньги за отменённый матч, а новая бронь не прошла. <b>Деньги не списались ни за одну игру.</b></p><p>После запуска я бы проверила, как часто к сроку подтверждения собираются все четверо. Особенно интересны матчи, где не хватало ещё двух игроков.</p>`),'amaurel')}
function amaurel(){return study('amaurel',
intro('amaurel'),
[['log','Запись'],['privacy','Приватность'],['system','Дизайн-система'],['result','Итог']],cover('amaurel',true),
brief('Я спроектировала, разработала и выпустила мини-приложение на русском и английском языках.','У каждого чувства своя шкала интенсивности. Перед сессией можно выбрать, какие части записи показать психологу.','Я проверила сценарий на обоих языках и убедилась, что после перезагрузки приложения все изменения сохраняются.')+
panel('log','01 / Запись','Я радуюсь и тревожусь одновременно',
`<p>В ранней версии стоило добавить второе чувство, как оценка первого сбрасывалась. Я связала каждую оценку с конкретным чувством. Попробуйте изменить уровень тревоги. Оценка радости останется прежней.</p>
<div class="lab moods">${['Радость','Тревога'].map((m,i)=>'<label>'+m+'<output>'+(i?56:82)+'%</output><input type="range" min="0" max="100" value="'+(i?56:82)+'"></label>').join('')}</div>
<p>На ходу мне проще надиктовать всё одной заметкой. Перед сессией с психологом хочется быстро найти конкретную мысль. Я сохранила исходную заметку и дала возможность исправить текст в каждом поле, которое приложение заполнило автоматически.</p>`,figure(['aa4','aa5'],'Исходная заметка и поля, которые можно отредактировать.'))+
panel('privacy','02 / Приватность','Что увидит психолог, когда я передам ему телефон?',
`<p>По умолчанию ничего не выбрано. Я могу показать, что произошло и о чём я подумала, а телесные ощущения оставить при себе. Каждое выбранное поле видно целиком, поэтому я добавила предпросмотр. Когда сессия заканчивается, дневник блокируется.</p>`,figure(['aa6','aa7'],'Во время сессии видны только выбранные поля. После неё дневник блокируется.'))+
panel('system','03 / Дизайн-система','У каждого чувства своя форма',
`<p>В дневнике 21 чувство. Каждому я дала название и свой символ. Символ остаётся тем же и в списке, и в дневнике. По паре значков в записи я узнаю свои чувства ещё до того, как прочту заметку.</p>
<p>В Figma я разделила переменные на две коллекции. Одна отвечает за оформление, другая за язык. Так я могу проверить одни и те же элементы на русском и английском, в светлой и тёмной темах.</p>`,uiKit('amaurel'))+
panel('result','04 / Итог','Одна запись на двух языках',
`<p>Я выпустила Amaurel на русском и английском. Если нужное чувство уже видно на экране «Сейчас», его можно сохранить <b>в два касания</b>. Оценку и заметку можно пропустить.</p><p>В Playwright я проверила одну и ту же вымышленную запись на обоих языках. Вопрос «А вдруг я забуду слова?» приложение отнесло к мыслям. Когда я выразила ту же тревогу утвердительной фразой, она осталась только в исходной заметке.</p>
<p>Я вручную исправила поле и перезагрузила приложение. Обе оценки, исходная заметка и моя правка сохранились.</p><a class="inline" href="https://t.me/amaurel_bot?startapp" target="_blank" rel="noopener">Открыть Amaurel в Telegram ↗</a>`),'elsewhere')}
function elsewhere(){return study('elsewhere',
intro('elsewhere'),
[['scope','Задача'],['forecast','Прогноз'],['result','Итог']],cover('elsewhere',true),
brief('Я спроектировала сравнение расходов на переезд и вместе с iOS-разработчиком работала над первой версией приложения.','Для обеих квартир я использовала один календарь поступлений. Если дата перевода меняется, оба прогноза обновляются одновременно.','Прототип различает две ситуации. В одной денег на платёж не хватает, в другой придётся потратить часть резерва. Приложение в разработке.')+
panel('scope','01 / Задача','Что важно узнать до подписания договора',
`<p>Я изучила 16 сервисов. В PocketSmith прогноз по дням помог мне увидеть, в какой момент закончатся деньги. В двух открытых обсуждениях арендаторы рассказывали, как просили отсрочку или вносили залог частями после каждой зарплаты. Мне хотелось понять, какую именно сумму попросить перенести.</p><p>Для сравнения городов нужны актуальные цены, а для учёта расходов пришлось бы регулярно вносить данные. Я оставила в первой версии то, что можно заполнить за один раз. Достаточно условий по двум квартирам и ближайших платежей.</p>`)+
panel('forecast','02 / Прототип','Что, если деньги придут на день позже срока?',
`<p>Аренда Maple дешевле на 120 € в месяц, но при въезде нужно заплатить на 930 € больше. До перевода на счёте 2 500 €. Перенесите поступление 900 € на дату после 8 апреля и посмотрите, сколько останется после расчёта с каждым арендодателем.</p>
<div class="lab forecast"><div class="choices"><button data-day="0" aria-pressed="false">7 апреля · Вовремя</button><button data-day="1" aria-pressed="true">9 апреля · Позже</button></div><div id="amounts" aria-live="polite"></div></div>
<p>Сначала я считала, какую часть залога достаточно отложить, чтобы хватило на все платежи. Но тогда на еду и транспорт могло ничего не остаться. Я добавила второй вариант расчёта с резервом в 500 €. Пока арендодатель не согласится на отсрочку, прогноз опирается на исходный график платежей.</p>`)+
panel('result','03 / Прототип','Когда задержка перевода меняет выбор',
`<p>Если перевод придёт вовремя, в обоих случаях останется минимум 500 €. Если деньги поступят на два дня позже, <b>на Maple не хватит 300 €</b>. Я предложила два варианта для разговора с арендодателем. Можно перенести 300 €, чтобы хватило на платёж, или 800 €, чтобы ещё и сохранить резерв в 500 €.</p><p>Прототип предупреждает о нехватке денег и отдельно показывает, когда придётся затронуть резерв. Приложение для iOS в разработке. Дальше я бы проверила, помогает ли такое сравнение договориться с арендодателем о дате платежа.</p>`),'copilot')}

const ideas={"1":"Orbit · Мобильный банк","2":"Alta Badia · Горные лыжи","5":"Mile Club · Воскресная пробежка","6":"A morning in Nice · Дневник путешествий","7":"Poppy · Подарочные карты","8":"Sleep · Цели и фазы сна","9":"Fold · Планировщик гардероба","10":"Phase FM · Радио и история треков","11":"Tavola · Приглашения на ужин","12":"Paris with friends · Групповое бронирование","13":"Trip planner · Чат и сохранённые рейсы","16":"Ozon · Мобильный банк","17":"Cargo Distribution · Логистика","19":"Loup · Зимняя коллекция","20":"Echo · Билеты на концерты","21":"Fjord · Бронирование сауны","22":"Sundays · Ужины на крыше","23":"Offcut · Короткометражные фильмы","24":"Sol · Поиск солнечных мест","25":"Matinée · Билеты в кино"};
const conceptOrder=[2,9,10,7,21,6,25,24,1,11,8,19,23,22,12,5,20,16,17,13];
const posterDims={"1":[1520,1900],"2":[1520,1900],"5":[1520,1900],"6":[1520,1900],"7":[1520,1900],"8":[1520,1900],"9":[1820,1365],"10":[1794,1900],"11":[1820,1365],"12":[1600,680],"13":[1600,570],"16":[882,1815],"17":[1600,1000],"19":[1820,1365],"20":[1794,1900],"21":[1794,1900],"22":[1820,1365],"23":[1820,1365],"24":[1794,1900],"25":[1820,1365]};
function concepts(){
 const density=(n)=>'<button data-density="'+n+'" aria-pressed="'+(n===3)+'" aria-label="'+(n===3?'Компактная сетка':'Крупная сетка')+'"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+Array.from({length:n*n},(_,i)=>'<rect x="'+(1+i%n*(24/n))+'" y="'+(1+Math.floor(i/n)*(24/n))+'" width="'+(24/n-2)+'" height="'+(24/n-2)+'" rx="0.8"/>').join('')+'</svg></button>';
 return '<section class="collection" id="concepts" aria-labelledby="sketch-title"><div class="shelf"><h2 id="sketch-title">Концепты<sup>'+conceptOrder.length+'</sup></h2><div class="density" role="group" aria-label="Размер изображений">'+density(2)+density(3)+'</div></div><div class="stream cascade" data-size="3">'+conceptOrder.map(n=>{const k='x'+n,label=ideas[n];alt[k]=label;let [w,h]=posterDims[n];return '<button class="print p'+n+'" style="--ratio:'+w+'/'+h+';" data-id="'+n+'" data-zoom="'+k+'" aria-label="Увеличить '+label+'">'+'<img loading="lazy" decoding="async" width="'+w+'" height="'+h+'" data-asset="'+k+'" alt="'+label+'"><span>'+label.split(' · ')[0]+diag+'</span></button>'}).join('')+'</div></section>'
}
function cv(){return `<div class="wrap resume"><div class="resumeNav"><a href="#projects">← Проекты</a><a class="saveCV" download href="/assets/product-20261229/Anna-Demeshko-CV-RU.pdf?v=profile36">Скачать PDF ↓</a><button type="button" id="print" aria-label="Печать"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" width="19" height="19" aria-hidden="true"><path d="M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6zM17 11.5h2"/></svg></button></div><article class="paper"><h1>Анна Демешко</h1><h2>Старший продуктовый дизайнер</h2><p>Калининград, Россия · Открыта к переезду</p><p class="cvLinks"><a href="mailto:annademeshko.v@gmail.com">annademeshko.v@gmail.com</a><a href="https://annademeshko.com/ru/">annademeshko.com/ru</a><a href="https://www.linkedin.com/in/anna-demeshko-534755238/">LinkedIn</a><a href="https://t.me/annademeshko">Telegram</a></p><p class="profile">5+ лет проектирую цифровые продукты. Специализируюсь на сложных B2B-интерфейсах и инструментах с ИИ. Веду продукт от исследования до релиза, создаю дизайн-системы и собираю прототипы в коде.</p><h3>Опыт работы</h3><section class="cvJob"><h4>AppSec Solutions / Swordfish Security <span>· Старший продуктовый дизайнер</span></h4><small>Сентябрь 2024 — август 2026 · Полная занятость</small><ul><li>Была единственным дизайнером <a class="jobCase" href="https://annademeshko.com/ru/#copilot">CoPilot</a> в команде из пяти человек. Первую версию мы выпустили примерно за месяц. Я собрала выводы ИИ, код и историю решений в одном окне. По оценке аналитиков, разбор крупного сканирования с учётом автоматизации стал занимать 2–3 часа вместо 6–8.</li><li>Переработала дашборды <a class="jobCase" href="https://annademeshko.com/ru/#track">Track 2.0</a> для трёх ролей. Инженер за один клик переходит от графика к приложениям и их владельцам. При передаче ссылки сохраняются выбранные фильтры.</li><li>Создала общую библиотеку компонентов в Figma для обоих продуктов. Описала состояния при сбоях, частичных результатах и ограничениях доступа. Вместе с разработчиками проверяла реализацию.</li></ul></section><section class="cvJob"><h4>Фриланс <span>· Продуктовый и UX/UI-дизайнер</span></h4><small>Январь 2022 — август 2026 · Частичная занятость</small><ul><li>Проектировала веб-сервисы и мобильные приложения от исследования до передачи в разработку. Проводила юзабилити-тесты и проверяла спорные сценарии на интерактивных прототипах.</li><li>Участвовала в восьми интервью для <a class="jobCase" href="https://annademeshko.com/ru/#remate">Remate</a>, испанского приложения для игры в падел. Спроектировала поиск игр, бронирование и оплату. В прототипе проверила отмену матча и одновременную бронь последнего места.</li></ul></section><section class="cvJob"><h4>Positron / Grokhotov Studio <span>· UX/UI-дизайнер</span></h4><small>Январь 2023 — декабрь 2024</small><ul><li>Вела несколько клиентских проектов параллельно. Проектировала адаптивные интерфейсы, проводила юзабилити-тесты, защищала решения перед заказчиками и поддерживала UI-киты.</li></ul></section><h3>Собственный продукт</h3><p>Спроектировала, разработала и запустила <a class="jobCase" href="https://annademeshko.com/ru/#amaurel">Amaurel</a> — дневник эмоций в Telegram на русском и английском языках. Можно отмечать сразу несколько чувств и выбирать, какими записями поделиться.</p><h3>Образование</h3><p>ИТМО · Магистратура по аналитике информационной безопасности, 2022<br>ГУАП · Бакалавриат по теоретической и прикладной лингвистике, 2018</p><h3>Навыки и языки</h3><p>Исследования, проектирование взаимодействий, юзабилити-тесты, дизайн-системы, проверка реализации. Figma, Storybook, Taiga UI, React, HTML/CSS, Claude Code и Codex.</p><p>Русский · родной &nbsp;&nbsp; Английский · B2</p></article></div>`}

let flowSize=null;
function arrange(){
 const shelf=$('.cascade');flowSize?.disconnect();if(!shelf)return;
 const cards=Array.from(shelf.children);let past=0;
 function setLayout(){const w=shelf.clientWidth;if(!w||w===past)return;past=w;
 const count=Number(getComputedStyle(shelf).getPropertyValue('--cols')),gap=parseFloat(getComputedStyle(shelf).columnGap),width=(w-gap*(count-1))/count;
 const heights=Array(count).fill(0);
 for(const tile of cards){
  let [x,y]=posterDims[tile.dataset.id];if(+tile.dataset.id===16){x=4;y=5}
  const index=heights.indexOf(Math.min(...heights)),top=heights[index],height=y*width/x;
  Object.assign(tile.style,{left:index*(width+gap)+'px',top:top+'px',width:width+'px',height:height+'px'});
  heights[index]+=height+gap;
 }
 shelf.style.height=Math.ceil(Math.max(...heights)-gap)+'px';shelf.classList.add('placed')
 }
 setLayout();flowSize=new ResizeObserver(setLayout);flowSize.observe(shelf)
}
const routes={home,about,copilot,track,remate,amaurel,elsewhere,cv};
let current='',returningTo='',observer,frameSizer;
const viewer=$('#viewer'),stage=$('#stage');
const touchPreview=matchMedia('(max-width:740px),(pointer:coarse) and (max-width:1100px)');
let previewEntry=null;
// Give Back one step for the overlay without changing the address or rebuilding the case.
function presentPreview(){
 viewer.showModal();
 const source=selectedBoard||savedFocus;
 if(!touchPreview.matches || !source)return;
 const key=history.state?.portfolioPreview;
 if(key && key===previewEntry?.key)return;
 const entry={source,key:Date.now(),route:location.href};
 try{history.pushState({...history.state,portfolioPreview:entry.key},'');previewEntry=entry}catch{}
}
window.addEventListener('popstate',event=>{
 if(!previewEntry)return;
 if(event.state?.portfolioPreview!==previewEntry.key){if(viewer.open)viewer.close();return}
 const {source,route}=previewEntry;
 if(!viewer.open&&source.isConnected&&route===location.href){
  if(source.matches('.board'))expand(source);else if(source.dataset.zoom)gallery(source.dataset.zoom)
 }
});
let savedFocus=null,zoom=1,selectedBoard=null;
function fillImages(scope=document){
 scope.querySelectorAll('img[data-asset]:not([src])').forEach(n=>{
  const k=n.dataset.asset;
  if(!n.closest('#item-copilot,.leadart,#stage,.bioStart')&&n.closest('.piece,.chapter,.collection'))n.loading='lazy';
  if(/^aa[1-7]$/.test(k)){
   const hd='/assets/product-20261229/detail/'+k+'.webp';
   if(scope===stage){
    n.addEventListener('error',()=>{n.src=media[k]},{once:true});
    n.src=hd;
    return
   }
   if(n.closest('.amaurel-study')){
    n.sizes=n.closest('.leadart')?'(max-width:809px) 31vw, min(30vw,346px)':'auto, (max-width:809px) 44vw, min(35vw,406px)';
    n.srcset=media[k]+' 804w, '+hd+' 1608w'
   }
  }
  n.src=media[k]
 })
}
let booting=false;
function bootDemos(){
 if(booting)return;
 booting=true;
 const lib=document.createElement('script');
 lib.src='/assets/product-20261229/prototypes.js?v=air33';
 lib.onload=()=>{document.querySelectorAll('.board,#stage[data-project]').forEach(n=>{if(n.dataset.requested&&!n.querySelector('iframe')){delete n.dataset.requested;paintBoard(n,true)}})};
 lib.onerror=()=>{booting=false;document.querySelectorAll('.board[data-requested],#stage[data-requested]').forEach(n=>{n.innerHTML='<button data-reload-demo type="button" style="background:var(--bg);color:var(--fg);position:absolute;inset:auto 10px 10px auto;z-index:5;padding:12px">Загрузить снова</button>';n.lastChild.onclick=()=>{n.replaceChildren();bootDemos()}})};
 document.head.append(lib);
}
// Prefer layout zoom when the frame preserves its own CSS viewport.
let nativeFrameZoom;
function canZoomFrame(){
 if(nativeFrameZoom!==undefined)return nativeFrameZoom;
 nativeFrameZoom=false;
 if(!CSS.supports('zoom','1.5'))return false;
 const test=document.createElement('iframe');
 test.style.cssText='position:fixed;visibility:hidden;pointer-events:none;inset:0 auto auto 0;border:0;width:200px;height:80px;zoom:1.5';
 test.setAttribute('aria-hidden','true');
 document.body.append(test);
 try{nativeFrameZoom=test.getBoundingClientRect().width===300&&test.contentWindow.innerWidth===200}
 catch{}finally{test.remove()}
 return nativeFrameZoom
}
function paintBoard(node,reset=false){
 if(!node.isConnected||!node.clientWidth||node.classList.contains('reference'))return;
 const {project:id,scene}=node.dataset,cp=id==='copilot',thumb=node.classList.contains('cover'),big=node===stage;
 if(!apps[id]){node.dataset.requested='yes';if(!big)stillPreview(node);bootDemos();return}
 const dark=root.dataset.theme==='dark';let fr=node.querySelector('iframe');
 const opts=new URLSearchParams({view:scene,theme:dark?(cp?'night':'dark'):'light'});
 if(!cp&&!thumb){opts.set('period','7d');if(scene==='drill')opts.set('levels','0,1')}
 if(thumb)opts.set('still','1');
 const wh=big?[Math.max(320,node.clientWidth/zoom),Math.max(touchPreview.matches?280:560,node.clientHeight/zoom)]:[cp?(thumb?1536:1440):1440,cp?(thumb?864:900):942];
 const scale=big?zoom:Math.max(node.clientWidth/wh[0],node.clientHeight/wh[1]);
 if(!fr||reset){
   if(!big)stillPreview(node)
   fr=document.createElement('iframe');fr.title=labels[id]+' / '+scenes[id][scene];fr.setAttribute('sandbox','allow-scripts allow-downloads');
   fr.setAttribute('referrerpolicy','no-referrer');
   if(thumb){fr.tabIndex=-1;fr.setAttribute('aria-hidden','true');fr.inert=true}
   
   fr.srcdoc=apps[id].replace('SCENEVALUE',()=>opts.toString()).replace('INTERURL',()=>apps.inter);
   // Keep the previous frame visible until the chosen screen has painted.
   const backdrop=big&&reset?node.querySelector('iframe.rendered'):null;
   fr.onload=()=>{
     if(!fr.isConnected)return;
     signal(fr.parentElement);
     requestAnimationFrame(()=>requestAnimationFrame(()=>{
       if(!fr.isConnected)return;
       fr.classList.add('rendered');fr.classList.remove('waitingFrame');
       if(backdrop?.isConnected&&fr.parentElement===stage&&stage.firstElementChild===fr)backdrop.remove()
     }))
   };
   if(backdrop){
     for(const other of Array.from(node.children))if(other!==backdrop)other.remove();
     backdrop.inert=true;backdrop.setAttribute('aria-hidden','true');
     fr.classList.add('waitingFrame');node.prepend(fr)
   }else node.replaceChildren(fr)
 }
 if(!thumb){if(!big&&touchPreview.matches)fr.tabIndex=-1;else fr.removeAttribute('tabindex')}
 const native=scale===1||canZoomFrame();
 fr.style.width=wh[0]+'px';fr.style.height=wh[1]+'px';
 fr.style.zoom=native?String(scale):'1';
 fr.style.transform=native?'none':'scale('+scale+')';
 if(big)signal(node)
}
function signal(node){const fr=node.querySelector('iframe');if(!fr||node.classList.contains('cover'))return;
 fr.contentWindow?.postMessage({channel:node.dataset.project==='copilot'?'copilot8':'track-air',large:node===stage,display:parseFloat(fr.style.width),dark:root.dataset.theme==='dark'},'*')}
function stillPreview(t){
 if(typeof stills==='undefined')return;
 const scene=t.dataset.project==='copilot'&&t.dataset.scene==='empty'?'copilotempty':t.dataset.scene;
 const url=stills[scene+(root.dataset.theme==='dark'?'Dark':'Light')];
 if(!url){t.classList.remove('hasStill');t.style.removeProperty('--still');return}
 t.style.setProperty('--still','url("'+url+'")');t.classList.add('hasStill')
}
function enterBoard(t){
 if(!t.querySelector('iframe'))paintBoard(t)
}
function arm(){
 observer?.disconnect();frameSizer?.disconnect();
 frameSizer=new ResizeObserver(es=>es.forEach(({target:t})=>{if(t.querySelector('iframe'))paintBoard(t)}));
 observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.target.clientWidth){paintBoard(e.target);observer.unobserve(e.target)}}),{rootMargin:'350px 0px'});
 $$('.board').forEach(t=>{stillPreview(t);observer.observe(t);frameSizer.observe(t)});
}
window.addEventListener('message',e=>{
 const d=e.data;if(!d||!['copilot8','track-air'].includes(d.channel))return;
 const f=$$('.board iframe,#stage iframe').find(f=>f.contentWindow===e.source);if(!f)return;
 if(d.type==='wheel'&&!viewer.open&&Number.isFinite(d.delta))window.scrollBy(0,Math.max(-900,Math.min(900,d.delta)));
 if(d.type==='escape'&&f.parentElement===stage&&viewer.open)viewer.close();
 if(d.type==='ready')signal(f.parentNode)
});
function linkTo(page,anchor){
 if(viewer.open)viewer.close();
 const previous=current;
 if(page!==current)previewEntry=null;
 if(anchor==='projects' && returningTo){
  history.replaceState({...history.state,fromProject:returningTo,top:32},'');returningTo=''
 }
 if(page!==current){
  current=page;root.dataset.page=page;
  $('#content').innerHTML=routes[page]();document.title=page==='home'?'Анна Демешко — Senior Product Designer & Creative Technologist':labels[page]+' — Анна Демешко';
  const c=$('.study');if(c){const block=c.querySelector('[data-proof]');if(block)block.querySelector('.chapterHead').insertAdjacentHTML('beforeend',exhibit[page]);const b=$('.brief');c.insertBefore(b,$('.leadart'));c.querySelectorAll('.chapter').forEach(section=>{let lab=section.querySelector('.lab');if(lab)section.querySelector('.chapterHead').append(lab)})}
  fillImages();arrange();arm();wake();if($('.study')){const n=$('.brief').textContent.trim().split(/\s+/).length;$('#brief').dataset.time=Math.max(15,Math.ceil(n/15)*5);$('#brief').textContent='Кратко · '+$('#brief').dataset.time+' с';$('.short').textContent=$('#brief').textContent;formatBrief()}if(page==='copilot')changeStatus(0);if(page==='track')severity(0);if(page==='elsewhere')day(1);
  $('#content').focus({preventScroll:true});window.scrollTo(0,0)
 }
 const dest=anchor&&document.getElementById(anchor);
 if(page==='home'&&anchor==='concepts')document.title='Концепты — Анна Демешко';
 else if(page==='home')document.title='Анна Демешко — Senior Product Designer & Creative Technologist';
 if(page==='home'&&previous&&previous!=='home'&&history.state?.fromProject&&document.getElementById(history.state.fromProject)){
  const item=document.getElementById(history.state.fromProject);item.classList.remove('waiting');
  window.scrollTo(0,Math.max(0,scrollY+item.getBoundingClientRect().top-history.state.top));
  item.focus({preventScroll:true})
 }else if(dest){if(dest.classList.contains('chapter')&&$('.deep')?.hidden)toggleBrief();dest.scrollIntoView({block:'start',behavior:anchor==='projects'&&previous==='home'&&!reduceMotion.matches&&scrollY===0?'smooth':'instant'});if(anchor==='content')dest.focus({preventScroll:true});if(anchor==='contact'){dest.querySelector('.invitation').classList.remove('waiting');dest.querySelector('.invitation').focus({preventScroll:true})}}
 else window.scrollTo(0,0);
 if(page==='home'&&anchor==='projects')$$('.piece').slice(0,2).forEach(n=>n.classList.remove('waiting'));
 highlight()
}
function route(){
 let [k,part]=location.hash.slice(1).split('/');if(k==='ai-lab' && location.protocol!=='file:'){location.replace((document.documentElement.classList.contains('paired')?'./':'/')+'classic.html#ai-lab');return}if(k==='cases-panel')k='projects';if(k==='concepts-panel')k='concepts';if(k==='about-me')k='about';
 if(k==='concepts')linkTo('home','concepts');else if(k==='work'||k==='projects')linkTo('home','projects');else if(Object.hasOwn(routes,k))linkTo(k,part);
 else if(['top','contact','content'].includes(k))linkTo(current||'home',k);
 else linkTo('home',k)
}
function highlight(){
 const nav=$('.contents');if(!nav||nav.classList.contains('compact'))return;
 const parts=$$('.chapter');let i=parts.findLastIndex(e=>e.getBoundingClientRect().top<=Math.max(136,innerHeight*.28));if(innerHeight+scrollY>=document.documentElement.scrollHeight-60)i=parts.length-1;
 const sel=$('.contents select');if(sel&&document.activeElement!==sel)sel.selectedIndex=i+1;
 const links=$$('.contents a:not(.allwork)');links.forEach((a,j)=>{if(i===j)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
function formatBrief(){
 const btn=$('#brief');
 const [action,duration]=btn.textContent.split(' · ');
 if(!duration)return;
 const suffix=document.createElement('span');suffix.className='estimate';suffix.textContent=' · '+duration;
 btn.replaceChildren(action,suffix)
}
function toggleBrief(){
 const b=$('#brief'),active=b.getAttribute('aria-pressed')!=='true';
 $('.brief').hidden=!active;$('.deep').hidden=active;
 [b,$('.short')].forEach(t=>{t.setAttribute('aria-pressed',active);t.textContent=active?'Весь кейс':'Кратко · '+b.dataset.time+' с'});
 formatBrief();$('.contents').classList.toggle('compact',active);
 const start=active?$('.brief'):$('.leadart');
 window.scrollTo(0,Math.max(0,scrollY+start.getBoundingClientRect().top-105));
 if(!active){arm();highlight()}
}
const shortCaption={
 "r1": "Резерв 7 €",
 "r2": "Бронь до 17:30",
 "r3": "Матч оплачен",
 "r4": "Матчи по времени",
 "r5": "Одно место",
 "r6": "Резерв снят",
 "r7": "Матч рядом",
 "aa1": "Выбор чувств",
 "aa2": "Оценка чувств",
 "aa3": "Дневник за неделю",
 "aa4": "Заметка голосом",
 "aa5": "Правка подсказок",
 "aa6": "Выбор записей",
 "aa7": "Дневник закрыт",
 "e0": "Аренда и залог",
 "e1": "Не хватает 300 €",
 "e2": "Залог по частям",
 "colight": "CoPilot · День",
 "codark": "CoPilot · Ночь",
 "trlight": "Track · День",
 "trdark": "Track · Ночь",
 "feedback": "Результаты анализа",
 "stage": "Этапы анализа",
 "button": "Кнопки",
 "row": "Строка отчёта",
 "select": "Меню",
 "severity": "Уровни риска",
 "dashboard": "Дашборды",
 "feelings": "Значки эмоций",
 "chips": "Метки эмоций",
 "tile": "Карточки эмоций",
 "slider": "Сила эмоции",
 "evidence": "Проверки",
 "inline": "Сообщения",
 "field": "Поля ввода",
 "check": "Флажки",
 "filters": "Фильтры",
 "indicators": "Индикаторы",
 "option": "Пункт меню",
 "segment": "Период",
 "tabs": "Вкладки",
 "search": "Поиск",
 "dropdown": "Поле выбора",
 "dates": "Календарь",
 "pagination": "Номера страниц",
 "sidebar": "Боковая панель",
 "account": "Меню профиля",
 "switches": "Переключатель фильтров",
 "pick": "Тревога и радость",
 "rating": "Оценки чувств",
 "diary": "Записи",
 "phrase": "Подсказки",
 "amaicons": "Иконки Amaurel",
 "amafield": "Заметка и поиск",
 "amacta": "Действия",
 "tabbar": "Панель вкладок",
 "setting": "Настройки",
 "sharing": "Общие поля",
 "charts": "Даты и графики"
};
let slideKeys=[],slideIndex=0,gesture=null;
function gallery(k){
 savedFocus=document.activeElement;selectedBoard=null;
 const button=(savedFocus?.dataset.zoom===k?savedFocus:null)||document.querySelector('[data-zoom="'+k+'"]');
 const parent=button?.closest('.stream,.phones,.kitMat,.modeArt,.sequence');
 slideKeys=parent?Array.from(parent.querySelectorAll('[data-zoom]'),b=>b.dataset.zoom):[k];
 slideIndex=Math.max(0,slideKeys.indexOf(k));stage.className='imageview';showImage(0);
 presentPreview()
}
// Fit bitmaps to the pixel density of the display. SVG screens scale freely.
function sizePhoto(photo){
 if(!photo.naturalWidth||!photo.isConnected)return;
 const vector=/\.svg(?:[?#]|$)/i.test(photo.currentSrc||photo.src);
 const native=vector?Infinity:Math.floor(photo.naturalWidth/Math.max(1,window.devicePixelRatio||1));
 if(!vector)photo.style.setProperty('--native-width',native+'px');
 if(!stage.classList.contains('imageview'))return;
 const large=stage.classList.contains('large');
 if(large)stage.classList.remove('large');
 const fit=photo.getBoundingClientRect().width;
 const kit=stage.classList.contains('systemView');
 const phone=/^(?:r|aa|e)\d+$/.test(photo.dataset.asset);
 const desired=fit*(kit?2.45:phone?1.85:2);
 const detail=vector?desired:Math.min(desired,Math.max(fit*1.28,native));
 photo.style.setProperty('--detail-width',Math.round(detail)+'px');
 if(large)stage.classList.add('large')
}
function showImage(step){
 slideIndex=(slideIndex+step+slideKeys.length)%slideKeys.length;
 const k=slideKeys[slideIndex],multi=slideKeys.length>1;
 const title=shortCaption[k]||alt[k]?.split(' · ')[0];
 $('#viewerLabel').textContent=touchPreview.matches?title:alt[k];$('#viewerLabel').setAttribute('aria-live','polite');
 const tools=$('#viewTools');
 if(multi){
   if(!tools.querySelector('[data-slide]'))tools.innerHTML='<button data-slide="-1" aria-label="Предыдущее изображение">←</button><small></small><button data-slide="1" aria-label="Следующее изображение">→</button>';
   tools.querySelector('small').textContent=(slideIndex+1)+' / '+slideKeys.length
 }else tools.replaceChildren();
 stage.className='imageview'+(Object.hasOwn(media,k)&&!/^x\d|^r\d|^aa\d|^e\d|^tbefore|^tdash/.test(k)?' systemView':'');
 stage.innerHTML=img(k,alt[k]);
 const note=airNotes[k];
 if(note){
  const tip=document.createElement('p');tip.className='airLegend';tip.id='air-legend';tip.textContent=note;
  stage.appendChild(tip);stage.querySelector('img').setAttribute('aria-describedby',tip.id)
 }
 const photo=stage.querySelector('img');
 fillImages(stage);
 if(photo.complete&&photo.naturalWidth)sizePhoto(photo);
 else photo.addEventListener('load',()=>sizePhoto(photo),{once:true});
 stage.scrollTo(0,0);
}
viewer.addEventListener('keydown',e=>{if(!selectedBoard&&slideKeys.length>1&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();showImage(e.key==='ArrowRight'?1:-1)}});
function rememberPoint(photo,event){
 const box=photo.getBoundingClientRect();
 if(!box.width||!box.height)return ()=>{};
 const x=(event.clientX-box.left)/box.width,y=(event.clientY-box.top)/box.height;
 return ()=>{
  if(!photo.isConnected)return;
  const next=photo.getBoundingClientRect();
  stage.scrollBy({left:next.left+x*next.width-event.clientX,top:next.top+y*next.height-event.clientY,behavior:'instant'})
 }
}
stage.addEventListener('touchstart',e=>{
 gesture=!selectedBoard&&slideKeys.length>1&&e.touches.length===1&&!stage.classList.contains('large')&&(window.visualViewport?.scale||1)<=1.01?e.touches[0]:null
},{passive:true});
stage.addEventListener('touchcancel',()=>{gesture=null},{passive:true});
stage.addEventListener('touchend',e=>{
 const start=gesture;gesture=null;
 if(!start||e.touches.length||!e.changedTouches.length)return;
 const t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.6)showImage(dx<0?1:-1)
},{passive:true});
stage.addEventListener('click',e=>{
 if(selectedBoard||!e.target.matches('img'))return;
 const keepPoint=rememberPoint(e.target,e);
 if(stage.classList.toggle('large'))keepPoint();else stage.scrollTo(0,0)
});

// The dialog reuses the active iframe where supported. Only explicit screen changes reset the prototype.
const toolbar=$('#viewTools');
let stillZoom=1;
function chooseScreen(button){
 const inDialog=viewer.contains(button);
 if(button.getAttribute('aria-pressed')==='true')return;
 select(button);
 if(inDialog){showScreen(button);return}
 const fig=button.closest('.demo'),node=fig.querySelector('.board'),prior=fig.querySelector('.before');
 const {before,load}=button.dataset;
 if(prior)prior.hidden=!before;
 node.hidden=!!before;
 if(load){
   node.dataset.scene=load;
   paintBoard(node,true);
 }
}
function resizeView(step,keepPoint){
 if(stage.classList.contains('reference')){
   stillZoom=step?Math.min(4,Math.max(.5,stillZoom+step*.25)):1;
   const photo=stage.querySelector('img');
   photo.style.setProperty('--mag',stillZoom);
   const ratio=()=>{if(photo.naturalHeight){photo.style.setProperty('--aspect',photo.naturalWidth/photo.naturalHeight);sizePhoto(photo)}};
   if(photo.complete)ratio();else photo.onload=ratio;
   photo.style.cursor=stillZoom>1?'zoom-out':'zoom-in';
   toolbar.querySelector('[data-resize="0"]').textContent=Math.round(100*stillZoom)+'%';
   if(keepPoint)keepPoint();else stage.scrollTo(Math.max(0,stage.scrollWidth-stage.clientWidth)/2,Math.max(0,stage.scrollHeight-stage.clientHeight)/2)
 }else{
   zoom=step?Math.min(1.6,Math.max(.5,Math.round((zoom+step*.1)*10)/10)):1;
   toolbar.querySelector('[data-resize="0"]').textContent=Math.round(100*zoom)+'%';
   paintBoard(stage)
 }
}
function showScreen(button,opening=false){
 const {load,before}=button.dataset,id=selectedBoard.dataset.project;
 stage.scrollTo(0,0);
 stage.classList.toggle('reference',!!before);
 if(before){
   delete stage.dataset.project;delete stage.dataset.scene;delete stage.dataset.requested;
   stage.innerHTML=img(before,alt[before]);fillImages(stage);
   resizeView(0)
 }else{
   stage.dataset.project=id;stage.dataset.scene=load;
   toolbar.querySelector('[data-resize="0"]').textContent=Math.round(100*zoom)+'%';
   paintBoard(stage,!opening)
 }
}
function expand(node){
 if(viewer.open)return;
 const fig=node.closest('.demo');
 savedFocus=fig.contains(document.activeElement)?document.activeElement:fig.querySelector('[data-expand]');
 selectedBoard=node;zoom=1;
 const tabs=fig.querySelector('.screenPicker').cloneNode(true);
 const active=tabs.querySelector('[aria-pressed=true]');
 viewer.classList.add('explore');
 $('#viewerLabel').textContent=labels[node.dataset.project];
 toolbar.before(tabs);
 toolbar.innerHTML='<button data-resize="-1" aria-label="Уменьшить">−</button><button data-resize="0" aria-label="Исходный масштаб">100%</button><button data-resize="1" aria-label="Увеличить">+</button>';
 stage.className='appview';stage.setAttribute('data-loading',inRussian?'Загружаем прототип…':'Loading prototype…');
 active.autofocus=true;
 presentPreview();
 const f=node.querySelector('iframe');
 if(!node.hidden&&f&&typeof stage.moveBefore==='function')stage.moveBefore(f,null);
 showScreen(active,true)
}
function restoreScreen(){
 const tab=viewer.querySelector('.screenPicker [aria-pressed=true]');
 if(!tab||!selectedBoard.isConnected)return;
 const fig=selectedBoard.closest('.demo'),prior=fig.querySelector('.before');
 const original=fig.querySelectorAll('.screenPicker button')[Array.from(tab.parentElement.children).indexOf(tab)];
 select(original);
 const {before,load}=tab.dataset;
 selectedBoard.hidden=!!before;if(prior)prior.hidden=!before;
 if(before)return;
 const changed=selectedBoard.dataset.scene!==load;
 selectedBoard.dataset.scene=load;
 const f=stage.querySelector('iframe');
 if(f&&typeof selectedBoard.moveBefore==='function'){
   selectedBoard.replaceChildren();selectedBoard.moveBefore(f,null);
   paintBoard(selectedBoard)
 }else paintBoard(selectedBoard,changed);
 stillPreview(selectedBoard);signal(selectedBoard)
}
viewer.addEventListener('close',()=>{
 if(selectedBoard){
   restoreScreen();
   viewer.querySelector('.screenPicker')?.remove();
   viewer.classList.remove('explore');
   delete stage.dataset.project;delete stage.dataset.scene;delete stage.dataset.requested;
   if(!savedFocus?.getClientRects().length)savedFocus=selectedBoard.closest('.demo')?.querySelector('[data-expand]')
 }
 stage.replaceChildren();stage.className='';stage.removeAttribute('data-loading');toolbar.replaceChildren();
 if(savedFocus?.isConnected)savedFocus.focus({preventScroll:true});
 selectedBoard=null;gesture=null;
 if(previewEntry&&history.state?.portfolioPreview===previewEntry.key)history.back()
});
document.addEventListener('keydown',e=>{
 const button=e.target.closest('.screenPicker button');
 if(!button||e.metaKey||e.ctrlKey||e.altKey||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 const group=Array.from(button.parentElement.children),n=group.length;
 const index=e.key==='Home'?0:e.key==='End'?n-1:(group.indexOf(button)+(e.key==='ArrowRight'?1:-1)+n)%n;
 e.preventDefault();group[index].focus({preventScroll:true});chooseScreen(group[index])
});
stage.addEventListener('click',e=>{
 if(selectedBoard&&stage.classList.contains('reference')&&e.target.matches('img'))resizeView(stillZoom>1?0:4,stillZoom>1?null:rememberPoint(e.target,e))
});
viewer.addEventListener('click',e=>{if(e.target===viewer||e.target===stage&&stage.classList.contains('imageview'))viewer.close()});
$('#close').onclick=()=>viewer.close();
$('#theme').onclick=()=>{const sun=root.dataset.theme==='dark';root.dataset.theme=sun?'light':'dark';$$('[data-poster]').forEach(n=>n.src=media[n.dataset.poster+'-'+root.dataset.theme]);$('#theme').setAttribute('aria-label',(sun?'Тёмная тема':'Светлая тема'));$$('.board').forEach(n=>{stillPreview(n);if(n.querySelector('iframe')){if(n.classList.contains('cover'))paintBoard(n,true);else signal(n)}})};
const reasons=['Код виден целиком, но для перехода к следующему отчёту нужно вернуться к списку.','Список остаётся на экране. При ширине 1440 пикселей параметры занимают ещё одну строку и сдвигают код вниз.','Аналитик может расширить панель с кодом и при этом видеть, на каком отчёте остановился в очереди.'];
function severity(n){
 const values=n?[5,23]:[49,32];$$('.bars b').forEach((el,i)=>{el.style.width=(values[i]*2)+'%';$$('.bars strong')[i].textContent=values[i]});
 $('#leader').textContent=n?'Сначала проверьте payments-api. В нём 23 критические проблемы, в auth-service только пять.':'Начните с auth-service. В нём 49 проблем высокого или критического уровня. Оставьте только критические, и порядок изменится.'
}
function changeStatus(n){$('#stateRows').innerHTML=[['Отчёт','Результаты готовы'],['Рекомендации',n?'Получены':'Время истекло'],['Решение аналитика','На проверке']].map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('')+'<p>'+(n?'Рекомендация получена. Решение принимает аналитик.':'Анализ завершён. Результаты можно изучить, пока рекомендации недоступны.')+'</p>'}
function day(n){$('#amounts').innerHTML='<div class="rows"><div><span>Maple · к оплате 2 800 €</span><b>'+(n?'−300 €':'Остаток 600 €')+'</b></div><div><span>Parkside · к оплате 1 870 €</span><b>'+(n?'Остаётся 630 €':'Остаток 1 530 €')+'</b></div></div><p>'+(n?'Для Maple можно отложить платёж на 300 €, чтобы хватило денег, или на 800 €, чтобы сохранить резерв в 500 €.':'В обоих случаях в день переезда останется не меньше 500 €.')+'</p>'}
function select(btn){Array.from(btn.parentElement.querySelectorAll('button[aria-pressed]')).forEach(el=>el.setAttribute('aria-pressed',el===btn))}
document.addEventListener('input',e=>{if(e.target.matches('.moods input'))e.target.closest('label').querySelector('output').textContent=e.target.value+'%'});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(a&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey){
  if(a.matches('.contents .allwork'))returningTo='item-'+current;
  if(a.matches('.piece')){try{history.replaceState({...history.state,fromProject:a.id,top:a.getBoundingClientRect().top},'')}catch{}}
  e.preventDefault();const dest=a.getAttribute('href').slice(1);
  const key=a.closest('.contents')&&dest!=='projects'?current+'/'+dest:['top','contact','content'].includes(dest)?current+'/'+dest:dest;
  if(location.hash==='#'+key)route();else location.hash=key;
  return
 }
 const b=e.target.closest('button');
 if(!b){const node=e.target.closest('.board.live');if(node&&touchPreview.matches)expand(node);return}
 const d=b.dataset;
 if(b.id==='brief'||b.matches('.short'))toggleBrief();
 if(b.id==='print')window.print();
 if(d.zoom){b.focus({preventScroll:true});gallery(d.zoom)}
 if(d.slide)showImage(+d.slide);
 if(d.density){select(b);$('.stream').dataset.size=d.density;arrange()}
 if(d.mode){
  const area=b.closest('.modes');select(b);
  const a=Array.from(area.querySelectorAll('button[aria-pressed=true]'),v=>+v.dataset.value);
  const slot=area.querySelector('.modeArt');slot.innerHTML=modeSample(area.dataset.demo==='amaurel',a[0],a[1]);fillImages(slot)
 }
 if(d.spec!==undefined){
  const area=b.closest('.kit'),slot=area.querySelector('.kitMat'),k=area.dataset.kit;
  if(d.spec!==undefined)select(b);
  const i=+area.querySelector('[data-spec][aria-pressed="true"]').dataset.spec;
  slot.innerHTML=samples(k,i);fillImages(slot);
  area.querySelector('figcaption').textContent=kitGroups[k][i][2];

 }
 if(d.original||d.expand!==undefined)expand(b.closest('.demo').querySelector('.board'));
 if(d.resize!==undefined)resizeView(+d.resize);
 if(d.load||d.before)chooseScreen(b);
 if(d.layout){select(b);$('#reason').textContent=reasons[d.layout]}
 if(d.state){select(b);changeStatus(+d.state)}
 if(d.sev){select(b);severity(+d.sev)}
 if(d.day){select(b);day(+d.day)}
});
const previewSizer=new ResizeObserver(()=>{
 if(!viewer.open)return;
 if(selectedBoard&&!stage.classList.contains('reference')){
  if(stage.querySelector('iframe'))paintBoard(stage);
 }else{
  const photo=stage.querySelector('img');
  if(photo)sizePhoto(photo)
 }
});
previewSizer.observe(stage);
window.addEventListener('scroll',highlight,{passive:true});
document.addEventListener('change',e=>{if(e.target.matches('.contents select')){if(!e.target.value)return;const key=current+'/'+e.target.value;if(location.hash==='#'+key)route();else location.hash=key;e.target.blur()}});
window.addEventListener('hashchange',route);
document.fonts.ready.then(()=>{if(!location.hash.includes('/'))return;const el=document.getElementById(location.hash.split('/')[1]);if(el?.matches('.chapter'))el.scrollIntoView({block:'start',behavior:'instant'})});
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let listing;
function wake(){
 listing?.disconnect();
 if(reduceMotion.matches||!('IntersectionObserver' in window))return;
 listing=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.remove('waiting');listing.unobserve(e.target)}
 }),{rootMargin:'0px 0px 38px 0px',threshold:0});
 $$('.piece,.bioBlock,.invitation').forEach(el=>{if(el.getBoundingClientRect().top>=innerHeight){el.classList.add('waiting');listing.observe(el)}});
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(!reduceMotion.matches&&['','#home','#top'].includes(location.hash)){
 root.setAttribute('data-ink','');
 const stopInk=()=>root.removeAttribute('data-ink');
 window.addEventListener('hashchange',stopInk,{once:true});
 setTimeout(stopInk,2250);
}
route();


(()=>{
 const popup=$('#reachPopup'),button=$('.contactTrigger'),hub=$('.reachHub'),toggle=$('.locale');
 const close=(restore=false)=>{if(popup.hidden)return;popup.hidden=true;button.setAttribute('aria-expanded','false');if(restore)button.focus({preventScroll:true})};
 const position=()=>{
  if(popup.hidden)return;
  const rect=button.getBoundingClientRect();
  popup.style.right='0px';
  const base=popup.getBoundingClientRect();
  const margin=14;
  popup.style.right=(Math.max(0,base.right-document.documentElement.clientWidth+margin)-Math.max(0,margin-base.left))+'px';
  popup.style.maxHeight=Math.max(142,innerHeight-rect.bottom-26)+'px';
 };
 button.addEventListener('click',ev=>{
   if(!popup.hidden){close();return}
   popup.hidden=false;button.setAttribute('aria-expanded','true');position();
   if(ev.detail===0)popup.querySelector('a').focus({preventScroll:true});
 });
 popup.querySelector('.dismiss').addEventListener('click',()=>close(true));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!popup.hidden){e.preventDefault();close(true)}});
 document.addEventListener('pointerdown',e=>{if(!hub.contains(e.target))close()});
 document.addEventListener('focusin',e=>{if(!hub.contains(e.target))close()});
 document.addEventListener('click',e=>{if(!hub.contains(e.target))close()});
 window.addEventListener('resize',position);
 window.addEventListener('pageshow',()=>close());
 const sync=()=>{
   close();
   if(toggle){
     const u=new URL(toggle.getAttribute('hreflang')==='ru'?'/ru/':'/en/',location.origin);
     u.hash=location.hash;toggle.href=u.href;
   }
   const key=location.hash.slice(1).split('/')[0];
   $$('.mast nav>a[href^="#"]').forEach(a=>{if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 };
 sync();window.addEventListener('hashchange',sync);
})();

let dismissCopy;
document.addEventListener('click',async e=>{
 const btn=e.target.closest('.copyEmail');if(!btn)return;
 const addr=btn.previousElementSibling,notice=btn.querySelector('[role=status]');
 let copied=false;
 try{await navigator.clipboard.writeText(addr.textContent);copied=true}
 catch{
   const selection=window.getSelection(),r=document.createRange();r.selectNodeContents(addr);
   selection.removeAllRanges();selection.addRange(r);
   try{copied=document.execCommand('copy')}catch{}
   if(copied)selection.removeAllRanges()
 }
 clearTimeout(dismissCopy);
 notice.textContent=copied?'Скопировано':'Адрес выделен';
 dismissCopy=setTimeout(()=>{notice.textContent=''},1900)
});
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.otherStates[open]')){arm();e.target.querySelectorAll('.board').forEach(n=>paintBoard(n))}},true);
document.addEventListener('pointerover',e=>{const b=e.target.closest('.board.live');if(b&&e.pointerType!=='touch')enterBoard(b)});
window.addEventListener('blur',()=>{const t=document.activeElement?.closest?.('.board.live');if(t)enterBoard(t)});
document.addEventListener('focusin',e=>{const t=e.target.closest('.board.live');if(t)enterBoard(t)});

// Hand lettering is always visible without motion or scripting.
(()=>{
const brand=document.querySelector('.flourish path');
const draw=(p,duration,delay=0,easing='linear')=>{
 if(!p||reduceMotion.matches||!p.animate||!p.getTotalLength)return;
 const length=p.getTotalLength()+4;
 const strokeDasharray=length+'px '+(length+8)+'px';
 p.getAnimations().forEach(a=>a.cancel());
 p.animate([{strokeDasharray,strokeDashoffset:length+3+'px'},{strokeDasharray,strokeDashoffset:'0px'}],{duration,delay,easing,fill:'backwards'});
};
const heading=$('.penContact');
if('IntersectionObserver' in window&&!reduceMotion.matches){
 const show=new IntersectionObserver((es,watch)=>{
   if(!es.some(e=>e.isIntersecting))return;
   watch.disconnect();
   let delay=0;
   heading.querySelectorAll('path').forEach((p,i)=>{
     let duration=Math.round(19+p.getTotalLength()*.72);
     draw(p,duration,delay,i===0||i===9?'cubic-bezier(.26,.26,.56,.82)':'linear');
     delay+=duration+[8,27,6,36,4,36,0,12,0,3][i];
   });
   draw($('.penArrow path'),205,delay-62,'ease-out')
 },{threshold:.035});
 show.observe(heading);
}
$('.brand').addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse'&&!brand.parentElement.getAnimations({subtree:true}).length){draw(brand,388,0,'cubic-bezier(.22,.31,.52,.9)');draw(brand.nextElementSibling,126,398,'ease-out')}});
reduceMotion.addEventListener?.('change',ev=>{if(ev.matches)$$('.penContact path,.penArrow path,.flourish path').forEach(p=>p.getAnimations().forEach(a=>a.cancel()))});
const isContact=()=>location.hash==='#contact'||location.hash.endsWith('/contact');
let anchored=false;
const atContact=()=>isContact()&&document.documentElement.scrollHeight-scrollY-innerHeight<12;
const keepContact=()=>{anchored=atContact()};
window.addEventListener('scroll',keepContact,{passive:true});
document.fonts.ready.then(()=>{if(isContact()&&document.activeElement?.classList.contains('invitation'))$('#contact').scrollIntoView({block:'end',behavior:'instant'});keepContact()});
window.addEventListener('resize',()=>{if(!anchored||!isContact())return;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(isContact())$('#contact').scrollIntoView({block:'end',behavior:'instant'})}))},{passive:true});

})();
