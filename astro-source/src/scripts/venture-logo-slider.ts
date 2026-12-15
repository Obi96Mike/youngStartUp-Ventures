import { onPage } from './page-lifecycle';
import { setupRipple } from './venture-ripple';

const LOGO_SPEED = 24;

/** Progressively enhance three complete logo rows with quiet, continuous motion. */
onPage(signal => document.querySelectorAll<HTMLElement>('[data-venture-logo-slider]').forEach(section => {
  if (section.dataset.vcLogoReady === 'true') return;

  const viewport = section.querySelector<HTMLElement>('[data-vc-logo-viewport]');
  const instructions = section.querySelector<HTMLElement>('[data-vc-logo-instructions]');
  if (!viewport || !instructions) return;

  // The production style policy rejects inline style attributes. Apply only the
  // optional transparent-margin correction, including on the looping copies.
  section.querySelectorAll<HTMLElement>('[data-vc-fit]').forEach(artwork => {
    artwork.style.setProperty('--vc-mobile-fit', artwork.dataset.vcFit!);
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const syncRipple = setupRipple(section, signal);
  const staticInstructions = instructions.textContent?.trim() ?? '';
  let stopped = false;
  let pageActive = true;
  let inView = typeof IntersectionObserver === 'undefined';

  // One cycle covers one of the two equal groups. Keep the same phase on resize.
  const sizing = new ResizeObserver(entries => {
    for (const { target, contentRect } of entries) {
      if (!(target instanceof HTMLElement) || !contentRect.width) continue;
      const seconds = contentRect.width / 2 / LOGO_SPEED;
      const animation = target.getAnimations()[0];
      const previous = parseFloat(target.style.getPropertyValue('--logo-duration'));
      const phase = previous && animation ? Number(animation.currentTime) / (1000 * previous) : 0;
      target.style.setProperty('--logo-duration', seconds + 's');
      if (animation) animation.currentTime = phase * seconds * 1000;
    }
  });
  section.querySelectorAll('.vc-logo-track').forEach(track => sizing.observe(track));

  const update = () => {
    const animated = !reducedMotion.matches && !stopped;
    const previousMode = section.dataset.vcLogoAnimated;
    section.dataset.vcLogoAnimated = String(animated);
    section.dataset.vcLogoActive = String(animated && inView && pageActive && !document.hidden);

    if (previousMode !== String(animated)) {
      // A manual scroll offset must not shift the seamless animated viewport.
      viewport.scrollLeft = 0;
    }
    syncRipple?.();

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
  }, { signal });

  // Touching the rows gives the same pause-on-focus behavior as keyboard use.
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') viewport.focus({ preventScroll: true });
  }, { passive: true, signal });

  signal.addEventListener('abort', () => sizing.disconnect(), { once: true });
  reducedMotion.addEventListener('change', update, { signal });
  document.addEventListener('visibilitychange', update, { signal });
  window.addEventListener('pagehide', () => { pageActive = false; update(); }, { signal });
  window.addEventListener('pageshow', () => { pageActive = true; update(); }, { signal });

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(entries => {
      inView = entries.some(entry => entry.isIntersecting);
      update();
    });
    observer.observe(viewport);
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  }

  update();
  section.dataset.vcLogoReady = 'true';
}));
