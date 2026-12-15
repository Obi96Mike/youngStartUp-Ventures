import { defineMiddleware } from 'astro:middleware';
import { isSiteLive } from './data/site';
export const onRequest = defineMiddleware(async (context, next) => {
  const redirects: Record<string,string> = { '/about/':'/about-us/', '/contact/':'/contact-us/', '/events/':'/summits/', '/summits/past/':'/summits/' };
  const destination = redirects[context.url.pathname];
  if (destination) return context.redirect(destination, 301);
  const response = await next();
  response.headers.set('X-Content-Type-Options','nosniff');
  response.headers.set('Referrer-Policy','strict-origin-when-cross-origin');
  response.headers.set('X-Frame-Options','DENY');
  response.headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=()');
  if (!isSiteLive || context.url.pathname.startsWith('/api/') || response.status >= 400) response.headers.set('X-Robots-Tag','noindex, nofollow');
  if (context.url.pathname.startsWith('/api/')) response.headers.set('Cache-Control','no-store');
  return response;
});
