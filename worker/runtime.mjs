export function createPreviewWorker(pages, assets, handleLead) {
  const redirects = { '/about/':'/about-us/', '/contact/':'/contact-us/', '/events/':'/summits/' };
  const security = {
    'X-Content-Type-Options':'nosniff',
    'Referrer-Policy':'strict-origin-when-cross-origin',
    'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
    'X-Robots-Tag':'noindex, nofollow',
    'Cache-Control':'private, no-store'
  };
  function response(body, status, type, request, extra = {}) {
    return new Response(request.method === 'HEAD' ? null : body, { status, headers:{...security,'Content-Type':type,...extra} });
  }
  return {
    async fetch(request) {
      const url = new URL(request.url);
      const path = url.pathname;
      if (path === '/api/leads/' || path === '/api/leads') return handleLead(request);
      if (!['GET','HEAD'].includes(request.method)) return response('Method not allowed',405,'text/plain; charset=utf-8',request,{Allow:'GET, HEAD'});
      if (path === '/api/health/' || path === '/api/health') return response(JSON.stringify({application:'ysv-preview',status:'ok',mode:'preview',storesSubmissions:false}),200,'application/json; charset=utf-8',request);
      if (Object.hasOwn(redirects,path)) return response(null,301,'text/plain; charset=utf-8',request,{Location:new URL(redirects[path],url).href});
      if (!path.endsWith('/') && Object.hasOwn(pages,path+'/')) return response(null,301,'text/plain; charset=utf-8',request,{Location:new URL(path+'/',url).href});
      if (Object.hasOwn(assets,path)) {
        const asset=assets[path];
        const binary=atob(asset.bodyBase64);
        const bytes=Uint8Array.from(binary,char=>char.charCodeAt(0));
        return response(bytes,200,asset.type,request,{ 'Cache-Control':'private, max-age=3600' });
      }
      const page=Object.hasOwn(pages,path) ? pages[path] : pages['/404/'];
      if (!page) return response('Page not found',404,'text/plain; charset=utf-8',request);
      const status=Object.hasOwn(pages,path) ? page.status : 404;
      const type=page.headers?.['content-type'] || page.headers?.['Content-Type'] || 'text/html; charset=utf-8';
      return response(page.body,status,type,request);
    }
  };
}
