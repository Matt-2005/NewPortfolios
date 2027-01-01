import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import { TIMELINE } from '../data/content';
import { FIRST_YEAR, MONTHS, YEARS, currentMonth, isActiveAt, segments } from '../lib/timeline';

const pct = n => (n / MONTHS) * 100 + '%';
const short = s => s.split('-').reverse().join('.'); // 2025-10 → 10.2025

function dates(e, t) {
  if (e.planned) return t('dès ', 'from ') + short(e.start);
  if (!e.end) return t('depuis ', 'since ') + short(e.start);
  return short(e.start) + ' – ' + short(e.end);
}

/* Frise du parcours. Un curseur de date suit la souris, le doigt ou le clavier
   (curseur natif) et indique ce qui était en cours ce mois-là. */
export default function Timeline() {
  const { t, lang } = useLang();
  const [now] = useState(() => currentMonth());
  const [month, setMonth] = useState(now);
  const scale = useRef(null);

  const year = FIRST_YEAR + Math.floor(month / 12);
  const name = new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(new Date(year, month % 12, 1));
  const date = name[0].toUpperCase() + name.slice(1);

  /* Mois exact inconnu : on le dit au lieu de laisser croire à une date précise. */
  const describe = e => {
    const label = t(e.label);
    if (e.planned) return label;
    if (e.yearOnly && e.start === String(year)) return `${label} (${t('débuté en', 'started in')} ${year})`;
    if (e.yearOnly && e.end === String(year)) return `${label} (${t('fin en', 'ending in')} ${year})`;
    return label;
  };
  const list = TIMELINE.filter(e => isActiveAt(e, month, now)).map(describe).join(', ');
  const summary = (month > now ? t('Prévu : ', 'Planned: ') : '') + list;

  const follow = e => {
    const box = scale.current.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    if (x >= 0 && x < 1) setMonth(Math.floor(x * MONTHS));
  };

  return (
    <section className="tl" aria-labelledby="tl-title">
      <div className="wrap">
        <div className="grid tl-head">
          <h2 id="tl-title">{t('Parcours, mois par mois', 'Career, month by month')}</h2>
          <div className="tl-read">
            <p className="tl-date">{date}</p>
            <p>{summary}</p>
          </div>
        </div>

        <div className="tl-chart" onPointerMove={e => { if (e.pointerType === 'mouse') follow(e); }} onClick={follow}>
          <div className="grid tl-layer" aria-hidden="true">
            <div className="tl-scale" ref={scale}>
              {YEARS.map((y, i) => <span key={y} style={{ left: pct(i * 12) }}>{y}</span>)}
            </div>
          </div>
          <ul className="tl-rows">
            {TIMELINE.map((e, i) => (
              <li key={e.id} style={{ '--i': i }} className={'grid' + (isActiveAt(e, month, now) ? ' on' : '')}>
                <p className="tl-label">
                  {e.to ? <Link to={e.to}>{t(e.label)}</Link> : <span>{t(e.label)}</span>}
                  <span className="tl-when">{dates(e, t)}</span>
                </p>
                <div className="tl-track" aria-hidden="true">
                  {segments(e, now).map(s => (
                    <i key={s.from} className={s.solid ? 'solid' : ''} style={{ left: pct(s.from), width: pct(s.to - s.from + 1), '--n': s.to - s.from + 1 }} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <div className="grid tl-layer tl-over" aria-hidden="true">
            <div className="tl-scale">
              <i className="tl-now" style={{ left: pct(now), '--months': MONTHS }} />
              {month !== now && <i className="tl-cursor" style={{ left: pct(month + 0.5) }} />}
            </div>
          </div>
        </div>

        <div className="grid tl-control">
          <div className="tl-slider">
            <input
              id="tl-range" type="range" min="0" max={MONTHS - 1} step="1" value={month}
              style={{ '--months': MONTHS, '--thumb': month === now ? 'var(--red)' : 'var(--white)' }}
              onChange={e => setMonth(Number(e.target.value))}
              aria-valuetext={date + (list ? ' : ' + summary : '')}
            />
          </div>
          <div className="tl-tools">
            <label htmlFor="tl-range">{t('Déplacer la date', 'Move the date')}</label>
            <button type="button" className="link" onClick={() => setMonth(now)}>{t('Aujourd’hui', 'Today')}</button>
          </div>
          <p className="note tl-legend">{t(
            'Une case par mois. Case pleine : période effectuée. Contour : période à venir, ou année dont le mois n’est pas précisé. Rouge : le mois en cours.',
            'One cell per month. Solid: completed period. Outline: future period, or a year whose month is not specified. Red: the current month.'
          )}</p>
        </div>
      </div>
    </section>
  );
}
