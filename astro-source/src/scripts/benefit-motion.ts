import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cleanups = new Map<HTMLElement, () => void>();

function initialiseBenefitMotion(): void {
  document.querySelectorAll<HTMLElement>('[data-benefit-animations]').forEach(section => {
    if (cleanups.has(section)) return;
    const rows = [...section.querySelectorAll<HTMLElement>('[data-benefit-row]')];
    const animations = new Map<HTMLElement, gsap.core.Timeline>();
    const media = gsap.matchMedia();
    section.dataset.benefitMotion = 'reduced';

    media.add('(prefers-reduced-motion: no-preference)', () => {
      section.dataset.benefitMotion = 'ready';
      rows.forEach(row => {
        // Direct anchors, restored positions and keyboard focus remain still.
        if (row.getBoundingClientRect().top < window.innerHeight * .85 || row.contains(document.activeElement)) return;
        const parts = [...row.querySelectorAll<HTMLElement>('[data-benefit-media], [data-benefit-copy]')];
        const photo = row.querySelector<HTMLImageElement>('[data-benefit-media] img');
        row.dataset.benefitAnimation = 'pending';
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: row, start: 'top 85%', once: true },
          onStart: () => { row.dataset.benefitAnimation = 'running'; },
          onComplete: () => { row.dataset.benefitAnimation = 'complete'; },
        });
        timeline.fromTo(parts, { y: 20 }, {
          y: 0, duration: .75, stagger: .1, ease: 'power2.out',
          immediateRender: false, clearProps: 'transform',
        });
        if (photo) timeline.fromTo(photo, { scale: 1.025 }, {
          scale: 1, duration: 1, ease: 'power2.out',
          immediateRender: false, clearProps: 'transform',
        }, 0);
        animations.set(row, timeline);
      });
      return () => {
        animations.clear();
        rows.forEach(row => { delete row.dataset.benefitAnimation; });
        section.dataset.benefitMotion = 'reduced';
      };
    });

    const finishFocusedRow = (event: FocusEvent) => {
      const row = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-benefit-row]') : null;
      const timeline = row ? animations.get(row) : undefined;
      if (!timeline) return;
      timeline.progress(1);
      timeline.scrollTrigger?.kill();
    };
    section.addEventListener('focusin', finishFocusedRow);
    cleanups.set(section, () => {
      media.revert();
      section.removeEventListener('focusin', finishFocusedRow);
      delete section.dataset.benefitMotion;
    });
  });
}

// Authored content is always visible; GSAP only enhances its entrance.
initialiseBenefitMotion();
document.addEventListener('astro:page-load', initialiseBenefitMotion);
document.addEventListener('astro:before-swap', () => {
  cleanups.forEach(cleanup => cleanup());
  cleanups.clear();
});
