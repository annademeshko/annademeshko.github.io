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
const evidence={"copilot":{"main":"6–8h  →  2–3h","caption":"Analysts’ estimate of the time it took to review a large scan before and after CoPilot, including automated checks.","stage":"First version shipped","about":"I put the code, the AI’s recommendation and the review history on one screen so analysts could check whether a warning was justified.","lead":"The AI flagged a possible vulnerability. Was it right? Analysts can check the code and the team’s past decisions on the same screen.","out":"Analysts’ estimate of the time it took to review a large scan before and after CoPilot, including automated checks.","title":"Why analysts kept losing their place","stat":"Keeping the queue in view","sub":"I split the screen in two. Analysts choose a report on the left. On the right, they can read the code and compare the AI’s recommendation with a colleague’s earlier decision."},"track":{"main":"One click","caption":"From a bar on the chart to a list of affected applications and their owners.","stage":"Shipped in Track 2.0","about":"I redesigned the dashboard so security engineers could decide which application to check first and get the right team involved.","lead":"A report can contain thousands of findings. Where do you start? Track shows which applications have the most critical issues and who can fix them.","out":"From a bar on the chart to a list of affected applications and their owners.","title":"Clicking a chart just made it bigger","stat":"Now the chart tells you who to contact","sub":"Clicking a bar opens a table underneath the chart. Each row shows the application, its owner and whether a fix is available. Engineers can share a link that keeps the dates and filters they’ve chosen."},"remate":{"main":"€7 on hold","caption":"In the prototype, the bank only takes payment once all four players have booked.","stage":"Designs handed over to engineering","about":"Remate helps you find a padel match when you don’t have a partner. I designed the search, booking and payment screens.","lead":"I want to play padel tonight. If I book on my own, will the match go ahead? Remate tells me before I pay.","out":"In the prototype, the bank only takes payment once all four players have booked.","title":"Four bookings, no match","stat":"What do I need to know before I pay?","sub":"If I’m the fourth player, the match is confirmed straight away. If I’m the third, how long do I have to wait? And what happens to my money if the club calls the game off?"},"amaurel":{"main":"Two taps","caption":"Choose a feeling on the Now screen and save it. The rating and note can wait.","stage":"Live in English and Russian","about":"In Amaurel, you can log a feeling as it happens and come back later to write about it. I designed and built the journal in Telegram.","lead":"By the evening, I could barely remember how I’d felt that morning. I built Amaurel to capture the feeling straight away and fill in the details later.","out":"Choose a feeling on the Now screen and save it. The rating and note can wait.","title":"Why I kept giving up after a few days","stat":"“What changed afterwards?”","sub":"I put all five questions on my phone and tried answering them straight away. The last one stopped me. How could I know what had changed when it had only just happened? I decided one feeling was enough to start an entry."},"elsewhere":{"main":"Two flats","caption":"Change the date you get paid and see which flat you can afford.","stage":"iOS prototype","about":"I designed an app that compares two flats and shows whether you can cover the rent and deposit on the day you move in.","lead":"My monthly budget looked fine. Would I have enough for the deposit on moving day? That depended on when I got paid.","out":"Change the date you get paid and see which flat you can afford.","title":"Why the payment date mattered","stat":"One calendar for both flats","sub":"I put income and everyday expenses on a shared calendar and kept the rent and deposit separate for each flat. If a client pays late, I only have to change one date."}};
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
 ["copilot","I put the code, the AI’s recommendation and the review history on one screen so analysts could check whether a warning was justified.","Sole product designer","AppSec Solutions · 2025"],
 ["track","I redesigned the dashboard so security engineers could decide which application to check first and get the right team involved.","Product designer","AppSec Solutions · 2026"],
 ["remate","Remate helps you find a padel match when you don’t have a partner. I designed the search, booking and payment screens.","Senior product designer","Contract · iOS"],
 ["amaurel","In Amaurel, you can log a feeling as it happens and come back later to write about it. I designed and built the journal in Telegram.","Design and development","Telegram Mini App"],
 ["elsewhere","I designed an app that compares two flats and shows whether you can cover the rent and deposit on the day you move in.","Product designer","Independent · iOS"]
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
 copilot:"The AI flagged a possible vulnerability. Was it right? Analysts can check the code and the team’s past decisions on the same screen.",
 track:"A report can contain thousands of findings. Where do you start? Track shows which applications have the most critical issues and who can fix them.",
 remate:"I want to play padel tonight. If I book on my own, will the match go ahead? Remate tells me before I pay.",
 amaurel:"By the evening, I could barely remember how I’d felt that morning. I built Amaurel to capture the feeling straight away and fill in the details later.",
 elsewhere:"My monthly budget looked fine. Would I have enough for the deposit on moving day? That depended on when I got paid."};
const roles={
 copilot:['Sole product designer','Team of five','AppSec Solutions · 2025'],
 track:['Product designer','Team of seven','AppSec Solutions · 2026'],
 remate:['Senior product designer','Two designers on a team of seven','iOS · Spain'],
 amaurel:['Design and development','Independent project','Telegram Mini App · 2026'],
 elsewhere:['Product designer','With an iOS developer','In development']
};
const intro=(id)=>`<section class="caseStart"><h1>${labels[id]}</h1><div class="caseIntro"><div class="caseLead"><p>${leads[id]}</p>${resultLine(id,true)}</div><div class="who">${roles[id].map(s=>'<div>'+s+'</div>').join('')}<div class="stageLine">${evidence[id].stage}</div><div class="jump"><button type="button" class="short" aria-pressed="false">Quick read</button>${['copilot','track','amaurel'].includes(id)?'<a href="#'+id+'/system">Design system <span>↓</span></a>':''}</div></div></div></section>`;
const toc=(items)=>`<nav class="contents" aria-label="Case sections"><a href="#projects" class="allwork">← Projects</a><select aria-label="Jump to section"><option value="">Sections</option>${items.map(([id,text])=>'<option value="'+id+'">'+text+'</option>').join('')}</select>${items.map(([id,text])=>'<a href="#'+id+'">'+text+'</a>').join('')}<button id="brief" aria-pressed="false">Quick read</button></nav>`;
const context={"copilot":{"title":"Why analysts kept losing their place","body":"To check a warning, an analyst would open the code in another tab. Back in the queue, they’d have to find the same row again. If a colleague had dismissed the warning before, there was still the question of why.","stat":"Keeping the queue in view","sub":"I split the screen in two. Analysts choose a report on the left. On the right, they can read the code and compare the AI’s recommendation with a colleague’s earlier decision."},"track":{"title":"Clicking a chart just made it bigger","body":"Engineers got a closer look at the same numbers. To find out who could fix the problem, they had to switch screens, set the dates again and look up the application.","stat":"Now the chart tells you who to contact","sub":"Clicking a bar opens a table underneath the chart. Each row shows the application, its owner and whether a fix is available. Engineers can share a link that keeps the dates and filters they’ve chosen."},"remate":{"title":"Four bookings, no match","body":"You need four players for a game of doubles. If two people book places on one court and two book on the next, the club has four bookings and nobody gets to play.","stat":"What do I need to know before I pay?","sub":"If I’m the fourth player, the match is confirmed straight away. If I’m the third, how long do I have to wait? And what happens to my money if the club calls the game off?"},"amaurel":{"title":"Why I kept giving up after a few days","body":"My therapist suggested writing down what happened, what went through my mind and how my body reacted. I rarely had my notebook with me. By the time I sat down to write, I was summing up the whole day.","stat":"“What changed afterwards?”","sub":"I put all five questions on my phone and tried answering them straight away. The last one stopped me. How could I know what had changed when it had only just happened? I decided one feeling was enough to start an entry."},"elsewhere":{"title":"Why the payment date mattered","body":"While I was planning a move, I pushed a freelance payment back two days in my spreadsheet. My balance at the end of the month stayed the same. On the day I had to sign the lease, I no longer had enough for the deposit.","stat":"One calendar for both flats","sub":"I put income and everyday expenses on a shared calendar and kept the rent and deposit separate for each flat. If a client pays late, I only have to change one date."}};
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
[['layouts','Layout'],['history','History'],['eng','Engineering'],['system','Design system'],['result','Outcome']],
demo('copilot',['details','review','parameters'],'<span class="regularNote">Switch from Source code to Review history to see why an analyst dismissed the warning. The prototype uses sample data.</span><span class="touchNote">Tap the preview and open Review history to check the previous decision. The data is fictional.</span>'),
brief("I was the only designer on a team of five, responsible for scan setup and report review. We shipped the first version in about a month.","The queue stays visible while analysts read the code. Next to the AI’s recommendation, they can see why a colleague dismissed a similar warning.","Analysts estimated that reviewing a large scan took 2–3 hours, down from 6–8. Automated checks account for part of that saving.")+
panel('layouts','01 / Layout','How do you read the code without losing your place?',
`<p>I tried three layouts with the same warning. Full screen gave the code plenty of room but hid the queue. A narrow side panel kept the queue visible, but I had to scroll to find the first line of code.</p>
${cpLayouts}<p>On a 1,440-pixel-wide screen, one extra line of text was enough to push the code out of view. I chose a split view with a divider analysts can drag. They can give the code more room and still see which report they’re reviewing.</p>`)+
panel('history','02 / Review history','We dismissed this last week. What’s changed?',
`<p>Last week, the scanner flagged a library that was only used in tests. It never reached users, so an analyst dismissed the warning. Now the scanner has found it again. Did the library make it into this release?</p>
<p>I split the history into two parts. One shows <b>when the scanner found the library</b>. The other explains <b>why an analyst dismissed the warning</b>. I put the most recent explanation next to the checks for the current release.</p><p>If the evidence is inconclusive, the analyst can leave a question for a colleague and come back later. Ticking every box still leaves the warning open. The analyst decides whether to confirm or dismiss it.</p>
<details><summary>What belongs next to the code?</summary><p>I worked through this example using sample data. In GitHub code scanning, I looked at how to get from a warning to the relevant line of code. In SonarQube, I looked at how to find a colleague’s explanation. In CoPilot, both are available as soon as you open the finding.</p></details>`,
demo('copilot',['review','details'],'Open the review history for sample finding #1902. Does the earlier explanation still hold?'))+
panel('eng','03 / Engineering','Both checks finished. Where’s the recommendation?',
`<p>We had about a month to ship. The backend engineer and I worked out which checks could run independently. I put the scan options next to the report selector. Analysts can run one check for a quick assessment or run both and ask for a recommendation.</p>
<p>In report #246, both checks finished, but the request for a recommendation timed out. A single “Failed” message could make an analyst think they had to start again. I gave each stage its own status so analysts can read both results and retry just the request that failed.</p>`,
demo('copilot',['failure','setup','reports'],'Open the results of both checks while the recommendation is unavailable.'))+
panel('system','04 / Design system','What’s finished and what still needs attention?',
`<p>The scan is complete, the recommendation hasn’t arrived and an analyst is still reading the code. All three can be true of the same report. I gave the scan, the recommendation and the analyst’s decision separate status labels.</p>
${cpStates}
<p>The frontend engineer and I checked what analysts could do in each state. If the scan found nothing, they could return to the queue. If the connection dropped, they could retry.</p>`,
uiKit('copilot')+'<details class="otherStates"><summary>Try these states in CoPilot</summary>'+demo('copilot',['empty','clean','loading','offline'],'See what you can do in each state.')+'</details>')+
panel('result','05 / Outcome','Reviewing a large scan took 2–3 hours instead of 6–8',
`<p>These figures come from the analysts who used CoPilot. Their estimates cover the whole review, including the automated checks. We didn’t measure how much time the interface alone saved.</p><p>For a follow-up test, I’d give analysts two similar reports. In one, the library would now ship with the application. Would they spot the change before dismissing the warning again?</p>`),'track')}
const priorities=`<div class="lab priority"><div class="kicker">Same seven days · Sample data</div><div class="choices"><button data-sev="0" aria-pressed="true">Critical + High</button><button data-sev="1" aria-pressed="false">Critical only</button></div><div class="bars"><span>auth-service</span><i><b></b></i><strong>49</strong><span>payments-api</span><i><b></b></i><strong>32</strong></div><p id="leader" aria-live="polite"></p></div>`;
function track(){return study('track',
intro('track'),
[['scope','Priorities'],['owner','Sharing'],['roles','Templates'],['shared','Settings'],['system','Design system'],['result','Outcome']],
demo('track',['dashboard','drill'],'<span class="regularNote">Explore the new dashboard or switch to the original version. The prototype uses sample data.</span><span class="touchNote">Tap the preview to try the filters with sample data. Choose Before to see the original dashboard.</span>','tdash'),
brief("I looked at how engineers decide which applications to review, then designed the dashboard, widget library and settings.","I linked each chart to a table. One row shows how many issues need attention, whether a fix is available and who owns the application.","We shipped three dashboard templates. Engineers can open the list of applications in one click and share a link with all the filters in place.")+
panel('scope','01 / Priorities','Which application should I check first?',
`<p>In this week’s sample report, the sign-in service has the most high and critical findings combined. Narrow the list to critical findings alone and the payments service moves to the top.</p>
${priorities}<p>Try switching the filter. I put the severity filter on the chart and kept the date range the same across the dashboard. That way, engineers can compare the same week even as they narrow their search.</p>`)+
panel('owner','02 / Sharing findings','How do you share just 32 of the 208 findings?',
`<p>Our systems analyst documented what data we had for each application. I split it between two views. The chart shows where the biggest problems are. The table gives engineers the details they need to pass the work on.</p>
<p>The payments service had <b>208 findings that week</b>. Of those, <b>32 were rated high or critical</b>. I put the two numbers side by side, along with the application owner’s name and whether a fix was available.</p>
<p>Send someone a screenshot and they have to recreate the filters from it. I added a “Copy link” button that keeps the dates, filters and sort order. The numbers update as new findings come in.</p>
<details><summary>How GitLab and Snyk handle this</summary><p>I looked at how GitLab links charts to vulnerabilities and how Snyk lets people filter for issues with a known fix. In Track, the engineer opening a link also needs to see who owns the application and which filters their colleague used.</p></details>`,
demo('track',['drill','dashboard'],'Compare the old chart with the new table. Try filtering the results to find the owner of an application.','tbefore'))+
panel('roles','03 / First use','What should a new user see first?',
`<p>The first thing people saw when they opened Track was a blank dashboard with a plus button. They had to learn which widgets to add before they could see any data.</p>
<p>I designed three templates, each based on a question someone on the team needed to answer. Teams can edit any of the templates or start from scratch.</p>
<dl class="rolelist"><div><dt>AppSec engineer</dt><dd>Which applications have the most critical findings?</dd></div><div><dt>DevSecOps engineer</dt><dd>Where are packages getting blocked?</dd></div><div><dt>Team lead</dt><dd>Which policies are triggered most often?</dd></div></dl>
<p>In the library, each widget has a small preview. I marked the ones already on the dashboard and made it possible to add several at once.</p>`,
demo('track',['empty','library'],'Try a dashboard template or explore the widget library.'))+
panel('shared','04 / Settings','Who else will see my changes?',
`<p>Moving a chart on a shared dashboard moves it for everyone. I added an edit mode so people can try different layouts and undo all their changes in one go. The team only sees the new layout once it’s saved.</p>
<p>For changes to a single chart, I designed a side panel with a live preview. I also looked at why a chart might be empty. A quiet week might mean you need a wider date range. If the data hasn’t loaded, you can retry. If you don’t have permission, you can request access.</p>`,
demo('track',['edit','settings','states'],'Move a chart, preview a change or explore the three reasons a chart might be empty.'))+
panel('system','05 / Design system','One library for Track and CoPilot',
`<p>I built a shared Figma library called Air with two settings. <b>Product</b> switches between Track and CoPilot controls. <b>Theme</b> switches between light and dark mode. Developers can compare the same button in all four combinations.</p>
<p>In Track, the menu design depends on what happens when you choose an item. You can tick several severity levels at once. Choosing a dashboard opens it straight away. I gave “Remove widget” its own treatment so it stands out from the other options.</p>`,uiKit('track'))+
panel('result','06 / Outcome','One click to find out who owns the application',
`<p>We shipped the redesigned dashboard in Track 2.0. Engineers can now open the application list directly from a chart and send the owner a link with the right filters already applied.</p>
<p>We didn’t measure how long it took to pass a finding on. To test the new design, I’d send one group a screenshot and the other a link. Could they find the right owner and pick out the 32 findings that needed attention?</p>`),'remate')}

function remate(){return study('remate',
intro('remate'),
[['research','Finding a game'],['money','Payment'],['cancel','Cancellations'],['result','Outcome']],cover('remate',true),
brief("I took part in eight interviews and designed the steps from finding a game to booking and paying for a place.","Before you book, you can see whether you’ll be the fourth player. If the match still needs someone else, you’ll know how much the bank will hold and for how long.","I handed the designs over to the developers and built a follow-up prototype. If the club cancels, players can find another match nearby that evening.")+
panel('research','01 / Finding a game','Booking on my own or with a friend?',
`<p>I took part in eight interviews and compared how people book matches in Padel Mates and Playtomic. In one App Store review, a player described calling the club to find out why a match with three players had been cancelled earlier than expected.</p>
<p>Our match card said “Two spots left”. If I book on my own, I still need another player. If I bring a friend, the game is on. I changed the card to show <b>how many players you’d have if you booked</b>.</p><p>I considered putting games that needed just one more player at the top. That would have made it harder for pairs to find opponents. I kept the games in order of start time and added a filter for players who want instant confirmation.</p>`,
figure(['r4','r5'],'The full evening schedule on the left. On the right, games where you’d be the fourth player.'))+
panel('money','02 / Payment','When will I be charged?',
`<p>If you’re the third player, the bank puts a hold on your €7. You haven’t been charged yet, but you can’t use that money to book another game. I showed the amount and the deadline together, first at checkout and again on the ticket.</p>
<p>Booking the last two places fills the court. Before you confirm, you can see the total for both players and that you’ll be charged straight away.</p>`,
figure(['r2','r3'],'The tickets show when the bank takes the €7 payment. Open either one for a closer look.'))+
panel('cancel','03 / Cancellations','Finding another game that evening',
`<p>My first design sent players back to the start of the search when the club cancelled a match. The new version uses the same date, area and skill level to suggest another game on the cancellation screen. The price and start time can change, so the player decides whether to take the new place.</p>`,
figure(['r6','r7'],'There’s no charge for the cancelled game. You confirm the new booking separately.'))+
panel('result','04 / Outcome','What if someone else takes the last place?',
`<p>I handed the designs for search, booking and payment over to the developers. In a follow-up prototype, I tested another scenario. The club cancels a game, the player picks a replacement and someone else books the last place just before they pay.</p><p>One screen shows that the bank has released the hold for the first game and that the second booking didn’t go through. <b>The player hasn’t been charged for either game.</b></p><p>After launch, I’d check how often matches have four players by the deadline. I’d also want to know whether the new filter makes it harder for pairs to find opponents.</p>`),'amaurel')}
function amaurel(){return study('amaurel',
intro('amaurel'),
[['log','Journal entry'],['privacy','Privacy'],['system','Design system'],['result','Outcome']],cover('amaurel',true),
brief("I designed and built a journal that runs inside Telegram. I released it in English and Russian.","You can add to an entry throughout the day, rate each feeling separately and choose what to show your therapist.","I tested both language versions. When I reopened the journal, my original note and the changes I’d made were still there.")+
panel('log','01 / Journal entry','How do you record joy and anxiety together?',
`<p>Imagine being invited to speak at a conference. You’re delighted and a little anxious. One mood score can’t tell you how strongly you feel each of those things. I gave each feeling its own scale.</p><p>In the first version, adding anxiety reset the rating for joy. I fixed that by storing each rating with its feeling. Try moving the anxiety slider. The joy rating stays where you left it.</p>
<div class="lab moods">${['Joy','Anxiety'].map((m,i)=>'<label>'+m+'<output>'+(i?56:82)+'%</output><input type="range" min="0" max="100" value="'+(i?56:82)+'"></label>').join('')}</div>
<p>On the go, it’s easier to dictate a single note. Amaurel can suggest how to break it up later. The invitation is an event. “What if I forget what to say?” is a thought. You can edit the suggestions and keep your original note.</p>`,figure(['aa4','aa5'],'I dictated a note, then checked how Amaurel had sorted it into sections.'))+
panel('privacy','02 / Privacy','What can my therapist see?',
`<p>Everything is hidden until I choose what to share. I might want to show my therapist the invitation and what went through my mind, but keep my physical reactions private.</p><p>I added a preview so I could check exactly what would be visible before handing over my phone. My therapist can’t open other entries in this view. When I finish, the journal asks for my passcode again.</p>`,figure(['aa6','aa7'],'Choose what to share on the left. The preview on the right shows what your therapist will see.'))+
panel('system','03 / Design system','Which feelings kept coming up this week?',
`<p>I chose a symbol for each of the 21 feelings. The same symbol appears when you pick a feeling and when you look back through your entries. It’s easy to spot the days when joy and anxiety showed up together.</p>
<p>In Figma, I set up separate variable collections for language and theme. That lets me check how English and Russian labels fit the same components in both light and dark mode.</p>`,uiKit('amaurel'))+
panel('result','04 / Outcome','I launched Amaurel in English and Russian',
`<p>If the feeling you want is already on the Now screen, it takes <b>two taps</b> to record it. Choose the feeling and save. You can add a rating or note that evening without changing the original time.</p><p>After launch, I tested the conference example in both languages. Amaurel recognised “What if I forget what to say?” as a thought. When I wrote “I’m definitely going to forget what to say”, the same worry appeared only in the original note.</p>
<p>I added the sentence to the Thoughts section myself and reopened the journal. Both ratings, the original note and my edit were still there.</p><a class="inline" href="https://t.me/amaurel_bot?startapp" target="_blank" rel="noopener">Open Amaurel in Telegram ↗</a>`),'elsewhere')}
function elsewhere(){return study('elsewhere',
intro('elsewhere'),
[['scope','The question'],['forecast','Forecast'],['result','Outcome']],cover('elsewhere',true),
brief("I designed the app and I’m working with an iOS developer on the first version.","Both forecasts use the same income and everyday expenses. Moving a payment date shows whether you can still afford either flat.","The prototype gives you two figures to discuss with the landlord. One covers the shortfall. The other leaves you money to live on until payday.")+
panel('scope','01 / The question','How much do I need on moving day?',
`<p>I looked at 16 budgeting tools. PocketSmith’s daily forecast stood out because it showed exactly when I’d run out of money.</p><p>In two public discussions, tenants described arranging to pay their deposits in instalments. How much could they afford to pay upfront, and how much would need to wait until payday?</p><p>I focused the first version on the point when you’ve narrowed your search down to two flats. You enter your balance, upcoming income and expenses once, then add the rent and deposit for each flat.</p>`)+
panel('forecast','02 / Prototype','Lower rent, higher upfront costs',
`<p>Maple costs €120 less a month than Parkside. But with the deposit included, you need €930 more to move in.</p><p>Imagine you have €2,500 in the bank and you’re signing the lease on 8 April. A client owes you €900. Try switching between 7 and 9 April. Which flat can you afford on the day you sign?</p>
<div class="lab forecast"><div class="choices"><button data-day="0" aria-pressed="false">7 April · On time</button><button data-day="1" aria-pressed="true">9 April · Late</button></div><div id="amounts" aria-live="polite"></div></div>
<p>My first calculation showed the smallest amount you’d need to pay later. That could leave you with nothing for food or travel. I added a second calculation that leaves €500 in the bank.</p>`)+
panel('result','03 / Outcome','How much of the deposit can wait?',
`<p>If you get paid on 9 April, you’re <b>€300 short</b> for Maple. You could ask the landlord to take that part of the deposit a day later. If you also want €500 left for living expenses, the amount to discuss is <b>€800</b>.</p><p>Until the landlord agrees, the forecast assumes you’ll pay the deposit in full. You can see straight away that you have enough for Parkside without having to negotiate.</p><p>An iOS developer and I are building the first version. Next, I’d like to see whether having those figures helps tenants agree a payment date with their landlord.</p>`),'copilot')}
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
function day(n){$('#amounts').innerHTML='<div class="rows"><div><span>Maple · €2,800 due</span><b>'+(n?'−€300':'€600 left')+'</b></div><div><span>Parkside · €1,870 due</span><b>'+(n?'€630 left':'€1,530 left')+'</b></div></div><p>'+(n?'You’re €300 short for Maple. If the landlord agrees to take €800 later, you’ll have €500 left.':'You’ll have at least €500 left whichever flat you choose.')+'</p>'}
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
