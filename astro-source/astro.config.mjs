import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://youngstartup.com',
  output: 'server',
  adapter: process.env.VERCEL === '1' ? vercel() : node({ mode: 'standalone' }),
  trailingSlash: 'always',
  markdown: { syntaxHighlight: false },
  devToolbar: { enabled: false },
  security: {
    checkOrigin: true,
    csp: { directives: ["default-src 'self'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "frame-src 'self' https://www.youtube-nocookie.com https://www.google.com/maps/embed https://www.linkedin.com/embed/feed/update/", "object-src 'none'", "base-uri 'self'", "form-action 'self'"] },
  },
  // Summit navigation keeps the original document's CSP. External styles
  // remain loadable when a new route needs different component CSS.
  build: { inlineStylesheets: 'never' },
  image: { responsiveStyles: true },
  vite: {
    // External modules let the event router await page scripts under the existing script policy.
    build: { assetsInlineLimit: file => file.endsWith('.js') ? false : undefined },
    server: { strictPort: true },
    ssr: { external: ['node:sqlite'] },
  },
});
