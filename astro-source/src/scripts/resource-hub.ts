const resourceHubCleanups = new Map<HTMLElement, () => void>();

function normaliseResourceSearch(value: string): string {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function initialiseResourceHubs(): void {
  document.querySelectorAll<HTMLElement>('[data-resource-hub]').forEach(root => {
    if (resourceHubCleanups.has(root)) return;

    const controls = root.querySelector<HTMLElement>('[data-resource-controls]');
    const search = root.querySelector<HTMLInputElement>('[data-resource-search]');
    const grid = root.querySelector<HTMLElement>('[data-resource-grid]');
    const count = root.querySelector<HTMLElement>('[data-resource-count]');
    const empty = root.querySelector<HTMLElement>('[data-resource-empty]');
    const filters = [...root.querySelectorAll<HTMLButtonElement>('[data-resource-filter]')];
    const clearButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-resource-clear]')];
    const cards = [...root.querySelectorAll<HTMLElement>('[data-resource-card]')].map(element => ({
      element,
      category: element.dataset.resourceCategory ?? '',
      searchText: normaliseResourceSearch(element.dataset.resourceSearchText ?? element.textContent ?? ''),
    }));
    if (!controls || !search || !grid || !count || !empty || !cards.length) return;

    const listeners = new AbortController();
    const { signal } = listeners;
    let activeFilter = 'all';

    count.setAttribute('role', 'status');
    count.setAttribute('aria-live', 'polite');
    count.setAttribute('aria-atomic', 'true');

    const update = (): void => {
      const query = normaliseResourceSearch(search.value);
      const terms = query ? query.split(' ') : [];
      let visibleCount = 0;

      cards.forEach(card => {
        const matchesCategory = activeFilter === 'all' || card.category === activeFilter;
        const matchesSearch = terms.every(term => card.searchText.includes(term));
        card.element.hidden = !(matchesCategory && matchesSearch);
        if (!card.element.hidden) visibleCount++;
      });

      filters.forEach(button => {
        button.setAttribute('aria-pressed', String((button.dataset.resourceFilter ?? 'all') === activeFilter));
      });
      const hasCriteria = activeFilter !== 'all' || query.length > 0;
      clearButtons.forEach(button => { button.hidden = !hasCriteria; });
      empty.hidden = visibleCount !== 0;
      grid.hidden = visibleCount === 0;
      const label = `${visibleCount} ${visibleCount === 1 ? 'guide' : 'guides'}`;
      if (count.textContent !== label) count.textContent = label;
    };

    filters.forEach(button => {
      button.addEventListener('click', event => {
        event.preventDefault();
        activeFilter = button.dataset.resourceFilter ?? 'all';
        update();
      }, { signal });
    });
    search.addEventListener('input', update, { signal });
    // Also covers the native clear affordance of search inputs where supported.
    search.addEventListener('search', update, { signal });
    controls.addEventListener('submit', event => {
      event.preventDefault();
      update();
    }, { signal });
    clearButtons.forEach(button => {
      button.addEventListener('click', event => {
        event.preventDefault();
        activeFilter = 'all';
        search.value = '';
        update();
        // A reset button can disappear after clearing, so keep focus usable.
        search.focus({ preventScroll: true });
      }, { signal });
    });

    update();
    controls.hidden = false;
    resourceHubCleanups.set(root, () => { listeners.abort(); });
  });
}

initialiseResourceHubs();
document.addEventListener('astro:page-load', initialiseResourceHubs);
document.addEventListener('astro:before-swap', () => {
  resourceHubCleanups.forEach(cleanup => cleanup());
  resourceHubCleanups.clear();
});
