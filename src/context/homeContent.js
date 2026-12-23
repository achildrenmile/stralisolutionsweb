// Content for the homepage, the assessment page and shared UI (nav, footer, chat).
// Legal texts (privacy, imprint, cookies) stay in LanguageContext.jsx.

const DEMO_BASE = 'https://ai4u.strali.solutions';

export const homeContent = {
  de: {
    nav: {
      services: 'Leistungen',
      approach: 'Vorgehen',
      demos: 'Demos',
      about: 'Über mich',
      contact: 'Kontakt',
      assessment: 'Engpass-Check',
      menu: 'Menü'
    },
    hero: {
      eyebrow: 'IT-Architektur, Daten & KI',
      titleA: 'KI, die Ihr Unternehmen',
      titleB: 'wirklich kennt.',
      lead: 'Ich baue die Datenschicht, über die Ihr Firmenwissen sicher und nachprüfbar zu KI-Agents kommt. Unter Ihrer Kontrolle, mit dem Modell, das zur Aufgabe passt. Nicht KI um der KI willen, sondern dort, wo sie messbar etwas löst.',
      primary: 'Engpass-Check buchen',
      secondary: 'Live-Demos ansehen',
      proof: ['20+ Jahre Enterprise-IT', 'Seit 2017 selbstständig', 'Öffentliche Live-Demos'],
      flow: {
        scattered: 'Verstreutes Wissen',
        layer: 'Datenschicht',
        answer: 'Antwort mit Quelle',
        label: 'Animation: Verstreutes Firmenwissen fließt durch die Datenschicht und wird zu einer Antwort mit Quelle. Veraltetes oder nicht Freigegebenes prallt an der Schicht ab und kommt nicht durch.',
        pause: 'Animation anhalten',
        play: 'Animation fortsetzen',
        pauseShort: 'Pause',
        playShort: 'Weiter'
      }
    },
    problem: {
      label: 'Ausgangslage',
      title: 'Das Modell ist selten das Problem.',
      intro: 'Die meisten KI-Projekte scheitern nicht an der KI, sondern an dem, was darunter liegt.',
      items: [
        { title: 'Wissen ist verstreut', text: 'SharePoint, Netzlaufwerke, E-Mails, ERP und die Köpfe einzelner Mitarbeiter.' },
        { title: 'Niemand weiß, was gilt', text: 'Drei Versionen einer Preisliste, ein Handbuch von 2019, Ausnahmen, die nirgends stehen.' },
        { title: 'Antworten sind nicht prüfbar', text: 'Die KI klingt überzeugend, aber keiner kann sagen, woher die Antwort stammt.' },
        { title: 'Daten wandern unkontrolliert', text: 'Welche Daten an welchen Anbieter gehen, hat oft niemand bewusst entschieden.' }
      ],
      closing: 'Schnellerer Code löst davon nichts. Eine saubere Datenschicht schon.'
    },
    services: {
      label: 'Leistungen',
      title: 'Was ich für Sie mache',
      primary: {
        tag: 'Schwerpunkt',
        title: 'Datenschicht für KI-Agents',
        text: 'Damit Agents mit Ihrem Firmenwissen arbeiten, ohne zu raten: Ich bereite Ihre Quellen auf, binde sie kontrolliert an und mache Antworten überprüfbar. Ihre Daten bleiben unter Ihrer Kontrolle, das Modell bleibt wechselbar.',
        text2: 'Am Anfang steht das Datenmodell: Was ist ein Kunde, ein Vertrag, ein gültiger Preis, und wie hängt das zusammen? Ein Modell kann nur so gut antworten wie die Daten, die es bekommt.',
        points: [
          'Datenmodell gemeinsam mit Ihrem Fachbereich',
          'RAG, Agentic RAG und Knowledge Graphs',
          'MCP-Server oder Code-on-Demand statt Tool-Wildwuchs',
          'Berechtigungen durchgereicht, jede Abfrage protokolliert',
          'Prüffragen und Regressionstests mit Ihren Fachleuten',
          'Lokale Modelle für Sensibles, Frontier-Modelle, wo es passt'
        ]
      },
      diagram: {
        caption: 'Wo ich ansetze',
        sources: 'Ihre Quellen',
        sourceGroups: [
          { label: 'Strukturiert', items: ['Datenbanken', 'ERP', 'CRM'] },
          { label: 'Dokumente', items: ['DMS', 'Intranet', 'Fileshares'] },
          { label: 'Austausch', items: ['E-Mail', 'Tickets', 'Chat'] }
        ],
        layer: 'Datenschicht',
        layerNote: 'gehört Ihnen',
        layerModel: 'Datenmodell',
        layerItems: ['Berechtigungen', 'Herkunft', 'Aktualität', 'Prüfung'],
        models: 'Modell',
        modelsNote: 'austauschbar, vor jedem Wechsel getestet',
        modelItems: ['Copilot', 'Gemini', 'Claude', 'lokal'],
        output: 'Antwort mit Quelle'
      },
      security: {
        title: 'KI-Agents sicher betreiben',
        intro: 'Eine gute Demo ist noch kein sicherer Betrieb. Gerade bei Verträgen und anderen vertraulichen Daten zählt, was rund um das Modell passiert.',
        points: [
          { lead: 'Berechtigungen bei den Daten.', text: 'Wer was sehen darf, entscheidet nie das Modell. Gefiltert wird an der Datenquelle, bevor etwas das Modell erreicht.' },
          { lead: 'Schutz vor Manipulation.', text: 'Ein Modell kann sich nicht verlässlich selbst schützen. Deshalb prüft eine eigene Schicht Eingaben und Antworten, zum Beispiel Model Armor auf Google Cloud.' },
          { lead: 'Nachvollziehbarkeit.', text: 'Sie sehen, wer was gefragt hat und welche Quellen verwendet wurden.' },
          { lead: 'Evaluation mit Golden Questions.', text: 'Ihr Fachbereich legt Fragen mit geprüften Antworten fest. Sie laufen bei jeder Änderung, auch wenn ein Modell abgeschaltet oder ersetzt wird.' }
        ],
        closing: 'Dazu Architektur-Reviews und Begleitung externer Pentests.'
      },
      items: [
        {
          title: 'Agentic AI & Automatisierung',
          text: 'Agents, die echte Arbeit erledigen, mit klaren Grenzen: welche Werkzeuge, welche Rechte, wo ein Mensch freigibt. Das passende Modell für die Aufgabe, vom kleinen lokalen Modell bis zum Frontier-Modell.',
          tags: ['Agents', 'Workflows', 'LLM · SLM · MoE', 'Evals']
        },
        {
          title: 'Microsoft 365, Copilot & Google Gemini',
          text: 'KI in der Plattform, die Sie schon haben: SharePoint, Teams und Copilot Studio oder Gemini Enterprise, Vertex AI und BigQuery. Mit sauberer Datenbasis und Berechtigungen statt Lizenz-Aktionismus.',
          tags: ['Microsoft 365', 'Copilot', 'Gemini', 'Vertex AI']
        },
        {
          title: 'Engpass-Analyse',
          text: 'Bevor gebaut wird: Wo verlieren Sie wirklich Zeit? Ich folge der Arbeit, mache Such- und Wartezeiten sowie Nacharbeit sichtbar, und wir wählen ein Problem mit messbarem Ziel.',
          tags: ['Prozesse', 'Messung', 'Priorisierung']
        },
        {
          title: 'Architektur & Software Engineering',
          text: '.NET/C#, Python, Plattform-Engineering und GitOps. KI-gestützte Entwicklung im Software-Factory-Stil, aber mit Tests, Reviews und nachvollziehbar dokumentierten Architekturentscheidungen.',
          tags: ['.NET', 'Python', 'GitOps', 'ADR']
        },
        {
          title: 'Projektleitung & Mentoring',
          text: 'Ich leite Projekte und begleite Teams beim Umstieg auf KI-gestützte Arbeit: Anforderungen und Spezifikationen schärfen, Agents sinnvoll einsetzen, Ergebnisse prüfen. Damit das Wissen bei Ihnen bleibt, nicht bei mir.',
          tags: ['Projektleitung', 'Mentoring', 'Team-Enablement']
        }
      ]
    },
    approach: {
      label: 'Vorgehen',
      title: 'Klein anfangen. Messen. Dann ausrollen.',
      intro: 'Kein Projekt, das erst nach einem Jahr zeigt, ob es etwas bringt.',
      steps: [
        { title: 'Engpass-Check', text: '30 Minuten, kostenlos. Welches Symptom spüren Sie, was kostet es, wie dringend ist es?' },
        { title: 'Analyse', text: 'Ich schaue mir die Arbeit an, nicht nur die Systeme: wo gesucht, gewartet und doppelt gemacht wird. Ergebnis ist ein Problem mit messbarem Ziel.' },
        { title: 'Umsetzung', text: 'Ein kleiner Schnitt mit echten Daten, auf Ihrer Infrastruktur oder in Ihrem Tenant. Modell und Werkzeuge passend zur Aufgabe.' },
        { title: 'Validierung', text: 'Prüffragen mit Ihren Fachleuten, Messung vorher und nachher. Ausgerollt wird, was nachweisbar funktioniert.' }
      ],
      engagementTitle: 'Formen der Zusammenarbeit',
      engagement: [
        { title: 'Festpreis-Pakete', text: 'Für klar umrissene Aufgaben wie Engpass-Analyse, Architektur-Review oder einen ersten Umsetzungsschritt. Sie wissen vorher, was es kostet.' },
        { title: 'Zeit & Aufwand', text: 'Für laufende Begleitung, Projektleitung oder wenn sich der Umfang erst zeigt. Abgerechnet wird der tatsächliche Aufwand, nachvollziehbar dokumentiert.' },
        { title: 'Direkt oder über Rahmenverträge', text: 'Direkt beauftragt oder über bestehende Rahmenverträge und Personaldienstleister, wie es in größeren Unternehmen üblich ist.' },
        { title: 'Übergabe inklusive', text: 'Entscheidungen in Architecture Decision Records, Code und Daten gehören Ihnen. Ihr Team kann jederzeit übernehmen.' }
      ],
      terms: 'Konditionen richten sich nach Umfang und werden im Gespräch vereinbart.'
    },
    practice: {
      label: 'Aus der Praxis',
      title: 'KI-Apps sicher in den Alltag bringen',
      client: 'Industrieunternehmen, international tätig',
      parts: [
        { title: 'Ausgangslage', text: 'Mitarbeiter bauten mit KI eigene kleine Anwendungen und Report-Seiten. Die liefen nur lokal auf dem jeweiligen Rechner. Andere kamen nicht ran, und niemand hatte den Überblick, was wo läuft.' },
        { title: 'Vorgehen', text: 'Workshops zum sinnvollen Einsatz von KI und dazu, wie Apps, die per Spezifikation mit KI entstehen, sicher in Betrieb gehen.' }
      ],
      resultTitle: 'Ergebnis',
      results: [
        'Report-Seiten laufen als HTML in SharePoint, sichtbar nur für freigegebene AD-Berechtigungsgruppen.',
        'Ein klarer Weg von der KI-generierten App bis live: Entwicklung, Test, Produktion.',
        'Kein eigener Server, keine neue Plattform.'
      ]
    },
    principles: {
      label: 'Grundsätze',
      title: 'Woran Sie mich messen können',
      items: [
        { title: 'Ihr Firmenwissen bleibt Ihres.', text: 'Struktur, Berechtigungen und der Maßstab für richtige Antworten gehören Ihnen und laufen unter Ihrer Kontrolle. Das Modell lässt sich wechseln. Ob danach noch alles stimmt, zeigen die Prüffragen.' },
        { title: 'Keine KI um der KI willen.', text: 'Wenn ein Excel, ein Skript oder eine Prozessänderung reicht, sage ich Ihnen das.' },
        { title: 'Prüfbar statt plausibel.', text: 'Jede Antwort mit Quelle, jede Änderung gegen Tests. Was sich nicht prüfen lässt, wird nicht automatisiert.' },
        { title: 'Sicherheit in der Datenschicht.', text: 'Zugriffe werden gefiltert, bevor etwas beim Modell ankommt, nicht per Prompt erbeten.' }
      ]
    },
    demos: {
      label: 'Demos',
      title: 'Selbst ausprobieren',
      intro: 'Meine Referenzarchitektur für RAG läuft öffentlich. Alle Komponenten sind Open Source und laufen auch auf Ihrer eigenen Hardware.',
      items: [
        { title: 'Architektur', text: 'Wie die Bausteine zusammenspielen, von der Datenaufnahme bis zur Antwort.', url: `${DEMO_BASE}/showcase`, cta: 'Architektur ansehen' },
        { title: 'Knowledge Graph RAG', text: 'Antworten, die Zusammenhänge zwischen Dokumenten, Personen und Themen nutzen.', url: `${DEMO_BASE}/graph-rag`, cta: 'Graph RAG testen' },
        { title: 'Semantische Suche', text: 'Hybride Suche, die Bedeutung versteht, statt nur Wörter zu vergleichen.', url: `${DEMO_BASE}/search`, cta: 'Suche testen' }
      ],
      request: {
        badge: 'auf Anfrage',
        title: 'Vollständige Chat-Demo',
        text: 'Für die Demo mit KI-Chat richte ich Ihnen gern einen Zugang ein.',
        cta: 'Zugang anfragen'
      },
      stackTitle: 'Unter der Haube',
      stack: ['Elasticsearch 9', 'Neo4j', 'Ollama', 'OpenWebUI', 'n8n', 'MCP', 'Hybrid Search', 'Knowledge Graph']
    },
    about: {
      label: 'Über mich',
      title: 'Beraten, umsetzen, Teams befähigen.',
      paragraphs: [
        'Ich bin Michael Linder. Seit über 20 Jahren entwerfe und verantworte ich Enterprise-Lösungen, von .NET und SharePoint über Plattform-Engineering bis zu RAG-Systemen und KI-Agents. Als Architekt, Projektleiter und Mentor, in Branchen von der Halbleiterindustrie über den öffentlichen Sektor bis zum Handel.',
        'Heute entsteht vieles mit KI-Agents. Meine Arbeit ist dabei weniger Tippen als Entscheiden: was gebaut wird, wie es zusammenpasst und ob es wirklich stimmt. Genau das gebe ich auch an Teams weiter.',
        'Bei Strali Solutions arbeiten Sie direkt mit mir. Keine Übergaben zwischen Vertrieb, Beratung und Umsetzung, kurze Wege, klare Verantwortung. Was ich umsetze, ist dokumentiert und gehört Ihnen, damit Ihr Team es selbst weiterführen kann.'
      ],
      facts: [
        { k: 'Sitz', v: 'Nötsch im Gailtal, Kärnten' },
        { k: 'Selbstständig seit', v: '2017' },
        { k: 'Arbeitsweise', v: 'Vor Ort in Kärnten, sonst remote' },
        { k: 'Sprachen', v: 'Deutsch, Englisch' }
      ],
      workTitle: 'Woran ich arbeite',
      workText: 'Laufend an Lösungen für Kunden, eigenen Werkzeugen und Open-Source-Projekten. Das meiste davon unterliegt Geheimhaltung, den Rest erzähle ich Ihnen gern im persönlichen Gespräch. Wie ich über KI, Daten und Architektur denke, schreibe ich auf rednil.at.',
      blog: 'Artikel auf rednil.at',
      blogUrl: 'https://rednil.at',
      github: 'GitHub',
      linkedin: 'LinkedIn-Profil',
      photoAlt: 'Michael Linder'
    },
    blog: {
      label: 'Blog',
      title: 'Aktuell auf rednil.at',
      intro: 'Was ich gerade ausprobiere und wie ich darüber denke. Ohne Verkaufston.',
      read: 'Weiterlesen',
      all: 'Alle Artikel',
      allUrl: 'https://rednil.at/blog/',
      locale: 'de-AT'
    },
    contact: {
      label: 'Kontakt',
      title: 'Reden wir über Ihren Engpass.',
      intro: 'Am schnellsten geht es mit einem Termin. Sie können mir aber auch einfach schreiben oder anrufen.',
      bookingTitle: 'Engpass-Check buchen',
      bookingDescription: '30 Minuten, kostenlos und unverbindlich, online oder vor Ort.',
      bookingButton: 'Termin wählen',
      orContactForm: 'Oder direkt schreiben',
      name: 'Name',
      message: 'Nachricht',
      send: 'Nachricht senden',
      copied: 'E-Mail-Adresse kopiert',
      copy: 'E-Mail-Adresse kopieren',
      mailClientNote: 'Öffnet Ihr E-Mail-Programm.',
      address: 'Nötsch 219, 9611 Nötsch im Gailtal'
    },
    footer: {
      tagline: 'Firmenwissen, verlässlich für KI. Prüfbar statt plausibel.',
      blog: 'Blog',
      rights: 'Alle Rechte vorbehalten.',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
      cookieSettings: 'Cookie-Einstellungen'
    },
    assessment: {
      label: 'Kostenlos · 30 Minuten',
      title: 'Engpass-Check',
      subtitle: 'In 30 Minuten finden wir heraus, wo in Ihrem Unternehmen Zeit und Geld verloren gehen, und ob KI dafür überhaupt die richtige Antwort ist.',
      bookNow: 'Termin wählen',
      whatYouGet: 'Was Sie bekommen',
      benefits: [
        'Ein gemeinsamer Blick auf Ihre Abläufe: wo gesucht, gewartet oder doppelt gearbeitet wird',
        'Eine ehrliche Einschätzung, was KI lösen kann, was nicht und was einfacher geht',
        'Den wichtigsten Engpass mit grober Schätzung, was er Sie kostet',
        'Einen konkreten nächsten Schritt, den Sie sofort angehen können',
        'Ein Gespräch direkt mit dem, der auch umsetzt'
      ],
      howItWorks: 'Ablauf',
      steps: [
        'Sie wählen einen Termin im Kalender.',
        'Sie bekommen eine Bestätigung per E-Mail.',
        'Im Gespräch, online oder vor Ort, gehen wir gemeinsam durch, wo es hakt.',
        'Sie bekommen eine klare Einschätzung und einen konkreten nächsten Schritt.'
      ],
      duration: 'Dauer',
      durationValue: 'ca. 30 Minuten',
      price: 'Kosten',
      priceValue: 'Kostenlos & unverbindlich',
      location: 'Ort',
      locationValue: 'Online oder vor Ort in Kärnten',
      expert: 'Gesprächspartner',
      expertValue: 'Michael Linder',
      credibility: 'Michael Linder, Ing., MSc. Senior Solutions Architect mit über 20 Jahren Erfahrung in Enterprise-Umgebungen, von der Halbleiterindustrie über den öffentlichen Sektor bis zum Handel. Ich setze KI dort ein, wo sie messbar etwas löst, und lasse sie dort weg, wo sie es nicht tut.',
      ctaTitle: 'Wo verlieren Sie Zeit?',
      ctaSubtitle: 'Buchen Sie den Engpass-Check. Wenn KI nicht die Lösung ist, erfahren Sie auch das.',
      redirectNote: 'Sie werden zu Microsoft Bookings weitergeleitet.'
    }
  },

  en: {
    nav: {
      services: 'Services',
      approach: 'Approach',
      demos: 'Demos',
      about: 'About',
      contact: 'Contact',
      assessment: 'Bottleneck Check',
      menu: 'Menu'
    },
    hero: {
      eyebrow: 'IT architecture, data & AI',
      titleA: 'AI that actually knows',
      titleB: 'your business.',
      lead: 'I build the data layer that gets your company knowledge to AI agents securely and verifiably. Under your control, with the model that fits the task. Not AI for the sake of AI, but where it measurably solves something.',
      primary: 'Book a Bottleneck Check',
      secondary: 'See the live demos',
      proof: ['20+ years of enterprise IT', 'Independent since 2017', 'Public live demos'],
      flow: {
        scattered: 'Scattered knowledge',
        layer: 'Data layer',
        answer: 'Answer with source',
        label: 'Animation: scattered company knowledge flows through the data layer and becomes an answer with a source. Outdated or unapproved content bounces off the layer and does not get through.',
        pause: 'Pause animation',
        play: 'Resume animation',
        pauseShort: 'Pause',
        playShort: 'Play'
      }
    },
    problem: {
      label: 'The situation',
      title: 'The model is rarely the problem.',
      intro: 'Most AI projects don’t fail because of the AI. They fail because of what sits underneath.',
      items: [
        { title: 'Knowledge is scattered', text: 'SharePoint, file shares, email, ERP and the heads of a few key people.' },
        { title: 'Nobody knows what’s current', text: 'Three versions of a price list, a manual from 2019, exceptions that aren’t written down anywhere.' },
        { title: 'Answers can’t be verified', text: 'The AI sounds convincing, but nobody can say where the answer came from.' },
        { title: 'Data leaves without a decision', text: 'Often nobody consciously decided which data goes to which provider.' }
      ],
      closing: 'Writing code faster fixes none of this. A clean data layer does.'
    },
    services: {
      label: 'Services',
      title: 'What I do for you',
      primary: {
        tag: 'Core focus',
        title: 'Data layer for AI agents',
        text: 'So agents work with your company knowledge instead of guessing: I prepare your sources, connect them in a controlled way and make answers verifiable. Your data stays under your control, the model can be changed.',
        text2: 'It starts with the data model: what is a customer, a contract, a valid price, and how do they relate? A model can only answer as well as the data it is given.',
        points: [
          'Data model built with your domain experts',
          'RAG, agentic RAG and knowledge graphs',
          'MCP servers or code on demand instead of tool sprawl',
          'Permissions passed through, every query logged',
          'Test questions and regression tests with your domain experts',
          'Local models for sensitive data, frontier models where they fit'
        ]
      },
      diagram: {
        caption: 'Where I come in',
        sources: 'Your sources',
        sourceGroups: [
          { label: 'Structured', items: ['Databases', 'ERP', 'CRM'] },
          { label: 'Documents', items: ['DMS', 'Intranet', 'File shares'] },
          { label: 'Messaging', items: ['Email', 'Tickets', 'Chat'] }
        ],
        layer: 'Data layer',
        layerNote: 'owned by you',
        layerModel: 'Data model',
        layerItems: ['Permissions', 'Provenance', 'Freshness', 'Validation'],
        models: 'Model',
        modelsNote: 'changeable, tested before every switch',
        modelItems: ['Copilot', 'Gemini', 'Claude', 'local'],
        output: 'Answer with source'
      },
      security: {
        title: 'Running AI agents securely',
        intro: 'A good demo is not yet a secure operation. With contracts and other confidential data, what matters is what happens around the model.',
        points: [
          { lead: 'Permissions stay with the data.', text: 'The model never decides who may see what. Filtering happens at the data source, before anything reaches the model.' },
          { lead: 'Protection against manipulation.', text: 'A model cannot reliably protect itself. A separate layer therefore checks inputs and answers, for example Model Armor on Google Cloud.' },
          { lead: 'Traceability.', text: 'You can see who asked what and which sources were used.' },
          { lead: 'Evaluation with golden questions.', text: 'Your domain experts define questions with verified answers. They run on every change, including when a model is retired or replaced.' }
        ],
        closing: 'Plus architecture reviews and support for external pentests.'
      },
      items: [
        {
          title: 'Agentic AI & automation',
          text: 'Agents that do real work, with clear limits: which tools, which permissions, where a human signs off. The right model for the task, from a small local model to a frontier model.',
          tags: ['Agents', 'Workflows', 'LLM · SLM · MoE', 'Evals']
        },
        {
          title: 'Microsoft 365, Copilot & Google Gemini',
          text: 'AI in the platform you already have: SharePoint, Teams and Copilot Studio, or Gemini Enterprise, Vertex AI and BigQuery. With a clean data foundation and permissions instead of buying licences and hoping.',
          tags: ['Microsoft 365', 'Copilot', 'Gemini', 'Vertex AI']
        },
        {
          title: 'Bottleneck analysis',
          text: 'Before anything gets built: where do you really lose time? I follow the work, make searching, waiting and rework visible, and we pick one problem with a measurable goal.',
          tags: ['Processes', 'Measurement', 'Prioritisation']
        },
        {
          title: 'Architecture & software engineering',
          text: '.NET/C#, Python, platform engineering and GitOps. AI-assisted development in a software-factory style, but with tests, reviews and documented architecture decisions.',
          tags: ['.NET', 'Python', 'GitOps', 'ADR']
        },
        {
          title: 'Project leadership & mentoring',
          text: 'I lead projects and help teams move to AI-assisted work: sharpening requirements and specifications, using agents where they make sense, checking the results. So the knowledge stays with you, not with me.',
          tags: ['Project lead', 'Mentoring', 'Team enablement']
        }
      ]
    },
    approach: {
      label: 'Approach',
      title: 'Start small. Measure. Then roll out.',
      intro: 'No project that takes a year before you find out whether it helps.',
      steps: [
        { title: 'Bottleneck Check', text: '30 minutes, free. What symptom do you feel, what does it cost, how urgent is it?' },
        { title: 'Analysis', text: 'I look at the work, not just the systems: where people search, wait and do things twice. The result is one problem with a measurable goal.' },
        { title: 'Build', text: 'A small slice with real data, on your infrastructure or in your tenant. Model and tools chosen for the task.' },
        { title: 'Validation', text: 'Test questions with your experts, measured before and after. What gets rolled out is what demonstrably works.' }
      ],
      engagementTitle: 'Ways to work together',
      engagement: [
        { title: 'Fixed-price packages', text: 'For clearly scoped work such as a bottleneck analysis, an architecture review or a first delivery step. You know the cost up front.' },
        { title: 'Time & materials', text: 'For ongoing support, project leadership or when the scope only becomes clear along the way. Billed on actual effort, documented transparently.' },
        { title: 'Direct or via framework agreements', text: 'Engaged directly or through existing framework agreements and staffing partners, as is common in larger organisations.' },
        { title: 'Handover included', text: 'Decisions recorded as architecture decision records, code and data belong to you. Your team can take over at any time.' }
      ],
      terms: 'Terms depend on scope and are agreed in conversation.'
    },
    practice: {
      label: 'From practice',
      title: 'Bringing AI-built apps safely into daily use',
      client: 'Industrial company, international',
      parts: [
        { title: 'Situation', text: 'Employees were building small apps and report pages with AI. They only ran locally on individual machines. Colleagues could not use them, and nobody had an overview of what was running where.' },
        { title: 'Approach', text: 'Workshops on where AI makes sense and on how apps generated from a specification go live safely.' }
      ],
      resultTitle: 'Result',
      results: [
        'Report pages run as HTML in SharePoint, visible only to the approved AD permission groups.',
        'A clear path from AI-generated app to production: dev, staging, prod.',
        'No extra server, no new platform.'
      ]
    },
    principles: {
      label: 'Principles',
      title: 'What you can hold me to',
      items: [
        { title: 'Your company knowledge stays yours.', text: 'Structure, permissions and the standard for a correct answer belong to you and run under your control. The model can be changed. Whether everything is still right afterwards, the test questions show.' },
        { title: 'No AI for the sake of AI.', text: 'If a spreadsheet, a script or a process change is enough, I’ll tell you.' },
        { title: 'Verifiable, not just plausible.', text: 'Every answer with a source, every change against tests. What can’t be verified doesn’t get automated.' },
        { title: 'Security lives in the data layer.', text: 'Access is filtered before anything reaches the model, not requested politely in a prompt.' }
      ]
    },
    demos: {
      label: 'Demos',
      title: 'Try it yourself',
      intro: 'My RAG reference architecture runs in public. Every component is open source and runs on your own hardware too.',
      items: [
        { title: 'Architecture', text: 'How the building blocks fit together, from ingestion to answer.', url: `${DEMO_BASE}/showcase`, cta: 'View architecture' },
        { title: 'Knowledge Graph RAG', text: 'Answers that use the relationships between documents, people and topics.', url: `${DEMO_BASE}/graph-rag`, cta: 'Try Graph RAG' },
        { title: 'Semantic search', text: 'Hybrid search that understands meaning instead of just matching words.', url: `${DEMO_BASE}/search`, cta: 'Try search' }
      ],
      request: {
        badge: 'on request',
        title: 'Full chat demo',
        text: 'For the demo with AI chat, I’m happy to set up an account for you.',
        cta: 'Request access'
      },
      stackTitle: 'Under the hood',
      stack: ['Elasticsearch 9', 'Neo4j', 'Ollama', 'OpenWebUI', 'n8n', 'MCP', 'Hybrid search', 'Knowledge graph']
    },
    about: {
      label: 'About',
      title: 'Advise, deliver, enable teams.',
      paragraphs: [
        'I’m Michael Linder. For more than 20 years I’ve been designing and taking responsibility for enterprise solutions, from .NET and SharePoint through platform engineering to RAG systems and AI agents. As architect, project lead and mentor, across industries from semiconductors and the public sector to retail.',
        'Today a lot gets built with AI agents. My work is less typing and more deciding: what gets built, how it fits together and whether it is actually right. That is also what I pass on to teams.',
        'At Strali Solutions you work directly with me. No hand-offs between sales, consulting and delivery, short paths, clear responsibility. What I deliver is documented and belongs to you, so your team can carry it forward.'
      ],
      facts: [
        { k: 'Based in', v: 'Nötsch im Gailtal, Carinthia' },
        { k: 'Independent since', v: '2017' },
        { k: 'Working mode', v: 'On site in Carinthia, otherwise remote' },
        { k: 'Languages', v: 'German, English' }
      ],
      workTitle: 'What I work on',
      workText: 'Continuously on solutions for clients, my own tools and open-source projects. Most of it is confidential, and I’m happy to tell you about the rest in person. How I think about AI, data and architecture, I write up on rednil.at.',
      blog: 'Articles on rednil.at',
      blogUrl: 'https://rednil.at/en',
      github: 'GitHub',
      linkedin: 'LinkedIn profile',
      photoAlt: 'Michael Linder'
    },
    blog: {
      label: 'Blog',
      title: 'Latest on rednil.at',
      intro: 'What I’m trying out right now and how I think about it. No sales pitch.',
      read: 'Read article',
      all: 'All articles',
      allUrl: 'https://rednil.at/en/blog/',
      locale: 'en-GB'
    },
    contact: {
      label: 'Contact',
      title: 'Let’s talk about your bottleneck.',
      intro: 'The fastest way is to book a slot. You can also just write or call.',
      bookingTitle: 'Book a Bottleneck Check',
      bookingDescription: '30 minutes, free and without obligation, online or on site.',
      bookingButton: 'Pick a time',
      orContactForm: 'Or write directly',
      name: 'Name',
      message: 'Message',
      send: 'Send message',
      copied: 'Email address copied',
      copy: 'Copy email address',
      mailClientNote: 'Opens your email client.',
      address: 'Nötsch 219, 9611 Nötsch im Gailtal, Austria'
    },
    footer: {
      tagline: 'Company knowledge, made reliable for AI. Verifiable, not just plausible.',
      blog: 'Blog',
      rights: 'All rights reserved.',
      imprint: 'Imprint',
      privacy: 'Privacy Policy',
      cookieSettings: 'Cookie Settings'
    },
    assessment: {
      label: 'Free · 30 minutes',
      title: 'Bottleneck Check',
      subtitle: 'In 30 minutes we find out where your business is losing time and money, and whether AI is even the right answer.',
      bookNow: 'Pick a time',
      whatYouGet: 'What you get',
      benefits: [
        'A shared look at your workflows: where people search, wait or do things twice',
        'An honest assessment of what AI can solve, what it can’t, and what is simpler',
        'Your most important bottleneck with a rough estimate of what it costs you',
        'A concrete next step you can take right away',
        'A conversation directly with the person who also delivers'
      ],
      howItWorks: 'How it works',
      steps: [
        'You pick a slot in the calendar.',
        'You receive a confirmation by email.',
        'In the conversation, online or on site, we go through where things get stuck.',
        'You get a clear assessment and a concrete next step.'
      ],
      duration: 'Duration',
      durationValue: 'approx. 30 minutes',
      price: 'Cost',
      priceValue: 'Free & no obligation',
      location: 'Location',
      locationValue: 'Online or on site in Carinthia',
      expert: 'You talk to',
      expertValue: 'Michael Linder',
      credibility: 'Michael Linder, Ing., MSc. Senior solutions architect with more than 20 years of experience in enterprise environments, from semiconductors and the public sector to retail. I use AI where it measurably solves something and leave it out where it doesn’t.',
      ctaTitle: 'Where are you losing time?',
      ctaSubtitle: 'Book the Bottleneck Check. If AI isn’t the solution, you’ll hear that too.',
      redirectNote: 'You will be redirected to Microsoft Bookings.'
    }
  }
};
