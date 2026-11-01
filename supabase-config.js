/**
 * TradeXP Supabase Client Configuration & Auth Integration
 * 
 * Secure Client-Side Supabase Authentication:
 * - Uses Supabase Auth as the single source of truth.
 * - Reads SUPABASE_URL and SUPABASE_ANON_KEY from window.TRADEXP_CONFIG or environment variables.
 * - Never exposes secret keys or service-role keys.
 * - Provides robust Google OAuth authentication and session state listeners.
 */

(function(window) {
  'use strict';

  // Read environment variables or runtime configuration safely
  const config = window.TRADEXP_CONFIG || {};
  
  const SUPABASE_URL = config.SUPABASE_URL || 
                       (typeof process !== 'undefined' && process.env && process.env.SUPABASE_URL) || 
                       window.ENV_SUPABASE_URL || 
                       '';

  const SUPABASE_ANON_KEY = config.SUPABASE_ANON_KEY || 
                            (typeof process !== 'undefined' && process.env && process.env.SUPABASE_ANON_KEY) || 
                            window.ENV_SUPABASE_ANON_KEY || 
                            '';

  let supabaseClient = null;

  // Initialize Supabase client if SDK is loaded and keys are present
  function initSupabase() {
    if (supabaseClient) return supabaseClient;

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
        return supabaseClient;
      } catch (err) {
        console.warn('[TradeXP Supabase] Failed to initialize client:', err);
        return null;
      }
    }
    return null;
  }

  const SupabaseAuth = {
    getUrl: () => SUPABASE_URL,
    
    isConfigured: function() {
      return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && SUPABASE_URL.startsWith('https://'));
    },

    getClient: function() {
      return initSupabase();
    },

    // Sign in with Google OAuth using current origin as redirect
    signInWithGoogle: async function(returnPath) {
      const client = initSupabase();
      if (!client) {
        return {
          success: false,
          error: 'Supabase credentials are not configured in this environment. Please configure SUPABASE_URL and SUPABASE_ANON_KEY or use Guest Demo Mode.'
        };
      }

      try {
        const redirectTo = new URL(returnPath || 'dashboard.html', window.location.origin).href;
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

    // Subscribe to authentication state changes
    onAuthStateChange: function(callback) {
      const client = initSupabase();
      if (!client) return { unsubscribe: () => {} };
      
      const { data: { subscription } } = client.auth.onAuthStateChange((event, session) => {
        if (typeof callback === 'function') {
          callback(event, session);
        }
      });
      return subscription;
    }
  };

  // Expose globally
  window.TradeXPSupabase = SupabaseAuth;

  // Initialize immediately if credentials already present
  if (typeof window !== 'undefined') {
    initSupabase();
  }

})(window);
