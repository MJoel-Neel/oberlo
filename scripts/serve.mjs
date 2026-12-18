// Petit serveur statique local, sans dépendance. Usage : npm start  (ou : node scripts/serve.mjs 8080)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = resolve(fileURLToPath(new URL('..', import.meta.url)));
const port = Number(process.argv[2] || process.env.PORT || 8080);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.webmanifest': 'application/manifest+json'
};

createServer(async (req, res) => {
  try {
    let chemin = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    let fichier = join(racine, chemin);
    if (!fichier.startsWith(racine)) { res.writeHead(403).end('Interdit'); return; }
    let infos = await stat(fichier).catch(() => null);
    if (infos?.isDirectory()) { fichier = join(fichier, 'index.html'); infos = await stat(fichier).catch(() => null); }
    if (!infos) {
      res.writeHead(404, { 'Content-Type': types['.html'] }).end(await readFile(join(racine, '404.html')));
      return;
    }
    res.writeHead(200, { 'Content-Type': types[extname(fichier)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
    res.end(await readFile(fichier));
  } catch {
    res.writeHead(500).end('Erreur serveur');
  }
}).listen(port, () => console.log(`Oberlo disponible sur http://localhost:${port}/  (Ctrl+C pour arrêter)`));
