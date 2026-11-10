# TradeXP V7 — File Migration & Codebase Reorganization Map

## Overview
This document tracks the complete migration of the TradeXP codebase from a flat root layout (80 root files) to a professional, modular, feature-based architecture (`src/features/`, `src/shared/`, `src/styles/`, `pages/`, `public/assets/`, `docs/`, `scripts/`, `tests/`).

## Target Directory Conventions
- **`pages/`**: Canonical full-page HTML templates. Thin root HTML entrypoints remain in place to guarantee zero-breakage on Vercel and local static servers.
- **`src/app/`**: Application bootstrap, core router, and client configuration.
- **`src/features/`**: Feature-first domain modules containing controllers, business logic, feature stylesheets, and sub-components.
  - **`src/features/academy/`**: Academy Dashboard, centralized course registry, dedicated course & module folders, Lesson Player, Assessments, Progress Sync, and Learning Resources.
  - **`src/features/authentication/`**: Auth modal, Supabase client configuration, session management, and auth UI styles.
  - **`src/features/financial-tools/`**: Pure financial calculators (SIP, Lumpsum, SWP, Risk-Reward) and tool UI.
  - **`src/features/markets/`**: Market research terminal, lightweight chart bindings, and watchlist management.
  - **`src/features/paper-trading/`**: Virtual order simulator, portfolio tracking, and trade execution.
  - **`src/features/ai-mentor/`**: TradeXP AI Mentor chat controller, UI interface, and prompt templates.
  - **`src/features/global-search/`**: Command palette / smart search modal with Hinglish indexing.
  - **`src/features/admin/`**: Admin telemetry and user progress management.
  - **`src/features/games/`**: Gamified financial simulation activities.
- **`src/shared/`**: Reusable navigation bars, modals, services (theme, storage), and utility functions.
- **`src/styles/`**: Centralized design tokens, theme definitions, and global reset/base stylesheets.
- **`docs/`**: Architecture, developer guidelines, course registry specs, and migration audit logs.
- **`scripts/`**: Development servers, verification CLIs, and build/packaging scripts.
- **`tests/`**: Automated unit, integration, and visual regression test suites.

---

## Complete File Migration Matrix

| # | Current File Path | New Target File Path | Feature Domain | Status | Notes |
|---|---|---|---|---|---|
| 1 | `dashboard.js` | `src/features/academy/dashboard/dashboard.js` | Academy Dashboard | Migrating | Core dashboard controller |
| 2 | `dashboard.css` | `src/features/academy/dashboard/dashboard.css` | Academy Dashboard | Migrating | Dashboard layout styles |
| 3 | `academy-dashboard.css` | `src/features/academy/dashboard/academy-dashboard.css` | Academy Dashboard | Migrating | Reference 2 horizontal path & widget styling |
| 4 | `courses-db.js` | `src/features/academy/courses/registry.js` (+ course folders) | Curriculum | Migrating | Decomposed into dedicated course & module trees + registry |
| 5 | `lessons-db.js` | `src/features/academy/courses/<course>/modules/<module>/lessons/` | Curriculum | Migrating | Decomposed into module lesson files + registry lookup |
| 6 | `lesson.js` | `src/features/academy/lesson-player/lesson.js` | Lesson Player | Migrating | 4-stage interactive lesson controller |
| 7 | `lesson.css` | `src/features/academy/lesson-player/lesson.css` | Lesson Player | Migrating | Lesson player styles |
| 8 | `lesson-enrichment.js` | `src/features/academy/lesson-player/lesson-enrichment.js` | Lesson Player | Migrating | Curated video & ABC Ltd. ownership simulator |
| 9 | `lesson-enrichment.css`| `src/features/academy/lesson-player/lesson-enrichment.css`| Lesson Player | Migrating | Enrichment video styles |
| 10 | `assessment.js` | `src/features/academy/assessments/assessment.js` | Assessments | Migrating | End-of-module 7-question smart assessment engine |
| 11 | `assessment.css` | `src/features/academy/assessments/assessment.css` | Assessments | Migrating | Assessment modal & question styles |
| 12 | `progress-sync.js` | `src/features/academy/progress/progress-sync.js` | Progress Sync | Migrating | LocalStorage & Supabase cloud progress synchronization |
| 13 | `hub.js` | `src/features/academy/learning-resources/hub.js` | Learning Resources | Migrating | Curated video masterclasses library |
| 14 | `hub.css` | `src/features/academy/learning-resources/hub.css` | Learning Resources | Migrating | Video library layout |
| 15 | `auth.js` | `src/features/authentication/auth.js` | Authentication | Migrating | Supabase auth controller & modal |
| 16 | `auth.css` | `src/features/authentication/auth.css` | Authentication | Migrating | Auth modal & dropdown styles |
| 17 | `supabase-config.js` | `src/features/authentication/supabase-config.js` | Authentication | Migrating | Supabase client bootstrap & session manager |
| 18 | `ai.js` | `src/features/ai-mentor/ai.js` | AI Mentor | Migrating | Gemini AI mentor chat UI & streaming handler |
| 19 | `ai.css` | `src/features/ai-mentor/ai.css` | AI Mentor | Migrating | AI Mentor chat panel styles |
| 20 | `research.js` | `src/features/markets/research.js` | Markets | Migrating | Market terminal & chart analyzer |
| 21 | `research.css` | `src/features/markets/research.css` | Markets | Migrating | Market research terminal styling |
| 22 | `paper-trading.js` | `src/features/paper-trading/paper-trading.js` | Paper Trading | Migrating | Virtual order execution & portfolio state |
| 23 | `paper-trading.css`| `src/features/paper-trading/paper-trading.css`| Paper Trading | Migrating | Paper trading layout styling |
| 24 | `search.js` | `src/features/global-search/search.js` | Global Search | Migrating | Smart search modal & Hinglish indexing engine |
| 25 | `search.css` | `src/features/global-search/search.css` | Global Search | Migrating | Search overlay styling |
| 26 | `theme.js` | `src/shared/services/theme.js` | Shared Services | Migrating | Dark/light theme switcher & persistence |
| 27 | `sidebar-nav.js` | `src/shared/components/navbar/sidebar-nav.js` | Shared Components | Migrating | Responsive sidebar & header navigation |
| 28 | `sidebar-nav.css` | `src/shared/components/navbar/sidebar-nav.css` | Shared Components | Migrating | Navigation bar styling |
| 29 | `admin.js` | `src/features/admin/admin.js` | Admin | Migrating | Admin dashboard analytics |
| 30 | `admin.css` | `src/features/admin/admin.css` | Admin | Migrating | Admin dashboard styling |
| 31 | `games.js` | `src/features/games/games.js` | Games | Migrating | Mini-games engine |
| 32 | `games.css` | `src/features/games/games.css` | Games | Migrating | Mini-games styling |
| 33 | `agent.js` | `src/features/agent/agent.js` | Agent | Migrating | Autonomous agent interface |
| 34 | `agent.css` | `src/features/agent/agent.css` | Agent | Migrating | Autonomous agent styling |
| 35 | `arena.js` | `src/features/arena/arena.js` | Arena | Migrating | Trading arena multiplayer simulation |
| 36 | `arena.css` | `src/features/arena/arena.css` | Arena | Migrating | Trading arena styling |
| 37 | `home.js` | `src/features/home/home.js` | Home | Migrating | Landing page interactions |
| 38 | `home.css` | `src/features/home/home.css` | Home | Migrating | Landing page secondary styles |
| 39 | `homepage.css` | `src/styles/homepage.css` | Styles | Migrating | V5 Market Command Center landing styling |
| 40 | `app.js` | `src/app/app.js` | App Bootstrap | Migrating | Global client-side orchestration |
| 41 | `style.css` | `src/styles/global.css` | Styles | Migrating | Base utility stylesheet |
| 42 | `supabase-phase4-learning.sql` | `backend/database/supabase-phase4-learning.sql` | Database | Migrating | Supabase RLS migrations |
| 43 | `supabase-schema.sql` | `backend/database/supabase-schema.sql` | Database | Migrating | Supabase schema migrations |
| 44 | `dashboard.html` | `pages/dashboard.html` (+ root entrypoint) | Pages | Migrating | Academy Dashboard page |
| 45 | `lesson.html` | `pages/lesson.html` (+ root entrypoint) | Pages | Migrating | Lesson Player page |
| 46 | `assessment.html` | `pages/assessment.html` (+ root entrypoint) | Pages | Migrating | Smart Assessment page |
| 47 | `ai.html` | `pages/ai.html` (+ root entrypoint) | Pages | Migrating | AI Mentor page |
| 48 | `research.html` | `pages/research.html` (+ root entrypoint) | Pages | Migrating | Market Research page |
| 49 | `paper-trading.html` | `pages/paper-trading.html` (+ root entrypoint) | Pages | Migrating | Paper Trading simulator page |
| 50 | `hub.html` | `pages/hub.html` (+ root entrypoint) | Pages | Migrating | Learning Resources Hub page |
| 51 | `login.html` | `pages/login.html` (+ root entrypoint) | Pages | Migrating | Login / Sign-in page |
| 52 | `signup.html` | `pages/signup.html` (+ root entrypoint) | Pages | Migrating | Registration page |
| 53 | `admin.html` | `pages/admin.html` (+ root entrypoint) | Pages | Migrating | Admin dashboard page |
| 54 | `games.html` | `pages/games.html` (+ root entrypoint) | Pages | Migrating | Games page |
| 55 | `agent.html` | `pages/agent.html` (+ root entrypoint) | Pages | Migrating | Agent page |
| 56 | `index.html` | `pages/index.html` (+ root entrypoint) | Pages | Migrating | Production landing page |
| 57 | `about.html` | `pages/about.html` (+ root entrypoint) | Pages | Migrating | About Us page |
| 58 | `contact.html` | `pages/contact.html` (+ root entrypoint) | Pages | Migrating | Contact Us page |
| 59 | `privacy.html` | `pages/privacy.html` (+ root entrypoint) | Pages | Migrating | Privacy Policy page |
| 60 | `terms.html` | `pages/terms.html` (+ root entrypoint) | Pages | Migrating | Terms of Service page |
| 61 | `risk-disclosure.html`| `pages/risk-disclosure.html` (+ root entrypoint) | Pages | Migrating | Risk Disclosure page |
| 62 | `404.html` | `pages/404.html` (+ root entrypoint) | Pages | Migrating | 404 Error page |
| 63 | `course-journey.html`| `pages/course-journey.html` (+ root entrypoint) | Pages | Migrating | Legacy route 308 redirect |

---

## Files Retained at Root and Architectural Rationale

| File Path | Rationale for Root Retention |
|---|---|
| **`package.json`** | Standard Node.js root manifest defining dependencies, `npm test`, and `npm run validate`. |
| **`vercel.json`** | Vercel production hosting configuration (routes, redirects, headers). Must reside at repo root for Vercel deployment discovery. |
| **`.gitignore`** | Git version control ignore rules. Standard repository root location. |
| **`README.md`** | Primary project documentation for GitHub repository overview. |
| **`sw.js`** | Progressive Web App Service Worker. **Must** remain at repository root to maintain root-level scope (`/`) over the entire application. |
| **`playwright.config.mjs`** | End-to-end browser test configuration file. Standard root tool configuration. |
| **Root HTML Entrypoints** (`index.html`, `dashboard.html`, etc.) | Retained as thin entrypoints that load modular `src/` bundles to ensure 100% backward compatibility for direct URL access, deep links, and static file hosting. |
| **Root Database Adapters** (`courses-db.js`, `lessons-db.js`) | Retained as backward-compatibility adapters delegating to `src/features/academy/courses/registry.js`. |
