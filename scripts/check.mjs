/* Garde-fou (npm test), sans dépendance. Échoue si :
   - un effet qui ralentissait le défilement revient dans le code ;
   - une police ou un style est chargé depuis un autre site ;
   - un texte n'existe que dans une langue ;
   - un fichier local cité n'existe pas (sauf CV, enregistrement et captures, facultatifs) ;
   - un projet « brouillon » ou une question en attente sort en production ;
   - la partie drone et films revient ailleurs que dans personal.js ;
   - les contours des touches ne correspondent plus à l'image du clavier ;
   - la partition ne suit plus les dates de TIMELINE ;
   - l'enregistrement de piano perd sa licence, son auteur ou son dessin ;
   - le relief de la route est incomplet ;
   - une démonstration ou un site est mal rempli. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as content from '../src/data/content.js';
import * as drafts from '../src/data/drafts.js';
import * as pages from '../src/data/pages.js';
import * as personal from '../src/data/personal.js';
import * as profile from '../src/data/profile.js';
import * as projects from '../src/data/projects.js';
import { buildScore } from '../src/lib/score.js';
import { RIDE, STOPS } from '../src/lib/relief.js';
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
    const file = [base + '.jsx', base + '.js', base].find(x => all.includes(x) || fs.existsSync(path.join(ROOT, x)));
    if (file?.endsWith('.json')) continue;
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
Object.entries({ content, drafts, pages, personal, profile, projects }).forEach(([name, mod]) => walk({ ...mod }, name));

/* Fichiers locaux */
const OPTIONAL = [profile.PROFILE.cv, personal.PERSONAL.piano.recording];
for (const f of [...src, 'index.html', 'public/site.webmanifest']) {
  for (const [, url] of read(f).matchAll(/['"(\s,](\/[\w./-]+\.(?:woff2|webp|jpe?g|png|svg|mp3|mp4|pdf|txt|webmanifest))\b/g)) {
    if (OPTIONAL.includes(url) || url.startsWith('/media/projets/')) continue;
    if (!fs.existsSync(path.join(ROOT, 'public', url))) errors.push(`${f} : fichier absent public${url}`);
  }
}

const draftIds = new Set(drafts.DRAFTS.map(p => p.id));
if (projects.PROJECTS.some(p => p.draft || draftIds.has(p.id))) errors.push('projects.js : un brouillon est visible en production');
for (const f of src) {
  if (f.endsWith('drafts.js') || f.endsWith('personal.js')) continue;
  if (/drone|FPV|showreel|Above Gen|Sunset Ride/i.test(read(f))) errors.push(`${f} : la partie drone et films a été retirée`);
}
const ids = projects.PROJECTS.map(p => p.id);
if (new Set(ids).size !== ids.length) errors.push('projects.js : identifiant en double');

/* Frise du parcours */
const visibleIds = projects.PROJECTS.map(p => p.id);
for (const e of content.TIMELINE) {
  const where = `content.js : frise « ${e.id} »`;
  const format = e.yearOnly ? /^\d{4}$/ : /^\d{4}-(0[1-9]|1[0-2])$/;
  if (!format.test(e.start) || (e.end !== null && !format.test(e.end))) { errors.push(`${where} : date invalide`); continue; }
  if ([e.start, e.end].some(d => d && (+d.slice(0, 4) < FIRST_YEAR || +d.slice(0, 4) > LAST_YEAR))) errors.push(`${where} : date hors de la frise`);
  if (e.end && parseMonth(e.start) > parseMonth(e.end, true)) errors.push(`${where} : fin avant le début`);
  const [page] = (e.to || '').split('#');
  if (!visibleIds.includes(page.replace('/projets/', '')) && !pages.PAGES.some(p => p.to === page)) errors.push(`${where} : lien « ${e.to} » vers une page inconnue`);
}
const at = currentMonth(new Date(2026, 11, 15)); // décembre 2026
const entry = id => content.TIMELINE.find(e => e.id === id);
const expect = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) errors.push(`timeline.js : ${what} donne ${JSON.stringify(got)}`); };
expect('le mois courant', at, 47);
expect('les barres de SUPINFO', segments(entry('supinfo'), at).map(s => [s.from, s.to, s.solid]), [[0, 11, false], [12, 47, true], [48, 71, false]]);
expect('les barres du futur poste', segments(entry('suisse'), at).map(s => [s.from, s.to, s.solid]), [[60, 71, false]]);
expect('mars 2026', content.TIMELINE.filter(e => isActiveAt(e, parseMonth('2026-03'), at)).map(e => e.id), ['supinfo', 'webdesignco', 'vicat']);

expect('une activité en suspens', segments(entry('webdesignco'), at).map(s => [s.from, s.to, s.solid]), [[12, 47, false]]);

/* Enregistrement : un autre pianiste joue, sa licence impose de le citer */
const { piece } = personal.PERSONAL.piano;
const licence = fs.existsSync(path.join(ROOT, 'public/media/audio/LICENCE.md')) ? read('public/media/audio/LICENCE.md') : '';
for (const x of [piece.performer, piece.source, piece.licence.url]) if (!x || !licence.includes(x)) errors.push(`public/media/audio/LICENCE.md : « ${x} » manque`);
const notes = read('public' + piece.keys).trim();
if (!/^[0-9a-f]+$/.test(notes) || Math.abs(notes.length / 24 - piece.seconds) > 1) errors.push('notes de la pièce : durée différente de l’enregistrement (relancer scripts/piano-roll.mjs)');
for (const f of src) if (/autoplay/i.test(read(f))) errors.push(`${f} : lecture automatique interdite`);

/* Route : un texte par étape, la moto reste dans le dessin */
if (STOPS.length !== personal.PERSONAL.origines.stops.length) errors.push('relief.js : une étape n’a pas de texte');
if (RIDE.some(p => !(p.x >= 0 && p.x <= 100 && p.y > 0 && p.y < 100) || !Number.isFinite(p.slope))) errors.push('relief.js : la moto sort du dessin');

/* Partition : mêmes dates que le parcours */
const score = buildScore(content.TIMELINE, at);
for (const v of score) {
  const e = entry(v.id);
  if (v.to !== e.to) errors.push(`score.js : le lien de « ${v.id} » est perdu`);
  if (v.first !== parseMonth(e.start) || v.last !== (e.end ? parseMonth(e.end, true) : at)) errors.push(`score.js : « ${v.id} » ne suit pas ses dates`);
  if (!v.strikes.length || v.strikes[0].month !== v.first) errors.push(`score.js : « ${v.id} » ne commence pas à sa date`);
  if (!v.planned && v.strikes.some(s => s.month > at)) errors.push(`score.js : « ${v.id} » joue dans le futur`);
}
expect('décembre 2026', score.filter(v => isActiveAt(v, at, at)).map(v => v.id), ['supinfo', 'webdesignco', 'sncf']);

/* Clavier : douze touches, contours dans l'image, images présentes */
const keys = JSON.parse(read('src/data/keys.json'));
for (const view of ['wide', 'tall']) {
  const k = keys[view];
  if (k?.keys?.length !== 12) { errors.push(`keys.json : ${view} n'a pas douze touches`); continue; }
  for (const { note, poly, crop } of k.keys) {
    if (poly.length < 4 || poly.some(([x, y]) => x < 0 || y < 0 || x > k.w || y > k.h)) errors.push(`keys.json : ${view} ${note} sort de l'image`);
    if (!crop || crop.x + crop.w > k.w || crop.y + crop.h > k.h) errors.push(`keys.json : ${view} ${note} sans touche enfoncée`);
  }
  for (const n of [`keys-${view}`, `keys-${view}-down`]) if (!fs.existsSync(path.join(ROOT, 'public/media/art', n + '.webp'))) errors.push(`image absente : ${n}.webp`);
}
for (const id of ['sncf', 'vicat', 'webdesignco', 'keys-sm', 'keys-missing', 'horizon-sky', 'horizon-ridge']) {
  if (!fs.existsSync(path.join(ROOT, 'public/media/art', id + '.webp'))) errors.push(`image absente : ${id}.webp`);
}

/* Un essai (--draft) ne doit pas partir en ligne : les objets font 1600 px de large */
const webpWidth = f => {
  const b = fs.readFileSync(path.join(ROOT, f));
  const kind = b.toString('latin1', 12, 16);
  return kind === 'VP8X' ? b.readUIntLE(24, 3) + 1 : kind === 'VP8L' ? (b.readUInt32LE(21) & 0x3fff) + 1 : b.readUInt16LE(26) & 0x3fff;
};
for (const id of ['sncf', 'vicat', 'webdesignco']) {
  const w = webpWidth(`public/media/art/${id}.webp`);
  if (w !== 1600) errors.push(`${id}.webp : ${w} px de large au lieu de 1600 (rendu d'essai ?)`);
}

/* Trajectoire */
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
