(() => {
  const article = document.querySelector('.remate-case .case-study');
  const dialog = document.querySelector('.remate-dialog');
  if (!article || !dialog || typeof dialog.showModal !== 'function') return;
  const preview = dialog.querySelector('img');
  const close = dialog.querySelector('button');
  let trigger;

  article.addEventListener('click', (event) => {
    const link = event.target.closest('.remate-zoom');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = link;
    preview.alt = link.querySelector('img').alt;
    preview.src = link.href;
    dialog.showModal();
    close.focus();
  });

  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    preview.removeAttribute('src');
    if (trigger) trigger.focus({preventScroll: true});
  });
})();
