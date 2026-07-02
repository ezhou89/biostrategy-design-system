// Minimal static file server rooted at the repo, for the prerender pass.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const ROOT = new URL('..', import.meta.url).pathname;
const TYPES = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript',
  '.mjs':'text/javascript', '.json':'application/json', '.svg':'image/svg+xml',
  '.png':'image/png', '.woff2':'font/woff2', '.woff':'font/woff', '.ttf':'font/ttf' };
export function startServer(port = 0) {
  const server = http.createServer(async (req, res) => {
    try {
      const p = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
      const buf = await readFile(join(ROOT, p));
      res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
      res.end(buf);
    } catch { res.writeHead(404); res.end('not found'); }
  });
  return new Promise(r => server.listen(port, () => r({ server, port: server.address().port })));
}
if (import.meta.url === `file://${process.argv[1]}`) startServer(8777).then(({port}) => console.log(`serving :${port}`));
