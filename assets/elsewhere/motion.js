/* Elsewhere. A finite, replayable sequence, built from the same artwork as the gallery. */
(() => {
  const frame = document.querySelector('.elsewhere-frame, .elsewhere-case .cover');
  if (!frame || !window.IntersectionObserver || !Element.prototype.animate) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const home = frame.classList.contains('elsewhere-frame');
  const ru = document.documentElement.lang === 'ru';
  const ns = 'http://www.w3.org/2000/svg';
  const element = (tag, attrs = {}) => {
    const node = document.createElementNS(ns,tag);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    return node;
  };
  // Keep the original SVG coordinates on children. Motion uses a fresh parent.
  function group(nodes) {
    const layer = element('g');
    nodes[0].before(layer);
    layer.append(...nodes);
    return layer;
  }
  const ease = 'cubic-bezier(.22,.8,.23,1)';
  const smooth = 'cubic-bezier(.48,0,.18,1)';
  const spring = 'cubic-bezier(.17,.85,.25,1.22)';
  const pose = (x=0,y=0,s=1,a=0) => 'translate('+x+'px,'+y+'px) rotate('+a+'deg) scale('+s+')';
  const reset = pose();
  function center(node,origin='50% 50%') {
    node.style.transformBox='fill-box';
    node.style.transformOrigin=origin;
    return node;
  }
  const art = home ? frame.querySelector('.elsewhere-poster') : frame.querySelector('svg');
  const box = document.querySelector('#zoom');
  const range = (arr,a,b) => arr.slice(a,b+1);
  function button() {
    const el = document.createElement('button');
    el.className='ew-play';
    el.type='button';
    el.innerHTML = '<svg aria-hidden="true" viewBox="0 0 32 32"><circle class="ew-length" cx="16" cy="16" r="15" transform="rotate(-90 16 16)" stroke-dasharray="94.25"/><g stroke="currentColor" stroke-width="2.8" stroke-linecap="round" fill="none" class="ew-pause"><path d="M13.45 11.6v8.8m5.1-8.8v8.8"/></g><path class="ew-resume" d="M12 10.8Q12 9.2 13.5 10.1L22 15.1Q23.4 16 22 16.9L13.5 21.9Q12 22.8 12 21.2Z" fill="currentColor"/><path class="ew-replay" d="M10 10v4h4m-3.85-.15a6.3 6.3 0 1 1-.2 4.1" stroke="currentColor" stroke-width="1.85" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    if (!home) frame.append(el);
    else {
      // The card itself is a link. Its transport control is a sibling, never a nested button.
      const card=frame.closest('a');
      const work=card.parentElement;
      if(getComputedStyle(work).position==='static') work.style.position='relative';
      work.append(el);
      function place() {
        const parent=el.offsetParent;
        if(!parent) return;
        let x=0,y=0;
        for(let node=frame;node && node!==parent;node=node.offsetParent) {
          x+=node.offsetLeft;y+=node.offsetTop;
        }
        const d=innerWidth<=640 ? 44 : 49;
        el.style.left=(x+frame.offsetWidth-d)+'px';
        el.style.top=(y+frame.offsetHeight-d)+'px';
      }
      el.style.bottom=el.style.right='auto';
      const size=new ResizeObserver(place);
      [frame,card,card.parentElement,document.body].forEach(t=>size.observe(t));
      window.addEventListener('resize',place,{passive:true});
      place();
    }
    return el;
  }

  // Snapshot before any gallery accents group the SVG primitives.
  const pristine=home ? null : art.cloneNode(true);
  const original=home ? null : document.querySelector('#screens4 .ew').cloneNode(true);
  async function cover() {
    let svg;
    if(home) {
      const file=await fetch(art.src,{credentials:'same-origin'});
      if (!file.ok) return;
      const doc=new DOMParser().parseFromString(await file.text(),'image/svg+xml');
      if(doc.documentElement.localName!=='svg') return;
      svg=document.importNode(doc.documentElement,true);
    } else {
      // The unchanged inline hero supplies <use> instances in the gallery and in the dialog.
      svg=pristine;
    }
    const host=document.createElement('span');
    host.className='ew-film';
    host.setAttribute('aria-hidden','true');
    const shadow=host.attachShadow({mode:'open'});
    const style=document.createElement('style');
    style.textContent=':host{font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;letter-spacing:normal;text-align:left}svg{display:block;width:100%;height:100%;color:#121416} :host([data-rest]) .ewbirds,:host([data-rest]) .ewriver{animation-play-state:paused}';
    shadow.append(style,svg);
    const device = [0,1,2].map(i=>svg.querySelector('#screenp'+i));
    const [left,main,right]=device.map(g=>Array.from(g.querySelector('.ew').children));
    const source=home ? svg.querySelector('#ew-on-time') : original;
    if(!source || left.length!==36 || main.length!==51 || right.length!==74) return;
    const early = i=>(home ? source.querySelector('[data-layer="'+i+'"]') : source.children[i]).cloneNode(true);
    const phones=device.map(g=>g.parentNode);
    svg.append(phones[1]);
    const actors=phones.map(g=>center(group([g])));
    const [l,c,r]=actors;
    actors.forEach(node=>node.classList.add('ew-handset'));
    style.textContent+=':host([data-settled]) .ew-handset{transition:transform .49s cubic-bezier(.18,.79,.19,1.23)}';
    const timeline=[];
    const total=8600;
    function track(node,frames,delay=0,duration=total,easing='linear') {
      timeline.push([node,frames,{delay,duration,endDelay:Math.max(0,total-delay-duration),easing,fill:'both'}]);
    }
    function steps(node,points) {
      track(node,points.map(([t,transform,opacity=1,easing=smooth])=>({offset:t/total,transform,opacity,easing})));
    }
    const zoom=home?1.1:1.04;
    const heroPos=pose(0,home?4:1,zoom);
    steps(c,[[0,pose(0,70,.88),1,ease],[880,pose(0,-7,1.008)],[1270,reset],[1740,reset],
      [2640,heroPos],[4750,heroPos],[5550,pose(-37,18,.941,-3)],[7010,pose(-37,18,.941,-3)],[7960,reset],[total,reset]]);
    [-1,1].forEach((side,i)=>{
      const closed=pose(-side*174,12,.90,side*7);
      const focus=i?pose(-16,-23,1.054,2.4):pose(30,8,.95,-3);
      steps(i?r:l,[[0,pose(-side*399,76,.8,side*11),.88],[65+i*100,pose(-side*399,76,.8,side*11),.88,ease],
        [965+i*105,pose(side*9,-3,1.006,side*1.6)],[1440,reset],[1740,reset],[2640,closed],[4750,closed],
        [5650,focus],[7000,focus],[7990,reset],[total,reset]]);
    });
    const glows=svg.querySelectorAll(':scope > ellipse');
    if(glows.length===2){
      steps(center(glows[0]),[[0,reset],[3000,pose(300,88,1.24)],[6300,pose(605,-125,1.08)],[total,reset]]);
      steps(center(glows[1]),[[0,reset],[3700,pose(-355,-28,1.03)],[6500,pose(-60,-330,1.28)],[total,reset]]);
    }
    // A little spring as the two listings separate.
    [11,12].forEach((index,i)=>{
      const tile=center(group([left[index]]));
      steps(tile,[[0,pose(i?-12:12,27,.88,i?6:-6)],[520+i*125,pose(i?-12:12,27,.88,i?6:-6),1,ease],
        [1010+i*125,pose(0,-5,1.025,i?1.4:-1.4)],[1540+i*90,reset],[total,reset]]);
    });
    const turn=center(group([main[2]]));
    steps(turn,[[0,pose(0,0,.68,-135),1,ease],[1060,reset],[2810,reset],[3830,pose(0,0,1,180)],[total,pose(0,0,1,180)]]);
    const sun=svg.querySelector('#city g[fill="#e92e8c"]');
    if(sun) Array.from(sun.children).forEach((strip,i)=>{
      track(center(strip),[{transform:'scaleX(.05) translateY(8px)',opacity:0},{transform:'scaleX(1)',opacity:1}],220+i*29,640,ease);
    });
    // The transfer goes from before the payment to after it. Swap only the layers that change.
    function swap(indices,time,dy) {
      const after=group(indices.map(i=>main[i]));
      const before=element('g');
      before.append(...indices.map(early));
      before.style.opacity=0;after.before(before);
      const t=dy===0?200:330;
      track(before,[{transform:reset,opacity:1},{transform:pose(0,-dy),opacity:0}],time,t*.76,'ease-in');
      track(after,[{transform:pose(0,dy),opacity:0},{transform:reset,opacity:1}],time+t*.57,t,ease);
    }
    swap([7],3080,8); swap([8],3080,30); swap([9],3110,8);
    swap([33,34],3150,0); swap([37,38,39],3140,11); swap([43],3270,0);
    // Keep the rent and transfer attached to their own dates as they trade places.
    [40,41].forEach((index,i)=>{
      const from=early(index), to=main[81-index];
      const a=element('g');
      a.style.opacity=0;to.before(a);a.append(from);
      const b=group([to]), dir=i?-1:1;
      track(a,[{transform:reset,opacity:1},{transform:pose(0,31*dir,.97),opacity:0}],3020,290,'ease-in');
      track(b,[{transform:pose(0,-26*dir),opacity:0},{transform:reset,opacity:1}],3300,360,ease);
    });
    const above=early(19);
    above.style.opacity=0;main[19].before(above);
    track(center(main[17],'50% 100%'),[{transform:'scaleY(1.36)'},{transform:'scaleY(1)'}],3010,420,smooth);
    track(center(above,'50% 100%'),[{transform:'scaleY(1)',opacity:1},{transform:'scaleY(0)',opacity:1}],3110,205,'ease-in');
    track(center(main[19],'50% 0%'),[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],3315,255,spring);
    const tag=center(group(range(main,31,32)));
    steps(tag,[[0,reset],[3170,reset],[3420,pose(0,-4,1.055)],[3800,reset],[total,reset]]);
    // A floating ticket makes the date change legible at thumbnail size.
    const ticket=element('g');
    ticket.innerHTML='<rect x="2" y="13" width="374" height="144" rx="46" fill="#192849" opacity=".19" filter="url(#amb)"/><rect x="0" y="0" width="374" height="144" rx="46" fill="#fff" stroke="#fff" stroke-width="2"/><circle cx="69" cy="72" r="44" fill="#dcd6ff"/><path d="M69 49v27m-12-11 12 12 12-12M50 79v4q0 8 8 8h22q8 0 8-8v-4" fill="none" stroke="#5436c8" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>';
    const label=(x,y,s,value,fill,weight)=>{
      const t=element('text',{x,y,fill,'font-size':s,'font-weight':weight,'letter-spacing':'-1.1'});
      t.textContent=value;ticket.append(t);return t;
    };
    label(133,65,46,ru?'+900 €':'+€900','#101315',650);
    label(134,109,32,ru?'7 апр.':'Apr 7','#626b76',500);
    const arrow=element('path',{d:'M226 98h29m-11-11 11 11-11 11',stroke:'#6448d8','stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round',fill:'none'});
    ticket.append(arrow);
    const newDate=label(270,109,32,ru?'9 апр.':'Apr 9','#5535db',650);
    const sticker=element('g',{transform: home ? 'translate(73 409) scale(1.20)' : 'translate(109 413) scale(1.13)'});
    ticket.style.opacity=0;sticker.append(ticket);svg.append(sticker);
    steps(center(ticket),[[0,pose(-103,85,.64,-15),0],[2000,pose(-103,85,.64,-15),0,ease],
      [2520,pose(0,3,1.038,-5.5)],[2890,pose(0,0,1,-4)],[3960,pose(2,-14,1,-4)],[4370,pose(4,-11,1,-4)],
      [4870,pose(110,25,.75,5),0],[total,pose(110,25,.75,5),0]]);
    track(arrow,[{transform:'translateX(-11px)',opacity:0},{transform:'translateX(0px)',opacity:1}],2600,340,ease);
    track(center(newDate),[{transform:pose(-12,0,.6),opacity:0},{transform:reset,opacity:1}],2740,390,spring);
    // Lift the actual deposit card beyond the screen mask, then put it back.
    const offset=element('g',{transform:'translate(13 12)'});
    phones[2].append(offset);
    const deposit=center(group(range(right,7,58)));
    const shadowRect=element('rect',{x:23,y:207,width:357,height:214,rx:25,fill:'#29156e',filter:'url(#amb)'});
    shadowRect.style.opacity=0;deposit.prepend(shadowRect);offset.append(deposit);
    steps(deposit,[[0,reset],[5220,reset],[5930,pose(-28,-26,home?1.36:1.25,-8)],
      [6430,pose(-23,-18,home?1.31:1.23,-6.5)],[6930,pose(-23,-23,home?1.31:1.23,-6.5)],[7560,reset],[total,reset]]);
    steps(shadowRect,[[0,reset,0],[5220,reset,0],[5920,reset,.42],[6930,reset,.42],[7560,reset,0],[total,reset,0]]);
    range(right,13,56).forEach((tick,i)=>{
      track(center(tick),[{transform:'scaleY(1)'},{transform:'scaleY(1.6)',offset:.42,fill:'#fff'},{transform:'scaleY(1)'}],5510+i*21,457,'ease-in-out');
    });
    const choice=center(group([right[61]]));
    steps(choice,[[0,reset],[6290,reset],[6620,pose(0,-4,1.035)],[7060,reset],[total,reset]]);

    frame.append(host);
    const control=button();
    track(control.querySelector('.ew-length'),[{strokeDashoffset:94.25},{strokeDashoffset:0}]);
    let playing=[], visible=false, phase='idle', returned=false;
    const middle=frame.querySelector('.hit.two');
    const syncLink=()=>{
      if (!middle) return;
      const time=playing[0]?.currentTime;
      const i=time!=null && time<3300 && phase!=='done' && !reduced.matches?4:6;
      const target=document.querySelector('.cell[data-i="'+i+'"]');
      middle.dataset.i=i;
      middle.setAttribute('href',i===4?'#screens4':'#screenp1');
      if (target) middle.setAttribute('aria-label',target.getAttribute('aria-label'));
    };
    if(middle) {
      middle.addEventListener('click',syncLink,true);
      middle.addEventListener('focus',syncLink);
    }
    function state(value) {
      phase=value;
      const key=value==='done'?'replay':value==='paused'?'play':'pause';
      const text=ru ? {pause:'Приостановить анимацию',play:'Продолжить анимацию',replay:'Повторить анимацию'} :
        {pause:'Pause animation',play:'Resume animation',replay:'Replay animation'};
      control.dataset.action=key;
      control.setAttribute('aria-label',text[key]+' · Elsewhere');
      control.title=text[key];
      host.toggleAttribute('data-rest',value!=='playing' && value!=='done');
      host.toggleAttribute('data-settled',value==='done');
      syncLink();
    }
    function clear() {
      playing.forEach(a=>a.cancel());
      playing=[];
      resetFocus();
    }
    function restart() {
      clear();returned=false;
      playing=timeline.map(([el,frames,options])=>el.animate(frames,options));
      if(middle) {
        const marker=main[8].animate([{},{}],3300);
        marker.onfinish=syncLink;
        playing.push(marker);
      }
      state('playing');
      playing[0].onfinish=()=>{
        // Static scene: remove the compositor's long-lived filled keyframes.
        if(phase!=='playing')return;
        state('done');
        clear();
      };
      host.style.visibility='visible';
      art.style.opacity='0';
    }
    function update() {
      if(reduced.matches) {
        clear();state('idle');art.style.opacity='';host.style.visibility='hidden';return;
      }
      const show=visible && !document.hidden && !box?.open;
      if (!show && phase==='playing') {
        playing.forEach(a=>{if(a.playState!=='finished')a.pause()});state('waiting');
      } else if(show && phase==='waiting') {
        playing.forEach(a=>{if(a.playState==='paused')a.play()});state('playing');
      } else if (show && (phase==='idle' || (phase==='done' && returned))) restart();
    }
    control.addEventListener('click',evt=>{
      evt.stopPropagation();evt.preventDefault();
      if (phase==='playing') {
        playing.forEach(a=>{if(a.playState!=='finished')a.pause()});state('paused');
      } else if(phase==='paused') {
        state('waiting');update();
      } else restart();
    });
    // After the story has played, each handset reacts independently to the cursor.
    let focused=-1;
    function resetFocus() {
      if(focused<0)return;
      actors[focused].style.transform='';
      focused=-1;
    }
    frame.addEventListener('pointermove',event=>{
      if(event.pointerType!=='mouse' || phase!=='done' || !visible || reduced.matches || box?.open)return;
      const b=frame.getBoundingClientRect();
      const x=(event.clientX-b.left)/b.width, y=(event.clientY-b.top)/b.height;
      const which=Math.min(2,Math.max(0,Math.floor(x*3)));
      if (event.target.closest('button') || x<.04 || x>.96 || y<.1 || y>.96) { resetFocus();return; }
      if(which===focused)return;
      resetFocus();
      focused=which;
      actors[which].style.transform=pose(0,(home||which!==1)?-23:-9,home||which!==1?1.034:1.012,(which-1)*2.65);
    },{passive:true});
    frame.addEventListener('pointerleave',resetFocus);
    host.style.visibility='hidden';
    state('idle');
    const threshold=Math.min(home ? .45 : .60, .75*innerHeight/Math.max(1,frame.clientHeight));
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting && entry.intersectionRatio>=threshold;
      if(!entry.isIntersecting && phase==='done') {resetFocus();returned=true;}
      if(phase==='done')host.toggleAttribute('data-rest',!visible);
      update();
    },{threshold:[0,threshold]}).observe(frame);
    document.addEventListener('visibilitychange',update);
    reduced.addEventListener('change',update);
    if(box) new MutationObserver(update).observe(box,{attributes:true,attributeFilter:['open']});
  }
  let prepared=false;
  function mount() {
    if(prepared || reduced.matches)return;
    prepared=true;
    cover().catch(error=>console.warn('Elsewhere artwork is in static mode.',error));
  }
  reduced.addEventListener('change',mount);
  const near=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){near.disconnect();mount();}
  },{rootMargin:'500px 0px'});
  near.observe(frame);

  if (home || !box) return;
  const cells=[...document.querySelectorAll('.elsewhere-case .cell')];
  const shots=['screens0','screens1','screens2','screenp0','screens4','screens5','screenp1','screens7',
    'screenp2','screens9','screens10','screens11','screens12','screens13','screens14','screens15'];
  // Short, local accents. Each element settles into its original drawn position.
  const scenes=new Map();
  function prepare(i) {
    const screen=document.getElementById(shots[i]);
    if(!screen)return ()=>{};
    const plane=screen.querySelector('.ew');
    const parts=Array.from(plane.children);
    const jobs=[];
    const block=(a,b=a)=>group(range(parts,a,b));
    function anim(el,frames,start=0,duration=510,easing=ease){
      jobs.push([el,frames,{delay:start,duration,easing,fill:'backwards'}]);
    }
    const lift=(el,start,dy=14,dx=0)=>anim(el,[{transform:pose(dx,dy),opacity:.48},{transform:reset,opacity:1}],start,550);
    const pop=(el,start,size=1.09)=>{
      anim(center(el),[{transform:'scale(.92)'},{transform:'scale('+size+')',offset:.47},{transform:'scale(1)'}],start,590,'ease-in-out');
    };
    const bar=(el,t,negative=false)=>anim(center(el,negative?'50% 0%':'50% 100%'),
      [{transform:'scaleY(.04)'},{transform:'scaleY(1)'}],t,520,ease);
    function spark(cx,cy){
      const rays=element('g',{'pointer-events':'none'});
      plane.append(rays);
      for(let k=0;k<7;k++){
        const angle=(k*45+45)*Math.PI/180;
        const x=Math.cos(angle), y=Math.sin(angle);
        const stroke=element('path',{d:'M'+(cx+x*14)+' '+(cy+y*14)+'l'+x*7+' '+y*7,
          stroke:['#5839d7','#dc3783','#12826d'][k%3],'stroke-width':3,'stroke-linecap':'round',opacity:0});
        rays.append(stroke);
        anim(stroke,[{transform:pose(-x*8,-y*8),opacity:0},{opacity:1,offset:.26},{transform:pose(x*18,y*18),opacity:0}],335+k*23,615,'ease-out');
      }
    }
    switch(i) {
      case 0:
        anim(center(block(3)),[{transform:pose(0,0,.7,-115)},{transform:reset}],0,800);
        lift(block(2),135,12,9);lift(block(25),310);lift(block(26),425);break;
      case 1:
        lift(block(12,16),100,12);
        anim(center(block(19)),[{transform:'rotate(-180deg)'},{transform:'rotate(0deg)'}],210,640);
        pop(parts[14],430,1.034);break;
      case 2:
        lift(block(8,20),0,20);lift(block(21,33),155,20);break;
      case 3:
        lift(block(11),0,14,-10);lift(block(12),130,14,10);lift(block(26),320,12);break;
      case 4: case 6:
        [13,15,17,19,21,23].forEach((j,k)=>bar(parts[j],k*79,i===6&&j===19));
        pop(block(31,33),365,1.1);lift(block(37,39),390,11);break;
      case 5:
        lift(block(10,64),0,48);
        pop(block(37,38),450,1.21);break;
      case 7:
        lift(block(8,18),0,18);lift(block(19,29),128,18);
        pop(block(13,14),310,1.09);pop(block(24,25),495,1.09);break;
      case 8:
        range(parts,13,56).forEach((el,k)=>anim(center(el),
          [{transform:'scaleY(1)'},{transform:'scaleY(1.54)',offset:.43,fill:'#fff'},{transform:'scaleY(1)'}],k*15,390,'ease-in-out'));
        pop(block(61),550,1.022);break;
      case 9:
        anim(center(block(8,17),'92% 100%'),[{transform:pose(0,25,.89),opacity:.42},{transform:reset,opacity:1}],0,580,spring);
        range(parts,10,16).forEach((text,k)=>lift(text,105+k*53,6));break;
      case 10:
        pop(block(6,9),0,1.057);
        anim(center(parts[8],'0% 66.667%'),[{transform:'rotate(-360deg)'},{transform:'rotate(0deg)'}],80,1390,smooth);
        lift(block(19),205,12);lift(block(20),350,12);break;
      case 11: case 15:
        pop(block(6,7),0,1.085);
        spark(167,139);
        [17,18,19].forEach((idx,k)=>lift(block(idx),160+k*115,10));
        pop(block(23),560,1.065);break;
      case 12:
        lift(block(10,33),0,46);pop(parts[18],320,1.035);lift(parts[27],520,11);break;
      case 13:
        [parts[14],parts[17],block(20,27)].forEach((el,k)=>bar(el,k*155));
        [15,18,28].forEach((idx,k)=>lift(parts[idx],150+k*155,18));pop(block(8,10),540,1.055);break;
      case 14:
        lift(block(15,36),0,46);lift(block(22,30),300,11);pop(parts[30],490,1.075);break;
    }
    let playing=[];
    const launch=delay=>{
      if(reduced.matches || document.hidden)return;
      playing.forEach(a=>a.cancel());
      playing=jobs.map(([el,frames,opts])=>el.animate(frames,{...opts,delay:opts.delay+delay}));
    };
    launch.cancel=()=>playing.forEach(a=>a.cancel());
    return launch;
  }
  function accent(i,delay=0){
    if(reduced.matches || !cells[i])return;
    if(!scenes.has(i))scenes.set(i,prepare(i));
    scenes.get(i)(delay);
  }
  const inView=new Set();
  const watcher=new IntersectionObserver(entries=>{
    let n=0;
    for(const entry of entries){
      const cell=entry.target;
      if(!entry.isIntersecting){inView.delete(cell);continue;}
      if(inView.has(cell) || box.open || entry.intersectionRatio<.32)continue;
      inView.add(cell);
      const i=Number(cell.dataset.i);
      if(!reduced.matches){
        const delay=n++*150;
        cell.animate([{transform:'translateY(17px)',opacity:.76},{transform:'translateY(0)',opacity:1}],
          {duration:540,delay,easing:ease,fill:'backwards'});
        accent(i,delay+110);
      }
    }
  },{threshold:[0,.32]});
  cells.forEach(cell=>watcher.observe(cell));
  let last=-1, transition;
  const large=box.querySelector(':scope > svg');
  const current=box.querySelector('#detail');
  function pageTurn(){
    if(!box.open){last=-1;return;}
    const i=shots.indexOf(current.getAttribute('href').slice(1));
    if(i===last || i===-1 || reduced.matches)return;
    const opening=last===-1;
    const sign=(i+shots.length-last)%shots.length===1 ? 1 : -1;
    transition?.cancel();
    transition=large.animate([{transform:opening?pose(0,20,.94):pose(28*sign,0,.985),opacity:.42},{transform:reset,opacity:1}],
      {duration:opening?375:295,easing:ease});
    box.querySelector('#chapter').animate([{transform:pose(0,4),opacity:.35},{transform:reset,opacity:1}],{duration:280,easing:ease});
    accent(i,80);
    last=i;
  }
  const gallery=new MutationObserver(pageTurn);
  gallery.observe(current,{attributes:true,attributeFilter:['href']});
  gallery.observe(box,{attributes:true,attributeFilter:['open']});
  reduced.addEventListener('change',()=>{
    if(!reduced.matches)return;
    transition?.cancel();
    scenes.forEach(scene=>scene.cancel?.());
  });
})();
