import Swiper from 'swiper';
import { EffectCreative } from 'swiper/modules';

const effect = (offset: number) => ({
  limitProgress: 2,
  prev: { translate: [offset, 0, 0], opacity: 1 },
  next: { translate: [offset, 0, 0], opacity: 0 },
});

export function mountDeck(section: HTMLElement, signal: AbortSignal) {
  const frame = section.querySelector<HTMLElement>('.testimonials-content')!;
  const list = frame.querySelector<HTMLUListElement>('[data-carousel-list]')!;
  const slides = Array.from(list.querySelectorAll<HTMLElement>('[data-carousel-slide]'));
  const controls = frame.querySelector<HTMLElement>('.deck-navigation')!;
  const number = controls.querySelector<HTMLElement>('[data-deck-number]')!;
  const status = frame.querySelector<HTMLElement>('[data-deck-status]')!;
  const cursor = frame.querySelector<HTMLElement>('.deck-cursor')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const speed = () => reduced.matches ? 0 : 500;
  let current = 0;

  // Swiper reorders nodes when it loops. Keep the gradient with its story.
  const tones = ['sky', 'cobalt', 'aqua', 'crimson'];
  slides.forEach((slide, index) => {
    slide.classList.add('swiper-slide');
    slide.dataset.tone = tones[index % tones.length];
  });
  section.dataset.deckReady = '';
  const deck = new Swiper(frame, {
    modules: [EffectCreative],
    wrapperClass: 'testimonials-list',
    loop: true,
    speed: speed(),
    effect: 'creative',
    creativeEffect: effect(14),
    breakpoints: { 768: { creativeEffect: effect(34) } },
    noSwipingSelector: '.deck-navigation, .story-linkedin, [data-inline-video]',
  });

  function sync() {
    const next = deck.realIndex;
    if (current !== next) {
      const outgoing = slides[current];
      if (outgoing.contains(document.activeElement)) list.focus({ preventScroll: true });
      outgoing.dispatchEvent(new CustomEvent('testimonial:visibilitychange', { bubbles: true, detail: { visible: false } }));
      current = next;
      status.textContent = `${current + 1} of ${slides.length}. ${slides[current].dataset.carouselName}`;
    }
    slides.forEach((slide, index) => {
      slide.inert = index !== current;
    });
    controls.dataset.tone = slides[current].dataset.tone;
    number.textContent = String(current + 1).padStart(2, '0');
  }
  sync();
  deck.on('realIndexChange', sync);
  controls.hidden = false;

  const interactive = 'a,button,iframe,video,.deck-navigation,.story-linkedin,[data-inline-video]';
  // Swiper cancels the click after a drag. Keep it from also opening a media player.
  frame.addEventListener('click', event => {
    if (event.defaultPrevented) event.stopPropagation();
  }, { capture: true, signal });
  frame.addEventListener('click', event => {
    if (!(event.target instanceof Element) || event.target.closest(interactive)) return;
    deck.slideNext();
  }, { signal });
  controls.addEventListener('click', event => {
    const button = event.target instanceof Element && event.target.closest<HTMLElement>('[data-deck-step]');
    if (!button) return;
    button.dataset.deckStep === '1' ? deck.slideNext() : deck.slidePrev();
  }, { signal });

  frame.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    switch (event.key) {
      case 'ArrowRight': deck.slideNext(); break;
      case 'ArrowLeft': deck.slidePrev(); break;
      case 'Home': deck.slideToLoop(0); break;
      case 'End': deck.slideToLoop(slides.length - 1); break;
      default: return;
    }
    event.preventDefault();
  }, { signal });

  function hideCursor() { frame.removeAttribute('data-show-cursor'); }
  frame.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reduced.matches || !(event.target instanceof Element)
      || event.target.closest(interactive)) return hideCursor();
    const box = frame.getBoundingClientRect();
    cursor.style.transform = `translate3d(${event.clientX - box.left}px,${event.clientY - box.top}px,0) translate(-44%,-44%)`;
    frame.setAttribute('data-show-cursor', '');
  }, { signal });
  frame.addEventListener('pointerleave', hideCursor, { signal });
  frame.addEventListener('pointercancel', hideCursor, { signal });
  reduced.addEventListener('change', () => {
    hideCursor();
    deck.params.speed = deck.originalParams.speed = speed();
  }, { signal });
  signal.addEventListener('abort', () => deck.destroy(), { once: true });
}
