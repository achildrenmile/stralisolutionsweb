import { useLanguage } from '../context/LanguageContext';

// Schematic of where the work happens: sources → data layer → model → answer with source.
const Connector = () => (
  <div className="flex justify-center py-1.5" aria-hidden="true">
    <svg width="12" height="22" viewBox="0 0 12 22" fill="none">
      <path d="M6 0v19" stroke="var(--border-strong)" strokeWidth="1.2" />
      <path d="M2 15l4 5 4-5" stroke="var(--border-strong)" strokeWidth="1.2" />
    </svg>
  </div>
);

const DataLayerDiagram = () => {
  const { translations } = useLanguage();
  const d = translations.services.diagram;

  return (
    <figure className="panel p-4 sm:p-5 md:p-6" aria-label={d.caption}>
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
        <div className="mt-3 grid grid-cols-1 gap-1.5 min-[360px]:grid-cols-2">
          <span className="rounded border border-white/20 px-2 py-1 font-mono text-[11px] text-white/90 min-[360px]:col-span-2">
            {d.layerModel}
          </span>
          {d.layerItems.map((s) => (
            <span key={s} className="rounded border border-white/20 px-2 py-1 font-mono text-[11px] text-white/90">
              {s}
            </span>
          ))}
        </div>
      </div>

      <Connector />

      {/* Model: changeable */}
      <div className="rounded-md border border-dashed border-[var(--border-strong)] p-4">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-sm font-semibold text-[var(--text)]">{d.models}</p>
          <p className="text-right font-mono text-[11px] text-[var(--text-muted)]">{d.modelsNote}</p>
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
};

export default DataLayerDiagram;
