const apps={},media={"pic":"/assets/product-20261229/pic.webp","tbefore":"/assets/product-20261229/tbefore.webp","tdash":"/assets/product-20261229/tdash.webp","aa1":"/assets/product-20261229/aa1.webp","aa2":"/assets/product-20261229/aa2.webp","aa3":"/assets/product-20261229/aa3.webp","aa4":"/assets/product-20261229/aa4.webp","aa5":"/assets/product-20261229/aa5.webp","aa6":"/assets/product-20261229/aa6.webp","aa7":"/assets/product-20261229/aa7.webp","r1":"/assets/product-20261229/r1.webp","r2":"/assets/product-20261229/r2.webp","r3":"/assets/product-20261229/r3.webp","r4":"/assets/product-20261229/r4.webp","r5":"/assets/product-20261229/r5.webp","r6":"/assets/product-20261229/r6.webp","r7":"/assets/product-20261229/r7.webp","copilot-dark":"/assets/product-20261229/copilot-dark.webp","track-dark":"/assets/product-20261229/track-dark.webp","copilot-light":"/assets/product-20261229/copilot-light.webp","track-light":"/assets/product-20261229/track-light.webp","e0":"/assets/product-20261229/e0.svg","e1":"/assets/product-20261229/e1.svg","e2":"/assets/product-20261229/e2.svg","stage":"/assets/product-20261229/stage.png","feedback":"/assets/product-20261229/feedback.png?v=air33","badges":"/assets/product-20261229/badges.png","row":"/assets/product-20261229/row.png?v=air33","evidence":"/assets/product-20261229/evidence.png","inline":"/assets/product-20261229/inline.png","field":"/assets/product-20261229/field.png?v=air33","check":"/assets/product-20261229/check.png?v=air33","filters":"/assets/product-20261229/filters.png?v=air33","indicators":"/assets/product-20261229/indicators.png","select":"/assets/product-20261229/select.png","severity":"/assets/product-20261229/severity.png","dashboard":"/assets/product-20261229/dashboard.png","option":"/assets/product-20261229/option.png?v=air33","segment":"/assets/product-20261229/segment.png?v=air33","tabs":"/assets/product-20261229/tabs.png?v=air33","search":"/assets/product-20261229/search.png?v=air33","dropdown":"/assets/product-20261229/dropdown.png?v=air33","dates":"/assets/product-20261229/dates.png","pagination":"/assets/product-20261229/pagination.png?v=air33","sidebar":"/assets/product-20261229/sidebar.png","account":"/assets/product-20261229/account.png","switches":"/assets/product-20261229/switches.png","trlight":"/assets/product-20261229/trlight.png?v=air33","trdark":"/assets/product-20261229/trdark.png?v=air33","colight":"/assets/product-20261229/colight.png?v=air33","codark":"/assets/product-20261229/codark.png?v=air33","button":"/assets/product-20261229/button.png?v=air33","feelings":"/assets/product-20261229/feelings.png","chips":"/assets/product-20261229/chips.png","pick":"/assets/product-20261229/pick.png","slider":"/assets/product-20261229/slider.png","tile":"/assets/product-20261229/tile.png","rating":"/assets/product-20261229/rating.png","diary":"/assets/product-20261229/diary.png","phrase":"/assets/product-20261229/phrase.png","amaicons":"/assets/product-20261229/amaicons.png","amafield":"/assets/product-20261229/amafield.png","amacta":"/assets/product-20261229/amacta.png","tabbar":"/assets/product-20261229/tabbar.png","setting":"/assets/product-20261229/setting.png","sharing":"/assets/product-20261229/sharing.png","charts":"/assets/product-20261229/charts.png","x1":"/assets/product-20261229/x1.webp","x2":"/assets/product-20261229/x2.webp","x5":"/assets/product-20261229/x5.webp","x6":"/assets/product-20261229/x6.webp","x7":"/assets/product-20261229/x7.webp","x8":"/assets/product-20261229/x8.webp","x9":"/assets/product-20261229/x9.webp","x10":"/assets/product-20261229/x10.webp","x11":"/assets/product-20261229/x11.webp","x12":"/assets/product-20261229/x12.webp","x13":"/assets/product-20261229/x13.webp","x16":"/assets/product-20261229/x16.webp","x17":"/assets/product-20261229/x17.webp","x19":"/assets/product-20261229/x19.webp","x20":"/assets/product-20261229/x20.webp","x21":"/assets/product-20261229/x21.webp","x22":"/assets/product-20261229/x22.webp","x23":"/assets/product-20261229/x23.webp","x24":"/assets/product-20261229/x24.webp","x25":"/assets/product-20261229/x25.webp"},stills={"detailsLight":"/assets/product-20261229/view-detailsLight.webp","detailsDark":"/assets/product-20261229/view-detailsDark.webp","reviewLight":"/assets/product-20261229/view-reviewLight.webp","reviewDark":"/assets/product-20261229/view-reviewDark.webp","failureLight":"/assets/product-20261229/view-failureLight.webp","failureDark":"/assets/product-20261229/view-failureDark.webp","dashboardLight":"/assets/product-20261229/view-dashboardLight.webp","dashboardDark":"/assets/product-20261229/view-dashboardDark.webp","drillLight":"/assets/product-20261229/view-drillLight.webp","drillDark":"/assets/product-20261229/view-drillDark.webp","emptyLight":"/assets/product-20261229/view-emptyLight.webp","emptyDark":"/assets/product-20261229/view-emptyDark.webp","editLight":"/assets/product-20261229/view-editLight.webp","editDark":"/assets/product-20261229/view-editDark.webp","copilotemptyLight":"/assets/product-20261229/view-copilotemptyLight.webp","copilotemptyDark":"/assets/product-20261229/view-copilotemptyDark.webp"};
const root=document.documentElement;
const $=q=>document.querySelector(q);
const $$=q=>Array.from(document.querySelectorAll(q));
const img=(k,alt='',cls='')=>'<img data-asset="'+k+'" alt="'+alt+'" class="'+cls+'" draggable="false">';
const labels={copilot:'CoPilot',track:'Track 2.0',remate:'Remate',amaurel:'Amaurel',elsewhere:'Elsewhere',concepts:'Concepts',about:'About',cv:'CV',home:'Selected work'};
const star='<svg class="star" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M50 0C53 34 66 47 100 50C66 53 53 66 50 100C47 66 34 53 0 50C34 47 47 34 50 0Z"/></svg>';
const diag='<svg class="diag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M4.5 19.5l15-15M5 4.5h14.5V19"/></svg>';
const shots={remate:['r1','r2','r3'],amaurel:['aa1','aa2','aa3'],elsewhere:['e0','e1','e2']};
const alt={r1:'Booking summary with a €7 temporary hold',r2:'A spot is reserved until 17:30',r3:'All four players have joined and the payment has gone through',r4:'Open matches by time',r5:'Matches a solo player can confirm right away',r6:'Cancelled match and released payment hold',r7:'An alternative match near the first club',aa1:'Choose more than one feeling',aa2:'Rate joy and anxiety separately',aa3:'Review the week in the diary',aa4:'Dictated note in the original wording',aa5:'Editable suggestions for a journal entry',aa6:'A restricted session view',aa7:'Locked journal at the end of a session',e0:'Compare two homes by rent and deposit',e1:'A late transfer leaves a €300 gap',e2:'Two ways to split a deposit',tbefore:'Original chart enlarged without an owner list',tdash:'Original Track security dashboard'};
const scenes={
copilot:{parameters:'Report queue',details:'Source code',review:'Review history',setup:'Start a scan',failure:'Partial results',reports:'Reports',empty:'First run',clean:'No findings',loading:'Loading',offline:'Connection error'},
track:{dashboard:'Risk overview',drill:'Affected applications',empty:'First use',library:'Widget library',edit:'Edit layout',settings:'Chart settings',states:'Data states'}};
const board=(project,scene,context='')=>'<div class="board '+context+'" data-project="'+project+'" data-scene="'+scene+'"></div>';
function phones(keys,linked=true) {
 return '<div class="phones count'+keys.length+'">'+keys.map(k=>linked?'<button data-zoom="'+k+'" aria-label="Enlarge '+alt[k]+'">'+img(k,alt[k])+'</button>':img(k,alt[k])).join('')+'</div>'
}
function cover(id,linked=false) {
 if(shots[id])return '<div class="art '+id+'">'+phones(shots[id],linked)+'</div>';
 return '<div class="art '+id+'">'+'<img class="cover" data-poster="'+id+'" alt="'+(id==='copilot'?'Report queue and evidence panel in CoPilot':'Application security dashboard in Track')+'" src="'+media[id+'-'+root.dataset.theme]+'">'+'</div>';
}

const linked='https://www.linkedin.com/in/anna-demeshko-534755238/';
const evidence={"copilot":{"main":"6–8h  →  2–3h","caption":"Review time per large scan, as estimated by analysts. Includes automation.","stage":"In production","about":"I kept the report queue visible while analysts checked AI findings against source code and past decisions.","lead":"I designed how security analysts check AI findings against code and past decisions.","out":"Analysts’ estimate of review time per large scan, including automation.","title":"What changed for analysts?","sub":"With the queue still visible, analysts can check the code, see why a colleague dismissed a warning and decide whether that reasoning still applies.","stat":"From setup to review"},"track":{"main":"One click","caption":"From a risk chart to the affected apps and their owners.","stage":"Shipped in Track 2.0","about":"I redesigned a risk chart so engineers could find the right team and share a filtered list of issues.","lead":"I gave security engineers a direct path from a risk chart to the team responsible.","out":"From a risk chart to affected applications and their owners.","title":"What did the chart leave out?","stat":"Three dashboard templates","sub":"I designed a different starting point for each role. All three use the same filters and the same path to the application list."},"remate":{"main":"€7 held, €0 charged","caption":"A cancelled match in the booking prototype.","stage":"Handed off to engineering","about":"I designed the booking and payment flow for padel players joining a game on their own.","lead":"I designed how padel players find a match, reserve a spot and know when they’ll pay.","out":"In the prototype, the hold is released if the match falls through.","title":"Who pays if the fourth player never joins?","stat":"A booking I could test","sub":"I handed the flows to engineering. In a follow-up prototype, I tested what happens when two people try to rebook the last spot."},"amaurel":{"main":"Two taps","caption":"To save a visible feeling from Now, without a rating or note.","stage":"Live in English and Russian","about":"I designed and built a Telegram journal where people can record conflicting feelings and rate each one separately.","lead":"I built a journal for moments when one word can’t describe how I feel.","out":"From the Now screen, choose a visible feeling and save it without a note or rating.","stat":"One entry, two feelings","sub":"I can rate joy and anxiety separately in the same entry. Changing one rating leaves the other intact."},"elsewhere":{"main":"One budget, two homes","caption":"Change a payday once and both forecasts update.","stage":"iOS prototype","about":"I designed a way to compare rent and deposits when a late transfer could put a move at risk.","lead":"I designed a way to compare two homes by what’s left on the day the deposit is due.","out":"Moving one payment date updates both forecasts in the prototype.","stat":"The cost of waiting","sub":"In the example, the cheaper apartment needs €930 more upfront. A two-day delay turns a €600 balance into a €300 shortfall."}};
const resultLine=(id,link=false)=>{
 const c=evidence[id],tag=link?'a':'div';
 return '<'+tag+' class="outcomeLine"'+(link?' href="#'+id+'/result"':'')+'><span class="resultMetric">'+c.main+(link?'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg>':'')+'</span><span class="resultNote">'+(link?c.out:c.caption)+'</span></'+tag+'>'
};
const exhibit={
copilot:`<div class="proof" aria-label="Analyst estimates for one large scan">
 <div class="proofLabel">Review time per large scan</div>
 <div class="band"><div>Before CoPilot <strong>6–8 hours</strong></div><i style="--hi:100%;--lo:75%"></i></div>
 <div class="band now"><div>With CoPilot <strong>2–3 hours</strong></div><i style="--hi:37.5%;--lo:25%"></i></div>
 <div class="ticks" aria-hidden="true"><span>0</span><span>2</span><span>4</span><span>6</span><span>8h</span></div>
 <div class="proofLabel">The shaded bands show the ranges analysts reported.</div>
</div>`,
track:`<div class="proof">
 <div class="proofLabel">One click on the risk chart</div>
 <div class="proofPair"><span>Before</span><strong>A larger chart</strong></div>
 <div class="proofPair"><span>Track 2.0</span><strong>Apps, owners and available fixes</strong></div>
 <div class="proofLabel">The link keeps the period, severity and sort order.</div>
</div>`,
remate:`<div class="proof">
 <div class="proofLabel">Example booking · €7 per player</div>
 <div class="proofPair"><span>3 of 4 joined</span><strong>€7 on hold</strong></div>
 <div class="proofPair"><span>4 of 4 joined</span><strong>€7 charged</strong></div>
 <div class="proofPair"><span>Game cancelled</span><strong>Hold released</strong></div>
</div>`,
amaurel:`<div class="proof">
 <div class="proofLabel">After reloading · English and Russian</div>
 <div class="proofPair"><span>Two ratings</span><strong>Both saved</strong></div>
 <div class="proofPair"><span>Original note</span><strong>Unchanged</strong></div>
 <div class="proofPair"><span>Edited thought</span><strong>Saved</strong></div>
 <div class="proofLabel">One test entry with simulated Telegram storage.</div>
</div>`,
elsewhere:`<div class="proof">
 <div class="proofLabel">Example · €900 arrives after the deposit is due</div>
 <div class="proofPair"><span>Maple</span><strong>€300 short</strong></div>
 <div class="proofPair"><span>Parkside</span><strong>€630 left</strong></div>
 <div class="proofLabel">Both start with €2,500. Only Parkside leaves the €500 buffer intact.</div>
</div>`
};

const projects=[
 ["copilot","I kept the report queue visible while analysts checked AI findings against source code and past decisions.","Sole product designer","AppSec Solutions · 2025"],
 ["track","I redesigned a risk chart so engineers could find the right team and share a filtered list of issues.","Product designer","AppSec Solutions · 2026"],
 ["remate","I designed the booking and payment flow for padel players joining a game on their own.","Senior product designer","Contract · iOS"],
 ["amaurel","I designed and built a Telegram journal where people can record conflicting feelings and rate each one separately.","Design and development","Telegram Mini App"],
 ["elsewhere","I designed a way to compare rent and deposits when a late transfer could put a move at risk.","Product designer","Independent · iOS"]
];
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
<h1><span class="nametext">Anna Demeshko</span><svg class="autograph" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 484 94" fill="none" stroke="currentColor" stroke-width="2.85" stroke-linecap="round" stroke-linejoin="round">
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
<div class="helloText"><p><span>Senior Product Designer&nbsp;&amp; Creative&nbsp;Technologist</span><br>5+ years in product design</p>
<p>I design and build digital products, from AI tools for enterprise teams to mobile apps of my own. I&nbsp;also create <a class="exhibitions" href="https://annademeshko.com/creative-technologist/" target="_blank" rel="noopener" aria-label="Interactive exhibitions (opens in a new tab)">interactive exhibitions</a> about art and&nbsp;history.</p><div class="baseCity">Belgrade, Serbia &nbsp;·&nbsp; Open to relocation</div>
<div class="reach"><div class="address"><a href="mailto:annademeshko.v@gmail.com">annademeshko.v@gmail.com</a><button type="button" class="copyEmail" title="Copy email address" aria-label="Copy email address"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.2"/><path d="M4.6 13H4a1.65 1.65 0 0 1-1.6-1.65V4A1.65 1.65 0 0 1 4.1 2.4h7.25A1.65 1.65 0 0 1 13 4v.6"/></svg><span role="status"></span></button></div>
<div class="socials"><a href="${linked}" rel="noopener" target="_blank">LinkedIn${diag}</a><a href="https://t.me/annademeshko" rel="noopener" target="_blank">Telegram${diag}</a></div></div></div>
</section>
<section id="projects" aria-label="Projects">${projects.map(projectRow).join('')}</section>${concepts()}</div>`}
function about(){return `<div class="wrap bio"><section class="bioStart split"><figure class="portraitPhoto"><img data-asset="pic" width="400" height="400" alt="Anna Demeshko" fetchpriority="high"></figure><div class="story"><h1>Anna Demeshko</h1><p class="bioRole"><span>Senior&nbsp;Product&nbsp;Designer&nbsp;&amp; Creative&nbsp;Technologist</span><small>5+ years’ experience</small><small>Belgrade, Serbia</small></p>
<p><span>I’ve always been curious about how things work.</span> How does a security analyst decide which of thousands of vulnerabilities to look at first? How do you draw the rose window at Chartres Cathedral with a&nbsp;compass?</p>
<p>I grew up in Vladivostok and moved to St&nbsp;Petersburg to study linguistics. A few years later, I earned a master’s in information security at ITMO. I didn’t expect to use both degrees on a single word.</p>
<p>That word was “Failed”. In <a href="#copilot">CoPilot</a>, an AI tool I designed for security teams, two checks had returned useful results and a third had timed out. I gave each check its own status so the analyst could see what was ready and what to try again.</p>
<p>The question behind <a href="#amaurel">Amaurel</a> was more personal. If I’m excited and anxious at the same time, why should my journal make me choose? I&nbsp;designed and built my own, then launched it on Telegram in English and Russian.</p>
<div class="aboutlinks"><a href="#cv">CV</a><a href="mailto:annademeshko.v@gmail.com">Email</a><a href="https://www.linkedin.com/in/anna-demeshko-534755238/" target="_blank" rel="noopener">LinkedIn</a><a href="https://t.me/annademeshko" target="_blank" rel="noopener">Telegram</a></div></div></section>
<section class="bioBlock split"><h2>Art, history &amp; technology</h2><div><p>As for the rose window, I started with a single petal. Two arcs of a compass gave me the shape. I repeated it twelve times in code and turned the whole ring by 15 degrees. The petals slipped into place between the diamonds.</p>
<p>By the time I was done, I’d built the whole cathedral in 3D. It became an interactive exhibition, <a href="https://annademeshko.com/chartres/" target="_blank" rel="noopener">The Geometry of Faith ↗</a>. You can follow the drawing from the first pencil line, then step inside and look up.</p><div class="aboutlinks"><a class="artlink" href="https://annademeshko.com/creative-technologist/" target="_blank" rel="noopener">Explore my exhibitions ↗</a></div></div></section>
<section class="bioBlock split"><h2>A little more about me</h2><div><p>When I travel, I’m usually the one who stops to look at every stained-glass window. I play the violin and piano, love learning languages and know a little Elvish.</p><div class="aboutlinks"><a href="https://open.spotify.com/playlist/14TdC0nbL1qSOms0uueJ5V" target="_blank" rel="noopener">My Spotify playlist ↗</a></div></div></section>
<section class="bioBlock split"><h2>Work experience</h2><div class="experience"><div><h3>AppSec Solutions</h3><p>Senior Product Designer<br>Sep 2024 – Aug 2026</p></div><div><h3>Freelance</h3><p>Product & UX/UI Designer<br>Jan 2022 – Aug 2026</p></div><div><h3>Positron / Grokhotov Studio</h3><p>UX/UI Designer<br>Jan 2023 – Dec 2024</p></div></div></section></div>`}


// The same set of views stays available when a prototype is expanded.
const inRussian=root.lang==='ru';
const shorten=inRussian?{failure:'Данные',offline:'Сбой',before:'До'}:
 {details:'Code',review:'History',parameters:'Queue',setup:'Start scan',failure:'Partial results',empty:'First run',clean:'Clear',offline:'Error',dashboard:'Overview',drill:'Applications',edit:'Layout',settings:'Settings',states:'Data states'};
const viewLabel=(id,scene)=>{
 const full=scene==='before'?(inRussian?'До изменений':'Before'):scenes[id][scene],short=shorten[scene];
 return short&&short!==full?'<span class="longName">'+full+'</span><span class="shortName">'+short+'</span>':full
};
const demo=(id,list,note,compare='')=>`<figure class="demo"><div class="tools"><div class="screenPicker" role="group" aria-label="Prototype screens">${list.map((scene,i)=>`<button data-load="${scene}" aria-pressed="${!i}">${viewLabel(id,scene)}</button>`).join('')}${compare?'<button data-before="'+compare+'" aria-pressed="false">'+viewLabel(id,'before')+'</button>':''}</div><button type="button" aria-haspopup="dialog" data-expand aria-label="Expand prototype"><span class="expandWord">Expand</span><svg class="expandGlyph" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 8V2.5H8M12 2.5H17.5V8M17.5 12V17.5H12M8 17.5H2.5V12"/></svg></button></div><div class="theatre">${board(id,list[0],'live')}${compare?'<button class="before" hidden data-original="'+compare+'">'+img(compare,alt[compare])+'</button>':''}</div><figcaption>${note}</figcaption></figure>`;
const panel=(ref,label,title,html,visual='')=>`<section class="chapter" id="${ref}"><div class="sectioncopy split"><div class="chapterHead"><div class="kicker"><span>${label.slice(0,2)}</span>${label.slice(5)}</div><h2>${title}</h2></div><div class="prose">${html}</div></div>${visual}</section>`;
const leads={
 copilot:"I designed how security analysts check AI findings against code and past decisions.",
 track:"I gave security engineers a direct path from a risk chart to the team responsible.",
 remate:"I designed how padel players find a match, reserve a spot and know when they’ll pay.",
 amaurel:"I built a journal for moments when one word can’t describe how I feel.",
 elsewhere:"I designed a way to compare two homes by what’s left on the day the deposit is due."};
const roles={
 copilot:['Sole product designer','Team of five','AppSec Solutions · 2025'],
 track:['Product designer','Team of seven','AppSec Solutions · 2026'],
 remate:['Senior product designer','Two designers on a team of seven','iOS · Spain'],
 amaurel:['Design and development','Independent project','Telegram Mini App · 2026'],
 elsewhere:['Product designer','With an iOS developer','In development']
};
const intro=(id)=>`<section class="caseStart"><h1>${labels[id]}</h1><div class="caseIntro"><div class="caseLead"><p>${leads[id]}</p>${resultLine(id,true)}</div><div class="who">${roles[id].map(s=>'<div>'+s+'</div>').join('')}<div class="stageLine">${evidence[id].stage}</div><div class="jump"><button type="button" class="short" aria-pressed="false">Quick read</button>${['copilot','track','amaurel'].includes(id)?'<a href="#'+id+'/system">Design system <span>↓</span></a>':''}</div></div></div></section>`;
const toc=(items)=>`<nav class="contents" aria-label="Case sections"><a href="#projects" class="allwork">← Projects</a><select aria-label="Jump to section"><option value="">Sections</option>${items.map(([id,text])=>'<option value="'+id+'">'+text+'</option>').join('')}</select>${items.map(([id,text])=>'<a href="#'+id+'">'+text+'</a>').join('')}<button id="brief" aria-pressed="false">Quick read</button></nav>`;
const context={"copilot":{"title":"What changed for analysts?","body":"Analysts lost their place each time they switched tabs to verify a warning. I worked with a PM, an analyst and two engineers to ship a first version in about a month, from scan setup to the final decision.","stat":"From setup to review","sub":"With the queue still visible, analysts can check the code, see why a colleague dismissed a warning and decide whether that reasoning still applies."},"track":{"title":"What did the chart leave out?","body":"The old dashboard enlarged a chart when an engineer clicked a bar. To assign a fix, they still had to find the matching applications and rebuild the filters. I redesigned that handoff.","stat":"Three dashboard templates","sub":"I designed a different starting point for each role. All three use the same filters and the same path to the application list."},"remate":{"title":"Who pays if the fourth player never joins?","body":"A player wants a game tonight. The club needs four people to confirm a court. I designed match search, booking and payments so a solo player could tell what was guaranteed before committing any money.","stat":"A booking I could test","sub":"I handed the flows to engineering. In a follow-up prototype, I tested what happens when two people try to rebook the last spot."},"amaurel":{"title":"A journal I can use in the moment","body":"My therapist suggested keeping a journal. I rarely had the notebook with me, and by evening I was rating the whole day. I built Amaurel so I could save a feeling now and return to it later.","stat":"One entry, two feelings","sub":"I can rate joy and anxiety separately in the same entry. Changing one rating leaves the other intact."},"elsewhere":{"title":"Can I afford the cheaper apartment?","body":"I was planning a move abroad when I shifted a freelance payment by a few days. My month-end balance stayed the same. On the day the deposit was due, I was short.","stat":"The cost of waiting","sub":"In the example, the cheaper apartment needs €930 more upfront. A two-day delay turns a €600 balance into a €300 shortfall."}};
const summary=id=>{const c=context[id];return '<section class="overview split"><div><h2>'+c.title+'</h2><p>'+c.body+'</p></div><div><h2>'+c.stat+'</h2><p>'+c.sub+'</p></div></section>'};
const study=(id,opening,sections,media,full,next)=>`<article class="wrap study ${id}-study">${opening}<div class="leadart">${media}${shots[id]?'<p class="galleryHint">Tap to enlarge. Swipe to browse the screens.</p>':''}</div>${toc(sections)}<div class="deep">${summary(id)}${full.replace('id="result"','id="result" data-proof="'+id+'"')}</div><a class="next" href="#${next}"><span>Next case</span><h2>${labels[next]} ${diag}</h2></a></article>`;
const brief=(what,why,outcome)=>`<div class="brief" hidden><div><h3>My contribution</h3><p>${what}</p></div><div><h3>Key decision</h3><p>${why}</p></div><div><h3>Outcome</h3><p>${outcome}</p></div></div>`;
const figure=(keys,note)=>'<figure class="mobile-gallery"><div class="phoneMat">'+phones(keys)+'</div><figcaption>'+note+'</figcaption></figure>';
Object.assign(alt,{
 colight:'CoPilot in light mode',codark:'CoPilot in dark mode',trlight:'Track in light mode',trdark:'Track in dark mode',
 feedback:'Loading, empty, filtered, failed, restricted and clean results',stage:'Five states of an analysis stage',
 button:'Five button styles, each with five interaction states',row:'Interaction states for report 246',select:'Scan mode, severity filter and widget menu',severity:'Selected and unselected options for the five severity levels',dashboard:'Dashboard selector states',feelings:'The 21 shapes in the Amaurel emotion library',chips:'All 21 feeling chips',tile:'Feeling tile variants',slider:'Intensity sliders'
});
Object.assign(alt,{"evidence":"Evidence checklist in two states","inline":"Informational, success, failure and warning messages","field":"Input field interaction states","check":"Checkbox variants including partial selection","filters":"Filter states","indicators":"Finding, critical issue, blocked component and time indicators","option":"Menu item states","segment":"Time range control","tabs":"Navigation tab states","search":"Search states","dropdown":"Choice field states","dates":"Date picker states","pagination":"Page number states","sidebar":"CoPilot sidebar variants","account":"Account menu trigger","switches":"Apply dashboard filters toggle","pick":"Anxiety and joy selected","rating":"Two independently rated feelings","diary":"Diary entry variants","phrase":"Writing prompts","amaicons":"Amaurel icon library","amafield":"Note and search field states","amacta":"Save, add and delete actions","tabbar":"Tab bar variants","setting":"Settings list rows","sharing":"Field selection for a shared entry","charts":"Date controls and charts in both themes"});
const kitGroups={"copilot":[["Results",["stage","feedback","inline"],"A stage can fail while the rest of the report stays usable. Each message gives the analyst a way forward."],["Review queue",["row","tabs","search","pagination"],"The filled row stays selected when keyboard focus moves. The blue ring shows which row or tab will respond to the next keypress."],["Evidence",["evidence","check","badges"],"The checkbox records which evidence the analyst has reviewed. The badge shows the verdict. The ring in the third column shows keyboard focus."],["Inputs",["field","filters","dropdown","option"],"The top-right search field has keyboard focus. A red border signals an error. In the menu, a checkmark stays on the selected option as focus moves."],["Actions",["button","segment"],"Each row shows the same five states, from default to disabled. The blue ring in the fourth column simulates keyboard focus. It sits 2 px outside the button so its size stays the same."],["Navigation",["sidebar","account"],"The active section and the current account help analysts stay oriented as they move from the queue to settings."]],"track":[["Menus",["dashboard","select","option"],"The checkmark stays on the selected option. The blue ring shows which option the keyboard will activate."],["Severity",["severity","filters","check"],"A checkmark marks an included severity level. The outer blue ring in the third column of checkboxes shows keyboard focus."],["Metrics",["indicators","segment","dates"],"The raised segment shows the selected period. The blue ring shows keyboard focus. Changing the period updates all four metrics."],["Navigation",["search","tabs","account","pagination"],"The blue ring shows keyboard focus in search, tabs and pagination. The current tab stays underlined as focus moves."],["Settings",["dropdown","switches","field"],"The chevron points up when the list is open. The blue ring shows keyboard focus. A red border marks a field that needs correcting."],["Actions",["button","inline"],"The primary and destructive actions use different fills. The fourth column shows keyboard focus. Its blue ring sits 2 px outside the button and disappears when focus moves."]],"amaurel":[["Feelings",["feelings","chips"],"The 21 symbols carry through from the first choice to the smaller labels in a diary entry."],["Intensity",["tile","slider","pick","rating"],"A pair of feelings can have two different intensities. The summary keeps the colour, label and value together."],["Notes",["phrase","amafield","amacta"],"A starter phrase can give someone a way into a note. They can still leave the field empty and save the feelings alone."],["Diary",["diary","sharing"],"The private entry and the fields selected for sharing are separate. A person can leave their note out of a session."],["Trends",["charts"],"I checked the same week in both themes. The day, the selected date and the shape of the trend stay in place."],["Navigation",["tabbar","setting","amaicons"],"Labels, icons and selected states repeat in the tab bar and settings. The icon sheet keeps the original vector paths together."]]};
const figSizes={"badges":[2670,264],"stage":[2670,282],"trlight":[2607,1464],"button":[2670,1080],"row":[3000,660],"evidence":[1872,708],"inline":[2880,552],"feedback":[3306,1584],"field":[2667,516],"severity":[3015,468],"check":[2664,552],"filters":[2640,300],"indicators":[1920,996],"dashboard":[2946,312],"tabs":[2340,300],"option":[2946,492],"select":[3000,900],"segment":[2340,300],"dates":[2850,288],"pagination":[2790,270],"search":[2892,312],"dropdown":[2946,498],"account":[2802,336],"trdark":[2607,1464],"switches":[2880,300],"sidebar":[2865,2634],"colight":[2607,1464],"pick":[1368,300],"codark":[2607,1464],"feelings":[3300,2005],"chips":[3081,1026],"slider":[1251,1116],"rating":[1266,516],"phrase":[3444,912],"tile":[1776,1239],"diary":[2496,1680],"amafield":[3120,780],"amaicons":[3050,2005],"amacta":[3372,798],"sharing":[2466,399],"charts":[3300,2195],"setting":[2388,1848],"tabbar":[2460,702]};
const airNotes={
 "button": "The fourth column shows keyboard focus. The blue ring appears only when the button has focus.",
 "check": "The third column shows keyboard focus. A tick means checked. A dash means partially checked.",
 "field": "The top-right field has keyboard focus. The red border below marks an error.",
 "dropdown": "The top-right list is open. The lower-left field has keyboard focus.",
 "filters": "The third filter is open. Its arrow points up.",
 "tabs": "The underline marks the active tab. The blue ring on the fourth tab shows keyboard focus.",
 "segment": "The second segment is selected. The fourth has keyboard focus.",
 "row": "The blue ring around the bottom-left row shows keyboard focus. The tinted row is selected.",
 "option": "The checkmark shows the selected option. The blue ring shows keyboard focus.",
 "pagination": "The filled number is the current page. The blue ring shows keyboard focus.",
 "search": "The search field on the right has keyboard focus."
};
function kitArt(k){
 const [w,h]=figSizes[k];
 return '<button type="button" class="specimen '+k+'" data-zoom="'+k+'" aria-label="Enlarge '+alt[k]+'"><img data-asset="'+k+'" width="'+w+'" height="'+h+'" decoding="async" alt="'+alt[k]+'"></button>'
}
function samples(product,n){
 const [label,keys,copy]=kitGroups[product][n];return '<div class="specimens '+product+' stack'+n+'">'+keys.map(kitArt).join('')+'</div>'
}
function uiKit(product){
 const groups=kitGroups[product];return '<figure class="kit" data-kit="'+product+'"><div class="kitTop"><h3>'+(product==='amaurel'?'Amaurel UI kit':'Air Design System')+'</h3><div class="kitTabs" role="group" aria-label="Figma component sets">'+groups.map(([label],i)=>'<button data-spec="'+i+'" aria-pressed="'+(!i)+'">'+label+'</button>').join('')+'</div></div><div class="kitMat">'+samples(product,0)+'</div><figcaption aria-live="polite">'+groups[0][2]+'</figcaption></figure>'+modeDemo(product)
}
function switchset(k,label,keys,active){return '<div class="modeSet" role="group" aria-label="'+label+'">'+keys.map((v,i)=>'<button data-mode="'+k+'" data-value="'+i+'" aria-pressed="'+(active===i)+'">'+v+'</button>').join('')+'</div>'}
function modeDemo(product){
 const ama=product==='amaurel',first=+(product==='copilot');
 return '<section class="modes split" data-demo="'+product+'"><div class="described"><h3>'+(ama?'One screen in two languages':'One button across two products')+'</h3><p>'+(ama?'I kept language independent of appearance. Try the longer Russian labels in the dark theme.':'The primary action uses the same semantic token in both products. Changing the product sets the colour and corner radius. Changing the theme adjusts contrast.')+'</p><div class="variants">'+(ama?switchset('language','Language',['English','Русский'],0):switchset('product','Product',['Track','CoPilot'],first))+switchset('appearance','Theme',['Light','Dark'],0)+'</div></div><div class="modeArt" aria-live="polite">'+modeSample(ama,first,0)+'</div></section>'
}
function modeSample(am,choice,dark){
 const colors=am?(dark?['#E6F5F1','#F1F3F6','#11161D']:['#192523','#191D25','#F4F5F7']):[choice?(dark?'#2E4A81':'#213864'):(dark?'#3654C4':'#3C5ED5'),dark?'#F3F7FF':'#14213A',dark?'#24324B':'#FFFFFF'];
 let key=(choice?'co':'tr')+(dark?'dark':'light');
 const art=am?'<div class="previewNote '+(dark?'night':'')+'" lang="'+(choice?'ru':'en')+'"><div><span>'+(choice?'Текущая неделя':'Current week')+'</span><b>'+(choice?'На этой неделе записей нет':'No entries this week')+'</b><strong>'+(choice?'Сделать запись':'Add an entry')+'</strong></div></div>':kitArt(key);
 return art+'<div class="tints">'+(am?['Control/action','Text/primary','Surface/canvas']:['action/primary','text/primary','surface/raised']).map((t,i)=>'<span><i style="background:'+colors[i]+'"></i>'+t+'<small>'+colors[i]+'</small></span>').join('')+'</div>'
}
const cpLayouts=`<div class="lab layoutlab"><div class="layouts">${['Full screen','Narrow panel','Split view'].map((s,i)=>'<button data-layout="'+i+'" aria-pressed="'+(i===2)+'"><span class="mini l'+i+'"><i></i><b></b></span>'+s+'</button>').join('')}</div><p id="reason" aria-live="polite">With two resizable panels, analysts can widen the code view and keep their place in the queue.</p></div>`;
const cpStates=`<div class="lab statuslab"><div class="kicker">CoPilot · Report #246 · Sample data</div><div class="choices"><button data-state="0" aria-pressed="true">Advice timed out</button><button data-state="1" aria-pressed="false">Advice available</button></div>
<div class="rows" id="stateRows" aria-live="polite"></div></div>`;

function copilot(){return study('copilot',
intro('copilot'),
[['layouts','Layout'],['history','Decisions'],['eng','Engineering'],['system','Design system'],['result','Outcome']],
demo('copilot',['details','review','parameters'],'<span class="regularNote">Interactive prototype · Sample data. Open a finding to compare the code with the previous review.</span><span class="touchNote">Tap the preview to try CoPilot. Compare the code with the last review using sample data.</span>'),
brief('I worked with a PM, an analyst and two engineers. I designed the scan setup, report queue, evidence view and decision history.','When the advice service failed, the two completed checks were still useful. I gave each stage its own status so analysts could review the available evidence.','Analysts estimated that a large scan took 2–3 hours to review with CoPilot, down from 6–8. This includes automated analysis.')+
panel('layouts','01 / Interaction design','How much space does the code need?',
`<p>A full-screen view gave the code plenty of room. It also hid the queue, so the analyst had to leave the evidence to find the next report. I compared three layouts using the same finding.</p>
${cpLayouts}<p>The narrow panel looked efficient until I tried it on a 1,440-pixel display. Parameters wrapped onto a third line and pushed the code below the fold. The split view kept both the selected report and the relevant code visible.</p>`)+
panel('history','02 / Analyst decisions','A dismissed finding comes back',
`<p>Last week an analyst dismissed a warning because a library was only used in tests. This week the same library appears in a new build. Reusing the earlier decision could hide a real problem.</p>
<p>I separated <b>detection history</b>, which records when the library appeared, from <b>decision history</b>, which records who reviewed it and why. I put the earlier reason beside the checks for the current build.</p><p>Checking both boxes still leaves the finding open. If the build contents are uncertain, the analyst can ask a question and return later. Confirming or dismissing the finding takes a separate action.</p>
<details><summary>What informed this decision</summary><p>I traced a repeat review using sample finding #1902. I also compared the code references in GitHub Code Scanning with the activity history in SonarQube. The question was whether an analyst could tell what had changed since the last build.</p></details>`,
demo('copilot',['review','details'],'Sample finding #1902 · Compare the earlier dismissal with the evidence in the current build.'))+
panel('eng','03 / Engineering','What can we show if one service fails?',
`<p>We had about a month for the first release. The backend engineer and I mapped which stages could run independently and what each would return. I placed the scan mode next to report selection so analysts could choose between a quick check and a deeper review.</p>
<p>In report #246, both analysis engines finish but the advice service times out. A single “Failed” label could send an analyst back to run the entire scan again. I kept each result accessible and showed which service needed a retry.</p>`,
demo('copilot',['failure','setup','reports'],'Try opening the completed checks when the advice service is unavailable.'))+
panel('system','04 / Design system','One report, three kinds of status',
`<p>I gave the report, each service and the analyst’s decision separate states. A report can have useful results if a service fails. A completed scan can still be waiting for a human review.</p>
${cpStates}
<p>I documented those combinations in the design system and checked them with the frontend engineer. A clean scan sends the analyst back to the queue. A connection error offers a retry.</p>`,
uiKit('copilot')+'<details class="otherStates"><summary>Try these states in CoPilot</summary>'+demo('copilot',['empty','clean','loading','offline'],'Compare the next action offered in each state.')+'</details>')+
panel('result','05 / Outcome','How review time changed',
`<p>Analysts put review time at <b>6–8 hours before CoPilot and 2–3 hours after launch</b>. Their estimate covers the entire workflow, including automated analysis. We didn’t measure the time saved by the layout alone.</p><p>I kept the queue, code and previous decision in view. If the advice service failed, the two completed checks were still available.</p><p>In a follow-up test, I’d change the build and check whether analysts caught the difference before dismissing a repeat warning. I’d compare speed only for correct decisions.</p>`),'track')}
const priorities=`<div class="lab priority"><div class="kicker">Same seven days · Sample data</div><div class="choices"><button data-sev="0" aria-pressed="true">Critical + High</button><button data-sev="1" aria-pressed="false">Critical only</button></div><div class="bars"><span>auth-service</span><i><b></b></i><strong>49</strong><span>payments-api</span><i><b></b></i><strong>32</strong></div><p id="leader" aria-live="polite"></p></div>`;
function track(){return study('track',
intro('track'),
[['scope','Priorities'],['owner','Handoff'],['roles','Templates'],['shared','Controls'],['system','Design system'],['result','Outcome']],
demo('track',['dashboard','drill'],'<span class="regularNote">Explore the updated dashboard or switch to the original Track screen. The prototype uses sample data.</span><span class="touchNote">Tap the preview to try the filters with sample data. Choose Before to see the original dashboard.</span>','tdash'),
brief('I audited the original dashboard, mapped the questions different roles needed to answer and designed the widget library, settings and detail views.','I kept the date and severity filters when opening a chart. A link preserves those criteria so the application owner can work from the same selection.','We shipped three starter dashboards and direct access to owners. The new link takes the owner straight to the filtered list. I don’t have a measure of time saved.')+
panel('scope','01 / Prioritisation','Which application comes first?',
`<p>I walked through a weekly review in the original dashboard. The longest bar looked like a good place to start. But the answer changed as soon as I narrowed the review to critical findings.</p>
${priorities}<p>I kept the date range fixed as severity changed. That lets engineers compare the same week and explain why one service needs attention first. When a widget overrides the shared dates, its own period appears beside the title.</p>`)+
panel('owner','02 / Working with the team','The chart was only half the handoff',
`<p>I worked with the PM, analysts and engineers on the dashboard. I used the systems analyst’s specifications to decide what belonged in the overview and what the person investigating a finding needed next.</p>
<p>In the example, <b>32 of 208</b> findings for payments-api meet the severity filter. I put both numbers next to the owner and fix availability. Even when a fix is unavailable, the engineer still knows whom to contact.</p>
<p>A screenshot would freeze those counts and leave the recipient to reconstruct the filters. The shared link keeps the period, filters and sort order. The counts can change as new data arrives.</p>
<details><summary>Research behind the handoff</summary><p>I traced how GitLab links charts to vulnerabilities and how Snyk filters issues with known fixes. For Track I wanted the engineer who received a link to see both the owner and the filters behind that selection.</p></details>`,
demo('track',['drill','dashboard'],'Compare the original expanded chart with the redesigned view. In the new view, filter the table or inspect an owner.','tbefore'))+
panel('roles','03 / Product scope','Three starting points for one dashboard',
`<p>A single dashboard forced every role to sort through someone else’s priorities. At the other extreme, a blank canvas asked people to learn the widget library before seeing any data.</p>
<p>I organised the first screen around the questions each role brings to a review. The templates are editable, and teams that already know what they need can start from scratch.</p>
<dl class="rolelist"><div><dt>AppSec engineer</dt><dd>Which applications have the most critical findings?</dd></div><div><dt>DevSecOps engineer</dt><dd>Where are packages getting blocked?</dd></div><div><dt>Team lead</dt><dd>Which policies are triggered most often?</dd></div></dl>
<p>I chose a picker with previews over a separate setup wizard. People can recognise an unfamiliar metric, see which widgets are already present and add several at once.</p>`,
demo('track',['empty','library'],'Open a starter dashboard or explore the widget library.'))+
panel('shared','04 / Interaction rules','A local change can affect the whole team',
`<p>Moving a widget changes the layout for everyone who uses that dashboard. I put rearranging in a dedicated editing mode so people can discard changes or confirm them together. For a single widget, a side panel lets the engineer preview a new chart type, time range or row count.</p>
<p>I kept the same five severity labels and colours across charts. I also separated three reasons a widget might be empty. A quiet week calls for a wider date range, a failed request calls for a retry, and restricted data calls for an access request. The rest of the dashboard stays available.</p>`,
demo('track',['edit','settings','states'],'Try rearranging the dashboard, previewing a widget change or checking the three data states.'))+
panel('system','05 / Design system','One library for Track and CoPilot',
`<p>In the Air library, I set up two independent choices in Figma. <b>Product</b> changes the controls for Track or CoPilot. <b>Theme</b> changes the colours for light or dark mode. An engineer can compare the same button across all four combinations.</p>
<p>For the dashboard I separated commands from selections. A severity filter can hold several values. Choosing a dashboard replaces the current one. Removing a widget is a separate action with its own visual treatment.</p>`,uiKit('track'))+
panel('result','06 / Outcome','One click from chart to owner',
`<p>We shipped <b>three dashboard templates</b>. Previously, clicking a chart just enlarged it. Now it opens a filtered list of applications and owners. An engineer can send the owner a link to the same selection.</p>
<p>In the example, the owner needs to review <b>32 critical or high findings out of 208</b>. That distinction matters more than shaving a few seconds off the handoff.</p><p>We didn’t measure handoff time. I’d compare a shared link with a screenshot and check whether the recipient identifies the correct owner and all 32 findings.</p>`),'remate')}

function remate(){return study('remate',
intro('remate'),
[['research','Discovery'],['money','Payment'],['cancel','Cancellations'],['result','Outcome']],cover('remate',true),
brief('I took part in eight interviews and designed match discovery, booking and payment flows.','I kept the feed in time order. Players who need a definite answer can filter for games that will be confirmed when they join.','I handed off the designs and built a prototype covering confirmation, waiting for the fourth player and booking a replacement.')+
panel('research','01 / Discovery','Will my booking fill the court?',
`<p>I took part in eight interviews and designed the steps from finding an open game to paying for a place.</p><p>I also compared Padel Mates and Playtomic. A Spanish App Store review described a player who called the club after a three-person match was cancelled earlier than expected. I looked at what our own cards could tell someone before they joined.</p>
<p>The first version said “two spots left”. Joining alone would still leave one vacancy. Bringing a friend would confirm the game. I changed the card to show the line-up after joining.</p><p>Sorting every nearly full game first could make it harder for groups of two to find anyone. I kept the feed chronological and made instant confirmation an optional filter.</p>`,
figure(['r4','r5'],'Compare the full schedule with matches one player can confirm immediately.'))+
panel('money','02 / Payment','A reserved spot and a confirmed game',
`<p>For a match with three players, the bank holds the money until the fourth player joins. A hold still reduces what someone can spend elsewhere. I paired the amount with the confirmation deadline at checkout and repeated it on the ticket.</p>
<p>If someone books two spots and fills the group, the total changes and the charge is immediate. The player sees those terms before committing.</p>`,
figure(['r2','r3'],'The two tickets show when the €7 hold becomes a payment. Open either one to see the full screen.'))+
panel('cancel','03 / Recovery','Saving the evening after a cancellation',
`<p>My first version sent people back to search. Instead I carried over the date, skill level and distance and offered a nearby replacement. I kept the new booking optional because the price and start time could be different.</p>`,
figure(['r6','r7'],'The cancelled booking incurs no charge. The replacement needs a separate confirmation.'))+
panel('result','04 / Outcome','When the last spot disappears',
`<p>I delivered the search, booking and payment flows to engineering. In a follow-up prototype, I tested what happens if someone else takes the last spot while a player is rebooking.</p><p>The player can see that the cancelled game released the hold and the second booking never went through. <b>Neither attempt resulted in a charge.</b></p><p>After launch I’d check how often matches fill by the deadline, especially for groups still waiting for two players.</p>`),'amaurel')}
function amaurel(){return study('amaurel',
intro('amaurel'),
[['log','Capture'],['privacy','Privacy'],['system','Design system'],['result','Outcome']],cover('amaurel',true),
brief('I designed, built and released the mini app in English and Russian.','People can give each feeling its own intensity and choose which parts of an entry are visible in a session.','I tested the entry flow in both languages and verified that changes persisted after reloading the app.')+
panel('log','01 / Capture','Excited and anxious at the same time',
`<p>In an early build, adding a second feeling reset the first rating. I tied each value to its own feeling. In the example below, changing the intensity of anxiety leaves joy where it was.</p>
<div class="lab moods">${['Joy','Anxiety'].map((m,i)=>'<label>'+m+'<output>'+(i?56:82)+'%</output><input type="range" min="0" max="100" value="'+(i?56:82)+'"></label>').join('')}</div>
<p>A single note is easier to dictate on the go. Before a session I want to find specific thoughts. I kept the original note and made the suggested fields editable.</p>`,figure(['aa4','aa5'],'Original note and editable suggestions.'))+
panel('privacy','02 / Privacy','What happens when I hand over my phone?',
`<p>The sharing view opens with nothing selected. I can show the event and the thought while keeping my physical reaction private. Each selected field appears in full, so I added a preview before handing over the phone. Ending the session locks the journal.</p>`,figure(['aa6','aa7'],'Only the selected fields appear in the session. Ending it locks the journal.'))+
panel('system','03 / Design system','A shape for each feeling',
`<p>I paired each of the 21 feelings with a shape and a name. The same symbol follows a feeling from the picker to the journal. In a saved entry, I can recognise the pair I chose even before reading the note.</p>
<p>I separated appearance and language into two Figma variable collections. I can check the same controls in English and Russian, in both light and dark themes.</p>`,uiKit('amaurel'))+
panel('result','04 / Outcome','One journal entry in two languages',
`<p>I shipped Amaurel in English and Russian. On the Now screen, a visible feeling takes <b>two taps to save</b>. Ratings and notes are optional.</p><p>In a Playwright test I tried the same fictional entry in both languages. The parser recognised a question about forgetting my lines as a thought, but missed the same worry phrased as a statement.</p>
<p>I corrected the field and reloaded the app. Both ratings, my original words and the correction were still there.</p><a class="inline" href="https://t.me/amaurel_bot?startapp" target="_blank" rel="noopener">Open Amaurel in Telegram ↗</a>`),'elsewhere')}
function elsewhere(){return study('elsewhere',
intro('elsewhere'),
[['scope','Scope'],['forecast','Forecast'],['result','Outcome']],cover('elsewhere',true),
brief('I designed the move-in comparison and worked with an iOS developer on the first release.','I used a single forecast so an incoming payment could never arrive earlier in one apartment’s calculation than the other.','The prototype distinguishes a cash shortfall from spending below a personal buffer. The app is in development.')+
panel('scope','01 / Scope','A decision before signing',
`<p>I reviewed 16 services. PocketSmith’s daily forecast helped me see when money would run out. In two public discussions, renters described asking for more time or splitting deposits across paydays. I wanted to work out how much to ask a landlord to defer.</p><p>I left out city comparisons, which need up-to-date prices, and ongoing expense tracking, which requires regular entries. A renter can enter two offers and upcoming payments in one sitting.</p>`)+
panel('forecast','02 / Prototype','What if the transfer arrives a day late?',
`<p>Maple saves €120 a month but costs €930 more upfront. Move the €900 transfer past 8 April and see how much is left after paying each landlord. Both forecasts start with €2,500 available before the transfer.</p>
<div class="lab forecast"><div class="choices"><button data-day="0" aria-pressed="false">7 April · On time</button><button data-day="1" aria-pressed="true">9 April · Late</button></div><div id="amounts" aria-live="polite"></div></div>
<p>My first calculation deferred just enough to pay the bills. That could leave nothing for food or transport. I added a second option that protects a €500 buffer in this example. The forecast keeps the original deposit schedule until the landlord agrees.</p>`)+
panel('result','03 / Prototype','When a late payment changes the choice',
`<p>With the transfer on time, both apartments leave at least €500. If it arrives two days later, <b>Maple is €300 short</b>. I designed two options for a renter to discuss with the landlord. Deferring €300 covers the deposit. Deferring €800 also protects the €500 buffer.</p><p>The prototype distinguishes a missed payment from dipping into savings. The iOS app is in development. I’d next check whether renters can use the comparison to negotiate a payment date.</p>`),'copilot')}
const ideas={"1":"Orbit · Personal banking","2":"Alta Badia · Skiing","5":"Mile Club · Sunday 5K","6":"A morning in Nice · Travel journal","7":"Poppy · Personalised gift cards","8":"Sleep · Sleep goals and stages","9":"Fold · Wardrobe planner","10":"Phase FM · Radio and track history","11":"Tavola · Dinner invitations","12":"Paris with friends · Group bookings","13":"Trip planner · Chat and saved flights","16":"Ozon · Mobile banking","17":"Cargo Distribution · Logistics","19":"Loup · Winter collection","20":"Echo · Live music tickets","21":"Fjord · Floating sauna bookings","22":"Sundays · Rooftop dinners","23":"Offcut · Short films","24":"Sol · Finding the sun","25":"Matinée · Cinema tickets"};
const conceptOrder=[2,9,10,7,21,6,25,24,1,11,8,19,23,22,12,5,20,16,17,13];
const posterDims={"1":[1520,1900],"2":[1520,1900],"5":[1520,1900],"6":[1520,1900],"7":[1520,1900],"8":[1520,1900],"9":[1820,1365],"10":[1794,1900],"11":[1820,1365],"12":[1600,680],"13":[1600,570],"16":[882,1815],"17":[1600,1000],"19":[1820,1365],"20":[1794,1900],"21":[1794,1900],"22":[1820,1365],"23":[1820,1365],"24":[1794,1900],"25":[1820,1365]};
function concepts(){
 const density=(n)=>'<button data-density="'+n+'" aria-pressed="'+(n===3)+'" aria-label="'+(n===3?'Compact grid':'Large grid')+'"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+Array.from({length:n*n},(_,i)=>'<rect x="'+(1+i%n*(24/n))+'" y="'+(1+Math.floor(i/n)*(24/n))+'" width="'+(24/n-2)+'" height="'+(24/n-2)+'" rx="0.8"/>').join('')+'</svg></button>';
 return '<section class="collection" id="concepts" aria-labelledby="sketch-title"><div class="shelf"><h2 id="sketch-title">Concepts<sup>'+conceptOrder.length+'</sup></h2><div class="density" role="group" aria-label="Image size">'+density(2)+density(3)+'</div></div><div class="stream cascade" data-size="3">'+conceptOrder.map(n=>{const k='x'+n,label=ideas[n];alt[k]=label;let [w,h]=posterDims[n];return '<button class="print p'+n+'" style="--ratio:'+w+'/'+h+';" data-id="'+n+'" data-zoom="'+k+'" aria-label="Enlarge '+label+'">'+'<img loading="lazy" decoding="async" width="'+w+'" height="'+h+'" data-asset="'+k+'" alt="'+label+'"><span>'+label.split(' · ')[0]+diag+'</span></button>'}).join('')+'</div></section>'
}
function cv(){return `<div class="wrap resume"><div class="resumeNav"><a href="#projects">← Projects</a><a class="saveCV" download href="/assets/product-20261229/Anna-Demeshko-CV-EN.pdf?v=profile36">Download PDF ↓</a><button type="button" id="print" aria-label="Print"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" width="19" height="19" aria-hidden="true"><path d="M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6zM17 11.5h2"/></svg></button></div><article class="paper"><h1>Anna Demeshko</h1><h2>Senior Product Designer</h2><p>Belgrade, Serbia · Open to relocation across Europe, including the UK</p><p class="cvLinks"><a href="mailto:annademeshko.v@gmail.com">annademeshko.v@gmail.com</a><a href="https://annademeshko.com/">annademeshko.com</a><a href="https://www.linkedin.com/in/anna-demeshko-534755238/">LinkedIn</a><a href="https://t.me/annademeshko">Telegram</a></p><p class="profile">I’ve spent 5+ years designing digital products, most recently AI tools for security teams. I lead design from early research through release, build design systems and write code to test ideas with users.</p><h3>Experience</h3><section class="cvJob"><h4>AppSec Solutions / Swordfish Security <span>· Senior Product Designer</span></h4><small>Sep 2024 – Aug 2026 · Full-time</small><ul><li>As the sole designer on a team of five, I helped ship <a class="jobCase" href="${document.documentElement.classList.contains('paired') ? 'https://annademeshko.com/en/' : 'https://annademeshko.com/'}#copilot">CoPilot</a> in about a month. I brought AI recommendations, code and past decisions into one view. Analysts estimated that review time per large scan fell from 6–8 hours to 2–3 hours, including automated analysis.</li><li>Redesigned <a class="jobCase" href="${document.documentElement.classList.contains('paired') ? 'https://annademeshko.com/en/' : 'https://annademeshko.com/'}#track">Track 2.0</a> for three roles. Engineers can go from a risk chart to affected apps and their owners in one click, then share a link that preserves the filters.</li><li>Built a shared Figma library for both products. Defined component states and behaviour for partial results, timeouts and restricted data. Reviewed implementation with engineers.</li></ul></section><section class="cvJob"><h4>Freelance <span>· Product & UX/UI Designer</span></h4><small>Jan 2022 – Aug 2026 · Part-time contracts</small><ul><li>Designed web and mobile products from research through handoff. Tested interactive prototypes with users before development.</li><li>Took part in eight interviews for <a class="jobCase" href="${document.documentElement.classList.contains('paired') ? 'https://annademeshko.com/en/' : 'https://annademeshko.com/'}#remate">Remate</a>, a Spanish padel app. Designed match search, booking and payments. Prototyped cancellations and competing requests for the last spot.</li></ul></section><section class="cvJob"><h4>Positron / Grokhotov Studio <span>· UX/UI Designer</span></h4><small>Jan 2023 – Dec 2024</small><ul><li>Designed responsive websites for several clients in parallel. Used usability tests to refine flows, presented decisions to clients and maintained reusable UI kits.</li></ul></section><h3>Independent work</h3><p>Designed, built and launched <a class="jobCase" href="${document.documentElement.classList.contains('paired') ? 'https://annademeshko.com/en/' : 'https://annademeshko.com/'}#amaurel">Amaurel</a>, a Telegram journal in English and Russian. Users can record mixed feelings and choose which parts of an entry to share.</p><h3>Education</h3><p>ITMO University · Master’s in Information Security Analytics, 2022<br>SUAI · Bachelor’s in Theoretical and Applied Linguistics, 2018</p><h3>Skills and languages</h3><p>Interaction design, user research, usability testing, design systems and implementation review. Figma, Storybook, Taiga UI, React, HTML/CSS, Claude Code and Codex.</p><p>English · B2 &nbsp;&nbsp; Russian · Native</p></article></div>`}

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
 lib.onerror=()=>{booting=false;document.querySelectorAll('.board[data-requested],#stage[data-requested]').forEach(n=>{n.innerHTML='<button data-reload-demo type="button" style="background:var(--bg);color:var(--fg);position:absolute;inset:auto 10px 10px auto;z-index:5;padding:12px">Reload prototype</button>';n.lastChild.onclick=()=>{n.replaceChildren();bootDemos()}})};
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
  $('#content').innerHTML=routes[page]();document.title=page==='home'?'Anna Demeshko — Senior Product Designer & Creative Technologist':labels[page]+' — Anna Demeshko';
  const c=$('.study');if(c){const block=c.querySelector('[data-proof]');if(block)block.querySelector('.chapterHead').insertAdjacentHTML('beforeend',exhibit[page]);const b=$('.brief');c.insertBefore(b,$('.leadart'));c.querySelectorAll('.chapter').forEach(section=>{let lab=section.querySelector('.lab');if(lab)section.querySelector('.chapterHead').append(lab)})}
  fillImages();arrange();arm();wake();if($('.study')){const n=$('.brief').textContent.trim().split(/\s+/).length;$('#brief').dataset.time=Math.max(15,Math.ceil(n/15)*5);$('#brief').textContent='Quick read · '+$('#brief').dataset.time+'s';$('.short').textContent=$('#brief').textContent;formatBrief()}if(page==='copilot')changeStatus(0);if(page==='track')severity(0);if(page==='elsewhere')day(1);
  $('#content').focus({preventScroll:true});window.scrollTo(0,0)
 }
 const dest=anchor&&document.getElementById(anchor);
 if(page==='home'&&anchor==='concepts')document.title='Concepts — Anna Demeshko';
 else if(page==='home')document.title='Anna Demeshko — Senior Product Designer & Creative Technologist';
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
 [b,$('.short')].forEach(t=>{t.setAttribute('aria-pressed',active);t.textContent=active?'Full story':'Quick read · '+b.dataset.time+'s'});
 formatBrief();$('.contents').classList.toggle('compact',active);
 const start=active?$('.brief'):$('.leadart');
 window.scrollTo(0,Math.max(0,scrollY+start.getBoundingClientRect().top-105));
 if(!active){arm();highlight()}
}
const shortCaption={
 "r1": "€7 payment hold",
 "r2": "Spot reserved",
 "r3": "Payment made",
 "r4": "Open matches",
 "r5": "One open spot",
 "r6": "Hold released",
 "r7": "Nearby match",
 "aa1": "Choose feelings",
 "aa2": "Rate feelings",
 "aa3": "Weekly diary",
 "aa4": "Voice note",
 "aa5": "Edit suggestions",
 "aa6": "Shared entries",
 "aa7": "Locked diary",
 "e0": "Rent and deposit",
 "e1": "€300 short",
 "e2": "Split deposit",
 "colight": "CoPilot · Light",
 "codark": "CoPilot · Dark",
 "trlight": "Track · Light",
 "trdark": "Track · Dark",
 "feedback": "Scan results",
 "stage": "Scan stages",
 "button": "Button states",
 "row": "Report row",
 "select": "Menus",
 "severity": "Severity levels",
 "dashboard": "Dashboards",
 "feelings": "Feeling icons",
 "chips": "Feeling tags",
 "tile": "Feeling cards",
 "slider": "Intensity",
 "evidence": "Checklist",
 "inline": "Messages",
 "field": "Text inputs",
 "check": "Checkboxes",
 "filters": "Filters",
 "indicators": "Indicators",
 "option": "Menu item",
 "segment": "Time range",
 "tabs": "Tabs",
 "search": "Search",
 "dropdown": "Select field",
 "dates": "Calendar",
 "pagination": "Pagination",
 "sidebar": "Sidebar",
 "account": "Account menu",
 "switches": "Filter toggle",
 "pick": "Joy and anxiety",
 "rating": "Feeling ratings",
 "diary": "Diary entries",
 "phrase": "Prompts",
 "amaicons": "Amaurel icons",
 "amafield": "Note and search",
 "amacta": "Entry actions",
 "tabbar": "Tab bar",
 "setting": "Settings",
 "sharing": "Shared fields",
 "charts": "Dates and charts"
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
   if(!tools.querySelector('[data-slide]'))tools.innerHTML='<button data-slide="-1" aria-label="Previous image">←</button><small></small><button data-slide="1" aria-label="Next image">→</button>';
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
 toolbar.innerHTML='<button data-resize="-1" aria-label="Zoom out">−</button><button data-resize="0" aria-label="Reset zoom">100%</button><button data-resize="1" aria-label="Zoom in">+</button>';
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
$('#theme').onclick=()=>{const sun=root.dataset.theme==='dark';root.dataset.theme=sun?'light':'dark';$$('[data-poster]').forEach(n=>n.src=media[n.dataset.poster+'-'+root.dataset.theme]);$('#theme').setAttribute('aria-label','Switch to '+(sun?'dark':'light')+' theme');$$('.board').forEach(n=>{stillPreview(n);if(n.querySelector('iframe')){if(n.classList.contains('cover'))paintBoard(n,true);else signal(n)}})};
const reasons=['The code has room, but an analyst must leave it to see the rest of the queue.','The list stays visible. On a 1,440-pixel display, the extra row of parameters pushes code out of view.','With two resizable panels, analysts can widen the code view and keep their place in the queue.'];
function severity(n){
 const values=n?[5,23]:[49,32];$$('.bars b').forEach((el,i)=>{el.style.width=(values[i]*2)+'%';$$('.bars strong')[i].textContent=values[i]});
 $('#leader').textContent=n?'Start with payments-api. It has 23 critical findings, compared with five in auth-service.':'Start with auth-service. It has 49 high or critical findings. Switch to critical only to see the order change.'
}
function changeStatus(n){$('#stateRows').innerHTML=[['Report','Results available'],['Advice service',n?'Completed':'Timed out'],['Analyst decision','In review']].map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('')+'<p>'+(n?'A recommendation is now available. The analyst still needs to decide.':'The analysis engines finished. The analyst can review their results while advice is unavailable.')+'</p>'}
function day(n){$('#amounts').innerHTML='<div class="rows"><div><span>Maple · €2,800 due</span><b>'+(n?'−€300':'€600 left')+'</b></div><div><span>Parkside · €1,870 due</span><b>'+(n?'€630 left':'€1,530 left')+'</b></div></div><p>'+(n?'For Maple, defer €300 to cover the gap or €800 to keep a €500 buffer.':'Both offers leave at least €500 on move-in day.')+'</p>'}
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
 notice.textContent=copied?'Copied':'Email selected';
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
