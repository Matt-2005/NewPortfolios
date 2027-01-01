/* Calculs de la frise du parcours, sans React : vérifiés aussi par npm test.
   Un mois est un numéro : 0 = janvier de FIRST_YEAR. */
export const FIRST_YEAR = 2023;
export const LAST_YEAR = 2028;
export const YEARS = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);
export const MONTHS = YEARS.length * 12;

export const monthIndex = (year, month) => (year - FIRST_YEAR) * 12 + month - 1;

/* « 2025-10 » → numéro du mois. Une année seule prend janvier (début) ou décembre (fin). */
export function parseMonth(s, isEnd = false) {
  const [y, m] = s.split('-').map(Number);
  return monthIndex(y, m || (isEnd ? 12 : 1));
}

export const currentMonth = (d = new Date()) =>
  Math.min(MONTHS - 1, Math.max(0, monthIndex(d.getFullYear(), d.getMonth() + 1)));

/* Morceaux de barre { from, to, solid }. solid : période certaine.
   Sinon contour : futur, activité en suspens, ou année dont le mois exact n'est pas connu. */
export function segments(e, now) {
  const from = parseMonth(e.start);
  const to = e.end ? parseMonth(e.end, true) : now;
  if (e.paused) return [{ from, to, solid: false }]; // date de la pause inconnue
  const sureFrom = e.yearOnly ? from + 12 : from;
  const sureTo = Math.min(now, e.yearOnly && e.end ? to - 12 : to);
  if (sureFrom > sureTo) return [{ from, to, solid: false }];
  return [
    { from, to: sureFrom - 1, solid: false },
    { from: sureFrom, to: sureTo, solid: true },
    { from: sureTo + 1, to, solid: false },
  ].filter(s => s.from <= s.to);
}

export const isActiveAt = (e, month, now) =>
  month >= parseMonth(e.start) && month <= (e.end ? parseMonth(e.end, true) : now);
