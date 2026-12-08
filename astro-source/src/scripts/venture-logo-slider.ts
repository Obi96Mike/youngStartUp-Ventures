/** Enhance a fully rendered, natively scrollable logo list with manual controls. */
document.querySelectorAll<HTMLElement>('[data-venture-logo-slider]').forEach(section => {
  if (section.dataset.vcLogoReady === 'true') return;

  const viewport = section.querySelector<HTMLElement>('[data-vc-logo-viewport]');
  const list = section.querySelector<HTMLElement>('[data-vc-logo-list]');
  const controls = section.querySelector<HTMLElement>('[data-vc-logo-controls]');
  const previous = section.querySelector<HTMLButtonElement>('[data-vc-logo-previous]');
  const next = section.querySelector<HTMLButtonElement>('[data-vc-logo-next]');
  if (!viewport || !list || !controls || !previous || !next) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const endTolerance = 2;
  const maximumScroll = () => Math.max(0, viewport.scrollWidth - viewport.clientWidth);

  const updateControls = () => {
    const maximum = maximumScroll();
    const current = Math.min(maximum, Math.max(0, viewport.scrollLeft));
    // aria-disabled keeps a focused control in the tab order at either end.
    previous.setAttribute('aria-disabled', String(current <= endTolerance));
    next.setAttribute('aria-disabled', String(maximum - current <= endTolerance));
  };

  const move = (direction: -1 | 1, button: HTMLButtonElement) => {
    updateControls();
    if (button.getAttribute('aria-disabled') === 'true') return;

    const maximum = maximumScroll();
    const current = Math.min(maximum, Math.max(0, viewport.scrollLeft));
    const target = Math.min(maximum, Math.max(0, current + direction * viewport.clientWidth));
    viewport.scrollTo({
      left: target,
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
    });
    // The buttons retain focus; the scrollable list remains available to keyboard users.
    updateControls();
  };

  previous.addEventListener('click', () => move(-1, previous));
  next.addEventListener('click', () => move(1, next));
  viewport.addEventListener('scroll', updateControls, { passive: true });

  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(updateControls);
    observer.observe(viewport);
    observer.observe(list);
  } else {
    window.addEventListener('resize', updateControls, { passive: true });
  }

  updateControls();
  controls.hidden = false;
  section.dataset.vcLogoReady = 'true';
});
