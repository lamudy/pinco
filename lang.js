// English or Thai: the page holds both; the buttons (or a Thai browser, the first time) pick one, and it is remembered.
(() => {
  const pick = (l) => {
    document.documentElement.lang = l;
    for (const el of document.querySelectorAll('[data-l]')) el.hidden = el.dataset.l !== l;
    for (const b of document.querySelectorAll('.lang button')) b.setAttribute('aria-pressed', String(b.dataset.pick === l));
    try { localStorage.setItem('pinco-lang', l); } catch { /* private window */ }
  };
  let first = 'en';
  try { first = localStorage.getItem('pinco-lang') || (navigator.language.startsWith('th') ? 'th' : 'en'); } catch { /* keep English */ }
  for (const b of document.querySelectorAll('.lang button')) b.addEventListener('click', () => pick(b.dataset.pick));
  pick(first);
})();
