/* Reveal the three full screens together as the cover enters view. */
(() => {
  const trio=document.querySelector('.elsewhere-frame .ew-trio');
  if(!trio || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer=new IntersectionObserver(([entry])=>{
    if(entry.intersectionRatio>=.18){
      trio.classList.add('enter');
      observer.disconnect();
    }
  },{threshold:.18});
  observer.observe(trio);
})();
