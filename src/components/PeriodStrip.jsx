import { TIMELINE } from '../data/content';
import { FIRST_YEAR, LAST_YEAR, MONTHS, currentMonth, segments } from '../lib/timeline';

const pct = n => (n / MONTHS) * 100 + '%';

/* Petite frise d'une expérience, lue dans TIMELINE. Rien si elle n'y est pas.
   Masquée aux lecteurs d'écran : la période est écrite à côté. */
export default function PeriodStrip({ to }) {
  const entry = TIMELINE.find(e => e.to === to);
  if (!entry) return null;
  const now = currentMonth();
  return (
    <span className="strip" aria-hidden="true">
      <span>{FIRST_YEAR}</span>
      <span className="strip-track">
        {segments(entry, now).map(s => (
          <i key={s.from} className={s.solid ? 'solid' : ''} style={{ left: pct(s.from), width: pct(s.to - s.from + 1) }} />
        ))}
        <i className="now" style={{ left: pct(now) }} />
      </span>
      <span>{LAST_YEAR}</span>
    </span>
  );
}
