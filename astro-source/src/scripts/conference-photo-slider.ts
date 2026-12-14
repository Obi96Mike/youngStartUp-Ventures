import { ROW_SPEED } from '../lib/row-motion.ts';

// CSS supplies continuous motion; JavaScript only handles playback and manual browsing.
document.querySelectorAll<HTMLElement>('[data-conference-gallery]').forEach(root => {
  const viewport = root.querySelector<HTMLElement>('[data-photo-viewport]');
  const track = root.querySelector<HTMLElement>('[data-photo-track]');
  const originals = root.querySelector<HTMLElement>('[data-photo-originals]');
  const instructions = root.querySelector<HTMLElement>('[data-photo-instructions]');
  if (!viewport || !track || !originals || !instructions || root.dataset.photoSliderReady === 'true') return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hoverPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const manualInstructions = instructions.textContent?.trim() ?? '';
  let manual = reducedMotion.matches;
  let stopped = false;
  let hovered = hoverPointer.matches && viewport.matches(':hover');
  let focused = viewport.contains(document.activeElement);
  let pageActive = true;
  let touching = false;
  let inView = true;
  let measuredWidth = 0;
  let resumeTimer: number | undefined;

  function measure() {
    const width = originals!.getBoundingClientRect().width;
    if (!width || Math.abs(width - measuredWidth) < 1) return;
    const animation = track!.getAnimations()[0];
    const progress = animation?.effect?.getComputedTiming().progress ?? 0;
    const duration = width / ROW_SPEED;
    measuredWidth = width;
    root.style.setProperty('--photo-duration', `${duration}s`);
    if (animation) {
      // Keep the current phase when responsive photo widths change.
      root.style.setProperty('--photo-delay', '0s');
      animation.currentTime = progress * duration * 1000;
    }
  }

  function update() {
    const animated = !reducedMotion.matches && !manual;
    root.dataset.photoMode = animated ? 'animated' : 'manual';
    // Keep the repeated edge available when touch browsing begins near the seam.
    root.dataset.photoLoop = String(!reducedMotion.matches);
    root.dataset.photoRunning = String(animated && !stopped && !hovered && !focused && !touching && inView && pageActive && !document.hidden);
    viewport!.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight Home End Escape Enter');
    instructions!.textContent = (reducedMotion.matches ? 'Automatic movement is off for your reduced motion preference. '
      : stopped ? 'Automatic movement is stopped. Press Enter to resume when you leave this area. '
      : 'Photographs move continuously. Hover or focus this area to pause; movement resumes when you leave. Press Escape to stop movement until you press Enter. ') + manualInstructions;
  }

  function browseManually(focus = false) {
    if (focus) { focused = true; viewport!.focus({ preventScroll: true }); }
    if (manual) return;
    // Preserve the currently visible photograph when changing to native scrolling.
    const width = originals!.getBoundingClientRect().width;
    const transform = getComputedStyle(track!).transform;
    const x = transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m41;
    const left = width ? ((viewport!.scrollLeft - x) % width + width) % width : 0;
    manual = true;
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
    update();
  }

  function resumeWhenIdle() {
    if (manual && !reducedMotion.matches && !stopped && !hovered && !focused && !touching) play();
    else update();
  }

  function resumeAfterBrowsing() {
    window.clearTimeout(resumeTimer);
    // Allow native touch momentum to finish before resuming the slow drift.
    resumeTimer = window.setTimeout(resumeWhenIdle, 1800);
  }

  viewport.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch' || !hoverPointer.matches) return;
    hovered = true;
    update();
  });
  viewport.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch') return;
    hovered = false;
    resumeWhenIdle();
  });
  viewport.addEventListener('focusin', event => {
    if (touching && event.target === viewport) return;
    focused = true;
    update();
  });
  viewport.addEventListener('focusout', event => {
    if (event.relatedTarget instanceof Node && viewport.contains(event.relatedTarget)) return;
    focused = false;
    resumeWhenIdle();
  });
  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    // A touch can leave native focus here without keyboard focus being recorded.
    focused = true;
    update();
    if (event.key === 'Escape' || event.key === 'Enter') {
      event.preventDefault();
      stopped = event.key === 'Escape';
      resumeWhenIdle();
      return;
    }
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    browseManually();
    const step = viewport.clientWidth * .75;
    const left = event.key === 'Home' ? 0 : event.key === 'End' ? Math.max(0, originals.getBoundingClientRect().width - viewport.clientWidth)
      : viewport.scrollLeft + (event.key === 'ArrowRight' ? step : -step);
    viewport.scrollTo({ left, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });
  viewport.addEventListener('wheel', event => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey) browseManually(true);
  }, { passive: true });
  viewport.addEventListener('scroll', () => {
    if (!manual && viewport.scrollLeft !== 0) browseManually(true);
    if (manual && !focused) resumeAfterBrowsing();
  }, { passive: true });
  viewport.addEventListener('pointerdown', event => {
    touching = event.pointerType === 'touch' || event.pointerType === 'pen';
    if (touching) {
      window.clearTimeout(resumeTimer);
      hovered = false;
      browseManually();
      update();
    }
  }, { passive: true });
  const release = () => {
    if (!touching) return;
    touching = false;
    resumeAfterBrowsing();
  };
  window.addEventListener('pointerup', release, { passive: true });
  window.addEventListener('pointercancel', release, { passive: true });

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) browseManually();
    resumeWhenIdle();
  });
  hoverPointer.addEventListener('change', () => {
    hovered = hoverPointer.matches && viewport.matches(':hover');
    resumeWhenIdle();
  });
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pagehide', () => { pageActive = false; update(); });
  window.addEventListener('pageshow', () => { pageActive = true; touching = false; update(); });
  window.addEventListener('blur', release);

  const visibilityObserver = new IntersectionObserver(entries => {
    inView = entries.some(entry => entry.isIntersecting);
    update();
  }, { rootMargin: '100px' });
  visibilityObserver.observe(viewport);

  // Larger original images are decoded shortly before they enter the viewport.
  // Repeated slides share the same URLs, so the browser reuses its image cache.
  const imageObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      (entry.target as HTMLImageElement).loading = 'eager';
      imageObserver.unobserve(entry.target);
    });
  }, { root: viewport, rootMargin: '0px 100%' });
  viewport.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach(image => imageObserver.observe(image));

  const resizeObserver = new ResizeObserver(measure);
  resizeObserver.observe(originals);

  // The loop resumes at its existing phase after temporary hover or focus pauses.
  measure();
  update();
  root.dataset.photoSliderReady = 'true';
});
