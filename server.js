/**
 * Digital Metrya — Local preview server
 * Run: node server.js
 * Open: http://localhost:3000
 */
const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = 3000;
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css',
  '.js':   'application/javascript',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.ttf':  'font/ttf',
};

const server = http.createServer((req, res) => {
  let urlPath = req.url.split('?')[0];

  // Route map
  const routes = {
    '/':                '/index.html',
    '/wedding':         '/wedding/index.html',
    '/samples/wedding': '/wedding/index.html',
    '/wedding-preview': '/wedding/index.html',
    '/digitalmetrya':   '/index.html',
  };

  if (routes[urlPath]) urlPath = routes[urlPath];

  let filePath = path.join(ROOT, urlPath);

  // Try directory → index.html
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>404 \u2014 Digital Metrya</title></head><body style="font-family:sans-serif;text-align:center;padding:60px"><h1>404 \u2014 Not found</h1><p><a href="/">\u2190 Home</a></p></body></html>`);
    return;
  }

  const ext  = path.extname(filePath).toLowerCase();
  const mime = MIME[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'no-store' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log('\n╔══════════════════════════════════════════╗');
  console.log('║   Digital Metrya — Local Preview Server  ║');
  console.log('╠══════════════════════════════════════════╣');
  console.log(`║   http://localhost:${PORT}                   ║`);
  console.log(`║   http://localhost:${PORT}/wedding            ║`);
  console.log(`║   http://localhost:${PORT}/digitalmetrya      ║`);
  console.log('╚══════════════════════════════════════════╝\n');
});
