import { useLanguage } from '../context/LanguageContext';
import { SectionHead } from './ui';

const Practice = () => {
  const { translations } = useLanguage();
  const t = translations.practice;

  return (
    <section id="praxis" className="border-t border-[var(--border)] py-20 md:py-28">
      <div className="wrap">
        <SectionHead index="04" label={t.label} title={t.title} />

        <article className="mt-14 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
          <p className="border-b border-[var(--border)] px-7 py-4 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {t.client}
          </p>
          <div className="grid gap-px bg-[var(--border)] lg:grid-cols-3">
            {t.parts.map((part) => (
              <div key={part.title} className="bg-[var(--surface)] p-7">
                <h3 className="text-lg font-semibold text-[var(--text)]">{part.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--text-muted)]">{part.text}</p>
              </div>
            ))}
            <div className="bg-[var(--surface)] p-7">
              <h3 className="text-lg font-semibold text-[var(--primary)]">{t.resultTitle}</h3>
              <ul className="mt-2 space-y-3">
                {t.results.map((r) => (
                  <li key={r} className="flex gap-3 leading-relaxed text-[var(--text)]">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 flex-none bg-[var(--primary)]" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Practice;
