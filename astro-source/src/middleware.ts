import { defineMiddleware } from 'astro:middleware';
import { isSiteLive } from './data/site';
import { setNavigationLinkTargets } from './lib/navigation-links';
export const onRequest = defineMiddleware(async (context, next) => {
  const redirects: Record<string,string> = { '/about/':'/about-us/', '/contact/':'/contact-us/', '/events/':'/summits/', '/summits/past/':'/summits/' };
  const destination = redirects[context.url.pathname];
  if (destination) return context.redirect(destination, 301);
  let response = await next();
  if (context.request.method !== 'HEAD' && response.body && response.headers.get('Content-Type')?.includes('text/html')) {
    const html = setNavigationLinkTargets(await response.text(), context.url);
    const headers = new Headers(response.headers);
    headers.delete('Content-Length');
    headers.delete('ETag');
    response = new Response(html, { status: response.status, statusText: response.statusText, headers });
  }
  response.headers.set('X-Content-Type-Options','nosniff');
  response.headers.set('Referrer-Policy','strict-origin-when-cross-origin');
  response.headers.set('X-Frame-Options','DENY');
  response.headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=()');
  if (!isSiteLive) response.headers.set('X-Robots-Tag','noindex, nofollow');
  if (context.url.pathname.startsWith('/api/')) response.headers.set('Cache-Control','no-store');
  return response;
});
