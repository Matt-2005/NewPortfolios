/* Relief de la scène « route » : de vraies altitudes (data/relief.json), de Bruxelles au Valais.
   Calculs purs, sans React : vérifiés aussi par npm test.
   road : le trajet, 200 points. mid et far : deux lignes parallèles plus au sud-est, 100 points. */
import RELIEF from '../data/relief.json' with { type: 'json' };

export const H = 400; // dessin de 1000 × 400, étiré à la taille de l'écran
const r1 = n => +n.toFixed(1);

/* La route ne suit pas chaque caillou : moyenne glissante, plus large là où roule la moto. */
const smooth = list => list.map((_, i) => {
  const r = i < 124 ? 5 : 2;
  const near = list.slice(Math.max(0, i - r), i + r + 1);
  return near.reduce((a, b) => a + b, 0) / near.length;
});
const line = (list, base, scale) => list.map((e, i) => [r1(i / (list.length - 1) * 1000), r1(base - e * scale)]);

const road = line(smooth(RELIEF.road), 372, 0.072);
const path = pts => 'M' + pts.map(p => p.join(' ')).join('L');
const filled = pts => `${path(pts)}L1000 ${H}L0 ${H}Z`;

export const LAYERS = {
  far: filled(line(RELIEF.far, 262, 0.056)),
  mid: filled(line(RELIEF.mid, 322, 0.066)),
  road: filled(road),
};

/* Étapes, en pourcentage de la largeur : Bruxelles, le Léman, la Haute-Savoie, le Valais. */
const at = x => {
  const i = Math.min(road.length - 2, Math.floor(x / 100 * (road.length - 1)));
  const k = (x * 10 - road[i][0]) / (road[i + 1][0] - road[i][0]);
  return road[i][1] + (road[i + 1][1] - road[i][1]) * k;
};
export const STOPS = [4.5, 29.5, 54.5, 79.5].map(x => ({ x, y: r1(at(x) / H * 100) }));

const upTo = x => [...road.filter(p => p[0] < x * 10), [x * 10, r1(at(x))]];
export const ROAD = {
  done: path(upTo(STOPS[2].x)),
  next: path([[STOPS[2].x * 10, r1(at(STOPS[2].x))], ...road.filter(p => p[0] > STOPS[2].x * 10)]),
};

/* Le Léman : la partie plate du trajet, entre Morges et Genève. */
const lakeY = r1(Math.max(...road.filter(p => p[0] >= 305 && p[0] <= 425).map(p => p[1])) + 8);
export const LAKE = `M303 ${lakeY}H432Q400 ${lakeY + 17} 358 ${lakeY + 15}Q322 ${lakeY + 13} 303 ${lakeY}Z`;

/* Neige au-dessus de 2 900 m environ : une découpe en dents, posée à cette altitude. */
const snow = y => 'M0 0H1000' + Array.from({ length: 101 }, (_, i) => `L${1000 - i * 10} ${r1(y + (i % 2 ? 9 : -5) + (i % 3) * 3)}`).join('') + 'Z';
export const SNOW = { far: snow(262 - 2900 * 0.056), mid: snow(322 - 2900 * 0.066), road: snow(372 - 2900 * 0.072) };

/* Points de passage de la moto, du départ à aujourd'hui : position en % et pente du dessin. */
export const RIDE = Array.from({ length: 56 }, (_, i) => {
  const x = i / 55 * STOPS[2].x;
  return { x: +x.toFixed(2), y: +(at(x) / H * 100).toFixed(2), slope: (at(Math.min(100, x + 1.4)) - at(Math.max(0, x - 1.4))) / 28 };
});
