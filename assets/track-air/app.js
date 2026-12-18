
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const root=document.documentElement;
const hash=new URLSearchParams(location.hash.slice(1)), scene=hash.get('view')||'dashboard';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 8v.1',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 shield:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8.5 11.5l2.5 2.5 4.5-5',
 repo:'M5 18V5q0-2 2-2h12v18H7a2 2 0 0 1 0-4h12M9 7h6',
 box:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 ban:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M6 6l12 12',
 flag:'M5 21V4q4-3 8-1t7 0v11q-3 2-7 0t-8 1',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2',
 unlock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0M12 15v2',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 users:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2q0-4 5-4h4q5 0 5 4v2M17 5a4 4 0 0 1 0 7M19 15q3 1 3 5',
 bell:'M5 11q0-7 7-7t7 7v3l2 3H3l2-3zM10 20q2 2 4 0M12 3V2',
 help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 4 3q-1 .6-1 2M12 17v.1',
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',down:'M6 9l6 6 6-6',back:'M10 5l-7 7 7 7M4 12h17',
 plus:'M5 12h14M12 5v14',close:'M6 6l12 12M6 18L18 6',check:'M4 12l5 5 11-11',menu:'M3 5h18M3 12h18M3 19h18',
 edit:'M4 16L17 3l4 4-13 13-5 1zM14 6l4 4',copy:'M9 9h12v12H9zM5 16H3V3h13v2',
 share:'M12 15V2M7 7l5-5 5 5M5 10H3v11h18V10h-2',
 adjust:'M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M18 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 more:'M5 12h.2M12 12h.2M19 12h.2',grip:'M9 5h.1M15 5h.1M9 12h.1M15 12h.1M9 19h.1M15 19h.1',
 resize:'M7 20L20 7M14 20l6-6',full:'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6',
 bar:'M4 20v-8M12 20V4m8 16V9',donut:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 3v5M16 12h5',
 number:'M10 3L6 21M18 3l-4 18M4 9h17M3 15h17',table:'M3 4h18v16H3zM3 10h18M3 15h18M10 10v10',
 refresh:'M4 10a8 8 0 1 1 1 7M4 4v6h6',trash:'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 5v5m4-5v5',
 download:'M4 16v5h16v-5M12 3v12M7 10l5 5 5-5',link:'M9 15l6-6M7 12l-2 2a4 4 0 0 0 6 6l3-3M17 12l2-2a4 4 0 0 0-6-6l-3 3',
 calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18',alert:'M12 3L2 21h20zM12 10v4m0 3v.2',
 up:'M5 17L17 5M6 5h11v11',fall:'M5 5l12 12M6 17h11V6',spark:'M12 2Q12 12 2 12q10 0 10 10 0-10 10-10Q12 12 12 2z'
};
function icon(k,n=17){return k?`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${['more','grip'].includes(k)?3.8:1.75}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`:''}
function b(a,label='',ic='',cls='',tip='',attrs=''){return `<button type="button" class="${cls}${label?'':' square'}" data-do="${esc(a)}"${tip?` data-tip="${esc(tip)}"`:''}${label?'':` aria-label="${esc(tip||a)}"`} ${attrs}>${icon(ic)}${label}</button>`}
const choose=(a,label,cls='')=>b(a,label+icon('down',14),'','choose '+cls,'Open options');
const toggle=(a,label,on)=>b(a,`${label}<span class="switch"></span>`,'','toggle','',`role="switch" aria-checked="${on}"`);
const closeBtn=b('cancel','','close','quiet','Close without applying changes');
const fmt=n=>Math.round(n).toLocaleString('en-US').replace(/,/g,'\u2009');
const names=['Findings by severity','New findings per week','Most vulnerable applications','Critical findings','Blocked requests by repository','Top triggered policies','Most requested components','Requests by ecosystem','Mean time to remediate'];
const cats=['All widgets','Vulnerabilities','Components','Repositories','Policies','Applications'];
const categories=[1,1,5,1,3,4,2,2,1], sizes=[4,8,6,4,4,6,4,4,4];
const sev=['Critical','High','Medium','Low','Info'],colors=['#f36078','#ff9959','#edc055','#59c4b5','#8e9be6'];
const templates=[[0,1,2,5,4,6,7,8],[4,6,7,0,1,2],[5,2,4,6,7]];
const def=[0,1,2,5,4,6,7];
let widgetSerial=0;
const build=ids=>ids.map(id=>({id,uid:++widgetSerial,title:names[id],w:sizes[id],h:1,top:id===4||id===6?6:5,levels:[0,1],use:true,fixed:id===7,compare:false,hide:false,period:id===7?'Last 90 days':'Last 30 days'}));
const dashboards=[['Security overview',def],['My dashboard',[]],['AppSec weekly',templates[1]],['Compliance Q4',templates[2]]].map(([title,ids])=>({title,widgets:build(ids)}));
let di=scene==='empty'?1:0, page=scene==='drill'?'drill':scene==='states'?'states':'dash', overlay='',editing=false,dirty=false,widgets=dashboards[di].widgets, selected=[],category=0,cfg,idx=0,expanded=false,menu='',pending=null,origin,period='30d',range='',filters={},severity=[0,1],cursor=1,sort=2,desc=true,template=0;
const startBoard=dashboards[0].widgets;
if(scene!=='settings'){startBoard[2].top=8;startBoard[2].levels=[0,1,2,3,4];startBoard[2].overview=true}
if(scene==='library')dashboards[di].widgets=widgets=build([0,2]);
if(scene==='edit'){editing=true;widgets=structuredClone(widgets)}
const board=()=>dashboards[di];
const apps=[
 ['payments-api','maven',72,28,120,168,651,3,'Fix available','↑','Jan Novak'],
 ['notification-service','npm',58,12,160,90,430,2,'Partial fix','↓','AppSec team'],
 ['web-storefront','pypi',40,14,22,120,359,0,'Fix available','↑','Mila Ross'],
 ['auth-service','maven',16,136,98,18,286,1,'Partial fix','↓','Payments'],
 ['mobile-bff','deb',8,30,6,135,189,0,'No fix yet','↓','Platform'],
 ['billing-worker','npm',4,70,14,6,122,0,'Fix available','↑','Growth'],
 ['search-indexer','nuget',4,14,74,16,118,0,'Partial fix','↓','Core'],
 ['admin-console','npm',3,20,19,14,67,0,'Fix available','↓','Platform']
];
const eco=['maven','npm','pypi','deb','nuget'];
for(let i=8;i<64;i++){
 let n=1+i%3,h=(i*5)%24,m=i%14,l=(i*9)%21;
 apps.push([['catalog','orders','checkout','profile','analytics','mobile','supply','identity'][i%8]+'-'+['api','worker','web','core','app','jobs','sync'][Math.floor(i/8)-1],eco[i%5],n,h,m,l,n+h+m+l+2,0,apps[i%3===2?4:i%3][8],i%2?'↓':'↑',apps[i%7][10]]);
}
const opts={'Repository manager':['Nexus','Artifactory','GitHub Packages'],Repository:['debian.proxy','maven-central','npm-local-proxy','npm-staging','maven-snapshots','pypi-proxy'],Ecosystem:eco,Owner:[...new Set(apps.map(a=>a[10]))],Fix:['Fix available','Partial fix','No fix yet'],Exploited:['KEV only']};
const periodScale=()=>({'24h':.06,'7d':.32,'30d':1,'90d':2.13,Custom:range?Math.max(.04,dayCount()/31):1}[period]||1);
function rows(c={}){const f=c.use===false?{}:filters;return apps.filter((a,i)=>(!f.Ecosystem||a[1]===f.Ecosystem)&&(!f.Owner||a[10]===f.Owner)&&(!f.Fix||a[8]===f.Fix)&&(!f.Exploited||a[7])&&(!f.Repository||i%opts.Repository.length===opts.Repository.indexOf(f.Repository))&&(!f['Repository manager']||i%3===opts['Repository manager'].indexOf(f['Repository manager']))&&(!c.hide||a[8]!=='Fix available')).map(a=>{let r=a.slice(),k=c.fixed?parseInt(c.period.split(' ')[1])/30:periodScale();[2,3,4,5,6,7].forEach(i=>r[i]=Math.round(r[i]*k));r[6]=Math.max(r[6],r[2]+r[3]+r[4]+r[5]);return r})}
function scale(c={}){return (c.fixed?parseInt(c.period.split(' ')[1])/30:periodScale())*(c.use===false||!Object.values(filters).some(Boolean)?1:rows(c).length/64)}
const value=(a,i)=>i===4?a[6]-a[2]-a[3]-a[4]-a[5]:a[i+2];
const countFor=(a,levels)=>levels.reduce((sum,i)=>sum+value(a,i),0);
const sortedApps=(list,levels)=>list.filter(a=>countFor(a,levels)).sort((a,b)=>countFor(b,levels)-countFor(a,levels));
const dot=color=>`<i class="dot" style="background:${color}"></i>`;
const badge=(label,k='')=>`<span class="badge ${k}">${label}</span>`;
function spark(i=0){
 let y=[[26,23,24,16,19,10,14,8,12,6,4],[9,5,12,10,18,12,16,19,15,24,25],[20,12,19,16,21,12,17,9,13,6,12],[8,11,7,16,13,18,12,21,18,22,26]][i%4];
 let d=`M0 ${y[0]}`;for(let j=1;j<y.length;j++)d+=` C${j*9-4} ${y[j-1]},${j*9-5} ${y[j]},${j*9} ${y[j]}`;
 return `<svg class="spark" viewBox="0 0 92 32" style="color:${['var(--blue)','var(--red)','var(--violet)','var(--green)'][i%4]}"><path d="${d}L90 32H0Z" fill="currentColor" opacity=".09"/><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`
}
function donut(labels,values,palette,count,caption){
 let sum=values.reduce((a,v)=>a+v,0)||1,off=0;
 return `<div class="donut"><div class="ring"><svg viewBox="0 0 120 120">${values.map((v,i)=>{let pct=v/sum*100,old=off;off+=pct;return `<circle cx="60" cy="60" r="51" fill="none" stroke="${palette[i]}" stroke-width="13" pathLength="100" stroke-dasharray="${Math.max(0,pct-.72)} 100" stroke-dashoffset="${-old}" data-tip="${esc(labels[i])} · ${fmt(v)} (${Math.round(pct)}%)"/>`}).join('')}</svg><strong>${count}<small>${caption}</small></strong></div><div class="legend">${labels.map((l,i)=>`<div>${dot(palette[i])}${esc(l)} <b>${fmt(values[i])}${caption==='requests'?'%':''}</b>${caption==='open'?`<small class="pct">${Math.round(100*values[i]/sum)}%</small>`:''}</div>`).join('')}</div></div>`
}

function legendFor(levels=[0,1,2,3,4]){
 return `<div class="key">${levels.map(i=>`<small>${dot(colors[i])}${sev[i]}</small>`).join('')}</div>`
}
function trend(k,c){
 const days=c.fixed?parseInt(c.period.split(' ')[1]):period==='Custom'?dayCount():parseInt(period==='24h'?1:period);
 const end=period==='Custom'&&!c.fixed?saved[1]:Date.UTC(2026,10,2);
 const count=days===1?7:days<=8?Math.max(2,days):Math.min(13,Math.ceil(days/7));
 const vals=[1456,1584,1712,1820,1810,1718,1622,1549,1490,1524,1615,1738,1842].slice(-count);
 const labels=vals.map((_,i)=>days===1?String(Math.round(i*23/(count-1))).padStart(2,'0')+':00':new Date(end-Math.round((count-1-i)*(days<=8?1:days<=91?7:(days-1)/(count-1)))*86400000).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric'}));
 return `<div class="trend"><div class="row"><strong class="big">${fmt(1842*k)}</strong><small>new ${days===1?'this hour':days<=8?'today':'last week'}</small>${badge('↗ 6%','red')}<span class="space"></span>${legendFor()}</div><div class="plot"><div class="axis">${[2400,1800,1200,600,0].map(x=>`<small>${fmt(x*k)}</small>`).join('')}</div><div class="stacks">${vals.map((v,i)=>{
   let shares=[.065+i%4*.006,.15-i%3*.008,.34+i%3*.015,.30-i%4*.008];shares.push(1-shares.reduce((a,b)=>a+b,0));
   let cumulative=0,allocated=0;
   const parts=shares.map(p=>{cumulative+=p;const next=Math.round(cumulative*Math.round(v*k)),part=next-allocated;allocated=next;return part});
   return `<div class="week" data-day="${labels[i]}" data-total="${fmt(v*k)}" data-tip="${labels[i]} · ${fmt(v*k)} open"><div>${shares.map((n,j)=>`<i data-count="${fmt(n*v*k)}" style="height:${(n*v/2400)*100}%;background:${colors[j]}" data-tip="${labels[i]} · ${sev[j]} · ${fmt(parts[j])} findings"></i>`).join('')}</div><small>${count>8&&i%2?'':labels[i]}</small></div>`
 }).join('')}</div></div></div>`
}


const rankings={
 4:[['debian.proxy',132],['maven-central',128],['npm-local-proxy',82],['npm-staging',47],['maven-snapshots',38],['pypi-proxy',35]],
 5:[['Block critical CVEs (CVSS ≥ 9)',2123],['Deny GPL-3.0 licenses',1234],['Packages younger than 14 days',956],['Malicious package detected',573],['Unmaintained for 2+ years',345],['Unsigned release',39],['Unverified publisher',37],['Restricted version',23],['Missing owner',22],['Review required',20],['Legacy package',17],['Unknown origin',16],['Duplicate version',14],['Internal use',10],['Unmaintained',9],['License review',8],['New dependency',6],['Artifact age',5]],
 6:[['pkg:deb/apt@1.8.2.3',1327],['pkg:deb/astra-version',1154],['pkg:deb/coreutils@8.3',658],['pkg:deb/diffutils@1.0',592],['pkg:deb/grep@3.3-1',466],['pkg:deb/libparsec-ca',278]]
};
const outcomes=['Block','Block','Quarantine','Block','Warn','Quarantine','Warn','Block','Warn','Block','Quarantine','Warn','Warn','Block','Quarantine','Warn','Warn','Warn'];
const kinds=['Vulnerability','License','Age','Malware','Health'];
function rank(pairs,k,id,limit=5){
 let max=Math.max(...pairs.map(a=>a[1]),1);
 if(id===5)return '<div class="policies">'+pairs.slice(0,limit).map(([l,v],i)=>{
  let state=outcomes[i],tone=state==='Block'?'red':state==='Quarantine'?'gold':'blue';
  return b('rank:5:'+i,`<span class="symbol ${tone}">${icon(['shield','box','clock','alert','flag'][i%5],15)}</span><span class="policyName">${esc(l)}<small>${kinds[i]||'Policy'}</small></span>${badge(state,tone)}<i><em style="width:${v/max*100}%"></em></i><b>${fmt(k*v)}</b>`,'','plain policy',l+' · '+state+' · '+fmt(k*v))
 }).join('')+'</div>';
 return `<div class="ranking">${pairs.slice(0,limit).map(([label,v],i)=>b(`rank:${id}:${i}`,`<span>${esc(label)}</span><i><em style="width:${v/max*100}%;background:var(--${id===4?'violet':id===6?'green':'blue'})"></em></i><b>${fmt(v*k)}</b>`,'','plain stat',`View ${label} · ${fmt(v*k)}`)).join('')}</div>`
}
const noData=()=>`<div class="noData">${icon('search',25)}<b>No matching data</b>${b('clear','Clear filters','','light')}</div>`;
function chart(c,full=false){
 let k=scale(c),id=c.id,ls=c.levels,top=full?10:c.top;
 if(!k)return noData();
 const ranked=id===2?sortedApps(rows(c),ls).slice(0,top):null;
 if(ranked&&!ranked.length)return noData();
 let pairs=id===2?ranked.map(a=>[a[0],countFor(a,ls)]):id===0?sev.map((l,i)=>[l,[1954,4120,9874,6400,3300][i]*k]):id===7?['maven','pypi','npm','deb','nuget'].map((l,i)=>[l,[38,26,18,12,6][i]]):rankings[id]?.map(a=>[a[0],a[1]*k])||[['Oct 5',1560*k],['Oct 12',1207*k],['Oct 19',1738*k],['Oct 26',1470*k],['Nov 2',1842*k]];
 const total=pairs.reduce((v,p)=>v+p[1],0),mode=c.mode||(['Donut','Line','Bar','Number','Bar','Bar','Bar','Donut','Number'][id]);
 if(mode==='Number')return `<div class="metric"><strong>${id===8?'4.2 d':fmt(id===3?1954*k:total)}</strong>${spark(id)}<small>${id===8?'SLA · 7 days':id===3?fmt(37*k)+' exploited (KEV)':'Combined total'}</small></div>`;
 if(mode==='Donut')return donut(pairs.map(a=>a[0]),pairs.map(a=>a[1]),id===0?colors:['#617cf2','#65c6c1','#b294ec','#ffb478','#87b7f9','#f38298','#7599a3','#e6ce65','#5f6db4','#e67f51'],id===7?(48.2*(c.use?scale({...c,fixed:false})/periodScale():1)*(c.fixed?parseInt(c.period.split(' ')[1])/90:periodScale()/3)).toFixed(1)+'k':fmt(total),id===7?'requests':id===2?'findings':'open');
 if(mode==='Table')return `<table class="compact"><tbody>${pairs.map(a=>`<tr><td>${esc(a[0])}</td><td>${fmt(a[1])}</td></tr>`).join('')}</tbody></table>`;
 if(mode==='Line')return trend(k,c);
 if(id===2)return (c.overview?legendFor(ls):'')+appBars(ranked,ls);
 return rank(pairs,1,id,top)
}
function appBars(list,levels,detail=false){
 if(!list.length)return noData();
 let sum=a=>countFor(a,levels),max=Math.max(1,...list.map(sum)),partial=detail&&levels.length<sev.length;
 return `<div class="barlist${partial?' filtered':''}">${list.map(a=>b('app:'+apps.findIndex(x=>x[0]===a[0]),`<span>${a[0]}</span><i>${levels.map(j=>`<em style="width:${100*value(a,j)/max}%;background:${colors[j]}"></em>`).join('')}</i><span class="appCount"><b>${fmt(sum(a))}</b>${partial?' of '+fmt(a[6]):''}</span>`,'','plain stat',levels.map(i=>`${sev[i]} ${value(a,i)}`).join(' · ')+' · Click to open application')).join('')}</div>`
}
function widget(c,i){
 const descriptions=['Open findings grouped by severity','New findings grouped by date and severity','Affected applications by severity. Select a row for its owner and fixes.','Open critical findings','Component requests blocked by policy','How often a policy blocked, quarantined or flagged a component','Components with the most requests','Share of requests for each ecosystem','Average time taken to resolve a finding'];
 const tools=editing?b('config:'+i,'','edit','quiet','Configure widget')+b('dup:'+i,'','copy','quiet','Duplicate widget')+b('remove:'+i,'','close','quiet','Remove widget'):b('open:'+i,'','full','quiet expand','Open full view')+b('widget:'+i,'','more','quiet','Widget options');
 return `<article data-index="${i}" data-chart-id="widget-${c.uid}" style="--span:${c.w};--tall:${c.h}" class="card widget" data-kind="${c.id}">
 <div class="row heading">${editing?b('move:'+i,'','grip','plain drag','Drag to move or click for position controls'):''}${b('open:'+i,esc(c.title),'','plain title','Open full view')}${editing?'':b('explain:'+i,'','info','quiet about',descriptions[c.id])}<span class="space"></span>${c.fixed&&!editing?badge(esc(c.period.replace(' days',' d'))):''}${tools}</div>
 <div class="bodyChart">${chart(c)}</div>
 ${c.compare?`<small>Previous period · ${fmt(.94*(c.id===2?rows(c).length:1842*scale(c)))} ${c.id===2?'applications':'findings'}</small>`:''}
 ${[2,5].includes(c.id)?b('open:'+i,`View all ${c.id===2?rows(c).length+' applications':'18 policies'} ${icon('right',13)}`,'','link plain'):''}
 ${editing?b('resize:'+i,'','resize','plain handle','Drag to resize or click to change width'):''}</article>`
}
const nav=[['','Dashboards','grid'],['Protect','Security policies','shield'],['','Repositories','repo'],['','Applications','box'],['','Exceptions','ban'],['Respond','Policy violations','flag',12],['','Unblock requests','unlock',4],['','Vulnerability search','search'],['Admin','Users and roles','users']];
const logo='<svg width="73" height="32" viewBox="0 0 72 32" role="img" aria-label="Track" fill="none" stroke="var(--link)" stroke-width="4.25" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4v15a7 7 0 0 0 14 0v-2a7 7 0 0 1 7-7M3 11h7M42 25v-8a7.5 7.5 0 1 0-5.3 7.2M55 12a7.4 7.4 0 1 0 0 11l13-13M56 12l12 13M55 4v2"/></svg>';
function side(){return `<aside><div class="brand">${logo}${b('nav','','close','quiet mobile','Close menu')}</div><nav>${nav.map(([title,l,ic,n],i)=>(title?`<small>${title}</small>`:'')+b('nav:'+i,l+(n?`<span>${n}</span>`:''),ic,i===0?'active':'quiet',l)).join('')}</nav>${b('profile','<i class="avatar">AR</i><div>Anna Rubanenko<small>AppSec · Admin</small></div>'+icon('down',14),'','user quiet','Your profile')}</aside>`}
function header(){
 return `<header>${b('nav','','menu','mobile light','Open navigation')}<div class="bread">${b('home','Track','','plain')}${icon('right',13)}${b('home','Dashboards','','plain')}${icon('right',13)}<b>${esc(board().title)}</b></div><div class="space"></div>${b('search','<span>Search CVE, package or repository</span><kbd>⌘ K</kbd>','search','search','Search this demo')}${b('help','','help','quiet','How to use Track')}${b('alerts','','bell','quiet notice','View notifications')}</header>`
}
function periods(){
 return `<div class="segments">${(page==='drill'?['7d','30d','90d',...(['24h','Custom'].includes(period)?[period]:[])]:['24h','7d','30d','90d','Custom']).map(v=>b('period:'+v,v==='Custom'&&period===v?esc(range):v,v==='Custom'?'calendar':'',period===v?'active':'',v==='Custom'?'Choose dates':'Show last '+v)).join('')}</div>`
}
function filterRow(drill=false){
 let defaults=drill?['Ecosystem','Owner']:['Repository manager','Repository','Ecosystem'],keys=[...new Set([...defaults,...Object.keys(filters)])];
 return `<div class="row filters">${drill?b('severities',`Severity <b>${severity.length===5?'All':severity.map(i=>sev[i]).join(', ')}</b>${icon('down',14)}`,'','light', 'Choose visible severities'):''}${keys.map(l=>choose('filter:'+l,`${l} <b>${esc(filters[l]||'All')}</b>`,'light')).join('')}${b('addfilter','Add filter','plus','quiet','Filter by another field')}${keys.length>defaults.length||Object.values(filters).some(Boolean)||drill?b('clear','Clear all','','quiet','Reset all filters'):'<small>Filters apply to all widgets</small>'}</div>`
}
function dashboard(){
 let name=esc(board().title),empty=!widgets.length&&!editing;
 let summary=di===1||di>=4?'Personal · visible only to you':editing?'Shared with AppSec team · changes apply for everyone':'Updated 2 min ago · Data for '+({Custom:esc(range),'24h':'Nov 2, 2026','7d':'Oct 27 – Nov 2, 2026','30d':'Oct 3 – Nov 2, 2026','90d':'Aug 5 – Nov 2, 2026'}[period]);
 let k=scale();
 return `${editing?`<div class="editing row"><b>Editing “${name}”</b><span>Drag by the handle to move · pull the corner to resize</span><div class="space"></div>${dirty?'<span>Unsaved changes</span>':''}${b('default','Reset to default')}${b('discard','Cancel')}${b('save','Save layout','','primary','Save changes to this dashboard')}</div>`:''}
 <div class="row top"><div><h1>${b('boards',name+icon('down',21),'','plain','Switch dashboard')}</h1><small>${summary}</small></div><div class="space"></div>${empty?'':periods()}${editing?'':b('share','Share','share','light','Manage who can access this dashboard')}${empty||editing?'':b('edit','Edit layout','edit','light','Rearrange or resize widgets')+b('library','Add widget','plus','primary','Browse the widget library')}</div>
 ${empty?welcome():filterRow()+`<section class="kpis">${[['Open findings',fmt(25648*k),'↗ 3.2%',fmt(4812*k)+' unique CVEs','red'],['Critical',fmt(1954*k),'↘ 8.1%',fmt(37*k)+' exploited (KEV)','green'],['Blocked components',fmt(327*k),'','+'+fmt(14*k)+' this week',''],['Mean time to remediate',k?'4.2 d':'—','↘ 0.6 d','SLA 7 d','green']].map(([l,num,change,detail,tone],i)=>`<div class="card kpi" data-chart-id="kpi-${i}">${b('kpi:'+i,`<div class="row"><span class="symbol ${['blue','red','violet','green'][i]}">${icon(['shield','alert','box','clock'][i],15)}</span>${l}</div><div class="row"><strong class="big">${num}</strong>${change&&k?badge(change,tone):''}</div><small>${detail}</small>${spark(i)}`,'','plain kpiMain','View '+l.toLowerCase())}${b('kpiMenu:'+i,'','more','quiet','Indicator options')}</div>`).join('')}</section><section class="widgets ${editing?'edit':''} ${widgets.length===7&&widgets[2]?.overview&&widgets[2]?.w===6&&widgets[2]?.top===8?'overview':''}">${widgets.map(widget).join('')}${editing?b('library','Add widget <small>or choose one from the library</small>','plus','add'):''}</section>`}`
}
function welcome(){
 return `<div class="welcome card"><div class="gem">${icon('grid',28)}</div><h1>Build your security dashboard</h1><p>Start with a ready-made template for your role or pick widgets one by one.<br>You can rearrange, resize and filter everything later.</p><div class="templates">${['Security overview','Supply chain risk','Policy compliance'].map((name,i)=>b('template:'+i,`<div class="between">${icon(['shield','box','flag'][i],24)}${i?'':badge('Recommended','blue')}</div><div class="preview">${mini([1,0,5][i])}</div><strong>${name}</strong><small>${templates[i].length} widgets · ${['AppSec lead','DevSecOps','Compliance'][i]}</small>`,'',template===i?'picked':'light','Select '+name,`aria-pressed="${template===i}"`)).join('')}</div><div class="row centered">${b('use','Use template','','primary')}${b('library','Add widgets manually','plus','light')}</div></div>`
}
// Keep the app model unchanged. Two derived fields are used in the drill-down and export.
const INFO=11, MATCH=12, fields=['Application','Ecosystem',...sev.slice(0,4),'Total','Exploited','Fix','Trend','Owner','Info','Selected'];
const order=[0,1,2,3,4,5,INFO,6,7,8,9,10];
const counts=(a,levels)=>[...a,value(a,4),countFor(a,levels)];
function matches(){
 return rows().map(a=>counts(a,severity)).filter(a=>a[MATCH]>0).sort((a,b)=>{
  const diff=typeof a[sort]==='string'?a[sort].localeCompare(b[sort]):a[sort]-b[sort];
  return (desc?-1:1)*diff||b[MATCH]-a[MATCH]
 })
}
function resultTable(sub){
 const partial=severity.length<sev.length;
 const level=i=>i===INFO?4:i>=2&&i<=5?i-2:-1;
 const tone=i=>level(i)===-1?'':severity.includes(level(i))?'included':'muted';
 const keys=order.flatMap(i=>i===6&&partial?[MATCH,6]:[i]);
 const arrow=desc?' ↓':' ↑';
 const sorter=i=>b('sort:'+i,fields[i]+(sort===i?arrow:''),'','plain'+(sort===i?' current':''),'Sort by '+fields[i]);
 const heads=order.map(i=>{
   const active=sort===i||(i===6&&sort===MATCH);
   const name=i===6&&partial?sorter(MATCH)+' / '+sorter(6):sorter(i);
   return `<th scope="col" class="${tone(i)}"${active?' aria-sort="'+(desc?'descending':'ascending')+'"':''}>${name}</th>`
 }).join('');
 const cells=a=>{
   const idx=apps.findIndex(x=>x[0]===a[0]);
   return `<tr data-row="${idx}">${order.map(i=>{
    const v=a[i];
    const label=i===0?b('app:'+idx,v,'','link plain'):i===6?(partial?'<b>'+fmt(a[MATCH])+'</b> of ':'')+fmt(v):
      i===7?(v?badge(v+' KEV','red'):'–'):i===8?badge(v,v==='Fix available'?'green':v==='Partial fix'?'gold':''):
      i===9?`<span class="${v==='↑'?'red':'green'}">${v}</span>`:typeof v==='number'?fmt(v):v;
    return `<td class="${tone(i)}" data-col="${i}" data-field="${fields[i]}">${label}</td>`
   }).join('')}</tr>`
 };
 const mobile=`<div class="sortApps"><label>Sort by <select data-input="sortApp">${keys.map(i=>`<option value="${i}" ${sort===i?'selected':''}>${fields[i]}</option>`).join('')}</select></label>${b('sort:'+sort,arrow,'','quiet','Reverse sort','aria-label="Reverse sort"')}</div>`;
 return `${mobile}<div class="scroll"><table aria-label="Findings by application"><thead><tr>${heads}</tr></thead><tbody>${sub.map(cells).join('')}</tbody></table></div>`
}
function drill(){
 if(sort===MATCH&&severity.length===sev.length)sort=6;
 const list=matches(),end=Math.max(1,Math.ceil(list.length/7));
 cursor=Math.min(cursor,end);
 const sub=list.slice((cursor-1)*7,cursor*7),total=list.reduce((v,a)=>v+a[6],0);
 const fixes=opts.Fix.map(label=>list.reduce((v,a)=>v+(a[8]===label?a[MATCH]:0),0));
 const matched=fixes.reduce((a,v)=>a+v,0),pct=Math.round(100*fixes[0]/Math.max(1,matched));
 let pages=Array.from({length:end},(_,i)=>i+1).filter(i=>i<=3||i===end||Math.abs(i-cursor)<=1);
 return `${b('home','Back to '+esc(board().title),'back','plain link')}<div class="row top"><div><h1>Most vulnerable applications</h1><small aria-live="polite">${list.length} application${list.length===1?'':'s'} · ${matched===total?'':fmt(matched)+' of '}${fmt(total)} open findings</small></div><div class="space"></div>${periods()}${b('csv','Export CSV','download','light','Download the filtered table')}${b('link','Copy link','link','primary','Copy a link to this filtered view')}</div>${filterRow(true)}
 ${list.length?`<div class="drillCharts"><section class="card"><div class="row heading"><h3>Open issues by application</h3><span class="space"></span>${severity.map(i=>`<small>${dot(colors[i])}${sev[i]}</small>`).join('')}</div>${appBars(sub,severity,true)}</section>
 <section class="card"><h3>Fix availability</h3>${donut(opts.Fix,fixes,['#42b5a2','#f1b666','#99a5c4'],pct+'%','fix available')}${b('plan','Generate remediation plan','spark','light wide','Preview priorities for these applications')}</section></div>
 <section class="card table">${resultTable(sub)}<div class="row pagination"><small>Showing ${(cursor-1)*7+1}–${(cursor-1)*7+sub.length} of ${list.length}</small><div class="space"></div>${b('page:'+(cursor-1),'','left','quiet','Previous page',cursor===1?'disabled':'')}${pages.map((p,i)=>(i&&pages[i-1]<p-1?'…':'')+b('page:'+p,p,'',p===cursor?'active':'quiet')).join('')}${b('page:'+(cursor+1),'','right','quiet','Next page',cursor===end?'disabled':'')}</div></section>`:noData()}`
}


function mini(id){
 if([0,7].includes(id))return `<div class="pie ${id===7?'cool':''}"></div><div class="micro">${[90,75,97,62].map((w,i)=>`<i style="width:${w}%">${dot(colors[i])}</i>`).join('')}</div>`;
 if([1,3,8].includes(id))return `${id!==1?`<strong>${id===3?'1,954':'4.2 d'}</strong>`:''}${spark(id===1?0:1)}`;
 return `<div class="micro bars">${[98,72,57,38,21].map((w,i)=>`<i style="width:${w}%;background:${id===2?`linear-gradient(90deg,${colors[0]} ${55-i*8}%,${colors[1]} 0)`:'var(--blue)'};opacity:${1-i*.1}"></i>`).join('')}</div>`
}
function searchBox(place,kind){return `<label class="input">${icon('search')}<input type="search" data-input="${kind}" aria-label="${place}" placeholder="${place}" autocomplete="off"></label>`}
function library(){
 let counts=cats.map((_,i)=>i?categories.filter(v=>v===i).length:names.length);
 return `<div class="library"><div class="categories">${searchBox('Search widgets','widgets')}${cats.map((c,i)=>b('category:'+i,`${c}<span>${counts[i]}</span>`,'',category===i?'active':'quiet')).join('')}</div>
 <div class="choices">${names.map((name,i)=>{let on=widgets.some(w=>w.id===i);return `<button data-do="select:${i}" data-item="${i}" ${on?'disabled':''} class="option"><div class="between"><b>${name}</b><i class="tick">${icon('check',14)}</i></div><div class="preview">${mini(i)}</div><small>${on?'Already on dashboard':cats[categories[i]]}</small></button>`}).join('')}<p hidden id="none">No matching widgets</p></div></div>`
}
function updateLibrary(){
 let q=$('[data-input=widgets]').value.toLowerCase(),n=selected.length;
 $$('.option').forEach((el,i)=>{el.hidden=!!(category&&categories[i]!==category)||!names[i].toLowerCase().includes(q);el.classList.toggle('picked',selected.includes(i));el.setAttribute('aria-pressed',String(selected.includes(i)))});
 $('#none').hidden=!!$('.option:not([hidden])');
 $('#chosen').textContent=n+' widget'+(n===1?'':'s')+' selected';
 let add=$('[data-do=add]');add.disabled=!n;add.textContent=n?'Add '+n+' widget'+(n===1?'':'s'):'Add widgets'
}
function settings(){
 return `<div class="settings"><small class="cap">Live preview</small><section class="preview config" id="sample" inert></section><label>Title<input id="rename" maxlength="58" value="${esc(cfg.title)}" data-input="title"></label><label>Visualization</label><div class="segments viz">${['Bar','Donut','Number','Table'].map(m=>b('mode:'+m,m,m.toLowerCase(),cfg.mode===m?'active':'')).join('')}</div><div class="two"><div><label>Period</label>${choose('setting:period',esc(cfg.period),'light wide')}</div><div><label>Show top</label>${choose('setting:top',cfg.top+(cfg.id===2?' applications':' results'),'light wide')}</div></div>${cfg.id===2?`<label>Severity</label><div class="levels">${sev.map((l,i)=>b('level:'+i,dot(colors[i])+l,'',cfg.levels.includes(i)?'picked':'light','Include '+l,`aria-pressed="${cfg.levels.includes(i)}"`)).join('')}</div>`:''}${toggle('switch:use','Use dashboard filters',cfg.use)}${toggle('switch:compare','Compare with previous period',cfg.compare)}${cfg.id===2?toggle('switch:hide','Hide applications with fixes available',cfg.hide):''}</div>`
}
function sample(){
 $('#sample').innerHTML=`<h3>${esc(cfg.title||names[cfg.id])}</h3>`+chart(cfg)+(cfg.compare?`<small>Previous period · ${fmt(rows(cfg).length*.94)} applications</small>`:'');
 $('[data-do=apply]').disabled=!cfg.title.trim()
}
const boards=()=>`${searchBox('Find dashboard','boards')}<small class="cap">Mine</small>${dashboards.map((d,i)=>(i===2?'<small class="cap">Shared with me</small>':'')+b('board:'+i,esc(d.title)+(di===i?icon('check'):i>1&&i<4?`<small>${i===2?'Mila R.':'Jan N.'}</small>`:''),'grid','board quiet')).join('')}${b('new','New dashboard','plus','link wide')}`;
let members=[['Anna Rubanenko','Owner'],['AppSec team','Can edit'],['Mila Ross','Can view']],access=true,digest=false;
const share=()=>`<div class="share"><div class="row"><input aria-label="Add people or teams" placeholder="Add people or teams" data-input="invite" maxlength="40">${b('invite','Invite','','primary','Preview an invitation')}</div>${members.map(([n,role],i)=>`<div class="row"><i class="avatar">${esc(n.split(' ').map(s=>s[0]).join('').slice(0,2))}</i><span>${esc(n)}${i===1?'<small>8 people</small>':''}</span><div class="space"></div>${i?choose('role:'+i,role):'<small>Owner</small>'}</div>`).join('')}${toggle('access','Anyone in organization with link',access)}${toggle('digest','Weekly email digest, Mon 9:00',digest)}<small>Demo only · No messages will be sent.</small></div>`;
const widgetActions=()=>[['open','Open full view','full'],['config','Configure','adjust'],['dup','Duplicate','copy'],['export','Export CSV','download'],['reload','Refresh data','refresh'],['remove','Remove from dashboard','trash']].map(([a,l,ic])=>b(a+':'+idx,l,ic,'wide quiet '+(a==='remove'?'red':''),l)).join('');
let month=9,year=2026,start=Date.UTC(2026,9,1),finish=Date.UTC(2026,9,31),saved=[start,finish];
const dateStr=t=>new Date(t).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'}),dayCount=()=>1+(saved[1]-saved[0])/86400000;
function calendar(){
 let offset=(new Date(Date.UTC(year,month,1)).getUTCDay()+6)%7,days=new Date(Date.UTC(year,month+1,0)).getUTCDate();
 return `<div class="calendar"><div class="between">${b('month:-1','','left','quiet','Previous month')}<b>${new Date(Date.UTC(year,month,1)).toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'})}</b>${b('month:1','','right','quiet','Next month')}</div><div class="days">${'Mo Tu We Th Fr Sa Su'.split(' ').map(d=>`<small>${d}</small>`).join('')}${'<i></i>'.repeat(offset)}${Array.from({length:days},(_,i)=>{let t=Date.UTC(year,month,i+1);return b('day:'+t,i+1,'',t===start||t===finish?'primary':t>start&&t<finish?'active':'quiet',dateStr(t))}).join('')}</div><div class="date">${dateStr(start)} → ${finish?dateStr(finish):'End date'}</div><div class="row end">${b('datecancel','Cancel')}${b('dates','Apply','','primary','Apply date range')}</div></div>`
}
let restored={},requested=false;
function states(){
 return `<section class="states"><div class="between"><h1>Widget states &amp; overlays</h1>${b('home','Security overview','grid','light')}</div><div class="tiles">${['Loading','Empty','Error','No permission'].map((l,i)=>`<div class="demo-state"><small class="cap">${l}</small><div class="card"><h3>Blocked requests</h3>${restored[i]?rank(rankings[4],1,4):['<div class="skeleton"><i></i><i></i><i></i><i></i></div>',`<div class="noData">${icon('ban',24)}<b>Nothing blocked in this period</b>${b('restore:1','Show last 90 days','','link')}</div>`,`<div class="noData">${icon('alert',24)}<b>Couldn’t load data</b>${b('restore:2','Retry','refresh','light')}</div>`,`<div class="noData">${icon('lock',24)}<b>Restricted widget</b><small>You need the “Repositories: read” permission to see this data.</small>${b('request',requested?'Access requested':'Request access','','light','Simulate requesting access',requested?'disabled':'')}</div>`][i]}</div></div>`).join('')}</div><div class="tiles">${['Dashboard switcher','Custom period','Share “Security overview”','Widget menu'].map((l,i)=>`<div><small class="cap">${l}</small><div class="card menu">${[boards(),calendar(),share(),widgetActions()][i]}</div></div>`).join('')}</div></section>`
}
function showPanel(kind,title,body,foot='',sub='',cls=''){
 chartFocus.release();
 if(!overlay)origin=document.activeElement;
 overlay=kind;hideMenu();$('#app').inert=true;
 $('#panel').innerHTML=`<div class="veil ${cls}"><section class="dialog card" role="dialog" aria-modal="true" aria-labelledby="modalName"><div class="row dhead"><div><h2 id="modalName">${esc(title)}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div>${closeBtn}</div><div class="dcontent">${body}</div>${foot?`<div class="foot row">${foot}</div>`:''}</section></div>`;
 if(kind!=='config')chartMotion.mount($('#panel'),'panel-'+kind+'-'+title);
 if(expanded||document.hasFocus()){const h=$('#modalName');h.tabIndex=-1;h.focus({preventScroll:true})}
}
function dismiss(){chartFocus.release();chartMotion.clear($('#panel'));hideMenu();$('#panel').innerHTML='';overlay='';$('#app').inert=false;origin?.focus?.({preventScroll:true})}
const cancel=b('cancel','Cancel','','quiet'),spacer='<div class="space"></div>';
function lib(pre=false){category=0;selected=pre?[1,3,5]:[];showPanel('lib','Add widgets',library(),`<b id="chosen"></b>${b('unselect','Clear selection','','link')}${spacer}${cancel}${b('add','Add widgets','','primary')}`,'Choose what to track. Widgets inherit dashboard filters and can be configured after adding.','catalog');updateLibrary()}
function configure(i=idx,fresh=true){
 if(fresh){idx=i;cfg=structuredClone(widgets[i]);cfg.overview=false;cfg.mode??=['Donut','Line','Bar','Number','Bar','Bar','Bar','Donut','Number'][cfg.id]}
 let y=$('.dcontent')?.scrollTop||0;
 showPanel('config','Widget settings',settings(),b('remove:'+i,'Remove','trash','red quiet','Remove this widget')+spacer+cancel+b('apply','Apply','','primary','Apply changes to this widget'),names[cfg.id],'drawer');
 sample();chartMotion.mount($('#panel'),'preview-'+idx);if(!fresh)$('.dcontent').scrollTop=y
}
function ask(title,note,cta,run,danger=false){
 hideMenu();pending=run;$('#app').inert=$('#panel').inert=true;
 $('#ask').innerHTML=`<div class="veil"><section class="card confirm" role="alertdialog" aria-modal="true" aria-labelledby="question" aria-describedby="reason"><h2 id="question">${esc(title)}</h2><p id="reason">${esc(note)}</p><div class="row end">${b('no','Cancel','','light')}${b('yes',cta,'',danger?'danger':'primary')}</div></section></div>`;
 $('#ask button').focus({preventScroll:true})
}
function answer(yes){let run=pending;pending=null;$('#ask').innerHTML='';$('#app').inert=!!overlay;$('#panel').inert=false;if(yes)run();else $('#panel button')?.focus({preventScroll:true})}
function hideMenu(){menu='';$('#popup').innerHTML='';$('#tip').hidden=true}
function pop(el,key,body,cls=''){
 menu=key;$('#popup').innerHTML=`<div class="menu card ${cls}">${body}</div>`;
 const p=$('#popup>div'),r=el.getBoundingClientRect();
 p.style.left=Math.max(8,Math.min(innerWidth-p.offsetWidth-8,r.left))+'px';
 p.style.top=Math.max(8,Math.min(innerHeight-p.offsetHeight-8,r.bottom+6+p.offsetHeight>innerHeight&&r.top>p.offsetHeight?r.top-p.offsetHeight-6:r.bottom+6))+'px';
 if(document.activeElement===el&&el.matches(':focus-visible'))p.querySelector('input,button')?.focus({preventScroll:true})
}
function options(prefix,list,chosen){
 return list.map((l,i)=>b(prefix+':'+i,esc(l)+(chosen===l?icon('check',15):''),'','between '+(chosen===l?'active':'quiet'))).join('')
}
function showApp(i){
 let a=rows().find(x=>x[0]===apps[i][0])||apps[i];
 showPanel('app',a[0],`<div class="info">${[['Ecosystem',a[1]],['Owner',a[10]],['Open findings',page==='drill'&&severity.length<sev.length?fmt(countFor(a,severity))+' of '+fmt(a[6]):fmt(a[6])],...sev.map((l,j)=>[dot(colors[j])+l,value(a,j)]),['Exploited',a[7]+' KEV'],['Fix availability',a[8]]].map(([l,v])=>`<div class="between"><span>${l}</span><b>${v}</b></div>`).join('')}</div>`,spacer+b('drill','All applications','table','light')+b('plan','Remediation plan','spark','primary'),'Application overview')
}
function results(q=''){
 let list=[...apps.map((a,i)=>[a[0],a[1]+' · '+a[10],'app:'+i]),...names.map((n,i)=>[n,'Widget','result:'+i]),...rankings[6].map(([n,v],i)=>[n,'Component · '+v+' requests','rank:6:'+i]),...rankings[4].map(([n,v],i)=>[n,'Repository · '+v+' blocked','rank:4:'+i]),['CVE sample','Security overview · Critical','kpi:1']];
 return list.filter(a=>a.slice(0,2).join(' ').toLowerCase().includes(q.toLowerCase())).slice(0,10).map(([l,sub,a])=>b(a,`${l}<small>${sub}</small>`,'','quiet wide')).join('')||'<p>No matches in this demo.</p>'
}
function saveCSV(data,name){
 const url=URL.createObjectURL(new Blob(['\ufeff'+data.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 let a=document.createElement('a');a.href=url;a.download='track-'+name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}


let timer;
function notify(s){clearTimeout(timer);$('#toast').textContent=s;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,2700)}
function render(top=false,refresh=''){
 chartFocus.release();
 hideMenu();root.classList.remove('drawerOpen');
 const scroll=top?0:$('#main')?.scrollTop||0;
 $('#app').innerHTML=page==='states'?`<main id="main">${states()}</main>`:`${side()}<div class="scrim" data-do="nav"></div><main id="main">${header()}${page==='dash'?dashboard():drill()}</main>`;
 $('#main').scrollTop=scroll;
 chartMotion.mount($('#app'),di+'-'+page,!!overlay||(!booted&&['library','settings'].includes(scene)),refresh)
}
function change(msg){
 if(editing)dirty=true;else board().widgets=widgets;
 dismiss();if(page==='states')page='dash';render();if(msg)notify(msg)
}
function jump(target,n=di){
 const go=()=>{dismiss();if(n!==di){di=n;filters={};period='30d'}page=target;widgets=board().widgets;editing=dirty=false;cursor=1;render(true)};
 if(editing&&dirty)ask('Discard layout changes?','The saved layout will stay as it was.','Discard',go,true);else go()
}
function openWidget(c){
 if(c.id===2){severity=[...c.levels];sort=severity.length===sev.length?6:MATCH;desc=true;if(!c.use)filters={};if(c.fixed)period=c.period.split(' ')[1]+'d';jump('drill');return}
 let list=rankings[c.id];
 showPanel('detail',c.title,`<div class="largeChart">${list?rank(list,scale(c),c.id,list.length):chart(c,true)}</div>`,spacer+b('cancel','Done','','primary'),(c.fixed?c.period:period==='Custom'?range:period)+' · '+board().title,'detail')
}
function sendCopy(){
 const u=new URL(location.href);u.hash=new URLSearchParams({view:'drill',period,levels:severity.join(','),sort,desc:desc?1:0,cursor,...filters,from:saved[0],to:saved[1]});
 const fallback=()=>{showPanel('copy','Copy link',`<input readonly value="${esc(u.href)}" aria-label="Link">`);$('#panel input').select()};
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(u.href).then(()=>notify('Link copied'),fallback);else fallback()
}
function place(i,j){widgets.splice(j,0,widgets.splice(i,1)[0]);change('Widget moved')}
let drag=null,suppress=false;
document.addEventListener('pointerdown',e=>{
 if(menu&&!e.target.closest('#popup')&&!e.target.closest('[data-do]'))hideMenu();
 let el=e.target.closest('.drag,.handle');if(!el||e.button!==0)return;
 const node=el.closest('article'),i=+node.dataset.index,c=widgets[i];
 drag={node,i,x:e.clientX,y:e.clientY,w:c.w,h:c.h,resize:el.matches('.handle'),to:i};el.setPointerCapture(e.pointerId)
});
document.addEventListener('pointermove',e=>{
 if(!drag)return;
 const d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y;
 if(!d.moved&&Math.hypot(dx,dy)<6)return;
 d.moved=true;d.node.classList.add('moving');$('#tip').hidden=true;
 if(d.resize){
   let w=Math.max(4,Math.min(12,d.w+Math.round(dx/($('.widgets').offsetWidth/12)))),h=Math.max(1,Math.min(2,d.h+Math.round(dy/220)));
   d.node.style.setProperty('--span',w);d.node.style.setProperty('--tall',h);d.node.dataset.size=w+' × '+h*4+' cols';d.newSize={w,h}
 }else{
   d.node.style.transform=`translate(${dx}px,${dy}px)`;
   let target=document.elementsFromPoint(e.clientX,e.clientY).find(n=>n.matches('article')&&n!==d.node);
   if(target){$('.target')?.classList.remove('target');target.classList.add('target');d.to=+target.dataset.index}
 }
});
document.addEventListener('pointerup',()=>{let d=drag;drag=null;if(!d?.moved)return;suppress=true;setTimeout(()=>suppress=false,0);if(d.resize){Object.assign(widgets[d.i],d.newSize);change('Widget resized')}else if(d.to!==d.i)place(d.i,d.to);else render()});
document.addEventListener('pointercancel',()=>{if(drag){drag=null;render()}});
function action(el){
 const key=el.dataset.do,[a,n,x]=key.split(':'),i=Number(n),j=Number(x),c=widgets[i];
 const popHere=(html,cls)=>pop(el,key,html,cls);
 const was=menu;hideMenu();if(key===was)return;
 switch(a){
 case 'yes':case 'no':return answer(a==='yes');
 case 'cancel':return dismiss();
 case 'home':return jump('dash');
 case 'nav':
   if(!n)return root.classList.toggle('drawerOpen');
   root.classList.remove('drawerOpen');
   if(i===0)return jump('dash');if(i===3)return jump('drill');if(i===7)return action($('[data-do=search]'));
   if(i===8)return showPanel('users','Users and roles',share(),spacer+b('cancel','Done','','primary'),'Dashboard permissions');
   if([1,2,5].includes(i))return showPanel('nav',nav[i][1],rank(rankings[i===2?4:5],scale(),i===2?4:5,18),spacer+b('cancel','Done','','primary'),i===2?'Blocked requests by repository':'Triggered policies · Demo','detail');
   return showPanel('info',nav[i][1],`<p>${i===4?'No active exceptions.':'4 requests awaiting review.'}</p>`+rank(rankings[4],1,4),spacer+b('cancel','Close','','light'),'Repository activity · Demo')
 case 'profile':return popHere(`<b>Anna Rubanenko</b><p>AppSec · Admin</p>${b('board:1','My dashboard','grid','wide quiet')}`);
 case 'alerts':return popHere(`<h3>Notifications</h3>${b('nav:5','12 policy violations','flag','wide quiet')}${b('nav:6','4 unblock requests','unlock','wide quiet')}`);
 case 'help':return showPanel('info','Explore Track','<p>Filter the dashboard or open an application by clicking its bar. In Edit layout, drag a handle or click it for keyboard controls. The corner changes the widget size.</p><p>This portfolio demo uses sample data. Changes last until the prototype is reset.</p>',spacer+b('states','Widget states & overlays','grid','light'));
 case 'states':dismiss();idx=0;if(!widgets.length){di=0;widgets=board().widgets;if(!widgets.length)widgets=build(def)}page='states';return render(true);
 case 'search':showPanel('search','Search Track',searchBox('Find applications, packages or widgets','search')+`<div id="results">${results()}</div>`);return $('#panel input').focus();
 case 'result':return openWidget(build([i])[0]);
 case 'boards':return popHere(boards(),'switcher');
 case 'board':return jump('dash',i);
 case 'new':return showPanel('new','New dashboard','<label>Name<input id="newName" maxlength="36" placeholder="My dashboard"></label>',spacer+cancel+b('create','Create dashboard','','primary'));
 case 'create':{let title=$('#newName').value.trim();if(!title)return $('#newName').focus();dashboards.push({title,widgets:[]});return jump('dash',dashboards.length-1)}
 case 'period':if(n==='Custom'){[start,finish]=saved;month=new Date(start).getUTCMonth();year=new Date(start).getUTCFullYear();return popHere(calendar(),'cal')}period=n;cursor=1;return render();
 case 'day':case 'month':{
   if(a==='day'){if(finish||i<start){start=i;finish=0}else finish=i}
   else{let d=new Date(Date.UTC(year,month+i,1));month=d.getUTCMonth();year=d.getUTCFullYear()}
   if(page==='states')return render();
   return pop($('[data-do="period:Custom"]'),'period:Custom',calendar(),'cal')}
 case 'datecancel':[start,finish]=saved;if(page==='states')render();return;
 case 'dates':finish=finish||start;saved=[start,finish];period='Custom';range=dateStr(start)+' – '+dateStr(finish);if(page==='states')page='dash';return render();
 case 'filter':return popHere(options('set:'+n,['All',...opts[n]],filters[n]||'All'));
 case 'set':filters[n]=opts[n][j-1]||'';cursor=1;return render();
 case 'addfilter':{let remaining=Object.keys(opts).filter(l=>!$(`[data-do="filter:${l}"]`));return popHere(remaining.map(l=>b('extra:'+l,l,'plus','quiet wide')).join('')||'<small>All filters added</small>')}
 case 'extra':filters[n]='';render();return action($(`[data-do="filter:${n}"]`));
 case 'clear':filters={};severity=[0,1,2,3,4];sort=6;desc=true;cursor=1;if(overlay)dismiss();return render();
 case 'severities':return popHere(sev.map((l,i)=>b('severity:'+i,dot(colors[i])+l+(severity.includes(i)?icon('check'):' '),'','wide quiet', '', 'aria-pressed="'+severity.includes(i)+'"')).join('')+b('done','Done','','primary wide'));
 case 'done':return $('[data-do=severities]')?.focus({preventScroll:true});
 case 'severity':if(severity.includes(i)){if(severity.length>1)severity=severity.filter(v=>v!==i)}else severity.push(i);severity.sort();sort=severity.length===sev.length?6:MATCH;desc=true;cursor=1;render();action($('[data-do=severities]'));$('[data-do="severity:'+i+'"]')?.focus({preventScroll:true});return;
 case 'edit':editing=true;widgets=structuredClone(widgets);return render(true);
 case 'default':widgets=build(def);return change('Default layout restored in draft');
 case 'discard':return jump('dash');
 case 'save':{const save=()=>{editing=dirty=false;change('Layout saved')};if(di===1||di>=4)return save();return ask('Save shared layout?','Everyone on the AppSec team will see this arrangement in the demo.','Save layout',save)}
 case 'template':template=i;return render();
 case 'use':widgets=build(templates[template]);return change('Template applied');
 case 'library':return lib();
 case 'category':category=i;$$('.categories button').forEach((e,j)=>e.className=i===j?'active':'quiet');return updateLibrary();
 case 'unselect':selected=[];return updateLibrary();
 case 'select':selected=selected.includes(i)?selected.filter(v=>v!==i):selected.concat(i);return updateLibrary();
 case 'add':widgets.push(...build(selected));change(selected.length+' added to '+board().title);return $('#main').scrollTo({top:$('#main').scrollHeight,behavior:'smooth'});
 case 'widget':idx=i;return popHere(widgetActions());
 case 'move':return popHere(b('place:'+i+':'+(i-1),'Move earlier','left','wide quiet','',i?'':'disabled')+b('place:'+i+':'+(i+1),'Move later','right','wide quiet','',i===widgets.length-1?'disabled':''));
 case 'place':return place(i,j);
 case 'resize':return popHere([4,6,8,12].map(v=>b('width:'+i+':'+v,v+' columns',c.w===v?'check':'','wide quiet')).join(''));
 case 'width':c.w=j;return change();
 case 'dup':widgets.splice(i+1,0,{...structuredClone(c),uid:++widgetSerial,title:c.title+' (copy)'});return change('Widget duplicated');
 case 'remove':return ask('Remove “'+c.title+'”?','This removes the widget from '+board().title+'. Its source data will remain available.','Remove widget',()=>{widgets.splice(i,1);change('Widget removed')},true);
 case 'config':return configure(i);
 case 'mode':cfg.mode=n;break;
 case 'switch':cfg[n]=!cfg[n];break;
 case 'level':if(cfg.levels.includes(i)){if(cfg.levels.length===1)return notify('Select at least one severity');cfg.levels=cfg.levels.filter(v=>v!==i)}else cfg.levels.push(i);cfg.levels.sort();break;
 case 'setting':return popHere(n==='period'?options('opt:period',['Last 7 days','Last 30 days','Last 90 days'],cfg.period):options('opt:top',['3','5','8','10'],String(cfg.top)));
 case 'opt':if(n==='top')cfg.top=[3,5,8,10][j];else{cfg.fixed=true;cfg.period=['Last 7 days','Last 30 days','Last 90 days'][j]}break;
 case 'apply':widgets[idx]=cfg;return change('Widget updated');
 case 'open':return openWidget(c);
 case 'explain':return showPanel('help',c.title,'<p>'+esc(el.dataset.tip)+'</p>',spacer+b('open:'+i,'Open full view','full','primary'));
 case 'kpiMenu':return popHere(b('kpi:'+i,'Open full view','full','quiet wide')+b('reload','Refresh data','refresh','quiet wide','',`data-metric="${i}"`)+b('metricCSV:'+i,'Export CSV','download','quiet wide'));
 case 'metricCSV':{const k=$('.kpiMain')[i];return saveCSV([['Indicator','Value'],[k.firstElementChild.textContent,k.querySelector('strong').textContent]],'indicator')}
 case 'kpi':if(i===0||i===1){severity=i?[0]:[0,1,2,3,4];sort=i?2:6;desc=true;return jump('drill')}return openWidget(build([i===2?4:8])[0]);
 case 'rank':{
   if(i===4){filters.Repository=rankings[4][j][0];dismiss();page='dash';return render(true)}
   if(!rankings[i])return openWidget(build([i])[0]);
   let [l,num]=rankings[i][j];return showPanel('item',l,`<div class="metric"><strong>${fmt(num*scale())}</strong><p>${i===5?'Policy violations · '+outcomes[j]:'Component requests'} in this period</p></div>`,spacer+b('drill','View applications','box','primary'),names[i])}
 case 'reload':if(page==='states')restored[0]=true;render(false,el.dataset.metric!=null?'kpi-'+el.dataset.metric:'widget-'+c?.uid);return notify('Data refreshed');
 case 'app':return showApp(i);
 case 'drill':return jump('drill');
 case 'sort':{
   desc=sort===i?!desc:![0,1,8,10].includes(i);sort=i;cursor=1;render();
   const target=el.matches('select')?'select[data-input="sortApp"]':el.closest('.sortApps')?'.sortApps button':'th [data-do="sort:'+i+'"]';
   $(target)?.focus({preventScroll:true});return
 }
 case 'page':cursor=i;return render();
 case 'csv':case 'export':{
   let data;
   if(a==='csv'||c.id===2){
    const levels=a==='csv'?severity:c.levels,cols=order.flatMap(i=>i===6&&levels.length<sev.length?[MATCH,6]:[i]);
    const src=a==='csv'?matches():sortedApps(rows(c),levels).map(row=>counts(row,levels));
    data=[cols.map(i=>i===7?'KEV':fields[i]),...src.map(row=>cols.map(i=>row[i]))]
   }
   else data=[['Widget','Value'],...(rankings[c.id]||[ [c.title.replace(/^[=+@-]/,"'$&"),''] ]).map(([l,v])=>[l,v?fmt(v*scale()):c.id===8?'4.2 d':c.id===3?fmt(1954*scale()):c.id===7?'48.2k':c.id===1?fmt(1842*scale()):fmt(25648*scale())])];
   saveCSV(data,a==='csv'?'applications':'widget');return notify('CSV prepared')}
 case 'link':return sendCopy();
 case 'plan':{let todo=(page==='drill'?matches():rows()).filter(a=>a[8]!=='No fix yet').sort((a,b)=>b[7]-a[7]||b[2]-a[2]).slice(0,5);return showPanel('plan','Remediation plan',`<div class="info">${todo.map(a=>`<div class="between"><div><b>${a[0]}</b><small>${a[10]} · ${a[8]}</small></div>${badge(a[2]+' critical','red')}</div>`).join('')||'<p>No available fixes for this selection.</p>'}</div>`,spacer+b('cancel','Done','','primary'),'Prioritized by known exploitation, then by critical findings.')}
 case 'share':return showPanel('share','Share “'+board().title+'”',share(),spacer+b('cancel','Done','','primary'));
 case 'invite':{let name=$('[data-input=invite]').value.trim();if(!name)return $('[data-input=invite]').focus();return ask('Invite '+name+'?','This is a demo. No invitation will be sent.','Invite',()=>{members.push([name,'Can view']);refreshShare()})}
 case 'role':return popHere(options('accessRole:'+i,['Can view','Can edit','Remove access'],members[i][1]));
 case 'accessRole':if(j===2)return ask('Remove access?','Remove '+members[i][0]+' from this dashboard in the demo.','Remove',()=>{members.splice(i,1);refreshShare()},true);members[i][1]=j?'Can edit':'Can view';return refreshShare();
 case 'access':access=!access;return refreshShare();
 case 'digest':digest=!digest;return refreshShare();
 case 'restore':restored[i]=true;render();return notify(i===1?'Showing last 90 days':'Data refreshed');
 case 'request':return ask('Request access?','Ask for Repositories: read in this demo. No message will be sent.','Request access',()=>{requested=true;render()});
 default:return
 }
 configure(idx,false)
}
function refreshShare(){$('.share').outerHTML=share()}
document.addEventListener('click',e=>{
 if(suppress)return;
 const el=e.target.closest('[data-do]');if(el&&!el.disabled)return action(el);
 if(e.target.matches('.veil'))return pending?answer(false):dismiss();
 let r=e.target.closest('[data-row]');if(r)showApp(+r.dataset.row)
});
document.addEventListener('input',e=>{
 let t=e.target,v=t.value;
 switch(t.dataset.input){
 case 'title':cfg.title=v;$('#sample h3').textContent=cfg.title||names[cfg.id];$('[data-do=apply]').disabled=!cfg.title.trim();return;
 case 'sortApp':t.dataset.do='sort:'+v;return action(t);
 case 'widgets':return updateLibrary();
 case 'search':$('#results').innerHTML=results(v);return;
 case 'boards':$$('.board').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(v.toLowerCase()))
 }
});
const tell=data=>{if(parent!==window)parent.postMessage({channel:'track-air',...data},location.origin)};
window.addEventListener('message',e=>{
 if(e.source!==parent||e.origin!==location.origin||e.data?.channel!=='track-air')return;
 expanded=!!e.data.large;root.classList.toggle('night',!!e.data.dark);
 chartMotion.expand(expanded)
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(pending)answer(false);else if(menu)hideMenu();else if(overlay)dismiss();else if(root.classList.contains('drawerOpen'))root.classList.remove('drawerOpen');else tell({type:'escape'});return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!pending&&!overlay&&$('[data-do=search]')){e.preventDefault();action($('[data-do=search]'));return}
 if(e.key==='Tab'&&(pending||overlay||menu)){
   const active=$$((pending?'#ask':menu?'#popup':'#panel')+' :is(input,button:not(:disabled))').filter(x=>x.offsetWidth);
   if(e.shiftKey&&document.activeElement===active[0]){e.preventDefault();active.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===active.at(-1)){e.preventDefault();active[0]?.focus()}
 }
});
let hover;
function tooltip(el){
 clearTimeout(hover);const tip=$('#tip');tip.hidden=true;
 if(!el||drag)return;
 hover=setTimeout(()=>{if(!el.isConnected||drag)return;const week=el.closest('.week');
 tip.classList.toggle('breakdown',!!week);
 if(week){
   tip.innerHTML=`<div class="between"><span>${esc(week.dataset.day)}</span><b>${esc(week.dataset.total)}</b></div>`+
     Array.from(week.querySelectorAll('i')).map((part,i)=>`<div class="between ${part===el?'focus':''}"><span>${dot(colors[i])}${sev[i]}</span><span>${esc(part.dataset.count)}</span></div>`).join('')
 }else tip.textContent=el.dataset.tip;
 tip.hidden=false;
 let r=(week||el).getBoundingClientRect();tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,r.left+(r.width-tip.offsetWidth)/2))+'px';tip.style.top=(r.top>tip.offsetHeight+12?r.top-tip.offsetHeight-7:Math.min(innerHeight-tip.offsetHeight-5,r.bottom+7))+'px';
 if(week){
   const side=r.right+tip.offsetWidth+12<=innerWidth?r.right+9:r.left-tip.offsetWidth-9;
   if(side>4){tip.style.left=side+'px';tip.style.top=Math.max(5,Math.min(innerHeight-tip.offsetHeight-6,r.bottom-tip.offsetHeight))+'px'}
 }
 },el.closest('.week')?110:320)
}
document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')tooltip(e.target.closest('[data-tip]'))});
document.addEventListener('pointerout',e=>{if(!e.relatedTarget)tooltip(null)});
document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))tooltip(e.target.closest('[data-tip]'))});
document.addEventListener('focusout',()=>tooltip(null));document.addEventListener('pointerdown',()=>tooltip(null));
document.addEventListener('scroll',e=>{tooltip(null);if(menu&&!e.target.closest?.('#popup'))hideMenu()},true);
window.addEventListener('resize',hideMenu);
document.addEventListener('wheel',e=>{
 if(expanded||parent===window||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 let container=e.target.closest('.dcontent,.menu,.scroll,.bodyChart,#main');
 if(container&&container.scrollHeight>container.clientHeight+1&&((e.deltaY>0&&container.scrollTop+container.clientHeight<container.scrollHeight-1)||(e.deltaY<0&&container.scrollTop>1)))return;
 
 e.preventDefault();tell({type:'wheel',delta:e.deltaY})
},{passive:false});
if(scene==='dashboard'&&hash.get('period')==='7d'){
 period='7d';startBoard[2].levels=[0,1];
}
if(scene==='drill'){
 for(let k in opts)if(opts[k].includes(hash.get(k)))filters[k]=hash.get(k);
 if(hash.get('levels')){let s=hash.get('levels').split(',').map(Number).filter(n=>Number.isInteger(n)&&n>=0&&n<=4);if(s.length)severity=[...new Set(s)]}
 if(['24h','7d','30d','90d'].includes(hash.get('period')))period=hash.get('period');
 if(hash.has('sort')&&fields[Number(hash.get('sort'))]){sort=Number(hash.get('sort'));desc=hash.get('desc')!=='0'}
 else if(!severity.includes(0)||severity.length===sev.length)sort=severity.length===sev.length?6:MATCH;
 if(Number.isInteger(+hash.get('cursor'))&&+hash.get('cursor')>0)cursor=+hash.get('cursor');
 if(hash.get('period')==='Custom' &&+hash.get('from')>0&&+hash.get('to')>=+hash.get('from')&&+hash.get('to')<1e13){saved=[+hash.get('from'),+hash.get('to')];period='Custom';range=saved.map(dateStr).join(' – ')}
}
root.classList.toggle('night',hash.get('theme')==='dark'||(parent===window&&matchMedia('(prefers-color-scheme: dark)').matches));
let booted=false;
render();if(scene==='library')lib(true);if(scene==='settings')configure(2);
booted=true;
tell({type:'ready'})
