import { useEffect, useMemo, useRef, useState } from 'react';
import { TIMELINE } from '../data/content';
import { enable, mute, now as audioNow, play, stopAll } from '../lib/piano';
import { DURATION, MONTH_MS, allStrikes, buildScore } from '../lib/score';
import { FIRST_YEAR, MONTHS, YEARS, currentMonth, isActiveAt } from '../lib/timeline';
import { useLang } from '../i18n/lang';
import PageLink from './PageLink';

const pct = n => (n / MONTHS) * 100 + '%';
const AHEAD = 180; // ms : les notes sont programmées un peu à l'avance, donc toujours justes

/* Rouleau de piano du parcours. Une seule animation (transform) déplace la tête de lecture ;
   une minuterie lit sa position pour les notes et le texte. */
export default function ScorePlayer() {
  const { t, lang } = useLang();
  const [today] = useState(() => currentMonth());
  const score = useMemo(() => buildScore(TIMELINE, today), [today]);
  const strikes = useMemo(() => allStrikes(score), [score]);
  const [month, setMonth] = useState(today);
  const [status, setStatus] = useState('idle'); // idle, playing, paused
  const [refused, setRefused] = useState(false);
  const head = useRef(null);
  const root = useRef(null);
  const anim = useRef(null);
  const done = useRef(0); // notes déjà programmées jusqu'à cet instant

  useEffect(() => {
    /* Mouvement réduit : la tête saute d'un mois au suivant au lieu de glisser. Le son reste. */
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const easing = () => (reduced.matches ? `steps(${MONTHS}, end)` : 'linear');
    const a = head.current.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }], { duration: DURATION, fill: 'both', easing: easing() });
    a.pause();
    a.currentTime = (today + 0.5) * MONTH_MS;
    anim.current = a;
    const change = () => a.effect.updateTiming({ easing: easing() });
    reduced.addEventListener('change', change);
    return () => { reduced.removeEventListener('change', change); a.cancel(); stopAll(); };
  }, [today]);

  useEffect(() => {
    if (status !== 'playing') return;
    const pause = () => { anim.current.pause(); stopAll(); setStatus('paused'); };
    const tick = () => {
      const at = Number(anim.current.currentTime);
      for (const s of strikes) {
        if (s.at >= done.current && s.at < at + AHEAD) play(s.midi, audioNow() + Math.max(0, s.at - at) / 1000, s.velocity);
      }
      done.current = Math.max(done.current, at + AHEAD);
      setMonth(Math.min(MONTHS - 1, Math.floor(at / MONTH_MS)));
      // sans pause, une animation finie repart seule dès qu'on déplace le curseur
      if (at >= DURATION) { anim.current.pause(); setStatus('idle'); }
    };
    tick();
    const id = setInterval(tick, 60);
    const hidden = () => { if (document.hidden) pause(); };
    const seen = new IntersectionObserver(([e]) => { if (!e.isIntersecting) pause(); });
    seen.observe(root.current);
    document.addEventListener('visibilitychange', hidden);
    return () => { clearInterval(id); seen.disconnect(); document.removeEventListener('visibilitychange', hidden); };
  }, [status, strikes]);

  const seek = m => {
    stopAll();
    if (status !== 'playing') anim.current.pause();
    anim.current.currentTime = (m + (status === 'playing' ? 0 : 0.5)) * MONTH_MS;
    done.current = m * MONTH_MS;
    setMonth(m);
  };
  const start = () => { anim.current.play(); setStatus('playing'); };
  const begin = async sound => {
    if (sound) setRefused(!(await enable())); else mute();
    if (!anim.current) return; // page quittée entre-temps
    stopAll();
    anim.current.currentTime = 0;
    done.current = 0;
    start();
  };
  const toggle = () => {
    if (status === 'playing') { anim.current.pause(); stopAll(); setStatus('paused'); } else { done.current = Number(anim.current.currentTime); start(); }
  };

  const year = FIRST_YEAR + Math.floor(month / 12);
  const date = new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(new Date(year, month % 12, 1));
  const active = score.filter(e => isActiveAt(e, month, today));
  const names = active.map(e => t(e.label) + (e.paused && month === today ? t(' (en suspens)', ' (on hold)') : '')).join(', ');
  const line = month > today ? t('Prévu : ', 'Planned: ') + names : names;
  const range = e => (e.planned ? t('à partir de ', 'from ') + e.start : e.yearOnly || !e.end
    ? t('depuis ', 'since ') + e.start.split('-').reverse().join('.') + (e.paused ? t(', en suspens', ', on hold') : '') : [e.start, e.end].map(s => s.split('-').reverse().join('.')).join(t(' à ', ' to ')));

  return (
    <section className="score" aria-labelledby="score-title" ref={root}>
      <div className="wrap score-head">
        <h2 id="score-title">{t('Écouter mon parcours', 'Listen to my career')}</h2>
        <div className="score-intro">
          <p>{t(
            'Chaque expérience tient une note, de sa vraie date de début à sa vraie date de fin. Quand deux se chevauchent, elles font un accord.',
            'Each experience holds one note, from its real start date to its real end date. When two overlap, they make a chord.'
          )}</p>
          <div className="actions score-run">
            {status === 'idle' ? (
              <>
                <button type="button" className="btn" onClick={() => begin(true)}>{t('Écouter', 'Listen')}</button>
                <button type="button" className="text-btn" onClick={() => begin(false)}>{t('Regarder sans le son', 'Watch without sound')}</button>
              </>
            ) : (
              <>
                <button type="button" className="btn" onClick={toggle}>{status === 'playing' ? t('Pause', 'Pause') : t('Reprendre', 'Resume')}</button>
                <button type="button" className="text-btn" onClick={() => { stopAll(); anim.current.currentTime = 0; done.current = 0; setMonth(0); start(); }}>{t('Recommencer', 'Start again')}</button>
              </>
            )}
          </div>
          <p className="small" role="status">{refused && t('Votre navigateur bloque le son : la lecture continue en silence.', 'Your browser is blocking sound: playback continues in silence.')}</p>
        </div>
      </div>

      <div className="score-now wrap" aria-hidden="true">
        <p className="score-date">{date}</p>
        <p className="score-names">{line}</p>
      </div>

      <div className="roll wrap">
        <ul className="roll-keys">
          {score.slice().reverse().map(e => (
            <li key={e.id} className={active.includes(e) ? 'on' : ''}>
              {e.to ? <PageLink to={e.to}>{t(e.label)}</PageLink> : <span>{t(e.label)}</span>}
              <span className="sr">, {range(e)}</span>
            </li>
          ))}
        </ul>
        <div className="roll-sheet" aria-hidden="true">
          {YEARS.map((y, i) => <span key={y} className="roll-year" style={{ left: pct(i * 12) }}>{y}</span>)}
          {score.slice().reverse().map((e, row) => e.parts.map(p => (
            <i key={e.id + p.from} className={`note n-${e.id}` + (p.solid ? ' solid' : '') + (active.includes(e) ? ' on' : '')} style={{ '--row': row, left: pct(p.from), width: pct(p.to - p.from + 1) }} />
          )))}
          <div className="roll-clip"><div className="roll-head" ref={head} /></div>
        </div>
      </div>

      <div className="wrap score-foot">
        <label htmlFor="score-range">{t('Se déplacer dans le temps', 'Move through time')}</label>
        <input
          id="score-range" type="range" min="0" max={MONTHS - 1} step="1" value={month}
          onChange={e => seek(Number(e.target.value))} aria-valuetext={date + (names ? ' : ' + line : '')}
        />
        <p className="small">{t(
          'Trait plein : ce qui est fait. Contour : ce qui vient, ce qui est en suspens, ou une année dont je ne donne pas le mois. Le son est calculé par votre navigateur à partir de ces dates, ce n’est pas un enregistrement.',
          'Solid: done. Outline: still to come, on hold, or a year without a stated month. The sound is computed by your browser from these dates; it is not a recording.'
        )}</p>
      </div>
    </section>
  );
}
