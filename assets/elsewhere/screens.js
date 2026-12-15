(() => {
  const box = document.querySelector('#zoom');
  const pages = ["screens0", "screens1", "screens2", "screenp0", "screens4", "screens5", "screenp1", "screens7", "screenp2", "screens9", "screens10", "screens11", "screens12", "screens13", "screens14", "screens15"];
  const captions = Array.from(document.querySelectorAll('.elsewhere-case .cell'), link => link.getAttribute('aria-label').split(' · ')[1]);
  const $ = id => box.querySelector(id);
  let current = 0;
  function show(index) {
    current = (index + pages.length) % pages.length;
    $('#detail').setAttribute('href', '#' + pages[current]);
    $('#counter').textContent = String(current+1).padStart(2,'0') + ' / ' + pages.length;
    $('#chapter').textContent = captions[current];
    if (!box.open) box.showModal();
  }
  document.querySelectorAll('.elsewhere-case [data-i]').forEach(item => {
    item.addEventListener('click', event => {event.preventDefault(); show(Number(item.dataset.i))});
  });
  $('#prev').onclick = () => show(current - 1);
  $('#next').onclick = () => show(current + 1);
  $('.cancel').onclick = () => box.close();
  box.addEventListener('click', event => {if (event.target === box) box.close()});
  box.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  let start;
  box.addEventListener('touchstart', event => { start = event.touches.length === 1 ? event.touches[0] : null }, {passive:true});
  box.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0], dx = end.clientX-start.clientX, dy = end.clientY-start.clientY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
    start = null;
  }, {passive:true});
})();
