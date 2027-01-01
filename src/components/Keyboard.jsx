import { useEffect, useRef, useState } from 'react';
import KEYS from '../data/keys.json';
import { enable, isOn, play } from '../lib/piano';
import { useLang } from '../i18n/lang';

/* Octave photographiée en rendu 3D, avec de vrais boutons posés exactement sur les touches.
   keys.json vient de scripts/art : contours projetés depuis le modèle, jamais à la main.

   chapters : { C: { label }, … } → la touche reste enfoncée et ouvre son chapitre
   (étiquette écrite sur les blanches, lue seulement par les lecteurs d'écran sur les noires)
   sans chapters : clavier libre, chaque touche remonte aussitôt
   played : touches enfoncées par la musique en cours (PianoScene) */

const NAMES = {
  C: ['do', 'C'], Db: ['do dièse', 'C sharp'], D: ['ré', 'D'], Eb: ['mi bémol', 'E flat'], E: ['mi', 'E'], F: ['fa', 'F'],
  Gb: ['fa dièse', 'F sharp'], G: ['sol', 'G'], Ab: ['la bémol', 'A flat'], A: ['la', 'A'], Bb: ['si bémol', 'B flat'], B: ['si', 'B'],
};
const pc = n => +n.toFixed(3) + '%';
const ART = '/media/art/keys-';

/* Position, contour et étiquette d'une touche, en pourcentages de l'image. */
function geometry(view) {
  const { w, h, atlas, keys } = KEYS[view];
  return keys.map(({ black, poly, crop, atlas: at }) => {
    const xs = poly.map(p => p[0]);
    const ys = poly.map(p => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys);
    const bw = Math.max(...xs) - x0, bh = Math.max(...ys) - y0;
    const g = {
      x: pc(x0 / w * 100), y: pc(y0 / h * 100), w: pc(bw / w * 100), h: pc(bh / h * 100),
      clip: `polygon(${poly.map(([x, y]) => `${pc((x - x0) / bw * 100)} ${pc((y - y0) / bh * 100)}`).join(',')})`,
      dx: pc(crop.x / w * 100), dy: pc(crop.y / h * 100), dw: pc(crop.w / w * 100), dh: pc(crop.h / h * 100),
      size: `${pc(atlas.w / crop.w * 100)} ${pc(atlas.h / crop.h * 100)}`,
      pos: `${pc(at.x / (atlas.w - crop.w || 1) * 100)} ${pc(at.y / (atlas.h - crop.h || 1) * 100)}`,
    };
    if (!black) {
      // poly : bas gauche, bas droit, arête avant droite, … , arête avant gauche
      const right = poly[2], left = poly[poly.length - 1];
      const r2 = poly[3], l2 = poly[poly.length - 2];
      const deep = Math.max(r2[1], l2[1]); // pied des touches noires
      if (view === 'wide') {
        // couchée sur l'ivoire, devant les touches noires : visible même si le bas du clavier dépasse de l'écran
        const mid = h * 0.64, half = h * 0.06;
        const edge = (near, far) => near[0] + (far[0] - near[0]) * (near[1] - mid) / (near[1] - far[1]);
        const xl = edge(left, l2), xr = edge(right, r2);
        Object.assign(g, { lx: pc((xl - x0) / bw * 100), lw: pc((xr - xl) / bw * 100), ly: pc((mid - half - y0) / bh * 100), lh: pc(2 * half / bh * 100) });
      } else { // dans la longueur de la touche
        const lean = (r2[1] > l2[1] ? r2[0] - right[0] : l2[0] - left[0]) / 2;
        Object.assign(g, { lx: pc((left[0] + lean - x0) / bw * 100), lw: pc((right[0] - left[0]) / bw * 100), ly: pc((deep - y0) / bh * 100), lh: pc((right[1] - deep) / bh * 100) });
      }
    }
    return g;
  });
}
const WIDE = geometry('wide');
const TALL = geometry('tall');
const STYLE = WIDE.map((g, i) => {
  const s = {};
  for (const [k, v] of Object.entries(g)) s['--w-' + k] = v;
  for (const [k, v] of Object.entries(TALL[i])) s['--t-' + k] = v;
  return s;
});
const ORDER = KEYS.wide.keys.map((k, i) => ({ note: k.note, black: k.black, i }));
const DRAWN = [...ORDER.filter(k => !k.black), ...ORDER.filter(k => k.black)]; // les noires au-dessus

export default function Keyboard({ chapters = null, selected = null, onSelect, label, eager = false, played = [] }) {
  const { t } = useLang();
  const box = useRef(null);
  const [down, setDown] = useState([]); // touches qui remontent seules
  const [focus, setFocus] = useState(0);
  const [armed, setArmed] = useState(false); // images des touches enfoncées chargées
  const handled = useRef(false);
  const timers = useRef([]);

  /* Les touches enfoncées ne pèsent rien au premier affichage : elles arrivent après,
     puis les sept blanches descendent une fois, de gauche à droite. */
  useEffect(() => {
    let alive = true;
    const id = setTimeout(() => {
      const view = window.matchMedia('(max-width: 799px)').matches ? 'tall' : 'wide';
      const img = new Image();
      img.onload = () => { if (alive) setArmed(true); };
      img.src = `${ART}${view}-down.webp`;
    }, 600);
    return () => { alive = false; clearTimeout(id); };
  }, []);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const press = ({ note, i }) => {
    if (isOn()) { enable(); play(60 + i, 0, 0.8); }
    setFocus(i);
    if (chapters?.[note]) { onSelect(note); return; }
    setDown(d => [...d, note]);
    timers.current.push(setTimeout(() => setDown(d => { const k = d.indexOf(note); return d.filter((_, j) => j !== k); }), 260));
  };

  const onKeyDown = e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    const next = step ? (focus + step + 12) % 12 : e.key === 'Home' ? 0 : e.key === 'End' ? 11 : null;
    if (next === null) return;
    e.preventDefault();
    setFocus(next);
    box.current.querySelector(`[data-i="${next}"]`).focus({ preventScroll: true });
  };

  return (
    <div className={'kb' + (armed ? ' armed' : '') + (chapters ? ' kb-chapters' : '')} ref={box} role="group" aria-label={label} onKeyDown={onKeyDown} onDragStart={e => e.preventDefault()}>
      <picture>
        <source media="(max-width: 799px)" srcSet={ART + 'tall.webp'} width={KEYS.tall.w} height={KEYS.tall.h} />
        <img
          src={ART + 'wide.webp'} srcSet={`${ART}sm.webp 1400w, ${ART}wide.webp 2400w`} sizes="100vw"
          width={KEYS.wide.w} height={KEYS.wide.h} alt="" draggable="false"
          loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined}
        />
      </picture>
      {ORDER.map(k => (
        <i
          key={k.note} aria-hidden="true" style={{ ...STYLE[k.i], '--n': k.i }}
          className={'key-down' + (k.black ? '' : ' white') + (selected === k.note || down.includes(k.note) || played.includes(k.note) ? ' on' : '')}
        />
      ))}
      {DRAWN.map(k => {
        const c = chapters?.[k.note];
        const name = t(...NAMES[k.note]);
        return (
          <button
            key={k.note} type="button" data-i={k.i} style={STYLE[k.i]}
            className={'key' + (k.black ? ' black' : '')} tabIndex={focus === k.i ? 0 : -1}
            aria-pressed={c ? selected === k.note : undefined}
            aria-label={c ? `${c.label}, ${name}` : name}
            onFocus={() => setFocus(k.i)}
            onPointerDown={e => { handled.current = false; if (e.pointerType === 'mouse' && e.button === 0) { handled.current = true; press(k); } }}
            onPointerEnter={e => { if (!chapters && e.pointerType === 'mouse' && e.buttons === 1) press(k); }}
            onClick={e => { if (e.detail !== 0 && handled.current) { handled.current = false; return; } press(k); }}
          >
            {c && !k.black && <span className="key-label">{c.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
