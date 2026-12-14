import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage } from './page-lifecycle';

gsap.registerPlugin(ScrollTrigger);

onPage(signal => {
  const rows = document.querySelectorAll<HTMLElement>('[data-feature-row]');
  if (!rows.length) return;
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference) and (forced-colors: none)', () => {
    const listeners = new AbortController();
    rows.forEach(row => {
      const photo = row.querySelector<HTMLElement>('[data-feature-photo]');
      const copy = row.querySelector<HTMLElement>('[data-feature-copy]');
      if (!photo || !copy || row.matches(':focus-within, :target')) return;
      const tweens: gsap.core.Tween[] = [];

      // The photo slides in from its outside edge once enough of it is visible.
      // Use a separate translation so the article's hover lift stays independent.
      // An article cover can already be visible below a short hero. Keep its
      // printed title inside the gutter until the reader reaches the article.
      const inView = photo.getBoundingClientRect().top < window.innerHeight;
      const distance = () => {
        const sign = photo.dataset.featurePhoto === 'right' ? 1 : -1;
        const fraction = window.innerWidth <= 900 ? .12 : .26;
        const limit = inView ? Math.max(0, row.getBoundingClientRect().left - 4) : 250;
        return sign * Math.min(limit, photo.offsetWidth * fraction) + 'px';
      };
      const revealAt = () => inView
        ? window.innerHeight * .44
        : Math.min(photo.offsetHeight * .45, window.innerHeight * .32);
      if (photo.getBoundingClientRect().top > window.innerHeight - revealAt()) {
        tweens.push(gsap.fromTo(photo, { '--photo-slide': distance }, {
          '--photo-slide': '0px', duration: .68, ease: 'power3.inOut', clearProps: '--photo-slide',
          scrollTrigger: { trigger: photo, start: () => 'top bottom-=' + revealAt(), once: true, invalidateOnRefresh: true },
        }));
      }
      if (copy.getBoundingClientRect().top > window.innerHeight * .94) {
        tweens.push(gsap.fromTo(copy, { y: 20 }, {
          y: 0, duration: .55, ease: 'power2.out', clearProps: 'transform',
          scrollTrigger: { trigger: copy, start: 'top 94%', once: true },
        }));
      }
      row.addEventListener('focusin', () => {
        tweens.forEach(tween => {
          tween.scrollTrigger?.kill(false);
          tween.progress(1);
        });
      }, { signal: listeners.signal, once: true });
    });
    return () => listeners.abort();
  });
  signal.addEventListener('abort', () => media.revert(), { once: true });
});
