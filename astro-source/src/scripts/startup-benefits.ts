import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cleanups = new Map<HTMLElement, () => void>();

function initialiseStartupBenefits(): void {
  document.querySelectorAll<HTMLElement>('[data-startup-benefits]').forEach(root => {
    if (cleanups.has(root)) return;
    const sections = [...root.querySelectorAll<HTMLElement>('[data-startup-benefit]')];
    const animations = new Map<HTMLElement, gsap.core.Tween>();
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference) and (forced-colors: none)', () => {
      sections.forEach(section => {
        const track = section.querySelector<HTMLElement>('[data-startup-heading-track]');
        const word = section.querySelector<HTMLElement>('[data-startup-motion-word]');
        if (!track || !word) return;

        section.dataset.startupBenefitMotion = 'ready';
        // The semantic heading stays fully readable. Only its red overlay moves.
        const animation = gsap.fromTo(word, { yPercent: 150 }, {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            start: 'top 90%',
            end: 'top 38%',
            scrub: .6,
            invalidateOnRefresh: true,
          },
        });
        animations.set(section, animation);
      });

      return () => {
        animations.clear();
        sections.forEach(section => { delete section.dataset.startupBenefitMotion; });
      };
    });

    const finishFocusedSection = (event: FocusEvent): void => {
      const section = event.target instanceof Element
        ? event.target.closest<HTMLElement>('[data-startup-benefit]')
        : null;
      const animation = section ? animations.get(section) : undefined;
      if (!animation) return;
      animation.scrollTrigger?.kill();
      animation.progress(1);
    };
    root.addEventListener('focusin', finishFocusedSection);

    // Font metrics may settle after this module; refresh this component's triggers only.
    void document.fonts.ready.then(() => {
      if (root.isConnected) animations.forEach(animation => animation.scrollTrigger?.refresh());
    });

    cleanups.set(root, () => {
      media.revert();
      root.removeEventListener('focusin', finishFocusedSection);
    });
  });
}

initialiseStartupBenefits();
document.addEventListener('astro:page-load', initialiseStartupBenefits);
document.addEventListener('astro:before-swap', () => {
  cleanups.forEach(cleanup => cleanup());
  cleanups.clear();
});
