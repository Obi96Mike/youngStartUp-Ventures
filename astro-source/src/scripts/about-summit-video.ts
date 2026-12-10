import { isYouTubeVideoId } from '../lib/testimonials';

function initialiseAboutSummitVideos(root: Document) {
  root.querySelectorAll<HTMLElement>('[data-about-summit-video]').forEach(container => {
    if (container.dataset.videoReady) return;
    const videoId = container.dataset.videoId;
    const poster = container.querySelector<HTMLElement>('[data-summit-video-poster]');
    const player = container.querySelector<HTMLElement>('[data-summit-video-player]');
    const play = container.querySelector<HTMLButtonElement>('[data-summit-video-play]');
    const fallback = container.querySelector<HTMLAnchorElement>('[data-summit-video-fallback]');
    const controls = container.querySelector<HTMLElement>('[data-summit-video-controls]');
    const close = container.querySelector<HTMLButtonElement>('[data-summit-video-close]');
    const status = container.querySelector<HTMLElement>('[data-summit-video-status]');
    const error = container.querySelector<HTMLElement>('[data-summit-video-error]');
    if (!isYouTubeVideoId(videoId) || !poster || !player || !play || !fallback || !controls || !close || !status || !error) return;

    const stop = (restoreFocus: boolean) => {
      // Removing the frame stops audio and releases the third-party player.
      player.replaceChildren();
      player.hidden = true;
      player.removeAttribute('aria-busy');
      poster.hidden = false;
      controls.hidden = true;
      status.hidden = true;
      status.textContent = '';
      error.hidden = true;
      if (restoreFocus) play.focus({ preventScroll: true });
    };

    play.addEventListener('click', () => {
      if (player.querySelector('iframe')) return;
      const frame = root.createElement('iframe');
      frame.title = container.dataset.videoTitle?.trim() || 'youngStartup Ventures summit video';
      const loadOnly = container.hasAttribute('data-load-only');
      frame.allow = (loadOnly ? '' : 'autoplay; ') + 'encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=${loadOnly ? 0 : 1}&playsinline=1&rel=0&cc_load_policy=1`;
      frame.addEventListener('load', () => {
        if (!player.contains(frame)) return;
        player.removeAttribute('aria-busy');
        status.hidden = true;
        status.textContent = '';
      });
      frame.addEventListener('error', () => {
        if (!player.contains(frame)) return;
        stop(true);
        error.hidden = false;
      });
      error.hidden = true;
      status.textContent = 'Loading video…';
      status.hidden = false;
      player.setAttribute('aria-busy', 'true');
      poster.hidden = true;
      player.hidden = false;
      controls.hidden = false;
      player.replaceChildren(frame);
      frame.focus({ preventScroll: true });
    });
    close.addEventListener('click', () => stop(true));
    root.addEventListener('astro:before-swap', () => stop(false));
    root.defaultView?.addEventListener('pagehide', () => stop(false));
    fallback.hidden = true;
    play.hidden = false;
    container.dataset.videoReady = 'true';
  });
}

if (typeof document !== 'undefined') initialiseAboutSummitVideos(document);
