import { onPage } from './page-lifecycle';
onPage((signal) => {
  document.querySelectorAll<HTMLElement>('[data-about-summit-video]').forEach(container => {
    const trigger = container.querySelector<HTMLButtonElement>('[data-summit-video-play]');
    const dialog = container.querySelector('dialog');
    const close = dialog?.querySelector<HTMLButtonElement>('[data-summit-video-close]');
    const player = dialog?.querySelector<HTMLElement>('[data-summit-video-player]');
    const template = dialog?.querySelector('template');
    if (!trigger || !dialog || !close || !player || !template) return;

    trigger.addEventListener('click', () => {
      if (dialog.open) return;
      dialog.showModal();
      player.replaceChildren(template.content.cloneNode(true));
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      player.replaceChildren();
      trigger.focus({ preventScroll: true });
    });
    window.addEventListener('pagehide', () => {
      if (dialog.open) {
        player.replaceChildren();
        dialog.close();
      }
    }, { signal });
    trigger.hidden = false;
  });
});
