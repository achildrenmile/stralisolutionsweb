import { Github, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ExternalArrow, SectionHead } from './ui';

const About = () => {
  const { translations } = useLanguage();
  const t = translations.about;

  return (
    <section id="über-uns" className="border-t border-[var(--border)] bg-[var(--surface)] py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <img
            src="/michi.jpg"
            alt={t.photoAlt}
            width="536"
            height="536"
            loading="lazy"
            className="aspect-square w-full max-w-sm rounded-lg border border-[var(--border)] object-cover"
          />
        </div>

        <div className="lg:col-span-8">
          <SectionHead index="06" label={t.label} title={t.title} />
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-[var(--text-muted)]">
            {t.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <dl className="mt-10 grid max-w-2xl gap-x-10 sm:grid-cols-2">
            {t.facts.map((f) => (
              <div key={f.k} className="border-t border-[var(--border)] py-3.5">
                <dt className="eyebrow">{f.k}</dt>
                <dd className="mt-1 text-[var(--text)]">{f.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 max-w-2xl border-l-2 border-[var(--border-strong)] pl-5">
            <p className="text-sm font-semibold text-[var(--text)]">{t.workTitle}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-muted)]">{t.workText}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={t.blogUrl} target="_blank" rel="noopener noreferrer" className="btn-ink">
              {t.blog}
              <ExternalArrow />
            </a>
            <a
              href="https://github.com/achildrenmile"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-line"
            >
              <Github size={16} strokeWidth={1.75} />
              {t.github}
              <ExternalArrow />
            </a>
            <a
              href="https://linkedin.com/in/achildrenmile"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-line"
            >
              <Linkedin size={16} strokeWidth={1.75} />
              {t.linkedin}
              <ExternalArrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
