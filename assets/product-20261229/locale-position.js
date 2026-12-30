// The last nav link is not necessarily the part of the page still in view.
(() => {
  const link = document.querySelector('a.locale');
  if (!link) return;
  const root = document.documentElement;
  const key = 'portfolio.localePosition.v1';
  const all = selector => Array.from(document.querySelectorAll(selector));

  // Each selector has the same reading order in both languages. Keep article
  // paragraphs local to their chapter so a longer translation cannot shift IDs.
  const blocks = [
    '.helloY', '#projects .piece', '#concepts .shelf', '.cascade .print',
    '.caseStart', '.brief', '.leadart', '.overview > div', '.chapter',
    '.next', '.bioStart', '.story > p', '.bioBlock', '.experience > div',
    '.paper h3', '.paper section', '#contact'
  ];
  const parts = ['.prose > p', '.prose > details', '.demo', '.kit', '.modes', '.mobile-gallery', '.lab'];
  const options = '#content button:is([data-load],[data-before],[data-mode],[data-spec],[data-density],[data-layout],[data-state],[data-day],[data-sev])';

  function position() {
    const page = root.dataset.page;
    const y = Math.max(0, scrollY);
    const hash = page === 'home' ? '' : '#' + page;
    const mark = {page, hash, y};
    // The language switch is in the masthead. Returning to it must also
    // leave an old #projects or #track/system destination behind.
    if (y < document.querySelector('#top').offsetHeight) return mark;
    if (root.scrollHeight - innerHeight - y <= 2) {
      return {...mark, end:true, hash:hash + (hash ? '/contact' : '#contact')};
    }
    const line = Math.min(120, innerHeight * 0.18);
    let distance = Infinity;
    function inspect(nodes, group, chapter) {
      nodes.forEach((node, index) => {
        const rect = node.getBoundingClientRect();
        if (!rect.height || rect.bottom < 0 || rect.top >= innerHeight) return;
        const delta = Math.abs(rect.top - line);
        if (delta + 2 >= distance) return;
        distance = delta;
        const section = node.closest('.chapter');
        const home = node.closest('#concepts, #projects');
        mark.hash = section ? hash + '/' + section.id : home ? '#' + home.id : hash;
        mark.anchor = {chapter, group, index, top:rect.top};
      });
    }
    blocks.forEach((s, i) => inspect(all(s), i));
    for (const chapter of all('.chapter')) {
      const rect = chapter.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top >= innerHeight) continue;
      parts.forEach((s, i) => inspect(Array.from(chapter.querySelectorAll(s)), i, chapter.id));
    }
    return mark;
  }

  function capture() {
    return {
      ...position(),
      dark:root.dataset.theme === 'dark',
      brief:document.querySelector('.brief')?.hidden === false,
      expanded:all('#content details').map(n => n.open),
      choices:all(options).map(n => n.getAttribute('aria-pressed') === 'true'),
      ratings:all('.moods input').map(n => n.value)
    };
  }

  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!root.dataset.page) return;
    const target = new URL(link.href);
    const state = capture();
    target.hash = state.hash;
    try {
      sessionStorage.setItem(key, JSON.stringify({target:target.href, time:Date.now(), state}));
    } catch { /* The visible section still travels in the URL. */ }
    event.preventDefault();
    location.assign(target.href);
  });

  // One transfer per tab. Ordinary visits and shared deep links keep their
  // normal routing, even when opened immediately after changing language.
  let saved;
  try {
    saved = JSON.parse(sessionStorage.getItem(key));
    sessionStorage.removeItem(key);
  } catch { return; }
  if (!saved || saved.target !== location.href || Date.now() - saved.time > 60000) return;
  const state = saved.state;

  // Let the existing router render the right page without scrolling to an
  // anchor first. Reattach the readable fragment without a new history entry.
  const arrival = location.href;
  const base = new URL(arrival);
  base.hash = state.page === 'home' ? '' : state.page;
  if (base.href !== arrival) history.replaceState(history.state, '', base);
  document.addEventListener('DOMContentLoaded', () => {
    if (root.dataset.page !== state.page || location.href !== base.href) return;
    if (state.dark && root.dataset.theme !== 'dark') document.getElementById('theme')?.click();
    if (state.brief) document.querySelector('.short')?.click();
    all('#content details').forEach((n, i) => { if (state.expanded[i]) n.open = true; });
    all(options).forEach((b, i) => {
      if (state.choices[i] && b.getAttribute('aria-pressed') !== 'true') b.click();
    });
    all('.moods input').forEach((n, i) => {
      if (state.ratings[i] == null) return;
      n.value = state.ratings[i];
      n.dispatchEvent(new Event('input', {bubbles:true}));
    });

    const a = state.anchor;
    const chapter = a?.chapter && document.getElementById(a.chapter);
    const item = a && (chapter ? chapter.querySelectorAll(parts[a.group]) : all(blocks[a.group]))[a.index];
    const hidden = item?.closest('.waiting');
    if (hidden) {
      // A section animating in is offset by 18px. Measure its final position.
      hidden.style.transition = 'none';
      hidden.classList.remove('waiting');
      hidden.getBoundingClientRect();
      hidden.style.removeProperty('transition');
    }
    const events = new AbortController();
    const previousAnchor = root.style.overflowAnchor;
    root.style.overflowAnchor = 'none';
    const finish = () => {
      if (events.signal.aborted) return;
      events.abort();
      root.style.overflowAnchor = previousAnchor;
      if (location.href === base.href && arrival !== base.href) history.replaceState(history.state, '', arrival);
    };
    function place() {
      if (events.signal.aborted) return;
      if (location.href !== base.href || root.dataset.page !== state.page) return finish();
      const top = state.end ? root.scrollHeight :
        item ? scrollY + item.getBoundingClientRect().top - a.top : state.y;
      window.scrollTo({top, behavior:'instant'});
    }
    // A delayed font must not pull the reader back after they start scrolling.
    for (const name of ['wheel','touchstart','pointerdown','keydown','hashchange','pagehide']) {
      window.addEventListener(name, finish, {passive:true, signal:events.signal});
    }
    place();
    requestAnimationFrame(place);
    // Embedded demos load independently and must never reset a later scroll.
    document.fonts.ready.then(() => requestAnimationFrame(() => { place(); finish(); }));
  }, {once:true});
})();
