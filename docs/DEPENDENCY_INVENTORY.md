# TradeXP — Codebase Dependency Inventory & Baseline Audit

## 1. Executive Summary

As part of **TradeXP V6**, the codebase is being transitioned from an accumulated prototype structure to a professional, modular architecture. This document captures the complete baseline inventory, categorization, and dependency graph of all repository assets prior to refactoring.

**Baseline Test Status:** 18/18 passing (`tests/course-phase2-5.test.cjs`, `tests/tradexp-v5-features.test.cjs`).

---

## 2. File Inventory & Classification

| File / Path | Category | Status | Role & Dependency Notes |
| :--- | :--- | :--- | :--- |
| **`index.html`** | Public Entrypoint | Active | V5 Live Market Command Center homepage, Lightweight Charts, symbol selection, 3-step journey, CTA. |
| **`dashboard.html`** | Public Entrypoint | Active (Core) | **Approved Academy Dashboard (Reference 2)**. 5 horizontal modules, financial tools, trading psychology, video masterclasses, companion sidebar. |
| **`lesson.html`** | Public Entrypoint | Active (Core) | Interactive Lesson Player (Learn → Watch → Practice → Quiz stages, ABC Ltd fractional ownership simulator). |
| **`assessment.html`** | Public Entrypoint | Active (Core) | End-of-Module Smart Assessment (MCQs, numerical challenges, score visualizer, certificates). |
| **`research.html`** | Public Entrypoint | Active | Live Market Research Terminal & technical charts. |
| **`paper-trading.html`** | Public Entrypoint | Active | Virtual Trading Simulator & order management. |
| **`hub.html`** | Public Entrypoint | Active | Free Learning Hub & verified video masterclasses. |
| **`ai.html`** | Public Entrypoint | Active | Dedicated AI Mentor conversational interface. |
| **`admin.html`** | Public Entrypoint | Active | Internal metrics and admin portal. |
| **`login.html`** | Public Entrypoint | Active | Supabase Auth entrypoint (Google OAuth & Email/Password). |
| **`signup.html`** | Public Entrypoint | Active | Redirects / loads auth signup mode. |
| **`about.html`** | Public Entrypoint | Active | TradeXP story, founder, mentor, and contributors. |
| **`contact.html`** | Public Entrypoint | Active | Contact form & feedback channels. |
| **`privacy.html`** | Public Entrypoint | Active | Legal privacy policy. |
| **`terms.html`** | Public Entrypoint | Active | Terms of service. |
| **`risk-disclosure.html`**| Public Entrypoint | Active | SEBI/NISM compliance and educational risk disclosure. |
| **`404.html`** | Public Entrypoint | Active | Custom fallback page. |
| **`course-journey.html`**| Public Entrypoint | **RETIRE** | **Obsolete 3D Floating Islands course map**. Replaced with 307 redirect to `dashboard.html`. |
| **`journey.js`** | JavaScript | **RETIRE** | Controller for 3D islands, trail, and 3D preview. Deprecated. |
| **`journey.css`** | Stylesheet | **RETIRE** | Styles for 3D islands, clouds, trail, and 3D preview. Deprecated. |
| **`dashboard.js`** | JavaScript | Active (Refactor)| Academy Dashboard controller: module interactions, modal overviews, streak, missions, financial tools. |
| **`dashboard.css`** | Stylesheet | Active | Academy Dashboard container layout and widget spacing. |
| **`academy-dashboard.css`**| Stylesheet | Active (Refactor)| Reference 2 approved styling for horizontal modules, banner, tools, cards. |
| **`courses-db.js`** | Data / Architecture | Active (Core) | 6 Structured Courses database (Modules, lessons, outcomes, durations). |
| **`lessons-db.js`** | Data / Architecture | Active (Core) | 15 Interactive Lessons database with content, video links, simulators, quizzes. |
| **`lesson.js`** | JavaScript | Active (Core) | Lesson player state machine, stages, simulator runner, quiz grader. |
| **`lesson-enrichment.js`** | JavaScript | Active | Real YouTube video embeds, nocookie player, verified educator IDs. |
| **`progress-sync.js`** | Service / Sync | Active (Core) | Account-scoped offline-first localStorage and Supabase learning state sync. |
| **`auth.js`** | Feature / Auth | Active (Core) | Centralized authentication, Supabase OAuth/JWT session management, navbar sync. |
| **`supabase-config.js`** | Config / Client | Active (Core) | Dynamic Supabase client initializer via `/api/auth-config`. |
| **`theme.js`** | Utility / UI | Active (Core) | Zero-flash dark/light theme switcher and local persistence. |
| **`search.js`** | Feature / Search | Active | V5 Smart Search modal, Hinglish search index, keyboard shortcut controller. |
| **`api/ai-chat.js`** | Serverless API | Active | Server-side Gemini API proxy (uses server `GEMINI_API_KEY`). |
| **`api/auth-config.js`**| Serverless API | Active | Secure public Supabase URL and anon key distributor. |
| **`api/chart-data.js`** | Serverless API | Active | NSE delayed market data provider for Lightweight Charts. |
| **`api/feedback.js`** | Serverless API | Active | Feedback collection endpoint. |
| **`api/admin-metrics.js`**| Serverless API | Active | Admin analytics telemetry handler. |
| **`backend/main.py`** | Python Backend | Active (Local) | FastAPI backend service with SQLite stocks database. |
| **`main.py` (root)** | Python Script | **RETIRE** | Obsolete root prototype script superseded by `backend/main.py`. |
| **`server.py` (root)** | Python Script | Reorganize | Local development static server; moved to `scripts/`. |
| **`assets/dashboard/*`**| Static Assets | Active (Core) | 5 approved horizontal module SVGs, financial tool SVGs, video thumbnails. |
| **`assets/island_[1-5].png`**| Static Assets | **RETIRE** | Old 3D floating island scene graphics. |
| **`assets/scene_3d_canvas_exact.png`**| Static Assets | **RETIRE** | Old 3D canvas backdrop. |
| **`assets/preview_graphic_abc_ltd.png`**| Static Assets | Active (Shared)| Preserved: Used by `lesson.html` for Lesson 1 ABC Ltd. share simulation. |

---

## 3. Retirement Action Plan

1. **Remove UI Shortcuts**: Strip all `#btn-open-3d-journey`, `.ref-btn-3d-journey`, and "3D Map" controls from `dashboard.html`, `dashboard.js`, and `academy-dashboard.css`.
2. **Update Navigation**: Point all Academy links, lesson breadcrumbs, and assessment returns to `dashboard.html`.
3. **Configure Redirect**: Add route redirect in `vercel.json` from `/course-journey` to `/dashboard.html`.
4. **Clean Assets & Code**: Delete obsolete `journey.js`, `journey.css`, `course-journey.html`, and unreferenced 3D images.
5. **Update Test Expectations**: Replace tests expecting 3D assets with tests verifying the horizontal module architecture.

