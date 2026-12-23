import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Arrow } from './ui';
import HeroParticles from './HeroParticles';

const Hero = () => {
  const { translations } = useLanguage();
  const navigate = useNavigate();
  const t = translations.hero;

  return (
    <section className="pt-28 md:pt-36">
      <div className="wrap grid items-start gap-12 pb-16 md:pb-24 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 lg:pt-4">
          <p className="eyebrow flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 bg-[var(--primary)]" aria-hidden="true" />
            {t.eyebrow}
          </p>

          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.03] tracking-[-0.025em] text-[var(--text)] sm:text-6xl lg:text-[4.4rem]">
            {t.titleA}{' '}
            <span className="text-[var(--primary)]">{t.titleB}</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--text-muted)]">
            {t.lead}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => navigate('/assessment')} className="btn-solid px-6 py-3.5">
              {t.primary}
              <Arrow />
            </button>
            <a href="#ai-platforms" className="btn-line px-6 py-3.5">
              {t.secondary}
            </a>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--border)] pt-5 font-mono text-xs text-[var(--text-muted)]">
            {t.proof.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[var(--text-faint)]" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <HeroParticles />
        </div>
      </div>
    </section>
  );
};

export default Hero;
