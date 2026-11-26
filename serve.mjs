import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(root, 'dist');
const DEFAULT_PORT = 5178;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
};

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('✗ dist/ não encontrado. Execute `pnpm run build` primeiro.');
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost');
  const candidate = path.join(distDir, pathname === '/' ? 'index.html' : path.normalize(pathname));
  const file = fs.existsSync(candidate) && fs.statSync(candidate).isFile()
    ? candidate
    : path.join(distDir, 'index.html');
  res.writeHead(200, {
    'Content-Type': MIME[path.extname(file)] ?? 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  fs.createReadStream(file).pipe(res);
});

const port = Number(process.env.PORT ?? DEFAULT_PORT);
server.listen(port, '127.0.0.1', () => {
  console.log(`✓ rennwerke-pitch  http://localhost:${port}/`);
});
