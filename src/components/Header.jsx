import { useEffect, useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

// Logo: unchanged mark (navy square with "S"), wordmark in ink for the light theme.
// Letters are outlined as paths (Arial-metric glyphs), so the logo renders identically
// on every OS instead of depending on which Arial/fallback font is installed.
export const Logo = ({ className = 'h-9 w-auto' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 50" className={className} role="img" aria-label="Strali Solutions">
    <rect x="0" y="0" width="40" height="40" rx="6" fill="#1a237e" />
    <path fill="#ffffff" d="M29.84 25.05Q29.84 28.08 27.59 29.69Q25.34 31.29 20.99 31.29Q17.02 31.29 14.76 29.89Q12.51 28.48 11.86 25.62L16.04 24.94Q16.46 26.58 17.69 27.32Q18.92 28.06 21.11 28.06Q25.63 28.06 25.63 25.3Q25.63 24.42 25.11 23.85Q24.59 23.28 23.65 22.9Q22.7 22.52 20.02 21.98Q17.71 21.43 16.8 21.1Q15.89 20.78 15.16 20.33Q14.43 19.88 13.92 19.25Q13.4 18.62 13.12 17.77Q12.83 16.92 12.83 15.82Q12.83 13.03 14.93 11.54Q17.04 10.05 21.05 10.05Q24.89 10.05 26.81 11.25Q28.74 12.46 29.3 15.22L25.11 15.79Q24.78 14.46 23.8 13.79Q22.81 13.11 20.96 13.11Q17.04 13.11 17.04 15.58Q17.04 16.38 17.45 16.89Q17.87 17.41 18.69 17.77Q19.51 18.12 22.02 18.67Q24.99 19.3 26.27 19.83Q27.55 20.37 28.3 21.08Q29.05 21.79 29.44 22.77Q29.84 23.76 29.84 25.05Z" />
    <path fill="#0f1218" d="M49.92 26.21Q48.47 26.21 47.68 25.42Q46.9 24.63 46.9 23.02V15.55H45.29V13.32H47.06L48.09 10.34H50.16V13.32H52.56V15.55H50.16V22.13Q50.16 23.06 50.51 23.5Q50.86 23.94 51.6 23.94Q51.98 23.94 52.7 23.77V25.81Q51.48 26.21 49.92 26.21Z M54.67 26V16.3Q54.67 15.25 54.64 14.56Q54.61 13.86 54.57 13.32H57.71Q57.75 13.53 57.81 14.6Q57.87 15.68 57.87 16.03H57.91Q58.39 14.69 58.77 14.15Q59.14 13.6 59.66 13.34Q60.18 13.07 60.95 13.07Q61.58 13.07 61.97 13.25V16Q61.17 15.83 60.56 15.83Q59.33 15.83 58.65 16.82Q57.96 17.82 57.96 19.78V26Z M66.94 26.23Q65.1 26.23 64.07 25.23Q63.04 24.23 63.04 22.41Q63.04 20.45 64.32 19.41Q65.6 18.38 68.04 18.36L70.77 18.31V17.67Q70.77 16.43 70.34 15.82Q69.9 15.22 68.92 15.22Q68 15.22 67.58 15.63Q67.15 16.05 67.04 17.01L63.61 16.85Q63.93 15 65.3 14.04Q66.68 13.09 69.06 13.09Q71.46 13.09 72.76 14.27Q74.06 15.45 74.06 17.63V22.25Q74.06 23.32 74.3 23.72Q74.54 24.12 75.11 24.12Q75.48 24.12 75.83 24.05V25.84Q75.54 25.91 75.3 25.96Q75.07 26.02 74.84 26.06Q74.6 26.09 74.34 26.12Q74.07 26.14 73.72 26.14Q72.48 26.14 71.89 25.53Q71.3 24.92 71.18 23.74H71.11Q69.73 26.23 66.94 26.23ZM70.77 20.13 69.08 20.15Q67.93 20.2 67.45 20.4Q66.97 20.61 66.72 21.03Q66.47 21.45 66.47 22.16Q66.47 23.06 66.88 23.5Q67.3 23.94 67.99 23.94Q68.77 23.94 69.4 23.52Q70.04 23.09 70.41 22.35Q70.77 21.61 70.77 20.77Z M77.36 26V8.61H80.65V26Z M84.02 11.04V8.61H87.32V11.04ZM84.02 26V13.32H87.32V26Z" />
    <path fill="#5a606b" d="M50.57 37.25Q50.57 38.14 49.89 38.63Q49.21 39.12 47.99 39.12Q46.81 39.12 46.17 38.73Q45.53 38.34 45.33 37.51L46.27 37.33Q46.4 37.84 46.82 38.08Q47.24 38.31 47.99 38.31Q48.8 38.31 49.17 38.07Q49.54 37.82 49.54 37.33Q49.54 36.96 49.28 36.72Q49.03 36.49 48.45 36.33L47.7 36.13Q46.79 35.9 46.4 35.67Q46.02 35.45 45.8 35.13Q45.59 34.8 45.59 34.34Q45.59 33.47 46.2 33.01Q46.82 32.56 48.01 32.56Q49.05 32.56 49.67 32.93Q50.29 33.3 50.46 34.11L49.51 34.23Q49.42 33.81 49.03 33.58Q48.65 33.36 48.01 33.36Q47.29 33.36 46.95 33.57Q46.61 33.79 46.61 34.23Q46.61 34.5 46.75 34.68Q46.89 34.85 47.17 34.97Q47.44 35.1 48.33 35.31Q49.17 35.53 49.54 35.7Q49.9 35.88 50.12 36.1Q50.33 36.32 50.45 36.6Q50.57 36.88 50.57 37.25Z M57.67 35.82Q57.67 37.49 56.94 38.3Q56.21 39.12 54.81 39.12Q53.42 39.12 52.71 38.27Q52 37.42 52 35.82Q52 32.54 54.85 32.54Q56.3 32.54 56.98 33.34Q57.67 34.14 57.67 35.82ZM56.56 35.82Q56.56 34.51 56.17 33.92Q55.78 33.32 54.86 33.32Q53.94 33.32 53.52 33.93Q53.11 34.54 53.11 35.82Q53.11 37.08 53.52 37.71Q53.93 38.34 54.8 38.34Q55.75 38.34 56.16 37.73Q56.56 37.12 56.56 35.82Z M59.48 39V30.3H60.54V39Z M63.68 32.66V36.68Q63.68 37.31 63.8 37.65Q63.93 38 64.2 38.15Q64.46 38.3 64.99 38.3Q65.75 38.3 66.19 37.78Q66.63 37.26 66.63 36.33V32.66H67.68V37.65Q67.68 38.75 67.72 39H66.72Q66.71 38.97 66.71 38.84Q66.7 38.71 66.69 38.55Q66.69 38.38 66.67 37.92H66.66Q66.29 38.57 65.82 38.84Q65.34 39.12 64.63 39.12Q63.59 39.12 63.1 38.6Q62.62 38.08 62.62 36.88V32.66Z M72.26 38.95Q71.74 39.09 71.19 39.09Q69.93 39.09 69.93 37.66V33.43H69.2V32.66H69.97L70.28 31.24H70.98V32.66H72.15V33.43H70.98V37.43Q70.98 37.89 71.13 38.07Q71.28 38.26 71.65 38.26Q71.86 38.26 72.26 38.17Z M73.65 31.31V30.3H74.71V31.31ZM73.65 39V32.66H74.71V39Z M82.18 35.82Q82.18 37.49 81.45 38.3Q80.72 39.12 79.32 39.12Q77.94 39.12 77.23 38.27Q76.52 37.42 76.52 35.82Q76.52 32.54 79.36 32.54Q80.81 32.54 81.5 33.34Q82.18 34.14 82.18 35.82ZM81.08 35.82Q81.08 34.51 80.69 33.92Q80.3 33.32 79.38 33.32Q78.45 33.32 78.04 33.93Q77.62 34.54 77.62 35.82Q77.62 37.08 78.03 37.71Q78.44 38.34 79.31 38.34Q80.26 38.34 80.67 37.73Q81.08 37.12 81.08 35.82Z M88.02 39V34.98Q88.02 34.35 87.9 34.01Q87.78 33.66 87.51 33.51Q87.24 33.36 86.71 33.36Q85.95 33.36 85.51 33.88Q85.07 34.4 85.07 35.33V39H84.02V34.01Q84.02 32.91 83.98 32.66H84.98Q84.99 32.69 84.99 32.82Q85 32.95 85.01 33.11Q85.02 33.28 85.03 33.74H85.04Q85.41 33.09 85.89 32.82Q86.36 32.54 87.07 32.54Q88.12 32.54 88.6 33.06Q89.08 33.58 89.08 34.78V39Z M95.93 37.25Q95.93 38.14 95.25 38.63Q94.57 39.12 93.36 39.12Q92.17 39.12 91.53 38.73Q90.89 38.34 90.7 37.51L91.63 37.33Q91.76 37.84 92.18 38.08Q92.61 38.31 93.36 38.31Q94.16 38.31 94.53 38.07Q94.9 37.82 94.9 37.33Q94.9 36.96 94.64 36.72Q94.39 36.49 93.81 36.33L93.06 36.13Q92.15 35.9 91.76 35.67Q91.38 35.45 91.16 35.13Q90.95 34.8 90.95 34.34Q90.95 33.47 91.57 33.01Q92.18 32.56 93.37 32.56Q94.42 32.56 95.03 32.93Q95.65 33.3 95.82 34.11L94.87 34.23Q94.78 33.81 94.4 33.58Q94.01 33.36 93.37 33.36Q92.65 33.36 92.31 33.57Q91.97 33.79 91.97 34.23Q91.97 34.5 92.11 34.68Q92.25 34.85 92.53 34.97Q92.8 35.1 93.69 35.31Q94.53 35.53 94.9 35.7Q95.27 35.88 95.48 36.1Q95.69 36.32 95.81 36.6Q95.93 36.88 95.93 37.25Z" />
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
