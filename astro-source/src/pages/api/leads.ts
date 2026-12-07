import type { APIRoute } from 'astro';
import { handleLeadRequest } from '../../lib/leads';

export const prerender = false;

export const POST: APIRoute = ({ request, clientAddress }) => handleLeadRequest(request, { clientAddress });

export const ALL: APIRoute = () => new Response(JSON.stringify({ ok: false, code: 'method_not_allowed', message: 'Submit requests using the website form.' }), {
  status: 405,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Allow': 'POST', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
});
