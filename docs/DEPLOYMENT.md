# TradeXP — Deployment & DevOps Guide (V6.0)

This document outlines the deployment strategy, environment configuration, and rollback procedures for TradeXP.

---

## 1. Branch Strategy

- **`main`**: Production branch. Every commit pushed to `main` triggers an automatic **Vercel Production Deployment**.
- **`refactor/*` / `feat/*` / `fix/*`**: Feature branches. Pushing branches triggers a **Vercel Preview Deployment** for safe testing before merging.

---

## 2. Vercel Configuration (`vercel.json`)

TradeXP deploys on Vercel as a hybrid static frontend with Node.js Serverless Functions:
- **Clean URLs**: `cleanUrls: true` enables accessing `/dashboard` without requiring `.html`.
- **Redirects**: Legacy routes such as `/home` and `/course-journey` redirect directly to their canonical destinations (`/` and `/dashboard.html` respectively).
- **Security Headers**: No-cache headers for HTML files ensure users always receive the latest assets without stale browser caching.

---

## 3. Environment Variables

Configure the following environment variables in the **Vercel Project Dashboard** (under Settings → Environment Variables):

| Variable Name | Environment | Description |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Production & Preview | Google Gemini API key used server-side by `/api/ai-chat.js`. |
| `SUPABASE_URL` | Production & Preview | Supabase project URL (e.g. `https://xyz.supabase.co`). |
| `SUPABASE_ANON_KEY` | Production & Preview | Supabase public anon key distributed safely via `/api/auth-config`. |
| `SUPABASE_SERVICE_ROLE_KEY` | Production (Optional) | Administrative key for server-side telemetry and sync reconciliation. |

> [!CAUTION]
> Never commit `.env` files or log secret variables in console output or artifacts.

---

## 4. Rollback Procedure

If a critical defect occurs in production:
1. Open the [Vercel Deployments Dashboard](https://vercel.com/).
2. Locate the previous known good deployment SHA.
3. Click the three dots menu (`...`) and select **Instant Rollback**.
4. In Git, revert the commit on `main` and push:
   ```bash
   git revert <BAD_COMMIT_SHA>
   git push origin main
   ```

