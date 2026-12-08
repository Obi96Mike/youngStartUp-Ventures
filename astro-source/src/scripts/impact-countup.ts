// Progressive enhancement: the published totals are the default HTML, and the
// changing visual numerals are hidden from assistive technology.
function initialiseImpactCountup() {
  if (!('IntersectionObserver' in window) || !window.matchMedia || !window.requestAnimationFrame) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;

  interface Counter {
    number: HTMLElement;
    target: number;
    final: string;
    inView: boolean;
    started: boolean;
    finished: boolean;
    frame: number | null;
  }

  const counters = new Map<Element, Counter>();
  const formatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  const duration = 1000;
  const visibilityThreshold = .75;
  let observer: IntersectionObserver | null = null;

  document.querySelectorAll<HTMLElement>('[data-impact-countup]').forEach(group => {
    if (group.dataset.impactCountupReady === 'true') return;
    group.dataset.impactCountupReady = 'true';
    group.querySelectorAll<HTMLElement>('[data-impact-stat]').forEach(element => {
      const number = element.querySelector<HTMLElement>('[data-impact-number]');
      if (!number) return;
      const rawTarget = number.dataset.impactTarget ?? '';
      if (!/^\d+$/.test(rawTarget)) return;
      const target = Number(rawTarget);
      if (!Number.isSafeInteger(target) || target < 0) return;
      counters.set(number, {
        number, target,
        final: number.dataset.impactFinal ?? formatter.format(target),
        inView: false, started: false, finished: false, frame: null,
      });
    });
  });
  if (!counters.size) return;

  function finish(counter: Counter) {
    if (counter.frame !== null) window.cancelAnimationFrame(counter.frame);
    counter.frame = null;
    counter.number.textContent = counter.final;
    counter.finished = true;
    observer?.unobserve(counter.number);
  }

  function start(counter: Counter) {
    if (counter.started || counter.finished || document.hidden) return;
    if (motion.matches) { finish(counter); return; }
    counter.started = true;
    counter.number.textContent = '0';
    const startedAt = performance.now();
    let previousValue = 0;
    const frame = (now: number) => {
      counter.frame = null;
      if (counter.finished) return;
      if (document.hidden || motion.matches) { finish(counter); return; }
      const progress = Math.min(1, Math.max(0, (now - startedAt) / duration));
      if (progress === 1) { finish(counter); return; }
      const value = Math.round(counter.target * (1 - (1 - progress) ** 3));
      if (value !== previousValue) {
        counter.number.textContent = formatter.format(value);
        previousValue = value;
      }
      counter.frame = window.requestAnimationFrame(frame);
    };
    counter.frame = window.requestAnimationFrame(frame);
  }

  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const counter = counters.get(entry.target);
      if (!counter || counter.finished) continue;
      counter.inView = entry.isIntersecting && entry.intersectionRatio >= visibilityThreshold;
      if (!entry.isIntersecting && counter.started) finish(counter);
      else if (counter.inView) start(counter);
    }
  }, { threshold: [0, visibilityThreshold] });
  // Watch the numerals themselves, so the count starts when they are clearly
  // visible during scrolling rather than when their surrounding box enters.
  counters.forEach(counter => observer?.observe(counter.number));

  function finishStarted() {
    counters.forEach(counter => { if (counter.started && !counter.finished) finish(counter); });
  }
  function startVisible() {
    if (document.hidden) return;
    counters.forEach(counter => { if (counter.inView) start(counter); });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) finishStarted();
    else startVisible();
  });
  window.addEventListener('blur', finishStarted);
  window.addEventListener('pagehide', finishStarted);
  window.addEventListener('pageshow', startVisible);
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    counters.forEach(finish);
    observer?.disconnect();
  });
}

initialiseImpactCountup();
