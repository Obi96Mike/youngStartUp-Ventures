import type { APIRoute } from 'astro';
import { brand, isSiteLive } from '../data/site';
export const GET: APIRoute = () => new Response(isSiteLive ? `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${brand.site}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n', { headers:{'Content-Type':'text/plain; charset=utf-8'} });
