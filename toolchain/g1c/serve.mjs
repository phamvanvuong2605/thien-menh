import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';
import {fileURLToPath} from 'node:url';

const preview = new URL('../preview-g1c/', import.meta.url);
const types = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.glb': 'model/gltf-binary'};
export function listen(port = 4181) {
  const server = createServer(async (request, response) => {
    const path = new URL(request.url, 'http://127.0.0.1').pathname.slice(1) || 'index.html';
    const contentType = types[extname(path)];
    if (!contentType || !/^(?:[\w-]+\/)*[\w.-]+\.[a-z]+$/.test(path)) { response.writeHead(404).end(); return; }
    try {
      const bytes = await readFile(new URL(path, preview));
      response.writeHead(200, {'Content-Type': contentType, 'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'self'; img-src 'self' data: blob:; object-src 'none'; frame-ancestors 'none'"}).end(bytes);
    } catch { response.writeHead(404).end(); }
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const server = await listen();
  console.log('Thử chuyển động G1c · http://127.0.0.1:' + server.address().port);
}
