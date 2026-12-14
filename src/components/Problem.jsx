import { useLanguage } from '../context/LanguageContext';
import { SectionHead } from './ui';

const Problem = () => {
  const { translations } = useLanguage();
  const t = translations.problem;

  return (
    <section id="ausgangslage" className="border-y border-[var(--border)] bg-[var(--surface)] py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <SectionHead index="01" label={t.label} title={t.title} intro={t.intro} className="lg:col-span-5" />

        <div className="lg:col-span-7">
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {t.items.map((item, i) => (
              <li key={item.title} className="border-t border-[var(--border)] py-6">
                <p className="font-mono text-xs text-[var(--primary)]">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 text-lg font-semibold text-[var(--text)]">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--text-muted)]">{item.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-l-2 border-[var(--primary)] pl-5 text-xl font-medium leading-snug text-[var(--text)]">
            {t.closing}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;
