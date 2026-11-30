// Captures a thumbnail of artifact 02 from the assembled _site folder (run by the deploy workflow).
import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { extname, join } from 'path';
const root = '_site', types = { '.html':'text/html', '.js':'text/javascript', '.jpg':'image/jpeg', '.png':'image/png', '.css':'text/css' };
const srv = createServer(async (req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  try { res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); res.end(await readFile(join(root, p))); }
  catch { res.writeHead(404); res.end(); }
}).listen(4173);
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 1280, height: 800 } });
await pg.goto('http://localhost:4173/artifacts/artifact-02/#mira-1');
await pg.waitForTimeout(5000);
await pg.screenshot({ path: join(root, 'assets/thumbs/artifact-02.jpg'), type: 'jpeg', quality: 82, scale: 'css' });
await b.close(); srv.close();
console.log('thumbnail captured');
