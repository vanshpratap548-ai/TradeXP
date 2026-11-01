/**
 * TradeXP Authentication Configuration API (Vercel Serverless Function)
 * 
 * Safely bridges public Supabase environment variables from Vercel to the browser.
 * - NEVER exposes secret keys, service-role keys, or OAuth client secrets.
 * - Only serves the public SUPABASE_URL and SUPABASE_ANON_KEY (intended for client-side use).
 * 
 * Supported Endpoints:
 * - GET /api/auth-config (returns JSON)
 * - GET /api/auth-config?format=js (returns executable JavaScript that injects window.TRADEXP_CONFIG)
 */

export default async function handler(req, res) {
  // CORS & Security Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Read environment variables securely
  const supabaseUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
  const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();

  // If format=js requested, return valid JS to load as a <script>
  if (req.query && req.query.format === 'js') {
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    const safeJs = `/** TradeXP Dynamic Runtime Supabase Config */
(function() {
  window.TRADEXP_CONFIG = window.TRADEXP_CONFIG || {};
  window.TRADEXP_CONFIG.SUPABASE_URL = ${JSON.stringify(supabaseUrl)};
  window.TRADEXP_CONFIG.SUPABASE_ANON_KEY = ${JSON.stringify(supabaseAnonKey)};
  if (window.TradeXPSupabase && typeof window.TradeXPSupabase.init === 'function') {
    window.TradeXPSupabase.init();
  }
})();`;
    return res.status(200).send(safeJs);
  }

  // Default: Return JSON
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  return res.status(200).json({
    supabaseUrl,
    supabaseAnonKey,
    isConfigured: Boolean(supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('https://'))
  });
}

