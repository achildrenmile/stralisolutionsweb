import { useLanguage } from '../context/LanguageContext';

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  const option = (code, label) => (
    <button
      onClick={() => setLanguage(code)}
      className={`px-1 font-mono text-xs transition-colors ${
        language === code ? 'text-[var(--text)]' : 'text-[var(--text-faint)] hover:text-[var(--text)]'
      }`}
      aria-label={label}
      aria-pressed={language === code}
    >
      {code.toUpperCase()}
    </button>
  );

  return (
    <div className="flex items-center">
      {option('de', 'Deutsch')}
      <span className="font-mono text-xs text-[var(--border-strong)]">/</span>
      {option('en', 'English')}
    </div>
  );
};

export default LanguageSwitcher;
