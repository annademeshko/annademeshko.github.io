
/* CoPilot Air – finding review. All data lives in the current demo only. */
Object.assign(paths,{
 branch:'M6 3v12m0 0a3 3 0 1 1 0 6 3 3 0 1 1 0-6Zm3 1c6 0 9-3 9-7m0 0a3 3 0 1 1 0-6 3 3 0 1 1 0 6Z',
 file:'M14 2H5v20h14V7l-5-5v5h5M8 12h8m-8 4h6',
 stack:'m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
 person:'M8 8a4 4 0 1 1 8 0 4 4 0 1 1-8 0M4 21a8 7 0 0 1 16 0',chat:'M20 14a4 4 0 0 1-4 4H9l-5 3v-4a4 4 0 0 1-2-3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v7ZM7 9h8m-8 4h5',
 tabs:'M4 5h16M4 12h16M4 19h16', calendar:'M4 5h16v16H4zM8 3v5m8-5v5M4 11h16',
 audit:'M3 11a9 9 0 1 1 2.5 7M3 5v6h6m3-4v5l3 2',
 pin:'M12 22S4 15 4 10a8 8 0 0 1 16 0c0 5-8 12-8 12Zm0-9a3 3 0 1 1 0-6 3 3 0 1 1 0 6Z',
 send:'M21 3 2 11l8 3 3 8 8-19ZM10 14 21 3',
 sparkle:'m10 3 2.3 6.7L19 12l-6.7 2.3L10 21l-2.3-6.7L1 12l6.7-2.3L10 3Zm9 0v5m-2.5-2.5h5'
});
const escapeText=value=>String(value).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const tabLabels=['Details','Paths','Decisions','Detections','Branches','Comments','Review'];
const specs=[
 ['javax.servlet','javax.servlet-api','3.1.0','gateway','provided'],
 ['org.apache.tomcat','tomcat-servlet-api','9.0.20','web','provided'],
 ['apache-log4j','log4j','1.2.14','checkout','test'],
 ['javax.transaction','jta','1.1','billing','compile'],
 ['AuditService.java','AuditService','', 'identity','main'],
 ['SecurityConfig.java','SecurityConfig','','identity','test'],
 ['ControllerTest.java','ControllerTest','','web','test']
];
const ids=[18268,2965,1902,1897,1284,88639,88640];
function spec(i){
 const ix=i<7?i:[3,6,2,0,1][i%5];
 const [group,artifact,version,module,scope]=specs[ix],lib=!!version;
 const number=ids[i]||90000+i,short=lib?artifact+' '+version:group;
 const java='src/'+scope+'/java/com/example/'+(ix===4?'audit':ix===5?'config':'controller')+'/'+group;
 const file=lib?module+'/pom.xml':module+'/'+java;
 const name=lib?group+' : '+artifact+' : '+version:java;
 const level=i<cats(r)[0]?'Critical':i<cats(r)[0]+cats(r)[1]?'High':'Medium';
 const step=lib?38+ix*6:12+ix*3;
 const snippet=lib?['<dependency>','  <groupId>'+group+'</groupId>','  <artifactId>'+artifact+'</artifactId>','  <version>'+version+'</version>','  <scope>'+scope+'</scope>','</dependency>']:[
  'package com.example.'+(ix===4?'audit':ix===5?'config':'controller')+';','', 'public class '+artifact+' {','    private static final String MODULE = "'+module+'";','}'];
 return {ix,number,group,artifact,version,module,scope,lib,java,file,name,short,level,step,snippet}
}
function title(i){let a=spec(i);return '#'+a.number+' : '+a.name}
function logFor(i){
 r.reviews??={};
 return r.reviews[i]??={events:[],messages:[],draft:'',checks:[],code:null}
}
function stamp(offset=0){
 const day=new Date(Date.UTC(2024,9,8+(r.id-246)+offset,16,59,20));
 return day.toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'})
}
function nowLabel(){
 return new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeStyle:'short'}).format(new Date())
}
function statusFor(i){return r.dec[i]||'In review'}
function statePill(name){
 let style=['Confirmed','Detected','Present','Critical'].includes(name)?'danger':['Rejected','Not detected','Resolved','Absent'].includes(name)?'good':name==='Ignored'?'dim':'info';
 return '<span class="tag '+style+'">'+escapeText(name)+'</span>'
}
function scopeText(a){
 return a.scope==='test'?'Test':a.scope==='provided'?'Provided':a.scope==='main'?'Main':'Compile'
}
function pathList(a){
 const locations=a.lib? [a.file,'integration-tests/pom.xml','shared/'+a.module+'/pom.xml','qa/fixtures/pom.xml','sandbox/pom.xml'] : [a.file,'integration-tests/'+a.java,'qa/fixtures/'+a.java];
 return locations.map((file,j)=>({file,line:a.step+[0,14,32,-3,8][j],scope:j&&j!==2?'Test':scopeText(a),module:file.split('/')[0]}))
}
function branches(a){
 return ['main','develop','release/2.4','feature/'+a.module,'hotfix/2.3'].map((ref,k)=>({
 ref,revision:['4fd129e','b610ca2','a504ab9','71e420a','cd103ae'][k],detected:k!==2&&k!==4,when:stamp(-[0,1,2,3,7][k])
 }))
}
function commentsFor(i,a=spec(i)){
 return [
  ['Mia Chen','MC',stamp(-2)+' · 11:17',a.scope==='test'?'The first match is in the test scope. I’ll compare it with the release build.':'I found this in '+a.module+'. Can we check which release includes it?'],
  ['Alex Kim','AK',stamp()+' · 17:05',a.lib?'The manifest lists '+a.short+'. Please attach the build summary before closing this finding.':'Please check the file on main against the last reviewed revision.'],
  ...logFor(i).messages
 ]
}
function eventsFor(i){
 return [
  ...logFor(i).events,
  ['In review','Alex Kim',stamp()+' · 17:02','Reopened after the latest scan detected the component again.'],
  ['Rejected','Mia Chen',stamp(-7)+' · 14:26','The previous release did not include this component.'],
  ['In review','Mia Chen',stamp(-8)+' · 10:34','Started checking the release scope.'],
  ['Open','HUB Engine',stamp(-8)+' · 09:47','Created a finding for the first match.']
 ]
}
function lifeFor(){
 return [
 ['Detected',0,'main','Matched again in the latest scan.'],
 ['Not detected',-4,'main','No match in the previous build.'],
 ['Detected',-6,'develop','The source was present in the development build.'],
 ['Detected',-7,'main','The match persisted after a rescan.'],
 ['Detected',-8,'main','First detection in this project.']
 ].filter(v=>v[1]+r.id>0)
}
function checksFor(a){
 const scope=a.scope==='test'?'Check the release build':a.scope==='provided'?'Check the runtime provided by the server':'Check the release artifact';
 return [
 [a.lib?'Verify the dependency':'Verify the source',a.lib?'Compare '+a.short+' in '+a.file+' with the version in the build inventory.':'Compare '+a.file+' with the revision used for the last release.'],
 [scope,a.scope==='test'?'Check whether the test dependency ships with this release.':'Ask the owner of '+a.module+' to verify whether this component is present in the deployed build.']
 ]
}
function summaryFor(a){
 return a.lib?(a.scope==='test'?a.short+' is declared for tests. The release build still needs verification.':a.scope==='provided'?a.short+' is declared as provided. Check which version the server supplies.':a.short+' is a direct dependency of '+a.module+'. Compare the declaration with the release inventory.'):'The scan matched '+a.group+' in the '+a.module+' module. Verify which build includes this source file.'
}
function params(i){
 const a=spec(i),events=eventsFor(i),latest=events[0];
 const pairs=arr=>'<div class=pairs>'+arr.map(([k,v])=>'<div class=pair><span>'+k+'</span><b>'+escapeText(v)+'</b></div>').join('')+'</div>';
 return '<div class=params><h3>Parameters</h3>'+pairs([['Type',a.lib?'SCA Security':'SAST'],['Status',statusFor(i)],['State','Detected'],['Severity',a.level],['Found by','HUB Engine'],['Scope',scopeText(a)],['Module',a.module],['Language','Java'],['Codebase','#4715 checkout-api'],['Branch','main'],['Created',stamp(-8)],['Last scan',stamp()]])+'<h3>Latest review</h3>'+pairs([['Reviewer',latest[1]],['Updated',latest[2]]])+'<p class=eventNote>'+escapeText(latest[3])+'</p><button class=textAction onclick="inspect('+i+');setTab(6,true)">Review finding '+icon('next')+'</button></div>'
}
function actionIcons(i,inDetail=false){
 return '<div class="flex actions review-actions">'+(inDetail?'':btn('more','View details','inspect('+i+')'))+'<span class="directActions">'+btn('done','Confirm vulnerability','askDecision('+i+',0)')+btn('fail','Reject vulnerability','askDecision('+i+',1)')+'</span>'+btn('ignore','Ignore in future scans','ignore('+i+')')+'</div>'
}
function line(i){
 const a=spec(i),c=cats(r),open=expanded===i;
 return '<div class="finding '+(open?'expanded':'')+'"><span class=num>'+(i+1)+'.</span><i class="bullet '+(i<c[0]?'hot':i<c[0]+c[1]?'gold':'')+'"></i><button class=link data-tip="View details · '+escapeText(title(i))+'" onclick="inspect('+i+')">'+escapeText(title(i))+'</button>'+(r.dec[i]?statePill(r.dec[i]):'')+actionIcons(i)+'<button class=icon aria-expanded="'+open+'" aria-label="'+(open?'Collapse':'Expand')+' parameters" onclick="expandRow('+i+')">'+icon('down')+'</button></div>'
}

function decisionHeader(i){
 const a=spec(i);
 return `<div class="detailHeading">
 <div class="detailName">${btn('prev','Back to findings','uninspect()')}<div class="findingName"  data-tip="${escapeText(title(i))}"><span>#${a.number}</span> ${escapeText(a.short)}</div>
 ${actionIcons(i,true)}</div>
 <div class="detailInfo">${statePill(a.level)}${statePill(statusFor(i))}<span>${icon('branch')}main</span><span>${a.lib?'SCA':'SAST'}</span></div></div>`
}
function counts(i){
 const a=spec(i);
 return [null,pathList(a).length,eventsFor(i).length,lifeFor().length,branches(a).length,commentsFor(i,a).length,null]
}
function detailsView(){
 const nums=counts(detail);
 $('report').insertAdjacentHTML('beforeend',decisionHeader(detail)+`<div class="tabShell">
 <div class="tabs" role="tablist" aria-label="Finding information">${tabLabels.map((t,k)=>`<button role="tab" id="rt${k}" aria-controls="block" aria-selected="${k===tab}" tabindex="${k===tab?0:-1}" class="${k===tab?'on':''}" onclick="setTab(${k})">${t}${nums[k]!=null?`<span>${nums[k]}</span>`:''}</button>`).join('')}</div>
 <div class="tabControls">${btn('prev','Previous tab','setTab(tab-1)')}${btn('next','Next tab','setTab(tab+1)')}
 <select id=moreTabs aria-label="All tabs" onchange="setTab(this.selectedIndex,true)">${tabLabels.map((t,k)=>`<option ${k===tab?'selected':''}>${t}${nums[k]!=null?' · '+nums[k]:''}</option>`).join('')}</select></div></div><div id=block class="block reviewBody" role="tabpanel" tabindex="0" aria-labelledby="rt${tab}"></div>`);
 const rail=document.querySelector('.tabs');

 rail.addEventListener('keydown',event=>{
  const k={ArrowRight:(tab+1)%7,ArrowLeft:(tab+6)%7,Home:0,End:6}[event.key];
  if(k!=null){event.preventDefault();setTab(k,true)}
 });
 enhance();
 const all=$('moreTabs').trigger;
 all.dataset.tip='All tabs';all.innerHTML=icon('tabs')+icon('down');
 fitTabs();renderContent()
}
function fitTabs(){
 const active=$('rt'+tab);if(!active)return;
 const rail=active.parentNode, bar=rail.parentNode,items=Array.from(rail.children);
 bar.classList.remove('fit');
 for(const b of items)b.style.display='';
 const gap=parseFloat(getComputedStyle(rail).columnGap)||0;
 const widths=items.map(b=>b.getBoundingClientRect().width);
 const room=rail.clientWidth-1;
 const matches=widths.reduce((sum,w)=>sum+w+gap,0)-gap<=bar.clientWidth-58;
 bar.classList.toggle('fit',matches);
 if(!matches){
   let i=tab,j=tab,used=widths[tab];
   while(i>0&&used+widths[i-1]+gap<=room)used+=widths[--i]+gap;
   while(j<items.length-1&&used+widths[j+1]+gap<=room)used+=widths[++j]+gap;
   items.forEach((b,k)=>{if(k<i||k>j)b.style.display='none'});
 }
 const buttons=bar.querySelectorAll('.tabControls .icon');
 buttons[0].disabled=tab===0;buttons[1].disabled=tab===6;
}
new ResizeObserver(()=>fitTabs()).observe($('report'));
document.fonts.ready.then(fitTabs);
function refreshCounts(){
 const n=counts(detail);
 tabLabels.forEach((v,k)=>{
   const b=$('rt'+k);if(n[k]!==null)b.querySelector('span').textContent=n[k];
   $('moreTabs').options[k].text=v+(n[k]!=null?' · '+n[k]:'')
 })
}
const scrollMarks=new Map();
function setTab(k,focus=false){
 if(detail<0||!Number.isInteger(k)||k<0||k>6)return;
 const block=$('block');
 if(k!==tab){
   scrollMarks.set(tab,block.scrollTop);
   tab=k;block.setAttribute('aria-labelledby','rt'+tab);
   tabLabels.forEach((_,n)=>{
     const b=$('rt'+n);b.classList.toggle('on',n===tab);b.setAttribute('aria-selected',String(n===tab));b.tabIndex=n===tab?0:-1;
   });
   $('moreTabs').selectedIndex=k;
   $('moreTabs').trigger.setAttribute('aria-label','All tabs, '+tabLabels[k]);
   renderContent();
   block.scrollTop=scrollMarks.get(tab)||0
 }
 fitTabs();
 if(focus)$('rt'+k).focus({preventScroll:true});requestAnimationFrame(fitTabs)
}
function renderContent(){
 const a=spec(detail),log=logFor(detail),box=$('block');
 box.innerHTML=[detailsBody,pathsBody,statusBody,stateBody,branchBody,commentsBody,adviceBody][tab](a,log);
 if(tab===0){
   const code=$('sampleCode');
   code.textContent=log.code??a.snippet.join('\n');
   code.addEventListener('input',()=>{log.code=code.innerText.slice(0,6000)});
   code.addEventListener('paste',e=>{
    if(!code.isContentEditable)return;e.preventDefault();
    const text=e.clipboardData?.getData('text/plain')||'';
    const selection=getSelection();if(!selection.rangeCount||!code.contains(selection.anchorNode)||!code.contains(selection.focusNode))return;
    const range=selection.getRangeAt(0);range.deleteContents();const node=document.createTextNode(text.slice(0,6000));range.insertNode(node);selection.collapse(node,node.length);
    log.code=code.innerText.slice(0,6000)
   });
   code.addEventListener('drop',e=>e.preventDefault())
 }
 if(tab===5){
   const field=$('commentDraft');
   field.value=log.draft;
   field.oninput=()=>{log.draft=field.value;$('postComment').disabled=!log.draft.trim()};
   field.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();postComment()}};
   field.oninput()
 }
}
function detailsBody(a){
 return `<div class="reviewLead"><h3>Finding summary</h3><p>${summaryFor(a)}</p><button class=textAction onclick="setTab(6,true)">Review finding ${icon('next')}</button></div>
 ${reviewContext()}
 <dl class="facts">${[['Project','checkout-api'],['Module',a.module],['Scanner','HUB Engine'],['Scope',scopeText(a)],['Last detected',stamp()],['State','Detected']].map(([key,v])=>`<div><dt>${key}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <div class="sectionHead"><h3>Source</h3><button class="textAction" onclick="setTab(1,true)">View paths ${icon('next')}</button></div>
 <div class="code evidence"><div class="codeTools"><span>${icon('file')}${a.file}:${a.step}</span><div class="flex actions">${btn('copy','Copy code','copyText()')}${btn('edit','Edit sample','editText()')}${btn('expand','Expand code','expandCode()')}</div></div><pre id=sampleCode aria-label="Source excerpt" spellcheck="false"></pre></div>
 `
}
function sectionHead(title,summary){
 return `<div class="sectionIntro"><h3>${title}</h3><p>${summary}</p></div>`
}
function pathsBody(a,log){
 const list=pathList(a);
 if(!log.openPaths)log.openPaths=[true];
 return sectionHead(a.lib?'Dependency paths':'Source locations',a.lib?'Trace each declaration from the project to the package.':'Compare the matching source files in this scan.')+list.map((p,j)=>`<div class="location">
 <div class="locationRow"><button aria-expanded="${!!log.openPaths[j]}" aria-controls="route${j}" onclick="togglePath(${j},this)">${icon('next')}<span>${p.file}<b> :${p.line}</b></span><i>${p.scope}</i></button>${btn('copy','Copy file path','copyPath('+j+')')}</div>
 <div class="trail" id="route${j}" ${log.openPaths[j]?'':'hidden'}>${['checkout-api / main',p.module+' · '+(a.lib?'Maven':'Java'),a.lib?a.group+':'+a.artifact+' · '+a.version:a.group+' · line '+p.line].map(v=>`<div>${v}</div>`).join('')}</div></div>`).join('')
}
function togglePath(j,button){
 const log=logFor(detail),on=log.openPaths[j]=!log.openPaths[j];
 button.setAttribute('aria-expanded',String(on));$('route'+j).hidden=!on
}
function copyPath(j){
 const path=pathList(spec(detail))[j];
 copyValue(path.file+':'+path.line,$('route'+j).previousElementSibling.querySelector('button span'))
}
function statusBody(){
 return sectionHead('Decision history','Changes to the review status and the reasons behind them.')+'<ol class="timeline">'+eventsFor(detail).map(([v,author,date,note])=>`<li><div class="eventHead">${statePill(v)}<time>${escapeText(date)}</time></div><div class="byline">${escapeText(author)}</div><p>${escapeText(note)}</p></li>`).join('')+'</ol>'
}
function stateBody(){
 return sectionHead('Detection history','Scan results for this finding, independent of review decisions.')+'<ol class="timeline">'+lifeFor().map(([v,d,ref,reason])=>`<li><div class="eventHead">${statePill(v)}<time>${stamp(d)} · 16:59</time></div><div class="byline">Report #${r.id+d}<span class="branchLabel">${icon('branch')}${ref}</span></div><p>${reason}</p></li>`).join('')+'</ol>'
}
function branchBody(a){
 const list=branches(a);
 return sectionHead('Affected branches',`Detected in ${list.filter(b=>b.detected).length} of ${list.length} branches at their latest scan.`)+`<div class="branchList">${list.map(b=>`<div class="branchLine"><div class="branchName">${icon('branch')}<b>${b.ref}</b>${b.ref==='main'?'<small>Current</small>':''}</div>${statePill(b.detected?'Detected':'Not detected')}<div class="branchMeta"><code>${b.revision}</code><span>Last scan · ${b.when}</span></div></div>`).join('')}</div>`
}
function commentsBody(a,log){
 const list=commentsFor(detail,a);
 return `<div class="thread">${list.map(([name,abbr,when,note])=>`<div class="message"><span class="avatar">${name==='You'?icon('person'):abbr}</span><div><div class="eventHead"><b>${name}</b><time>${escapeText(when)}</time></div><p>${escapeText(note)}</p></div></div>`).join('')}</div>
 <div class="composer"><textarea id="commentDraft" aria-label="Add a comment" placeholder="Add a review note…" maxlength="1200" rows="2"></textarea><div><small>Visible in this demo only</small><button class="solid" id="postComment" onclick="postComment()">${icon('send')} Comment</button></div></div>`
}
function postComment(){
 const log=logFor(detail),v=log.draft.trim();if(!v)return;
 log.messages.push(['You','YO',nowLabel(),v]);log.draft='';renderContent();refreshCounts();fitTabs();
 $('block').scrollTop=$('block').scrollHeight;$('commentDraft').focus({preventScroll:true})
}
function reviewContext(){
 const ev=eventsFor(detail),last=ev[0],saved=last[0]!=='In review';
 const previous=ev.find(e=>e[0]==='Rejected');
 const heading=saved?'Review decision':'Reopened after a new scan';
 const reason=saved?last[3]:'The component was detected again. '+previous[3];
 const by=saved?last[1]+' · '+last[2]:'Last rejected by '+previous[1]+' · '+previous[2].split(' · ')[0];
 return `<div class="reviewContext" aria-live="polite">
 <div class="eventHead"><b>${heading}</b><button class="textAction" onclick="setTab(2,true)">History ${icon('next')}</button></div>
 <p>${escapeText(reason)}</p><small>${escapeText(by)}</small></div>`
}
function adviceBody(a,log){
 const items=checksFor(a),done=log.checks.filter(Boolean).length;
 return reviewContext()+`<div class="sectionHead checksHead"><h3>Evidence checks</h3>
 <span id="stepsCount" aria-live="polite">${done} of ${items.length}</span></div>
 <div class="reviewProgress"><progress id="steps" aria-label="Evidence checks" max="${items.length}" value="${done}"></progress></div>`+
 items.map(([t,h],j)=>`<label class="checkLine"><input type="checkbox" ${log.checks[j]?'checked':''} onchange="markStep(${j},this.checked)"><span><b>${t}</b><span>${h}</span></span></label>`).join('')+
 `<div class="reviewResult"><div class="eventHead"><h3>Decision</h3>${statePill(statusFor(detail))}</div>
 <div class="reviewButtons"><button onclick="askDecision(detail,0)">${icon('done')}Confirm</button><button onclick="askDecision(detail,1)">${icon('fail')}Reject</button>
 <button class="textAction" onclick="setTab(0,true)">Source ${icon('next')}</button></div></div>`
}
function markStep(j,v){
 const log=logFor(detail);log.checks[j]=v;
 $('steps').value=log.checks.filter(Boolean).length;
 $('stepsCount').textContent=$('steps').value+' of '+$('steps').max
}
async function copyValue(str,el){
 try{await navigator.clipboard.writeText(str);notice('Copied to clipboard')}catch{getSelection().selectAllChildren(el);notice('Text selected. Use your keyboard to copy it.')}
}
function copyText(){return copyValue($('sampleCode').innerText,$('sampleCode'))}
function editText(){
 const a=$('sampleCode'),editing=!a.isContentEditable;a.setAttribute('contenteditable',editing?'plaintext-only':'false');
 if(editing&&!a.isContentEditable)a.contentEditable='true';
 const b=a.previousElementSibling.querySelector('[aria-label="Edit sample"],[aria-label="Finish editing"]');
 b.setAttribute('aria-label',editing?'Finish editing':'Edit sample');b.innerHTML=icon(editing?'check':'edit');
 if(editing)a.focus();else logFor(detail).code=a.innerText
}
function expandCode(){
 const m=$('modal');m.innerHTML='<div class=row><h2 id="modalHeading">Source code</h2>'+btn('close','Close code','modal.close()')+'</div><pre></pre>';
 m.querySelector('pre').textContent=$('sampleCode').innerText;m.showModal()
}

let pendingDecision=null;
function ignore(i){askDecision(i,2)}
function askDecision(i,k){
 const m=$('modal');if(!r||m.open||i<0||i>=r.n)return;
 hideToast();hideTip();dismiss();const a=spec(i);
 const words=['Confirm','Reject','Ignore'],current=statusFor(i);
 const description=[
 'This marks the finding as a true positive. The decision will appear in Decisions.',
 'This marks the finding as a false positive. The decision will appear in Decisions.',
 'This finding will be ignored in future scans. Its previous review history will remain available.'
 ];
 pendingDecision={report:r,i,k,origin:document.activeElement};
 m.innerHTML=`<form id="reviewDecision" class="decisionForm">
 <div class="row"><h2 id="modalHeading">${k===2?'Ignore in future scans?':words[k]+' vulnerability?'}</h2><button class="icon" type="button" aria-label="Close dialog" onclick="modal.close()">${icon('close')}</button></div>
 <div class="decisionSubject"><b>#${a.number} · ${escapeText(a.short)}</b><span>Report #${r.id} · ${a.module} · main</span></div>
 <div class="decisionChange">${current===['Confirmed','Rejected','Ignored'][k]?'Current decision · '+statePill(current):statePill(current)+icon('next')+statePill(['Confirmed','Rejected','Ignored'][k])}</div>
 <p id="decisionHelp">${description[k]}</p>
 <label for="reason">Review note <small>Optional</small></label>
 <textarea id="reason" maxlength="800" rows="2" placeholder="${k===1?'Why is this a false positive?':k===0?'What evidence supports this decision?':'Why should this be ignored?'}"></textarea>
 <div class="buttons"><button type="submit" class="solid">${words[k]}</button><button type="button" autofocus onclick="modal.close()">Cancel</button></div></form>`;
 m.setAttribute('aria-describedby','decisionHelp');
 $('reviewDecision').onsubmit=e=>{
   e.preventDefault();const p=pendingDecision;if(!p||p.report!==r||!m.open)return;
   const note=$('reason').value.trim();pendingDecision=null;m.close();record(i,k,note);restoreReviewFocus(p)
 };
 m.showModal()
}
function restoreReviewFocus(p){
 const label=['Confirm vulnerability','Reject vulnerability','Ignore in future scans'][p.k];
 const scope=detail>=0?document.querySelector('.detailHeading'):$('issue'+p.i);
 if(tab===6&&detail===p.i&&p.k<2&&$('block')?.querySelector('.reviewButtons')){
   $('block').querySelectorAll('.reviewButtons button')[p.k].focus({preventScroll:true});return
 }
 if(scope){
   const b=scope.querySelector('[aria-label="'+label+'"]');
   (p.origin?.isConnected&&p.origin!==document.body?p.origin:b||scope.querySelector('button'))?.focus({preventScroll:true})
 }
}
$('modal').setAttribute('aria-labelledby','modalHeading');
$('modal').addEventListener('close',()=>{
 if($('modal').open)return;
 $('modal').removeAttribute('aria-describedby');hideTip();
 const p=pendingDecision;pendingDecision=null;if(p&&p.report===r)restoreReviewFocus(p)
});
function record(i,k,note=''){
 if(!r||i<0||i>=r.n)return;
 const name=['Confirmed','Rejected','Ignored'][k],when=nowLabel();
 const log=logFor(i);
 log.events.unshift([name,'You',when,note||['Marked as a true positive.','Marked as a false positive.','Ignored for future scans.'][k]]);
 if(note)log.messages.push(['You','YO',when,note]);
 r.dec[i]=name;
 if(detail===i){
  document.querySelector('.detailHeading').outerHTML=decisionHeader(i);
  refreshCounts();fitTabs();
  if([0,2,5,6].includes(tab)){const box=$('block'),y=box.scrollTop;renderContent();box.scrollTop=tab===2||tab===6?0:y}
 }else if($('issue'+i)){
   const box=$('items'),y=box.scrollTop;
   $('issue'+i).innerHTML=line(i)+(expanded===i?params(i):'');box.scrollTop=y;
 }
 notice(k===2?'#'+spec(i).number+' · Ignored in future scans':'#'+spec(i).number+' · '+name+' · Saved in Decisions')
}
/* One hint layer, including controls in dialogs and dynamically rendered rows. */
const tip=document.createElement('div');
tip.id='actionHint';tip.role='tooltip';tip.hidden=true;
let overButton=null,tipTimer=null,heldButton=null,touchX=0,touchY=0;
function hideTip(){
 clearTimeout(tipTimer);tip.hidden=true;
 if(overButton?.getAttribute('aria-describedby')===tip.id)overButton.removeAttribute('aria-describedby');
 overButton=null
}
function hintFor(b){
 if(!b)return '';
 return b.dataset.tip||b.getAttribute('aria-label')||b.getAttribute('title')||''
}
function showTip(b,delay=240){
 if(!b||b.disabled||!hintFor(b)||b===document.querySelector('.tabs .on'))return;
 hideTip();overButton=b;
 tipTimer=setTimeout(()=>{
   if(!b.isConnected||!b.getClientRects().length||b!==overButton)return hideTip();
   const box=b.getBoundingClientRect();
   const dialog=b.closest('dialog[open]');
   if($('modal').open&&!dialog)return hideTip();
   (dialog||document.body).append(tip);
   tip.textContent=hintFor(b);tip.hidden=false;b.setAttribute('aria-describedby',tip.id);
   const cx=box.left+box.width/2,w=tip.offsetWidth,h=tip.offsetHeight;
   const x=Math.max(8,Math.min(innerWidth-w-8,cx-w/2)),above=box.top>h+14;
   tip.style.left=x+'px';tip.style.top=Math.max(6,above?box.top-h-8:box.bottom+8)+'px';
   tip.style.setProperty('--pin',Math.min(w-12,Math.max(12,cx-x))+'px');tip.classList.toggle('below',!above)
 },delay)
}
function hintTarget(e){return e.target.closest?.('button.icon,[data-tip],#collapse,.slim nav button,#moreTabs+.select')}
document.addEventListener('pointerover',e=>{
 if(e.pointerType==='touch')return;
 const b=hintTarget(e);
 if(b&&b!==overButton&&!b.contains(e.relatedTarget))showTip(b)
});
document.addEventListener('pointerout',e=>{if(overButton&&overButton.contains(e.target)&&!overButton.contains(e.relatedTarget))hideTip()});
document.addEventListener('focusin',e=>{const b=hintTarget(e);if(b?.matches(':focus-visible'))showTip(b,100)});
document.addEventListener('focusout',hideTip);
document.addEventListener('pointerdown',e=>{
 hideTip();heldButton=null;
 if(e.pointerType==='touch'){
  const b=hintTarget(e);if(b){touchX=e.clientX;touchY=e.clientY;showTip(b,490)}
 }
},true);
document.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&Math.hypot(e.clientX-touchX,e.clientY-touchY)>10)hideTip()},{passive:true});
document.addEventListener('pointerup',e=>{
 if(e.pointerType!=='touch')return;
 if(overButton&&!tip.hidden){heldButton=overButton;tipTimer=setTimeout(hideTip,1450)}
 else hideTip()
},true);
document.addEventListener('click',e=>{
 if(heldButton&&heldButton.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();heldButton=null}
 else hideTip()
},true);
document.addEventListener('pointercancel',hideTip);
document.addEventListener('scroll',hideTip,true);
window.addEventListener('blur',hideTip);window.addEventListener('resize',hideTip);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!tip.hidden&&!$('modal').open&&!menu)e.preventDefault();hideTip()}},true);
