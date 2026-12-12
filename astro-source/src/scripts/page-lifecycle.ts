// Astro reuses loaded modules when it swaps pages. Mount once per new body.
export function onPage(mount: (signal: AbortSignal) => void) {
  let body: HTMLElement | undefined;
  let controller: AbortController;
  function start() {
    if (body === document.body) return;
    body = document.body;
    controller = new AbortController();
    mount(controller.signal);
  }
  document.addEventListener('astro:before-swap', () => controller?.abort());
  document.addEventListener('astro:page-load', start);
  start();
}
