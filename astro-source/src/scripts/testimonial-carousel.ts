export interface CarouselGeometry {
  scrollLeft: number;
  width: number;
  scrollWidth: number;
  cards: readonly { start: number; end: number }[];
}

const SCROLL_TOLERANCE = 1;
export const TESTIMONIAL_ROTATION_DELAY = 12_000;

/** Physical scroll limits and visible cards, including partially visible cards. */
export function getCarouselState(geometry: CarouselGeometry) {
  const maximum = Math.max(0, geometry.scrollWidth - geometry.width);
  const left = Math.max(0, Math.min(geometry.scrollLeft, maximum));
  const visible = geometry.width > 0
    ? geometry.cards.flatMap((card, index) => card.end > left && card.start < left + geometry.width ? [index] : [])
    : [];
  return {
    left,
    maximum,
    visible,
    atStart: left <= SCROLL_TOLERANCE,
    atEnd: maximum - left <= SCROLL_TOLERANCE,
  };
}

/** Move to the adjacent card alignment, rather than assuming equal card widths. */
export function getCarouselTarget(geometry: CarouselGeometry, direction: -1 | 1): number {
  const { left, maximum } = getCarouselState(geometry);
  const inset = geometry.cards[0]?.start ?? 0;
  const stops = geometry.cards.map(card => Math.max(0, Math.min(card.start - inset, maximum)));
  return direction === 1
    ? stops.find(stop => stop > left + SCROLL_TOLERANCE) ?? maximum
    : stops.findLast(stop => stop < left - SCROLL_TOLERANCE) ?? 0;
}

/** Only automatic rotation loops; manual previous/next retain physical ends. */
export function getCarouselAutomaticTarget(geometry: CarouselGeometry): number {
  return getCarouselState(geometry).atEnd ? 0 : getCarouselTarget(geometry, 1);
}

type RotationScheduler = (callback: () => void, delay: number) => () => void;

/** User pauses persist; temporary blockers restart a full reading interval. */
export function createCarouselRotation(advance: () => void, schedule: RotationScheduler, initiallyEnabled = true) {
  let enabled = initiallyEnabled;
  let disposed = false;
  let generation = 0;
  let cancelTimer: (() => void) | undefined;
  const blockers = new Set<string>();
  const cancel = () => {
    generation++;
    cancelTimer?.();
    cancelTimer = undefined;
  };
  const arm = () => {
    if (disposed || !enabled || blockers.size || cancelTimer) return;
    const token = generation;
    cancelTimer = schedule(() => {
      if (token !== generation || disposed || !enabled || blockers.size) return;
      cancelTimer = undefined;
      generation++;
      advance();
      arm();
    }, TESTIMONIAL_ROTATION_DELAY);
  };
  const restart = () => { cancel(); arm(); };
  arm();
  return {
    get enabled() { return enabled; },
    setEnabled(value: boolean) {
      if (disposed) return;
      enabled = value;
      restart();
    },
    setBlocked(reason: string, blocked: boolean) {
      if (disposed || blockers.has(reason) === blocked) return;
      if (blocked) blockers.add(reason);
      else blockers.delete(reason);
      restart();
    },
    restart,
    dispose() { disposed = true; enabled = false; cancel(); },
  };
}

function visibleRange(visible: number[], total: number): string {
  const first = visible[0];
  const last = visible.at(-1);
  if (first === undefined || last === undefined) return `${total} testimonials`;
  return `${first + 1}${first === last ? '' : `–${last + 1}`} of ${total}`;
}

/** Slow drift keeps native scrolling available and never clones interactive cards. */
export const TESTIMONIAL_SCROLL_SPEED = 8;

/** Keep the same gentle speed on slower foreground devices without a large catch-up jump. */
export function getTestimonialDriftDistance(previousTick: number | undefined, now: number, speed = TESTIMONIAL_SCROLL_SPEED): number {
  if (previousTick === undefined) return 0;
  return speed * Math.max(0, Math.min((now - previousTick) / 1000, 1));
}

/** Vertical page scrolling is not an attempt to operate a horizontal carousel. */
export function isHorizontalCarouselWheel(event: Pick<WheelEvent, 'deltaX' | 'deltaY' | 'shiftKey'>): boolean {
  return event.shiftKey && event.deltaY !== 0 || Math.abs(event.deltaX) > Math.abs(event.deltaY);
}

function initialiseTestimonialCarousels(): void {
  document.querySelectorAll<HTMLElement>('[data-testimonial-carousel]').forEach(section => {
    if (section.dataset.carouselReady === 'true') return;
    const list = section.querySelector<HTMLElement>('[data-carousel-list]');
    const slides = list ? [...list.querySelectorAll<HTMLElement>('[data-carousel-slide]')] : [];
    const announcement = section.querySelector<HTMLElement>('[data-carousel-announcement]');
    if (!list || slides.length < 2 || !announcement) return;

    const continuousMotion = section.dataset.carouselAutoplay === 'continuous';
    const motionToggle = section.querySelector<HTMLButtonElement>('[data-carousel-motion-toggle]');
    const motionLabel = motionToggle?.querySelector<HTMLElement>('[data-carousel-motion-label]');
    const pauseIcon = motionToggle?.querySelector<HTMLElement>('[data-carousel-pause-icon]');
    const playIcon = motionToggle?.querySelector<HTMLElement>('[data-carousel-play-icon]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listeners = new AbortController();
    const { signal } = listeners;
    const blockers = new Set<string>();
    const visibility = new Map<HTMLElement, boolean>();
    let cards: CarouselGeometry['cards'] = [];
    let animationFrame: number | undefined;
    let updateFrame: number | undefined;
    let manualTimer: number | undefined;
    let requestedLeft: number | undefined;
    let lastTick: number | undefined;
    let lastUiUpdate = 0;
    let restUntil = 0;
    let offset = list.scrollLeft;
    let direction: -1 | 1 = 1;
    let pointerStart: { x: number; y: number } | undefined;
    let horizontalPointer = false;
    let stopped = false;
    let disposed = false;

    const geometry = (): CarouselGeometry => ({
      scrollLeft: list.scrollLeft,
      width: list.clientWidth,
      scrollWidth: list.scrollWidth,
      cards,
    });
    const measureCards = () => {
      list.style.removeProperty('--testimonial-drift-offset');
      const viewportLeft = list.getBoundingClientRect().left + list.clientLeft;
      const scrollLeft = list.scrollLeft;
      cards = slides.map(slide => {
        const rect = slide.getBoundingClientRect();
        return { start: rect.left - viewportLeft + scrollLeft, end: rect.right - viewportLeft + scrollLeft };
      });
      offset = list.scrollLeft;
    };
    const canMove = () => !disposed && !stopped && !reducedMotion.matches && !blockers.size;
    const stopFrame = () => {
      if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame);
      animationFrame = undefined;
      lastTick = undefined;
      list.style.removeProperty('--testimonial-drift-offset');
    };
    const drift = (now: number) => {
      animationFrame = undefined;
      if (!canMove()) return;
      const distance = getTestimonialDriftDistance(lastTick, now, continuousMotion ? 12 : TESTIMONIAL_SCROLL_SPEED);
      lastTick = now;
      const maximum = Math.max(0, list.scrollWidth - list.clientWidth);
      if (now >= restUntil && maximum > SCROLL_TOLERANCE) {
        offset = Math.max(0, Math.min(maximum, offset + direction * distance));
        list.scrollLeft = offset;
        // Some engines round scrollLeft to physical pixels. Retain the small
        // fractional remainder visually so a slow row does not step or jitter.
        if (continuousMotion) list.style.setProperty('--testimonial-drift-offset', `${list.scrollLeft - offset}px`);
        if (offset >= maximum || offset <= 0 && direction === -1) {
          // A brief rest and reversal avoids an abrupt rewind or duplicated links.
          direction = direction === 1 ? -1 : 1;
          restUntil = now + 4000;
        }
      }
      if (now - lastUiUpdate >= 160) {
        lastUiUpdate = now;
        update();
      }
      animationFrame = window.requestAnimationFrame(drift);
    };
    const syncMotion = () => {
      const moving = canMove();
      section.dataset.carouselMoving = String(moving);
      section.dataset.carouselPaused = String(stopped);
      if (motionToggle) {
        motionToggle.hidden = reducedMotion.matches || list.scrollWidth - list.clientWidth <= SCROLL_TOLERANCE;
        if (motionLabel) motionLabel.textContent = stopped ? 'Resume movement' : 'Pause movement';
        pauseIcon?.toggleAttribute('hidden', stopped);
        playIcon?.toggleAttribute('hidden', !stopped);
      }
      if (reducedMotion.matches) list.removeAttribute('aria-keyshortcuts');
      else list.setAttribute('aria-keyshortcuts', stopped ? 'Enter' : 'Escape');
      if (moving && animationFrame === undefined) {
        offset = list.scrollLeft;
        lastTick = undefined;
        animationFrame = window.requestAnimationFrame(drift);
      } else if (!moving) stopFrame();
    };
    const block = (reason: string, blocked: boolean) => {
      if (blockers.has(reason) === blocked) return;
      if (blocked) blockers.add(reason);
      else blockers.delete(reason);
      syncMotion();
    };
    const update = () => {
      updateFrame = undefined;
      const state = getCarouselState(geometry());
      block('fits', state.maximum <= SCROLL_TOLERANCE);
      if (requestedLeft !== undefined && Math.abs(state.left - requestedLeft) <= SCROLL_TOLERANCE) requestedLeft = undefined;
      slides.forEach((slide, index) => {
        const visible = state.visible.includes(index);
        if (visibility.get(slide) === visible) return;
        visibility.set(slide, visible);
        slide.dispatchEvent(new CustomEvent('testimonial:visibilitychange', { bubbles: true, detail: { visible } }));
      });
    };
    const scheduleUpdate = () => {
      if (updateFrame === undefined && animationFrame === undefined) updateFrame = window.requestAnimationFrame(update);
    };
    const holdAfterInteraction = () => {
      block('manual', true);
      if (manualTimer !== undefined) window.clearTimeout(manualTimer);
      // Give touch and scrollbar users time to read before the quiet drift resumes.
      manualTimer = window.setTimeout(() => { manualTimer = undefined; block('manual', false); }, continuousMotion ? 4000 : 20_000);
    };
    const interruptScroll = () => {
      if (requestedLeft !== undefined) list.scrollTo({ left: list.scrollLeft, behavior: 'instant' });
      requestedLeft = undefined;
      offset = list.scrollLeft;
    };
    const navigate = (step: -1 | 1) => {
      holdAfterInteraction();
      const current = geometry();
      const reference = requestedLeft ?? current.scrollLeft;
      const target = getCarouselTarget({ ...current, scrollLeft: reference }, step);
      requestedLeft = target;
      list.scrollTo({ left: target, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      const destination = getCarouselState({ ...current, scrollLeft: target });
      announcement.textContent = `Testimonials ${visibleRange(destination.visible, slides.length)}.`;
      scheduleUpdate();
    };
    const interact = () => { holdAfterInteraction(); interruptScroll(); };
    const syncDialogPause = () => {
      block('dialog', Boolean(document.querySelector('dialog[data-testimonial-story][open]')));
      // Opening or closing a top-layer dialog can change hover/focus without
      // pointer movement. Reconcile both before the next animation frame.
      syncHoverPause();
      syncFocusPause();
    };
    const syncDocumentVisibility = () => block('document', document.hidden);
    const isCarouselInteraction = (target: EventTarget | null) => target instanceof Node
      && list.contains(target);
    const syncHoverPause = () => block('hover', !continuousMotion && window.matchMedia('(hover: hover)').matches
      && list.matches(':hover'));
    // A touch or mouse activation can leave DOM focus behind after closing a
    // story. Only keyboard-visible focus should hold the row indefinitely.
    const syncFocusPause = () => block('focus', list.matches(':focus-visible')
      || Boolean(list.querySelector(':focus-visible')));

    list.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') syncHoverPause();
    }, { passive: true, signal });
    list.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'touch') syncHoverPause();
    }, { passive: true, signal });
    list.addEventListener('pointerdown', () => {
      queueMicrotask(() => { if (!disposed) syncFocusPause(); });
    }, { passive: true, signal });
    section.addEventListener('focusin', syncFocusPause, { signal });
    section.addEventListener('focusout', () => {
      queueMicrotask(() => { if (!disposed) syncFocusPause(); });
    }, { signal });
    list.addEventListener('scroll', scheduleUpdate, { passive: true, signal });
    list.addEventListener('scrollend', () => { requestedLeft = undefined; scheduleUpdate(); }, { signal });
    list.addEventListener('pointerdown', event => {
      if (!continuousMotion) { interact(); return; }
      pointerStart = { x: event.clientX, y: event.clientY };
      horizontalPointer = false;
      block('pointer', true);
      interruptScroll();
    }, { passive: true, signal });
    const trackPointer = (event: PointerEvent) => {
      if (!pointerStart) return;
      const x = Math.abs(event.clientX - pointerStart.x);
      const y = Math.abs(event.clientY - pointerStart.y);
      if (x > 8 && x > y) horizontalPointer = true;
    };
    const releasePointer = (event: PointerEvent) => {
      if (!blockers.has('pointer')) return;
      trackPointer(event);
      if (horizontalPointer) holdAfterInteraction();
      pointerStart = undefined;
      horizontalPointer = false;
      block('pointer', false);
    };
    window.addEventListener('pointermove', trackPointer, { passive: true, signal });
    window.addEventListener('pointerup', releasePointer, { passive: true, signal });
    window.addEventListener('pointercancel', releasePointer, { passive: true, signal });
    list.addEventListener('wheel', event => {
      if (!continuousMotion || isHorizontalCarouselWheel(event)) interact();
    }, { passive: true, signal });
    motionToggle?.addEventListener('click', () => {
      stopped = !stopped;
      interruptScroll();
      if (!stopped) {
        if (manualTimer !== undefined) window.clearTimeout(manualTimer);
        manualTimer = undefined;
        restUntil = 0;
        block('manual', false);
      }
      syncMotion();
      announcement.textContent = stopped ? 'Automatic testimonial movement paused.' : 'Automatic testimonial movement resumed.';
    }, { signal });
    section.addEventListener('keydown', event => {
      // Escape belongs to an open dialog, not to the row behind it. Treating
      // that key as a carousel pause leaves auto motion stopped after closing.
      if (!(event.target instanceof Element) || event.target.closest('dialog') || !isCarouselInteraction(event.target)) return;
      syncFocusPause();
      if (event.key === 'Escape') {
        stopped = true;
        interruptScroll();
        syncMotion();
        announcement.textContent = 'Automatic testimonial movement paused.';
        return;
      }
      if (event.target !== list) return;
      if (event.key === 'Enter' && stopped && !reducedMotion.matches) {
        event.preventDefault();
        stopped = false;
        syncMotion();
        announcement.textContent = 'Automatic testimonial movement will resume when focus leaves this area.';
      } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        navigate(event.key === 'ArrowRight' ? 1 : -1);
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        interact();
        list.scrollTo({ left: event.key === 'Home' ? 0 : list.scrollWidth - list.clientWidth, behavior: 'instant' });
        scheduleUpdate();
      }
    }, { signal });

    const inViewport = () => {
      const bounds = list.getBoundingClientRect();
      return bounds.bottom > 0 && bounds.top < window.innerHeight && bounds.right > 0 && bounds.left < window.innerWidth;
    };
    const viewportObserver = typeof IntersectionObserver === 'undefined' ? undefined : new IntersectionObserver(entries => {
      entries.forEach(entry => block('offscreen', !entry.isIntersecting));
    });
    viewportObserver?.observe(list);
    if (!viewportObserver) window.addEventListener('scroll', () => block('offscreen', !inViewport()), { passive: true, signal });
    const dialogObserver = typeof MutationObserver === 'undefined' ? undefined : new MutationObserver(records => {
      if (records.some(record => record.target instanceof Element && record.target.matches('dialog[data-testimonial-story]'))) syncDialogPause();
    });
    if (document.body) dialogObserver?.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
    document.addEventListener('visibilitychange', syncDocumentVisibility, { signal });
    document.addEventListener('play', event => {
      if (event.target instanceof HTMLVideoElement && event.target.closest('[data-testimonial-media]')) holdAfterInteraction();
    }, { capture: true, signal });
    window.addEventListener('pagehide', () => block('page', true), { signal });
    window.addEventListener('pageshow', () => { block('page', false); syncDocumentVisibility(); }, { signal });

    const resized = () => { measureCards(); update(); syncMotion(); };
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(resized);
    observer?.observe(list);
    slides.forEach(slide => observer?.observe(slide));
    window.addEventListener('resize', resized, { passive: true, signal });
    reducedMotion.addEventListener('change', syncMotion, { signal });

    document.addEventListener('astro:before-swap', () => {
      disposed = true;
      stopFrame();
      listeners.abort();
      observer?.disconnect();
      viewportObserver?.disconnect();
      dialogObserver?.disconnect();
      if (updateFrame !== undefined) window.cancelAnimationFrame(updateFrame);
      if (manualTimer !== undefined) window.clearTimeout(manualTimer);
      delete section.dataset.carouselReady;
      delete section.dataset.carouselMoving;
      delete section.dataset.carouselPaused;
    }, { once: true, signal });

    section.dataset.carouselReady = 'true';
    section.classList.add('testimonials-carousel-ready');
    section.setAttribute('aria-roledescription', 'carousel');
    measureCards();
    syncHoverPause();
    syncFocusPause();
    block('offscreen', !inViewport());
    syncDocumentVisibility();
    syncDialogPause();
    update();
    syncMotion();
  });
}

if (typeof document !== 'undefined') {
  initialiseTestimonialCarousels();
  document.addEventListener('astro:page-load', initialiseTestimonialCarousels);
}
