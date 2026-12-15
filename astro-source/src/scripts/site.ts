import { onPage } from './page-lifecycle';
// Keep links inserted by interactive components in the same browsing context.
document.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement | HTMLAreaElement>('a[href], area[href]');
  if (link?.target && link.target !== '_self') link.target = '_self';
}, { capture: true });

// Touch browsers can defer :active until release. Give immediate feedback
// without capturing the pointer or interfering with scrolling and navigation.
let pressedAction: { element: Element; pointerId: number; started: number } | null = null;
let pressTimer: number | undefined;
function clearPress() {
  window.clearTimeout(pressTimer);
  pressedAction?.element.removeAttribute('data-touch-pressed');
  pressedAction = null;
}
document.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.pointerType !== 'touch' || !(event.target instanceof Element)) return;
  clearPress();
  // Let a short tap finish the arrow roll without delaying the native anchor.
  const arrow = event.target.closest('.hero-scroll, .resource-scroll');
  if (arrow) {
    arrow.setAttribute('data-hero-pulse', '');
    window.setTimeout(() => arrow.removeAttribute('data-hero-pulse'), 530);
    return;
  }
  const element = event.target.closest('.button, [data-ticket-action], .cookie-choice, .cookie-save');
  if (!element || element.matches(':disabled, [aria-disabled="true"], .registration-card-cta, [data-registration-select], .resource-feature-action')) return;
  pressedAction = { element, pointerId: event.pointerId, started: performance.now() };
  element.setAttribute('data-touch-pressed', 'down');
}, { passive: true });
document.addEventListener('pointerup', event => {
  if (pressedAction?.pointerId !== event.pointerId) return;
  const { element, started } = pressedAction;
  // Keep even a quick tap visible for 130ms. Only the visual state waits.
  pressTimer = window.setTimeout(() => {
    element.setAttribute('data-touch-pressed', 'releasing');
    // Allow the 320ms twist to finish even if the first frame was delayed.
    pressTimer = window.setTimeout(clearPress, 300);
  }, Math.max(0, 130 - (performance.now() - started)));
}, true);
document.addEventListener('pointercancel', event => {
  if (pressedAction?.pointerId === event.pointerId) clearPress();
}, true);
document.addEventListener('astro:before-swap', clearPress, true);
window.addEventListener('blur', clearPress);
window.addEventListener('pagehide', clearPress);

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
    const desktop = matchMedia('(min-width: 1201px) and (hover: hover)');
    let hoverTimer: number | undefined;
    const cancelHover = () => {
      window.clearTimeout(hoverTimer);
      hoverTimer = undefined;
    };
    const openMenu = () => {
      cancelHover();
      if (menu.open || document.querySelector('dialog[open]')) return;
      const summit = siteHeader?.querySelector<HTMLDetailsElement>('[data-header-menu]');
      if (summit) summit.open = false;
      menu.style.setProperty('--trigger-bottom', (toggle.getBoundingClientRect().bottom + 8) + 'px');
      menu.showModal();
      menu.scrollTop = 0;
      toggle.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('dialog-open');
    };
    // Wait for intentional movement. Closing the dialog above a stationary
    // pointer should not trigger another open.
    toggle.addEventListener('pointermove', event => {
      if (!desktop.matches || event.pointerType !== 'mouse' || event.buttons || hoverTimer !== undefined) return;
      hoverTimer = window.setTimeout(openMenu, 300);
    }, { signal });
    toggle.addEventListener('pointerleave', cancelHover, { signal });
    toggle.addEventListener('pointerdown', cancelHover, { signal });
    toggle.addEventListener('click', openMenu, { signal });
    menu.querySelector('.menu-close')?.addEventListener('click', () => menu.close(), { signal });
    menu.addEventListener('close', () => {
      toggle.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('dialog-open');
      menu.querySelector('details')?.removeAttribute('open');
      toggle.focus({ preventScroll: true });
    }, { signal });
    const dismiss = () => {
      cancelHover();
      if (menu.open) menu.close();
    };
    window.addEventListener('pagehide', dismiss, { signal });
    desktop.addEventListener('change', dismiss, { signal });
    signal.addEventListener('abort', () => {
      dismiss();
      document.documentElement.classList.remove('dialog-open');
    }, { once: true });
    menu.addEventListener('click', event => {
      if (event.target !== menu) return;
      const r = menu.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) menu.close();
    }, { signal });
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
    let timer: number | undefined;
    const cancel = () => window.clearTimeout(timer);
    signal.addEventListener('abort', cancel, { once: true });
    disclosure.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || event.buttons) return;
      cancel();
      if (!disclosure.open) timer = window.setTimeout(() => { disclosure.open = true; }, 130);
    }, { signal });
    disclosure.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse') return;
      cancel();
      timer = window.setTimeout(() => {
        if (!disclosure.querySelector('a:focus, summary:focus-visible')) disclosure.open = false;
      }, 200);
    }, { signal });
    disclosure.addEventListener('pointerdown', cancel, { signal });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      cancel();
      if (!disclosure.open) return;
      event.preventDefault();
      disclosure.open = false;
      if (disclosure.contains(document.activeElement)) disclosure.querySelector('summary')?.focus();
    }, { signal });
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
