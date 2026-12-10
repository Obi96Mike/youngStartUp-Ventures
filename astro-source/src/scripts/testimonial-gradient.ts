import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cleanups = new Map<HTMLElement, () => void>();

function initialiseTestimonialGradients(): void {
  document.querySelectorAll<HTMLElement>('[data-testimonials-directory]').forEach(section => {
    if (cleanups.has(section)) return;
    const glows = [...section.querySelectorAll<HTMLElement>('[data-testimonial-gradient]')];
    if (!glows.length) return;
    const media = gsap.matchMedia();
    section.dataset.testimonialGradient = 'static';

    media.add('(prefers-reduced-motion: no-preference) and (forced-colors: none)', () => {
      section.dataset.testimonialGradient = 'ready';
      glows.forEach(glow => {
        const card = glow.closest<HTMLElement>('.story-reel');
        if (!card) return;
        glow.dataset.gradientMotion = 'pending';
        // Only the decorative glow moves. Text, portraits and card dimensions stay still.
        gsap.fromTo(glow, { yPercent: 10, scale: 1.04, opacity: .55 }, {
          yPercent: 0, scale: 1, opacity: .85, duration: 2.4, ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 90%', once: true },
          clearProps: 'transform,opacity',
          onStart: () => { glow.dataset.gradientMotion = 'running'; },
          onComplete: () => { glow.dataset.gradientMotion = 'complete'; },
        });
      });
      return () => {
        glows.forEach(glow => { delete glow.dataset.gradientMotion; });
        section.dataset.testimonialGradient = 'static';
      };
    });

    cleanups.set(section, () => {
      media.revert();
      delete section.dataset.testimonialGradient;
    });
  });
}

// The CSS gradient remains visible without JavaScript or when motion is reduced.
initialiseTestimonialGradients();
document.addEventListener('astro:page-load', initialiseTestimonialGradients);
document.addEventListener('astro:before-swap', () => {
  cleanups.forEach(cleanup => cleanup());
  cleanups.clear();
});
