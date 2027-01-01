import { useState } from 'react';
import { PERSONAL } from '../../data/personal';
import { useLang } from '../../i18n/lang';
import PageLink from '../PageLink';

/* Points de chaque face, sur une grille de 3 × 3 (1 à 9), et rotation du cube qui la montre. */
const FACES = [
  { pips: [5], x: 0, y: 0 },
  { pips: [3, 7], x: 0, y: -90 },
  { pips: [3, 5, 7], x: -90, y: 0 },
  { pips: [1, 3, 7, 9], x: 90, y: 0 },
  { pips: [1, 3, 5, 7, 9], x: 0, y: 90 },
  { pips: [1, 3, 4, 6, 7, 9], x: 0, y: 180 },
];

/* Un dé, et six questions à lui poser. La première est là avant tout clic. */
export default function IceBreaker() {
  const { t } = useLang();
  const { questions } = PERSONAL.caractere;
  const [face, setFace] = useState(0);
  const [rolls, setRolls] = useState(0);
  const roll = () => {
    setFace(f => (f + 1 + Math.floor(Math.random() * 5)) % 6); // jamais deux fois la même
    setRolls(n => n + 1);
  };
  const { x, y } = FACES[face];
  return (
    <div className="ice">
      <button type="button" className="die" onClick={roll} aria-label={t('Lancer le dé', 'Roll the die')}>
        <span className="die-tilt">
          <span className="die-cube" style={{ transform: `rotateX(${x + rolls * 360}deg) rotateY(${y + rolls * 360}deg)` }}>
            {FACES.map((f, i) => (
              <span key={i} className={`die-face f${i + 1}`}>{f.pips.map(p => <i key={p} style={{ gridArea: `${Math.ceil(p / 3)} / ${(p - 1) % 3 + 1}` }} />)}</span>
            ))}
          </span>
        </span>
      </button>
      <div className="ice-text">
        <div aria-live="polite"><p key={rolls} className={'ice-q' + (rolls ? ' rolled' : '')}>{t(questions[face])}</p></div>
        <div className="actions">
          <button type="button" className="btn" onClick={roll}>{t('Lancer le dé', 'Roll the die')}</button>
          <PageLink className="link" to="/contact">{t('Me poser la question', 'Ask me this one')}</PageLink>
        </div>
      </div>
    </div>
  );
}
