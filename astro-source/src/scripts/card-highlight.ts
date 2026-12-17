import { onPage } from './page-lifecycle';
import { dominantCardIndex } from './card-visibility';

onPage(signal => {
  const grid = document.querySelector<HTMLElement>('[data-card-grid]');
  if (!grid) return;
  grid.setAttribute('data-tracking', '');
  const cards = Array.from(grid.querySelectorAll<HTMLElement>(':scope > article'));
  // The event menu stays pinned above the West grid.
  const header = document.querySelector<HTMLElement>('.event-nav')
    ?? document.querySelector<HTMLElement>('.site-header');
  let active = -1;
  let frame = 0;
  let scrolled = false;
  let pointerX: number | undefined;

  function select(index: number) {
    if (active === index) return;
    cards[active]?.removeAttribute('data-highlighted');
    active = index;
    cards[index]?.setAttribute('data-highlighted', '');
  }

  const measure = () => {
    frame = 0;
    const viewport = window.visualViewport;
    const offset = viewport?.offsetTop ?? 0;
    const nav = header?.getBoundingClientRect();
    const top = nav && nav.top <= offset ? Math.max(offset, nav.bottom) : offset;
    const bottom = offset + (viewport?.height ?? window.innerHeight);
    const bounds = grid.getBoundingClientRect();
    const middle = (top + bottom) / 2;
    if (bounds.top > middle || bounds.bottom < middle) return select(-1);
    const column = pointerX ?? (bounds.left + bounds.right) / 2;
    select(dominantCardIndex(cards.map(card => card.getBoundingClientRect()), top, bottom, column));
  };

  function schedule() {
    if (scrolled && !frame) frame = requestAnimationFrame(measure);
  }

  function followScroll() {
    scrolled = true;
    schedule();
  }

  // Moving the pointer or tapping takes priority until the next scroll.
  // Touch drags never trigger hover or intercept native scrolling.
  cards.forEach((card, index) => {
    function point(event: MouseEvent) {
      pointerX = event.clientX;
      cancelAnimationFrame(frame);
      frame = 0;
      select(index);
    }
    card.addEventListener('click', point, { signal });
    card.addEventListener('pointermove', event => {
      if (event.pointerType !== 'touch') point(event);
    }, { signal });
  });
  grid.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch') return;
    pointerX = undefined;
    if (scrolled) schedule();
    else select(-1);
  }, { signal });

  const passive = { signal, passive: true };
  window.addEventListener('scroll', followScroll, passive);
  window.visualViewport?.addEventListener('scroll', followScroll, passive);
  window.visualViewport?.addEventListener('resize', schedule, passive);
  const sizes = new ResizeObserver(schedule);
  sizes.observe(grid);
  if (header) sizes.observe(header);
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
  }, { once: true });
});
