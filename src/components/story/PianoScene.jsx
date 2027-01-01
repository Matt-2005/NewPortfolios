import { useEffect, useRef, useState } from 'react';
import { PERSONAL } from '../../data/personal';
import { stopAll } from '../../lib/piano';
import { useSound } from '../../hooks/useSound';
import { useLang } from '../../i18n/lang';
import Keyboard from '../Keyboard';

const NOTES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const FPS = 8; // comme scripts/piano-roll.mjs
const NONE = [];

/* Une vraie pièce, dessinée en entier. Le fichier son n'est demandé qu'au premier clic.
   Pendant la lecture, les touches du clavier descendent avec les notes estimées. */
export default function PianoScene() {
  const { t } = useLang();
  const { title, text, src, roll, keys, seconds, performer, source, licence } = PERSONAL.piano.piece;
  const synth = useSound();
  const audio = useRef(null);
  const root = useRef(null);
  const masks = useRef('');
  const wanted = useRef(0); // position choisie avant que le fichier soit prêt
  const [status, setStatus] = useState('idle'); // idle, loading, playing, paused, failed
  const [refused, setRefused] = useState(false);
  const [at, setAt] = useState(0);
  const [volume, setVolume] = useState(0.6);
  const [fixedVolume, setFixedVolume] = useState(false); // iPhone : seuls les boutons du téléphone règlent le son
  const [visible, setVisible] = useState(true);
  const [mask, setMask] = useState(0);

  useEffect(() => {
    const a = audio.current;
    const hide = () => { if (document.hidden) a.pause(); };
    document.addEventListener('visibilitychange', hide);
    const seen = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    seen.observe(root.current);
    return () => { document.removeEventListener('visibilitychange', hide); seen.disconnect(); a.pause(); };
  }, []);

  useEffect(() => {
    if (status !== 'playing' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setMask(0); return; }
    const id = setInterval(() => {
      const i = Math.floor(audio.current.currentTime * FPS) * 3;
      setMask(parseInt(masks.current.slice(i, i + 3), 16) || 0);
    }, 60);
    return () => clearInterval(id);
  }, [status]);

  const start = async () => {
    const a = audio.current;
    stopAll();
    setRefused(false);
    if (!a.getAttribute('src')) {
      a.src = src;
      fetch(keys).then(r => (r.ok ? r.text() : '')).then(s => { if (/^[0-9a-f]+\s*$/.test(s)) masks.current = s; }).catch(() => {});
    }
    a.volume = volume;
    setFixedVolume(a.volume !== volume);
    setStatus('loading');
    try {
      await a.play();
    } catch (e) {
      // pause pendant le chargement : rien d'anormal. Fichier illisible : onError s'en charge.
      if (e.name === 'NotAllowedError') setRefused(true);
      setStatus(s => (s === 'failed' ? s : 'paused'));
    }
  };
  const pause = () => { audio.current.pause(); setStatus('paused'); };
  const busy = status === 'playing' || status === 'loading';
  const seek = s => {
    setAt(s);
    wanted.current = s;
    if (audio.current.readyState > 0) audio.current.currentTime = s;
  };
  const setLevel = v => { setVolume(v); audio.current.volume = v; };
  const clock = s => t(`${Math.floor(s / 60)} min ${Math.floor(s % 60)} s`, `${Math.floor(s / 60)} min ${Math.floor(s % 60)} s`);

  return (
    <>
      <div className={'piece' + (status === 'failed' ? ' failed' : '')} ref={root} role="group" aria-labelledby="piece-title">
        <div className="wrap piece-head">
          <div>
            <h3 id="piece-title">{t(title)}</h3>
            <p>{t(text)}</p>
          </div>
          {status === 'failed' ? null : (
            <div className="piece-run">
              <button type="button" className="btn" onClick={busy ? pause : start}>
                {busy ? t('Pause', 'Pause') : status === 'paused' ? t('Reprendre', 'Resume') : t('Écouter la pièce', 'Play the piece')}
              </button>
              {!fixedVolume && (
                <label className="piece-volume">
                  <span>{t('Volume', 'Volume')}</span>
                  <input type="range" min="0" max="1" step="0.05" value={volume} onChange={e => setLevel(Number(e.target.value))} aria-valuetext={Math.round(volume * 100) + ' %'} />
                </label>
              )}
            </div>
          )}
          <p className="small piece-state" role="status">
            {status === 'failed' && t('L’enregistrement n’a pas pu être chargé. Le clavier, lui, marche toujours.', 'The recording could not be loaded. The keyboard still works.')}
            {status === 'loading' && t('Chargement…', 'Loading…')}
            {refused && t('Votre navigateur bloque le son.', 'Your browser is blocking sound.')}
          </p>
        </div>
        <div className="piece-roll" style={{ '--p': at / seconds * 100 + '%' }}>
          <img src={roll} width="2191" height="74" alt="" loading="lazy" draggable="false" />
          <img className="piece-played" src={roll} width="2191" height="74" alt="" loading="lazy" draggable="false" />
          {status !== 'failed' && (
            <input
              type="range" min="0" max={seconds} step="1" value={Math.min(seconds, Math.round(at))} onChange={e => seek(Number(e.target.value))}
              aria-label={t('Se déplacer dans la pièce', 'Move through the piece')}
              aria-valuetext={t(`${clock(at)} sur ${clock(seconds)}`, `${clock(at)} of ${clock(seconds)}`)}
            />
          )}
        </div>
        <div className="wrap">
          <p className="small piece-credit">
            {t('Ce n’est pas moi qui joue : ', 'This is not me playing: ')}
            {t('interprétation de ', 'performed by ')}{performer}, <a href={source} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>, <a href={licence.url} target="_blank" rel="noopener noreferrer">{licence.name}</a>{t(', convertie en MP3. ', ', converted to MP3. ')}
            {t('Le dessin montre les quatre minutes et demie de la pièce, du grave en bas à l’aigu en haut. Les notes sont estimées par calcul à partir du son, donc approximatives.', 'The drawing shows all four and a half minutes of the piece, low notes at the bottom, high notes at the top. The notes are estimated from the sound by computation, so they are approximate.')}
          </p>
        </div>
        <audio
          ref={audio} preload="none"
          onLoadedMetadata={e => { if (wanted.current) e.target.currentTime = wanted.current; }}
          onTimeUpdate={e => setAt(e.target.currentTime)}
          onPlaying={() => setStatus('playing')}
          onWaiting={() => setStatus('loading')}
          onPause={() => setStatus(s => (s === 'failed' ? s : 'paused'))}
          onEnded={() => { seek(0); setStatus('idle'); }}
          onError={() => setStatus('failed')}
        />
      </div>
      <Keyboard
        label={t('Clavier de piano libre', 'Free piano keyboard')}
        played={mask ? NOTES.filter((_, i) => mask & 1 << i) : NONE}
      />
      {busy && !visible && (
        <button type="button" className={'mute mute-piece' + (synth ? ' mute-above' : '')} onClick={pause}>{t('Arrêter la musique', 'Stop the music')}</button>
      )}
    </>
  );
}
