import { useLanguage } from '../context/LanguageContext';
import posts from '../data/blog.json';
import { ExternalArrow, SectionHead } from './ui';

// Latest posts from rednil.at. Data is refreshed at build time (scripts/fetch-blog.mjs).
const BlogTeaser = () => {
  const { translations, language } = useLanguage();
  const t = translations.blog;
  const items = posts[language] || posts.de || [];

  if (items.length === 0) return null;

  const formatDate = (iso) =>
    iso
      ? new Date(`${iso}T00:00:00Z`).toLocaleDateString(t.locale, {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          timeZone: 'UTC'
        })
      : '';

  return (
    <section id="blog" className="border-t border-[var(--border)] py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead index="07" label={t.label} title={t.title} intro={t.intro} />
          <a href={t.allUrl} target="_blank" rel="noopener noreferrer" className="link-arrow shrink-0">
            {t.all}
            <ExternalArrow />
          </a>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((post) => (
            <a
              key={post.url}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="panel group flex flex-col p-6 transition-colors hover:border-[var(--ink)]"
            >
              <time dateTime={post.date} className="font-mono text-[11px] text-[var(--text-faint)]">
                {formatDate(post.date)}
              </time>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-[var(--text)]">{post.title}</h3>
              {post.description && (
                <p className="mt-2 line-clamp-3 leading-relaxed text-[var(--text-muted)]">{post.description}</p>
              )}
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-[var(--primary)]">
                {t.read}
                <ExternalArrow className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogTeaser;
