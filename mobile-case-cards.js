(() => {
  const phoneLayout = window.matchMedia('(max-width: 640px)');
  const cards = Array.from(document.querySelectorAll('.home-page .work .case-link'));
  // Remate's delivery status belongs with the project details in the phone layout.
  const remateCopy = document.documentElement.lang === 'ru'
    ? ['Организовать матч без переписки', 'Можно подобрать соперников по уровню, забронировать корт и разделить оплату.', 'Передано в разработку']
    : ['Organise a match without the group chat', 'Find players at your level, book a court and split the cost in one place.', 'Handed off to development'];
  const originalText = new WeakMap();
  function updateLayout() {
    for (const card of cards) {
      const info = card.querySelector(':scope > .split-info');
      const cover = card.querySelector(':scope > .split-visual');
      if (!info || !cover) continue;
      const intro = card.querySelector(':scope > .case-mobile-intro');
      if (phoneLayout.matches && !intro) {
        const name = info.querySelector('.split-top');
        const outcome = info.querySelector('.split-bottom');
        if (!name || !outcome) continue;
        const header = document.createElement('span');
        header.className = 'case-mobile-intro';
        if (card.getAttribute('aria-label') === 'remate') {
          const title = outcome.querySelector('.split-result');
          const summary = outcome.querySelector('.split-outcome');
          originalText.set(card, [title.textContent, summary.textContent]);
          title.textContent = remateCopy[0];
          summary.textContent = remateCopy[1];
          const status = document.createElement('span');
          status.className = 'split-meta case-mobile-status';
          status.textContent = remateCopy[2];
          info.append(status);
        }
        header.append(name, outcome);
        cover.before(header);
        cover.after(info);
        card.setAttribute('data-mobile-outcome', '');
      } else if (!phoneLayout.matches && intro) {
        if (originalText.has(card)) {
          const [title, summary] = originalText.get(card);
          intro.querySelector('.split-result').textContent = title;
          intro.querySelector('.split-outcome').textContent = summary;
          info.querySelector('.case-mobile-status').remove();
          originalText.delete(card);
        }
        info.prepend(intro.querySelector('.split-top'));
        info.append(intro.querySelector('.split-bottom'));
        card.insertBefore(info, cover);
        intro.remove();
        card.removeAttribute('data-mobile-outcome');
      }
    }
  }
  updateLayout();
  phoneLayout.addEventListener('change', updateLayout);
})();
