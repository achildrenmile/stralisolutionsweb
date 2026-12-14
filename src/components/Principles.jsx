import { useLanguage } from '../context/LanguageContext';
import { SectionHead } from './ui';

const Principles = () => {
  const { translations } = useLanguage();
  const t = translations.principles;

  return (
    <section id="grundsaetze" className="bg-[var(--ink)] py-20 text-white md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <SectionHead index="04" label={t.label} title={t.title} tone="ink" className="lg:col-span-4" />

        <div className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
          {t.items.map((item) => (
            <div key={item.title} className="border-t border-white/15 py-7">
              <h3 className="text-xl font-semibold leading-snug">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-white/65">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Principles;
