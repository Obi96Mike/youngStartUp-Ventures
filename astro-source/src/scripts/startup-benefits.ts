import { onPage } from './page-lifecycle';

onPage(signal => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)');
  if (!motion.matches || !('IntersectionObserver' in window)) return;

  // Reveal the photographs once. Anchor targets and headings stay still and readable.
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (motion.matches) {
        target.animate([{ transform: 'scale(1.06)', opacity: .65 }, { transform: 'scale(1)', opacity: 1 }],
          { duration: 550, easing: 'ease-out' });
      }
    }
  });
  document.querySelectorAll('[data-startup-benefit] img').forEach(image => observer.observe(image));
  signal.addEventListener('abort', () => observer.disconnect());
});
