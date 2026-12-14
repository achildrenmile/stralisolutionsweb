import { useLanguage } from '../context/LanguageContext';
import { Helmet } from 'react-helmet-async';
import { BOOKING_URLS } from '../config/bookings';
import { ExternalArrow } from './ui';

// Structured data for the free Bottleneck Check (Engpass-Check)
const assessmentSchema = {
  '@context': 'https://schema.org',
  '@type': 'Offer',
  name: 'Kostenloser Engpass-Check',
  description: 'Kostenloses 30-Minuten-Gespräch: Wo verliert Ihr Unternehmen Zeit und Geld, und ist KI dafür die richtige Antwort?',
  price: '0',
  priceCurrency: 'EUR',
  availability: 'https://schema.org/InStock',
  seller: {
    '@type': 'LocalBusiness',
    name: 'Strali Solutions e.U.',
    url: 'https://strali.solutions'
  }
};

const ITAssessment = () => {
  const { translations, language } = useLanguage();
  const t = translations.assessment;
  const bookingUrl = BOOKING_URLS.itAssessment;
  const isGerman = language === 'de';

  const title = isGerman
    ? 'Kostenloser Engpass-Check | Strali Solutions'
    : 'Free Bottleneck Check | Strali Solutions';
  const description = isGerman
    ? 'Kostenloser Engpass-Check: In 30 Minuten herausfinden, wo Ihr Unternehmen Zeit und Geld verliert und ob KI dafür die richtige Antwort ist.'
    : 'Free Bottleneck Check: find out in 30 minutes where your business is losing time and money, and whether AI is the right answer.';

  const facts = [
    { k: t.duration, v: t.durationValue },
    { k: t.price, v: t.priceValue },
    { k: t.location, v: t.locationValue },
    { k: t.expert, v: t.expertValue }
  ];

  const BookButton = () => (
    <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-solid px-6 py-3.5">
      {t.bookNow}
      <ExternalArrow />
    </a>
  );

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://strali.solutions/assessment" />
        <link rel="alternate" hrefLang="de" href="https://strali.solutions/assessment" />
        <link rel="alternate" hrefLang="x-default" href="https://strali.solutions/assessment" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://strali.solutions/assessment" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://strali.solutions/og-image.png" />
        <meta property="og:site_name" content="Strali Solutions" />
        <meta property="og:locale" content="de_AT" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://strali.solutions/og-image.png" />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json">{JSON.stringify(assessmentSchema)}</script>
      </Helmet>

      <section className="pt-28 md:pt-36">
        <div className="wrap grid gap-12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 bg-[var(--primary)]" aria-hidden="true" />
              {t.label}
            </p>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.03] tracking-[-0.025em] text-[var(--text)] md:text-6xl">
              {t.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-muted)]">{t.subtitle}</p>
            <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
              <BookButton />
              <p className="text-sm text-[var(--text-muted)]">{t.redirectNote}</p>
            </div>
          </div>

          <dl className="panel self-start p-6 lg:col-span-5">
            {facts.map((f) => (
              <div key={f.k} className="flex items-baseline justify-between gap-6 border-b border-[var(--border)] py-3.5 first:pt-0 last:border-b-0 last:pb-0">
                <dt className="eyebrow">{f.k}</dt>
                <dd className="text-right text-[var(--text)]">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--surface)] py-16 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text)]">{t.whatYouGet}</h2>
            <ul className="mt-6">
              {t.benefits.map((b) => (
                <li key={b} className="flex gap-3 border-t border-[var(--border)] py-3.5">
                  <span className="mt-[11px] h-px w-3 shrink-0 bg-[var(--primary)]" aria-hidden="true" />
                  <span className="text-[var(--text)]">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text)]">{t.howItWorks}</h2>
            <ol className="mt-6">
              {t.steps.map((step, i) => (
                <li key={step} className="flex gap-4 border-t border-[var(--border)] py-3.5">
                  <span className="font-mono text-sm text-[var(--primary)]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[var(--text)]">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="wrap">
          <blockquote className="max-w-3xl border-l-2 border-[var(--primary)] pl-6 text-lg leading-relaxed text-[var(--text-muted)]">
            {t.credibility}
          </blockquote>

          <div className="mt-14 flex flex-col gap-6 rounded-lg bg-[var(--ink)] p-8 text-white md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <p className="text-2xl font-semibold tracking-tight">{t.ctaTitle}</p>
              <p className="mt-2 text-white/70">{t.ctaSubtitle}</p>
            </div>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-on-ink shrink-0 px-6 py-3.5">
              {t.bookNow}
              <ExternalArrow />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default ITAssessment;
