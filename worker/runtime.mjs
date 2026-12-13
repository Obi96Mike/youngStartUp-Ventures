export function createPreviewWorker(pages, assets, handleLead) {
  const redirects = { '/about/':'/about-us/', '/contact/':'/contact-us/', '/events/':'/summits/', '/summits/past/':'/summits/' };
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
        // Decode only the requested range. A seek should not unpack the whole film.
        const encoded=asset.bodyBase64;
        const length=encoded.length/4*3-(encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0);
        function decode(start,end) {
          const block=Math.floor(start/3);
          const binary=atob(encoded.slice(block*4,Math.ceil(end/3)*4));
          const offset=start-block*3;
          const result=new Uint8Array(end-start);
          for(let i=0;i<result.length;i++) result[i]=binary.charCodeAt(i+offset);
          return result;
        }
        const headers={ 'Cache-Control':'private, max-age=3600', 'Accept-Ranges':'bytes', 'Content-Length':String(length) };
        // A single byte range lets browsers load and seek local videos.
        // Unknown range units, multiple ranges and If-Range fall back to full GET.
        const range=request.method === 'GET' && !request.headers.has('If-Range')
          ? /^bytes=(\d*)-(\d*)$/.exec((request.headers.get('Range') || '').trim()) : null;
        if (range && (range[1] || range[2])) {
          const suffix=range[1] === '';
          const first=Number(range[1] || range[2]);
          const last=range[2] && !suffix ? Number(range[2]) : length-1;
          const start=suffix ? Math.max(0,length-first) : first;
          const end=suffix ? length-1 : Math.min(last,length-1);
          if (!Number.isSafeInteger(first) || !Number.isSafeInteger(last) || !length || (suffix && first===0) || start>=length || end<start) {
            return response(null,416,asset.type,request,{...headers,'Content-Range':`bytes */${length}`,'Content-Length':'0'});
          }
          return response(decode(start,end+1),206,asset.type,request,{...headers,'Content-Range':`bytes ${start}-${end}/${length}`,'Content-Length':String(end-start+1)});
        }
        return response(request.method==='HEAD' ? null : decode(0,length),200,asset.type,request,headers);
      }
      const page=Object.hasOwn(pages,path) ? pages[path] : pages['/404/'];
      if (!page) return response('Page not found',404,'text/plain; charset=utf-8',request);
      const status=Object.hasOwn(pages,path) ? page.status : 404;
      if (status===301 && page.headers.location) return response(null,301,'text/plain; charset=utf-8',request,{Location:new URL(page.headers.location,url).href});
      const type=page.headers?.['content-type'] || page.headers?.['Content-Type'] || 'text/html; charset=utf-8';
      return response(page.body,status,type,request);
    }
  };
}
