type Pen = CanvasRenderingContext2D;
type Glyph = (ctx: Pen) => void;
const tau = 2 * Math.PI,
  clamp = (n: number, low = 0, high = 1) => Math.min(high, Math.max(n, low));
const palettes = {
  Fall: {
    base: '#7a2c2a',
    dark: '#380f24',
    glow: '#a5412b',
    rim: ['#b14a2c', '#e17932', '#f5bf6a'],
    accent: '#c58860',
    second: '#bf7353',
    sway: 0.92,
  },
  Winter: {
    base: '#193863',
    dark: '#101f43',
    glow: '#315f8f',
    rim: ['#4877a4', '#86b6d7', '#cceaf5'],
    accent: '#95aec9',
    second: '#779fc1',
    sway: 0.44,
  },
  Spring: {
    base: '#07594f',
    dark: '#062e32',
    glow: '#20755c',
    rim: ['#228365', '#75bea0', '#c0e8c0'],
    accent: '#c4a7a6',
    second: '#8bb49f',
    sway: 1,
  },
  Summer: {
    base: '#05516c',
    dark: '#092b54',
    glow: '#017d88',
    rim: ['#128990', '#4fcabc', '#f4d886'],
    accent: '#b7b997',
    second: '#86b7bf',
    sway: 0.58,
  },
};
function path(c: Pen, points: string, color: string, width?: number) {
  const shape = new Path2D(points);
  if (width) {
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke(shape);
  } else {
    c.fillStyle = color;
    c.fill(shape);
  }
}
function shape(c: Pen, x: number, y: number, size: number, angle: number, opacity: number, fn: Glyph) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(size, size);
  c.globalAlpha *= opacity;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  fn(c);
  c.restore();
}
function petal(c: Pen, color: string) {
  path(c, 'M0 10 Q-11 1 -6 -8 Q-1 -11 0 -7 Q6 -12 8 -5 Q10 4 0 10Z', color);
}
function blossom(c: Pen, color: string) {
  for (let i = 0; i < 5; i++) {
    c.rotate(tau / 5);
    path(c, 'M0 0 C-8 0 -13 -14 -6 -18 Q-2 -20 0 -16 Q4 -21 8 -17 C13 -9 7 0 0 0Z', color);
    path(c, 'M0 0 L0 -7', '#8b7776', 1.7);
  }
  path(c, 'M0 -3 L3 -1 L2 3 L-2 3 L-3 -1Z', '#b3aa8b');
}
function maple(c: Pen, color: string, detail = true) {
  path(
    c,
    'M0 16 L-16 18 L-14 13 L-28 3 L-22 1 L-24 -8 L-14 -5 L-12 -11 L-6 -3 L-10 -23 L-4 -20 L0 -29 L5 -19 L11 -23 L7 -4 L14 -12 L15 -6 L25 -9 L23 0 L29 2 L14 13 L16 17 Z',
    color,
  );
  path(c, 'M0 13 Q1 23 6 27', color, 1.7);
  if (detail) {
    path(c, 'M0 -21 L0 15 M-20 2 L0 12 L19 2 M-5 -13 L0 1 L6 -12', '#ad4523', 0.92);
    path(c, 'M-8 8 L-13 0 M8 8 L14 0 M-4 10 L-12 12 M4 10 L13 12', '#ad4523', 0.62);
  }
}
function crystal(c: Pen, color: string) {
  for (let i = 0; i < 6; i++) {
    c.rotate(tau / 6);
    path(c, 'M0 0 L0 -22 M-6 -17 L0 -11 L6 -17 M-3 -9 L0 -6 L3 -9', color, 2.1);
  }
}
function sunset(c: Pen, color: string) {
  c.save();
  c.beginPath();
  c.arc(0, 0, 20, Math.PI, tau);
  c.closePath();
  c.clip();
  c.fillStyle = color;
  c.fillRect(-22, -22, 44, 13);
  c.fillRect(-22, -7, 44, 3);
  c.fillRect(-22, -2, 44, 2);
  c.restore();
  for (let i = 0; i < 9; i++) {
    const a = 0.16 + (i * (Math.PI - 0.32)) / 8;
    const x = Math.cos(a),
      y = -Math.sin(a);
    c.beginPath();
    c.moveTo(x * 24, y * 24);
    c.lineTo(x * 30, y * 30);
    c.lineWidth = 1.8;
    c.strokeStyle = color;
    c.stroke();
  }
}
function star(c: Pen, color: string) {
  path(c, 'M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10Z', color);
}

export type Season = keyof typeof palettes;

export function seasonFor(month: number, preview?: string | null): Season {
  const override = (Object.keys(palettes) as Season[]).find((key) => key.toLowerCase() === preview);
  return override ?? (month < 3 || month === 12 ? 'Winter' : month < 6 ? 'Spring' : month < 9 ? 'Summer' : 'Fall');
}

export function setupRipple(section: HTMLElement, signal: AbortSignal) {
  const edge = section.querySelector<HTMLCanvasElement>('.vc-landscape');
  const drift = section.querySelector<HTMLCanvasElement>('.vc-motifs');
  const heading = section.querySelector<HTMLElement>('h2');
  const viewport = section.querySelector<HTMLElement>('[data-vc-logo-viewport]');
  if (!edge || !drift || !heading || !viewport) return;
  const bgCtx = edge.getContext('2d');
  const paint = drift.getContext('2d');
  if (!bgCtx || !paint) return;
  // Use the US Pacific calendar for the summit. Only previews accept a seasonal override.
  const month = Number(
    new Intl.DateTimeFormat('en-US', { month: 'numeric', timeZone: 'America/Los_Angeles' }).format(new Date()),
  );
  const season = seasonFor(
    month,
    section.hasAttribute('data-season-preview') ? new URLSearchParams(location.search).get('season') : null,
  );
  const s = palettes[season];
  section.dataset.vcRipple = season.toLowerCase();
  const rows = Array.from(section.querySelectorAll<HTMLElement>('.vc-logo-track'), (track) => ({
    track,
    items: Array.from(track.querySelectorAll<HTMLElement>('li')),
  }));
  const visible: { x: number; y: number }[] = [];
  let w = 0,
    h = 0,
    mw = 0,
    mh = 0,
    elapsed = 0,
    still = true,
    clipPath: Path2D;
  let title = new DOMRect();
  const smooth = (n: number) => {
    n = clamp(n);
    return n * n * (3 - 2 * n);
  };
  const bounds = (t: number, bottom: boolean) => {
    const d = 0.063 + 0.075 * Math.sin(Math.PI * t * 1.5 + Math.PI * 0.75) ** 2;
    return h * (bottom ? 1 - d : d);
  };
  function drawBackground(ctx: Pen) {
    const line = (k: number) => {
      const pts = [];
      for (const b of [false, true]) {
        for (let i = 0; i <= 120; i++) {
          const t = b ? 1 - i / 120 : i / 120;
          const dist = h * k * (0.0117 + 0.0066 * Math.cos(tau * 2 * t + k * 0.5));
          pts.push((t * w).toFixed(1) + ' ' + (bounds(t, b) + (b ? dist : -dist)).toFixed(1));
        }
      }
      return 'M' + pts.join('L') + 'Z';
    };
    for (let j = 3; j > 0; j--) {
      ctx.fillStyle = s.rim[j - 1];
      ctx.fill(new Path2D(line(j)));
    }
    const clip = line(0);
    clipPath = new Path2D(clip);

    ctx.save();
    ctx.clip(clipPath);
    const bg = ctx.createLinearGradient(0, h * 0.96, w * 0.68, 0);
    bg.addColorStop(0, s.dark);
    bg.addColorStop(0.78, s.base);
    bg.addColorStop(1, s.base);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    const light = ctx.createRadialGradient(0.08 * w, 0.13 * h, 0, 0.08 * w, 0.13 * h, 0.53 * w);
    light.addColorStop(0, s.glow);
    light.addColorStop(1, 'transparent');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
  const positions = [
    [0.05, 0.62, -1.28, 0.69],
    [0.096, 0.42, 0.55, 0.82],
    [0.137, 1.02, -0.51, 1],
    [0.166, 0.57, 0.88, 0.88],
    [0.244, 0.45, -1.12, 0.64],
    [0.292, 0.73, 1.18, 0.8],
    [0.428, 0.39, -0.76, 0.58],
    [0.595, 0.48, 0.95, 0.69],
    [0.684, 0.39, -1.3, 0.55],
    [0.743, 0.82, 0.72, 1],
    [0.778, 0.46, -0.83, 0.72],
    [0.854, 0.55, 0.6, 0.64],
    [0.891, 1.06, 1.12, 0.95],
    [0.923, 0.45, -0.75, 0.81],
    [0.967, 0.56, 0.88, 0.62],
  ] as const;
  const stagger = [0.03, 0.77, 0.25, 0.61, 0.39, 0.91, 0.49, 0.71, 0.15, 0.54, 0.29, 0.83, 0.08, 0.48, 0.95];
  function drawSeason(ctx: Pen) {
    ctx.clearRect(0, 0, w, h);

    ctx.save();
    ctx.clip(clipPath);
    const scale = clamp(w / 710, 0.73, 1.4);
    const mobile = w < 510;
    for (const [i, [t, weight, angle, alpha]] of positions.entries()) {
      if (mobile && [1, 4, 6, 8, 11].includes(i)) continue;
      const fixed = season === 'Summer' && i === 2;
      const cycle = still || fixed ? 0.7 : (elapsed / (18.5 + (i % 4) * 1.25) + stagger[i]) % 1;
      const fall = clamp(cycle / (0.412 + 0.018 * (i % 3)));
      const descent = fall - 0.054 * Math.sin(tau * fall);
      const wind = (0.018 + 0.019 * weight) * Math.min(w, 870) * s.sway;
      const wave = tau * fall * (1.22 + 0.12 * (i % 5)) + i * 2.58;
      const air = 1 - smooth((fall - 0.74) / 0.26);
      const x = clamp(w * t + wind * (Math.sin(wave) * air + (1 - fall) * angle), 0.024 * w, 0.976 * w);
      const slope = Math.atan2(bounds(t + 0.01, true) - bounds(t - 0.01, true), w * 0.02);
      const size = scale * (weight + (1 - weight) * air * 0.36);
      const tone = i % 3 === 0 || weight > 0.9 ? s.accent : s.second;
      const rest = (radius: number, turn: number, glyph: Glyph, lift: number) => {
        const r = size * radius;
        const top = bounds(x / w, false) - r * 1.25;
        const bottom = bounds(x / w, true) - r * lift;
        const y = top + (bottom - top) * descent;
        const extent = r * (season === 'Summer' && !fixed ? 0.45 : 1);
        const soft = clamp(w * 0.028, 11, 24);
        const fromTitle = Math.max(title.left - x, x - title.right, title.top - y, y - title.bottom);
        let space = smooth((fromTitle - extent) / soft);
        for (const logo of visible) {
          const gap = Math.max(Math.abs(x - logo.x) - mw * 0.56, Math.abs(y - logo.y) - mh * 0.52);
          space = Math.min(space, smooth((gap - extent * 0.8) / soft));
        }
        const opacity = space * alpha * 0.36 * (1 - smooth((cycle - 0.88) / 0.12));
        if (opacity < 0.003) return;
        const tilt = slope + turn + air * (0.76 * Math.sin(wave + 0.6) + angle * (1 - fall) * 2) * s.sway;
        shape(ctx, x, y, r / 24, tilt, opacity, (k) => {
          if (season === 'Spring' || season === 'Fall')
            k.scale(1 - air * 0.41 * Math.pow(Math.sin(wave * 1.35), 2), 1);
          glyph(k);
        });
      };
      if (season === 'Fall') {
        rest(13, angle, (k) => maple(k, tone, weight > 0.65), 0.8);
      } else if (season === 'Winter') {
        rest(13, angle, (k) => crystal(k, tone), 0.72);
      } else if (season === 'Spring') {
        if (weight > 0.78) rest(13, angle, (k) => blossom(k, tone), 0.68);
        else rest(16, angle, (k) => petal(k, tone), 0.4);
      } else if (i === 2) {
        rest(19, 0, (k) => sunset(k, tone), 0);
      } else if (i !== 3) {
        rest(19, 0.05, (k) => star(k, tone), 0.46);
      }
    }
    ctx.restore();
  }

  // The CSS marquee still owns horizontal scrolling and the seamless repeat.
  // Read one position per track, then offset only the on-screen logos vertically.
  function positionRows() {
    const { left, top } = section.getBoundingClientRect();
    const trackBoxes = rows.map(({ track }) => track.getBoundingClientRect());
    visible.length = 0;
    rows.forEach(({ items }, row) => {
      const rect = trackBoxes[row];
      const pitch = rect.width / items.length;
      items.forEach((item, i) => {
        const x = rect.left - left + pitch * i + mw / 2;
        if (x < -mw || x > w + mw) return;
        const offset = 0.048 * h * Math.cos((tau * x) / w);
        item.style.translate = '0 ' + offset.toFixed(2) + 'px';
        visible.push({ x, y: rect.top - top + rect.height / 2 + offset });
      });
    });
  }
  function measure() {
    const box = section.getBoundingClientRect();
    w = box.width;
    h = box.height;
    const logo = rows[0].items[0];
    mw = logo.offsetWidth;
    mh = logo.offsetHeight;
    // Keep the falling artwork clear of the heading in canvas coordinates.
    const rect = heading!.getBoundingClientRect();
    title = new DOMRect(rect.left - box.left, rect.top - box.top, rect.width, rect.height);
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    for (const ctx of [bgCtx!, paint!]) {
      ctx.canvas.width = Math.round(w * ratio);
      ctx.canvas.height = Math.round(h * ratio);
      ctx.scale(ratio, ratio);
    }
    drawBackground(bgCtx!);
    update();
  }
  let handle = 0,
    last = 0;
  const tick = (now: number) => {
    if (last) elapsed += Math.min((now - last) / 1000, 0.06);
    last = now;
    positionRows();
    drawSeason(paint!);
    handle = requestAnimationFrame(tick);
  };
  function update() {
    cancelAnimationFrame(handle);
    last = 0;
    still = section.dataset.vcLogoAnimated !== 'true';
    if (still) {
      for (const row of rows) for (const item of row.items) item.style.removeProperty('translate');
      visible.length = 0;
    } else positionRows();
    drawSeason(paint!);
    if (!still && section.dataset.vcLogoActive === 'true' && !viewport!.matches(':focus'))
      handle = requestAnimationFrame(tick);
  }
  const resize = new ResizeObserver(measure);
  resize.observe(section);
  resize.observe(heading);
  viewport.addEventListener('focus', update, { signal });
  viewport.addEventListener('blur', update, { signal });
  signal.addEventListener(
    'abort',
    () => {
      resize.disconnect();
      cancelAnimationFrame(handle);
    },
    { once: true },
  );
  measure();
  return update;
}
