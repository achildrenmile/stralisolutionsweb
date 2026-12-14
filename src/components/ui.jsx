// Small shared building blocks for the homepage sections.

export const Arrow = ({ className = '' }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export const ExternalArrow = ({ className = '' }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 11 11 5M6 5h5v5" />
  </svg>
);

/**
 * Section heading: numbered mono label, headline, optional intro.
 * `tone="ink"` for use on the dark band.
 */
export const SectionHead = ({ index, label, title, intro, tone = 'paper', className = '' }) => {
  const muted = tone === 'ink' ? 'text-white/60' : 'text-[var(--text-muted)]';
  const strong = tone === 'ink' ? 'text-white' : 'text-[var(--text)]';
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className={`font-mono text-xs uppercase tracking-[0.14em] ${muted}`}>
        <span className={tone === 'ink' ? 'text-white' : 'text-[var(--primary)]'}>{index}</span>
        <span className="mx-2">/</span>
        {label}
      </p>
      <h2 className={`mt-4 text-3xl font-semibold leading-[1.1] tracking-tight md:text-[2.75rem] ${strong}`}>
        {title}
      </h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${muted}`}>{intro}</p>}
    </div>
  );
};
