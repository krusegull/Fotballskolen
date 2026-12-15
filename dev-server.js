// Lokal testserver som oppfører seg som Vercel: statiske filer + /api/*.js
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.mp4': 'video/mp4', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const port = process.env.PORT || 3000;
http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://localhost');
  if (u.pathname.startsWith('/api/')) {
    const name = u.pathname.slice(5).replace(/[^a-z0-9-]/gi, '');
    const file = path.join(root, 'api', name + '.js');
    if (!name || name.startsWith('_') || !fs.existsSync(file)) { res.statusCode = 404; return res.end('{}'); }
    const mod = await import(file);
    return mod.default(req, res);
  }
  let p = decodeURIComponent(u.pathname);
  if (p === '/') p = '/index.html';
  if (!path.extname(p)) p += '.html';
  const f = path.join(root, path.normalize(p));
  if (!f.startsWith(root) || !fs.existsSync(f) || p.includes('node_modules') || p.startsWith('/api') || p.startsWith('/test')) { res.statusCode = 404; return res.end('Ikke funnet'); }
  const st = fs.statSync(f), range = req.headers.range;
  res.setHeader('Content-Type', types[path.extname(f)] || 'application/octet-stream');
  if (range) {
    const [a, b] = range.replace('bytes=', '').split('-'); const s = +a, e = b ? +b : st.size - 1;
    res.writeHead(206, { 'Content-Range': `bytes ${s}-${e}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': e - s + 1 });
    return fs.createReadStream(f, { start: s, end: e }).pipe(res);
  }
  res.setHeader('Content-Length', st.size);
  fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log('http://localhost:' + port));
