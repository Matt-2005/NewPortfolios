/* Garde-fou (npm test), sans dépendance. Échoue si :
   - un effet qui ralentissait le défilement revient dans le code ;
   - une police ou un style est chargé depuis un autre site ;
   - un texte n'existe que dans une langue ;
   - un fichier local cité n'existe pas (sauf CV, film et captures, facultatifs) ;
   - un projet « brouillon » sort en production ;
   - la frise, les points, l'escalier, une démonstration ou un site sont mal remplis. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as content from '../src/data/content.js';
import * as pages from '../src/data/pages.js';
import * as profile from '../src/data/profile.js';
import * as projects from '../src/data/projects.js';
import { FIRST_YEAR, LAST_YEAR, currentMonth, isActiveAt, parseMonth, segments } from '../src/lib/timeline.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const errors = [];
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const all = fs.readdirSync(path.join(ROOT, 'src'), { recursive: true })
  .map(f => path.join('src', f))
  .filter(f => /\.(jsx?|css)$/.test(f));

/* Code réellement livré : tout ce qui est importé depuis src/main.jsx.
   Les anciens fichiers encore présents mais inutilisés n'en font pas partie. */
const reached = new Set();
(function visit(f) {
  if (reached.has(f)) return;
  reached.add(f);
  for (const [, spec] of read(f).matchAll(/(?:from|import)\s*\(?\s*['"](\.[^'"]+)['"]/g)) {
    const base = path.join(path.dirname(f), spec);
    const file = [base, base + '.jsx', base + '.js'].find(x => all.includes(x));
    if (file) visit(file);
    else errors.push(`${f} : import introuvable ${spec}`);
  }
})(path.join('src', 'main.jsx'));
const src = [...reached];
const unused = all.filter(f => !reached.has(f));

const BANNED = [
  [/(from|import)\s*\(?\s*['"](gsap|lenis)\b/, 'bibliothèque d’animation'],
  [/requestAnimationFrame/, 'boucle d’animation'],
  [/addEventListener\(\s*['"](scroll|wheel|touchmove)['"]|\bon(Scroll|Wheel|TouchMove)\b/, 'écoute du défilement'],
  [/<canvas|createElement\(\s*['"]canvas/, 'canvas'],
  [/backdrop-?filter/i, 'backdrop-filter'],
  [/filter:[^;]*blur\(/, 'flou'],
  [/mix-blend-mode|mixBlendMode/, 'mix-blend-mode'],
  [/will-change|willChange/, 'will-change'],
];
const REMOTE = /fonts\.(googleapis|gstatic)\.com|use\.typekit\.net|@import\s+(url\()?['"]?https?:|url\(\s*['"]?https?:/;

for (const f of src) {
  read(f).split('\n').forEach((line, i) => {
    for (const [re, name] of BANNED) if (re.test(line)) errors.push(`${f}:${i + 1} : ${name} interdit`);
  });
}
for (const f of [...src, 'index.html']) if (REMOTE.test(read(f))) errors.push(`${f} : police ou style externe`);

/* Textes : fr et en présents, de même forme */
const filled = v => (Array.isArray(v) ? v.length > 0 && v.every(filled) : typeof v === 'string' && v.trim() !== '');
function walk(v, where) {
  if (!v || typeof v !== 'object') return;
  if (!Array.isArray(v) && ('fr' in v || 'en' in v)) {
    if (!filled(v.fr) || !filled(v.en)) errors.push(`${where} : version fr ou en manquante`);
    else if (Array.isArray(v.fr) && v.fr.length !== v.en.length) errors.push(`${where} : listes fr / en de longueurs différentes`);
    return;
  }
  for (const [k, x] of Object.entries(v)) walk(x, `${where}.${k}`);
}
Object.entries({ content, pages, profile, projects }).forEach(([name, mod]) => walk({ ...mod }, name));

/* Fichiers locaux */
const OPTIONAL = [profile.PROFILE.cv, '/media/immersive.mp4'];
for (const f of [...src, 'index.html', 'public/site.webmanifest']) {
  for (const [, url] of read(f).matchAll(/['"(\s,](\/[\w./-]+\.(?:woff2|webp|jpe?g|png|svg|mp4|pdf|webmanifest))\b/g)) {
    if (OPTIONAL.includes(url) || url.startsWith('/media/projets/')) continue;
    if (!fs.existsSync(path.join(ROOT, 'public', url))) errors.push(`${f} : fichier absent public${url}`);
  }
}

if (projects.VISIBLE_PROJECTS.some(p => p.draft)) errors.push('projects.js : un brouillon est visible en production');
const ids = projects.PROJECTS.map(p => p.id);
if (new Set(ids).size !== ids.length) errors.push('projects.js : identifiant en double');

/* Frise du parcours */
const visibleIds = projects.VISIBLE_PROJECTS.map(p => p.id);
for (const e of content.TIMELINE) {
  const where = `content.js : frise « ${e.id} »`;
  const format = e.yearOnly ? /^\d{4}$/ : /^\d{4}-(0[1-9]|1[0-2])$/;
  if (!format.test(e.start) || (e.end !== null && !format.test(e.end))) { errors.push(`${where} : date invalide`); continue; }
  if ([e.start, e.end].some(d => d && (+d.slice(0, 4) < FIRST_YEAR || +d.slice(0, 4) > LAST_YEAR))) errors.push(`${where} : date hors de la frise`);
  if (e.end && parseMonth(e.start) > parseMonth(e.end, true)) errors.push(`${where} : fin avant le début`);
  if (e.to && !visibleIds.includes(e.to.replace('/projets/', ''))) errors.push(`${where} : lien vers un projet inconnu`);
}
const at = currentMonth(new Date(2026, 11, 15)); // décembre 2026
const entry = id => content.TIMELINE.find(e => e.id === id);
const expect = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) errors.push(`timeline.js : ${what} donne ${JSON.stringify(got)}`); };
expect('le mois courant', at, 47);
expect('les barres de SUPINFO', segments(entry('supinfo'), at).map(s => [s.from, s.to, s.solid]), [[0, 11, false], [12, 47, true], [48, 71, false]]);
expect('les barres du futur poste', segments(entry('suisse'), at).map(s => [s.from, s.to, s.solid]), [[60, 71, false]]);
expect('mars 2026', content.TIMELINE.filter(e => isActiveAt(e, parseMonth('2026-03'), at)).map(e => e.id), ['supinfo', 'webdesignco', 'vicat']);

/* Champs de points et escalier */
for (const f of content.KEY_FIGURES.filter(x => x.dots)) {
  for (const l of ['fr', 'en']) if (Number(f.n[l].replace(/\D/g, '')) !== f.dots) errors.push(`content.js : ${f.dots} points dessinés pour « ${f.n[l]} »`);
  if (!f.cols || f.dots % f.cols) errors.push(`content.js : ${f.dots} points ne remplissent pas des lignes de ${f.cols}`);
}
const states = content.TRAJECTORY.map(s => s.state);
if (states.some(s => !['done', 'now', 'next'].includes(s))) errors.push('content.js : étape de TRAJECTORY sans état valide');
if (states.filter(s => s === 'now').length !== 1) errors.push('content.js : TRAJECTORY doit avoir une seule étape « now »');

/* Démonstrations et sites */
for (const p of projects.PROJECTS) {
  if (p.demo && !['report', 'pipeline'].includes(p.demo)) errors.push(`projects.js : démo inconnue « ${p.demo} »`);
  if (p.site && (!/^https:\/\//.test(p.site.url) || typeof p.site.embed !== 'boolean')) errors.push(`projects.js : site mal rempli pour ${p.id}`);
}

if (errors.length) {
  console.error(errors.map(e => '✗ ' + e).join('\n'));
  process.exit(1);
}
console.log(`Contrôles réussis : ${src.length} fichiers livrés, ${ids.length} projets.`);
if (unused.length) console.log(`À supprimer plus tard : ${unused.length} anciens fichiers inutilisés.\n${unused.map(f => '  ' + f).join('\n')}`);
