# TradeXP — Complete Application File Map (V6.0)

Welcome to TradeXP! This file map is written for any engineer opening this repository for the first time. It details exactly which files control each part of the application.

---

## 1. Public Application Entrypoints (Routes)

| Route / File | Purpose & Responsibilities | Key Dependencies |
| :--- | :--- | :--- |
| **`index.html`** | Public Homepage (Live Market Command Center, Hero, Real-time Charts, 3-Step Journey, CTAs). | `homepage.css`, `style.css`, `app.js`, `search.js`, `theme.js` |
| **`dashboard.html`** | **Approved Academy Dashboard (Reference 2)**. Student home base, horizontal 5-module roadmap, Quick Financial Tools, Trading Psychology, Recommended Videos, Continue Learning companion. | `academy-dashboard.css`, `dashboard.js`, `courses-db.js`, `lessons-db.js`, `auth.js`, `progress-sync.js` |
| **`lesson.html`** | Interactive Lesson Player (Learn, Watch, Practice, Quiz stages, ABC Ltd fractional ownership simulator). | `lesson.css`, `lesson-enrichment.css`, `lesson.js`, `lesson-enrichment.js`, `lessons-db.js` |
| **`assessment.html`** | End-of-Module Smart Assessment (MCQs, calculation challenges, score visualizer, certificates). | `assessment.css`, `assessment.js`, `courses-db.js`, `progress-sync.js` |
| **`research.html`** | Market Research Terminal & technical charts. | `research.css`, `research.js`, `api/chart-data.js` |
| **`paper-trading.html`** | Virtual Trading Simulator with ₹10,00,000 capital, order execution, portfolio ledger. | `paper-trading.css`, `paper-trading.js`, `auth.js` |
| **`hub.html`** | Free Learning Hub with source-verified video masterclasses. | `hub.css`, `hub.js`, `courses-db.js` |
| **`ai.html`** | Dedicated full-page AI Mentor conversational interface. | `ai.css`, `ai.js`, `api/ai-chat.js` |
| **`admin.html`** | Internal telemetry metrics & verification dashboard. | `admin.css`, `admin.js`, `api/admin-metrics.js` |
| **`login.html`** | Supabase Auth portal (Google OAuth & Email/Password modal). | `auth.css`, `auth.js`, `supabase-config.js` |
| **`signup.html`** | Auth portal (pre-selects sign-up tab). | `login.html`, `auth.js` |
| **`about.html`** | TradeXP vision, founders, faculty mentors, and student contributors. | `style.css`, `theme.js` |
| **`contact.html`** | Feedback and user support channels. | `style.css`, `api/feedback.js` |
| **`privacy.html`** | Legal privacy documentation. | `style.css` |
| **`terms.html`** | Terms of service. | `style.css` |
| **`risk-disclosure.html`** | SEBI & NISM compliance educational risk disclosure. | `style.css` |
| **`404.html`** | Custom 404 page for unmatched routes. | `style.css` |
| **`course-journey.html`** | **Legacy Redirect**: Client-side redirect to `/dashboard.html` (Vercel also 307-redirects). | None |

---

## 2. Source Code Architecture (`src/`)

| Path | Purpose |
| :--- | :--- |
| **`src/styles/tokens.css`** | **Single Source of Truth** for brand colors, gradients, font families, elevation shadows, border radii, spacing scales, and responsive breakpoints. |
| **`src/features/academy/progress-model.js`** | Course completion rules, module unlock criteria, and XP calculation formulas. |
| **`src/features/financial-tools/calculators.js`** | Pure mathematical engines for SIP, Lumpsum, SWP, and Risk-Reward planners. |
| **`src/utils/formatters.js`** | Indian currency formatting (`₹10,00,000`), percentages, XP tags, and streak counters. |

---

## 3. Core Feature Controllers & Services (Root JS)

| File | Feature Domain | Key Responsibilities |
| :--- | :--- | :--- |
| **`dashboard.js`** | Academy Dashboard | Renders horizontal module cards, lock states, module overview modal, missions, streak, and tool links. |
| **`lesson.js`** | Lesson Player | Manages 4-stage lesson progression (Learn → Watch → Practice → Quiz), simulators, and progress recording. |
| **`lesson-enrichment.js`** | Video Embeds | YouTube nocookie player integration, verified educational channel mappings. |
| **`assessment.js`** | Smart Assessments | Graders, randomized question pools, score animations, pass/fail gating (80% threshold). |
| **`courses-db.js`** | Curriculum Data | 6 Structured Courses (Beginner, Intermediate, Advanced) metadata, modules, and assessment definitions. |
| **`lessons-db.js`** | Lesson Data | 15 Interactive Lessons content, simulator configs, and quiz questions. |
| **`progress-sync.js`** | Cloud & Local Sync | Offline-first learning state engine; syncs between account-scoped `localStorage` and Supabase DB. |
| **`auth.js`** | Authentication | Centralized Auth Controller: Supabase Google OAuth, Email/Password, session reconciliation, and navbar sync. |
| **`supabase-config.js`**| Cloud Config | Dynamically fetches safe public credentials from `/api/auth-config` and creates Supabase client. |
| **`theme.js`** | Global Theme | Zero-flash theme switcher (Dark / Light) with system preference detection and `localStorage` persistence. |
| **`search.js`** | Smart Search | Global shortcut (`Cmd/Ctrl + K`) modal, fuzzy Hinglish-aware curriculum & markets index. |
| **`ai.js`** | AI Mentor | Chat widget controller, streaming responses, and contextual lesson assistance via `/api/ai-chat`. |

---

## 4. Serverless API Handlers (`api/`)

Deploys automatically as Vercel Serverless Functions:

| Endpoint | File | Purpose | Environment Variables |
| :--- | :--- | :--- | :--- |
| `POST /api/ai-chat` | **`api/ai-chat.js`** | Server-side Google Gemini API gateway. Context-aware prompt injection. | `GEMINI_API_KEY` |
| `GET /api/auth-config` | **`api/auth-config.js`**| Safely serves Supabase URL & Anon Key to frontend. | `SUPABASE_URL`, `SUPABASE_ANON_KEY` |
| `GET /api/chart-data` | **`api/chart-data.js`** | Candlestick data provider for Indian symbols (NIFTY, SENSEX, RELIANCE, TCS). | None (public market feeds) |
| `POST /api/feedback` | **`api/feedback.js`** | Collects user feedback & bug reports into Supabase. | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` |
| `GET /api/admin-metrics`| **`api/admin-metrics.js`**| Telemetry data for registered students, completions, and sessions. | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` |

---

## 5. Python Microservice (`backend/`)

| File | Purpose |
| :--- | :--- |
| **`backend/main.py`** | Local development FastAPI service for historical stock charting with SQLite cache. |
| **`backend/requirements.txt`** | Python dependencies: `fastapi`, `uvicorn`, `yfinance`, `sqlalchemy`. |
| **`backend/README.md`** | Instructions on running the local Python charting microservice. |

---

## 6. Scripts & Quality Assurance (`scripts/` & `tests/`)

| File | Purpose |
| :--- | :--- |
| **`package.json`** | Project manifest with `npm test`, `npm run validate`, and `npm start`. |
| **`scripts/dev-server.py`** | Local Python static web server with CORS and health checks. |
| **`scripts/validate.cjs`** | JavaScript syntax and curriculum integrity CLI validator. |
| **`tests/course-phase2-5.test.cjs`**| Comprehensive test suite for Academy roadmap, lessons, assessments, and assets. |
| **`tests/tradexp-v5-features.test.cjs`**| Test suite for Landing page, Smart Search, Auth modal, Dark mode, and Dashboard contrast. |
| **`tests/course-smoke.spec.mjs`** | Playwright end-to-end browser smoke test suite. |
| **`vercel.json`** | Vercel deployment configuration, headers, routing rewrites, and 307 redirects. |
