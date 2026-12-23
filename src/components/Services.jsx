import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Arrow, SectionHead } from './ui';
import DataLayerDiagram from './DataLayerDiagram';

// The last service card fills the rest of its row (2 columns on md, 3 on lg),
// so the grid never ends with an empty slot.
const LG_SPAN = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3' };
const lastCardSpan = (i, n) => {
  if (i !== n - 1) return '';
  const md = n % 2 === 1 ? 'md:col-span-2' : '';
  return `${md} ${LG_SPAN[3 - ((n - 1) % 3)]}`;
};

const Services = () => {
  const { translations } = useLanguage();
  const navigate = useNavigate();
  const t = translations.services;
  const nav = translations.nav;

  return (
    <section id="leistungen" className="py-20 md:py-28">
      <div className="wrap">
        <SectionHead index="02" label={t.label} title={t.title} />

        {/* Core focus */}
        <article className="panel mt-12 grid gap-8 border-t-[3px] border-t-[var(--primary)] p-7 md:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[var(--primary)]">{t.primary.tag}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text)] md:text-3xl">
              {t.primary.title}
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-[var(--text-muted)]">{t.primary.text}</p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--text-muted)]">{t.primary.text2}</p>
            <ul className="mt-6">
              {t.primary.points.map((p) => (
                <li key={p} className="flex gap-3 border-b border-[var(--border)] py-3 last:border-b-0">
                  <span className="mt-[9px] h-px w-3 shrink-0 bg-[var(--primary)]" aria-hidden="true" />
                  <span className="text-[var(--text)]">{p}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* FIG. 1, formerly in the hero */}
          <div className="-mx-4 sm:mx-0 lg:col-span-5">
            <DataLayerDiagram />
          </div>
        </article>

        {/* Supporting services */}
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => (
            <article key={item.title} className={`panel flex flex-col p-7 ${lastCardSpan(i, t.items.length)}`}>
              <h3 className="text-lg font-semibold text-[var(--text)]">{item.title}</h3>
              <p className="mt-3 flex-grow leading-relaxed text-[var(--text-muted)]">{item.text}</p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </article>
          ))}

          {/* Running AI agents securely: full width, below the service cards */}
          <article className="panel grid gap-8 p-7 md:col-span-2 md:p-10 lg:col-span-3 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="text-2xl font-semibold tracking-tight text-[var(--text)]">{t.security.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-[var(--text-muted)]">{t.security.intro}</p>
            </div>
            <div className="lg:col-span-7">
              <ul>
                {t.security.points.map((p) => (
                  <li key={p.lead} className="flex gap-3 border-b border-[var(--border)] py-3.5 first:pt-0">
                    <span className="mt-[11px] h-px w-3 shrink-0 bg-[var(--primary)]" aria-hidden="true" />
                    <p className="leading-relaxed text-[var(--text-muted)]">
                      <strong className="font-semibold text-[var(--text)]">{p.lead}</strong> {p.text}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 leading-relaxed text-[var(--text)]">{t.security.closing}</p>
            </div>
          </article>

          <article className="flex flex-col gap-5 rounded-lg bg-[var(--ink)] p-7 text-white md:col-span-2 md:flex-row md:items-center md:justify-between lg:col-span-3">
            <div>
              <p className="text-lg font-semibold leading-snug">{translations.assessment.ctaTitle}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/70">{translations.contact.bookingDescription}</p>
            </div>
            <button onClick={() => navigate('/assessment')} className="btn-on-ink shrink-0 self-start md:self-auto">
              {nav.assessment}
              <Arrow />
            </button>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Services;
