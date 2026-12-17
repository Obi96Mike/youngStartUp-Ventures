import { onPage } from './page-lifecycle';
import { createCarouselRotation } from './testimonial-carousel';

onPage(signal => {
  const gallery = document.querySelector<HTMLElement>('[data-portrait-gallery]');
  const track = gallery?.querySelector<HTMLElement>('.portrait-stage');
  if (!gallery || !track) return;
  const kind = gallery.dataset.portraitGallery!;
  const profiles = kind === 'investor';
  if (profiles && (typeof HTMLDialogElement === 'undefined' || typeof HTMLDialogElement.prototype.showModal !== 'function')) return;
  const items = [...track.querySelectorAll<HTMLElement>(':scope > li')];
  if (items.length < 3) return;
  const buttons = items.map(item => item.querySelector<HTMLButtonElement>('[data-person-open], [data-show-speaker]')!);
  const controls = gallery.querySelector<HTMLElement>('[data-gallery-controls]')!;
  const pause = controls.querySelector<HTMLButtonElement>('[data-rotate]')!;
  const status = gallery.querySelector<HTMLElement>('[data-gallery-status]')!;
  const number = controls.querySelector<HTMLElement>('[data-keynote-number]');
  const marker = controls.querySelector<HTMLElement>('.position');
  if (marker) marker.style.width = 100 / items.length + '%';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const count = items.length;
  // Show both sides of the full lineup. For an even count the opposite
  // portrait has no unique side, so keep it behind the track as it wraps.
  const sideCount = Math.floor((count - 1) / 2);
  const profileLabels = buttons.map(button => button.getAttribute('aria-label')!);
  let current = 0;

  const rotate = createCarouselRotation(() => select(current + 1), (callback, delay) => {
    const id = window.setTimeout(callback, delay);
    return () => window.clearTimeout(id);
  });
  const syncMotion = () => {
    rotate.setBlocked('reduced', reduced.matches);
    rotate.setBlocked('hidden', document.hidden);
    rotate.setBlocked('profile', Boolean(track.querySelector('dialog[open]')));
    const focusArea = profiles ? track : gallery;
    rotate.setBlocked('focus', !!focusArea.querySelector(':focus-visible'));
    pause.hidden = reduced.matches;
  };
  function select(index: number, announce = false) {
    current = (index + count) % count;
    if (number) number.textContent = String(current + 1).padStart(2, '0');
    if (marker) marker.style.transform = 'translateX(' + current * 100 + '%)';
    const half = Math.floor(count / 2);
    items.forEach((item, i) => {
      // Use the shortest route around the circle and skip the transition
      // when a distant card wraps behind the stage to the opposite edge.
      const distance = (i - current + half + count) % count - half;
      const previous = Number(item.dataset.distance);
      item.toggleAttribute('data-wrapped', !Number.isFinite(previous) || Math.abs(previous - distance) > half);
      item.dataset.distance = String(distance);
      item.style.setProperty('--side', String(Math.sign(distance)));
      item.style.setProperty('--depth', String(Math.abs(distance)));
      item.toggleAttribute('data-far', Math.abs(distance) > sideCount);
      item.toggleAttribute('data-selected', i === current);
      // Keynotes have no detail dialog. Only their side cards need a selection button.
      if (!profiles) {
        buttons[i].hidden = i === current;
        return;
      }
      buttons[i].tabIndex = i === current ? 0 : -1;
      buttons[i].setAttribute('aria-label', i === current ? profileLabels[i] : 'Show ' + item.querySelector('h3')?.textContent);
      if (i === current) buttons[i].setAttribute('aria-current', 'true');
      else buttons[i].removeAttribute('aria-current');
    });
    if (announce) {
      status.textContent = [current + 1 + ' of ' + count, items[current].querySelector('h3')?.textContent,
        items[current].querySelector('.identity p')?.textContent].join('. ');
    }
    rotate.restart();
  }
  function setPlaying(enabled: boolean) {
    rotate.setEnabled(enabled);
    pause.toggleAttribute('data-paused', !enabled);
    pause.setAttribute('aria-label', (enabled ? 'Pause ' : 'Resume ') + kind + ' rotation');
  }

  select(current);
  gallery.toggleAttribute('data-gallery-ready', true);
  controls.hidden = false;
  gallery.querySelector<HTMLElement>('[data-gallery-help]')!.hidden = false;
  syncMotion();
  rotate.setBlocked('offscreen', true);
  const visible = new IntersectionObserver(([entry]) => {
    rotate.setBlocked('offscreen', entry.intersectionRatio < .4);
  }, { threshold: .4 });
  visible.observe(track);
  signal.addEventListener('abort', () => { visible.disconnect(); rotate.dispose(); }, { once: true });
  document.addEventListener('visibilitychange', syncMotion, { signal });
  reduced.addEventListener('change', syncMotion, { signal });
  gallery.addEventListener('focusin', syncMotion, { signal });
  gallery.addEventListener('keydown', syncMotion, { signal });
  gallery.addEventListener('focusout', () => queueMicrotask(syncMotion), { signal });
  track.addEventListener('close', syncMotion, { signal, capture: true });
  track.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') rotate.setBlocked('hover', true);
  }, { signal });
  track.addEventListener('pointerleave', () => rotate.setBlocked('hover', false), { signal });
  controls.querySelectorAll<HTMLButtonElement>('[data-step]').forEach(button => {
    button.addEventListener('click', () => select(current + Number(button.dataset.step), true), { signal });
  });
  pause.addEventListener('click', () => setPlaying(!rotate.enabled), { signal });

  // Capture on the button so a tap still reaches the profile handler.
  let swipe: { x: number; y: number; id: number } | undefined;
  let dragged = false;
  track.addEventListener('pointerdown', event => {
    const target = event.target as Element;
    const handle = target.closest('[data-person-open], [data-show-speaker]') ?? (profiles ? null : target.closest('article'));
    if (!handle || !event.isPrimary || event.button !== 0) return;
    dragged = false;
    handle.setPointerCapture(event.pointerId);
    swipe = { x: event.clientX, y: event.clientY, id: event.pointerId };
    rotate.setBlocked('swipe', true);
  }, { signal });
  track.addEventListener('pointermove', event => {
    if (!swipe || swipe.id !== event.pointerId) return;
    const dx = event.clientX - swipe.x;
    if (Math.abs(dx) < 6 && !dragged) return;
    dragged = true;
    if (reduced.matches) return;
    track.toggleAttribute('data-dragging', true);
    track.style.setProperty('--pull', Math.min(80, Math.max(-80, dx * .38)) + 'px');
  }, { signal });
  const finishSwipe = (event: PointerEvent) => {
    if (!swipe || event.pointerId !== swipe.id) return;
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;
    swipe = undefined;
    track.removeAttribute('data-dragging');
    track.style.removeProperty('--pull');
    rotate.setBlocked('swipe', false);
    if (event.type === 'pointerup' && Math.abs(dx) > Math.max(32, Math.abs(dy) * 1.25)) {
      dragged = true;
      select(current + (dx < 0 ? 1 : -1), true);
    }
  };
  track.addEventListener('pointerup', finishSwipe, { signal });
  track.addEventListener('pointercancel', finishSwipe, { signal });
  buttons.forEach((button, i) => {
    const poster = button.closest('article')!;
    poster.addEventListener('pointermove', event => {
      if (i !== current || reduced.matches || event.pointerType !== 'mouse' || swipe || poster.querySelector('dialog[open]')) return;
      const box = poster.getBoundingClientRect();
      poster.style.setProperty('--tilt-x', (0.5 - (event.clientY - box.top) / box.height) * 7 + 'deg');
      poster.style.setProperty('--tilt-y', ((event.clientX - box.left) / box.width - .5) * 9 + 'deg');
    }, { signal });
    const clearTilt = () => {
      poster.style.removeProperty('--tilt-x');
      poster.style.removeProperty('--tilt-y');
    };
    poster.addEventListener('pointerleave', clearTilt, { signal });
    poster.addEventListener('pointerdown', clearTilt, { signal });
    button.addEventListener('click', event => {
      const suppress = dragged && event.detail > 0;
      dragged = false;
      if (suppress || current !== i) {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (!suppress) select(i, true);
      }
    }, { signal, capture: true });
  });
  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey || track.querySelector('dialog[open]')) return;
    switch (event.key) {
      case 'ArrowLeft': select(current - 1, true); break;
      case 'ArrowRight': select(current + 1, true); break;
      case 'Home': select(0, true); break;
      case 'End': select(count - 1, true); break;
      case 'Escape': setPlaying(false); return;
      default: return;
    }
    event.preventDefault();
    if (profiles && track.contains(document.activeElement)) buttons[current].focus({ preventScroll: true });
  }, { signal });
});
