import { useLanguage } from '../context/LanguageContext';
import { Arrow, ExternalArrow, SectionHead } from './ui';

// Live demos of the RAG reference architecture (section id kept for existing links).
const AIPlatforms = () => {
  const { translations } = useLanguage();
  const t = translations.demos;

  return (
    <section id="ai-platforms" className="border-t border-[var(--border)] py-20 md:py-28">
      <div className="wrap">
        <SectionHead index="05" label={t.label} title={t.title} intro={t.intro} />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="panel group flex flex-col p-6 transition-colors hover:border-[var(--ink)]"
            >
              <span className="font-mono text-[11px] text-[var(--text-faint)]">
                ai4u.strali.solutions/{item.url.split('/').pop()}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[var(--text)]">{item.title}</h3>
              <p className="mt-2 flex-grow leading-relaxed text-[var(--text-muted)]">{item.text}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)]">
                {item.cta}
                <ExternalArrow className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}

          <div className="flex flex-col rounded-lg border border-dashed border-[var(--border-strong)] p-6">
            <span className="font-mono text-[11px] text-[var(--text-faint)]">{t.request.badge}</span>
            <h3 className="mt-4 text-lg font-semibold text-[var(--text)]">{t.request.title}</h3>
            <p className="mt-2 flex-grow leading-relaxed text-[var(--text-muted)]">{t.request.text}</p>
            <a href="#kontakt" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)]">
              {t.request.cta}
              <Arrow />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--border)] pt-6 md:flex-row md:items-center md:gap-6">
          <p className="eyebrow shrink-0">{t.stackTitle}</p>
          <div className="flex flex-wrap gap-1.5">
            {t.stack.map((s) => (
              <span key={s} className="tag bg-[var(--surface)]">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIPlatforms;
