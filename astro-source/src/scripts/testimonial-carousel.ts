export interface CarouselGeometry {
  scrollLeft: number;
  width: number;
  scrollWidth: number;
  cards: readonly { start: number; end: number }[];
}

const SCROLL_TOLERANCE = 1;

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

function visibleRange(visible: number[], total: number): string {
  const first = visible[0];
  const last = visible.at(-1);
  if (first === undefined || last === undefined) return `${total} testimonials`;
  return `${first + 1}${first === last ? '' : `–${last + 1}`} of ${total}`;
}

/** Native scrolling remains available without scripts; enhancement adds buttons. */
function initialiseTestimonialCarousels(): void {
  document.querySelectorAll<HTMLElement>('[data-testimonial-carousel]').forEach(section => {
    if (section.dataset.carouselReady === 'true') return;
    const list = section.querySelector<HTMLElement>('[data-carousel-list]');
    const slides = list ? [...list.querySelectorAll<HTMLElement>('[data-carousel-slide]')] : [];
    const controls = section.querySelector<HTMLElement>('[data-carousel-controls]');
    const previous = section.querySelector<HTMLButtonElement>('[data-carousel-previous]');
    const next = section.querySelector<HTMLButtonElement>('[data-carousel-next]');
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
      if (requestedLeft !== undefined && Math.abs(state.left - requestedLeft) <= SCROLL_TOLERANCE) requestedLeft = undefined;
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
    const clearRequested = () => { requestedLeft = undefined; };

    const navigate = (direction: -1 | 1) => {
      const geometry = measure();
      const reference = requestedLeft ?? geometry.scrollLeft;
      const target = getCarouselTarget({ ...geometry, scrollLeft: reference }, direction);
      if (Math.abs(target - reference) <= SCROLL_TOLERANCE) return;
      requestedLeft = target;
      list.scrollTo({ left: target, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      const destination = getCarouselState({ ...geometry, scrollLeft: target });
      announcement.textContent = `Testimonials ${visibleRange(destination.visible, slides.length)}.`;
      scheduleUpdate();
    };

    previous.addEventListener('click', () => navigate(-1), { signal });
    next.addEventListener('click', () => navigate(1), { signal });
    list.addEventListener('scroll', () => {
      scheduleUpdate();
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(clearRequested, 180);
    }, { passive: true, signal });
    list.addEventListener('scrollend', clearRequested, { signal });
    list.addEventListener('pointerdown', clearRequested, { passive: true, signal });
    list.addEventListener('wheel', clearRequested, { passive: true, signal });
    list.addEventListener('keydown', clearRequested, { signal });

    const resized = () => { clearRequested(); scheduleUpdate(); };
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(resized);
    observer?.observe(list);
    slides.forEach(slide => observer?.observe(slide));
    window.addEventListener('resize', resized, { passive: true, signal });
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) {
        list.scrollTo({ left: list.scrollLeft, behavior: 'instant' });
        clearRequested();
        scheduleUpdate();
      }
    }, { signal });

    document.addEventListener('astro:before-swap', () => {
      listeners.abort();
      observer?.disconnect();
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
    }, { once: true, signal });

    section.dataset.carouselReady = 'true';
    section.classList.add('testimonials-carousel-ready');
    section.setAttribute('aria-roledescription', 'carousel');
    controls.hidden = false;
    update();
  });
}

if (typeof document !== 'undefined') {
  initialiseTestimonialCarousels();
  document.addEventListener('astro:page-load', initialiseTestimonialCarousels);
}
