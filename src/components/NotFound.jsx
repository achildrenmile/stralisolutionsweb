import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';
import { Arrow } from './ui';

const NotFound = () => {
  const { language } = useLanguage();
  const isGerman = language === 'de';

  return (
    <>
      <Helmet>
        <title>{isGerman ? 'Seite nicht gefunden | Strali Solutions' : 'Page Not Found | Strali Solutions'}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <section className="flex min-h-[70vh] items-center pt-28 pb-20">
        <div className="wrap">
          <p className="font-mono text-sm text-[var(--primary)]">404</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.02em] text-[var(--text)] md:text-6xl">
            {isGerman ? 'Seite nicht gefunden.' : 'Page not found.'}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-[var(--text-muted)]">
            {isGerman
              ? 'Die gesuchte Seite existiert nicht oder wurde verschoben.'
              : 'The page you are looking for does not exist or has been moved.'}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="btn-solid px-6 py-3.5">
              {isGerman ? 'Zur Startseite' : 'Go to homepage'}
              <Arrow />
            </Link>
            <button onClick={() => window.history.back()} className="btn-line px-6 py-3.5">
              {isGerman ? 'Zurück' : 'Go back'}
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
