// A small static server for dist/, used by the browser tests and screenshots.
// It sends the headers in public/_headers, so the Content Security Policy is tested too,
// and answers missing pages with 404.html and a real 404 status.
import { gzipSync } from 'node:zlib';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = Number(process.env.PORT || 4321);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.pdf': 'application/pdf',
  '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json',
};

async function siteHeaders() {
  const headers = {};
  try {
    const text = await readFile(join(DIST, '_headers'), 'utf8');
    for (const line of text.split('\n')) {
      const match = line.match(/^\s+([A-Za-z-]+):\s*(.+)$/);
      // HSTS and upgrade-insecure-requests are for HTTPS; this server is plain HTTP on localhost.
      if (match && match[1] !== 'Strict-Transport-Security') {
        headers[match[1]] = match[2].replace(/;\s*upgrade-insecure-requests/, '');
      }
    }
  } catch { /* no headers file */ }
  return headers;
}

async function find(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
  const candidates = clean.endsWith('/') ? [join(clean, 'index.html')] : [clean, clean + '.html'];
  for (const candidate of candidates) {
    const file = join(DIST, candidate);
    if (!file.startsWith(DIST)) continue;
    try { if ((await stat(file)).isFile()) return file; } catch { /* try the next */ }
  }
  return null;
}

const base = await siteHeaders();

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (process.env.SLOW && url.pathname.startsWith('/_astro/')) {
    await new Promise((done) => setTimeout(done, Number(process.env.SLOW)));
  }
  let file = await find(url.pathname);
  let status = 200;
  if (!file && !extname(url.pathname) && !url.pathname.endsWith('/')) {
    response.writeHead(301, { Location: url.pathname + '/' + url.search });
    return response.end();
  }
  if (!file) { file = join(DIST, '404.html'); status = 404; }
  try {
    let body = await readFile(file);
    const type = TYPES[extname(file)] || 'application/octet-stream';
    const extra = {};
    // Text is sent compressed, as every real host does, so measurements here are honest.
    if (/^(text\/|application\/(javascript|json|xml)|image\/svg)/.test(type) && /\bgzip\b/.test(request.headers['accept-encoding'] || '')) {
      body = gzipSync(body);
      extra['Content-Encoding'] = 'gzip';
      extra.Vary = 'Accept-Encoding';
    }
    // Files with a hash in their name never change.
    if (/\.[0-9a-f]{8}\.|\/_astro\//i.test(file)) extra['Cache-Control'] = 'public, max-age=31536000, immutable';
    response.writeHead(status, { ...base, ...extra, 'Content-Type': type });
    response.end(body);
  } catch {
    response.writeHead(500, { 'Content-Type': 'text/plain' });
    response.end('Something went wrong.');
  }
}).listen(PORT, () => console.log(`Serving dist/ at http://localhost:${PORT}`));
