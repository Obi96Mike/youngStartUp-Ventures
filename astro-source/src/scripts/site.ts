const siteHeader = document.querySelector<HTMLElement>('.site-header');
if (siteHeader) {
  const updateHeaderOffset = () => {
    const height = getComputedStyle(siteHeader).position === 'sticky' ? Math.ceil(siteHeader.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--site-header-offset', `${height + 20}px`);
  };
  new ResizeObserver(updateHeaderOffset).observe(siteHeader);
  window.addEventListener('resize', updateHeaderOffset, { passive: true });
  updateHeaderOffset();
}

const menu = document.querySelector<HTMLDialogElement>('#mobile-navigation');
const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
if (menu && toggle) {
  const toolbar = menu.querySelector<HTMLElement>('.mobile-menu-top');
  if (toolbar) {
    const updateMenuOffset = () => menu.style.setProperty('--mobile-menu-top-offset', `${Math.ceil(toolbar.getBoundingClientRect().height) + 20}px`);
    new ResizeObserver(updateMenuOffset).observe(toolbar);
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
  window.matchMedia('(min-width: 1101px)').addEventListener('change', event => { if (event.matches && menu.open) menu.close(); });
  menu.addEventListener('click', event => { if (event.target === menu) { const r = menu.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) menu.close(); } });
}

document.querySelectorAll<HTMLDetailsElement>('[data-summit-menu]').forEach(disclosure => {
  disclosure.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !disclosure.open) return;
    event.preventDefault();
    disclosure.open = false;
    disclosure.querySelector('summary')?.focus();
  });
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
  });
  disclosure.addEventListener('focusout', () => {
    requestAnimationFrame(() => { if (!disclosure.contains(document.activeElement)) disclosure.open = false; });
  });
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
