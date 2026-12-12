import { onPage } from './page-lifecycle';
// Keep links inserted by interactive components in the same browsing context.
document.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement | HTMLAreaElement>('a[href], area[href]');
  if (link?.target && link.target !== '_self') link.target = '_self';
}, { capture: true });

onPage((signal) => {
  const siteHeader = document.querySelector<HTMLElement>('.site-header');
  const eventNavigation = document.querySelector<HTMLElement>('.event-nav');
  const navigationBars = [siteHeader, eventNavigation].filter((bar): bar is HTMLElement => Boolean(bar));
  if (navigationBars.length) {
    const updateNavigationOffset = () => {
      const height = navigationBars.reduce((total, bar) => total + (getComputedStyle(bar).position === 'sticky' ? Math.ceil(bar.getBoundingClientRect().height) : 0), 0);
      document.documentElement.style.setProperty('--site-header-offset', `${height + 20}px`);
    };
    const sentinel = eventNavigation?.previousElementSibling;
    if (eventNavigation && sentinel?.matches('.event-nav-sentinel')) {
      const stickyObserver = new IntersectionObserver(([entry]) => {
        eventNavigation.toggleAttribute('data-stuck', !entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
      });
      stickyObserver.observe(sentinel);
      signal.addEventListener('abort', () => stickyObserver.disconnect(), { once: true });
    }
    const observer = new ResizeObserver(updateNavigationOffset);
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
    navigationBars.forEach(bar => observer.observe(bar));
    window.addEventListener('resize', updateNavigationOffset, { passive: true, signal });
    document.querySelectorAll<HTMLDetailsElement>('[data-summit-menu]').forEach(disclosure => disclosure.addEventListener('toggle', updateNavigationOffset));
    updateNavigationOffset();
  }

  const menu = document.querySelector<HTMLDialogElement>('#mobile-navigation');
  const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
  if (menu && toggle) {
    const toolbar = menu.querySelector<HTMLElement>('.mobile-menu-top');
    if (toolbar) {
      const updateMenuOffset = () => menu.style.setProperty('--mobile-menu-top-offset', `${Math.ceil(toolbar.getBoundingClientRect().height) + 20}px`);
      const observer = new ResizeObserver(updateMenuOffset);
      observer.observe(toolbar);
      signal.addEventListener('abort', () => observer.disconnect(), { once: true });
      updateMenuOffset();
    }
    toggle.addEventListener('click', () => { menu.showModal(); toggle.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('dialog-open'); });
    menu.querySelector('.menu-close')?.addEventListener('click', () => menu.close());
    menu.addEventListener('close', () => {
      toggle.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('dialog-open');
      const returnTarget = toggle.getClientRects().length ? toggle : siteHeader?.querySelector<HTMLAnchorElement>('a.wordmark');
      returnTarget?.focus();
    });
    window.matchMedia('(min-width: 1201px)').addEventListener('change', event => { if (event.matches && menu.open) menu.close(); }, { signal });
    menu.addEventListener('click', event => { if (event.target === menu) { const r = menu.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) menu.close(); } });
  }

  document.querySelectorAll<HTMLDetailsElement>('[data-summit-menu]').forEach(disclosure => {
    disclosure.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !disclosure.open) return;
      event.preventDefault();
      disclosure.open = false;
      disclosure.querySelector('summary')?.focus();
    });
    window.matchMedia('(min-width: 1101px)').addEventListener('change', event => {
      if (!event.matches) {
        if (eventNavigation?.querySelector('.event-nav-desktop')?.contains(document.activeElement)) disclosure.querySelector('summary')?.focus();
        return;
      }
      const hadFocus = disclosure.contains(document.activeElement);
      disclosure.open = false;
      if (hadFocus) (eventNavigation?.querySelector<HTMLAnchorElement>('.event-nav-desktop a[aria-current]') || eventNavigation?.querySelector<HTMLAnchorElement>('.event-nav-desktop a'))?.focus();
    }, { signal });
  });

  // Native disclosures work without JavaScript; enhancement adds familiar dismissal.
  document.querySelectorAll<HTMLDetailsElement>('[data-header-menu]').forEach(disclosure => {
    disclosure.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !disclosure.open) return;
      event.preventDefault();
      disclosure.open = false;
      disclosure.querySelector('summary')?.focus();
    });
    document.addEventListener('click', event => {
      if (disclosure.open && event.target instanceof Node && !disclosure.contains(event.target)) disclosure.open = false;
    }, { signal });
    disclosure.addEventListener('focusout', () => {
      requestAnimationFrame(() => { if (!disclosure.contains(document.activeElement)) disclosure.open = false; });
    });
    window.matchMedia('(max-width: 1200px)').addEventListener('change', event => {
      if (!event.matches) return;
      const hadFocus = disclosure.contains(document.activeElement);
      disclosure.open = false;
      if (hadFocus) toggle?.focus();
    }, { signal });
  });

  document.querySelectorAll<HTMLElement>('[data-directory]').forEach(directory => {
    const search = directory.querySelector<HTMLInputElement>('[data-directory-search]');
    const filter = directory.querySelector<HTMLSelectElement>('[data-directory-filter]');
    const items = [...directory.querySelectorAll<HTMLElement>('[data-directory-item]')];
    const count = directory.querySelector<HTMLElement>('[data-directory-count]');
    const empty = directory.querySelector<HTMLElement>('[data-directory-empty]');
    function update() {
      const query = (search?.value || '').trim().toLowerCase();
      let visible = 0;
      for (const item of items) {
        const matchesQuery = (item.dataset.search || item.textContent || '').toLowerCase().includes(query);
        const matchesFilter = !filter?.value || item.dataset.category === filter.value;
        item.hidden = !(matchesQuery && matchesFilter);
        if (!item.hidden) visible++;
      }
      if (count) count.textContent = `${visible} ${visible === 1 ? 'result' : 'results'}`;
      if (empty) empty.hidden = visible !== 0;
    }
    search?.addEventListener('input', update);
    filter?.addEventListener('change', update);
  });
});
