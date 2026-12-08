/** User-controlled browsing; all accounts remain readable without JavaScript. */
document.querySelectorAll<HTMLElement>('[data-testimonial-carousel]').forEach(section => {
  if (section.dataset.carouselReady === 'true') return;
  const list = section.querySelector<HTMLElement>('[data-carousel-list]');
  const slides = [...section.querySelectorAll<HTMLElement>('[data-carousel-slide]')];
  const controls = section.querySelector<HTMLElement>('[data-carousel-controls]');
  const previous = section.querySelector<HTMLButtonElement>('[data-carousel-previous]');
  const next = section.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const position = section.querySelector<HTMLElement>('[data-carousel-position]');
  const announcement = section.querySelector<HTMLElement>('[data-carousel-announcement]');
  if (!list || slides.length < 2 || !controls || !previous || !next || !position || !announcement) return;

  let active = 0;
  const show = (index: number, announce = false) => {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, current) => {
      const inactive = current !== active;
      if (inactive) slide.querySelectorAll<HTMLMediaElement>('video, audio').forEach(media => media.pause());
      slide.hidden = inactive;
    });
    const count = `${active + 1} of ${slides.length}`;
    position.textContent = count;
    if (announce) {
      const name = slides[active].dataset.carouselName;
      announcement.textContent = `Testimonial ${count}${name ? `: ${name}` : ''}.`;
    }
  };

  previous.addEventListener('click', () => {
    show(active - 1, true);
    previous.focus({ preventScroll: true });
  });
  next.addEventListener('click', () => {
    show(active + 1, true);
    next.focus({ preventScroll: true });
  });
  show(0);
  section.dataset.carouselReady = 'true';
  section.classList.add('testimonials-carousel-ready');
  section.setAttribute('aria-roledescription', 'carousel');
  controls.hidden = false;
});
