import { onPage } from './page-lifecycle';

onPage(signal => {
  let stopActive: (() => void) | undefined;
  const stop = () => stopActive?.();
  window.addEventListener('pagehide', stop, { signal });
  signal.addEventListener('abort', stop, { once: true });

  document.querySelectorAll<HTMLElement>('[data-about-summit-video]').forEach(container => {
    const trigger = container.querySelector<HTMLButtonElement>('[data-summit-video-play]');
    const cover = container.querySelector<HTMLElement>('[data-video-cover]');
    const player = container.querySelector<HTMLElement>('[data-inline-video]');
    const embed = container.querySelector<HTMLTemplateElement>('template[data-embed-player]')?.content.querySelector('iframe');
    if (!trigger || !cover || !player || !embed) return;

    const notify = () => container.dispatchEvent(new CustomEvent('video:change', { bubbles: true }));
    const reset = () => {
      if (player.hidden) return;
      stopActive = undefined;
      player.replaceChildren();
      player.hidden = true;
      cover.hidden = false;
      notify();
    };

    trigger.addEventListener('click', () => {
      const frame = embed.cloneNode(true);
      if (!(frame instanceof HTMLIFrameElement)) return;
      stop();
      stopActive = reset;
      cover.hidden = true;
      player.hidden = false;
      player.replaceChildren(frame);
      frame.focus({ preventScroll: true });
      notify();
    }, { signal });

    container.closest('[data-carousel-slide]')?.addEventListener('testimonial:visibilitychange', event => {
      if (event instanceof CustomEvent && !event.detail.visible) reset();
    }, { signal });
    trigger.hidden = false;
  });
});
