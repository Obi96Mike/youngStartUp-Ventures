// All photographs remain available through native scrolling without this enhancement.
document.querySelectorAll<HTMLElement>('[data-conference-gallery]').forEach((root, galleryIndex) => {
  const viewport = root.querySelector<HTMLElement>('[data-photo-viewport]');
  const controls = root.querySelector<HTMLElement>('[data-photo-pagination]');
  const slides = [...root.querySelectorAll<HTMLElement>('[data-photo-slide]')];
  const status = root.querySelector<HTMLElement>('[data-photo-status]');
  const motionButton = root.querySelector<HTMLButtonElement>('[data-photo-motion]');
  const instructions = root.querySelector<HTMLElement>('[data-photo-instructions]');
  if (!viewport || !controls || slides.length < 2 || root.dataset.photoSliderReady === 'true') return;
  root.dataset.photoSliderReady = 'true';
  if (!viewport.id) viewport.id = `conference-photographs-${galleryIndex + 1}`;

  interface Page { left: number; first: number; last: number; }
  interface Drag { id: number; x: number; y: number; left: number; started: boolean; }
  interface Contact { id: number; x: number; y: number; intent: 'pending' | 'horizontal' | 'vertical'; }
  let pages: Page[] = [];
  let scrollFrame: number | null = null;
  let resizeFrame: number | null = null;
  let drag: Drag | null = null;
  let contact: Contact | null = null;
  const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const autoSupported = Boolean(motionButton && typeof window.IntersectionObserver === 'function');
  let autoTargets: number[] = [];
  let autoplayTimer: number | null = null;
  let direction = 1;
  let inView = false;
  const hoverSupported = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false;
  let hovered = hoverSupported && viewport.matches(':hover');
  let pageSuspended = false;
  let userPaused = Boolean(motion?.matches || root.contains(document.activeElement));
  let automaticScroll = false;
  let automaticTarget: number | null = null;
  let pointerIntention: 'play' | 'pause' | null = null;
  const manualInstructions = 'Swipe, drag, or use the photograph selectors to explore. When the photograph area is focused, use the Left and Right Arrow keys, Home or End.';
  const clamp = (value: number, max: number) => Math.max(0, Math.min(value, max));
  const buttons = () => [...controls.querySelectorAll<HTMLButtonElement>('.photo-page')];
  const range = (page: Page) => page.first === page.last
    ? `photograph ${page.first + 1}` : `photographs ${page.first + 1}–${page.last + 1}`;

  function autoAvailable() { return autoSupported && !motion?.matches && autoTargets.length > 1; }
  function canAdvance() { return autoAvailable() && !userPaused && !hovered && inView && !document.hidden && !pageSuspended && !drag && !contact; }
  function clearAutoplay() {
    if (autoplayTimer !== null) window.clearTimeout(autoplayTimer);
    autoplayTimer = null;
  }
  function stopAutomaticScroll() {
    if (!automaticScroll) return;
    automaticScroll = false;
    automaticTarget = null;
    viewport!.scrollTo({ left: viewport!.scrollLeft, behavior: 'auto' });
  }
  function updateMotionControl() {
    const available = autoAvailable();
    root.dataset.photoAutoplayState = !available ? 'manual' : userPaused ? 'paused' : canAdvance() ? 'playing' : 'suspended';
    if (motionButton) {
      const restoreFocus = !available && document.activeElement === motionButton;
      motionButton.hidden = !available;
      motionButton.setAttribute('aria-controls', viewport!.id);
      const label = userPaused || !available ? 'Play photos' : 'Pause photos';
      if (motionButton.textContent !== label) motionButton.textContent = label;
      if (restoreFocus) viewport!.focus({ preventScroll: true });
    }
    const intro = motion?.matches ? 'Automatic sliding is off for your reduced motion preference. '
      : available ? userPaused ? 'Automatic sliding is paused. Use Play photos to resume. '
      : 'Photographs advance automatically every five seconds. Hover to pause temporarily; focus or interact to stop. Use Play photos to resume. ' : '';
    if (instructions && instructions.textContent !== intro + manualInstructions) instructions.textContent = intro + manualInstructions;
  }
  function refreshAutoplay() {
    updateMotionControl();
    if (!canAdvance()) { clearAutoplay(); stopAutomaticScroll(); return; }
    // Scroll/layout notifications must not keep postponing an eligible step.
    if (autoplayTimer === null) autoplayTimer = window.setTimeout(advanceAutomatically, 5000);
  }
  function pauseByUser() { userPaused = true; refreshAutoplay(); }
  function advanceAutomatically() {
    autoplayTimer = null;
    if (!canAdvance()) { refreshAutoplay(); return; }
    const left = viewport!.scrollLeft;
    const next = () => direction > 0 ? autoTargets.find(target => target > left + 2)
      : [...autoTargets].reverse().find(target => target < left - 2);
    let target = next();
    if (target === undefined) { direction *= -1; target = next(); }
    if (target !== undefined) {
      automaticScroll = true;
      automaticTarget = target;
      viewport!.scrollTo({ left: target, behavior: 'smooth' });
    }
    refreshAutoplay();
  }

  function nearestPage() {
    let nearest = 0;
    pages.forEach((page, index) => {
      if (Math.abs(page.left - viewport!.scrollLeft) < Math.abs(pages[nearest].left - viewport!.scrollLeft)) nearest = index;
    });
    return nearest;
  }

  function updateActive() {
    if (scrollFrame !== null) window.cancelAnimationFrame(scrollFrame);
    scrollFrame = null;
    if (!pages.length) return;
    const active = nearestPage();
    buttons().forEach((button, index) => {
      if (index === active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }

  function scheduleActive() {
    if (document.hidden || pageSuspended) return;
    if (scrollFrame === null) scrollFrame = window.requestAnimationFrame(updateActive);
  }

  function recalculate() {
    resizeFrame = null;
    if (!viewport!.isConnected) return;
    stopAutomaticScroll();
    const focused = document.activeElement as HTMLElement | null;
    const restoreFocus = Boolean(focused && controls!.contains(focused));
    const focusedIndex = Number(focused?.closest<HTMLElement>('[data-photo-page]')?.dataset.photoPage ?? 0);
    const focusedFirst = pages[focusedIndex]?.first ?? 0;
    const bounds = viewport!.getBoundingClientRect();
    const positions = slides.map(slide => {
      const rect = slide.getBoundingClientRect();
      return { left: rect.left - bounds.left - viewport!.clientLeft + viewport!.scrollLeft, width: rect.width };
    });
    const max = Math.max(0, viewport!.scrollWidth - viewport!.clientWidth);
    if (max <= 2 || !positions[0].width || !viewport!.clientWidth) {
      if (restoreFocus) viewport!.focus({ preventScroll: true });
      controls!.hidden = true;
      controls!.replaceChildren();
      pages = [];
      autoTargets = [];
      refreshAutoplay();
      return;
    }

    const gap = Math.max(0, positions[1].left - positions[0].left - positions[0].width);
    const visible = Math.max(1, Math.floor((viewport!.clientWidth + gap + 1) / (positions[0].width + gap)));
    const targets: number[] = [];
    for (let index = 0; index < slides.length; index += visible) {
      const left = clamp(positions[index].left, max);
      if (!targets.length || Math.abs(left - targets[targets.length - 1]) > 2) targets.push(left);
    }
    if (Math.abs(targets[targets.length - 1] - max) > 2) targets.push(max);
    autoTargets = positions.map(position => clamp(position.left, max)).filter((left, index, values) => index === 0 || Math.abs(left - values[index - 1]) > 2);
    pages = targets.map(left => {
      const found = positions.findIndex(position => position.left >= left - 2);
      const first = found < 0 ? slides.length - 1 : found;
      return { left, first, last: Math.min(slides.length - 1, first + visible - 1) };
    });
    const nextButtons = pages.map((page, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'photo-page';
      button.dataset.photoPage = String(index);
      button.setAttribute('aria-controls', viewport!.id);
      button.setAttribute('aria-label', `Show ${range(page)}`);
      return button;
    });
    controls!.replaceChildren(...nextButtons);
    controls!.hidden = false;
    updateActive();
    if (restoreFocus) {
      let nextFocus = 0;
      pages.forEach((page, index) => {
        if (Math.abs(page.first - focusedFirst) < Math.abs(pages[nextFocus].first - focusedFirst)) nextFocus = index;
      });
      nextButtons[nextFocus].focus({ preventScroll: true });
    }
    refreshAutoplay();
  }

  function scheduleRecalculate() {
    if (resizeFrame === null) resizeFrame = window.requestAnimationFrame(recalculate);
  }

  function endDrag() {
    const previous = drag;
    drag = null;
    delete viewport!.dataset.photoDragging;
    if (previous) {
      try {
        if (viewport!.hasPointerCapture(previous.id)) viewport!.releasePointerCapture(previous.id);
      } catch { /* A detached or cancelled pointer may have already released capture. */ }
    }
  }

  function endContact(event: PointerEvent) {
    if (!contact || event.pointerId !== contact.id) return;
    if (event.type === 'pointerup' && contact.intent === 'pending') userPaused = true;
    contact = null;
    refreshAutoplay();
  }

  function goToPage(index: number) {
    const page = pages[index];
    if (!page) return;
    pauseByUser();
    endDrag();
    viewport!.scrollTo({ left: page.left, behavior: motion?.matches ? 'auto' : 'smooth' });
    if (status) status.textContent = `Showing ${range(page)} of ${slides.length}.`;
  }

  controls.addEventListener('click', event => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-photo-page]') : null;
    if (!button || !controls.contains(button)) return;
    goToPage(Number(button.dataset.photoPage));
  });
  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport || !pages.length || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    let next = -1;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = pages.length - 1;
    else if (event.key === 'ArrowRight') {
      next = pages.findIndex(page => page.left > viewport.scrollLeft + 2);
      if (next < 0) next = pages.length - 1;
    } else if (event.key === 'ArrowLeft') {
      next = 0;
      pages.forEach((page, index) => { if (page.left < viewport.scrollLeft - 2) next = index; });
    } else return;
    event.preventDefault();
    goToPage(next);
  });
  viewport.addEventListener('scroll', () => {
    if (automaticTarget !== null && Math.abs(viewport.scrollLeft - automaticTarget) <= 2) {
      automaticScroll = false;
      automaticTarget = null;
    }
    scheduleActive();
  }, { passive: true });
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
      if (event.isPrimary === false) return;
      if (event.pointerType === 'touch') hovered = false;
      contact = { id: event.pointerId, x: event.clientX, y: event.clientY, intent: 'pending' };
      refreshAutoplay();
      return;
    }
    pauseByUser();
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.isPrimary === false || !pages.length) return;
    if (event.target instanceof Element && event.target.closest('a, button, input, select, textarea')) return;
    const bounds = viewport.getBoundingClientRect();
    const x = event.clientX - bounds.left - viewport.clientLeft;
    const y = event.clientY - bounds.top - viewport.clientTop;
    if (x < 0 || y < 0 || x >= viewport.clientWidth || y >= viewport.clientHeight) return;
    endDrag();
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft, started: false };
    try { viewport.setPointerCapture(event.pointerId); } catch { endDrag(); }
  });
  viewport.addEventListener('pointermove', event => {
    if (contact && event.pointerId === contact.id && contact.intent === 'pending') {
      const x = Math.abs(event.clientX - contact.x);
      const y = Math.abs(event.clientY - contact.y);
      if (Math.max(x, y) >= 6) {
        contact.intent = x > y ? 'horizontal' : 'vertical';
        if (contact.intent === 'horizontal') pauseByUser();
      }
    }
    if (!drag || event.pointerId !== drag.id) return;
    const deltaX = event.clientX - drag.x;
    const deltaY = event.clientY - drag.y;
    if (!drag.started) {
      if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 6) return;
      if (Math.abs(deltaY) > Math.abs(deltaX)) { endDrag(); return; }
      drag.started = true;
      viewport.dataset.photoDragging = 'true';
      viewport.focus({ preventScroll: true });
    }
    event.preventDefault();
    viewport.scrollLeft = clamp(drag.left - deltaX, viewport.scrollWidth - viewport.clientWidth);
  });
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);
  viewport.addEventListener('lostpointercapture', endDrag);
  viewport.addEventListener('dragstart', event => event.preventDefault());
  viewport.addEventListener('wheel', event => {
    if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) pauseByUser();
  }, { passive: true });
  viewport.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hovered = true;
    refreshAutoplay();
  });
  viewport.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch') return;
    hovered = false;
    refreshAutoplay();
  });
  root.addEventListener('focusin', event => {
    if (contact && event.target instanceof Node && viewport.contains(event.target)) return;
    pauseByUser();
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented && !event.altKey && !event.ctrlKey && !event.metaKey) pauseByUser();
  });
  motionButton?.addEventListener('pointerdown', event => {
    if (event.button === 0 && event.isPrimary !== false) pointerIntention = userPaused ? 'play' : 'pause';
  }, { capture: true });
  motionButton?.addEventListener('pointercancel', () => { pointerIntention = null; });
  motionButton?.addEventListener('keydown', () => { pointerIntention = null; });
  motionButton?.addEventListener('click', event => {
    const action = event.detail > 0 && pointerIntention ? pointerIntention : userPaused ? 'play' : 'pause';
    pointerIntention = null;
    if (!autoAvailable()) return;
    userPaused = action === 'pause';
    // An explicit Play request overrides the current hover suspension. A new
    // pointer entry will pause normally again.
    if (action === 'play') hovered = false;
    refreshAutoplay();
  });
  window.addEventListener('pointerup', endContact);
  window.addEventListener('pointercancel', endContact);
  document.addEventListener('visibilitychange', refreshAutoplay);
  // A visible embedded preview may lose window focus while still being viewed.
  // Release input on blur; visibility and intersection determine suspension.
  window.addEventListener('blur', () => { pointerIntention = null; contact = null; endDrag(); refreshAutoplay(); });
  window.addEventListener('focus', refreshAutoplay);
  window.addEventListener('pagehide', () => {
    pageSuspended = true;
    contact = null;
    endDrag();
    if (scrollFrame !== null) window.cancelAnimationFrame(scrollFrame);
    if (resizeFrame !== null) window.cancelAnimationFrame(resizeFrame);
    scrollFrame = resizeFrame = null;
    refreshAutoplay();
  });
  window.addEventListener('pageshow', () => { pageSuspended = false; scheduleRecalculate(); });
  motion?.addEventListener('change', () => {
    userPaused = true;
    if (motion.matches) viewport.scrollTo({ left: viewport.scrollLeft, behavior: 'auto' });
    refreshAutoplay();
  });
  if (typeof window.ResizeObserver === 'function') {
    const observer = new window.ResizeObserver(scheduleRecalculate);
    observer.observe(viewport);
    observer.observe(slides[0]);
  } else window.addEventListener('resize', scheduleRecalculate, { passive: true });
  if (autoSupported) {
    const observer = new window.IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target !== viewport) continue;
        inView = entry.isIntersecting && entry.intersectionRatio >= .25;
        refreshAutoplay();
      }
    }, { threshold: [0, .25] });
    observer.observe(viewport);
  }
  recalculate();
});
