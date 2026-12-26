/* Sert dist/ comme l'hébergeur : textes compressés, et index.html pour les
   adresses sans fichier. Utilisé par scripts/mesure.mjs. */
import fs from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.pdf': 'application/pdf',
};
const COMPRESSED = ['.html', '.js', '.css', '.svg', '.webmanifest', '.xml', '.txt'];

export const handler = dist => (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost'); // « .. » est déjà résolu ici
  let file = path.join(dist, pathname);
  if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) file = path.join(dist, 'index.html');
  const ext = path.extname(file);
  const headers = {
    'Content-Type': TYPES[ext] || 'application/octet-stream',
    'Cache-Control': /^\/(assets|fonts)\//.test(pathname) ? 'public, max-age=31536000, immutable' : 'public, max-age=0',
  };
  let body = fs.readFileSync(file);
  if (COMPRESSED.includes(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    body = gzipSync(body);
    headers['Content-Encoding'] = 'gzip';
  }
  headers['Content-Length'] = body.length;
  res.writeHead(200, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
};
