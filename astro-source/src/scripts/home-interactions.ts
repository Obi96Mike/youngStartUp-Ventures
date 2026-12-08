// Content stays visible without scripting. Motion only acknowledges sections
// entering the viewport; it never delays navigation or controls page scrolling.
const home = document.querySelector<HTMLElement>('[data-home-interactions]');
if (home && 'IntersectionObserver' in window && 'animate' in Element.prototype) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reducedMotion.matches) {
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (reducedMotion.matches || entry.target.contains(document.activeElement)) continue;
        const animation = entry.target.animate(
          [{ transform: 'translateY(12px)' }, { transform: 'translateY(0)' }],
          { duration: 360, easing: 'cubic-bezier(.2,.65,.3,1)' },
        );
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation)).catch(() => animations.delete(animation));
      }
    }, { threshold: .12 });
    home.querySelectorAll<HTMLElement>('[data-home-enter]').forEach(section => {
      // Keep the first screen still and immediately readable.
      if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
    });
    reducedMotion.addEventListener('change', () => {
      if (!reducedMotion.matches) return;
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
    });
  }
}
