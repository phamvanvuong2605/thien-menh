import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {extname} from 'node:path';

const preview = new URL('../preview/', import.meta.url);
const types = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.glb': 'model/gltf-binary', '.webp': 'image/webp'};
export function listen(port = 4179) {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    if (!/^([A-Za-z0-9_.-]+\.\w+|assets\/[A-Za-z0-9_.-]+\.\w+)$/.test(path) || !types[extname(path)]) {
      res.writeHead(404).end();
      return;
    }
    try {
      const bytes = await readFile(new URL(path, preview));
      res.writeHead(200, {'Content-Type': types[extname(path)], 'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'self'; img-src 'self' blob: data:; object-src 'none'"}).end(bytes);
    } catch {
      if (!res.headersSent) res.writeHead(404);
      res.end();
    }
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const server = await listen();
  console.log('Xưởng hoạt ảnh: http://127.0.0.1:' + server.address().port);
}
