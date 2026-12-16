import Swiper from 'swiper';
import { EffectCreative } from 'swiper/modules';
import { createCarouselRotation } from './testimonial-carousel';

export function mountDeck(section: HTMLElement, signal: AbortSignal) {
  const frame = section.querySelector<HTMLElement>('.testimonials-content')!;
  const list = frame.querySelector<HTMLUListElement>('[data-carousel-list]')!;
  const slides = Array.from(list.querySelectorAll<HTMLElement>('[data-carousel-slide]'));
  const controls = frame.querySelector<HTMLElement>('.deck-navigation')!;
  const number = controls.querySelector<HTMLElement>('[data-deck-number]')!;
  const rotationButton = controls.querySelector<HTMLButtonElement>('[data-deck-rotation]')!;
  const status = frame.querySelector<HTMLElement>('[data-deck-status]')!;
  const cursor = frame.querySelector<HTMLElement>('.deck-cursor')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const speed = () => reduced.matches ? 0 : 500;
  let current = 0;
  let automatic = false;

  // Swiper reorders nodes when it loops. Keep the gradient with its story.
  const tones = ['sky', 'periwinkle', 'azure', 'cyan'];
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
    creativeEffect: {
      limitProgress: 2,
      prev: { translate: [-24, 0, 0], opacity: 0 },
      next: { translate: [24, 0, 0], opacity: 0 },
    },
    noSwipingSelector: '.deck-navigation, .story-linkedin, [data-inline-video]',
  });

  function sync() {
    const next = deck.realIndex;
    if (current !== next) {
      const outgoing = slides[current];
      if (outgoing.contains(document.activeElement)) list.focus({ preventScroll: true });
      outgoing.dispatchEvent(new CustomEvent('testimonial:visibilitychange', { bubbles: true, detail: { visible: false } }));
      current = next;
      // Only announce changes requested by the reader.
      if (!automatic) status.textContent = `${current + 1} of ${slides.length}. ${slides[current].dataset.carouselName}`;
      rotation.restart();
    }
    slides.forEach((slide, index) => {
      slide.inert = index !== current;
    });
    section.dataset.tone = slides[current].dataset.tone;
    number.textContent = String(current + 1).padStart(2, '0');
  }
  const rotation = createCarouselRotation(() => {
    automatic = true;
    try { deck.slideNext(); } finally { automatic = false; }
  }, (callback, delay) => {
    const timer = window.setTimeout(callback, delay);
    return () => window.clearTimeout(timer);
  });

  // Don't spend the first story's reading time while the visitor is at the hero.
  rotation.setBlocked('offscreen', true);
  const observer = new IntersectionObserver(([entry]) => {
    rotation.setBlocked('offscreen', entry.intersectionRatio < .5);
  }, { threshold: .5 });
  observer.observe(frame);
  const syncReading = () => {
    rotation.setBlocked('document', document.hidden);
    rotation.setBlocked('motion', reduced.matches);
    rotation.setBlocked('hover', section.hasAttribute('data-pause-on-hover') && frame.matches(':hover') && matchMedia('(hover: hover)').matches);
    rotation.setBlocked('focus', Boolean(frame.querySelector(':focus-visible')));
    rotation.setBlocked('media', Boolean(frame.querySelector('dialog[open], [data-inline-video]:not([hidden]), [data-story-linkedin]:not([hidden])')));
    rotationButton.disabled = reduced.matches;
  };
  syncReading();
  for (const event of ['mouseenter', 'mouseleave', 'focusin', 'keydown', 'video:change', 'linkedin:change']) {
    frame.addEventListener(event, syncReading, { signal });
  }
  frame.addEventListener('focusout', () => queueMicrotask(syncReading), { signal });
  frame.addEventListener('toggle', syncReading, { capture: true, signal });
  // A second tap may land on the controls or outside the slide during a swipe.
  // Release the hold even when Swiper doesn't receive the end of the gesture.
  frame.addEventListener('pointerdown', () => rotation.setBlocked('pointer', true), { signal });
  const releasePointer = () => rotation.setBlocked('pointer', false);
  window.addEventListener('pointerup', releasePointer, { capture: true, signal });
  window.addEventListener('pointercancel', releasePointer, { capture: true, signal });
  window.addEventListener('blur', releasePointer, { signal });
  document.addEventListener('visibilitychange', () => {
    releasePointer();
    syncReading();
  }, { signal });
  rotationButton.addEventListener('click', () => {
    syncReading();
    rotation.setEnabled(!rotation.enabled);
    const label = rotation.enabled ? 'Pause automatic rotation' : 'Resume automatic rotation';
    rotationButton.setAttribute('aria-label', label);
    rotationButton.title = label;
    rotationButton.toggleAttribute('data-paused', !rotation.enabled);
  }, { signal });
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
    syncReading();
  }, { signal });
  signal.addEventListener('abort', () => {
    rotation.dispose();
    observer.disconnect();
    deck.destroy();
  }, { once: true });
}
