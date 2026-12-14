document.addEventListener('DOMContentLoaded', () => {
  const phone = window.matchMedia('(max-width: 640px)');
  const search = document.getElementById('article-search');
  const originalPlaceholder = search.placeholder;
  const grid = document.getElementById('article-grid');
  const adaptActions = () => {
    grid.querySelectorAll('.article-actions').forEach(actions => {
      const image = actions.closest('.archive-article-card').firstElementChild;
      const existing = actions.querySelector('.mobile-article-more');
      if (phone.matches && !existing) {
        const secondary = [...actions.children].slice(1);
        const more = document.createElement('details');
        more.className = 'mobile-article-more';
        const summary = document.createElement('summary');
        summary.textContent = 'More';
        summary.setAttribute('aria-label', 'More article actions');
        const panel = document.createElement('div');
        panel.className = 'mobile-article-more-panel';
        panel.append(...secondary);
        more.append(summary, panel);
        actions.append(more, image.querySelector('.article-save-overlay'));
      } else if (!phone.matches && existing) {
        image.prepend(actions.querySelector('.article-save-overlay'));
        actions.append(...existing.querySelector('.mobile-article-more-panel').children);
        existing.remove();
      }
    });
  };
  new MutationObserver(adaptActions).observe(grid, { childList: true });
  document.addEventListener('click', event => {
    document.querySelectorAll('.mobile-article-more[open]').forEach(menu => {
      if (!menu.contains(event.target)) menu.open = false;
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('.mobile-article-more[open]').forEach(menu => {
      menu.open = false;
      menu.querySelector('summary').focus();
    });
  });
  const layout = () => {
    adaptActions();
    search.placeholder = phone.matches ? 'Search the archive' : originalPlaceholder;
  };
  layout();
  phone.addEventListener('change', layout);
  document.getElementById('mobile-reset-filters').addEventListener('click', () => {
    document.getElementById('clear-button').click();
  });
  document.getElementById('toggle-filter-btn').addEventListener('click', () => queueMicrotask(() => {
    if (phone.matches && !document.getElementById('filter-controls').classList.contains('hidden')) {
      document.getElementById('filter-controls').scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }));
});
