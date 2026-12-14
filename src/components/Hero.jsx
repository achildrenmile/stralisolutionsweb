import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Arrow } from './ui';

// Schematic of where the work happens: sources → data layer → model → answer with source.
const Connector = () => (
  <div className="flex justify-center py-1.5" aria-hidden="true">
    <svg width="12" height="22" viewBox="0 0 12 22" fill="none">
      <path d="M6 0v19" stroke="var(--border-strong)" strokeWidth="1.2" />
      <path d="M2 15l4 5 4-5" stroke="var(--border-strong)" strokeWidth="1.2" />
    </svg>
  </div>
);

const DataLayerDiagram = ({ d }) => (
  <figure className="panel p-5 md:p-6" aria-label={d.caption}>
    <figcaption className="eyebrow mb-5 flex items-center justify-between">
      <span>{d.caption}</span>
      <span className="text-[var(--text-faint)]">fig. 1</span>
    </figcaption>

    {/* Sources */}
    <div>
      <p className="mb-2 font-mono text-[11px] text-[var(--text-muted)]">{d.sources}</p>
      <div className="grid gap-1.5 sm:grid-cols-3">
        {d.sourceGroups.map((g) => (
          <div
            key={g.label}
            className="flex items-baseline gap-3 rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-2 sm:block"
          >
            <p className="w-24 shrink-0 font-mono text-[10.5px] text-[var(--text-faint)] sm:w-auto">{g.label}</p>
            <ul className="flex flex-wrap gap-x-2.5 sm:mt-1.5 sm:block sm:space-y-0.5">
              {g.items.map((i) => (
                <li key={i} className="font-mono text-[11.5px] text-[var(--text)]">{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    <Connector />

    {/* Data layer: the part that belongs to the client */}
    <div className="rounded-md bg-[var(--primary)] p-4 text-white">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-semibold">{d.layer}</p>
        <p className="font-mono text-[11px] text-white/70">{d.layerNote}</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-1.5">
        {d.layerItems.map((s) => (
          <span key={s} className="rounded border border-white/20 px-2 py-1 font-mono text-[11px] text-white/90">
            {s}
          </span>
        ))}
      </div>
    </div>

    <Connector />

    {/* Model: replaceable */}
    <div className="rounded-md border border-dashed border-[var(--border-strong)] p-4">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-semibold text-[var(--text)]">{d.models}</p>
        <p className="font-mono text-[11px] text-[var(--text-muted)]">{d.modelsNote}</p>
      </div>
      <p className="mt-2 font-mono text-[12px] text-[var(--text-muted)]">
        {d.modelItems.join('  ·  ')}
      </p>
    </div>

    <Connector />

    {/* Answer with provenance */}
    <div className="rounded-md bg-[var(--bg)] p-4">
      <p className="text-sm font-semibold text-[var(--text)]">{d.output}</p>
      <p className="mt-1.5 font-mono text-[11px] text-[var(--text-muted)]">
        ↳ Preisliste_2026.xlsx · Handbuch_v4.pdf, S. 12
      </p>
    </div>
  </figure>
);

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
          <DataLayerDiagram d={t.diagram} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
