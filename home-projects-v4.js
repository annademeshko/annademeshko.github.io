/* Keep the interactive covers on the original project links. */
(() => {
 const work=document.querySelector('#cases-panel[data-projects="columns"]');
 if (!work) return;
 const dock=document.querySelector('.intro > .contact-dock-anchor');
 if(dock && 'IntersectionObserver' in window){
   const observer=new IntersectionObserver(([entry])=>{
     dock.classList.toggle('by-projects',entry.isIntersecting);
   });
   observer.observe(work);
 }
 work.querySelectorAll(".case-card").forEach(card=>{
 const image=card.querySelector(".split-visual");
 const v=card.querySelector('video');if(v){
   v.removeAttribute('autoplay');v.pause();
   const still=document.createElement('img');still.className='split-poster';still.alt='';still.setAttribute('aria-hidden','true');
   const sync=()=>{if(v.poster&&still.src!==v.poster)still.src=v.poster;};
   sync();new MutationObserver(sync).observe(v,{attributes:true,attributeFilter:['poster']});image.append(still);
}
 if(image)image.querySelectorAll('.portfolio-beam').forEach(b=>{if(b.parentElement!==image)b.remove()});

 });
 const split=work.querySelector('.case-cover--split');
 if(split){
   const stage=split.closest('.split-visual'),motion=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
   let next=0,pixel=0;
   function reset(){cancelAnimationFrame(next);next=0;split.style.removeProperty('--split')}
   stage.addEventListener('pointermove',ev=>{
     if(!motion.matches||ev.pointerType!=='mouse')return;
     pixel=ev.clientX;
     if(!next)next=requestAnimationFrame(()=>{
       const rect=split.getBoundingClientRect();
       const position=Math.max(24,Math.min(76,(pixel-rect.left)/rect.width*100));
       split.style.setProperty('--split',position.toFixed(2)+'%');next=0;
     })
   });
   stage.addEventListener('pointerleave',reset);
   motion.addEventListener('change',reset);
 }
})();
