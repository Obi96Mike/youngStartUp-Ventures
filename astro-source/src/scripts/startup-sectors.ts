import { onPage } from './page-lifecycle';

// Distance from each dot to a sector's curve determines its diameter.
function pattern(index: number, x: number, y: number): number {
  const a = x - 12.5;
  const b = y - 4.5;
  switch (index) {
    case 0: return b - 3 * Math.sin(x * .53);
    case 1: return y - 8 + (x % 9) * .84;
    case 2: return Math.hypot(a, b) - 4.1;
    case 3: return b - 4 * Math.cos(a * 1.46) * Math.exp(-a * a / 23);
    case 4: return Math.abs(b) - Math.sin(x * .52) * 3;
    case 5: return Math.abs(b) - Math.abs(3 * Math.sin(x * .49));
    case 6: return Math.min(Math.abs(x % 7 - 3), Math.abs(b));
    default: return b - Math.abs(x - 13) * .72 + 3.6;
  }
}

function createArtwork(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dots = Array.from({ length: 260 }, (_, i) => ({ x: i % 26, y: Math.floor(i / 26), radius: 0 }));
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)');
  let frame = 0;
  signal.addEventListener('abort', () => cancelAnimationFrame(frame));
  ctx.scale(3, 3);
  return (index: number, animate: boolean) => {
    cancelAnimationFrame(frame);
    const start = performance.now();
    const changes = dots.map(dot => ({
      dot, from: dot.radius, to: Math.max(.95, 5.9 - Math.abs(pattern(index, dot.x, dot.y)) * 2.8),
    }));
    const draw = (now: number) => {
      const elapsed = animate && motion.matches ? now - start : 400;
      ctx.clearRect(0, 0, 338, 130);
      for (const { dot, from, to } of changes) {
        const t = Math.max(0, Math.min(1, (elapsed - dot.x * 6) / 250));
        dot.radius = from + (to - from) * t;
        ctx.fillStyle = dot.radius < 1.4 ? '#11131247' : '#111312';
        ctx.beginPath();
        ctx.arc(6.5 + dot.x * 13, 6.5 + dot.y * 13, dot.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      if (elapsed < 400) frame = requestAnimationFrame(draw);
    };
    draw(start);
  };
}

onPage(signal => {
  const root = document.querySelector<HTMLElement>('[data-sector-picker]');
  if (!root) return;
  const buttons = [...root.querySelectorAll('button')];
  const panels = root.querySelectorAll<HTMLElement>('[role="region"]');
  const artwork = createArtwork(root.querySelector('canvas')!, signal);

  function select(index: number, animate = false) {
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(index === i));
      panels[i].hidden = index !== i;
    });
    artwork?.(index, animate);
  }

  // Before enhancement every heading and its list are readable in document order.
  buttons.forEach((button, i) => {
    button.disabled = false;
    button.addEventListener('click', () => select(i, true), { signal });
  });
  select(0);
  root.classList.add('is-ready');
});
