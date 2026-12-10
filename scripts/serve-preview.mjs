import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import worker from '../dist/server/index.js';

const port = Number(process.env.PORT || 4321);
const origin = 'http://127.0.0.1:' + port;

createServer(async (incoming, outgoing) => {
  try {
    const init = { method: incoming.method, headers: incoming.headers };
    if (incoming.method !== 'GET' && incoming.method !== 'HEAD') {
      init.body = incoming;
      init.duplex = 'half';
    }
    const request = new Request(new URL(incoming.url, origin), init);
    const result = await worker.fetch(request);
    outgoing.writeHead(result.status, Object.fromEntries(result.headers));
    if (result.body) {
      Readable.fromWeb(result.body).pipe(outgoing);
    } else {
      outgoing.end();
    }
  } catch (error) {
    console.error('Local preview request failed', error.message);
    outgoing.writeHead(500);
    outgoing.end('Local preview request failed');
  }
}).listen(port, '127.0.0.1', () => console.log(origin));
