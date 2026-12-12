/** Progressively enhance three complete logo rows with quiet, continuous motion. */
document.querySelectorAll<HTMLElement>('[data-venture-logo-slider]').forEach(section => {
  if (section.dataset.vcLogoReady === 'true') return;

  const viewport = section.querySelector<HTMLElement>('[data-vc-logo-viewport]');
  const instructions = section.querySelector<HTMLElement>('[data-vc-logo-instructions]');
  if (!viewport || !instructions) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const staticInstructions = instructions.textContent?.trim() ?? '';
  let stopped = false;
  let pageActive = true;
  let inView = typeof IntersectionObserver === 'undefined';

  const update = () => {
    const animated = !reducedMotion.matches && !stopped;
    const previousMode = section.dataset.vcLogoAnimated;
    section.dataset.vcLogoAnimated = String(animated);
    section.dataset.vcLogoActive = String(animated && inView && pageActive && !document.hidden);

    if (previousMode !== String(animated)) {
      // A manual scroll offset must not shift the seamless animated viewport.
      viewport.scrollLeft = 0;
    }

    if (animated) {
      instructions.textContent = 'The logos move automatically. Hover over a row to pause it. Focus this area with the keyboard to pause all rows. Press Escape to stop movement and browse horizontally.';
      viewport.setAttribute('aria-keyshortcuts', 'Escape');
    } else {
      instructions.textContent = staticInstructions + (!reducedMotion.matches && stopped
        ? ' Press Enter to resume automatic movement when you leave this area.'
        : '');
      if (stopped && !reducedMotion.matches) viewport.setAttribute('aria-keyshortcuts', 'Enter');
      else viewport.removeAttribute('aria-keyshortcuts');
    }
  };

  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport) return;
    if (event.key === 'Escape' && !reducedMotion.matches) {
      stopped = true;
      update();
    } else if (event.key === 'Enter' && stopped && !reducedMotion.matches) {
      event.preventDefault();
      stopped = false;
      update();
    }
  });

  // Touching the rows gives the same pause-on-focus behavior as keyboard use.
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') viewport.focus({ preventScroll: true });
  }, { passive: true });

  reducedMotion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pagehide', () => { pageActive = false; update(); });
  window.addEventListener('pageshow', () => { pageActive = true; update(); });

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(entries => {
      inView = entries.some(entry => entry.isIntersecting);
      update();
    });
    observer.observe(viewport);
  }

  update();
  section.dataset.vcLogoReady = 'true';
});
