/**
 * TradeXP Supabase Client Configuration & Auth Integration
 * 
 * Secure Client-Side Supabase Authentication:
 * - Uses Supabase Auth as the single source of truth.
 * - Reads SUPABASE_URL and SUPABASE_ANON_KEY from window.TRADEXP_CONFIG,
 *   or dynamically fetches them from /api/auth-config (Vercel Serverless Function).
 * - Never exposes secret keys or service-role keys.
 * - Provides Google OAuth authentication, session state listeners, and server-side admin validation.
 */

(function(window) {
  'use strict';

  let SUPABASE_URL = '';
  let SUPABASE_ANON_KEY = '';
  let supabaseClient = null;
  let initPromise = null;

  // Extract from window config if present
  function loadStaticConfig() {
    const config = window.TRADEXP_CONFIG || {};
    SUPABASE_URL = config.SUPABASE_URL || 
                   (typeof process !== 'undefined' && process.env && process.env.SUPABASE_URL) || 
                   window.ENV_SUPABASE_URL || 
                   '';

    SUPABASE_ANON_KEY = config.SUPABASE_ANON_KEY || 
                        (typeof process !== 'undefined' && process.env && process.env.SUPABASE_ANON_KEY) || 
                        window.ENV_SUPABASE_ANON_KEY || 
                        '';
  }

  loadStaticConfig();

  // Initialize Supabase client if SDK is loaded and keys are present
  function initSupabase() {
    if (supabaseClient) return supabaseClient;

    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      loadStaticConfig();
    }

    if (typeof window.supabase !== 'undefined' && SUPABASE_URL && SUPABASE_ANON_KEY) {
      try {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
            storageKey: 'tradexp_supabase_auth'
          }
        });
        window.dispatchEvent(new CustomEvent('tradexp:supabase_ready', { detail: { client: supabaseClient } }));
        return supabaseClient;
      } catch (err) {
        console.warn('[TradeXP Supabase] Failed to initialize client:', err);
        return null;
      }
    }
    return null;
  }

  // Fetch dynamic config from /api/auth-config if not provided statically
  async function fetchAuthConfig() {
    if (initPromise) return initPromise;

    initPromise = (async () => {
      // If already configured, init immediately
      if (SUPABASE_URL && SUPABASE_ANON_KEY) {
        return initSupabase();
      }

      // Try fetching from serverless API
      try {
        const resp = await fetch('/api/auth-config');
        if (resp.ok) {
          const data = await resp.json();
          if (data && data.supabaseUrl && data.supabaseAnonKey) {
            SUPABASE_URL = data.supabaseUrl.trim();
            SUPABASE_ANON_KEY = data.supabaseAnonKey.trim();
            window.TRADEXP_CONFIG = window.TRADEXP_CONFIG || {};
            window.TRADEXP_CONFIG.SUPABASE_URL = SUPABASE_URL;
            window.TRADEXP_CONFIG.SUPABASE_ANON_KEY = SUPABASE_ANON_KEY;
            return initSupabase();
          }
        }
      } catch (e) {
        // Fallback for static/offline previews
      }

      return initSupabase();
    })();

    return initPromise;
  }

  const SupabaseAuth = {
    getUrl: () => SUPABASE_URL,
    
    isConfigured: function() {
      return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && SUPABASE_URL.startsWith('https://'));
    },

    getClient: function() {
      return initSupabase();
    },

    init: function() {
      return fetchAuthConfig();
    },

    ready: function() {
      return fetchAuthConfig();
    },

    // Sign in with Google OAuth using current origin as redirect
    signInWithGoogle: async function(returnPath) {
      await fetchAuthConfig();
      const client = initSupabase();
      if (!client) {
        return {
          success: false,
          error: 'Supabase credentials are not configured in Vercel. Please add SUPABASE_URL and SUPABASE_ANON_KEY in Vercel Project Settings > Environment Variables, or use Guest Demo Mode.'
        };
      }

      try {
        const targetPath = returnPath || 'dashboard.html';
        const redirectTo = new URL(targetPath, window.location.origin).href;
        
        const { data, error } = await client.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: redirectTo,
            queryParams: {
              access_type: 'offline',
              prompt: 'consent'
            }
          }
        });

        if (error) throw error;
        return { success: true, data };
      } catch (err) {
        console.error('[TradeXP Supabase] Google Sign-in error:', err);
        return { success: false, error: err.message || 'Google Sign-in failed. Please try again.' };
      }
    },

    // Sign out from Supabase
    signOut: async function() {
      const client = initSupabase();
      if (client) {
        try {
          await client.auth.signOut();
        } catch (err) {
          console.warn('[TradeXP Supabase] Sign-out warning:', err);
        }
      }
      return { success: true };
    },

    // Get current authenticated session
    getSession: async function() {
      await fetchAuthConfig();
      const client = initSupabase();
      if (!client) return null;
      try {
        const { data: { session }, error } = await client.auth.getSession();
        if (error || !session) return null;
        return session;
      } catch (err) {
        return null;
      }
    },

    // Get current authenticated user
    getUser: async function() {
      await fetchAuthConfig();
      const client = initSupabase();
      if (!client) return null;
      try {
        const { data: { user }, error } = await client.auth.getUser();
        if (error || !user) return null;
        return user;
      } catch (err) {
        return null;
      }
    },

    // Server-enforced admin verification API
    verifyAdminServer: async function(token) {
      if (!token) return { authorized: false, error: 'No session token provided.' };
      try {
        const res = await fetch('/api/admin-verify', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        const data = await res.json();
        return data;
      } catch (e) {
        return { authorized: false, error: 'Server verification network request failed: ' + e.message };
      }
    },

    // Subscribe to authentication state changes
    onAuthStateChange: function(callback) {
      const client = initSupabase();
      if (!client) {
        // If not ready yet, wait for supabase ready event
        window.addEventListener('tradexp:supabase_ready', () => {
          const c = initSupabase();
          if (c) {
            c.auth.onAuthStateChange((event, session) => {
              if (typeof callback === 'function') callback(event, session);
            });
          }
        }, { once: true });
        return { unsubscribe: () => {} };
      }
      
      const { data: { subscription } } = client.auth.onAuthStateChange((event, session) => {
        if (typeof callback === 'function') {
          callback(event, session);
        }
      });
      return subscription;
    },

    // Clean OAuth hash/query tokens from address bar without page reload
    cleanOAuthUrlParams: function() {
      const hasHash = window.location.hash && (window.location.hash.includes('access_token=') || window.location.hash.includes('refresh_token='));
      const hasSearch = window.location.search && (window.location.search.includes('code=') || window.location.search.includes('error='));
      if (hasHash || hasSearch) {
        const cleanUrl = window.location.pathname;
        window.history.replaceState(null, document.title, cleanUrl);
      }
    }
  };

  // Expose globally
  window.TradeXPSupabase = SupabaseAuth;

  // Immediately kick off initialization
  if (typeof window !== 'undefined') {
    fetchAuthConfig();
  }

})(window);
