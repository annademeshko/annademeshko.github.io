(() => {
  const date = new Date();
  const day = date.getMonth() === 11 && date.getDate() === 10;
  const key = 'anna-birthday-' + date.getFullYear();
  if (!day) return;
  try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key,'1'); } catch {}
  const play = () => {
    if (document.getElementById('birthday-easter-egg')) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const light = ['light','pink'].includes(document.documentElement.dataset.theme);
    const overlay = document.createElement('div');
    overlay.id='birthday-easter-egg';
    overlay.setAttribute('aria-hidden','true');
    if(light)overlay.classList.add('birthday-light');
    const style=document.createElement('style');
    style.textContent=`
      @font-face{font-family:BirthdayGaramond;src:url('/assets/fonts/eb-garamond-variable.ttf') format('truetype');font-style:normal;font-weight:400 800;font-display:swap}
      @font-face{font-family:BirthdayGaramond;src:url('/assets/fonts/eb-garamond-italic-variable.ttf') format('truetype');font-style:italic;font-weight:400 800;font-display:swap}
      #birthday-easter-egg{--ink:#fff8f8;--accent:#ffafd2;position:fixed;inset:0;z-index:2147483600;pointer-events:none;display:grid;place-items:center;overflow:hidden;isolation:isolate;opacity:0;transition:opacity 460ms cubic-bezier(.22,.61,.36,1)}
      #birthday-easter-egg.birthday-light{--ink:#fff8f8;--accent:#ffafd2}
      #birthday-easter-egg.birthday-visible{opacity:1;transition-duration:300ms}
      #birthday-easter-egg .birthday-halo{position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 50%,rgba(12,7,13,.98),rgba(16,8,17,.95) 24%,rgba(18,9,20,.78) 44%,rgba(10,8,14,.42) 75%,rgba(10,8,14,.18) 100%)}
      #birthday-easter-egg.birthday-light .birthday-halo{background:radial-gradient(ellipse at 50% 50%,rgba(24,12,23,.97),rgba(30,15,28,.93) 24%,rgba(35,19,32,.75) 44%,rgba(30,17,29,.35) 75%,rgba(30,17,29,.12) 100%)}
      #birthday-easter-egg .birthday-copy{position:relative;width:min(94vw,1400px);padding:24px 12px 36px;text-align:center;color:var(--ink);font-family:BirthdayGaramond,'EB Garamond',Georgia,serif;font-weight:500;display:flex;flex-direction:column;align-items:center;transform:translateY(-8px) scale(1.015);opacity:0;transition:opacity 440ms ease,transform 460ms cubic-bezier(.22,.61,.36,1);user-select:none;text-shadow:0 2px 26px rgba(0,0,0,.2)}
      #birthday-easter-egg.birthday-light .birthday-copy{text-shadow:none}
      #birthday-easter-egg.birthday-entering .birthday-copy{transform:translateY(12px) scale(.98);transition:none}
      #birthday-easter-egg.birthday-visible .birthday-copy{transform:translateY(0) scale(1);opacity:1;transition:opacity 320ms ease,transform 540ms cubic-bezier(.16,1,.3,1)}
      #birthday-easter-egg .birthday-halo{opacity:1;transition:opacity 1050ms cubic-bezier(.37,0,.22,1)}
      #birthday-easter-egg .birthday-copy{filter:blur(0px)}
      #birthday-easter-egg.birthday-dissolving .birthday-copy{opacity:0;filter:blur(13px);transform:translateY(-3px) scale(1.007);transition:opacity 900ms cubic-bezier(.36,0,.25,1),filter 900ms cubic-bezier(.4,0,.25,1),transform 900ms ease-out}
      #birthday-easter-egg.birthday-dissolving .birthday-halo{opacity:0}
      #birthday-easter-egg.birthday-dissolving .birthday-confetti{opacity:0;transition:opacity 900ms ease-out}
      @media(prefers-reduced-motion:reduce){#birthday-easter-egg.birthday-dissolving .birthday-copy{filter:none;transform:none;transition:none!important}#birthday-easter-egg .birthday-halo,#birthday-easter-egg .birthday-confetti{transition:none!important}}
      #birthday-easter-egg .birthday-line{font-size:clamp(54px,8.3vw,132px);line-height:1;letter-spacing:-.058em;white-space:nowrap}
      #birthday-easter-egg .birthday-word{font-style:italic;font-weight:500;color:var(--accent);padding-inline:.025em}
      #birthday-easter-egg .birthday-outro{font-size:clamp(34px,4.35vw,68px);font-style:italic;line-height:1.04;letter-spacing:-.038em;margin-top:8px;color:var(--ink)}
      #birthday-easter-egg .birthday-confetti{position:absolute;inset:0;width:100%;height:100%}
      @media(max-width:600px){#birthday-easter-egg .birthday-copy{padding:18px 4px 28px}#birthday-easter-egg .birthday-line{font-size:clamp(41px,10.4vw,70px)}#birthday-easter-egg .birthday-outro{font-size:clamp(29px,7vw,41px);margin-top:5px}#birthday-easter-egg .birthday-halo{background:radial-gradient(ellipse at center,rgba(12,7,13,.98),rgba(16,8,17,.95) 30%,rgba(18,9,20,.75) 62%,rgba(10,8,14,.24) 100%)}#birthday-easter-egg.birthday-light .birthday-halo{background:radial-gradient(ellipse at center,rgba(24,12,23,.98),rgba(30,15,28,.94) 30%,rgba(35,19,32,.74) 62%,rgba(30,17,29,.20) 100%)}}
      @media(prefers-reduced-motion:reduce){#birthday-easter-egg,#birthday-easter-egg .birthday-copy{transition:none!important;transform:none!important}}
    `;
    const halo=document.createElement('div');halo.className='birthday-halo';
    const copy=document.createElement('div');copy.className='birthday-copy';
    copy.innerHTML='<div class="birthday-line">It’s my <span class="birthday-word">birthday,</span></div><div class="birthday-outro">by the way.</div>';
    overlay.classList.add('birthday-entering');
    overlay.append(style,halo,copy);document.body.append(overlay);
    let closing=false,autoDismiss;
    const types=['wheel','touchmove','scroll','keydown'];
    const dismiss=()=>{
      if(closing)return;closing=true;clearTimeout(autoDismiss);
      types.forEach(type=>window.removeEventListener(type,onInput,true));
      overlay.classList.add('birthday-dissolving');
      setTimeout(()=>overlay.remove(),reduce?0:1100);
    };
    function onInput(e){
      if(e.type==='keydown'){
        if(!['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ','Spacebar'].includes(e.key))return;
        if(e.target instanceof Element&&e.target.closest('input,textarea,select,button,[contenteditable="true"]'))return;
      }
      if(e.type==='wheel'&&!e.deltaY&&!e.deltaX)return;
      if(e.type==='touchmove'&&e.touches.length!==1)return;
      dismiss();
    }
    types.forEach(type=>window.addEventListener(type,onInput,{capture:true,passive:true}));
    requestAnimationFrame(()=>requestAnimationFrame(()=>{if(closing)return;overlay.classList.remove('birthday-entering');overlay.classList.add('birthday-visible');autoDismiss=setTimeout(dismiss,2300);}));
    if(reduce)return;
    const canvas=document.createElement('canvas');canvas.className='birthday-confetti';overlay.append(canvas);
    const ctx = canvas.getContext('2d'); if(!ctx){canvas.remove();return;}
    const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.ceil(w*dpr);canvas.height=Math.ceil(h*dpr);ctx.scale(dpr,dpr);
    const rand=(a,b)=>a+Math.random()*(b-a);
    const colors=['#E92E8C','#FF72B8','#F8DAE9','#FCFAF6','#BFC6D3','#E4E6EB'];
    const particles=Array.from({length:w<600?150:285},(_,i)=>{
      const side=i%2?1:-1;const top=i%6===0;return{x:top?rand(w*.05,w*.95):side===1?w+12:-12,y:top?rand(-h*.24,-12):rand(h*.35,h*.83),vx:top?rand(-w*.16,w*.16):-side*rand(w*.23,w*.86),vy:top?rand(h*.04,h*.18):rand(-h*.75,-h*.16),g:h*rand(.56,.86),angle:rand(0,6.28),spin:rand(-9,9),flip:rand(3,10),phase:rand(0,6.28),size:rand(4,w<600?10:15),delay:rand(0,.15),color:colors[i%colors.length],shape:i%5===0?'circle':i%7===0?'ribbon':'foil'}});
    const start=performance.now(),duration=2.3;
    function draw(time){
      if(!overlay.isConnected){canvas.remove();return;}
      const t=(time-start)/1000;ctx.clearRect(0,0,w,h);
      for(const p of particles){const dt=t-p.delay;if(dt<0)continue;const drag=(1-Math.exp(-.95*dt))/.95;
        const x=p.x+p.vx*drag+Math.sin(dt*4+p.phase)*10*dt,y=p.y+p.vy*drag+.5*p.g*dt*dt;
        const alpha=Math.max(0,Math.min(1,(duration-t)/.52));ctx.save();ctx.translate(x,y);ctx.rotate(p.angle+p.spin*dt);ctx.scale(Math.cos(p.phase+dt*p.flip)*.83+.17,1);ctx.globalAlpha=alpha;ctx.fillStyle=p.color;
        if(p.shape==='circle'){ctx.beginPath();ctx.arc(0,0,p.size*.38,0,Math.PI*2);ctx.fill();}
        else if(p.shape==='ribbon'){ctx.fillRect(-p.size*.28,-p.size*.85,p.size*.56,p.size*1.7);}
        else ctx.fillRect(-p.size*.5,-p.size*.33,p.size,p.size*.66);
        ctx.restore();
      } if(t<duration&&overlay.isConnected)requestAnimationFrame(draw);else canvas.remove();
    } requestAnimationFrame(draw);setTimeout(()=>canvas.remove(),2500);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(play,320),{once:true});else setTimeout(play,320);
})();