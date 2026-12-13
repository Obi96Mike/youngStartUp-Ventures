import { onPage } from './page-lifecycle';
import { setupStartupPricing } from './startup-pricing-filter';

/** Progressive enhancement: category anchors and checkout links work without JS. */
onPage((signal) => {
  document.querySelectorAll<HTMLElement>('[data-registration]').forEach(root => {
    const tabs = [...root.querySelectorAll<HTMLAnchorElement>('[data-category-tab]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[data-category-panel]')];
    const tablist = root.querySelector<HTMLElement>('[data-registration-tabs]');

    const startupPricing = setupStartupPricing(root);

    // Only the external checkout can validate a code and adjust the final price.
    const promo = root.querySelector<HTMLFormElement>('[data-promo-form]');
    if (promo) {
      const input = promo.querySelector('input')!;
      const button = promo.querySelector('button')!;
      const status = promo.querySelector<HTMLElement>('[role="status"]')!;
      let readyToCopy = false;
      promo.hidden = false;
      input.addEventListener('input', () => {
        readyToCopy = false;
        input.removeAttribute('aria-invalid');
        button.textContent = 'Apply';
        status.textContent = '';
      });
      promo.addEventListener('submit', async event => {
        event.preventDefault();
        const code = input.value.trim();
        if (!code) {
          input.setAttribute('aria-invalid', 'true');
          status.textContent = 'Enter a promo code.';
          input.focus();
          return;
        }
        if (!readyToCopy) {
          readyToCopy = true;
          button.textContent = 'Copy code';
          status.textContent = 'Apply your code at checkout.';
          return;
        }
        try {
          await navigator.clipboard.writeText(code);
          status.textContent = 'Copied. Paste at checkout.';
        } catch {
          input.select();
          status.textContent = 'Copy and paste at checkout.';
        }
      });
    }

    const selectCategory = (id: string, focus = false) => {
      const chosen = tabs.find(tab => tab.dataset.categoryTab === id);
      if (!chosen) return;
      startupPricing?.select(false);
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
      selectCategory(tabs[0].dataset.categoryTab ?? 'startups');
      fromHash();
      window.addEventListener('hashchange', fromHash, { signal });
      root.dataset.registrationReady = 'true';
    }
  });
});
