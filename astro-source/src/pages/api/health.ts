import type { APIRoute } from 'astro';
export const GET: APIRoute = () => new Response(JSON.stringify({application:'ysv-website',status:'ok'}),{headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
