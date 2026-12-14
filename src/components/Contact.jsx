import { useState } from 'react';
import { Copy, Check, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BOOKING_URLS } from '../config/bookings';
import { ExternalArrow, SectionHead } from './ui';

const Contact = () => {
  const { translations } = useLanguage();
  const t = translations.contact;

  const [formData, setFormData] = useState({ name: '', message: '' });
  const [copied, setCopied] = useState(false);

  const phoneNumber = '43676965801·6'.replace('·', '');
  const emailAddress = 'office@strali.solutions';

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${emailAddress}?subject=Kontaktanfrage&body=${encodeURIComponent(
      `Name: ${formData.name}\n\nNachricht: ${formData.message}`
    )}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  return (
    <section id="kontakt" className="border-t border-[var(--border)] py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead index="09" label={t.label} title={t.title} intro={t.intro} />

          <ul className="mt-10 space-y-4 text-[var(--text)]">
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.75} />
              <span>{t.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.75} />
              <a href={`tel:+${phoneNumber}`} className="hover:text-[var(--primary)]">+43 (0)676 96 58 016</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.75} />
              <a href={`mailto:${emailAddress}`} className="hover:text-[var(--primary)]">{emailAddress}</a>
              <button
                onClick={handleCopyEmail}
                className="rounded p-1 text-[var(--text-faint)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                title={t.copy}
                aria-label={t.copy}
              >
                {copied ? <Check className="h-4 w-4 text-[var(--primary)]" /> : <Copy className="h-4 w-4" />}
              </button>
              {copied && <span className="text-sm text-[var(--primary)]" role="status">{t.copied}</span>}
            </li>
          </ul>
        </div>

        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-col gap-5 rounded-lg bg-[var(--primary)] p-7 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-semibold">{t.bookingTitle}</p>
              <p className="mt-1 text-sm text-white/75">{t.bookingDescription}</p>
            </div>
            <a
              href={BOOKING_URLS.initialAssessment}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-ink shrink-0"
            >
              {t.bookingButton}
              <ExternalArrow />
            </a>
          </div>

          <form onSubmit={handleSubmit} className="panel space-y-5 p-7">
            <p className="eyebrow">{t.orContactForm}</p>
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                {t.name}
              </label>
              <input
                type="text"
                id="name"
                required
                autoComplete="name"
                className="field"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
                {t.message}
              </label>
              <textarea
                id="message"
                required
                rows="5"
                className="field resize-y"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[var(--text-muted)]">{t.mailClientNote}</p>
              <button type="submit" className="btn-ink">
                {t.send}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
