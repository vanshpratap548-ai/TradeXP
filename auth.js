/* 
================================================================
   TRADEXP SECURE AUTHENTICATION & SESSION CONTROLLER
   - Supabase Auth as single source of truth (Google OAuth)
   - Isolated Guest Demo Mode (clearly labeled, namespaced sandbox)
   - Slide-in Right Login Panel (Desktop) & Bottom Sheet (Mobile)
   - Route Protection Guard with Attempted Feature Context
   - Universal DOM Synchronization (Navbar, Profiles, Timers)
   - Global API: window.TradeXPAuth
================================================================
*/

(function(window) {
  'use strict';

  const STORAGE_SESSION_KEY = 'tradexp_session';
  const STORAGE_DEMO_KEY = 'tradexp_demo_active';
  const TWO_HOURS_MS = 120 * 60 * 1000;

  function buildUserSession(user, session) {
    if (!user) return null;
    const meta = user.user_metadata || {};
    const appMeta = user.app_metadata || {};
    const avatar = meta.avatar_url || meta.picture || '';
    const fullName = meta.full_name || meta.name || (user.email ? user.email.split('@')[0] : 'Trader');
    const role = appMeta.role || 'user';
    return {
      id: user.id,
      name: fullName,
      email: user.email,
      avatar: avatar,
      role: role,
      accessToken: session?.access_token || '',
      isDemo: false,
      loginTime: Date.now()
    };
  }

  const Auth = {
    _initialized: false,
    _authStateListeners: [],

    // 1. Session Retrieval & Validation
    getCurrentUser: function() {
      try {
        const raw = localStorage.getItem(STORAGE_SESSION_KEY);
        if (!raw) return null;
        const session = JSON.parse(raw);
        if (!session) return null;

        // If Demo mode session, verify expiration
        if (session.isDemo) {
          const now = Date.now();
          if (session.expiresAt && now >= session.expiresAt) {
            this.clearSession();
            return null;
          }
          return session;
        }

        // Authenticated Supabase session
        if (session.id && session.email) {
          return session;
        }

        return null;
      } catch (e) {
        this.clearSession();
        return null;
      }
    },

    isLoggedIn: function() {
      return Boolean(this.getCurrentUser());
    },

    isDemoMode: function() {
      const user = this.getCurrentUser();
      return Boolean(user && user.isDemo);
    },

    isAdmin: function() {
      const user = this.getCurrentUser();
      if (!user || user.isDemo) return false;
      // Admin verification: must be authenticated and carry verified admin role
      return user.role === 'admin' || (user.app_metadata && user.app_metadata.role === 'admin');
    },

    getStorageNamespace: function() {
      const user = this.getCurrentUser();
      if (!user) return 'tradexp_guest_';
      if (user.isDemo) return 'tradexp_demo_';
      return 'tradexp_user_' + user.id + '_';
    },

    getRemainingTimeMs: function() {
      const user = this.getCurrentUser();
      if (!user || !user.expiresAt) return 0;
      return Math.max(0, user.expiresAt - Date.now());
    },

    getFormattedCountdown: function() {
      const ms = this.getRemainingTimeMs();
      if (ms <= 0) return '00:00:00';
      const totalSeconds = Math.floor(ms / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      const pad = (n) => String(n).padStart(2, '0');
      return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    },

    // 2. Clear Session State
    clearSession: function() {
      localStorage.removeItem(STORAGE_SESSION_KEY);
      localStorage.removeItem(STORAGE_DEMO_KEY);
      sessionStorage.removeItem('tradexp_admin_auth');
      window.dispatchEvent(new CustomEvent('tradexp:authchange', { detail: null }));
    },

    // 3. Start Isolated Guest Demo Mode
    startDemoMode: function(options = { redirect: true, returnUrl: 'dashboard.html' }) {
      const now = Date.now();
      const demoSession = {
        id: 'demo_' + now,
        name: 'Demo Trader',
        email: 'demo@tradexp.app',
        avatar: '',
        role: 'guest',
        isDemo: true,
        loginTime: now,
        expiresAt: now + TWO_HOURS_MS,
        xp: 150,
        streak: 1
      };

      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(demoSession));
      localStorage.setItem(STORAGE_DEMO_KEY, 'true');

      window.dispatchEvent(new CustomEvent('tradexp:authchange', { detail: demoSession }));
      this.renderNavAuthStates();
      this.syncUserAcrossDom();
      this.closeLoginDrawer();

      if (options.redirect) {
        window.location.href = options.returnUrl || 'dashboard.html';
      }

      return { success: true, user: demoSession };
    },

    // 4. Exit Demo Mode
    exitDemoMode: function() {
      this.clearSession();
      // Remove demo-specific cached sandbox data
      try {
        localStorage.removeItem('tradexp_demo_portfolio');
        localStorage.removeItem('tradexp_demo_watchlist');
      } catch (e) {}

      window.location.href = 'index.html';
    },

    // 5. Sign In With Google via Supabase OAuth
    signInWithGoogle: async function(returnUrl) {
      if (window.TradeXPSupabase) {
        await window.TradeXPSupabase.ready();
      }

      if (!window.TradeXPSupabase || !window.TradeXPSupabase.isConfigured()) {
        const errorMsg = 'Supabase environment is not yet configured in Vercel. Please add SUPABASE_URL and SUPABASE_ANON_KEY in Vercel Project Settings > Environment Variables, or explore via Guest Demo Mode.';
        this.showDrawerAlert(errorMsg, 'error');
        return { success: false, error: errorMsg };
      }

      const redirectTarget = returnUrl || window.location.pathname;
      return await window.TradeXPSupabase.signInWithGoogle(redirectTarget);
    },

    // 6. Complete Logout
    logout: async function(redirectUrl) {
      if (window.TradeXPSupabase) {
        await window.TradeXPSupabase.signOut();
      }
      this.clearSession();
      window.location.href = redirectUrl || 'index.html';
    },

    // 7. Premium Slide-In Authentication Drawer
    injectLoginDrawer: function() {
      if (document.getElementById('tradexp-auth-drawer-root')) return;

      const drawerHtml = `
        <div id="tradexp-auth-drawer-root" class="auth-drawer-backdrop" aria-hidden="true">
          <div class="auth-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="auth-drawer-title">
            
            <!-- Close Button -->
            <button type="button" class="auth-drawer-close-btn" id="auth-drawer-close" aria-label="Close login panel">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <!-- Brand Header -->
            <div class="auth-drawer-header">
              <div class="auth-drawer-logo-badge">
                <img src="logo.png?v=2" alt="TradeXP Logo" width="40" height="34" class="tradexp-brand-icon">
              </div>
              <h2 class="auth-drawer-title" id="auth-drawer-title">Welcome to Trade<span style="color: #12BFA5;">XP</span></h2>
              <p class="auth-drawer-subtitle">Your financial learning journey starts here.</p>
            </div>

            <!-- Protected Feature Context Banner (Shown when redirected from a feature) -->
            <div id="auth-drawer-context" class="auth-feature-context hidden">
              <div class="feature-context-icon">🔒</div>
              <div class="feature-context-text">
                <strong id="auth-feature-name">Protected Feature</strong>
                <span>Please sign in or launch the Demo Sandbox to access this module.</span>
              </div>
            </div>

            <!-- Error / Status Notice -->
            <div id="auth-drawer-alert" class="auth-drawer-alert hidden" role="alert">
              <span id="auth-drawer-alert-text"></span>
            </div>

            <!-- Authentication Actions -->
            <div class="auth-drawer-actions">
              
              <!-- 1. Google OAuth Button -->
              <button type="button" class="btn-auth-google" id="btn-auth-google">
                <svg class="google-svg-icon" viewBox="0 0 24 24" width="20" height="20">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span>Continue with Google</span>
              </button>

              <div class="auth-drawer-divider">
                <span>or explore without an account</span>
              </div>

              <!-- 2. Guest Demo Mode Button -->
              <button type="button" class="btn-auth-demo" id="btn-auth-demo">
                <span class="demo-icon">🎮</span>
                <span>Explore Guest Demo</span>
                <span class="demo-tag">Sandbox</span>
              </button>

              <!-- 3. Back to Homepage Button -->
              <button type="button" class="btn-auth-back" id="btn-auth-back">
                Back to Homepage
              </button>

            </div>

            <!-- Footer Compliance Notice -->
            <div class="auth-drawer-footer">
              <p>
                By continuing, you acknowledge that TradeXP is an educational platform. Virtual paper trading involves zero real capital risk.
              </p>
            </div>

          </div>
        </div>
      `;

      const div = document.createElement('div');
      div.innerHTML = drawerHtml;
      document.body.appendChild(div.firstElementChild);

      // Bind events
      const backdrop = document.getElementById('tradexp-auth-drawer-root');
      const closeBtn = document.getElementById('auth-drawer-close');
      const backBtn = document.getElementById('btn-auth-back');
      const googleBtn = document.getElementById('btn-auth-google');
      const demoBtn = document.getElementById('btn-auth-demo');

      const closeHandler = () => this.closeLoginDrawer();
      if (closeBtn) closeBtn.addEventListener('click', closeHandler);
      if (backBtn) backBtn.addEventListener('click', closeHandler);
      if (backdrop) {
        backdrop.addEventListener('click', (e) => {
          if (e.target === backdrop) closeHandler();
        });
      }

      if (googleBtn) {
        googleBtn.addEventListener('click', async () => {
          googleBtn.disabled = true;
          googleBtn.classList.add('loading');
          const targetUrl = backdrop.getAttribute('data-return-url') || 'dashboard.html';
          const res = await this.signInWithGoogle(targetUrl);
          if (!res.success) {
            googleBtn.disabled = false;
            googleBtn.classList.remove('loading');
            this.showDrawerAlert(res.error, 'error');
          }
        });
      }

      if (demoBtn) {
        demoBtn.addEventListener('click', () => {
          const targetUrl = backdrop.getAttribute('data-return-url') || 'dashboard.html';
          this.startDemoMode({ redirect: true, returnUrl: targetUrl });
        });
      }

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop && backdrop.classList.contains('active')) {
          closeHandler();
        }
      });
    },

    openLoginDrawer: function(options = {}) {
      this.injectLoginDrawer();
      const backdrop = document.getElementById('tradexp-auth-drawer-root');
      const contextEl = document.getElementById('auth-drawer-context');
      const featureNameEl = document.getElementById('auth-feature-name');
      const alertBox = document.getElementById('auth-drawer-alert');

      if (alertBox) alertBox.classList.add('hidden');

      if (options.featureName && contextEl && featureNameEl) {
        featureNameEl.textContent = options.featureName;
        contextEl.classList.remove('hidden');
      } else if (contextEl) {
        contextEl.classList.add('hidden');
      }

      if (backdrop) {
        backdrop.setAttribute('data-return-url', options.returnUrl || window.location.pathname);
        backdrop.classList.add('active');
        backdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    },

    closeLoginDrawer: function() {
      const backdrop = document.getElementById('tradexp-auth-drawer-root');
      if (backdrop) {
        backdrop.classList.remove('active');
        backdrop.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    },

    showDrawerAlert: function(message, type = 'error') {
      const alertBox = document.getElementById('auth-drawer-alert');
      const alertText = document.getElementById('auth-drawer-alert-text');
      if (alertBox && alertText) {
        alertText.textContent = message;
        alertBox.className = `auth-drawer-alert ${type}`;
        alertBox.classList.remove('hidden');
      }
    },

    // 8. Route Protection Guard
    // Call on protected pages (dashboard, paper-trading, etc.)
    requireAuth: function(featureName = 'Protected Module') {
      const user = this.getCurrentUser();
      if (!user) {
        // Intercept and present slide-in drawer
        this.openLoginDrawer({ featureName: featureName, returnUrl: window.location.pathname });
        return false;
      }
      return true;
    },

    // 9. Sync User Profile across Navbar and DOM
    syncUserAcrossDom: function() {
      const user = this.getCurrentUser();
      const isDemo = this.isDemoMode();

      // Navbar session timer & countdown
      const timerEls = document.querySelectorAll('.guest-countdown-timer, #hero-countdown-timer');
      const countdownStr = this.getFormattedCountdown();
      timerEls.forEach(el => { el.textContent = countdownStr; });

      // Live clock updates
      const now = new Date();
      const clockStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
      document.querySelectorAll('.live-clock-time, #dashboard-clock-time, #header-clock-time').forEach(el => {
        el.textContent = clockStr;
      });

      // Name & Avatar sync
      const nameEls = document.querySelectorAll('#home-user-name, .current-user-display-name, .nav-user-name, #dashboard-profile-name, #leaderboard-user-name');
      const avatarEls = document.querySelectorAll('#home-user-avatar, .user-avatar-circle, #dashboard-avatar-circle, #leaderboard-user-avatar, #research-user-avatar');
      const popoverNameEls = document.querySelectorAll('#popover-full-name, #dropdown-user-name');
      const popoverStatusEls = document.querySelectorAll('.popover-status');
      const popoverEmailEls = document.querySelectorAll('#popover-user-email, .popover-email');

      if (user) {
        const displayName = user.name || (user.email ? user.email.split('@')[0] : 'Trader');
        const firstName = displayName.split(' ')[0] || displayName;
        const initials = displayName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'TR';

        nameEls.forEach(el => { el.textContent = firstName.toUpperCase(); });
        popoverNameEls.forEach(el => { el.textContent = displayName; });
        
        // Email sync
        popoverEmailEls.forEach(el => {
          el.textContent = user.email || '';
          el.style.display = user.email ? 'block' : 'none';
        });

        // Avatar sync
        avatarEls.forEach(el => {
          if (user.avatar) {
            el.innerHTML = `<img src="${user.avatar}" alt="${displayName}" class="tradexp-avatar-photo" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;">`;
          } else {
            el.textContent = initials;
          }
        });

        popoverStatusEls.forEach(el => {
          if (isDemo) {
            el.innerHTML = '<span style="color:#F59E0B;">●</span> Demo Sandbox Active';
          } else {
            el.innerHTML = `<span style="color:#10B981;">●</span> Verified Google Account`;
          }
        });
      } else {
        nameEls.forEach(el => { el.textContent = 'SIGN IN'; });
        popoverNameEls.forEach(el => { el.textContent = 'Guest Visitor'; });
        popoverEmailEls.forEach(el => { el.style.display = 'none'; });
        avatarEls.forEach(el => { el.textContent = 'XP'; });
        popoverStatusEls.forEach(el => {
          el.innerHTML = '<span style="color:#94A3B8;">●</span> Not Signed In';
        });
      }
    },

    // 10. Update Navigation Elements (Logged in vs Logged out)
    renderNavAuthStates: function() {
      const user = this.getCurrentUser();
      const isDemo = this.isDemoMode();

      // Trigger custom auth event
      window.dispatchEvent(new CustomEvent('tradexp:authchange', { detail: user }));

      // Demo Mode Banner injection if in Demo mode
      this.renderDemoModeBanner(isDemo);

      // Hero action CTA update on index
      const heroCtaContainer = document.getElementById('hero-auth-cta-container');
      if (heroCtaContainer) {
        if (user) {
          const firstName = user.name.split(' ')[0] || 'Trader';
          heroCtaContainer.innerHTML = `
            <a href="dashboard.html" class="btn btn-primary" style="padding: 14px 32px; font-size: 1.05rem;">
              <span>Go to Dashboard (${firstName})</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
            <a href="#overview" class="btn btn-secondary" style="padding: 14px 28px;">
              <span>Explore TradeXP</span>
            </a>
          `;
        } else {
          heroCtaContainer.innerHTML = `
            <button type="button" class="btn btn-primary" id="btn-hero-start-learning" style="padding: 14px 32px; font-size: 1.05rem;">
              <span>Start Learning</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
            <a href="#overview" class="btn btn-secondary" style="padding: 14px 28px;">
              <span>Explore TradeXP</span>
            </a>
          `;
          const btnHeroStart = document.getElementById('btn-hero-start-learning');
          if (btnHeroStart) {
            btnHeroStart.addEventListener('click', () => {
              this.openLoginDrawer({ featureName: 'TradeXP Academy & Courses' });
            });
          }
        }
      }
    },

    // 11. Persistent Demo Mode Notification Banner
    renderDemoModeBanner: function(isDemo) {
      let banner = document.getElementById('tradexp-demo-mode-banner');
      if (isDemo) {
        if (!banner) {
          banner = document.createElement('div');
          banner.id = 'tradexp-demo-mode-banner';
          banner.className = 'tradexp-demo-floating-banner';
          banner.innerHTML = `
            <div class="demo-banner-content">
              <span class="demo-pill-badge">🎮 DEMO MODE</span>
              <span class="demo-banner-text">You are exploring TradeXP with simulated sandbox data.</span>
              <button type="button" class="btn-exit-demo" id="btn-exit-demo-banner">Exit Demo</button>
            </div>
          `;
          document.body.appendChild(banner);

          const exitBtn = document.getElementById('btn-exit-demo-banner');
          if (exitBtn) {
            exitBtn.addEventListener('click', () => this.exitDemoMode());
          }
        }
      } else if (banner) {
        banner.remove();
      }
    },

    // 12. Setup Universal Logout Button Listeners
    setupLogoutListeners: function() {
      document.addEventListener('click', (e) => {
        const target = e.target.closest('#btn-home-logout, #dashboard-logout-link, .logout-item button, [data-action="logout"]');
        if (target) {
          e.preventDefault();
          const isDemo = this.isDemoMode();
          const msg = isDemo 
            ? 'Exit the Demo Sandbox and return to homepage?' 
            : 'Are you sure you want to sign out of TradeXP?';
          if (confirm(msg)) {
            this.logout('index.html');
          }
        }
      });
    },

    // 13. Initialization
    init: async function() {
      if (this._initialized) return;
      this._initialized = true;

      // Handle OAuth redirect callback tokens in URL (e.g. #access_token=... or ?code=...)
      if (window.TradeXPSupabase) {
        await window.TradeXPSupabase.ready();

        try {
          const session = await window.TradeXPSupabase.getSession();
          if (session && session.user) {
            const authenticatedSession = buildUserSession(session.user, session);
            localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(authenticatedSession));
            localStorage.removeItem(STORAGE_DEMO_KEY);
            if (window.TradeXPSupabase.cleanOAuthUrlParams) {
              window.TradeXPSupabase.cleanOAuthUrlParams();
            }
          }
        } catch (err) {
          console.warn('[TradeXP Auth] Session handshake note:', err);
        }

        // Listen for Supabase auth changes (SIGN IN, REFRESH, INITIAL SESSION, SIGN OUT)
        window.TradeXPSupabase.onAuthStateChange((event, session) => {
          if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION' || event === 'TOKEN_REFRESHED') && session && session.user) {
            const newSession = buildUserSession(session.user, session);
            localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(newSession));
            localStorage.removeItem(STORAGE_DEMO_KEY);
            if (window.TradeXPSupabase.cleanOAuthUrlParams) {
              window.TradeXPSupabase.cleanOAuthUrlParams();
            }
            this.renderNavAuthStates();
            this.syncUserAcrossDom();
          } else if (event === 'SIGNED_OUT') {
            this.clearSession();
            this.renderNavAuthStates();
            this.syncUserAcrossDom();
          }
        });
      }

      this.renderNavAuthStates();
      this.syncUserAcrossDom();
      this.setupLogoutListeners();

      // Set live clock and session timer interval
      setInterval(() => {
        this.syncUserAcrossDom();
      }, 1000);

      // Start periodic 60-second real-time activity heartbeat ping
      this.initHeartbeat();
    },

    // 14. Real-Time Activity Tracking
    initHeartbeat: function() {
      const sendPing = () => {
        const user = this.getCurrentUser();
        if (!user || user.isDemo) return;
        if (document.visibilityState !== 'visible') return;

        let sessId = sessionStorage.getItem('tradexp_session_id');
        if (!sessId) {
          sessId = 'sess_' + Math.random().toString(36).slice(2, 10);
          sessionStorage.setItem('tradexp_session_id', sessId);
        }

        const payload = {
          sessionId: sessId,
          currentPage: window.location.pathname || '/',
          isActiveTab: document.visibilityState === 'visible'
        };

        fetch('/api/track/ping', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': user.accessToken ? `Bearer ${user.accessToken}` : ''
          },
          body: JSON.stringify(payload)
        }).catch(() => {});
      };

      // Send initial ping after short settle period
      setTimeout(sendPing, 3000);

      // Repeat every 60 seconds
      setInterval(sendPing, 60000);

      // Trigger when returning to tab
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          sendPing();
        }
      });
    }
  };

  // Auto-initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Auth.init());
  } else {
    Auth.init();
  }

  window.TradeXPAuth = Auth;

})(window);
