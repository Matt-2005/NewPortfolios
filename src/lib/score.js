/* La partition : chaque expérience de TIMELINE devient une note tenue, de son vrai
   début à sa vraie fin. Fonction pure, sans React ni son, vérifiée par npm test. */
import { MONTHS, parseMonth, segments } from './timeline.js';

export const DURATION = 24000; // 72 mois joués en 24 secondes
export const MONTH_MS = DURATION / MONTHS;

/* Hauteurs choisies pour rester consonantes quand elles se superposent (do majeur,
   la mineur). every : la note est refrappée tous les n mois. */
const VOICES = {
  supinfo: { midi: 48, every: 6 },
  webdesignco: { midi: 55, every: 3 },
  'hola-la-deco': { midi: 64, every: 1 },
  vicat: { midi: 69, every: 2 },
  sncf: { midi: 72, every: 2 },
  suisse: { midi: 76, every: 12 },
};

export function buildScore(timeline, now) {
  return timeline.map(e => {
    const voice = VOICES[e.id] || { midi: 60, every: 3 };
    const parts = segments(e, now);
    const first = parts[0].from;
    const last = parts[parts.length - 1].to;
    const strikes = [];
    for (let m = first; m <= last; m += voice.every) {
      if (m > now && !e.planned) break; // l'avenir reste muet, sauf ce qui est visé
      const sure = parts.some(p => p.solid && m >= p.from && m <= p.to);
      strikes.push({ month: m, velocity: e.planned || !sure ? 0.3 : m === first ? 0.9 : 0.55 });
    }
    // e.to reste l'adresse du lien : les mois s'appellent first et last
    return { ...e, midi: voice.midi, first, last, parts, strikes };
  });
}

/* Toutes les frappes, dans l'ordre, en millisecondes. */
export const allStrikes = score => score
  .flatMap(v => v.strikes.map(s => ({ at: s.month * MONTH_MS, midi: v.midi, velocity: s.velocity })))
  .sort((a, b) => a.at - b.at);
