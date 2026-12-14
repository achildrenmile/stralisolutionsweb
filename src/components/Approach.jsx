import { useLanguage } from '../context/LanguageContext';
import { SectionHead } from './ui';

const Approach = () => {
  const { translations } = useLanguage();
  const t = translations.approach;

  return (
    <section id="vorgehen" className="border-t border-[var(--border)] py-20 md:py-28">
      <div className="wrap">
        <SectionHead index="03" label={t.label} title={t.title} intro={t.intro} />

        <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, i) => (
            <li key={step.title} className="flex flex-col bg-[var(--surface)] p-7">
              <span className="font-mono text-4xl font-medium leading-none text-[var(--primary)]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-6 text-lg font-semibold text-[var(--text)]">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-[var(--text-muted)]">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16">
          <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">{t.engagementTitle}</h3>
          <div className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.engagement.map((e) => (
              <div key={e.title} className="border-t border-[var(--border)] py-5">
                <p className="font-semibold text-[var(--text)]">{e.title}</p>
                <p className="mt-2 leading-relaxed text-[var(--text-muted)]">{e.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-[var(--text-muted)]">{t.terms}</p>
        </div>
      </div>
    </section>
  );
};

export default Approach;
