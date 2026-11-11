# TradeXP — Complete Application File Map (V7.0)

Welcome to TradeXP! This file map provides a comprehensive reference for the V7 feature-based modular codebase.

---

## 1. Directory Structure Overview

```text
TradeXP/
├── pages/                  # Canonical full-page HTML templates
├── src/                    # Modular application source code
│   ├── app/                # Application bootstrap & orchestration
│   ├── features/           # Domain-driven feature packages
│   │   ├── academy/        # Courses, modules, lessons, assessments, dashboard
│   │   ├── authentication/ # Supabase auth, session, and modal UI
│   │   ├── financial-tools/# Pure calculation engines & calculators
│   │   ├── markets/        # Market research terminal & charts
│   │   ├── paper-trading/  # Simulated order execution & portfolio ledger
│   │   ├── ai-mentor/      # Gemini AI Mentor chat controller & UI
│   │   ├── global-search/  # Smart search modal & Hinglish indexing
│   │   ├── admin/          # Admin telemetry dashboard
│   │   ├── games/          # Financial simulations & mini-games
│   │   ├── agent/          # Autonomous agent interface
│   │   ├── arena/          # Multiplayer trading arena
│   │   └── home/           # Landing page interactive controllers
│   ├── shared/             # Reusable navbar, modals, and services
│   └── styles/             # Design tokens, global base, and theme styling
├── public/                 # Static public assets (branding, images)
├── api/                    # Vercel Serverless Function handlers
├── backend/                # FastAPI microservice & SQLite DB
├── scripts/                # Development servers & validation CLIs
├── tests/                  # Automated unit and integration test suites
├── docs/                   # Architecture, registry, migration, and developer guides
├── package.json            # NPM project manifest
└── vercel.json             # Vercel deployment routing and configuration
```

---

## 2. Canonical Pages (`pages/` and Root Entrypoints)

| Page | Feature Domain | Key Responsibilities | Public URL |
| :--- | :--- | :--- | :--- |
| **`dashboard.html`** | Academy Dashboard | Approved Reference 2 dashboard, 5-module horizontal learning path, Quick Financial Tools, Trading Psychology, Recommended Videos, Continue Learning companion. | `/dashboard`, `/dashboard.html` |
| **`lesson.html`** | Lesson Player | 4-stage interactive lesson player (Learn → Watch → Practice → Quiz), interactive ABC Ltd. 1% ownership simulator. | `/lesson`, `/lesson.html?id=...` |
| **`assessment.html`** | Assessments | End-of-module 7-question smart assessment (MCQs, calculation, visual chart), pass/fail grading (80% threshold). | `/assessment`, `/assessment.html` |
| **`index.html`** | Landing Page | Live Market Command Center, interactive terminal chart, 3 floating cards, dual CTAs, Hinglish search. | `/` |
| **`research.html`** | Markets | Market research terminal, technical candlestick charts, symbol watchlist. | `/research`, `/research.html` |
| **`paper-trading.html`**| Paper Trading | Virtual trading simulator with ₹10,00,000 capital, order execution, portfolio ledger. | `/paper-trading`, `/paper-trading.html` |
| **`ai.html`** | AI Mentor | Full-page Gemini-powered AI Mentor conversational interface. | `/ai`, `/ai.html` |
| **`hub.html`** | Learning Resources| Curated video masterclasses and educational resources library. | `/hub`, `/hub.html` |
| **`admin.html`** | Admin | Internal telemetry metrics and user progress analytics. | `/admin`, `/admin.html` |
| **`login.html`** | Authentication | Supabase Google OAuth and Email/Password sign-in modal. | `/login`, `/login.html` |
| **`signup.html`** | Authentication | Supabase registration modal view. | `/signup`, `/signup.html` |
| **`course-journey.html`**| Navigation | Legacy 3D Course Journey redirect to `/dashboard.html`. | `/course-journey` (308 Redirect) |
| **`about.html`** | Brand | TradeXP vision, founders, faculty mentors, and student contributors. | `/about.html` |
| **`contact.html`** | Support | Feedback capture and support contact form. | `/contact.html` |
| **`privacy.html`** | Legal | Privacy Policy documentation. | `/privacy.html` |
| **`terms.html`** | Legal | Terms of Service agreement. | `/terms.html` |
| **`risk-disclosure.html`**| Legal | SEBI & NISM compliance educational risk disclosure. | `/risk-disclosure.html` |
| **`404.html`** | Error Handling | Custom 404 page for unmatched routes. | Any invalid path |

---

## 3. Academy & Curriculum Subsystem (`src/features/academy/`)

| File / Folder Path | Responsibility |
| :--- | :--- |
| **`courses/registry.js`** | **Central Course Registry**. Authoritative curriculum catalog providing `getAllCourses()`, `getCourseById()`, `getLessonById()`, and backward-compatible global data objects. |
| **`courses/stock_fundamentals/`** | Course 1: Stock Market Fundamentals (5 modules, 15 lessons, 5 assessments). |
| **`courses/technical_analysis/`** | Course 2: Technical Analysis & Candlestick Patterns (4 modules). |
| **`courses/fundamental_analysis/`**| Course 3: Fundamental Analysis & Company Valuation (4 modules). |
| **`courses/financial_statements/`**| Course 4: Financial Statements & Ratio Analysis (4 modules). |
| **`courses/portfolio_management/`**| Course 5: Portfolio Management & Diversification (4 modules). |
| **`courses/trading_psychology/`** | Course 6: Trading Psychology & Risk Management (4 modules). |
| **`dashboard/dashboard.js`** | Academy Dashboard controller (card rendering, modal triggers, streak logic). |
| **`dashboard/dashboard.css`** | Dashboard layout styles. |
| **`dashboard/academy-dashboard.css`** | Approved Reference 2 visual specification styles. |
| **`lesson-player/lesson.js`** | 4-stage interactive lesson player controller. |
| **`lesson-player/lesson.css`** | Lesson player layout and quiz styles. |
| **`lesson-player/lesson-enrichment.js`**| Curated YouTube video loader and ABC Ltd. simulator. |
| **`lesson-player/lesson-enrichment.css`**| Video preview styles. |
| **`assessments/assessment.js`** | 7-question smart assessment engine with 80% passing threshold. |
| **`assessments/assessment.css`** | Assessment modal and grading UI styles. |
| **`progress/progress-sync.js`** | Dual-tier offline-first progress synchronization (`localStorage` + Supabase RLS). |
| **`progress/progress-model.js`**| Progress formulas, module unlock criteria, and XP rewards. |
| **`learning-resources/hub.js`** | Curated video masterclass library controller. |
| **`learning-resources/hub.css`**| Learning Hub layout styles. |

---

## 4. Shared Frontend Components & Styling

| Path | Feature Domain | Responsibility |
| :--- | :--- | :--- |
| **`src/styles/tokens.css`** | Styling | Single source of truth for colors, typography, elevations, radii, and breakpoints. |
| **`src/styles/global.css`** | Styling | Base stylesheet, reset, and shared utility classes. |
| **`src/styles/homepage.css`** | Styling | V5 Market Command Center landing page styles. |
| **`src/shared/services/theme.js`**| Services | Zero-flash dark/light mode toggle and `localStorage` persistence. |
| **`src/shared/components/navbar/`**| Components | Responsive sidebar navigation and navbar controls (`sidebar-nav.js`, `sidebar-nav.css`). |
| **`src/features/authentication/`**| Auth | Supabase client configuration (`supabase-config.js`), auth UI modal (`auth.js`), and styles (`auth.css`). |
| **`src/features/financial-tools/`**| Tools | Pure mathematical engines for SIP, Lumpsum, SWP, and Risk-Reward (`calculators.js`). |
| **`src/features/markets/`** | Markets | Research terminal controller (`research.js`) and styling (`research.css`). |
| **`src/features/paper-trading/`** | Trading | Virtual order simulator (`paper-trading.js`) and styling (`paper-trading.css`). |
| **`src/features/ai-mentor/`** | AI | AI Mentor chat controller (`ai.js`) and panel styles (`ai.css`). |
| **`src/features/global-search/`** | Search | Command palette (`Cmd+K`) smart search controller (`search.js`) and styles (`search.css`). |

---

## 5. Serverless API Handlers (`api/`)

| Endpoint | Method | Responsibility |
| :--- | :--- | :--- |
| **`api/ai-chat.js`** | `POST` | Secure server-side Gemini API proxy. Injects SEBI educational instructions. |
| **`api/auth-config.js`** | `GET` | Returns sanitized Supabase URL and anon key to client. |
| **`api/chart-data.js`** | `GET` | Generates candlestick time-series for NIFTY 50, RELIANCE, TCS, etc. |
| **`api/feedback.js`** | `POST` | Captures feedback submissions. |
| **`api/admin-metrics.js`**| `GET` | Administrative telemetry and system status metrics. |

---

## 6. Testing & Scripts

| Path | Responsibility |
| :--- | :--- |
| **`tests/course-phase2-5.test.cjs`** | Deterministic curriculum integrity, lesson counts, and asset existence tests. |
| **`tests/tradexp-v5-features.test.cjs`**| Landing page, market terminal, auth modal, and dark mode tests. |
| **`tests/course-registry.test.cjs`** | Unit tests for `src/features/academy/courses/registry.js`. |
| **`scripts/dev-server.py`** | Local static development server with CORS support. |
| **`scripts/validate.cjs`** | Syntax and integrity validator for all critical scripts. |
