import { onPage } from './page-lifecycle';
import { dominantCardIndex } from './card-visibility';

onPage(signal => {
  const grid = document.querySelector<HTMLElement>('[data-card-grid]');
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll<HTMLElement>(':scope > article'));
  const header = document.querySelector<HTMLElement>('.site-header');
  const mobile = matchMedia('(max-width: 760px), (hover: none), (pointer: coarse)');
  let active = -1;
  let frame = 0;

  function select(index: number) {
    if (active === index) return;
    cards[active]?.removeAttribute('data-highlighted');
    active = index;
    cards[index]?.setAttribute('data-highlighted', '');
  }

  function measure() {
    frame = 0;
    if (!mobile.matches) return select(-1);
    const viewport = window.visualViewport;
    const offset = viewport?.offsetTop ?? 0;
    const top = Math.max(offset, header?.getBoundingClientRect().bottom ?? 0);
    const bottom = offset + (viewport?.height ?? window.innerHeight);
    const bounds = grid!.getBoundingClientRect();
    if (bounds.bottom <= top || bounds.top >= bottom) return;
    const next = dominantCardIndex(cards.map(card => card.getBoundingClientRect()), top, bottom, active);
    if (next >= 0) select(next);
  }

  function schedule() {
    if (!frame && mobile.matches) frame = requestAnimationFrame(measure);
  }

  // A tap can select a partly visible card. Touch swipes stay native and
  // resume tracking the reading position without leaving a sticky hover.
  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      if (mobile.matches) select(index);
    }, { signal });
    card.addEventListener('pointerenter', event => {
      if (mobile.matches && event.pointerType !== 'touch') select(index);
    }, { signal });
  });

  const passive = { signal, passive: true };
  window.addEventListener('scroll', schedule, passive);
  window.visualViewport?.addEventListener('resize', schedule, passive);
  window.visualViewport?.addEventListener('scroll', schedule, passive);
  mobile.addEventListener('change', () => mobile.matches ? schedule() : select(-1), { signal });
  const sizes = new ResizeObserver(schedule);
  sizes.observe(grid);
  if (header) sizes.observe(header);
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
  }, { once: true });
  schedule();
});
