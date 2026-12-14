document.addEventListener('DOMContentLoaded', () => {
  const phone = window.matchMedia('(max-width: 640px)');
  const search = document.getElementById('article-search');
  const originalPlaceholder = search.placeholder;
  const layout = () => {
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
