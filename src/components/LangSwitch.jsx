import { useLang } from '../i18n/lang';

const LANGS = [
  { id: 'fr', short: 'FR', name: 'Français' },
  { id: 'en', short: 'EN', name: 'English' },
];

export default function LangSwitch({ full = false }) {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang" role="group" aria-label={t('Langue du site', 'Site language')}>
      {LANGS.map(l => (
        <button key={l.id} type="button" lang={l.id} aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>
          {full ? l.name : <abbr title={l.name}>{l.short}</abbr>}
        </button>
      ))}
    </div>
  );
}
