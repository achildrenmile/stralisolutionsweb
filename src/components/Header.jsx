import { useEffect, useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

// Logo: unchanged mark (navy square with "S"), wordmark in ink for the light theme.
export const Logo = ({ className = 'h-9 w-auto' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 50" className={className} role="img" aria-label="Strali Solutions">
    <rect x="0" y="0" width="40" height="40" rx="6" fill="#1a237e" />
    <text x="11" y="31" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="bold" fill="white">S</text>
    <text x="45" y="26" fontFamily="Arial, sans-serif" fontSize="24" fontWeight="bold" fill="#0f1218">trali</text>
    <text x="45" y="39" fontFamily="Arial, sans-serif" fontSize="12" letterSpacing="0.5" fill="#5a606b">solutions</text>
  </svg>
);

const Header = ({ isMenuOpen, setIsMenuOpen }) => {
  const { translations } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const t = translations.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Section ids are kept stable (ADR-004: navigation may change, routes and anchors stay).
  const menuItems = [
    { name: t.services, href: 'leistungen' },
    { name: t.approach, href: 'vorgehen' },
    { name: t.demos, href: 'ai-platforms' },
    { name: t.about, href: 'über-uns' },
    { name: t.contact, href: 'kontakt' }
  ];

  const handleNavigation = (href) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: href } });
    } else {
      document.getElementById(href)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const goToAssessment = () => {
    navigate('/assessment');
    window.scrollTo({ top: 0 });
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-[var(--bg)]/95 backdrop-blur-sm transition-[border-color] ${
        scrolled || isMenuOpen ? 'border-b border-[var(--border)]' : 'border-b border-transparent'
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between md:h-[72px]" aria-label="Hauptnavigation">
        <a
          href="/"
          className="shrink-0"
          onClick={(e) => {
            if (location.pathname !== '/') {
              e.preventDefault();
              navigate('/');
              window.scrollTo({ top: 0 });
            }
          }}
        >
          <Logo className="h-9 w-auto md:h-10" />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {menuItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavigation(item.href)}
              className="text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              {item.name}
            </button>
          ))}
          <LanguageSwitcher />
          <button onClick={goToAssessment} className="btn-solid py-2.5">
            {t.assessment}
          </button>
        </div>

        <button
          className="-mr-2 p-2 text-[var(--text)] lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label={t.menu}
        >
          {isMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] lg:hidden">
          <div className="wrap flex flex-col py-3">
            {menuItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavigation(item.href)}
                className="border-b border-[var(--border)] py-3.5 text-left text-base text-[var(--text)]"
              >
                {item.name}
              </button>
            ))}
            <div className="flex items-center justify-between gap-4 pt-4">
              <LanguageSwitcher />
              <button onClick={goToAssessment} className="btn-solid">
                {t.assessment}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
