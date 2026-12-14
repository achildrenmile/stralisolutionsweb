import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { initAnalytics } from './utils/analytics';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Problem from './components/Problem';
import Approach from './components/Approach';
import Practice from './components/Practice';
import Principles from './components/Principles';
import BlogTeaser from './components/BlogTeaser';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Impressum from './components/Impressum';
import PrivacyPolicy from './components/PrivacyPolicy';
import ITAssessment from './components/ITAssessment';
import AIPlatforms from './components/AIPlatforms';
import NotFound from './components/NotFound';
import CookieConsent from './components/CookieConsent';
import BackToTop from './components/BackToTop';
import { LanguageProvider } from './context/LanguageContext';
import { Helmet } from 'react-helmet-async';

// Base SEO configuration
const siteConfig = {
  siteName: 'Strali Solutions',
  siteUrl: 'https://strali.solutions',
  defaultImage: 'https://strali.solutions/android-chrome-512x512.png',
  ogImage: 'https://strali.solutions/og-image.png',
};

// LocalBusiness structured data for SEO
const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://strali.solutions/#business',
  name: 'Strali Solutions e.U.',
  alternateName: ['Strali Solutions', 'Strali IT Consulting', 'Strali IT Beratung Nötsch'],
  description: 'IT Beratung in Nötsch im Gailtal, Kärnten: Datenschicht für KI-Agents, Agentic AI, RAG, Microsoft 365 & Copilot, Google Gemini, Software-Architektur und Security-by-Design.',
  url: 'https://strali.solutions',
  logo: {
    '@type': 'ImageObject',
    '@id': 'https://strali.solutions/#logo',
    url: 'https://strali.solutions/android-chrome-512x512.png',
    contentUrl: 'https://strali.solutions/android-chrome-512x512.png',
    width: 512,
    height: 512,
    caption: 'Strali Solutions e.U. Logo'
  },
  image: [
    'https://strali.solutions/android-chrome-512x512.png',
    'https://strali.solutions/og-image.png'
  ],
  telephone: '+43 676 96 58 016',
  email: 'office@strali.solutions',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Nötsch 219',
    addressLocality: 'Nötsch im Gailtal',
    addressRegion: 'Kärnten',
    postalCode: '9611',
    addressCountry: 'AT'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 46.5911,
    longitude: 13.6283
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00'
  },
  priceRange: '€€',
  areaServed: [
    {
      '@type': 'Place',
      name: 'Nötsch im Gailtal',
      address: { '@type': 'PostalAddress', addressLocality: 'Nötsch im Gailtal', addressRegion: 'Kärnten', addressCountry: 'AT' }
    },
    {
      '@type': 'Place',
      name: 'Gailtal'
    },
    {
      '@type': 'City',
      name: 'Villach'
    },
    {
      '@type': 'City',
      name: 'Hermagor'
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Kärnten'
    },
    {
      '@type': 'Country',
      name: 'Austria'
    }
  ],
  founder: { '@id': 'https://strali.solutions/#michael-linder' },
  foundingDate: '2017',
  slogan: 'KI, die Ihr Unternehmen wirklich kennt.',
  keywords: 'IT Consulting, IT Beratung, KI Beratung, Agentic AI, RAG, KI-Agents, Microsoft 365, Copilot, Google Gemini, Digitalisierung, Nötsch, Nötsch im Gailtal, Gailtal, Kärnten',
  sameAs: []
};

// Service structured data
const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://strali.solutions/#service',
  name: 'Strali Solutions e.U.',
  description: 'IT Consulting und IT Beratung in Nötsch im Gailtal, Kärnten',
  serviceType: [
    'IT Consulting',
    'IT Beratung',
    'Software Development',
    'Digitalization',
    'Digitalisierung',
    'Microsoft 365 Consulting',
    'Google Gemini Consulting',
    'AI Consulting',
    'KI Beratung',
    'Agentic AI',
    'RAG / Retrieval-Augmented Generation',
    'Consulting'
  ],
  areaServed: ['Nötsch im Gailtal', 'Gailtal', 'Kärnten', 'Austria'],
  provider: {
    '@id': 'https://strali.solutions/#business'
  }
};

// WebSite schema for search engines
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://strali.solutions/#website',
  name: 'Strali Solutions',
  url: 'https://strali.solutions',
  publisher: {
    '@id': 'https://strali.solutions/#business'
  },
  inLanguage: ['de-AT', 'en']
};

// Person schema for the founder (who stands behind the work; links to verifiable profiles)
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://strali.solutions/#michael-linder',
  name: 'Michael Linder',
  honorificPrefix: 'Ing.',
  honorificSuffix: 'MSc',
  jobTitle: 'Senior Solutions Architect',
  image: 'https://strali.solutions/michi.jpg',
  worksFor: { '@id': 'https://strali.solutions/#organization' },
  knowsAbout: [
    'Retrieval-Augmented Generation',
    'Agentic AI',
    'Model Context Protocol',
    'Knowledge Graphs',
    'Microsoft 365',
    'Google Gemini',
    'Software Architecture',
    'Platform Engineering',
    'Project Management'
  ],
  sameAs: [
    'https://linkedin.com/in/achildrenmile',
    'https://github.com/achildrenmile',
    'https://rednil.at'
  ]
};

// Organization schema with enhanced details for Google Knowledge Panel
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://strali.solutions/#organization',
  name: 'Strali Solutions e.U.',
  legalName: 'Strali Solutions e.U.',
  alternateName: ['Strali Solutions', 'Strali IT Consulting Nötsch', 'Strali IT Beratung Gailtal'],
  url: 'https://strali.solutions',
  logo: {
    '@type': 'ImageObject',
    '@id': 'https://strali.solutions/#logo',
    url: 'https://strali.solutions/android-chrome-512x512.png',
    contentUrl: 'https://strali.solutions/android-chrome-512x512.png',
    width: 512,
    height: 512,
    caption: 'Strali Solutions e.U. Logo'
  },
  image: 'https://strali.solutions/android-chrome-512x512.png',
  foundingDate: '2017',
  foundingLocation: {
    '@type': 'Place',
    name: 'Nötsch im Gailtal, Kärnten, Austria'
  },
  founder: { '@id': 'https://strali.solutions/#michael-linder' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Nötsch 219',
    addressLocality: 'Nötsch im Gailtal',
    addressRegion: 'Kärnten',
    postalCode: '9611',
    addressCountry: 'AT'
  },
  areaServed: [
    { '@type': 'Place', name: 'Nötsch im Gailtal' },
    { '@type': 'Place', name: 'Gailtal' },
    { '@type': 'AdministrativeArea', name: 'Kärnten' },
    { '@type': 'Country', name: 'Austria' }
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+43-676-9658016',
    email: 'office@strali.solutions',
    contactType: 'customer service',
    availableLanguage: ['German', 'English'],
    areaServed: 'AT'
  },
  knowsAbout: [
    'IT Consulting',
    'IT Beratung',
    'Microsoft 365',
    'Microsoft Copilot',
    'Google Gemini',
    'Retrieval-Augmented Generation',
    'Agentic AI',
    'Model Context Protocol',
    'Knowledge Graphs',
    'Software Architecture',
    'Digital Transformation',
    'Digitalisierung',
    'Project Management',
    'Security by Design',
    'AI Security',
    'Artificial Intelligence',
    'Künstliche Intelligenz',
    'Consulting'
  ],
  slogan: 'KI, die Ihr Unternehmen wirklich kennt.'
};

// FAQ schema for common questions - optimized for local SEO keywords
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Was ist der Engpass-Check?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Der Engpass-Check ist ein kostenloses, unverbindliches Gespräch von etwa 30 Minuten. Gemeinsam finden wir heraus, wo in Ihrem Unternehmen Zeit und Geld verloren gehen und ob KI dafür die richtige Antwort ist. Sie bekommen eine ehrliche Einschätzung und einen konkreten nächsten Schritt.'
      }
    },
    {
      '@type': 'Question',
      name: 'Welche Leistungen bietet Strali Solutions an?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Schwerpunkt ist die Datenschicht für KI-Agents: Firmenwissen so aufbereiten und anbinden (RAG, Knowledge Graph, MCP), dass Antworten verlässlich und prüfbar sind. Dazu Agentic AI und Automatisierung, Microsoft 365 & Copilot, Google Gemini, Engpass-Analyse, Software-Architektur und Security-by-Design.'
      }
    },
    {
      '@type': 'Question',
      name: 'Wo befindet sich Strali Solutions?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Strali Solutions e.U. hat seinen Sitz in Nötsch im Gailtal, Kärnten, Österreich. Termine finden vor Ort in Kärnten (Villach, Hermagor, Gailtal) oder remote in ganz Österreich statt.'
      }
    },
    {
      '@type': 'Question',
      name: 'Bleiben meine Daten unter meiner Kontrolle?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja. Die Datenschicht gehört Ihnen und läuft auf Ihrer Infrastruktur oder in Ihrem Tenant. Berechtigungen werden durchgereicht, jede Abfrage wird protokolliert, und sensible Daten können mit lokalen Modellen verarbeitet werden. Das KI-Modell lässt sich wechseln. Mit festen Prüffragen wird gemessen, ob die Antworten danach noch stimmen.'
      }
    },
    {
      '@type': 'Question',
      name: 'Was kostet die Beratung?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Der Engpass-Check ist kostenlos. Weitere Schritte werden nach Umfang transparent angeboten, typischerweise beginnend mit einem kleinen, messbaren Umsetzungsschritt.'
      }
    }
  ]
};

// SEO Component with Schema.org structured data
const SEO = ({
  title,
  description,
  canonical,
  image = siteConfig.ogImage,
  type = 'website',
  locale = 'de_AT',
  structuredData = null
}) => (
  <Helmet>
    {/* Basic metadata */}
    <html lang={locale.split('_')[0]} />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />

    {/* Language alternates (hreflang) */}
    {/* English is a client-side toggle on the same URL, so only the German version is declared */}
    <link rel="alternate" hrefLang="de" href={canonical} />
    <link rel="alternate" hrefLang="x-default" href={canonical} />

    {/* OpenGraph / Facebook */}
    <meta property="og:type" content={type} />
    <meta property="og:site_name" content={siteConfig.siteName} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={image} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content={locale} />
    <meta property="og:locale:alternate" content={locale === 'de_AT' ? 'en_US' : 'de_AT'} />

    {/* Twitter / X */}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />

    {/* Additional SEO meta tags */}
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="googlebot" content="index, follow" />

    {/* Structured Data */}
    {structuredData && (
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    )}
  </Helmet>
);


// Combined schema for homepage
const homepageSchema = [businessSchema, serviceSchema, websiteSchema, organizationSchema, personSchema, faqSchema];

// Homepage component
const Homepage = ({ isMenuOpen, setIsMenuOpen }) => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      // Clean up the state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <>
      <SEO
        title="Strali Solutions | KI, Daten & IT-Architektur – IT Beratung in Kärnten"
        description="IT Beratung aus Nötsch im Gailtal, Kärnten: Datenschicht für KI-Agents, Agentic AI, Microsoft 365 & Copilot, Google Gemini, Software-Architektur. Prüfbar statt plausibel."
        canonical="https://strali.solutions/"
        structuredData={homepageSchema}
      />
      <Hero />
      <Problem />
      <Services />
      <Approach />
      <Practice />
      <Principles />
      <AIPlatforms />
      <About />
      <BlogTeaser />
      <Contact />
    </>
  );
};

// Custom Header wrapper to handle navigation
const HeaderWithNavigation = ({ isMenuOpen, setIsMenuOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (sectionId) => {
    // Only scroll if we're on the homepage
    if (location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // If not on homepage, navigate to homepage with the section as a target
      navigate('/', { state: { scrollTo: sectionId } });
    }

    setIsMenuOpen(false);
  };

  return (
    <Header 
      isMenuOpen={isMenuOpen} 
      setIsMenuOpen={setIsMenuOpen}
      onNavigate={handleNavigation}
    />
  );
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Initialize analytics if consent was previously given
  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <HeaderWithNavigation isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
          <main className="flex-grow" onClick={() => isMenuOpen && setIsMenuOpen(false)}>
            <Routes>
              <Route path="/" element={<Homepage isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />} />
              <Route path="/impressum" element={<Impressum />} />
              <Route path="/datenschutz" element={<PrivacyPolicy />} />
              <Route path="/assessment" element={<ITAssessment />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <BackToTop />
          <CookieConsent />
        </div>
      </Router>
    </LanguageProvider>
  );
};

export default App;