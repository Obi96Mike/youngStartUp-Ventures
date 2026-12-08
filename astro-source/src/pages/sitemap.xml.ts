import type { APIRoute } from 'astro';
import { getIndexableRoutes } from '../data/routes';
import { brand } from '../data/site';
export const GET: APIRoute = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${getIndexableRoutes().map(path => `<url><loc>${brand.site}${path}</loc></url>`).join('')}</urlset>`, { headers: {'Content-Type':'application/xml; charset=utf-8'} });
