import { onPage } from './page-lifecycle';

onPage(signal => {
  let stopActive: (() => void) | undefined;
  const stop = () => stopActive?.();
  window.addEventListener('pagehide', stop, { signal });
  signal.addEventListener('abort', stop, { once: true });

  document.querySelectorAll<HTMLElement>('[data-about-summit-video]').forEach(container => {
    const trigger = container.querySelector<HTMLButtonElement>('[data-summit-video-play]');
    const cover = container.querySelector<HTMLElement>('[data-video-cover]');
    const panel = container.querySelector<HTMLElement>('[data-inline-video]');
    const close = container.querySelector<HTMLButtonElement>('[data-summit-video-close]');
    const player = container.querySelector<HTMLElement>('[data-summit-video-player]');
    const template = container.querySelector('template');
    if (!trigger || !cover || !panel || !close || !player || !template) return;

    const notify = () => container.dispatchEvent(new CustomEvent('video:change', { bubbles: true }));
    const reset = () => {
      if (panel.hidden) return;
      stopActive = undefined;
      player.replaceChildren();
      panel.hidden = true;
      cover.hidden = false;
      notify();
    };
    const dismiss = () => {
      reset();
      trigger.focus({ preventScroll: true });
    };
    trigger.addEventListener('click', () => {
      stop();
      stopActive = reset;
      cover.hidden = true;
      panel.hidden = false;
      player.replaceChildren(template.content.cloneNode(true));
      close.focus({ preventScroll: true });
      notify();
    }, { signal });
    close.addEventListener('click', dismiss, { signal });
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape') dismiss();
    }, { signal });
    // Stop a reel that the visitor deliberately swipes out of the row.
    container.closest('[data-carousel-slide]')?.addEventListener('testimonial:visibilitychange', event => {
      if (event instanceof CustomEvent && !event.detail.visible) reset();
    }, { signal });
    trigger.hidden = false;
  });
});
