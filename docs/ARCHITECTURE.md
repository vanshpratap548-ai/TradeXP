# TradeXP — System Architecture (V7.0)

## 1. Architectural Overview

TradeXP is an interactive financial education and paper trading platform tailored for Indian retail investors and students. The application combines lightweight static delivery with modular feature packages, serverless compute, and cloud persistence.

```mermaid
flowchart TD
    subgraph Client ["Client Browser (Vanilla ES6 + Modern Web Standards)"]
        Pages["Canonical Pages: pages/ & Root Entrypoints"]
        Academy["Academy Feature: Dashboard, Lessons, Courses Registry"]
        AuthUI["Auth Feature: Supabase Auth & Session Manager"]
        ProgressUI["Progress Sync Service: Dual-Tier Offline-First"]
        AIMentorUI["AI Mentor Widget: Chat UI & Streaming"]
        SearchUI["Global Search: Fuzzy Hinglish Index"]
        LocalStorage[("Browser LocalStorage (Account-Scoped)")]
    end

    subgraph Edge ["Edge / Vercel Serverless (Node.js)"]
        Router["Vercel Edge Router (vercel.json)"]
        ApiAI["/api/ai-chat (Google Gemini)"]
        ApiAuth["/api/auth-config (Sanitized Supabase Config)"]
        ApiChart["/api/chart-data (Delayed Market Feeds)"]
        ApiAdmin["/api/admin-metrics (Telemetry)"]
    end

    subgraph External ["External Services"]
        SupabaseAuth["Supabase Auth (OAuth & JWT)"]
        SupabaseDB[("Supabase PostgreSQL DB (RLS Enabled)")]
        GeminiAPI["Google Gemini 1.5 Flash / Pro API"]
        NSEFeeds["NSE / Yahoo Finance Market Data"]
    end

    Pages --> Academy
    Academy --> LocalStorage
    AuthUI <--> SupabaseAuth
    ProgressUI <--> LocalStorage
    ProgressUI <-->|"Row-Level Security (auth.uid = user_id)"| SupabaseDB
    AIMentorUI --> ApiAI
    ApiAI -->|"Server-Side Secret Key"| GeminiAPI
    Pages --> ApiChart
    ApiChart --> NSEFeeds
    Router --> Pages
    Router --> ApiAI
    Router --> ApiChart
```

---

## 2. Core Architectural Subsystems

### A. Learning Academy Architecture
- **Dedicated Course Hierarchy (`src/features/academy/courses/`)**: Every course is organized into an isolated domain directory containing its metadata (`course.js`), modules (`modules/<id>/module.js`), interactive lessons (`lessons/<id>.js`), and end-of-module assessment (`assessment.js`).
- **Centralized Registry (`src/features/academy/courses/registry.js`)**: Single source of truth exposing:
  - `getAllCourses()`
  - `getCourseById(courseId)`
  - `getModulesByCourseId(courseId)`
  - `getModuleById(moduleId)`
  - `getLessonById(lessonId)`
  - `getCourseAndModuleForLesson(lessonId)`
  - `resolveValidLessonRoute(lessonId)`
  - Global backward-compatibility exports (`window.COURSES_DB`, `window.LESSONS_DB`, etc.).
- **Interactive 4-Stage Lesson Player (`src/features/academy/lesson-player/`)**:
  `📖 Learn` → `▶ Watch` → `🎮 Practice` → `📋 Quiz`. Includes the interactive ABC Ltd. 1% fractional ownership simulator.
- **Smart Assessments (`src/features/academy/assessments/`)**:
  7 questions (5 MCQs, 1 numerical challenge, 1 visual chart question). 80% passing threshold with instant XP rewards.

### B. Dual-Tier Offline-First Progress Synchronization
- **Client Tier**: Account-scoped `localStorage` keys (`tradexp:learning:v1:<USER_ID>`). When guest users learn, progress is preserved locally.
- **Cloud Tier**: On login, `src/features/academy/progress/progress-sync.js` reconciles local lessons and quiz scores with Supabase PostgreSQL (`user_progress` table) using Row-Level Security (RLS) guaranteeing users only read and write their own records.

### C. Gemini AI Mentor Subsystem
- **Security**: The browser never sees `GEMINI_API_KEY`.
- **Request Flow**: `src/features/ai-mentor/ai.js` sends prompt and context to `/api/ai-chat`.
- **Server Execution**: `/api/ai-chat` runs server-side on Vercel, validates rate limits, injects SEBI risk awareness guidelines and educational context, and streams responses from Gemini.

### D. Clean Routing & Hosting
- **Vercel Routing**: Configured via `vercel.json` with clean URLs (`/dashboard` → `/dashboard.html`, `/lesson` → `/lesson.html`).
- **Legacy Route Handling**: `/course-journey` permanently redirects (HTTP 308) to `/dashboard`.
- **Static Assets**: Base styling centralized in `src/styles/tokens.css` and `src/styles/global.css`.
