import { onPage } from './page-lifecycle';
import { setupStartupPricing } from './startup-pricing-filter';

/** Progressive enhancement: category anchors and checkout links work without JS. */
onPage((signal) => {
  document.querySelectorAll<HTMLElement>('[data-registration]').forEach(root => {
    const tabs = [...root.querySelectorAll<HTMLAnchorElement>('[data-category-tab]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[data-category-panel]')];
    const tablist = root.querySelector<HTMLElement>('[data-registration-tabs]');

    const startupPricing = setupStartupPricing(root);

    const comparison = root.querySelector<HTMLElement>('#compare-passes');
    const audience = root.querySelector<HTMLSelectElement>('[data-comparison-audience]');
    const filters = [...root.querySelectorAll<HTMLButtonElement>('[data-filter-pass]')];
    const passBar = root.querySelector<HTMLElement>('.comparison-passes');
    const benefitRows = [...root.querySelectorAll<HTMLElement>('#benefit-table tbody tr')];
    const compareAll = root.querySelector<HTMLButtonElement>('[data-compare-all]');
    let lastPass = filters.find(button => button.getAttribute('aria-pressed') === 'true')?.dataset.filterPass;
    const selectPass = (tier?: string) => {
      if (!comparison || !compareAll) return;
      // A shorter pass view should keep the same benefit just below the pinned controls.
      const barBottom = passBar?.getBoundingClientRect().bottom ?? 0;
      const anchor = barBottom > 0 && benefitRows[0]?.getBoundingClientRect().top < barBottom
        ? benefitRows.find(row => row.getBoundingClientRect().top >= barBottom)
        : undefined;
      const previousTop = anchor?.getBoundingClientRect().top;
      if (tier) {
        comparison.dataset.activePass = tier;
        lastPass = tier;
      } else {
        delete comparison.dataset.activePass;
      }
      compareAll.textContent = tier ? 'Compare all' : 'Single pass';
      filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filterPass === tier)));
      compareAll.setAttribute('aria-pressed', String(!tier));
      if (anchor && previousTop !== undefined) {
        window.scrollBy({ top: anchor.getBoundingClientRect().top - previousTop, behavior: 'instant' });
      }
    };

    const selectCategory = (id: string, focus = false) => {
      const chosen = tabs.find(tab => tab.dataset.categoryTab === id);
      if (!chosen) return;
      startupPricing?.select(false);
      if (audience) audience.value = id;
      tabs.forEach(tab => {
        const active = tab === chosen;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.categoryPanel !== id; });
      root.querySelectorAll<HTMLElement>('[data-comparison-category]').forEach(el => { el.textContent = chosen.textContent?.trim() ?? ''; });
      root.querySelectorAll<HTMLElement>('[data-comparison-price]').forEach(el => {
        const card = root.querySelector<HTMLElement>(`[data-registration-card="${id}-${el.dataset.comparisonPrice}"]`);
        const amount = card?.dataset.passPrice;
        if (!amount) return;
        const price = filters.find(button => button.dataset.filterPass === el.dataset.comparisonPrice)?.querySelector('[data-filter-price]');
        if (price) price.textContent = amount;
        const fee = document.createElement('small');
        fee.textContent = '+ fees';
        el.replaceChildren(document.createTextNode(`${amount} `), fee);
      });
      root.querySelectorAll<HTMLAnchorElement>('[data-comparison-select]').forEach(link => {
        const cardLink = root.querySelector<HTMLAnchorElement>(`[data-category-panel="${id}"] [data-registration-select="${link.dataset.registrationSelect}"]`);
        if (cardLink) link.href = cardLink.href;
        link.dataset.registrationAudience = id;
      });
      if (focus) chosen.focus({ preventScroll: true });
    };

    if (tablist && tabs.length && panels.length) {
      tablist.setAttribute('role', 'tablist');
      tabs.forEach(tab => {
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-controls', `tickets-${tab.dataset.categoryTab}`);
        tab.addEventListener('click', event => {
          if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
          event.preventDefault();
          selectCategory(tab.dataset.categoryTab ?? '', true);
          history.replaceState(null, '', `#tickets-${tab.dataset.categoryTab}`);
        });
        tab.addEventListener('keydown', event => {
          const index = tabs.indexOf(tab);
          const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length
            : event.key === 'ArrowLeft' ? (index - 1 + tabs.length) % tabs.length
            : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : -1;
          if (next < 0) return;
          event.preventDefault();
          selectCategory(tabs[next].dataset.categoryTab ?? '', true);
          history.replaceState(null, '', `#tickets-${tabs[next].dataset.categoryTab}`);
        });
      });
      panels.forEach(panel => {
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', `category-${panel.dataset.categoryPanel}`);
        panel.tabIndex = 0;
      });
      const fromHash = () => {
        const choice = startupPricing?.fromHash();
        if (choice) {
          selectCategory('startups');
          startupPricing?.select(choice.value === 'present');
          return;
        }
        if (!location.hash) { selectCategory('startups'); return; }
        const id = location.hash.replace(/^#tickets-/, '');
        if (tabs.some(tab => tab.dataset.categoryTab === id)) selectCategory(id);
      };
      selectPass(lastPass);
      filters.forEach(button => button.addEventListener('click', () => selectPass(button.dataset.filterPass)));
      compareAll?.addEventListener('click', () => selectPass(comparison?.dataset.activePass ? undefined : lastPass));
      if (comparison && audience) {
        audience.addEventListener('change', () => {
          // Switching audiences changes the height of the ticket cards above the table.
          const top = comparison.getBoundingClientRect().top;
          selectCategory(audience.value);
          window.scrollBy({ top: comparison.getBoundingClientRect().top - top, behavior: 'instant' });
          history.replaceState(null, '', '#compare-passes');
        });
        const nav = root.querySelector<HTMLElement>('.event-nav');
        if (nav && typeof ResizeObserver !== 'undefined') {
          const observer = new ResizeObserver(() => comparison.style.setProperty('--comparison-offset', nav.offsetHeight + 'px'));
          observer.observe(nav);
          signal.addEventListener('abort', () => observer.disconnect(), { once: true });
        }
      }
      selectCategory(tabs[0].dataset.categoryTab ?? 'startups');
      fromHash();
      window.addEventListener('hashchange', fromHash, { signal });
      root.dataset.registrationReady = 'true';
    }
  });
});
