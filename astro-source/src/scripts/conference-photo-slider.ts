// CSS supplies continuous motion; JavaScript only handles playback and manual browsing.
document.querySelectorAll<HTMLElement>('[data-conference-gallery]').forEach(root => {
  const viewport = root.querySelector<HTMLElement>('[data-photo-viewport]');
  const track = root.querySelector<HTMLElement>('[data-photo-track]');
  const originals = root.querySelector<HTMLElement>('[data-photo-originals]');
  const button = root.querySelector<HTMLButtonElement>('[data-photo-motion]');
  const instructions = root.querySelector<HTMLElement>('[data-photo-instructions]');
  if (!viewport || !track || !originals || !button || !instructions || root.dataset.photoSliderReady === 'true') return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const manualInstructions = instructions.textContent?.trim() ?? '';
  let manual = reducedMotion.matches;
  let paused = false;
  let pageActive = true;
  let touching = false;

  function update() {
    const animated = !reducedMotion.matches && !manual;
    root.dataset.photoMode = animated ? 'animated' : 'manual';
    root.dataset.photoRunning = String(animated && !paused && pageActive && !document.hidden);
    button!.hidden = reducedMotion.matches;
    button!.textContent = paused || manual ? 'Play photos' : 'Pause photos';
    instructions!.textContent = (reducedMotion.matches ? 'Automatic movement is off for your reduced motion preference. '
      : paused || manual ? 'Automatic movement is paused. Select Play photos to resume. '
      : 'Photographs move continuously. Select Pause photos to stop them. Keyboard focus pauses movement. ') + manualInstructions;
  }

  function pause() { paused = true; update(); }

  function browseManually() {
    if (manual) return;
    // Preserve the currently visible photograph when changing to native scrolling.
    const width = originals!.getBoundingClientRect().width;
    const transform = getComputedStyle(track!).transform;
    const x = transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m41;
    const left = width ? ((viewport!.scrollLeft - x) % width + width) % width : 0;
    manual = true;
    paused = true;
    update();
    viewport!.scrollLeft = left;
  }

  function play() {
    if (reducedMotion.matches) return;
    if (manual) {
      const width = originals!.getBoundingClientRect().width;
      const duration = parseFloat(getComputedStyle(root).getPropertyValue('--photo-duration')) || 150;
      const progress = width ? viewport!.scrollLeft / width : 0;
      root.style.setProperty('--photo-delay', `${-progress * duration}s`);
      viewport!.scrollLeft = 0;
    }
    manual = false;
    paused = false;
    update();
  }

  button.addEventListener('click', () => { if (paused || manual) play(); else pause(); });
  root.addEventListener('focusin', event => {
    // Explicit Play must work while its button still has focus.
    if (event.target === button && !button.matches(':focus-visible')) return;
    if (touching && event.target === viewport) return;
    pause();
  });
  root.addEventListener('keydown', event => { if (event.key === 'Escape') pause(); });
  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport || event.altKey || event.ctrlKey || event.metaKey) return;
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    browseManually();
    const step = viewport.clientWidth * .75;
    const left = event.key === 'Home' ? 0 : event.key === 'End' ? viewport.scrollWidth
      : viewport.scrollLeft + (event.key === 'ArrowRight' ? step : -step);
    viewport.scrollTo({ left, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });
  viewport.addEventListener('wheel', event => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey) browseManually();
  }, { passive: true });
  viewport.addEventListener('scroll', () => {
    if (!manual && viewport.scrollLeft !== 0) browseManually();
  }, { passive: true });
  viewport.addEventListener('pointerdown', event => { touching = event.pointerType === 'touch' || event.pointerType === 'pen'; }, { passive: true });
  const release = () => { touching = false; };
  window.addEventListener('pointerup', release, { passive: true });
  window.addEventListener('pointercancel', release, { passive: true });

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) browseManually();
    update();
    if (button.hidden && document.activeElement === button) viewport.focus({ preventScroll: true });
  });
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pagehide', () => { pageActive = false; update(); });
  window.addEventListener('pageshow', () => { pageActive = true; touching = false; update(); });
  window.addEventListener('blur', release);

  // No timer, hover gate or intersection threshold delays the first visible movement.
  update();
  root.dataset.photoSliderReady = 'true';
});
