import { onPage } from './page-lifecycle';
// The still image and every event detail remain available without JavaScript.
onPage((signal) => {
  document.querySelectorAll<HTMLElement>('[data-hero-media]').forEach(hero => {
    const video = hero.querySelector<HTMLVideoElement>('[data-hero-video]');
    const media = hero.querySelector<HTMLElement>('.summit-hero-media');
    if (!video || !media) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let userIntent: 'play' | 'pause' | undefined;
    let inView = true;
    let unavailable = false;

    const updateControl = () => {
      const playing = !video.paused && !video.ended;
      if (!unavailable) media.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
    };
    const loadVideo = () => {
      if (video.getAttribute('src')) return;
      const src = window.matchMedia('(max-width: 767px)').matches ? video.dataset.mobile : video.dataset.desktop;
      if (!src) return;
      video.muted = true;
      video.src = src;
    };
    const reconcilePlayback = () => {
      const allowed = userIntent === 'play' || (userIntent !== 'pause' && !reducedMotion.matches && !connection?.saveData);
      if (unavailable || !allowed || !inView || document.hidden) {
        video.pause();
        updateControl();
        return;
      }
      loadVideo();
      void video.play().catch(() => { updateControl(); });
    };

    media.tabIndex = 0;
    media.setAttribute('role', 'button');
    const togglePlayback = () => {
      if (unavailable) return;
      userIntent = video.paused ? 'play' : 'pause';
      reconcilePlayback();
    };
    media.addEventListener('keydown', event => {
      if (event.repeat || !['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      togglePlayback();
    }, { signal });
    // Text overlays the background video. Leave links, selections and actions alone.
    hero.addEventListener('click', event => {
      if (!(event.target instanceof Element) || event.target.closest('a,button') || window.getSelection()?.toString()) return;
      togglePlayback();
    }, { signal });
    video.addEventListener('playing', () => {
      hero.setAttribute('data-video-ready', '');
      updateControl();
    });
    video.addEventListener('pause', updateControl);
    video.addEventListener('error', () => {
      unavailable = true;
      hero.removeAttribute('data-video-ready');
      media.removeAttribute('role');
      media.removeAttribute('aria-label');
      media.removeAttribute('tabindex');
    });
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) userIntent = 'pause';
      reconcilePlayback();
    }, { signal });
    document.addEventListener('visibilitychange', reconcilePlayback, { signal });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        inView = entries.some(entry => entry.isIntersecting);
        reconcilePlayback();
      }, { threshold: 0 });
      observer.observe(hero);
      signal.addEventListener('abort', () => observer.disconnect(), { once: true });
    }
    updateControl();
    reconcilePlayback();
  });
});
