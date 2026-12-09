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

/** Native scrolling remains available without scripts; rotation has an explicit control. */
function initialiseTestimonialCarousels(): void {
  document.querySelectorAll<HTMLElement>('[data-testimonial-carousel]').forEach(section => {
    if (section.dataset.carouselReady === 'true') return;
    const list = section.querySelector<HTMLElement>('[data-carousel-list]');
    const slides = list ? [...list.querySelectorAll<HTMLElement>('[data-carousel-slide]')] : [];
    const controls = section.querySelector<HTMLElement>('[data-carousel-controls]');
    const previous = section.querySelector<HTMLButtonElement>('[data-carousel-previous]');
    const next = section.querySelector<HTMLButtonElement>('[data-carousel-next]');
    const toggle = section.querySelector<HTMLButtonElement>('[data-carousel-toggle]');
    const position = section.querySelector<HTMLElement>('[data-carousel-position]');
    const announcement = section.querySelector<HTMLElement>('[data-carousel-announcement]');
    if (!list || slides.length < 2 || !controls || !previous || !next || !position || !announcement) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listeners = new AbortController();
    const { signal } = listeners;
    const visibility = new Map<HTMLElement, boolean>();
    let frame: number | undefined;
    let settleTimer: number | undefined;
    let requestedLeft: number | undefined;
    let automaticScroll = false;
    let togglePointerIntent: boolean | undefined;

    const measure = (): CarouselGeometry => {
      const viewportLeft = list.getBoundingClientRect().left + list.clientLeft;
      const scrollLeft = list.scrollLeft;
      return {
        scrollLeft,
        width: list.clientWidth,
        scrollWidth: list.scrollWidth,
        cards: slides.map(slide => {
          const rect = slide.getBoundingClientRect();
          return { start: rect.left - viewportLeft + scrollLeft, end: rect.right - viewportLeft + scrollLeft };
        }),
      };
    };

    const update = () => {
      frame = undefined;
      const state = getCarouselState(measure());
      previous.disabled = state.atStart;
      next.disabled = state.atEnd;
      position.textContent = visibleRange(state.visible, slides.length);
      const fits = state.maximum <= SCROLL_TOLERANCE;
      rotation.setBlocked('fits', fits);
      if (toggle) toggle.hidden = fits;
      if (requestedLeft !== undefined && Math.abs(state.left - requestedLeft) <= SCROLL_TOLERANCE) clearRequested();
      slides.forEach((slide, index) => {
        const visible = state.visible.includes(index);
        if (visibility.get(slide) === visible) return;
        visibility.set(slide, visible);
        // Media owners may stop playback here. The carousel never loads providers.
        slide.dispatchEvent(new CustomEvent('testimonial:visibilitychange', { bubbles: true, detail: { visible } }));
      });
    };
    const scheduleUpdate = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(update);
    };
    const clearRequested = () => { requestedLeft = undefined; automaticScroll = false; };
    const interruptScroll = () => {
      if (requestedLeft !== undefined) list.scrollTo({ left: list.scrollLeft, behavior: 'instant' });
      clearRequested();
      scheduleUpdate();
    };

    const navigate = (direction: -1 | 1, automatic = false) => {
      const geometry = measure();
      const reference = requestedLeft ?? geometry.scrollLeft;
      const target = automatic
        ? getCarouselAutomaticTarget({ ...geometry, scrollLeft: reference })
        : getCarouselTarget({ ...geometry, scrollLeft: reference }, direction);
      if (Math.abs(target - reference) <= SCROLL_TOLERANCE) return;
      requestedLeft = target;
      automaticScroll = automatic;
      // Loop directly to the first card instead of animating a long rewind.
      list.scrollTo({ left: target, behavior: reducedMotion.matches || (automatic && target < reference) ? 'instant' : 'smooth' });
      if (!automatic) {
        const destination = getCarouselState({ ...geometry, scrollLeft: target });
        announcement.textContent = `Testimonials ${visibleRange(destination.visible, slides.length)}.`;
      }
      scheduleUpdate();
    };

    const rotation = createCarouselRotation(() => {
      syncDialogPause();
      if (!document.hidden && !document.querySelector('dialog[data-testimonial-story][open]')) navigate(1, true);
    }, (callback, delay) => {
      const timer = window.setTimeout(callback, delay);
      return () => window.clearTimeout(timer);
    }, Boolean(toggle) && !reducedMotion.matches);
    const renderToggle = () => {
      if (!toggle) return;
      toggle.textContent = rotation.enabled ? 'Pause' : 'Play';
      toggle.setAttribute('aria-label', rotation.enabled ? 'Pause automatic testimonial scrolling' : 'Play automatic testimonial scrolling');
    };
    const pause = () => {
      rotation.setEnabled(false);
      if (automaticScroll) interruptScroll();
      renderToggle();
    };
    const block = (reason: string, blocked: boolean) => {
      rotation.setBlocked(reason, blocked);
      if (blocked && automaticScroll) interruptScroll();
    };
    const syncDialogPause = () => {
      const open = Boolean(document.querySelector('dialog[data-testimonial-story][open]'));
      block('dialog', open);
      if (open) interruptScroll();
    };
    const syncDocumentVisibility = () => block('document', document.hidden);
    const interact = () => { pause(); interruptScroll(); };

    previous.addEventListener('click', () => { pause(); navigate(-1); }, { signal });
    next.addEventListener('click', () => { pause(); navigate(1); }, { signal });
    toggle?.addEventListener('pointerdown', () => { togglePointerIntent = rotation.enabled; }, { signal });
    toggle?.addEventListener('pointercancel', () => { togglePointerIntent = undefined; }, { signal });
    toggle?.addEventListener('keydown', () => { togglePointerIntent = undefined; }, { signal });
    toggle?.addEventListener('click', () => {
      // Pointer focus can pause before click. Honor the action shown on press.
      const wasEnabled = togglePointerIntent ?? rotation.enabled;
      togglePointerIntent = undefined;
      if (wasEnabled) pause();
      else {
        rotation.setBlocked('hover', false);
        rotation.setEnabled(true);
        renderToggle();
      }
    }, { signal });
    section.addEventListener('pointerenter', () => block('hover', true), { passive: true, signal });
    section.addEventListener('pointerleave', () => block('hover', false), { passive: true, signal });
    section.addEventListener('focusin', pause, { signal });
    list.addEventListener('scroll', () => {
      scheduleUpdate();
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(clearRequested, 180);
    }, { passive: true, signal });
    list.addEventListener('scrollend', clearRequested, { signal });
    list.addEventListener('pointerdown', interact, { passive: true, signal });
    list.addEventListener('wheel', interact, { passive: true, signal });
    list.addEventListener('keydown', interact, { signal });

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
      if (event.target instanceof HTMLVideoElement && event.target.closest('[data-testimonial-media]')) pause();
    }, { capture: true, signal });
    window.addEventListener('pagehide', () => block('document', true), { signal });
    window.addEventListener('pageshow', syncDocumentVisibility, { signal });

    const resized = () => { interruptScroll(); rotation.restart(); };
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(resized);
    observer?.observe(list);
    slides.forEach(slide => observer?.observe(slide));
    window.addEventListener('resize', resized, { passive: true, signal });
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) {
        pause();
        interruptScroll();
      }
    }, { signal });

    document.addEventListener('astro:before-swap', () => {
      rotation.dispose();
      listeners.abort();
      observer?.disconnect();
      viewportObserver?.disconnect();
      dialogObserver?.disconnect();
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
      delete section.dataset.carouselReady;
    }, { once: true, signal });

    section.dataset.carouselReady = 'true';
    section.classList.add('testimonials-carousel-ready');
    section.setAttribute('aria-roledescription', 'carousel');
    controls.hidden = false;
    block('hover', section.matches(':hover'));
    block('offscreen', !inViewport());
    syncDocumentVisibility();
    syncDialogPause();
    if (section.contains(document.activeElement)) pause();
    renderToggle();
    update();
  });
}

if (typeof document !== 'undefined') {
  initialiseTestimonialCarousels();
  document.addEventListener('astro:page-load', initialiseTestimonialCarousels);
}
