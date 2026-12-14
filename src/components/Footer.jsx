import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from './Header';

const Footer = () => {
  const { translations } = useLanguage();
  const navigate = useNavigate();
  const t = translations.footer;

  const handleNavClick = (path) => (e) => {
    e.preventDefault();
    navigate(path);
    window.scrollTo({ top: 0 });
  };

  const linkClass = 'text-[var(--text-muted)] transition-colors hover:text-[var(--text)]';

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo className="h-9 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">{t.tagline}</p>
        </div>
        <address className="text-sm not-italic leading-relaxed text-[var(--text-muted)]">
          Strali Solutions e.U.<br />
          Nötsch 219<br />
          9611 Nötsch im Gailtal, Österreich<br />
          <a href="mailto:office@strali.solutions" className={linkClass}>office@strali.solutions</a>
        </address>
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="wrap flex flex-col gap-3 py-5 text-sm md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-xs text-[var(--text-faint)]">
            © {new Date().getFullYear()} Strali Solutions e.U. {t.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="https://rednil.at" target="_blank" rel="noopener noreferrer" className={linkClass}>
              {t.blog} · rednil.at
            </a>
            <Link to="/impressum" onClick={handleNavClick('/impressum')} className={linkClass}>
              {t.imprint}
            </Link>
            <Link to="/datenschutz" onClick={handleNavClick('/datenschutz')} className={linkClass}>
              {t.privacy}
            </Link>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('openCookieSettings'))}
              className={linkClass}
            >
              {t.cookieSettings}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
