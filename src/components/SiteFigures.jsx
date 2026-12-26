import { useEffect, useState } from 'react';
import { useLang } from '../i18n/lang';
import { MESURES } from '../data/mesures';
import { Facts } from './ProfileFacts';
import Section from './Section';

const hiddenAtStart = document.visibilityState === 'hidden';

/* Onglet ouvert en arrière-plan : le premier affichage n'a alors aucun sens. */
function wasHiddenBefore(time) {
  const states = performance.getEntriesByType('visibility-state');
  return states.length ? states.some(s => s.name === 'hidden' && s.startTime < time) : hiddenAtStart;
}

/* Suit un type de mesure du navigateur. Rien si le navigateur ne le connaît pas. */
function observe(type, onEntries) {
  try {
    const o = new PerformanceObserver(l => onEntries(l.getEntries()));
    o.observe({ type, buffered: true });
    return () => o.disconnect();
  } catch (e) {
    return () => {};
  }
}

function readWeight() {
  const all = [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')];
  const bytes = all.reduce((n, e) => n + (e.transferSize || e.encodedBodySize || 0), 0);
  return bytes ? { files: all.length, bytes } : null;
}

/* Chiffres relevés chez le visiteur : jamais de valeur écrite d'avance. */
export default function SiteFigures() {
  const { t, lang } = useLang();
  const [fcp, setFcp] = useState(null);
  const [weight, setWeight] = useState(null);

  useEffect(() => observe('paint', entries => {
    const e = entries.find(x => x.name === 'first-contentful-paint');
    if (e && !wasHiddenBefore(e.startTime)) setFcp(e.startTime);
  }), []);

  useEffect(() => {
    let stop = () => {};
    const start = () => {
      setWeight(readWeight());
      stop = observe('resource', () => setWeight(readWeight()));
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => { window.removeEventListener('load', start); stop(); };
  }, []);

  const num = (n, digits = 0, l = lang) => n.toLocaleString(l, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const both = f => ({ fr: f('fr'), en: f('en') });

  const items = [];
  if (fcp !== null) items.push({
    k: { fr: 'Premier affichage', en: 'First display' },
    v: { fr: `${num(fcp / 1000, 2, 'fr')} s, mesuré sur votre appareil`, en: `${num(fcp / 1000, 2, 'en')} s, measured on your device` },
  });
  if (weight) items.push({
    k: { fr: 'Fichiers chargés', en: 'Files loaded' },
    v: {
      fr: `${weight.files} fichiers, ${num(weight.bytes / 1000, 0, 'fr')} ko depuis l’ouverture du site`,
      en: `${weight.files} files, ${num(weight.bytes / 1000, 0, 'en')} kB since you opened the site`,
    },
  });
  if (MESURES) {
    const m = MESURES;
    const day = both(l => new Date(m.date + 'T12:00:00').toLocaleDateString(l === 'en' ? 'en-GB' : 'fr', { day: 'numeric', month: 'long', year: 'numeric' }));
    items.push({
      k: { fr: 'Lighthouse', en: 'Lighthouse' },
      v: {
        fr: `Performance ${m.performance}, accessibilité ${m.accessibility}, bonnes pratiques ${m.bestPractices}, SEO ${m.seo} (sur 100). Contenu principal affiché en ${num(m.lcp / 1000, 1, 'fr')} s, décalage visuel ${num(m.cls, 2, 'fr')}. Mobile simulé, copie locale du site, médiane de ${m.runs} mesures, ${day.fr}.`,
        en: `Performance ${m.performance}, accessibility ${m.accessibility}, best practices ${m.bestPractices}, SEO ${m.seo} (out of 100). Largest contentful paint ${num(m.lcp / 1000, 1, 'en')} s, layout shift ${num(m.cls, 2, 'en')}. Simulated mobile, local copy of the site, median of ${m.runs} runs, ${day.en}.`,
      },
    });
  }

  return (
    <Section id="ce-site" title={t('Ce site', 'This site')} note={items.length > 0 ? t('Des chiffres mesurés, pas écrits d’avance.', 'Measured figures, not written in advance.') : undefined}>
      <p className="figures-intro">{t(
        'Développé avec React et Vite, sans bibliothèque d’animation, sans traceur et sans police externe.',
        'Built with React and Vite, with no animation library, no tracker and no external font.'
      )}</p>
      {items.length > 0 && <Facts items={items} />}
      <p className="after">
        <a className="link" href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fmatthewle.fr%2F" target="_blank" rel="noreferrer">
          {t('Vérifier sur PageSpeed Insights', 'Check on PageSpeed Insights')}
        </a>
      </p>
    </Section>
  );
}
