/* npm run mesure : Lighthouse (mobile) sur l'accueil du build local.
   Trois passages ; la médiane est écrite dans src/data/mesures.js.
   Prérequis : npm run build, et Chrome installé. En cas d'échec, le fichier
   n'est pas modifié. Relancer ensuite npm run build pour publier les chiffres. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';

const LIGHTHOUSE = 'lighthouse@13.9.1';
const RUNS = 3;
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TARGET = path.join(ROOT, 'src/data/mesures.js');

if (!fs.existsSync(path.join(ROOT, 'dist/index.html'))) {
  console.error('Pas de build : lancez d’abord npm run build.');
  process.exit(1);
}

const median = list => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mesure-'));
let server;
try {
  server = await preview({ root: ROOT, preview: { port: 4199, strictPort: true, open: false } });
  /* Asynchrone : le serveur tourne dans ce même processus. */
  const run = i => new Promise((resolve, reject) => {
    const out = path.join(tmp, `${i}.json`);
    const child = spawn('npx', ['--yes', LIGHTHOUSE, 'http://localhost:4199/', '--quiet', '--output=json', `--output-path=${out}`, '--chrome-flags=--headless=new'], { stdio: 'inherit' });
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
  console.log(mesures, '\nÉcrit dans src/data/mesures.js. Relancez npm run build pour afficher ces chiffres.');
} catch (e) {
  console.error('Mesure impossible, fichier inchangé : ' + e.message);
  process.exitCode = 1;
} finally {
  await server?.close();
  fs.rmSync(tmp, { recursive: true, force: true });
}
