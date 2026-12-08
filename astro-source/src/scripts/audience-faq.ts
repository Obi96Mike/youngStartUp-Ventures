// Without this enhancement, category links lead to fully visible FAQ sections.
document.querySelectorAll<HTMLElement>('[data-audience-faq]').forEach(widget => {
  if (widget.hasAttribute('data-audience-faq-ready')) return;
  const navigation = widget.querySelector<HTMLElement>('[data-audience-faq-nav]');
  const tabs = [...widget.querySelectorAll<HTMLAnchorElement>('[data-audience-faq-tab]')];
  const panels = [...widget.querySelectorAll<HTMLElement>('[data-audience-faq-panel]')];
  if (!navigation || !tabs.length || tabs.length !== panels.length) return;
  if (tabs.some((tab, index) => tab.getAttribute('href') !== `#${panels[index].id}`)) return;

  navigation.setAttribute('role', 'tablist');
  navigation.setAttribute('aria-orientation', 'horizontal');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
  });

  const setHash = (panel: HTMLElement) => {
    const url = new URL(window.location.href);
    url.hash = panel.id;
    // Category changes remain shareable without adding a history entry per key.
    window.history.replaceState(window.history.state, '', url);
  };
  const activate = (index: number, focusTab = false, updateHash = false) => {
    const previousFocusedPanel = panels.find(panel => panel.contains(document.activeElement));
    tabs.forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[tabIndex].hidden = !active;
    });
    if (focusTab) tabs[index].focus({ preventScroll: true });
    else if (previousFocusedPanel && previousFocusedPanel !== panels[index]) panels[index].focus({ preventScroll: true });
    if (updateHash) setHash(panels[index]);
  };
  const fromHash = (focus = false) => {
    let hash: string;
    try { hash = decodeURIComponent(window.location.hash.slice(1)); } catch { return false; }
    if (!hash) return false;
    const target = document.getElementById(hash);
    if (!target || !widget.contains(target)) return false;
    const index = panels.findIndex(panel => panel === target || panel.contains(target));
    if (index === -1) return false;
    activate(index);
    const disclosure = target.closest<HTMLDetailsElement>('details');
    if (disclosure && panels[index].contains(disclosure)) disclosure.open = true;
    if (focus) {
      const focusTarget = disclosure?.querySelector<HTMLElement>('summary') ?? panels[index];
      focusTarget.focus({ preventScroll: true });
    }
    requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'auto' }));
    return true;
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      activate(index, true, true);
    });
    tab.addEventListener('keydown', event => {
      let next: number | undefined;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else if (event.key === 'Enter' || event.key === ' ') next = index;
      if (next === undefined) return;
      event.preventDefault();
      activate(next, true, true);
    });
  });
  widget.setAttribute('data-audience-faq-ready', '');
  if (!fromHash()) activate(0);
  window.addEventListener('hashchange', () => fromHash(true));
});
