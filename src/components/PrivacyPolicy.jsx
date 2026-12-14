import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Check } from 'lucide-react';

const PrivacyPolicy = () => {
  const { translations, language } = useLanguage();
  const t = translations.privacy;

  const isGerman = language === 'de';

  return (
    <>
      <Helmet>
        <title>{isGerman ? 'Datenschutzerklärung | Strali Solutions' : 'Privacy Policy | Strali Solutions'}</title>
        <meta
          name="description"
          content={isGerman
            ? 'Datenschutzerklärung von Strali Solutions e.U. - Informationen zur Verarbeitung Ihrer personenbezogenen Daten.'
            : 'Privacy Policy of Strali Solutions e.U. - Information about the processing of your personal data.'}
        />
        <link rel="canonical" href="https://strali.solutions/datenschutz" />
        <link rel="alternate" hrefLang="de" href="https://strali.solutions/datenschutz" />
        <meta property="og:title" content={isGerman ? 'Datenschutzerklärung | Strali Solutions' : 'Privacy Policy | Strali Solutions'} />
        <meta property="og:description" content={isGerman
          ? 'Datenschutzerklärung von Strali Solutions e.U. - DSGVO-konforme Datenverarbeitung.'
          : 'Privacy Policy of Strali Solutions e.U. - GDPR-compliant data processing.'} />
        <meta property="og:url" content="https://strali.solutions/datenschutz" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://strali.solutions/og-image.png" />
        <meta property="og:site_name" content="Strali Solutions" />
        <meta property="og:locale" content="de_AT" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={isGerman ? 'Datenschutzerklärung | Strali Solutions' : 'Privacy Policy | Strali Solutions'} />
        <meta name="twitter:description" content={isGerman ? 'Datenschutzerklärung von Strali Solutions e.U.' : 'Privacy Policy of Strali Solutions e.U.'} />
        <meta name="twitter:image" content="https://strali.solutions/og-image.png" />
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <div className="pt-28 pb-20 md:pt-36">
        <div className="wrap max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-[-0.02em] mb-10 text-[var(--text)]">{t.title}</h1>

          <div className="panel p-6 md:p-10 space-y-10">
            {/* Introduction */}
            <section>
              <p className="text-[var(--text-muted)]">{t.intro}</p>
            </section>

            {/* Responsible Party */}
            <section>
              <h2 className="text-xl font-semibold tracking-tight mb-4 text-[var(--text)]">
                {t.responsible.title}
              </h2>
              <div className="space-y-1 text-[var(--text-muted)]">
                <p><strong className="text-[var(--text)]">Strali Solutions e.U.</strong></p>
                <p>Nötsch 219, 9611 Nötsch im Gailtal, {isGerman ? 'Österreich' : 'Austria'}</p>
                <p>E-Mail: <a href="mailto:office@strali.solutions" className="text-[var(--primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--primary)]">office@strali.solutions</a></p>
              </div>
            </section>

            {/* Data Collection */}
            <section>
              <h2 className="text-xl font-semibold tracking-tight mb-4 text-[var(--text)]">
                {t.dataCollection.title}
              </h2>
              <p className="text-[var(--text-muted)]">{t.dataCollection.text}</p>
            </section>

            {/* Cookies */}
            <section>
              <h2 className="text-xl font-semibold tracking-tight mb-4 text-[var(--text)]">
                {t.cookies.title}
              </h2>
              <p className="text-[var(--text-muted)]">{t.cookies.text}</p>
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('openCookieSettings'))}
                className="btn-line mt-4"
              >
                {isGerman ? 'Cookie-Einstellungen anpassen' : 'Manage Cookie Settings'}
              </button>
            </section>

            {/* Web Analytics (Umami) */}
            <section>
              <h2 className="text-xl font-semibold tracking-tight mb-4 text-[var(--text)]">
                {t.analytics.title}
              </h2>
              <div className="space-y-4 text-[var(--text-muted)]">
                <p>{t.analytics.text}</p>

                <ul className="space-y-2 ml-1">
                  {t.analytics.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="text-emerald-700 mt-1 flex-shrink-0" size={16} strokeWidth={2.5} />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.analytics.purpose}</h4>
                  <p className="text-sm">{t.analytics.purposeText}</p>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.analytics.legal}</h4>
                  <p className="text-sm">{t.analytics.legalText}</p>
                </div>
              </div>
            </section>

            {/* Microsoft Bookings */}
            <section>
              <h2 className="text-xl font-semibold tracking-tight mb-4 text-[var(--text)]">
                {t.booking.title}
              </h2>
              <div className="space-y-4 text-[var(--text-muted)]">
                <p>{t.booking.text}</p>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-2">{t.booking.dataCollected}</h4>
                  <ul className="space-y-1 ml-1">
                    {t.booking.dataCollectedList.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-[var(--accent)]">•</span>
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.booking.processor}</h4>
                  <p className="text-sm">{t.booking.processorText}</p>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.booking.transfer}</h4>
                  <p className="text-sm">{t.booking.transferText}</p>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.booking.legal}</h4>
                  <p className="text-sm">{t.booking.legalText}</p>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.booking.retention}</h4>
                  <p className="text-sm">{t.booking.retentionText}</p>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-2">{t.booking.terms}</h4>
                  <ul className="space-y-2 ml-1">
                    {t.booking.termsList.map((term, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="text-emerald-700 mt-1 flex-shrink-0" size={16} strokeWidth={2.5} />
                        <span className="text-sm">{term}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-sm">
                  <a href={t.booking.microsoftPrivacyLink} target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--primary)]">
                    {t.booking.microsoftPrivacy} →
                  </a>
                </p>
              </div>
            </section>

            {/* AI Platform */}
            <section>
              <h2 className="text-xl font-semibold tracking-tight mb-4 text-[var(--text)]">
                {t.ai.title}
              </h2>
              <div className="space-y-4 text-[var(--text-muted)]">
                <p>{t.ai.intro}</p>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-2">{t.ai.platforms.title}</h4>
                  <ul className="space-y-2 ml-1">
                    {t.ai.platforms.items.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-[var(--accent)]">•</span>
                        <span className="text-sm">
                          <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--primary)] font-medium">{item.name}</a>
                          {' – '}{item.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-md bg-[var(--primary-tint)] p-4">
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.ai.disclosure.title}</h4>
                  <p className="text-sm">{t.ai.disclosure.text}</p>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-2">{t.ai.dataCollected}</h4>
                  <ul className="space-y-1 ml-1">
                    {t.ai.dataCollectedList.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-[var(--accent)]">•</span>
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.ai.processing.title}</h4>
                  <p className="text-sm">{t.ai.processing.text}</p>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.ai.purpose.title}</h4>
                  <p className="text-sm">{t.ai.purpose.text}</p>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.ai.legal.title}</h4>
                  <p className="text-sm">{t.ai.legal.text}</p>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.ai.retention.title}</h4>
                  <p className="text-sm">{t.ai.retention.text}</p>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[var(--text)] mb-1">{t.ai.rights.title}</h4>
                  <p className="text-sm">{t.ai.rights.text}</p>
                </div>

                <div className="rounded-md border border-emerald-200 bg-emerald-50 p-4">
                  <h4 className="text-base font-semibold text-emerald-700 mb-1">{t.ai.noThirdParty.title}</h4>
                  <p className="text-sm">{t.ai.noThirdParty.text}</p>
                </div>
              </div>
            </section>

            {/* Cloudflare */}
            <section>
              <h2 className="text-xl font-semibold tracking-tight mb-4 text-[var(--text)]">
                {t.cloudflare.title}
              </h2>
              <div className="space-y-4 text-[var(--text-muted)]">
                <p>{t.cloudflare.intro}</p>
                <p>{t.cloudflare.processor}</p>
                <p>{t.cloudflare.purpose}</p>
                <p>{t.cloudflare.legal}</p>
                <p>{t.cloudflare.transfer}</p>
                <p>{t.cloudflare.dpa}</p>
                <p>{t.cloudflare.moreInfo}</p>
                <div className="space-y-1">
                  <p>
                    <a href={t.cloudflare.privacyLink} target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--primary)]">
                      {t.cloudflare.privacyLink}
                    </a>
                  </p>
                  <p>
                    <a href={t.cloudflare.dpaLink} target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--primary)]">
                      {t.cloudflare.dpaLink}
                    </a>
                  </p>
                </div>
              </div>
            </section>

            {/* Your Rights */}
            <section>
              <h2 className="text-xl font-semibold tracking-tight mb-4 text-[var(--text)]">
                {t.rights.title}
              </h2>
              <p className="text-[var(--text-muted)]">{t.rights.text}</p>
              <p className="text-[var(--text-muted)] mt-4">
                {t.contact} <a href="mailto:office@strali.solutions" className="text-[var(--primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--primary)]">office@strali.solutions</a>
              </p>
            </section>

            {/* Back to Impressum link */}
            <section className="pt-4 border-t border-[var(--border)]">
              <Link
                to="/impressum"
                className="text-[var(--primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--primary)]"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                ← {isGerman ? 'Zurück zum Impressum' : 'Back to Legal Notice'}
              </Link>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;
