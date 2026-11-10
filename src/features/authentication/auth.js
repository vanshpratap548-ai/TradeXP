/* 
================================================================
   TRADEXP SECURE AUTHENTICATION & SESSION CONTROLLER (V3.0)
   - Supabase Auth as single source of truth (Google OAuth & Email/Password)
   - Separate Login & Sign Up experiences with smooth tab transitions
   - Stuck Google Account / Sign-In Loop recovery (select_account prompt)
   - Switch Google Account and Cancel Sign-In controls
   - Unbreakable Page Scrolling (safe modal lock / unlock)
   - Smart Navbar State (Login/Sign Up when logged out, Profile when logged in)
   - Universal DOM Synchronization & 60-Second Real-Time Telemetry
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
    _authTimeout: null,

    // 1. Session Retrieval & Validation
    getCurrentUser: function() {
      try {
        const raw = localStorage.getItem(STORAGE_SESSION_KEY);
        if (raw) {
          const session = JSON.parse(raw);
          if (session) {
            // If Demo mode session, verify expiration
            if (session.isDemo) {
              const now = Date.now();
              if (session.expiresAt && now >= session.expiresAt) {
                this.clearSession();
                return null;
              }
              return session;
            }

            // Authenticated Supabase session: requires valid id and email/name
            if (session.id && (session.email || session.name)) {
              return session;
            }
          }
        }

        // Direct fallback: check if Supabase stored an active auth token in localStorage
        const rawSb = localStorage.getItem('tradexp_supabase_auth');
        if (rawSb) {
          const sbSession = JSON.parse(rawSb);
          const u = sbSession?.user || sbSession?.currentSession?.user;
          const s = sbSession?.currentSession || sbSession;
          if (u && u.id) {
            const built = buildUserSession(u, s);
            if (built) {
              localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(built));
              return built;
            }
          }
        }

        return null;
      } catch (e) {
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

    // 2. Clear Session State (Total Clean-Up)
    clearSession: function() {
      localStorage.removeItem(STORAGE_SESSION_KEY);
      localStorage.removeItem(STORAGE_DEMO_KEY);
      sessionStorage.removeItem('tradexp_admin_auth');
      sessionStorage.removeItem('tradexp_session_id');

      // Clear cached DOM state immediately to prevent stale displays (e.g. Khushi)
      this.resetUserDisplayDom();
      window.dispatchEvent(new CustomEvent('tradexp:authchange', { detail: null }));
    },

    resetUserDisplayDom: function() {
      const nameEls = document.querySelectorAll('#home-user-name, .current-user-display-name, .nav-user-name, #dashboard-profile-name, #leaderboard-user-name');
      const avatarEls = document.querySelectorAll('#home-user-avatar, .user-avatar-circle, #dashboard-avatar-circle, #leaderboard-user-avatar, #research-user-avatar');
      const popoverNameEls = document.querySelectorAll('#popover-full-name, #dropdown-user-name');
      const popoverEmailEls = document.querySelectorAll('#popover-user-email, .popover-email');
      const popoverStatusEls = document.querySelectorAll('.popover-status');

      nameEls.forEach(el => { el.textContent = ''; });
      popoverNameEls.forEach(el => { el.textContent = 'Guest Visitor'; });
      popoverEmailEls.forEach(el => { el.style.display = 'none'; el.textContent = ''; });
      avatarEls.forEach(el => { el.innerHTML = 'XP'; });
      popoverStatusEls.forEach(el => {
        el.innerHTML = '<span style="color:#94A3B8;">●</span> Not Signed In';
      });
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
      this.syncAuthState(demoSession, false);
      this.closeLoginDrawer();

      if (options.redirect) {
        window.location.href = options.returnUrl || 'dashboard.html';
      }

      return { success: true, user: demoSession };
    },

    // 4. Exit Demo Mode
    exitDemoMode: function() {
      this.clearSession();
      try {
        localStorage.removeItem('tradexp_demo_portfolio');
        localStorage.removeItem('tradexp_demo_watchlist');
      } catch (e) {}

      window.location.href = 'index.html';
    },

    // 5. Google Sign In with explicit account picker
    signInWithGoogle: async function(returnUrl, options = {}) {
      if (window.TradeXPSupabase) {
        await window.TradeXPSupabase.ready();
      }

      if (!window.TradeXPSupabase || !window.TradeXPSupabase.isConfigured()) {
        const errorMsg = 'Supabase environment is not yet configured in Vercel. Please add SUPABASE_URL and SUPABASE_ANON_KEY in Vercel Project Settings > Environment Variables, or explore via Guest Demo Mode.';
        this.showDrawerAlert(errorMsg, 'error');
        return { success: false, error: errorMsg };
      }

      const redirectTarget = returnUrl || window.location.pathname;
      return await window.TradeXPSupabase.signInWithGoogle(redirectTarget, options);
    },

    // Switch Google Account
    switchGoogleAccount: async function(returnUrl) {
      if (window.TradeXPSupabase) {
        await window.TradeXPSupabase.ready();
      }
      this.clearSession();
      const redirectTarget = returnUrl || window.location.pathname;
      return await window.TradeXPSupabase.switchGoogleAccount(redirectTarget);
    },

    // 6. Complete Logout
    logout: async function(redirectUrl) {
      if (window.TradeXPSupabase) {
        await window.TradeXPSupabase.signOut();
      }
      this.clearSession();
      this.restorePageScroll();
      this.syncAuthState(null, false);
      window.location.href = redirectUrl || 'index.html';
    },

    // 7. Inject Separate Login & Sign Up Drawer Modal
    injectLoginDrawer: function() {
      if (document.getElementById('tradexp-auth-drawer-root')) return;

      const drawerHtml = `
        <div id="tradexp-auth-drawer-root" class="auth-drawer-backdrop" aria-hidden="true">
          <div class="auth-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="auth-drawer-title">
            
            <!-- Close Button -->
            <button type="button" class="auth-drawer-close-btn" id="auth-drawer-close" aria-label="Close authentication panel">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <!-- Brand Header -->
            <div class="auth-drawer-header">
              <div class="auth-drawer-logo-badge">
                <img src="logo.png?v=2" alt="TradeXP Logo" width="38" height="32" class="tradexp-brand-icon">
              </div>
              <h2 class="auth-drawer-title" id="auth-drawer-title">Trade<span style="color: #2563EB;">XP</span> Platform</h2>
              <p class="auth-drawer-subtitle" id="auth-drawer-subtitle">Your gateway to financial learning &amp; paper trading.</p>
            </div>

            <!-- Protected Feature Context Banner -->
            <div id="auth-drawer-context" class="auth-feature-context hidden">
              <div class="feature-context-icon">🔒</div>
              <div class="feature-context-text">
                <strong id="auth-feature-name">Protected Module</strong>
                <span>Sign in or create an account to access this tool.</span>
              </div>
            </div>

            <!-- Error / Status Notice -->
            <div id="auth-drawer-alert" class="auth-drawer-alert hidden" role="alert">
              <span id="auth-drawer-alert-text"></span>
            </div>

            <!-- Interactive Tab Navigation -->
            <div class="auth-tabs-nav" role="tablist">
              <button type="button" class="auth-tab-pill active" id="tab-btn-login" data-auth-tab="login" role="tab" aria-selected="true">
                Log In
              </button>
              <button type="button" class="auth-tab-pill" id="tab-btn-signup" data-auth-tab="signup" role="tab" aria-selected="false">
                Sign Up
              </button>
            </div>

            <!-- ================= VIEW 1: LOGIN (EXISTING USERS) ================= -->
            <div class="auth-form-view active" id="auth-view-login">
              <!-- Google Login -->
              <button type="button" class="btn-auth-google" id="btn-auth-google-login">
                <svg class="google-svg-icon" viewBox="0 0 24 24" width="20" height="20">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span>Continue with Google</span>
              </button>

              <div style="display: flex; justify-content: center; margin-top: 8px;">
                <button type="button" class="auth-link-btn" id="btn-switch-google-account" style="font-size: 0.82rem;">
                  🔄 Switch Google Account
                </button>
              </div>

              <div class="auth-drawer-divider">
                <span>or sign in with email</span>
              </div>

              <!-- Email Login Form -->
              <form id="form-login-email" novalidate>
                <div class="auth-input-group">
                  <label class="auth-input-label" for="login-email-input">Email Address</label>
                  <div class="auth-input-wrap">
                    <input type="email" class="auth-input-field" id="login-email-input" placeholder="trader@example.com" required autocomplete="email">
                  </div>
                </div>

                <div class="auth-input-group" style="margin-bottom: 8px;">
                  <label class="auth-input-label" for="login-pwd-input">Password</label>
                  <div class="auth-input-wrap">
                    <input type="password" class="auth-input-field" id="login-pwd-input" placeholder="Enter your password" required autocomplete="current-password">
                    <button type="button" class="auth-password-toggle-btn" id="btn-toggle-login-pwd" aria-label="Toggle password visibility">👁️</button>
                  </div>
                </div>

                <div class="auth-alt-row">
                  <span></span>
                  <button type="button" class="auth-link-btn" id="btn-forgot-password">Forgot Password?</button>
                </div>

                <button type="submit" class="btn-auth-submit" id="btn-submit-login">
                  <span>Sign In</span>
                </button>
              </form>

              <div class="auth-switch-prompt">
                Don't have an account? 
                <button type="button" class="auth-link-btn" id="link-goto-signup" style="font-weight: 700;">Sign Up</button>
              </div>

              <div class="auth-drawer-divider">
                <span>or explore without an account</span>
              </div>

              <button type="button" class="btn-auth-demo" id="btn-auth-demo-login">
                <span class="demo-icon">🎮</span>
                <span>Explore Guest Demo</span>
                <span class="demo-tag">Sandbox</span>
              </button>

              <div class="btn-cancel-auth-row">
                <button type="button" class="btn-cancel-auth" id="btn-cancel-auth-login">Cancel Sign-In</button>
              </div>
            </div>

            <!-- ================= VIEW 2: SIGN UP (NEW USERS) ================= -->
            <div class="auth-form-view" id="auth-view-signup">
              <!-- Full Name -->
              <form id="form-signup-email" novalidate>
                <div class="auth-input-group">
                  <label class="auth-input-label" for="signup-name-input">Full Name</label>
                  <div class="auth-input-wrap">
                    <input type="text" class="auth-input-field" id="signup-name-input" placeholder="e.g. Rahul Sharma" required autocomplete="name">
                  </div>
                </div>

                <div class="auth-input-group">
                  <label class="auth-input-label" for="signup-email-input">Email Address</label>
                  <div class="auth-input-wrap">
                    <input type="email" class="auth-input-field" id="signup-email-input" placeholder="trader@example.com" required autocomplete="email">
                  </div>
                </div>

                <div class="auth-input-group">
                  <label class="auth-input-label" for="signup-pwd-input">Password (min 6 characters)</label>
                  <div class="auth-input-wrap">
                    <input type="password" class="auth-input-field" id="signup-pwd-input" placeholder="Create a password" required minlength="6" autocomplete="new-password">
                    <button type="button" class="auth-password-toggle-btn" id="btn-toggle-signup-pwd" aria-label="Toggle password visibility">👁️</button>
                  </div>
                </div>

                <div class="auth-input-group">
                  <label class="auth-input-label" for="signup-confirm-pwd-input">Confirm Password</label>
                  <div class="auth-input-wrap">
                    <input type="password" class="auth-input-field" id="signup-confirm-pwd-input" placeholder="Re-enter password" required minlength="6" autocomplete="new-password">
                  </div>
                </div>

                <button type="submit" class="btn-auth-submit" id="btn-submit-signup">
                  <span>Create Account</span>
                </button>
              </form>

              <div class="auth-drawer-divider">
                <span>or sign up with Google</span>
              </div>

              <!-- Google Sign Up -->
              <button type="button" class="btn-auth-google" id="btn-auth-google-signup">
                <svg class="google-svg-icon" viewBox="0 0 24 24" width="20" height="20">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span>Sign Up with Google</span>
              </button>

              <div class="auth-switch-prompt">
                Already have an account? 
                <button type="button" class="auth-link-btn" id="link-goto-login" style="font-weight: 700;">Log In</button>
              </div>

              <div class="btn-cancel-auth-row">
                <button type="button" class="btn-cancel-auth" id="btn-cancel-auth-signup">Cancel</button>
              </div>
            </div>

            <!-- Footer Compliance Notice -->
            <div class="auth-drawer-footer">
              <p>
                TradeXP is an Indian financial education platform. Virtual trading simulation involves zero real money.
              </p>
            </div>

          </div>
        </div>
      `;

      const div = document.createElement('div');
      div.innerHTML = drawerHtml;
      document.body.appendChild(div.firstElementChild);

      this.bindDrawerEvents();
    },

    // 8. Bind All Drawer & Form Events
    bindDrawerEvents: function() {
      const backdrop = document.getElementById('tradexp-auth-drawer-root');
      const closeBtn = document.getElementById('auth-drawer-close');
      const tabLogin = document.getElementById('tab-btn-login');
      const tabSignup = document.getElementById('tab-btn-signup');
      const linkGotoSignup = document.getElementById('link-goto-signup');
      const linkGotoLogin = document.getElementById('link-goto-login');
      const cancelLoginBtn = document.getElementById('btn-cancel-auth-login');
      const cancelSignupBtn = document.getElementById('btn-cancel-auth-signup');

      // Tab Switching
      const setTab = (tab) => {
        const viewLogin = document.getElementById('auth-view-login');
        const viewSignup = document.getElementById('auth-view-signup');
        const alertBox = document.getElementById('auth-drawer-alert');
        if (alertBox) alertBox.classList.add('hidden');

        if (tab === 'signup') {
          tabSignup.classList.add('active');
          tabSignup.setAttribute('aria-selected', 'true');
          tabLogin.classList.remove('active');
          tabLogin.setAttribute('aria-selected', 'false');
          viewSignup.classList.add('active');
          viewLogin.classList.remove('active');
        } else {
          tabLogin.classList.add('active');
          tabLogin.setAttribute('aria-selected', 'true');
          tabSignup.classList.remove('active');
          tabSignup.setAttribute('aria-selected', 'false');
          viewLogin.classList.add('active');
          viewSignup.classList.remove('active');
        }
      };

      if (tabLogin) tabLogin.addEventListener('click', () => setTab('login'));
      if (tabSignup) tabSignup.addEventListener('click', () => setTab('signup'));
      if (linkGotoSignup) linkGotoSignup.addEventListener('click', () => setTab('signup'));
      if (linkGotoLogin) linkGotoLogin.addEventListener('click', () => setTab('login'));

      // Close / Cancel Handlers
      const closeHandler = () => this.closeLoginDrawer();
      if (closeBtn) closeBtn.addEventListener('click', closeHandler);
      if (cancelLoginBtn) cancelLoginBtn.addEventListener('click', closeHandler);
      if (cancelSignupBtn) cancelSignupBtn.addEventListener('click', closeHandler);
      if (backdrop) {
        backdrop.addEventListener('click', (e) => {
          if (e.target === backdrop) closeHandler();
        });
      }

      // Password visibility toggles
      const toggleLoginPwd = document.getElementById('btn-toggle-login-pwd');
      const loginPwdInput = document.getElementById('login-pwd-input');
      if (toggleLoginPwd && loginPwdInput) {
        toggleLoginPwd.addEventListener('click', () => {
          const isPwd = loginPwdInput.type === 'password';
          loginPwdInput.type = isPwd ? 'text' : 'password';
          toggleLoginPwd.textContent = isPwd ? '🙈' : '👁️';
        });
      }

      const toggleSignupPwd = document.getElementById('btn-toggle-signup-pwd');
      const signupPwdInput = document.getElementById('signup-pwd-input');
      if (toggleSignupPwd && signupPwdInput) {
        toggleSignupPwd.addEventListener('click', () => {
          const isPwd = signupPwdInput.type === 'password';
          signupPwdInput.type = isPwd ? 'text' : 'password';
          toggleSignupPwd.textContent = isPwd ? '🙈' : '👁️';
        });
      }

      // Google Sign In (Login Tab)
      const googleLoginBtn = document.getElementById('btn-auth-google-login');
      if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', async () => {
          this.setButtonLoading(googleLoginBtn, true);
          const targetUrl = backdrop.getAttribute('data-return-url') || 'dashboard.html';
          const res = await this.signInWithGoogle(targetUrl);
          if (!res.success) {
            this.setButtonLoading(googleLoginBtn, false);
            this.showDrawerAlert(res.error, 'error');
          }
        });
      }

      // Google Sign Up (Sign Up Tab)
      const googleSignupBtn = document.getElementById('btn-auth-google-signup');
      if (googleSignupBtn) {
        googleSignupBtn.addEventListener('click', async () => {
          this.setButtonLoading(googleSignupBtn, true);
          const targetUrl = backdrop.getAttribute('data-return-url') || 'dashboard.html';
          const res = await this.signInWithGoogle(targetUrl);
          if (!res.success) {
            this.setButtonLoading(googleSignupBtn, false);
            this.showDrawerAlert(res.error, 'error');
          }
        });
      }

      // Switch Google Account
      const switchGoogleBtn = document.getElementById('btn-switch-google-account');
      if (switchGoogleBtn) {
        switchGoogleBtn.addEventListener('click', async () => {
          this.setButtonLoading(switchGoogleBtn, true);
          const targetUrl = backdrop.getAttribute('data-return-url') || 'dashboard.html';
          const res = await this.switchGoogleAccount(targetUrl);
          if (!res.success) {
            this.setButtonLoading(switchGoogleBtn, false);
            this.showDrawerAlert(res.error, 'error');
          }
        });
      }

      // Email Login Submission
      const formLogin = document.getElementById('form-login-email');
      const btnSubmitLogin = document.getElementById('btn-submit-login');
      if (formLogin) {
        formLogin.addEventListener('submit', async (e) => {
          e.preventDefault();
          const email = document.getElementById('login-email-input')?.value.trim();
          const pwd = document.getElementById('login-pwd-input')?.value;

          if (!email || !pwd) {
            this.showDrawerAlert('Please enter both your email address and password.', 'error');
            return;
          }

          this.setButtonLoading(btnSubmitLogin, true);

          try {
            const res = await window.TradeXPSupabase.signInWithEmail(email, pwd);
            if (res.success && res.data?.user) {
              const session = buildUserSession(res.data.user, res.data.session);
              localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(session));
              localStorage.removeItem(STORAGE_DEMO_KEY);
              this.showDrawerAlert('Signed in successfully! Redirecting...', 'success');
              this.syncAuthState(session, false);
              setTimeout(() => {
                this.closeLoginDrawer();
                const targetUrl = backdrop.getAttribute('data-return-url') || 'dashboard.html';
                window.location.href = targetUrl;
              }, 500);
            } else {
              this.setButtonLoading(btnSubmitLogin, false);
              this.showDrawerAlert(res.error || 'Failed to sign in. Please verify your credentials.', 'error');
            }
          } catch (err) {
            this.setButtonLoading(btnSubmitLogin, false);
            this.showDrawerAlert(err.message || 'Authentication network error.', 'error');
          }
        });
      }

      // Email Sign Up Submission
      const formSignup = document.getElementById('form-signup-email');
      const btnSubmitSignup = document.getElementById('btn-submit-signup');
      if (formSignup) {
        formSignup.addEventListener('submit', async (e) => {
          e.preventDefault();
          const name = document.getElementById('signup-name-input')?.value.trim();
          const email = document.getElementById('signup-email-input')?.value.trim();
          const pwd = document.getElementById('signup-pwd-input')?.value;
          const confirmPwd = document.getElementById('signup-confirm-pwd-input')?.value;

          if (!name || !email || !pwd || !confirmPwd) {
            this.showDrawerAlert('Please complete all fields.', 'error');
            return;
          }

          if (pwd.length < 6) {
            this.showDrawerAlert('Password must be at least 6 characters long.', 'error');
            return;
          }

          if (pwd !== confirmPwd) {
            this.showDrawerAlert('Passwords do not match. Please re-enter carefully.', 'error');
            return;
          }

          this.setButtonLoading(btnSubmitSignup, true);

          try {
            const res = await window.TradeXPSupabase.signUpWithEmail(email, pwd, name);
            if (res.success) {
              if (res.data?.session && res.data.user) {
                // Immediate session granted
                const session = buildUserSession(res.data.user, res.data.session);
                localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(session));
                localStorage.removeItem(STORAGE_DEMO_KEY);
                this.showDrawerAlert('Account created successfully! Welcome to TradeXP.', 'success');
                this.syncAuthState(session, false);
                setTimeout(() => {
                  this.closeLoginDrawer();
                  window.location.href = 'dashboard.html';
                }, 800);
              } else {
                // Confirmation email sent
                this.setButtonLoading(btnSubmitSignup, false);
                this.showDrawerAlert('Account created! Please check your email to confirm your account, then log in.', 'success');
                setTimeout(() => setTab('login'), 2500);
              }
            } else {
              this.setButtonLoading(btnSubmitSignup, false);
              this.showDrawerAlert(res.error || 'Sign-up failed.', 'error');
            }
          } catch (err) {
            this.setButtonLoading(btnSubmitSignup, false);
            this.showDrawerAlert(err.message || 'Registration error.', 'error');
          }
        });
      }

      // Forgot Password Handler
      const forgotPwdBtn = document.getElementById('btn-forgot-password');
      if (forgotPwdBtn) {
        forgotPwdBtn.addEventListener('click', async () => {
          const emailInput = document.getElementById('login-email-input');
          const email = emailInput?.value.trim() || prompt('Enter your registered TradeXP email address to receive a password reset link:');
          if (!email) return;

          this.showDrawerAlert('Sending password reset email...', 'info');
          const res = await window.TradeXPSupabase.resetPassword(email);
          if (res.success) {
            this.showDrawerAlert('Password reset email sent! Please check your inbox.', 'success');
          } else {
            this.showDrawerAlert(res.error || 'Could not send reset email.', 'error');
          }
        });
      }

      // Guest Demo Mode Button
      const demoBtn = document.getElementById('btn-auth-demo-login');
      if (demoBtn) {
        demoBtn.addEventListener('click', () => {
          const targetUrl = backdrop.getAttribute('data-return-url') || 'dashboard.html';
          this.startDemoMode({ redirect: true, returnUrl: targetUrl });
        });
      }

      // ESC key handler
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop && backdrop.classList.contains('active')) {
          closeHandler();
        }
      });
    },

    // 9. Button Loading State with Safety Timeout
    setButtonLoading: function(button, isLoading) {
      if (!button) return;
      if (isLoading) {
        button.disabled = true;
        button.classList.add('loading');
        button.setAttribute('data-orig-text', button.innerHTML);
        
        // Safety timeout: Never leave user stuck on an infinite spinner
        if (this._authTimeout) clearTimeout(this._authTimeout);
        this._authTimeout = setTimeout(() => {
          this.setButtonLoading(button, false);
          this.showDrawerAlert('Request timed out. Please check your network or try again.', 'error');
        }, 8500);
      } else {
        if (this._authTimeout) clearTimeout(this._authTimeout);
        button.disabled = false;
        button.classList.remove('loading');
      }
    },

    // 10. Open Authentication Drawer Modal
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

      // Select active tab
      const targetTab = options.tab === 'signup' ? 'signup' : 'login';
      const tabBtn = document.getElementById(targetTab === 'signup' ? 'tab-btn-signup' : 'tab-btn-login');
      if (tabBtn) tabBtn.click();

      if (backdrop) {
        const currentFull = (window.location.pathname || '/') + (window.location.search || '');
        backdrop.setAttribute('data-return-url', options.returnUrl || currentFull);
        backdrop.classList.add('active');
        backdrop.setAttribute('aria-hidden', 'false');
        
        // Lock body scrolling cleanly
        document.body.classList.add('tradexp-modal-locked');
      }
    },

    // 11. Close Authentication Drawer Modal
    closeLoginDrawer: function() {
      const backdrop = document.getElementById('tradexp-auth-drawer-root');
      if (backdrop) {
        backdrop.classList.remove('active');
        backdrop.setAttribute('aria-hidden', 'true');
      }
      this.restorePageScroll();

      // Reset any loading buttons
      document.querySelectorAll('.btn-auth-google, .btn-auth-submit').forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('loading');
      });
      if (this._authTimeout) clearTimeout(this._authTimeout);
    },

    restorePageScroll: function() {
      document.body.classList.remove('tradexp-modal-locked');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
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

    // 12. Route Protection Guard & Readiness
    ready: function() {
      if (this._initPromise) return this._initPromise;
      if (this._initialized) return Promise.resolve(this.getCurrentUser());
      this._initPromise = this.init();
      return this._initPromise;
    },

    requireAuth: async function(featureName = 'Protected Module', options = {}) {
      if (typeof this.ready === 'function') {
        try { await this.ready(); } catch(e) {}
      }
      const user = this.getCurrentUser();
      if (!user) {
        const fullUrl = (window.location.pathname || '/') + (window.location.search || '');
        this.openLoginDrawer({ featureName: featureName, returnUrl: options.returnUrl || fullUrl, tab: 'login' });
        return false;
      }
      return true;
    },

    // 13. Unified Real-Time Navbar & Auth Synchronization (Single Source of Truth)
    syncAuthState: function(explicitUser, isLoading = false) {
      const user = (explicitUser !== undefined) ? explicitUser : this.getCurrentUser();
      const isDemo = Boolean(user && user.isDemo);

      const skeleton = document.getElementById('nav-auth-skeleton');
      const userChip = document.getElementById('home-user-chip');
      const chipWrapper = document.getElementById('home-user-chip-wrapper');
      let navAuthGroup = document.getElementById('tradexp-navbar-auth-actions');
      const sessionPill = document.getElementById('home-session-pill');

      // State A: Loading / Handshake in progress
      if (isLoading) {
        if (skeleton) skeleton.style.display = 'inline-flex';
        if (navAuthGroup) navAuthGroup.style.display = 'none';
        if (userChip) userChip.style.display = 'none';
        if (sessionPill) sessionPill.style.display = 'none';
        return;
      }

      // Hide skeleton loader once loaded
      if (skeleton) skeleton.style.display = 'none';

      // Demo Mode Banner
      this.renderDemoModeBanner(isDemo);

      // State B: User Logged In (Google, Email, or Guest Demo)
      if (user) {
        if (navAuthGroup) navAuthGroup.style.display = 'none';

        const displayName = user.name || (user.email ? user.email.split('@')[0] : 'Trader');
        const firstName = displayName.split(' ')[0] || displayName;
        const initials = displayName.split(' ').map(n => n[0]).filter(Boolean).join('').substring(0, 2).toUpperCase() || 'TR';

        // Update all user name nodes across pages
        const nameEls = document.querySelectorAll('#home-user-name, .current-user-display-name, .nav-user-name, #dashboard-profile-name, #leaderboard-user-name');
        nameEls.forEach(el => { el.textContent = firstName.toUpperCase(); });

        // Update avatar containers (render image if photo URL available, otherwise crisp initials)
        const avatarEls = document.querySelectorAll('#home-user-avatar, .user-avatar-circle, #dashboard-avatar-circle, #leaderboard-user-avatar, #research-user-avatar');
        avatarEls.forEach(el => {
          if (user.avatar) {
            el.innerHTML = `<img src="${user.avatar}" alt="${displayName}" class="tradexp-avatar-photo" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;">`;
          } else {
            el.textContent = initials;
          }
        });

        // Update dropdown popover info
        const popoverNameEls = document.querySelectorAll('#popover-full-name, #dropdown-user-name');
        popoverNameEls.forEach(el => { el.textContent = displayName; });

        const popoverEmailEls = document.querySelectorAll('#popover-user-email, .popover-email');
        popoverEmailEls.forEach(el => {
          el.textContent = user.email || '';
          el.style.display = user.email ? 'block' : 'none';
        });

        const popoverStatusEls = document.querySelectorAll('.popover-status');
        popoverStatusEls.forEach(el => {
          if (isDemo) {
            el.innerHTML = '<span style="color:#F59E0B;">●</span> Demo Sandbox Active';
          } else {
            el.innerHTML = `<span style="color:#10B981;">●</span> Verified Account`;
          }
        });

        // Show User Chip and Chip Wrapper
        if (chipWrapper) chipWrapper.style.display = 'inline-flex';
        if (userChip) {
          userChip.style.display = 'inline-flex';
          userChip.setAttribute('aria-expanded', 'false');
        }

        // Session Pill (Stopwatch) - STRICTLY ONLY for active guest demo mode!
        if (sessionPill) {
          if (isDemo) {
            sessionPill.style.display = 'inline-flex';
            const timerEls = document.querySelectorAll('.guest-countdown-timer, #hero-countdown-timer');
            const countdownStr = this.getFormattedCountdown();
            timerEls.forEach(el => { el.textContent = countdownStr; });
          } else {
            sessionPill.style.display = 'none';
          }
        }

        // Hero CTA on Landing Page (Phase 1.4 Approved Dual CTA)
        const heroCtaContainer = document.getElementById('hero-auth-cta-container');
        if (heroCtaContainer) {
          heroCtaContainer.innerHTML = `
            <a href="dashboard.html" class="btn btn-primary btn-hero-primary" id="btn-hero-continue-learning" style="padding: 14px 30px; font-size: 1rem; text-decoration: none;">
              <span>Continue Learning</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
            <button type="button" class="btn btn-secondary btn-hero-secondary" id="btn-hero-live-demo" style="padding: 14px 28px; cursor: pointer;">
              <span>Explore Live Demo</span>
            </button>
          `;
          const btnDemo = document.getElementById('btn-hero-live-demo');
          if (btnDemo) {
            btnDemo.addEventListener('click', () => {
              const term = document.getElementById('market-terminal') || document.querySelector('.hero-mockup-wrapper');
              if (term) term.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
          }
        }

      } else {
        // State C: User Logged Out
        this.resetUserDisplayDom();

        if (userChip) userChip.style.display = 'none';
        if (sessionPill) sessionPill.style.display = 'none';

        // Ensure Log In & Sign Up buttons exist and are visible
        if (!navAuthGroup && chipWrapper) {
          navAuthGroup = document.createElement('div');
          navAuthGroup.id = 'tradexp-navbar-auth-actions';
          navAuthGroup.className = 'nav-auth-buttons';
          navAuthGroup.innerHTML = `
            <button type="button" class="btn-nav-login" id="btn-navbar-login">Log In</button>
            <button type="button" class="btn-nav-signup" id="btn-navbar-signup">Sign Up</button>
          `;
          chipWrapper.parentNode.insertBefore(navAuthGroup, chipWrapper);
        }

        if (navAuthGroup) {
          navAuthGroup.style.display = 'inline-flex';
          const btnNavLogin = document.getElementById('btn-navbar-login');
          const btnNavSignup = document.getElementById('btn-navbar-signup');
          if (btnNavLogin && !btnNavLogin._hasAuthListener) {
            btnNavLogin._hasAuthListener = true;
            btnNavLogin.addEventListener('click', () => this.openLoginDrawer({ tab: 'login' }));
          }
          if (btnNavSignup && !btnNavSignup._hasAuthListener) {
            btnNavSignup._hasAuthListener = true;
            btnNavSignup.addEventListener('click', () => this.openLoginDrawer({ tab: 'signup' }));
          }
        }

        if (chipWrapper) {
          chipWrapper.style.display = 'inline-flex';
        }

        // Hero CTA: Reset to Start Learning Free (Triggers Sign Up Modal)
        const heroCtaContainer = document.getElementById('hero-auth-cta-container');
        if (heroCtaContainer) {
          heroCtaContainer.innerHTML = `
            <button type="button" class="btn btn-primary btn-hero-primary" id="btn-hero-start-learning" style="padding: 14px 30px; font-size: 1rem; cursor: pointer;">
              <span>Start Learning Free</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
            <button type="button" class="btn btn-secondary btn-hero-secondary" id="btn-hero-live-demo" style="padding: 14px 28px; cursor: pointer;">
              <span>Explore Live Demo</span>
            </button>
          `;
          const btnHeroStart = document.getElementById('btn-hero-start-learning');
          if (btnHeroStart) {
            btnHeroStart.addEventListener('click', () => {
              this.openLoginDrawer({ featureName: 'TradeXP Academy & Courses', tab: 'signup' });
            });
          }
          const btnDemo = document.getElementById('btn-hero-live-demo');
          if (btnDemo) {
            btnDemo.addEventListener('click', () => {
              const term = document.getElementById('market-terminal') || document.querySelector('.hero-mockup-wrapper');
              if (term) term.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
          }
        }
      }

      // Live Clocks
      const now = new Date();
      const clockStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
      document.querySelectorAll('.live-clock-time, #dashboard-clock-time, #header-clock-time').forEach(el => {
        el.textContent = clockStr;
      });

      // Dispatch unified event
      window.dispatchEvent(new CustomEvent('tradexp:authchange', { detail: user }));
    },

    // Legacy Aliases pointing to unified synchronizer
    syncUserAcrossDom: function() {
      this.syncAuthState();
    },

    renderNavAuthStates: function() {
      this.syncAuthState();
    },

    // 14. User Chip Menu Toggle Setup
    setupUserChipMenu: function() {
      const userChip = document.getElementById('home-user-chip');
      const userPopover = document.getElementById('home-user-popover');
      if (userChip && !userChip._hasToggleListener) {
        userChip._hasToggleListener = true;
        userChip.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!this.isLoggedIn()) {
            this.openLoginDrawer({ featureName: 'TradeXP Account Portal' });
            return;
          }
          if (userPopover) {
            const isOpen = userPopover.classList.contains('show');
            userPopover.classList.toggle('show', !isOpen);
            userChip.classList.toggle('active', !isOpen);
            userChip.setAttribute('aria-expanded', !isOpen);
          }
        });

        document.addEventListener('click', (e) => {
          if (userPopover && !userChip.contains(e.target) && !userPopover.contains(e.target)) {
            userPopover.classList.remove('show');
            userChip.classList.remove('active');
            userChip.setAttribute('aria-expanded', 'false');
          }
        });
      }
    },

    // 15. Persistent Demo Mode Notification Banner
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

    // 16. Universal Logout Listeners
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

    // 17. Real-Time Activity Tracking Heartbeat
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

      setTimeout(sendPing, 3000);
      setInterval(sendPing, 60000);

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          sendPing();
        }
      });
    },

    // 18. Initialization & OAuth Token Recovery
    init: function() {
      if (this._initPromise) return this._initPromise;
      this._initPromise = (async () => {
        if (this._initialized) return this.getCurrentUser();
        this._initialized = true;

        // Ensure page scrolling is clean on startup
        this.restorePageScroll();

        // Setup UI listeners
        this.setupUserChipMenu();
        this.setupLogoutListeners();

        // Check URL for OAuth return tokens
        const hasOAuthHash = window.location.hash && (window.location.hash.includes('access_token=') || window.location.hash.includes('refresh_token='));
        const hasOAuthQuery = window.location.search && window.location.search.includes('code=');

        // Immediate render from cached session to prevent UI flash or incorrect states
        const cachedUser = this.getCurrentUser();
        if (hasOAuthHash || hasOAuthQuery) {
          // OAuth redirect in progress: show skeleton loader while Supabase exchanges tokens
          this.syncAuthState(null, true);
        } else if (cachedUser) {
          // Valid cached user session: render immediately
          this.syncAuthState(cachedUser, false);
        } else {
          // No session: render clean logged-out state
          this.syncAuthState(null, false);
        }

        // Check for OAuth Error in URL params (?error=... or #error=...)
        const urlParams = new URLSearchParams(window.location.search);
        const hashString = window.location.hash.startsWith('#') ? window.location.hash.slice(1) : window.location.hash;
        const hashParams = new URLSearchParams(hashString);
        const oauthError = urlParams.get('error_description') || urlParams.get('error') || hashParams.get('error_description') || hashParams.get('error');

        if (oauthError) {
          console.warn('[TradeXP Auth] Google OAuth redirect error detected:', oauthError);
          if (window.TradeXPSupabase?.cleanOAuthUrlParams) {
            window.TradeXPSupabase.cleanOAuthUrlParams();
          }
          this.openLoginDrawer({ tab: 'login' });
          this.showDrawerAlert('Sign-in cancelled or failed: ' + decodeURIComponent(oauthError).replace(/\+/g, ' '), 'error');
        }

        // Check for one-time auth trigger (?auth=1 or ?auth=1&tab=signup) & safely consume
        if (urlParams.get('auth') === '1') {
          const reqTab = urlParams.get('tab') === 'signup' ? 'signup' : 'login';
          try {
            const cleanUrl = new URL(window.location.href);
            cleanUrl.searchParams.delete('auth');
            if (cleanUrl.searchParams.has('tab')) cleanUrl.searchParams.delete('tab');
            window.history.replaceState({}, document.title, cleanUrl.pathname + (cleanUrl.search ? cleanUrl.search : '') + cleanUrl.hash);
          } catch (e) {}

          if (!this.isLoggedIn()) {
            this.openLoginDrawer({ tab: reqTab, featureName: 'TradeXP Student Portal' });
          }
        }

        // Cross-tab synchronization via storage event
        window.addEventListener('storage', (e) => {
          if (e.key === STORAGE_SESSION_KEY || e.key === 'tradexp_supabase_auth' || e.key === STORAGE_DEMO_KEY) {
            const user = this.getCurrentUser();
            this.syncAuthState(user, false);
          }
        });

        // Handle Supabase handshake and session restoration
        if (window.TradeXPSupabase) {
          try {
            await window.TradeXPSupabase.ready();
            const session = await window.TradeXPSupabase.getSession();

            if (session && session.user) {
              const authenticatedSession = buildUserSession(session.user, session);
              localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(authenticatedSession));
              localStorage.removeItem(STORAGE_DEMO_KEY);
              if (window.TradeXPSupabase.cleanOAuthUrlParams) {
                window.TradeXPSupabase.cleanOAuthUrlParams();
              }
              this.syncAuthState(authenticatedSession, false);
            } else {
              // Reconcile: If Supabase has NO active session, check cached credentials safely
              const localUser = this.getCurrentUser();
              if (localUser && !localUser.isDemo) {
                try {
                  const liveUser = await window.TradeXPSupabase.getUser();
                  if (!liveUser) {
                    if (!localUser.accessToken) {
                      console.warn('[TradeXP Auth] Reconciling: Clearing stale local session.');
                      this.clearSession();
                      this.syncAuthState(null, false);
                    } else {
                      this.syncAuthState(localUser, false);
                    }
                  } else {
                    this.syncAuthState(localUser, false);
                  }
                } catch (e) {
                  // Network failure: preserve local session
                  this.syncAuthState(localUser, false);
                }
              } else {
                this.syncAuthState(localUser, false);
              }
            }
          } catch (err) {
            console.warn('[TradeXP Auth] Session handshake note:', err);
            this.syncAuthState(this.getCurrentUser(), false);
          }

          // Listen for Supabase auth state changes
          window.TradeXPSupabase.onAuthStateChange((event, session) => {
            if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION' || event === 'TOKEN_REFRESHED') && session && session.user) {
              const newSession = buildUserSession(session.user, session);
              localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(newSession));
              localStorage.removeItem(STORAGE_DEMO_KEY);
              if (window.TradeXPSupabase.cleanOAuthUrlParams) {
                window.TradeXPSupabase.cleanOAuthUrlParams();
              }
              this.syncAuthState(newSession, false);
            } else if (event === 'SIGNED_OUT') {
              this.clearSession();
              this.syncAuthState(null, false);
            }
          });
        }

        // Countdown interval for demo mode and live clock updates
        setInterval(() => {
          const u = this.getCurrentUser();
          if (u && u.isDemo) {
            const timerEls = document.querySelectorAll('.guest-countdown-timer, #hero-countdown-timer');
            const countdownStr = this.getFormattedCountdown();
            timerEls.forEach(el => { el.textContent = countdownStr; });
          }
          const now = new Date();
          const clockStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
          document.querySelectorAll('.live-clock-time, #dashboard-clock-time, #header-clock-time').forEach(el => {
            el.textContent = clockStr;
          });
        }, 1000);

        // Activity heartbeat
        this.initHeartbeat();

        return this.getCurrentUser();
      })();
      return this._initPromise;
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Auth.init());
  } else {
    Auth.init();
  }

  window.TradeXPAuth = Auth;

})(window);
