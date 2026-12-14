// src/context/LanguageContext.jsx
import React, { createContext, useState, useContext } from 'react';
import { homeContent } from './homeContent';

const LanguageContext = createContext();

// Helper function to get browser language
const getBrowserLanguage = () => {
    // Get browser language (returns e.g., 'en-US' or 'de-DE')
    const browserLang = navigator.language || navigator.userLanguage;
    
    // Extract the language code (e.g., 'en' or 'de')
    const baseLanguage = browserLang.split('-')[0];
    
    // Check if the language is supported, if not default to 'en'
    return ['en', 'de'].includes(baseLanguage) ? baseLanguage : 'en';
  };

export const translations = {
  de: {
    ...homeContent.de,
    privacy: {
      title: 'Datenschutzerklärung',
      intro: 'Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Diese Datenschutzerklärung informiert Sie über die Verarbeitung personenbezogener Daten auf dieser Website.',
      responsible: {
        title: 'Verantwortlicher'
      },
      dataCollection: {
        title: 'Datenerfassung auf dieser Website',
        text: 'Die Nutzung unserer Webseite ist grundsätzlich ohne Angabe personenbezogener Daten möglich. Soweit personenbezogene Daten erhoben werden, erfolgt dies auf freiwilliger Basis. Beim Besuch dieser Website werden durch den Browser automatisch Informationen an den Server übermittelt (z.B. Browsertyp, Betriebssystem, Uhrzeit des Zugriffs). Diese Daten werden nicht mit anderen Datenquellen zusammengeführt.'
      },
      cookies: {
        title: 'Cookies',
        text: 'Unsere Webseite verwendet Cookies. Bei Cookies handelt es sich um Textdateien, die im Internetbrowser bzw. vom Internetbrowser auf dem Computersystem des Nutzers gespeichert werden. Sie können Ihre Cookie-Einstellungen jederzeit über unseren Cookie-Banner anpassen. Notwendige Cookies sind für die Grundfunktionen der Website erforderlich. Analyse-Cookies helfen uns zu verstehen, wie Besucher mit der Website interagieren.'
      },
      analytics: {
        title: 'Webanalyse (Umami)',
        text: 'Diese Website verwendet Umami, eine datenschutzfreundliche, selbst gehostete Webanalyse-Lösung.',
        features: [
          'Umami verwendet keine Cookies',
          'Es werden keine personenbezogenen Daten gespeichert',
          'Die IP-Adresse wird nicht erfasst oder gespeichert',
          'Die Analyse wird erst nach ausdrücklicher Zustimmung über den Cookie-Banner aktiviert'
        ],
        purpose: 'Zweck der Analyse',
        purposeText: 'Wir verwenden die anonymisierten Nutzungsstatistiken ausschließlich zur Verbesserung unserer Website und unserer Dienstleistungen. Die Daten werden auf unseren eigenen Servern in der EU verarbeitet.',
        legal: 'Rechtsgrundlage',
        legalText: 'Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können Ihre Einwilligung jederzeit widerrufen, indem Sie Ihre Cookie-Einstellungen ändern.'
      },
      booking: {
        title: 'Terminbuchung (Microsoft Bookings)',
        text: 'Für die Terminbuchung nutzen wir Microsoft Bookings, einen Dienst der Microsoft Corporation.',
        dataCollected: 'Erhobene Daten',
        dataCollectedList: [
          'Name und Kontaktdaten (E-Mail, optional Telefonnummer)',
          'Gewählter Termin und Zeitpunkt',
          'Optionale Nachricht/Anmerkungen'
        ],
        processor: 'Auftragsverarbeiter',
        processorText: 'Microsoft Corporation, One Microsoft Way, Redmond, WA 98052, USA. Microsoft verarbeitet die Daten in unserem Auftrag gemäß Art. 28 DSGVO.',
        transfer: 'Datenübermittlung',
        transferText: 'Die Daten werden auf Servern von Microsoft verarbeitet. Microsoft ist unter dem EU-U.S. Data Privacy Framework zertifiziert, was ein angemessenes Datenschutzniveau gewährleistet.',
        legal: 'Rechtsgrundlage',
        legalText: 'Die Verarbeitung erfolgt zur Durchführung vorvertraglicher Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO) bzw. aufgrund Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).',
        retention: 'Speicherdauer',
        retentionText: 'Ihre Buchungsdaten werden nach Durchführung des Termins bzw. bei Nichterscheinen gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.',
        terms: 'Bedingungen',
        termsList: [
          'Das kostenlose IT-Assessment ist vollständig kostenlos und unverbindlich',
          'Bei Verhinderung bitten wir um rechtzeitige Absage'
        ],
        microsoftPrivacy: 'Microsoft Datenschutzerklärung',
        microsoftPrivacyLink: 'https://privacy.microsoft.com/de-de/privacystatement'
      },
      ai: {
        title: 'KI-Plattformen und Dienste',
        intro: 'Wir betreiben mehrere KI-gestützte Dienste auf Basis von lokal gehosteten Large Language Models (LLMs) und Embedding-Modellen.',
        platforms: {
          title: 'Unsere KI-Dienste',
          items: [
            { url: 'https://ai4u.strali.solutions', name: 'ai4u.strali.solutions', description: 'KI-Chat-Plattform (OpenWebUI mit lokalen LLM-Modellen)' },
            { url: 'https://ai4u.strali.solutions/search', name: 'Semantische Suche', description: 'KI-gestützte Vektorsuche' },
            { url: 'https://n8n.strali.solutions', name: 'n8n.strali.solutions', description: 'Workflow-Automatisierung mit KI-Integration für RAG-Pipelines' }
          ]
        },
        disclosure: {
          title: 'Hinweis gemäß EU AI Act',
          text: 'Bei Nutzung dieser Dienste interagieren Sie mit KI-Systemen. Dies wird Ihnen vor der ersten Interaktion deutlich angezeigt.'
        },
        dataCollected: 'Verarbeitete Daten',
        dataCollectedList: [
          'Chat-Nachrichten und Konversationsverläufe (KI-Chat)',
          'Suchanfragen und Ergebnisse (Semantische Suche)',
          'Workflow-Ausführungsdaten (n8n)',
          'Benutzerkonto-Daten (E-Mail-Adresse, Benutzername)',
          'Technische Verbindungsdaten (IP-Adresse, Browser-Informationen)'
        ],
        processing: {
          title: 'Datenverarbeitung',
          text: 'Alle Daten werden ausschließlich auf unserer eigenen Infrastruktur in der EU verarbeitet. Es erfolgt keine Übermittlung von Inhalten an externe KI-Anbieter wie OpenAI, Google oder Anthropic. Die LLM-Modelle (Mistral, Llama, Phi-3) und Embedding-Modelle (nomic-embed-text) laufen lokal auf unseren Servern.'
        },
        purpose: {
          title: 'Zweck der Verarbeitung',
          text: 'Die Verarbeitung erfolgt zur Bereitstellung der KI-Dienste (Chat, Suche, Workflows), zur Verbesserung der Antwortqualität und zur Demonstration von RAG-Architekturen.'
        },
        legal: {
          title: 'Rechtsgrundlage',
          text: 'Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) durch Nutzung der Dienste sowie aufgrund unseres berechtigten Interesses an der Bereitstellung innovativer IT-Demonstrationen (Art. 6 Abs. 1 lit. f DSGVO).'
        },
        retention: {
          title: 'Speicherdauer',
          text: 'Chat-Verläufe und Suchanfragen werden für die Dauer Ihrer Nutzung der Dienste gespeichert. Sie können Ihre Daten jederzeit selbst löschen. Bei Löschung Ihres Benutzerkontos werden alle zugehörigen Daten entfernt.'
        },
        rights: {
          title: 'Ihre Rechte bei KI-Verarbeitung',
          text: 'Sie haben das Recht, nicht einer ausschließlich auf automatisierter Verarbeitung beruhenden Entscheidung unterworfen zu werden (Art. 22 DSGVO). Unsere KI-Systeme treffen keine rechtlich bindenden oder erheblich beeinträchtigenden Entscheidungen. Bei Fragen zur KI-Verarbeitung wenden Sie sich an office@strali.solutions.'
        },
        noThirdParty: {
          title: 'Keine Drittanbieter-KI',
          text: 'Im Gegensatz zu vielen Cloud-KI-Diensten übermitteln wir keine Daten an externe KI-Anbieter. Ihre Gespräche und Suchanfragen verlassen nicht unsere Infrastruktur.'
        }
      },
      cloudflare: {
        title: 'Datenschutzerklärung – Cloudflare',
        intro: 'Diese Website nutzt den Dienst „Cloudflare Tunnel" der Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA.',
        processor: 'Cloudflare fungiert als Auftragsverarbeiter im Sinne von Art. 28 DSGVO und verarbeitet personenbezogene Daten ausschließlich im Auftrag und nach Weisung des Websitebetreibers. Dabei werden insbesondere IP-Adressen, technische Verbindungsdaten, Metadaten von HTTP-Anfragen sowie Sicherheits- und Protokolldaten verarbeitet.',
        purpose: 'Die Datenverarbeitung erfolgt zum Zweck der sicheren, stabilen und effizienten Bereitstellung dieser Website, insbesondere zur Abwehr von Angriffen, zur Missbrauchserkennung sowie zur Gewährleistung der Verfügbarkeit der Online-Dienste.',
        legal: 'Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an Sicherheit, Stabilität und Schutz vor Missbrauch).',
        transfer: 'Cloudflare kann personenbezogene Daten auch in Drittländern (insbesondere den USA) verarbeiten. Zur Sicherstellung eines angemessenen Datenschutzniveaus hat Cloudflare geeignete Garantien gemäß Art. 46 DSGVO implementiert, insbesondere durch den Abschluss von EU-Standardvertragsklauseln (SCCs). Zusätzlich kann Cloudflare – sofern anwendbar – auf den EU-US Data Privacy Framework zurückgreifen.',
        dpa: 'Mit Cloudflare besteht ein Data Processing Addendum (DPA) gemäß Art. 28 DSGVO, das die datenschutzkonforme Verarbeitung personenbezogener Daten vertraglich regelt.',
        moreInfo: 'Weitere Informationen zur Datenverarbeitung durch Cloudflare finden Sie unter:',
        privacyLink: 'https://www.cloudflare.com/privacypolicy/',
        dpaLink: 'https://www.cloudflare.com/cloudflare-customer-dpa/'
      },
      rights: {
        title: 'Ihre Rechte',
        text: 'Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer personenbezogenen Daten sowie das Recht auf Datenübertragbarkeit. Bei Fragen zur Verarbeitung Ihrer Daten oder zur Ausübung Ihrer Rechte können Sie sich jederzeit an uns wenden.'
      },
      contact: 'Bei Fragen zum Datenschutz kontaktieren Sie uns unter:'
    },
    imprint: {
      title: 'Impressum',
      companyInfo: {
        title: 'Informationspflicht laut §5 E-Commerce Gesetz, §14 UGB',
        name: 'Strali Solutions e.U.',
        owner: 'Inhaber',
        ownerName: 'Ing. Michael Linder, MSc.',
        address: 'Nötsch 219',
        postalCode: '9611 Nötsch im Gailtal',
        country: 'Österreich'
      },
      contact: {
        title: 'Kontakt',
        phone: 'Telefon',
        email: 'E-Mail'
      },
      details: {
        title: 'Unternehmensdetails',
        registration: 'Firmenbuchnummer',
        court: 'Firmenbuchgericht',
        courtValue: 'Landesgericht Klagenfurt',
        vatId: 'UID-Nummer',
        businessPurpose: 'Unternehmensgegenstand',
        businessPurposeValue: 'IT-Dienstleistungen, IT-Beratung, Softwareentwicklung'
      },
      trade: {
        title: 'Gewerbeberechtigung',
        license: 'Gewerbeberechtigung',
        licenseValue: 'Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik',
        authority: 'Aufsichtsbehörde/Gewerbebehörde',
        authorityValue: 'Bezirkshauptmannschaft Villach-Land',
        regulation: 'Berufsrecht',
        regulationValue: 'Gewerbeordnung',
        regulationLink: 'www.ris.bka.gv.at'
      },
      membership: {
        title: 'Kammerzugehörigkeit',
        member: 'Mitglied der Wirtschaftskammer Kärnten',
        profession: 'Fachgruppe UBIT (Unternehmensberatung, Buchhaltung und Informationstechnologie)'
      },
      odr: {
        title: 'Online-Streitbeilegung',
        text: 'Verbraucher haben die Möglichkeit, Beschwerden an die Online-Streitbeilegungsplattform der EU zu richten:',
        note: 'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.'
      },
      ai: {
        title: 'KI-Systeme und EU AI Act',
        intro: 'Gemäß Artikel 50 der Verordnung (EU) 2024/1689 (EU AI Act) informieren wir Sie über den Einsatz von KI-Systemen:',
        disclosure: {
          title: 'Hinweis auf KI-Interaktion',
          text: 'Auf unseren Plattformen betreiben wir mehrere KI-gestützte Dienste. Wenn Sie diese Dienste nutzen, interagieren Sie mit KI-Systemen und nicht mit Menschen.'
        },
        platforms: {
          title: 'KI-Plattformen und Dienste',
          items: [
            { url: 'https://ai4u.strali.solutions', name: 'ai4u.strali.solutions', description: 'KI-Chat-Plattform (OpenWebUI mit lokalen LLM-Modellen) für natürlichsprachliche Interaktion und RAG-Demonstrationen' },
            { url: 'https://ai4u.strali.solutions/search', name: 'Semantische Suche', description: 'KI-gestützte Vektorsuche für dokumentenübergreifende Abfragen' },
            { url: 'https://n8n.strali.solutions', name: 'n8n.strali.solutions', description: 'Workflow-Automatisierungsplattform mit KI-Integration für visuelle RAG-Pipeline-Demonstrationen' }
          ]
        },
        models: {
          title: 'Eingesetzte KI-Modelle',
          text: 'Wir verwenden lokal gehostete Large Language Models (LLMs), darunter Mistral 7B, Llama 3 8B und Phi-3 Mini, sowie Embedding-Modelle (nomic-embed-text) für semantische Suche. Diese Modelle werden auf unserer eigenen Infrastruktur betrieben – es erfolgt keine Datenübertragung an externe KI-Anbieter.'
        },
        purpose: {
          title: 'Zweck und Einsatzbereich',
          text: 'Die KI-Systeme dienen als Demonstrationsplattformen für RAG (Retrieval-Augmented Generation) Architekturen, semantische Suche und Workflow-Automatisierung. Es handelt sich um KI-Systeme mit begrenztem Risiko gemäß EU AI Act.'
        },
        limitations: {
          title: 'Einschränkungen und Haftung',
          text: 'KI-generierte Antworten und Suchergebnisse können fehlerhaft, unvollständig oder veraltet sein. Die Nutzung erfolgt auf eigene Verantwortung. Für geschäftskritische Entscheidungen sollten die Informationen stets unabhängig verifiziert werden.'
        },
        operator: {
          title: 'Verantwortlicher Betreiber (Deployer)',
          text: 'Strali Solutions e.U. ist verantwortlich für den Einsatz der KI-Systeme gemäß EU AI Act. Bei Fragen oder Bedenken kontaktieren Sie uns unter office@strali.solutions.'
        },
        compliance: {
          title: 'EU AI Act Konformität',
          text: 'Wir verpflichten uns zur Einhaltung der Transparenzpflichten gemäß Artikel 50 EU AI Act, insbesondere zur klaren Kennzeichnung von KI-Interaktionen und zur Information der Nutzer vor der ersten Interaktion.'
        }
      },
      booking: {
        title: 'Buchungsservice (Microsoft Bookings)',
        text: 'Für die Terminbuchung nutzen wir Microsoft Bookings, einen Dienst der Microsoft Corporation.',
        dataCollected: 'Erhobene Daten',
        dataCollectedList: [
          'Name und Kontaktdaten (E-Mail, optional Telefonnummer)',
          'Gewählter Termin und Zeitpunkt',
          'Optionale Nachricht/Anmerkungen'
        ],
        processor: 'Auftragsverarbeiter',
        processorText: 'Microsoft Corporation, One Microsoft Way, Redmond, WA 98052, USA. Microsoft verarbeitet die Daten in unserem Auftrag gemäß Art. 28 DSGVO.',
        transfer: 'Datenübermittlung',
        transferText: 'Die Daten werden auf Servern von Microsoft verarbeitet. Microsoft ist unter dem EU-U.S. Data Privacy Framework zertifiziert, was ein angemessenes Datenschutzniveau gewährleistet.',
        legal: 'Rechtsgrundlage',
        legalText: 'Die Verarbeitung erfolgt zur Durchführung vorvertraglicher Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO) bzw. aufgrund Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).',
        retention: 'Speicherdauer',
        retentionText: 'Ihre Buchungsdaten werden nach Durchführung des Termins bzw. bei Nichterscheinen gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.',
        terms: 'Bedingungen',
        termsList: [
          'Das kostenlose IT-Assessment ist vollständig kostenlos und unverbindlich',
          'Bei Verhinderung bitten wir um rechtzeitige Absage'
        ],
        microsoftPrivacy: 'Microsoft Datenschutzerklärung',
        microsoftPrivacyLink: 'https://privacy.microsoft.com/de-de/privacystatement'
      },
      privacy: {
        title: 'Datenschutzerklärung',
        intro: 'Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen.',
        dataCollection: 'Datenerfassung',
        dataCollectionText: 'Die Nutzung unserer Webseite ist grundsätzlich ohne Angabe personenbezogener Daten möglich. Soweit personenbezogene Daten erhoben werden, erfolgt dies auf freiwilliger Basis.',
        cookies: 'Cookies',
        cookiesText: 'Unsere Webseite verwendet Cookies. Bei Cookies handelt es sich um Textdateien, die im Internetbrowser bzw. vom Internetbrowser auf dem Computersystem des Nutzers gespeichert werden. Sie können Ihre Cookie-Einstellungen jederzeit über unseren Cookie-Banner anpassen.',
        rights: 'Ihre Rechte',
        rightsText: 'Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer personenbezogenen Daten sowie das Recht auf Datenübertragbarkeit.',
        contact: 'Bei Fragen zum Datenschutz kontaktieren Sie uns unter:'
      },
      disclaimer: {
        title: 'Haftungsausschluss',
        content: {
          title: '1. Inhalt des Onlineangebotes',
          text: 'Der Autor übernimmt keinerlei Gewähr für die Aktualität, Korrektheit, Vollständigkeit oder Qualität der bereitgestellten Informationen. Haftungsansprüche gegen den Autor, welche sich auf Schäden materieller oder ideeller Art beziehen, die durch die Nutzung oder Nichtnutzung der dargebotenen Informationen bzw. durch die Nutzung fehlerhafter und unvollständiger Informationen verursacht wurden, sind grundsätzlich ausgeschlossen.'
        },
        links: {
          title: '2. Verweise und Links',
          text: 'Bei direkten oder indirekten Verweisen auf fremde Webseiten ("Hyperlinks"), die außerhalb des Verantwortungsbereiches des Autors liegen, würde eine Haftungsverpflichtung ausschließlich in dem Fall in Kraft treten, in dem der Autor von den Inhalten Kenntnis hat und es ihm technisch möglich und zumutbar wäre, die Nutzung im Falle rechtswidriger Inhalte zu verhindern.'
        },
        copyright: {
          title: '3. Urheber- und Kennzeichenrecht',
          text: 'Der Autor ist bestrebt, in allen Publikationen die Urheberrechte der verwendeten Bilder, Grafiken, Tondokumente, Videosequenzen und Texte zu beachten. Alle innerhalb des Internetangebotes genannten und ggf. durch Dritte geschützten Marken- und Warenzeichen unterliegen uneingeschränkt den Bestimmungen des jeweils gültigen Kennzeichenrechts und den Besitzrechten der jeweiligen eingetragenen Eigentümer.'
        }
      }
    },
    backToTop: {
      ariaLabel: 'Nach oben scrollen'
    },
    cookies: {
      title: 'Cookie-Einstellungen',
      description: 'Wir verwenden Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten. Sie können wählen, welche Cookies Sie zulassen möchten.',
      showDetails: 'Details anzeigen',
      hideDetails: 'Details ausblenden',
      acceptAll: 'Alle akzeptieren',
      essentialOnly: 'Nur notwendige',
      saveSettings: 'Einstellungen speichern',
      cancel: 'Abbrechen',
      alwaysActive: 'Immer aktiv',
      privacyLink: 'Mehr Informationen in unserem Impressum',
      essential: {
        title: 'Notwendige Cookies',
        description: 'Diese Cookies sind für die Grundfunktionen der Website erforderlich und können nicht deaktiviert werden.'
      },
      analytics: {
        title: 'Analyse-Cookies',
        description: 'Helfen uns zu verstehen, wie Besucher mit der Website interagieren.'
      }
    }
  },
  en: {
    ...homeContent.en,
    privacy: {
      title: 'Privacy Policy',
      intro: 'The protection of your personal data is of particular concern to us. This privacy policy informs you about the processing of personal data on this website.',
      responsible: {
        title: 'Data Controller'
      },
      dataCollection: {
        title: 'Data Collection on This Website',
        text: 'The use of our website is generally possible without providing personal data. Insofar as personal data is collected, this is done on a voluntary basis. When you visit this website, information is automatically transmitted to the server by your browser (e.g., browser type, operating system, time of access). This data is not merged with other data sources.'
      },
      cookies: {
        title: 'Cookies',
        text: 'Our website uses cookies. Cookies are text files that are stored in the internet browser or by the internet browser on the user\'s computer system. You can adjust your cookie settings at any time via our cookie banner. Essential cookies are required for basic website functionality. Analytics cookies help us understand how visitors interact with the website.'
      },
      analytics: {
        title: 'Web Analytics (Umami)',
        text: 'This website uses Umami, a privacy-friendly, self-hosted web analytics solution.',
        features: [
          'Umami does not use cookies',
          'No personal data is stored',
          'IP addresses are not collected or stored',
          'Analytics tracking is only activated after explicit consent via the cookie banner'
        ],
        purpose: 'Purpose of Analytics',
        purposeText: 'We use anonymized usage statistics solely to improve our website and services. Data is processed on our own servers in the EU.',
        legal: 'Legal Basis',
        legalText: 'Processing is based on your consent (Art. 6(1)(a) GDPR). You can withdraw your consent at any time by changing your cookie settings.'
      },
      booking: {
        title: 'Appointment Booking (Microsoft Bookings)',
        text: 'We use Microsoft Bookings, a service provided by Microsoft Corporation, for appointment scheduling.',
        dataCollected: 'Data Collected',
        dataCollectedList: [
          'Name and contact details (email, optionally phone number)',
          'Selected appointment date and time',
          'Optional message/notes'
        ],
        processor: 'Data Processor',
        processorText: 'Microsoft Corporation, One Microsoft Way, Redmond, WA 98052, USA. Microsoft processes data on our behalf in accordance with Art. 28 GDPR.',
        transfer: 'Data Transfer',
        transferText: 'Data is processed on Microsoft servers. Microsoft is certified under the EU-U.S. Data Privacy Framework, ensuring an adequate level of data protection.',
        legal: 'Legal Basis',
        legalText: 'Processing is carried out for the performance of pre-contractual measures (Art. 6(1)(b) GDPR) or based on your consent (Art. 6(1)(a) GDPR).',
        retention: 'Data Retention',
        retentionText: 'Your booking data will be deleted after the appointment is conducted or in case of no-show, unless legal retention obligations apply.',
        terms: 'Terms',
        termsList: [
          'The free IT assessment is completely free and non-binding',
          'Please cancel in advance if you are unable to attend'
        ],
        microsoftPrivacy: 'Microsoft Privacy Statement',
        microsoftPrivacyLink: 'https://privacy.microsoft.com/en-us/privacystatement'
      },
      ai: {
        title: 'AI Platforms and Services',
        intro: 'We operate multiple AI-powered services based on locally hosted Large Language Models (LLMs) and embedding models.',
        platforms: {
          title: 'Our AI Services',
          items: [
            { url: 'https://ai4u.strali.solutions', name: 'ai4u.strali.solutions', description: 'AI chat platform (OpenWebUI with local LLM models)' },
            { url: 'https://ai4u.strali.solutions/search', name: 'Semantic Search', description: 'AI-powered vector search' },
            { url: 'https://n8n.strali.solutions', name: 'n8n.strali.solutions', description: 'Workflow automation with AI integration for RAG pipelines' }
          ]
        },
        disclosure: {
          title: 'Notice under EU AI Act',
          text: 'When using these services, you are interacting with AI systems. This is clearly indicated to you before your first interaction.'
        },
        dataCollected: 'Data Processed',
        dataCollectedList: [
          'Chat messages and conversation history (AI chat)',
          'Search queries and results (Semantic search)',
          'Workflow execution data (n8n)',
          'User account data (email address, username)',
          'Technical connection data (IP address, browser information)'
        ],
        processing: {
          title: 'Data Processing',
          text: 'All data is processed exclusively on our own infrastructure within the EU. No content is transmitted to external AI providers such as OpenAI, Google, or Anthropic. The LLM models (Mistral, Llama, Phi-3) and embedding models (nomic-embed-text) run locally on our servers.'
        },
        purpose: {
          title: 'Purpose of Processing',
          text: 'Processing is carried out to provide AI services (chat, search, workflows), improve response quality, and demonstrate RAG architectures.'
        },
        legal: {
          title: 'Legal Basis',
          text: 'Processing is based on your consent (Art. 6(1)(a) GDPR) through use of the services and our legitimate interest in providing innovative IT demonstrations (Art. 6(1)(f) GDPR).'
        },
        retention: {
          title: 'Data Retention',
          text: 'Chat histories and search queries are stored for the duration of your use of the services. You can delete your data at any time. When your user account is deleted, all associated data is removed.'
        },
        rights: {
          title: 'Your Rights Regarding AI Processing',
          text: 'You have the right not to be subject to a decision based solely on automated processing (Art. 22 GDPR). Our AI systems do not make legally binding or significantly affecting decisions. For questions about AI processing, contact office@strali.solutions.'
        },
        noThirdParty: {
          title: 'No Third-Party AI',
          text: 'Unlike many cloud AI services, we do not transmit data to external AI providers. Your conversations and search queries do not leave our infrastructure.'
        }
      },
      cloudflare: {
        title: 'Privacy Policy – Cloudflare',
        intro: 'This website uses "Cloudflare Tunnel", a service provided by Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA.',
        processor: 'Cloudflare acts as a data processor within the meaning of Article 28 GDPR and processes personal data solely on behalf of and in accordance with the instructions of the website operator. The processed data includes, in particular, IP addresses, technical connection data, HTTP request metadata, and security and log data.',
        purpose: 'The processing is carried out for the purpose of ensuring the secure, stable, and efficient operation of this website, in particular for protection against attacks, abuse prevention, and maintaining service availability.',
        legal: 'The legal basis for the processing is Article 6(1)(f) GDPR (legitimate interest in ensuring security, stability, and protection against misuse).',
        transfer: 'Cloudflare may process personal data in third countries, in particular the United States. To ensure an adequate level of data protection, Cloudflare has implemented appropriate safeguards pursuant to Article 46 GDPR, including the use of EU Standard Contractual Clauses (SCCs). Where applicable, Cloudflare may also rely on the EU-US Data Privacy Framework.',
        dpa: 'A Data Processing Addendum (DPA) in accordance with Article 28 GDPR has been concluded with Cloudflare, governing the processing of personal data in compliance with data protection law.',
        moreInfo: 'Further information on data processing by Cloudflare can be found at:',
        privacyLink: 'https://www.cloudflare.com/privacypolicy/',
        dpaLink: 'https://www.cloudflare.com/cloudflare-customer-dpa/'
      },
      rights: {
        title: 'Your Rights',
        text: 'You have the right to information, correction, deletion and restriction of the processing of your personal data at any time, as well as the right to data portability. If you have questions about the processing of your data or wish to exercise your rights, you can contact us at any time.'
      },
      contact: 'For questions about data protection, please contact us at:'
    },
    imprint: {
      title: 'Legal Notice',
      companyInfo: {
        title: 'Information according to §5 Austrian E-Commerce Act, §14 UGB',
        name: 'Strali Solutions e.U.',
        owner: 'Owner',
        ownerName: 'Ing. Michael Linder, MSc.',
        address: 'Nötsch 219',
        postalCode: '9611 Nötsch im Gailtal',
        country: 'Austria'
      },
      contact: {
        title: 'Contact',
        phone: 'Phone',
        email: 'Email'
      },
      details: {
        title: 'Company Details',
        registration: 'Company Registration Number',
        court: 'Commercial Register Court',
        courtValue: 'Regional Court Klagenfurt',
        vatId: 'VAT ID',
        businessPurpose: 'Business Purpose',
        businessPurposeValue: 'IT Services, IT Consulting, Software Development'
      },
      trade: {
        title: 'Trade License',
        license: 'Trade License',
        licenseValue: 'Services in automatic data processing and information technology',
        authority: 'Supervisory Authority',
        authorityValue: 'District Authority Villach-Land',
        regulation: 'Professional Regulations',
        regulationValue: 'Austrian Trade Regulation Act (Gewerbeordnung)',
        regulationLink: 'www.ris.bka.gv.at'
      },
      membership: {
        title: 'Chamber Membership',
        member: 'Member of the Austrian Economic Chamber Carinthia',
        profession: 'Professional Group UBIT (Business Consulting, Accounting and Information Technology)'
      },
      odr: {
        title: 'Online Dispute Resolution',
        text: 'Consumers have the option to submit complaints to the EU online dispute resolution platform:',
        note: 'We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.'
      },
      ai: {
        title: 'AI Systems and EU AI Act',
        intro: 'In accordance with Article 50 of Regulation (EU) 2024/1689 (EU AI Act), we inform you about the use of AI systems:',
        disclosure: {
          title: 'AI Interaction Notice',
          text: 'On our platforms, we operate multiple AI-powered services. When using these services, you are interacting with AI systems, not humans.'
        },
        platforms: {
          title: 'AI Platforms and Services',
          items: [
            { url: 'https://ai4u.strali.solutions', name: 'ai4u.strali.solutions', description: 'AI chat platform (OpenWebUI with local LLM models) for natural language interaction and RAG demonstrations' },
            { url: 'https://ai4u.strali.solutions/search', name: 'Semantic Search', description: 'AI-powered vector search for cross-document queries' },
            { url: 'https://n8n.strali.solutions', name: 'n8n.strali.solutions', description: 'Workflow automation platform with AI integration for visual RAG pipeline demonstrations' }
          ]
        },
        models: {
          title: 'AI Models Used',
          text: 'We use locally hosted Large Language Models (LLMs), including Mistral 7B, Llama 3 8B, and Phi-3 Mini, as well as embedding models (nomic-embed-text) for semantic search. These models run on our own infrastructure – no data is transmitted to external AI providers.'
        },
        purpose: {
          title: 'Purpose and Scope',
          text: 'The AI systems serve as demonstration platforms for RAG (Retrieval-Augmented Generation) architectures, semantic search, and workflow automation. They are classified as limited-risk AI systems under the EU AI Act.'
        },
        limitations: {
          title: 'Limitations and Liability',
          text: 'AI-generated responses and search results may be inaccurate, incomplete, or outdated. Use is at your own risk. For business-critical decisions, information should always be independently verified.'
        },
        operator: {
          title: 'Responsible Operator (Deployer)',
          text: 'Strali Solutions e.U. is responsible for the deployment of the AI systems in accordance with the EU AI Act. For questions or concerns, contact us at office@strali.solutions.'
        },
        compliance: {
          title: 'EU AI Act Compliance',
          text: 'We are committed to complying with the transparency obligations under Article 50 of the EU AI Act, particularly the clear labeling of AI interactions and informing users before the first interaction.'
        }
      },
      booking: {
        title: 'Booking Service (Microsoft Bookings)',
        text: 'We use Microsoft Bookings, a service provided by Microsoft Corporation, for appointment scheduling.',
        dataCollected: 'Data Collected',
        dataCollectedList: [
          'Name and contact details (email, optionally phone number)',
          'Selected appointment date and time',
          'Optional message/notes'
        ],
        processor: 'Data Processor',
        processorText: 'Microsoft Corporation, One Microsoft Way, Redmond, WA 98052, USA. Microsoft processes data on our behalf in accordance with Art. 28 GDPR.',
        transfer: 'Data Transfer',
        transferText: 'Data is processed on Microsoft servers. Microsoft is certified under the EU-U.S. Data Privacy Framework, ensuring an adequate level of data protection.',
        legal: 'Legal Basis',
        legalText: 'Processing is carried out for the performance of pre-contractual measures (Art. 6(1)(b) GDPR) or based on your consent (Art. 6(1)(a) GDPR).',
        retention: 'Data Retention',
        retentionText: 'Your booking data will be deleted after the appointment is conducted or in case of no-show, unless legal retention obligations apply.',
        terms: 'Terms',
        termsList: [
          'The free IT assessment is completely free and non-binding',
          'Please cancel in advance if you are unable to attend'
        ],
        microsoftPrivacy: 'Microsoft Privacy Statement',
        microsoftPrivacyLink: 'https://privacy.microsoft.com/en-us/privacystatement'
      },
      privacy: {
        title: 'Privacy Policy',
        intro: 'The protection of your personal data is of particular concern to us.',
        dataCollection: 'Data Collection',
        dataCollectionText: 'The use of our website is generally possible without providing personal data. Insofar as personal data is collected, this is done on a voluntary basis.',
        cookies: 'Cookies',
        cookiesText: 'Our website uses cookies. Cookies are text files that are stored in the internet browser or by the internet browser on the user\'s computer system. You can adjust your cookie settings at any time via our cookie banner.',
        rights: 'Your Rights',
        rightsText: 'You have the right to information, correction, deletion and restriction of the processing of your personal data at any time, as well as the right to data portability.',
        contact: 'For questions about data protection, please contact us at:'
      },
      disclaimer: {
        title: 'Disclaimer',
        content: {
          title: '1. Content of the Online Offer',
          text: 'The author assumes no liability for the timeliness, correctness, completeness or quality of the information provided. Liability claims against the author relating to material or immaterial damage caused by the use or non-use of the information provided or by the use of incorrect and incomplete information are fundamentally excluded.'
        },
        links: {
          title: '2. References and Links',
          text: 'In the case of direct or indirect references to external websites ("hyperlinks") that lie outside the author\'s area of responsibility, a liability obligation would only come into force if the author had knowledge of the content and it would be technically possible and reasonable for them to prevent use in the case of illegal content.'
        },
        copyright: {
          title: '3. Copyright and Trademark Law',
          text: 'The author endeavors to observe the copyrights of the images, graphics, sound documents, video sequences and texts used in all publications. All brand names and trademarks mentioned within the website and possibly protected by third parties are subject without restriction to the provisions of the applicable trademark law and the ownership rights of the respective registered owners.'
        }
      }
    },
    backToTop: {
      ariaLabel: 'Scroll to top'
    },
    cookies: {
      title: 'Cookie Settings',
      description: 'We use cookies to provide you with the best possible experience on our website. You can choose which cookies you want to allow.',
      showDetails: 'Show details',
      hideDetails: 'Hide details',
      acceptAll: 'Accept all',
      essentialOnly: 'Essential only',
      saveSettings: 'Save Settings',
      cancel: 'Cancel',
      alwaysActive: 'Always active',
      privacyLink: 'More information in our Imprint',
      essential: {
        title: 'Essential Cookies',
        description: 'These cookies are required for basic website functionality and cannot be disabled.'
      },
      analytics: {
        title: 'Analytics Cookies',
        description: 'Help us understand how visitors interact with the website.'
      }
    }
  }
};

export const LanguageProvider = ({ children }) => {
  // Initialize with browser language
  const [language, setLanguage] = useState(getBrowserLanguage());

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'de' ? 'en' : 'de');
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      toggleLanguage, 
      translations: translations[language],
      setLanguage // Export setLanguage in case you need direct language setting
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};