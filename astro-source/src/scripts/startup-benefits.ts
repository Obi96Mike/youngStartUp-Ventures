import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const cleanups = new Map<HTMLElement, () => void>();

function initialiseStartupBenefits(): void {
  document.querySelectorAll<HTMLElement>('[data-startup-benefits]').forEach(root => {
    if (cleanups.has(root)) return;
    const rows = [...root.querySelectorAll<HTMLElement>('[data-startup-benefit]')];
    const animations = new Map<HTMLElement, gsap.core.Tween>();
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference) and (forced-colors: none)', () => {
      rows.forEach(row => {
        const word = row.querySelector<HTMLElement>('[data-startup-motion-word]');
        if (!word) return;
        row.dataset.startupBenefitMotion = 'ready';
        // One visible word moves independently of its first word throughout
        // the row's passage through the viewport, in both scroll directions.
        const animation = gsap.fromTo(word, { yPercent: 90 }, {
          yPercent: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: row,
            start: 'top 95%',
            end: 'bottom 15%',
            scrub: .3,
            invalidateOnRefresh: true,
          },
        });
        animations.set(row, animation);
      });
      return () => {
        animations.clear();
        rows.forEach(row => { delete row.dataset.startupBenefitMotion; });
      };
    });

    const revealAnchor = (): void => {
      const id = window.location.hash.slice(1);
      const row = rows.find(item => item.id === id);
      if (!row) return;
      const animation = animations.get(row);
      if (!animation) return;
      animation.scrollTrigger?.kill();
      animation.progress(90 / 130);
    };
    window.addEventListener('hashchange', revealAnchor);
    void document.fonts.ready.then(() => {
      if (!root.isConnected) return;
      animations.forEach(animation => animation.scrollTrigger?.refresh());
      revealAnchor();
    });
    cleanups.set(root, () => {
      media.revert();
      window.removeEventListener('hashchange', revealAnchor);
    });
  });
}

initialiseStartupBenefits();
document.addEventListener('astro:page-load', initialiseStartupBenefits);
document.addEventListener('astro:before-swap', () => {
  cleanups.forEach(cleanup => cleanup());
  cleanups.clear();
});
