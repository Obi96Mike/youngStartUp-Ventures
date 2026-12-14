import { onPage } from './page-lifecycle.ts';
import { isLinkedInEmbedUrl, isYouTubeVideoId } from '../lib/testimonials.ts';

/** A validated ID is the only visitor-independent input to the embed URL. */
export function getYouTubeEmbedUrl(videoId: unknown): string | null {
  if (!isYouTubeVideoId(videoId)) return null;
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`;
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

export function getTestimonialStoryNavigation(storyIds: readonly string[], currentId: string) {
  const index = storyIds.indexOf(currentId);
  return {
    previous: index > 0 ? storyIds[index - 1] : null,
    next: index >= 0 && index < storyIds.length - 1 ? storyIds[index + 1] : null,
  };
}

interface StoryEffects<Story, Trigger> {
  show: (story: Story) => boolean;
  close: (story: Story) => void;
  start: (story: Story) => void;
  stop: (story: Story) => void;
  restoreFocus: (trigger: Trigger) => void;
}

type StoryTrigger = HTMLButtonElement | HTMLAnchorElement;

/** Keeps the original reel as the return target throughout story navigation. */
export function createTestimonialStorySession<Story extends object, Trigger extends object>(effects: StoryEffects<Story, Trigger>) {
  let current: Story | undefined;
  let origin: Trigger | undefined;

  const open = (story: Story, trigger?: Trigger): boolean => {
    if (current === story) return true;
    // Focus the new modal before closing the old one, so native close does not
    // briefly restore focus to a reel and scroll the horizontal collection.
    if (!effects.show(story)) return false;
    const previous = current;
    current = story;
    if (trigger) origin = trigger;
    if (previous) {
      effects.stop(previous);
      effects.close(previous);
    }
    effects.start(story);
    return true;
  };
  const finish = (closeDialog: boolean, restoreFocus: boolean) => {
    const previous = current;
    const trigger = origin;
    current = undefined;
    origin = undefined;
    if (!previous) return;
    effects.stop(previous);
    if (closeDialog) effects.close(previous);
    if (restoreFocus && trigger) effects.restoreFocus(trigger);
  };

  return {
    get current() { return current; },
    open(story: Story, trigger: Trigger) { return open(story, trigger); },
    navigate(story: Story) { return current ? open(story) : false; },
    close(restoreFocus = true) { finish(true, restoreFocus); },
    didClose(story: Story) {
      // Native close events can arrive after a subsequent story has opened.
      if (current === story) finish(false, true);
    },
    suspend() { if (current) effects.stop(current); },
  };
}

/** Delegation supports both the current document and later Astro page content. */
export function initialiseTestimonialMedia(root: Document): () => void {
  const playback = createTestimonialPlayback();
  const listeners = new AbortController();
  const { signal } = listeners;

  const isPlainActivation = (event: MouseEvent) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  const collectionOf = (element: Element) => element.closest<HTMLElement>('[data-testimonial-collection]');
  const storyFor = (trigger: StoryTrigger): HTMLDialogElement | null => {
    const dialog = root.getElementById(trigger.dataset.storyOpen || '');
    return dialog instanceof HTMLDialogElement && dialog.matches('[data-testimonial-story]') && collectionOf(dialog) === collectionOf(trigger) ? dialog : null;
  };
  const visibleStories = (dialog: HTMLDialogElement) => {
    const collection = collectionOf(dialog);
    const seen = new Set<string>();
    return Array.from(collection?.querySelectorAll<StoryTrigger>('button[data-story-open], a[data-story-open]') || []).flatMap(trigger => {
      // Offscreen reels remain eligible. Only filtering/display suppression
      // excludes them; a modal's native inert background must not exclude them.
      if (collectionOf(trigger) !== collection || trigger.closest('[hidden]') || !trigger.getClientRects().length) return [];
      const story = storyFor(trigger);
      if (!story || seen.has(story.id)) return [];
      seen.add(story.id);
      return [{ trigger, dialog: story }];
    });
  };
  const updateNavigation = (dialog: HTMLDialogElement) => {
    const navigation = getTestimonialStoryNavigation(visibleStories(dialog).map(story => story.dialog.id), dialog.id);
    const previous = dialog.querySelector<HTMLButtonElement>('[data-story-previous]');
    const next = dialog.querySelector<HTMLButtonElement>('[data-story-next]');
    if (previous) previous.disabled = navigation.previous === null;
    if (next) next.disabled = navigation.next === null;
    return navigation;
  };
  const pauseNative = (scope: ParentNode) => {
    scope.querySelectorAll<HTMLVideoElement>('video[data-story-native]').forEach(video => {
      if (!video.paused) video.pause();
    });
  };
  const resetYouTube = (container: HTMLElement) => {
    const player = container.querySelector<HTMLElement>('[data-story-player]');
    if (player) {
      player.replaceChildren();
      player.hidden = true;
    }
    const poster = container.querySelector<HTMLButtonElement>('[data-story-play]');
    if (poster) {
      poster.hidden = false;
      poster.removeAttribute('aria-describedby');
    }
    container.removeAttribute('aria-busy');
    const status = container.querySelector<HTMLElement>('[data-story-player-status]');
    if (status) status.hidden = true;
  };
  const setLinkedInOpen = (container: HTMLElement, open: boolean) => {
    container.hidden = !open;
    container.dispatchEvent(new CustomEvent('linkedin:change', { bubbles: true }));
  };
  const resetLinkedIn = (container: HTMLElement) => {
    container.querySelector<HTMLElement>('[data-story-linkedin-player]')?.replaceChildren();
    setLinkedInOpen(container, false);
    container.removeAttribute('aria-busy');
    const error = container.querySelector<HTMLElement>('[data-story-linkedin-error]');
    if (error) error.hidden = true;
  };
  const stopStory = (dialog: HTMLDialogElement) => {
    playback.stopWithin(owner => owner instanceof Node && dialog.contains(owner));
    pauseNative(dialog);
    dialog.querySelectorAll<HTMLElement>('[data-story-youtube]').forEach(resetYouTube);
  };
  const startLinkedIn = (container: HTMLElement): boolean => {
    const player = container.querySelector<HTMLElement>('[data-story-linkedin-player]');
    const src = container.dataset.linkedinEmbed;
    if (!player || !isLinkedInEmbedUrl(src) || root.hidden) return false;
    if (player.querySelector('iframe')) return true;
    playback.start(container, () => resetLinkedIn(container));
    setLinkedInOpen(container, true);
    const iframe = root.createElement('iframe');
    iframe.src = src;
    iframe.title = container.dataset.postTitle?.trim() || 'Full LinkedIn testimonial';
    iframe.allow = 'autoplay; encrypted-media; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    container.setAttribute('aria-busy', 'true');
    const error = container.querySelector<HTMLElement>('[data-story-linkedin-error]');
    if (error) error.hidden = true;
    iframe.addEventListener('load', () => {
      if (player.contains(iframe)) container.removeAttribute('aria-busy');
    }, { once: true });
    iframe.addEventListener('error', () => {
      if (!player.contains(iframe)) return;
      player.replaceChildren();
      container.removeAttribute('aria-busy');
      if (error) error.hidden = false;
    }, { once: true });
    player.replaceChildren(iframe);
    iframe.focus({ preventScroll: true });
    return true;
  };
  const startYouTube = (container: HTMLElement, focusPlayer = false): boolean => {
    const player = container.querySelector<HTMLElement>('[data-story-player]');
    const poster = container.querySelector<HTMLButtonElement>('[data-story-play]');
    const src = getYouTubeEmbedUrl(container.dataset.youtubeId);
    if (!player || !poster || !src || root.hidden) return false;
    if (player.querySelector('iframe')) return true;
    playback.start(container, () => resetYouTube(container));

    // Opening a reel or activating its poster is the sole embed-loading gesture.
    const iframe = root.createElement('iframe');
    iframe.src = src;
    iframe.title = container.dataset.videoTitle?.trim() || 'Venture Summit video testimonial';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    container.setAttribute('aria-busy', 'true');
    iframe.addEventListener('load', () => {
      if (player.contains(iframe)) container.removeAttribute('aria-busy');
    }, { once: true });
    iframe.addEventListener('error', () => {
      if (!player.contains(iframe)) return;
      playback.stop(container);
      const status = container.querySelector<HTMLElement>('[data-story-player-status]');
      if (status) {
        status.hidden = false;
        poster.setAttribute('aria-describedby', status.id);
      }
    }, { once: true });
    const status = container.querySelector<HTMLElement>('[data-story-player-status]');
    if (status) status.hidden = true;
    poster.removeAttribute('aria-describedby');
    player.replaceChildren(iframe);
    poster.hidden = true;
    player.hidden = false;
    if (focusPlayer) iframe.focus({ preventScroll: true });
    return true;
  };
  const startStory = (dialog: HTMLDialogElement) => {
    updateNavigation(dialog);
    if (root.hidden) return;
    const youtube = dialog.querySelector<HTMLElement>('[data-story-youtube]');
    if (youtube) {
      startYouTube(youtube);
      return;
    }
    const video = dialog.querySelector<HTMLVideoElement>('video[data-story-native]');
    if (video) {
      playback.start(video, () => video.pause());
      // A blocked/failed autoplay leaves the native controls available.
      try { void video.play().catch(() => playback.release(video)); }
      catch { playback.release(video); }
    }
  };
  const session = createTestimonialStorySession<HTMLDialogElement, StoryTrigger>({
    show(dialog) {
      if (!dialog.isConnected || typeof dialog.showModal !== 'function') return false;
      try { dialog.showModal(); }
      catch { return false; }
      dialog.querySelector<HTMLButtonElement>('[data-story-close]')?.focus({ preventScroll: true });
      return true;
    },
    close(dialog) { if (dialog.open) dialog.close(); },
    start: startStory,
    stop: stopStory,
    restoreFocus(trigger) {
      if (trigger.isConnected && !trigger.closest('[hidden]') && trigger.getClientRects().length) trigger.focus({ preventScroll: true });
    },
  });
  const suspend = () => {
    session.suspend();
    playback.stop();
    pauseNative(root);
  };

  root.addEventListener('click', event => {
    if (event.defaultPrevented || !(event.target instanceof Element) || !isPlainActivation(event)) return;
    const control = event.target.closest('button[data-linkedin-open], button[data-linkedin-close], button[data-story-linkedin-retry]');
    if (control) {
      const card = control.closest('.story-reel');
      const post = card?.querySelector<HTMLElement>('[data-story-linkedin]');
      if (!post) return;
      if (control.hasAttribute('data-linkedin-close')) {
        playback.stop(post);
        card?.querySelector<HTMLButtonElement>('[data-linkedin-open]')?.focus({ preventScroll: true });
      } else startLinkedIn(post);
      return;
    }
    const trigger = event.target.closest<StoryTrigger>('button[data-story-open], a[data-story-open]');
    if (trigger) {
      const dialog = storyFor(trigger);
      if (dialog && session.open(dialog, trigger)) event.preventDefault();
      return;
    }
    const dialog = event.target.closest<HTMLDialogElement>('dialog[data-testimonial-story]');
    if (!dialog || dialog !== session.current || !dialog.open) return;

    if (event.target.closest('[data-story-close]')) {
      event.preventDefault();
      session.close();
      return;
    }
    const direction = event.target.closest('[data-story-previous]') ? 'previous' : event.target.closest('[data-story-next]') ? 'next' : null;
    if (direction) {
      event.preventDefault();
      const targetId = updateNavigation(dialog)[direction];
      const target = visibleStories(dialog).find(story => story.dialog.id === targetId);
      if (target) session.navigate(target.dialog);
      return;
    }
    const poster = event.target.closest<HTMLButtonElement>('[data-story-play]');
    const youtube = poster?.closest<HTMLElement>('[data-story-youtube]');
    if (youtube && startYouTube(youtube, true)) {
      event.preventDefault();
      return;
    }
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) session.close();
    }
  }, { signal });

  root.addEventListener('cancel', event => {
    if (event.target !== session.current) return;
    event.preventDefault();
    session.close();
  }, { capture: true, signal });
  root.addEventListener('close', event => {
    // Ignore a queued close event if fast navigation has reopened that dialog.
    if (event.target instanceof HTMLDialogElement && !event.target.open) session.didClose(event.target);
  }, { capture: true, signal });

  root.addEventListener('play', event => {
    if (!(event.target instanceof HTMLVideoElement) || !event.target.matches('[data-story-native]')) return;
    const video = event.target;
    const dialog = video.closest<HTMLDialogElement>('dialog[data-testimonial-story]');
    if (root.hidden || !dialog?.open || dialog !== session.current) {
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
    if (slide) playback.stopWithin(owner => owner instanceof Node && slide.contains(owner));
    const dialog = session.current;
    if (!slide || !dialog || collectionOf(slide) !== collectionOf(dialog)) return;
    // Scrolling a reel outside the rail must not interrupt its open story.
    // A filter hiding that story is different and closes its viewer.
    if (!visibleStories(dialog).some(story => story.dialog === dialog)) session.close();
    else updateNavigation(dialog);
  }, { signal });
  root.addEventListener('visibilitychange', () => { if (root.hidden) suspend(); }, { signal });
  root.addEventListener('astro:before-swap', () => { session.close(false); suspend(); }, { signal });
  root.defaultView?.addEventListener('pagehide', suspend, { signal });

  return () => {
    session.close(false);
    suspend();
    listeners.abort();
  };
}

if (typeof document !== 'undefined') {
  onPage(signal => signal.addEventListener('abort', initialiseTestimonialMedia(document), { once: true }));
}
