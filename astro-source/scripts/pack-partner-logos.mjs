// Run with node scripts/pack-partner-logos.mjs after updating the partner artwork.
// Pack the existing display crops at native resolution, without redrawing logos.
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const data = JSON.parse(await readFile(new URL('../src/data/sponsors-2026.json', import.meta.url), 'utf8'));
const seen = new Set();
const crops = [];
for (const event of data.events) {
  for (const tier of event.tiers) {
    for (const { name, logo } of tier.sponsors) {
      const key = name.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      const [x, y, w, h] = logo.inkBounds;
      const left = Math.max(0, x - 3);
      const top = Math.max(0, y - 3);
      const width = Math.min(logo.width, x + w + 3) - left;
      const height = Math.min(logo.height, y + h + 3) - top;
      const source = await readFile(new URL('../public' + logo.src, import.meta.url));
      const input = await sharp(source).extract({ left, top, width, height }).ensureAlpha().raw().toBuffer();
      crops.push({ src: logo.src, input, width, height });
    }
  }
}

const frames = {};
const layers = [];
let left = 0, top = 0, bottom = 0, right = 0;
for (const { src, input, width, height } of crops.sort((a,b) => b.height - a.height)) {
  if (left + width > 768) {
    top = bottom + 4;
    left = 0;
  }
  frames[src] = { left, top, width, height };
  layers.push({ input, left, top, width, height });
  right = Math.max(right, left + width);
  bottom = Math.max(bottom, top + height);
  left += width + 4;
}
// Copy RGBA bytes directly to avoid rounding semitransparent brand artwork.
const pixels = Buffer.alloc(right * bottom * 4);
for (const layer of layers) {
  const stride = layer.width * 4;
  for (let y = 0; y < layer.height; y++) {
    const offset = ((layer.top + y) * right + layer.left) * 4;
    layer.input.copy(pixels, offset, y * stride, (y + 1) * stride);
  }
}
const sheet = await sharp(pixels, { raw: { width: right, height: bottom, channels: 4 } })
  .webp({ lossless: true, quality: 100, effort: 6 }).toBuffer();
await writeFile(new URL('../src/assets/partner-logos.webp', import.meta.url), sheet);
await writeFile(new URL('../src/data/partner-logo-frames.json', import.meta.url), JSON.stringify(frames, null, 2) + '\n');
console.log(layers.length, 'logos,', sheet.length, 'bytes');
