// Local preview of dist/ on http://localhost:8090
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
const ROOT = resolve(import.meta.dirname ?? '.', 'dist');
const PORT = +(process.env.PORT || 8090);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain' };
createServer(async (req, res) => {
  try {
    let p = resolve(ROOT, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (p !== ROOT && !p.startsWith(ROOT + sep)) { res.writeHead(400); return res.end(); }
    try { if ((await stat(p)).isDirectory()) p = join(p, 'index.html'); await stat(p); } catch { p = join(ROOT, req.url.startsWith('/en/') ? 'en/404.html' : '404.html'); res.statusCode = 404; }
    const data = await readFile(p);
    res.setHeader('Content-Type', TYPES[extname(p)] || 'application/octet-stream');
    res.end(data);
  } catch { res.writeHead(400); res.end(); }
}).listen(PORT, '127.0.0.1', () => console.log(`http://localhost:${PORT}`));
