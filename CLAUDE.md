# Strali Solutions Website

## Project Overview
Corporate website for Strali Solutions e.U., an IT consulting company based in Carinthia, Austria.

- **Owner:** Ing. Michael Linder
- **Location:** Nötsch 219, 9611 Nötsch im Gailtal
- **Website:** https://strali.solutions
- **Repository:** https://github.com/achildrenmile/stralisolutionsweb

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion (animations)
- React Router
- Dual language support (DE/EN)

## Relaunch (Dec 2026)

Full redesign and repositioning. Supersedes the "Dark Theme Redesign" notes below.

### Positioning
- Core message: "KI, die Ihr Unternehmen wirklich kennt." — the data layer between company knowledge and AI agents
- Written in first person ("ich"): clients work directly with Michael; avoid the label "One-Man-Show", stress documentation and client ownership instead
- Services: Datenschicht für KI-Agents (core), Agentic AI, Microsoft 365/Copilot & Google Gemini, Engpass-Analyse, Architektur & Software Engineering, Security-by-Design
- Free offer renamed from "KI-Potenzialcheck" to **"Engpass-Check"** (route `/assessment` and booking URL unchanged)

### Design system (`src/index.css`)
- Light theme: paper `--bg #f5f4ef`, ink `--ink #0f1218`, logo navy `--primary #1a237e` as the only accent
- Fonts: IBM Plex Sans + IBM Plex Mono, self-hosted via `@fontsource` (no Google Fonts request)
- Component classes: `.wrap`, `.eyebrow`, `.btn-solid`, `.btn-ink`, `.btn-line`, `.btn-on-ink`, `.panel`, `.tag`, `.field`
- Legacy classes (`card-dark`, `btn-primary`, `input-dark`, …) are restyled for the light theme and still used by legal pages
- No scroll-triggered fade-ins on content: everything is visible on first paint and in the prerendered HTML
- Logo mark unchanged; wordmark rendered in ink on the light background (`Logo` in `Header.jsx`)

### Structure
- Homepage sections: Hero (with data-layer diagram) → Problem → Services → Approach (`#vorgehen`) → Principles → Demos (`#ai-platforms`) → About (`#über-uns`, incl. note on confidential work + GitHub/LinkedIn) → Contact (`#kontakt`)
- Approach section also lists the engagement models (fixed-price packages, T&M, framework agreements, handover); no published rates and no delivery-time promises
- SEO: page meta only via Helmet (removed duplicates from index.html), hreflang only `de` + `x-default` (EN is a client-side toggle), Person schema for Michael with sameAs, no fake SearchAction, OG image 1200×630 in the new design
- server.js: `express.static` with `redirect: false` (prerendered routes answer 200 at /assessment etc. instead of 301 to a trailing slash); unknown routes return a real 404 with the prerendered 404.html
- Subpages carry full share meta (og:image size, twitter card); static robots meta removed from index.html (set per route)
- Chat widget removed (it only wrote to customer_queries.json in the container, no email notification)
- Blog teaser (`#blog`): latest 3 posts from rednil.at, fetched at build time by `scripts/fetch-blog.mjs` (DE + EN RSS) into `src/data/blog.json`; if the feed is unreachable the committed snapshot is kept
- The former references section (AZ time tracking) was removed from the homepage; the project stays on GitHub
- Homepage, assessment, nav, footer and chat texts live in `src/context/homeContent.js`; legal texts stay in `LanguageContext.jsx`
- Shared bits in `src/components/ui.jsx` (`SectionHead`, arrows)
- `main.jsx` now always uses `createRoot`: hydrating the pretty-printed, German-only prerendered HTML caused React errors #418/#423

## Recent Changes (Dec 2025)

### Dark Theme Redesign
- Implemented modern dark theme with CSS variables in `src/index.css`
- Colors: `--primary: #1a237e`, `--accent: #4f46e5`, `--bg-dark: #0a0a0f`
- Glassmorphism navigation with `nav-glass` class
- Dark cards with `card-dark` class and hover effects
- Gradient text effect with `gradient-text` class

### Updated Components
- **Header.jsx** - Dark nav with logo (white text on dark bg)
- **Hero.jsx** - Gradient text, animated scroll indicator
- **Services.jsx** - Dark cards with scroll-triggered animations
- **About.jsx** - Dark theme styling
- **Contact.jsx** - Dark input styling with `input-dark` class
- **Footer.jsx** - Dark theme
- **Impressum.jsx** - Dark card styling
- **ChatWidget.jsx** - Updated to use CSS variables (`--primary`, `--primary-light`)
- **LanguageSwitcher.jsx** - DE/EN toggle buttons

### Content Updates
- **Productivity Solutions** renamed to **"Microsoft 365 & Copilot: Productivity Redefined"**
  - Highlights: Teams, SharePoint, OneDrive, Planner, Power Platform
  - Microsoft Copilot AI-powered assistance features
- Translations updated in `src/context/LanguageContext.jsx`

## Deployment

### Production (Synology NAS)

The site runs on a Synology NAS via Docker with Cloudflare Tunnel.

```bash
# Deploy to production
./deploy-production.sh
```

**Requirements:**
- Copy `.env.production.example` to `.env.production` and configure
- SSH access to Synology configured

**Infrastructure:**
- **Host**: Synology NAS
- **Container**: `strali-website` on port 8080
- **Tunnel**: `cloudflared-strali` (Cloudflare Tunnel)
- **URL**: https://strali.solutions

**Related Services on same tunnel:**
- https://analytics.strali.solutions (Umami analytics)
- https://azdemo.strali.solutions (Arbeitszeit demo)

## Git Configuration
- **Repository:** https://github.com/achildrenmile/stralisolutionsweb
- **User:** achildrenmile

## Key Files
- `src/index.css` - Theme variables and custom classes
- `src/context/LanguageContext.jsx` - All translations (DE/EN)
- `src/components/` - All React components
- `deploy-production.sh` - Production deployment script

### IT Assessment Booking Page (Dec 2025)
- **New Page:** `/assessment` - Free IT Assessment booking landing page
- **Component:** `src/components/ITAssessment.jsx`
- **Features:**
  - Landing page with CTA button (opens Microsoft Bookings in new tab)
  - "What You Get" benefits list with checkmarks
  - "How It Works" 4-step process
  - Info cards: Duration (30 min), Cost (Free), Location (Online/On-site), Expert (Michael Linder)
  - Bottom CTA section
  - Dark theme styling with glassmorphism cards
  - Framer Motion animations
- **Navigation:**
  - Primary CTA button in Header (desktop & mobile)
  - Primary CTA in Hero section ("Kostenloses IT-Assessment" / "Free IT Assessment")
  - Secondary "Contact" button in Hero
- **Booking URL:** `https://outlook.office.com/book/ITAssessment1@strali.solutions/` (opens in new tab)
- **Translations:** Full DE/EN support in `LanguageContext.jsx`
- **Note:** Microsoft Bookings doesn't allow iframe embedding (X-Frame-Options), so we use external link

### Cookie Consent Banner (Dec 2025)
- **Component:** `src/components/CookieConsent.jsx`
- **Features:**
  - DSGVO/GDPR compliant cookie consent
  - Animated slide-up banner (Framer Motion)
  - "Accept all" and "Essential only" options
  - Expandable details showing cookie types
  - Saves preference to localStorage
  - Solid dark background (#12121a) with gradient overlay
  - z-index: 60 (above ChatWidget)
  - Full DE/EN translations
- **Cookie Types:**
  - Essential (always enabled)
  - Analytics (optional)
- **Storage:** `localStorage.cookie-consent` with JSON object containing preferences and timestamp
- **Reset:** Delete `cookie-consent` from localStorage to show banner again

### Lucide Icons Update (Dec 2025)
- Replaced emojis with professional Lucide React icons across the site
- **Services.jsx** icons:
  - IT Consulting: `Lightbulb`
  - Microsoft 365 & Copilot: `Cloud`
  - Digitalization: `TrendingUp`
  - Software Engineering: `Code`
  - System Architecture: `Blocks`
  - Project Management: `Users`
- **ITAssessment.jsx** icons:
  - Duration: `Clock`
  - Price: `Gift`
  - Location: `MapPin`
  - Expert: `User`
  - Checkmarks: `Check`
- Icon styling: `--accent` color, 40px (services) / 32px (assessment cards)

### Impressum/Legal Notice Update (Dec 2025)
- Full Austrian law compliance (§5 ECG, §14 UGB, DSGVO/GDPR)
- **Sections:**
  - Company info with full address and country
  - Contact details (phone, email)
  - Company details (Firmenbuchnummer, court, VAT ID, business purpose)
  - Trade license (Gewerbeberechtigung, supervisory authority BH Villach-Land)
  - Chamber membership (WKO Kärnten, Fachgruppe UBIT)
  - Online dispute resolution (EU ODR platform)
  - **Microsoft Bookings disclosure** (DSGVO-compliant):
    - Data collected, data processor, data transfer (EU-US DPF)
    - Legal basis (Art. 6 GDPR), retention period
    - Link to Microsoft Privacy Statement
  - Privacy policy (data collection, cookies, user rights)
  - Disclaimer (content, links, copyright)
- **IT Assessment page:** Redirect note below booking buttons
- Full DE/EN translations in `LanguageContext.jsx`

### SEO Implementation (Dec 2025)
- **index.html:**
  - Language set to `de`
  - Open Graph tags (Facebook/LinkedIn)
  - Twitter Card tags
  - Geo tags for local SEO
  - Keywords meta tag
- **Structured Data (JSON-LD):**
  - `LocalBusiness` schema with full company details
  - `ProfessionalService` schema for services
  - `Offer` schema for free IT Assessment
- **Page-specific SEO:**
  - Homepage: Full SEO with business schema
  - Impressum: noindex, DE/EN titles/descriptions
  - IT Assessment: DE/EN titles/descriptions, Offer schema
- **Files:**
  - `public/og-image.png` - Social sharing image (placeholder, 512x512)
  - Note: Create proper 1200x630px OG image for best results

### Hero Scroll Indicator (Dec 2025)
- Made down arrow clickable (was decorative only)
- Smooth scrolls to Services section (`#leistungen`)
- Added hover effect and cursor pointer
- Added aria-label for accessibility

### Sitemap & Robots (Dec 2025)
- **sitemap.xml:** Added `/assessment`, updated dates
- **robots.txt:** Fixed sitemap URL to `https://strali.solutions/sitemap.xml`

### 404 Page (Dec 2025)
- **Component:** `src/components/NotFound.jsx`
- Features:
  - Animated "404" with gradient text
  - DE/EN language support
  - "Go Back" button (browser history)
  - "Go Home" button (link to homepage)
  - SEO: noindex, nofollow
- Route: `<Route path="*" element={<NotFound />} />`

## Commands
```bash
# Local development
npm run dev

# Build
npm run build

# Deploy to production (Synology)
./deploy-production.sh

# Check container logs on Synology
ssh straliadmin@<SYNOLOGY_IP> '/usr/local/bin/docker logs strali-website'
```
