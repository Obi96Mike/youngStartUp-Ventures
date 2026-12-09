import { isYouTubeVideoId } from '../lib/testimonials.ts';

/** A validated ID is the only visitor-independent input to the embed URL. */
export function getYouTubeEmbedUrl(videoId: unknown): string | null {
  if (!isYouTubeVideoId(videoId)) return null;
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&cc_load_policy=1`;
}

/** Coordinates native and embedded players without a third-party player API. */
export function createTestimonialPlayback() {
  let active: { owner: object; stop: () => void } | undefined;
  const stop = (owner?: object): boolean => {
    if (!active || (owner !== undefined && active.owner !== owner)) return false;
    const previous = active;
    active = undefined;
    previous.stop();
    return true;
  };
  return {
    start(owner: object, onStop: () => void) {
      if (active?.owner === owner) return;
      stop();
      active = { owner, stop: onStop };
    },
    stop,
    stopWithin(contains: (owner: object) => boolean) {
      if (active && contains(active.owner)) stop();
    },
    release(owner: object) {
      if (active?.owner === owner) active = undefined;
    },
  };
}

/** Delegation supports both the current document and later Astro page content. */
export function initialiseTestimonialMedia(root: Document): () => void {
  const playback = createTestimonialPlayback();
  const listeners = new AbortController();
  const { signal } = listeners;

  const pauseNative = (scope: ParentNode, selector = 'video') => {
    scope.querySelectorAll<HTMLVideoElement>(selector).forEach(video => {
      if (!video.paused) video.pause();
    });
  };
  const stopAll = () => {
    playback.stop();
    pauseNative(root, '[data-testimonial-media] video');
  };

  root.addEventListener('click', event => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const close = event.target.closest<HTMLButtonElement>('[data-youtube-close]');
    if (close) {
      const container = close.closest<HTMLElement>('[data-testimonial-youtube]');
      if (!container?.closest('[data-testimonial-media]')) return;
      event.preventDefault();
      if (playback.stop(container)) container.querySelector<HTMLAnchorElement>('[data-youtube-play]')?.focus({ preventScroll: true });
      return;
    }

    const play = event.target.closest<HTMLAnchorElement>('[data-youtube-play]');
    if (!play || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const container = play.closest<HTMLElement>('[data-testimonial-youtube]');
    const player = container?.querySelector<HTMLElement>('[data-youtube-player]');
    const closeButton = container?.querySelector<HTMLButtonElement>('[data-youtube-close]');
    const src = getYouTubeEmbedUrl(container?.dataset.youtubeId);
    if (!container?.closest('[data-testimonial-media]') || !player || !closeButton || !src) return;

    event.preventDefault();
    if (player.querySelector('iframe')) return;
    playback.start(container, () => {
      player.replaceChildren();
      player.hidden = true;
      closeButton.hidden = true;
      play.hidden = false;
    });

    // Creating and attaching the iframe happens only after this explicit click.
    const iframe = root.createElement('iframe');
    iframe.src = src;
    iframe.title = container.dataset.videoTitle?.trim() || 'Venture Summit video testimonial';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    player.replaceChildren(iframe);
    play.hidden = true;
    player.hidden = false;
    closeButton.hidden = false;
    iframe.focus({ preventScroll: true });
  }, { signal });

  root.addEventListener('play', event => {
    if (!(event.target instanceof HTMLVideoElement) || !event.target.closest('[data-testimonial-media]')) return;
    const video = event.target;
    if (root.hidden) {
      stopAll();
      video.pause();
      return;
    }
    playback.start(video, () => video.pause());
  }, { capture: true, signal });

  const releaseNative = (event: Event) => {
    if (event.target instanceof HTMLVideoElement) playback.release(event.target);
  };
  root.addEventListener('pause', releaseNative, { capture: true, signal });
  root.addEventListener('ended', releaseNative, { capture: true, signal });

  root.addEventListener('testimonial:visibilitychange', event => {
    if (!(event instanceof CustomEvent) || event.detail?.visible !== false || !(event.target instanceof Element)) return;
    const slide = event.target.closest<HTMLElement>('[data-carousel-slide], [data-testimonials-item]');
    if (!slide) return;
    playback.stopWithin(owner => owner instanceof Node && slide.contains(owner));
    pauseNative(slide);
  }, { signal });
  root.addEventListener('visibilitychange', () => { if (root.hidden) stopAll(); }, { signal });
  root.addEventListener('astro:before-swap', stopAll, { signal });
  root.defaultView?.addEventListener('pagehide', stopAll, { signal });

  return () => {
    stopAll();
    listeners.abort();
  };
}

if (typeof document !== 'undefined') initialiseTestimonialMedia(document);
