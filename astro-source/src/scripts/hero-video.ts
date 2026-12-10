// The still image and every event detail remain available without JavaScript.
document.querySelectorAll<HTMLElement>('[data-hero-media]').forEach(hero => {
  const video = hero.querySelector<HTMLVideoElement>('[data-hero-video]');
  const toggle = hero.querySelector<HTMLButtonElement>('[data-hero-toggle]');
  const label = hero.querySelector<HTMLElement>('[data-video-label]');
  const playIcon = hero.querySelector<HTMLElement>('[data-video-play]');
  const pauseIcon = hero.querySelector<HTMLElement>('[data-video-pause]');
  if (!video) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  let userIntent: 'play' | 'pause' | undefined;
  let inView = true;
  let unavailable = false;

  const updateControl = () => {
    if (!toggle || !label || !playIcon || !pauseIcon) return;
    const playing = !video.paused && !video.ended;
    toggle.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
    label.textContent = playing ? 'Pause video' : 'Play video';
    playIcon.toggleAttribute('hidden', playing);
    pauseIcon.toggleAttribute('hidden', !playing);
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

  if (toggle) toggle.hidden = false;
  toggle?.addEventListener('click', () => {
    userIntent = video.paused ? 'play' : 'pause';
    reconcilePlayback();
  });
  video.addEventListener('playing', () => {
    hero.setAttribute('data-video-ready', '');
    updateControl();
  });
  video.addEventListener('pause', updateControl);
  video.addEventListener('error', () => {
    unavailable = true;
    hero.removeAttribute('data-video-ready');
    if (toggle) toggle.hidden = true;
  });
  reducedMotion.addEventListener('change', () => {
    if (toggle && reducedMotion.matches) userIntent = 'pause';
    reconcilePlayback();
  });
  document.addEventListener('visibilitychange', reconcilePlayback);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      inView = entries.some(entry => entry.isIntersecting);
      reconcilePlayback();
    }, { threshold: 0 });
    observer.observe(hero);
  }
  updateControl();
  reconcilePlayback();
});
