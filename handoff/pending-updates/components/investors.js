// Progressive enhancement. No application submission is sent by the demo.
export function initializeInvestorPage(root = document) {
  for (const container of root.querySelectorAll('.ysv-investor')) {
    if (container.dataset.initialized) continue;
    container.dataset.initialized = 'true';
    const video = container.querySelector('[data-video-id]');
    video?.addEventListener('click', () => {
      const id = video.dataset.videoId;
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      iframe.title = 'Venture Summit West 2026 — highlights';
      iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      video.replaceWith(iframe);
      iframe.focus();
    }, { once: true });
    const viewport = container.querySelector('[data-carousel]');
    const track = viewport?.querySelector('.yi-track');
    const pause = container.querySelector('[data-pause]');
    if (viewport && track && pause && track.children.length > 1) {
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let stopped = motion.matches, focused = false, active = false, last = 0, fractional = 0;
      const originals = [...track.children];
      const copies = originals.map(card => {
        const clone = card.cloneNode(true); clone.setAttribute('aria-hidden', 'true'); clone.inert = true; return clone;
      });
      const appendClones = () => { for (const copy of copies) if (!copy.isConnected) track.append(copy); };
      const removeClones = () => copies.forEach(copy => copy.remove());
      function update() {
        pause.textContent = stopped ? 'Resume movement' : 'Pause movement';
        pause.setAttribute('aria-pressed', String(stopped));
        if (motion.matches && stopped) removeClones(); else appendClones();
        last = 0;
      }
      pause.addEventListener('click', () => { stopped = !stopped; update(); });
      motion.addEventListener('change', e => { stopped = e.matches; update(); });
      viewport.addEventListener('focusin', () => { focused = true; });
      viewport.addEventListener('focusout', e => { if (!viewport.contains(e.relatedTarget)) focused = false; });
      const observer = new IntersectionObserver(([entry]) => { active = entry.isIntersecting; last = 0; });
      observer.observe(viewport);
      function tick(now) {
        if (active && !stopped && !focused && !document.hidden && copies[0].isConnected) {
          const distance = copies[0].offsetLeft - originals[0].offsetLeft;
          if (distance > viewport.clientWidth) {
            const dt = last ? Math.min(now - last, 50) : 0;
            fractional += dt * .018;
            const step = Math.floor(fractional);
            if (step > 0) { viewport.scrollLeft += step; fractional -= step; }
            if (viewport.scrollLeft >= distance) viewport.scrollLeft -= distance;
          }
        }
        last = now;
        if (container.isConnected) requestAnimationFrame(tick); else observer.disconnect();
      }
      update(); requestAnimationFrame(tick);
    } else if (pause) pause.hidden = true;
    const form = container.querySelector('[data-demo-form]');
    if (form) {
      const submit = form.querySelector('[data-demo-submit]');
      function validate(e) {
        e.preventDefault();
        if (!form.reportValidity()) return;
        form.querySelector('[role="status"]').textContent = 'Validation complete. This review does not send or save applications.';
      }
      form.addEventListener('submit', validate);
      submit?.addEventListener('click', validate);
      if (submit) submit.disabled = false;
    }
  }
}
if (typeof document !== 'undefined') initializeInvestorPage();
