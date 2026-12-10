/** Progressive enhancement: category anchors and checkout links work without JS. */
document.querySelectorAll<HTMLElement>('[data-registration]').forEach(root => {
  const tabs = [...root.querySelectorAll<HTMLAnchorElement>('[data-category-tab]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-category-panel]')];
  const tablist = root.querySelector<HTMLElement>('[data-registration-tabs]');
  const dialog = root.querySelector<HTMLDialogElement>('[data-registration-dialog]');
  let opener: HTMLElement | null = null;

  const choices = [...root.querySelectorAll<HTMLAnchorElement>('[data-startup-choice]')];
  const attend = root.querySelector<HTMLElement>('#startup-attend-content');
  const present = root.querySelector<HTMLElement>('#startup-present-content');
  const passOnly = root.querySelectorAll<HTMLElement>('[data-pass-only]');

  const showStartupPricing = (showPresentation: boolean) => {
    if (!attend || !present) return;
    attend.hidden = showPresentation;
    present.hidden = !showPresentation;
    passOnly.forEach(element => { element.hidden = showPresentation; });
    choices.forEach(link => {
      const active = (link.dataset.startupChoice === 'present') === showPresentation;
      link.setAttribute('aria-pressed', String(active));
    });
  };

  const selectCategory = (id: string, focus = false) => {
    const chosen = tabs.find(tab => tab.dataset.categoryTab === id);
    if (!chosen) return;
    showStartupPricing(false);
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
    choices.forEach(link => {
      link.setAttribute('role', 'button');
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        showStartupPricing(link.dataset.startupChoice === 'present');
        if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      });
      link.addEventListener('keydown', event => {
        if (event.key === ' ') { event.preventDefault(); link.click(); }
      });
    });

    const fromHash = () => {
      const choice = choices.find(link => link.hash === location.hash);
      if (choice) {
        selectCategory('startups');
        showStartupPricing(choice.dataset.startupChoice === 'present');
        return;
      }
      if (!location.hash) { selectCategory('startups'); return; }
      const id = location.hash.replace(/^#tickets-/, '');
      if (tabs.some(tab => tab.dataset.categoryTab === id)) selectCategory(id);
    };
    selectCategory(tabs[0].dataset.categoryTab ?? 'startups');
    fromHash();
    window.addEventListener('hashchange', fromHash);
    root.dataset.registrationReady = 'true';
  }

  if (!dialog || typeof dialog.showModal !== 'function') return;
  root.querySelectorAll<HTMLAnchorElement>('[data-registration-select]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const card = root.querySelector<HTMLElement>(`[data-registration-card="${link.dataset.registrationAudience}-${link.dataset.registrationSelect}"]`);
      if (!card) return;
      event.preventDefault();
      const setText = (selector: string, value: string) => { const element = dialog.querySelector(selector); if (element) element.textContent = value; };
      setText('[data-dialog-category]', `${card.dataset.passCategory ?? ''} · Venture Summit West`);
      setText('[data-dialog-title]', card.querySelector('[data-pass-title]')?.textContent?.trim() ?? 'Your summit pass');
      setText('[data-dialog-price]', card.dataset.passPrice ?? '');
      setText('[data-dialog-quantity]', card.dataset.passQuantity ?? '');
      const continuation = dialog.querySelector<HTMLAnchorElement>('[data-dialog-continue]');
      if (continuation) continuation.href = link.href;
      opener = link;
      dialog.showModal();
    });
  });
  dialog.querySelectorAll<HTMLButtonElement>('[data-registration-close]').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { opener?.focus({ preventScroll: true }); });
});
