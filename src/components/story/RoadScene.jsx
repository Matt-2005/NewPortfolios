import { useEffect, useRef } from 'react';
import { PERSONAL } from '../../data/personal';
import { H, LAKE, LAYERS, RIDE, ROAD, SNOW, STOPS } from '../../lib/relief';
import { useLang } from '../../i18n/lang';

const BOX = { viewBox: `0 0 1000 ${H}`, preserveAspectRatio: 'none', 'aria-hidden': true };

/* L'histoire, sur le vrai relief du trajet. La moto avance avec le défilement, sans écouteur :
   le navigateur relie lui-même l'animation à la position de la page (ViewTimeline).
   Sans prise en charge, ou en mouvement réduit, elle est déjà arrivée en Haute-Savoie. */
export default function RoadScene() {
  const { t } = useLang();
  const { title, stops, notes, caption } = PERSONAL.origines;
  const view = useRef(null);
  const line = useRef(null);
  const rider = useRef(null);

  useEffect(() => {
    let running = [];
    const moves = 'ViewTimeline' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const place = () => {
      running.forEach(a => a.cancel());
      running = [];
      const { width, height } = view.current.getBoundingClientRect();
      if (!width) return;
      const pose = ({ x, y, slope }) => {
        const angle = Math.atan(slope * (height / H) / (width / 1000)) * 180 / Math.PI;
        return `translate(${x}%, ${y}%) rotate(${Math.max(-32, Math.min(32, angle)).toFixed(1)}deg)`;
      };
      rider.current.style.transform = pose(RIDE[RIDE.length - 1]);
      if (!moves) return;
      const timing = { timeline: new window.ViewTimeline({ subject: view.current, axis: 'block' }), rangeStart: 'cover 22%', rangeEnd: 'cover 62%', fill: 'both', easing: 'linear' };
      running = [
        rider.current.animate(RIDE.map(p => ({ transform: pose(p) })), timing),
        line.current.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: `inset(0 ${100 - STOPS[2].x}% 0 0)` }], timing),
      ];
    };
    const sized = new ResizeObserver(place);
    sized.observe(view.current);
    return () => { sized.disconnect(); running.forEach(a => a.cancel()); };
  }, []);

  return (
    <section className="road" id="histoire" aria-labelledby="road-title">
      <h2 id="road-title" className="wrap">{t(title)}</h2>
      <div className="road-view" ref={view} aria-hidden="true">
        <svg {...BOX}>
          <defs>{Object.entries(SNOW).map(([k, d]) => <clipPath key={k} id={'snow-' + k}><path d={d} /></clipPath>)}</defs>
          {['far', 'mid', 'road'].map(k => (
            <g key={k} className={'r-' + k}>
              <path d={LAYERS[k]} />
              <path className="r-snow" d={LAYERS[k]} clipPath={`url(#snow-${k})`} />
            </g>
          ))}
          <path className="r-lake" d={LAKE} />
          <path className="r-line r-next" d={ROAD.next} />
        </svg>
        <svg {...BOX} ref={line}><path className="r-line" d={ROAD.done} /></svg>
        {STOPS.map((s, i) => <i key={s.x} className={'r-pin' + (stops[i].planned ? ' planned' : '')} style={{ left: s.x + '%', top: s.y + '%' }} />)}
        <div className="r-rider" ref={rider}>
          <svg viewBox="-28 -48 56 48">
            <g className="m-wheel"><circle cx="-16" cy="-9" r="7.6" /><circle cx="17" cy="-9" r="7.6" /></g>
            <path className="m-fork" d="M17-9 10.5-25.5 7-27M-16-9-4-12" />
            <path d="M-22-20.5-7-21.5Q-3-26 4-25.5L10-24.5 13-20 7-16 5-8H-6L-9-15-20-18Z" />
            <path d="M-11-22Q-12-31-4-37 0-39 3-36L5-31 10-27.5 9-25.5 2-28-1-31-3-24 5-19 3-10H7.5V-8H-.5L0-17.5-8-20Z" />
            <circle cx="4.6" cy="-41.2" r="5.2" />
            <path className="m-visor" d="M5.5-43.2h4.6v3.2H6.4Z" />
            <circle className="m-lamp" cx="13.6" cy="-22.6" r="2.7" />
          </svg>
        </div>
      </div>
      <div className="road-ground">
        <ol className="road-stops">
          {stops.map(s => (
            <li key={s.place.fr} className={s.planned ? 'planned' : undefined}>
              <h3>{t(s.place)}</h3>
              <p>{t(s.text)}</p>
            </li>
          ))}
        </ol>
        <div className="wrap road-notes">
          {notes.map(n => <div key={n.title.fr}><h3>{t(n.title)}</h3><p>{t(n.text)}</p></div>)}
        </div>
        <Photos />
        <p className="wrap small road-caption">{t(caption)}</p>
      </div>
    </section>
  );
}

/* Photos de Matthew : PERSONAL.photos. Rien ne s'affiche tant que la liste est vide. */
function Photos() {
  const { t } = useLang();
  if (!PERSONAL.photos.length) return null;
  return (
    <ul className="wrap road-photos">
      {PERSONAL.photos.map(p => (
        <li key={p.src}><figure><img src={p.src} alt={t(p.alt)} loading="lazy" />{p.caption && <figcaption className="small">{t(p.caption)}</figcaption>}</figure></li>
      ))}
    </ul>
  );
}
