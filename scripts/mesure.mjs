/* Lighthouse (mobile) sur l'accueil du build local, servi compressé comme chez
   l'hébergeur. Trois passages ; la médiane est écrite dans src/data/mesures.js.
   `npm run mesure` construit le site, le mesure, puis le reconstruit avec les
   chiffres. En cas d'échec, mesures.js n'est pas modifié. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handler } from './serveur.mjs';

const LIGHTHOUSE = 'lighthouse@13.9.1';
const RUNS = 3;
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TARGET = path.join(ROOT, 'src/data/mesures.js');

/* Chrome : CHROME_PATH, sinon Chrome installé, sinon le Chrome de test de Playwright. */
function findChrome() {
  const installed = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  if (fs.existsSync(installed)) return installed;
  const cache = path.join(os.homedir(), 'Library/Caches/ms-playwright');
  if (!fs.existsSync(cache)) return undefined; // Lighthouse cherchera lui-même
  return fs.readdirSync(cache)
    .filter(d => /^chromium-\d+$/.test(d))
    .sort((a, b) => b.split('-')[1] - a.split('-')[1])
    .flatMap(d => ['chrome-mac-arm64', 'chrome-mac-x64'].map(a => path.join(cache, d, a, 'Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')))
    .find(f => fs.existsSync(f));
}
const chrome = findChrome();
console.log('Navigateur : ' + (chrome || 'recherche automatique'));

if (!fs.existsSync(path.join(ROOT, 'dist/index.html'))) {
  console.error('Pas de build : lancez d’abord npm run build.');
  process.exit(1);
}

const median = list => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mesure-'));
let server;
try {
  server = http.createServer(handler(path.join(ROOT, 'dist')));
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(4199, 'localhost', resolve);
  });
  /* Asynchrone : le serveur tourne dans ce même processus. */
  const run = i => new Promise((resolve, reject) => {
    const out = path.join(tmp, `${i}.json`);
    const child = spawn('npx', ['--yes', LIGHTHOUSE, 'http://localhost:4199/', '--quiet', '--output=json', `--output-path=${out}`, '--chrome-flags=--headless=new'], { stdio: 'inherit', env: { ...process.env, ...(chrome && { CHROME_PATH: chrome }) } });
    child.on('error', reject);
    child.on('exit', code => (code === 0 ? resolve(JSON.parse(fs.readFileSync(out, 'utf8'))) : reject(new Error(`Lighthouse a échoué (code ${code})`))));
  });

  const reports = [];
  for (let i = 1; i <= RUNS; i++) {
    console.log(`Mesure ${i} sur ${RUNS}…`);
    const r = await run(i);
    if (r.runtimeError) throw new Error(r.runtimeError.message);
    reports.push(r);
  }
  const mid = (get, what) => {
    const values = reports.map(get);
    if (!values.every(Number.isFinite)) throw new Error(`Valeur absente : ${what}`);
    return median(values);
  };
  const score = key => Math.round(mid(r => r.categories[key]?.score ?? NaN, key) * 100);
  const d = new Date();
  const mesures = {
    date: [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'),
    runs: RUNS,
    performance: score('performance'),
    accessibility: score('accessibility'),
    bestPractices: score('best-practices'),
    seo: score('seo'),
    lcp: Math.round(mid(r => r.audits['largest-contentful-paint']?.numericValue ?? NaN, 'LCP')),
    cls: Number(mid(r => r.audits['cumulative-layout-shift']?.numericValue ?? NaN, 'CLS').toFixed(3)),
  };
  const head = fs.readFileSync(TARGET, 'utf8').split('export const MESURES')[0];
  fs.writeFileSync(TARGET, `${head}export const MESURES = ${JSON.stringify(mesures, null, 2)};\n`);
  console.log(mesures, '\nÉcrit dans src/data/mesures.js.');
} catch (e) {
  console.error('Mesure impossible, fichier inchangé : ' + e.message);
  process.exitCode = 1;
} finally {
  server?.close();
  server?.closeAllConnections();
  fs.rmSync(tmp, { recursive: true, force: true });
}
