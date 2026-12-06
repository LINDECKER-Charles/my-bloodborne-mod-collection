// Serves dist/ the way GitHub Pages does: under the site's base path, a folder's index.html
// for a path ending in a slash, and 404.html with a 404 status for anything else.
// Its own server, so the tests never compete with an `astro preview` already running.
// Usage: node tests/serve-dist.mjs <port> <base>
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';

const [port, base = '/'] = process.argv.slice(2);
const root = path.resolve('dist');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff2': 'font/woff2',
};

const isFile = (file) => {
  try {
    return statSync(file).isFile();
  } catch {
    return false;
  }
};

function fileFor(pathname) {
  if (!pathname.startsWith(base)) return null;
  const target = path.resolve(root, decodeURIComponent(pathname.slice(base.length)));
  if (target !== root && !target.startsWith(root + path.sep)) return null;
  if (pathname.endsWith('/'))
    return isFile(path.join(target, 'index.html')) ? path.join(target, 'index.html') : null;
  return isFile(target) ? target : null;
}

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  const file = fileFor(pathname);
  const served = file ?? path.join(root, '404.html');
  response.writeHead(file ? 200 : 404, {
    'Content-Type': TYPES[path.extname(served)] ?? 'application/octet-stream',
  });
  createReadStream(served).pipe(response);
}).listen(Number(port), '127.0.0.1');
