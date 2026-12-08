// Every audience path remains visible and linkable before enhancement.
document.querySelectorAll<HTMLElement>('[data-audience-paths]').forEach(widget => {
  if (widget.hasAttribute('data-audience-paths-ready')) return;
  const navigation = widget.querySelector<HTMLElement>('[data-audience-path-nav]');
  const tabs = [...widget.querySelectorAll<HTMLAnchorElement>('[data-audience-path-tab]')];
  const panels = [...widget.querySelectorAll<HTMLElement>('[data-audience-path-panel]')];
  if (!navigation || !tabs.length || tabs.length !== panels.length) return;
  if (tabs.some((tab, index) => tab.getAttribute('href') !== `#${panels[index].id}`)) return;

  const desktop = window.matchMedia('(min-width: 901px)');
  const updateOrientation = () => navigation.setAttribute('aria-orientation', desktop.matches ? 'vertical' : 'horizontal');
  navigation.setAttribute('role', 'tablist');
  updateOrientation();
  desktop.addEventListener('change', updateOrientation);
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
  });

  const activate = (index: number, focusTab = false, updateHash = false) => {
    const previousFocusedPanel = panels.find(panel => panel.contains(document.activeElement));
    tabs.forEach((tab, tabIndex) => {
      const selected = tabIndex === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[tabIndex].hidden = !selected;
    });
    if (focusTab) tabs[index].focus({ preventScroll: true });
    else if (previousFocusedPanel && previousFocusedPanel !== panels[index]) panels[index].focus({ preventScroll: true });
    if (updateHash) {
      const url = new URL(window.location.href);
      url.hash = panels[index].id;
      window.history.replaceState(window.history.state, '', url);
    }
  };
  const fromHash = (focus = false) => {
    let id: string;
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return false; }
    if (!id) return false;
    const target = document.getElementById(id);
    if (!target || !widget.contains(target)) return false;
    const index = panels.findIndex(panel => panel === target || panel.contains(target));
    if (index === -1) return false;
    activate(index);
    if (focus) panels[index].focus({ preventScroll: true });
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
      if (event.key === (desktop.matches ? 'ArrowDown' : 'ArrowRight')) next = (index + 1) % tabs.length;
      else if (event.key === (desktop.matches ? 'ArrowUp' : 'ArrowLeft')) next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else if (event.key === 'Enter' || event.key === ' ') next = index;
      if (next === undefined) return;
      event.preventDefault();
      activate(next, true, true);
    });
  });

  widget.setAttribute('data-audience-paths-ready', '');
  if (!fromHash()) activate(0);
  window.addEventListener('hashchange', () => fromHash(true));
});
