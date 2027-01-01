import { useState } from 'react';
import { enable, mute, stopAll } from '../lib/piano';
import { useSound } from '../hooks/useSound';
import { useLang } from '../i18n/lang';

/* Active ou coupe le son, à côté d'un clavier. */
export default function SoundButton() {
  const { t } = useLang();
  const on = useSound();
  const [refused, setRefused] = useState(false);
  const toggle = async () => {
    if (on) { stopAll(); mute(); } else setRefused(!(await enable()));
  };
  return (
    <span className="sound">
      <button type="button" className="text-btn" onClick={toggle}>
        {on ? t('Couper le son', 'Turn sound off') : t('Activer le son', 'Turn sound on')}
      </button>
      <span role="status">{refused && !on && t('Votre navigateur bloque le son.', 'Your browser is blocking sound.')}</span>
    </span>
  );
}

/* Toujours à l'écran tant que le son est actif, où que soit la page. */
export function MuteButton() {
  const { t } = useLang();
  if (!useSound()) return null;
  return (
    <button type="button" className="mute" onClick={() => { stopAll(); mute(); }}>{t('Couper le son', 'Turn sound off')}</button>
  );
}
