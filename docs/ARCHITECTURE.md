# TradeXP — System Architecture (V6.0)

## 1. Architectural Overview

TradeXP is an interactive financial education and paper trading platform tailored for Indian retail investors and students. The application combines lightweight static delivery with serverless compute and cloud persistence.

```mermaid
flowchart TD
    subgraph Client ["Client Browser (Vanilla ES6 + Modern Web Standards)"]
        UI["Pages: Landing (index.html) | Academy (dashboard.html) | Lesson (lesson.html)"]
        AuthUI["Auth Controller (auth.js)"]
        ProgressUI["Progress Sync Service (progress-sync.js)"]
        AIMentorUI["AI Mentor Widget (ai.js)"]
        SearchUI["Smart Search (search.js)"]
        ThemeUI["Theme Controller (theme.js)"]
        LocalStorage[("Browser LocalStorage (Account-Scoped)")]
    end

    subgraph Edge ["Edge / Vercel Serverless (Node.js)"]
        Router["Vercel Edge Router (vercel.json)"]
        ApiAI["/api/ai-chat (Google Gemini)"]
        ApiAuth["/api/auth-config"]
        ApiChart["/api/chart-data (Delayed Market Feeds)"]
        ApiAdmin["/api/admin-metrics"]
    end

    subgraph External ["External Services"]
        SupabaseAuth["Supabase Auth (OAuth & JWT)"]
        SupabaseDB[("Supabase PostgreSQL DB (RLS Enabled)")]
        GeminiAPI["Google Gemini 1.5 Pro API"]
        NSEFeeds["NSE / Yahoo Finance Feeds"]
    end

    UI --> LocalStorage
    AuthUI <--> SupabaseAuth
    ProgressUI <--> LocalStorage
    ProgressUI <-->|"Row-Level Security"| SupabaseDB
    AIMentorUI --> ApiAI
    ApiAI -->|"Server-Side Key"| GeminiAPI
    UI --> ApiChart
    ApiChart --> NSEFeeds
    Router --> UI
    Router --> ApiAI
    Router --> ApiChart
```

---

## 2. Core Architectural Subsystems

### A. Learning Academy Flow (V6 Pure Architecture)
The obsolete 3D Floating Islands course map has been completely eliminated in favor of a streamlined, course-first learning loop:

1. **Home Base (`dashboard.html`)**: Student arrives at the Academy Dashboard.
   - Welcome banner tracks student level (*Level 2 Rookie Trader*) and progress (*1,250 / 2,000 XP*).
   - Horizontal 5-module learning roadmap represents the flagship course (*Stock Market Fundamentals*).
   - Quick Financial Tools (SIP, Lumpsum, SWP, Risk-Reward, Compounding) provide hands-on calculations.
   - Recommended Video Masterclasses (Mark Douglas, Naval Ravikant, Zerodha Varsity).
2. **Module Inspection**: Clicking an unlocked module on the roadmap opens the **Module Overview Modal**:
   - Shows module objectives, duration, and the 3 lessons with status badges.
   - Offers direct `Start →` or `Review ✓` actions.
   - Displays end-of-module assessment gate (*Complete all lessons to unlock*).
3. **Lesson Player (`lesson.html`)**: Focus mode for concept mastery.
   - 4-Stage structure: 📖 **Learn** → ▶ **Watch** → 🎮 **Practice** → 📋 **Quiz**.
   - Interactive ABC Ltd. fractional equity ownership simulator.
   - Breadcrumb navigation points back to `dashboard.html`.
4. **Smart Assessment (`assessment.html`)**:
   - 5 MCQs + 1 numerical challenge + 1 visual chart interpretation.
   - 80% passing threshold. Unlocks the next horizontal module on completion.

---

### B. Authentication & User Session Lifecycle
- **Engine**: Supabase Authentication with Google OAuth & Email/Password.
- **Dynamic Config**: The frontend never bakes hardcoded credentials into client scripts. At startup, `supabase-config.js` calls `/api/auth-config` to retrieve public connection parameters safely.
- **Storage Isolation**: User data is isolated using account-scoped keys (`tradexp_user_{id}_`, `tradexp_demo_`, `tradexp_guest_`).
- **Demo Mode**: New users can explore simulated lessons risk-free in demo mode. Exiting demo mode or logging in smoothly switches namespaces without data cross-contamination.

---

### C. Learning Progress & Cloud Sync Architecture
- **Offline-First**: Progress (XP, streaks, completed lessons, unlocked modules, badges) is saved instantly to account-scoped `localStorage`.
- **Cloud Hydration**: If the user is authenticated, `progress-sync.js` verifies identity and reconciles with the `tradexp_learning_state` table in Supabase.
- **Row-Level Security (RLS)**: Enforced via PostgreSQL policies ensuring students can only read and write their own learning records (`auth.uid() = user_id`).

---

### D. Serverless AI Mentor Gateway
- **Privacy & Security**: The frontend never handles `GEMINI_API_KEY`.
- **Request Flow**: `ai.js` sends the user's prompt (plus optional lesson context) to `/api/ai-chat`.
- **Validation**: `/api/ai-chat` runs server-side on Vercel, validates inputs, attaches educational system instructions (Indian market context, SEBI risk awareness), and invokes Gemini models securely.
