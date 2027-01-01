/* À lancer à la main si l'enregistrement change : node scripts/piano-roll.mjs
   Lit public/media/audio/fantaisie-impromptu.mp3 (ffmpeg requis) et estime les notes
   entendues : pour chaque huitième de seconde, l'énergie de chacune des 88 touches.
   C'est une estimation, pas une partition : quelques notes manquent ou sont de trop.

   fantaisie-impromptu-roll.svg   toute la pièce : temps en largeur, hauteur des notes en hauteur
   fantaisie-impromptu-keys.txt   trois chiffres hexadécimaux par huitième de seconde : les
                                  touches de l'octave (bit 0 = do) à enfoncer sur le clavier */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const DIR = fileURLToPath(new URL('../public/media/audio/', import.meta.url));
const RATE = 11025;
const FPS = 8;
const PITCHES = 88; // la grave (midi 21) à do aigu (midi 108)

const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', DIR + 'fantaisie-impromptu.mp3', '-ac', '1', '-ar', String(RATE), '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
const pcm = new Int16Array(raw.buffer, raw.byteOffset, raw.length >> 1);
const frames = Math.floor(pcm.length / RATE * FPS);

/* Goertzel avec fenêtre de Hann : longue dans le grave, courte dans l'aigu. */
const tuned = Array.from({ length: PITCHES }, (_, p) => {
  const f = 440 * 2 ** ((p + 21 - 69) / 12);
  const n = Math.min(4096, Math.round(34 * RATE / f));
  return { n, c: 2 * Math.cos(2 * Math.PI * f / RATE), hann: Float64Array.from({ length: n }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (n - 1))) };
});
function energy({ n, c, hann }, center) {
  let a = 0, b = 0;
  for (let i = 0, k = center - (n >> 1); i < n; i++, k++) {
    const s = (pcm[k] || 0) * hann[i] + c * a - b;
    b = a; a = s;
  }
  return Math.sqrt(Math.max(0, a * a + b * b - c * a * b)) / n;
}

let peak = 0;
const spectrum = Array.from({ length: frames }, (_, t) => tuned.map(p => {
  const e = energy(p, Math.round((t + 0.5) * RATE / FPS));
  if (e > peak) peak = e;
  return e;
}));

const heard = spectrum.map(e => {
  /* Une corde fait aussi sonner son octave, sa douzième… : on retire cette part. */
  const own = e.map((v, p) => v - Math.max(0.45 * (e[p - 12] || 0), 0.35 * (e[p - 19] || 0), 0.25 * (e[p - 24] || 0)));
  const top = Math.max(...own);
  return own.map((v, p) => [v, p])
    .filter(([v, p]) => v > top * 0.22 && v > peak * 0.012 && e[p] >= (e[p - 1] || 0) && e[p] >= (e[p + 1] || 0))
    .sort((a, b) => b[0] - a[0]).slice(0, 5).map(x => x[1]);
});

const low = [], high = [];
for (let p = 0; p < PITCHES; p++) {
  for (let t = 0; t < frames; t++) {
    if (!heard[t].includes(p)) continue;
    const from = t;
    while (t + 1 < frames && heard[t + 1].includes(p)) t++;
    (p < 39 ? low : high).push(`M${from} ${PITCHES - p - 0.5}h${t - from + 1}`);
  }
}
const first = 10, last = 84; // hauteurs réellement jouées : on coupe les marges vides
fs.writeFileSync(DIR + 'fantaisie-impromptu-roll.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" width="${frames}" height="${last - first}" viewBox="0 ${PITCHES - last} ${frames} ${last - first}" preserveAspectRatio="none" fill="none" stroke-width=".9">`
  + `<path stroke="#f8b27c" d="${low.join('')}"/><path stroke="#f5f6fa" d="${high.join('')}"/></svg>\n`);
fs.writeFileSync(DIR + 'fantaisie-impromptu-keys.txt',
  heard.map(ps => ps.slice(0, 3).reduce((m, p) => m | 1 << (p + 21) % 12, 0).toString(16).padStart(3, '0')).join(''));
const all = heard.flat();
console.log(`${frames} instants, ${low.length + high.length} notes, hauteurs ${Math.min(...all)} à ${Math.max(...all)}`);
const pcs = Array(12).fill(0); all.forEach(p => pcs[(p + 21) % 12]++); console.log('do…si :', pcs.join(' '));
