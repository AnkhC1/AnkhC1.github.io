// Project grid filter tabs. Each card has data-category; each button has data-filter.
(function () {
  const buttons = document.querySelectorAll('.filters button');
  const cards = document.querySelectorAll('.grid .card');
  const empty = document.querySelector('.empty');
  if (!buttons.length) return;

  function apply(filter) {
    let shown = 0;
    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.hidden = !match;
      if (match) shown++;
    });
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    if (empty) empty.hidden = shown > 0;
  }

  buttons.forEach((b) => b.addEventListener('click', () => {
    apply(b.dataset.filter);
    history.replaceState(null, '', b.dataset.filter === 'all' ? location.pathname : '#' + b.dataset.filter);
  }));

  // Allow linking straight to a category, e.g. index.html#personal
  const fromHash = location.hash.slice(1);
  const valid = Array.from(buttons).some((b) => b.dataset.filter === fromHash);
  apply(valid ? fromHash : 'all');
})();
