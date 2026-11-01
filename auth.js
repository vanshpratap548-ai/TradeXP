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

        // Authenticated Supabase session: requires valid id and email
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
      const nameEls = document.querySelectorAll('#home-user-name, .current-user-display-name, .nav-user-name, #dashboard-profile-name');
      const avatarEls = document.querySelectorAll('#home-user-avatar, .user-avatar-circle, #dashboard-avatar-circle');
      const popoverNameEls = document.querySelectorAll('#popover-full-name, #dropdown-user-name');
      const popoverEmailEls = document.querySelectorAll('#popover-user-email, .popover-email');
      const popoverStatusEls = document.querySelectorAll('.popover-status');

      nameEls.forEach(el => { el.textContent = 'LOG IN'; });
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
      this.renderNavAuthStates();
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
              this.renderNavAuthStates();
              this.syncUserAcrossDom();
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
                this.renderNavAuthStates();
                this.syncUserAcrossDom();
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
        backdrop.setAttribute('data-return-url', options.returnUrl || window.location.pathname);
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

    // 12. Route Protection Guard
    requireAuth: function(featureName = 'Protected Module') {
      const user = this.getCurrentUser();
      if (!user) {
        this.openLoginDrawer({ featureName: featureName, returnUrl: window.location.pathname, tab: 'login' });
        return false;
      }
      return true;
    },

    // 13. Sync User Profile across Navbar and DOM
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
        
        popoverEmailEls.forEach(el => {
          el.textContent = user.email || '';
          el.style.display = user.email ? 'block' : 'none';
        });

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
        this.resetUserDisplayDom();
      }
    },

    // 14. Smart Navbar Authentication State (Login & Sign Up vs Profile Chip)
    renderNavAuthStates: function() {
      const user = this.getCurrentUser();
      const isDemo = this.isDemoMode();

      // Trigger custom auth event
      window.dispatchEvent(new CustomEvent('tradexp:authchange', { detail: user }));

      // Demo Mode Banner injection
      this.renderDemoModeBanner(isDemo);

      // Smart Navbar Switcher
      const chipWrapper = document.getElementById('home-user-chip-wrapper');
      if (chipWrapper) {
        let navAuthGroup = document.getElementById('tradexp-navbar-auth-actions');
        if (!navAuthGroup) {
          navAuthGroup = document.createElement('div');
          navAuthGroup.id = 'tradexp-navbar-auth-actions';
          navAuthGroup.className = 'nav-auth-buttons';
          navAuthGroup.innerHTML = `
            <button type="button" class="btn-nav-login" id="btn-navbar-login">Log In</button>
            <button type="button" class="btn-nav-signup" id="btn-navbar-signup">Sign Up</button>
          `;
          chipWrapper.parentNode.insertBefore(navAuthGroup, chipWrapper);

          const btnNavLogin = document.getElementById('btn-navbar-login');
          const btnNavSignup = document.getElementById('btn-navbar-signup');
          if (btnNavLogin) btnNavLogin.addEventListener('click', () => this.openLoginDrawer({ tab: 'login' }));
          if (btnNavSignup) btnNavSignup.addEventListener('click', () => this.openLoginDrawer({ tab: 'signup' }));
        }

        const userChip = document.getElementById('home-user-chip');

        if (user) {
          // Logged in: Hide Login/Sign Up buttons, Show profile chip
          if (navAuthGroup) navAuthGroup.style.display = 'none';
          if (chipWrapper) chipWrapper.style.display = 'block';
          if (userChip) userChip.style.display = 'inline-flex';
        } else {
          // Logged out: Show Login/Sign Up buttons, Hide profile chip
          if (navAuthGroup) navAuthGroup.style.display = 'flex';
          if (chipWrapper) chipWrapper.style.display = 'none';
          if (userChip) userChip.style.display = 'none';
        }
      }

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
              this.openLoginDrawer({ featureName: 'TradeXP Academy & Courses', tab: 'signup' });
            });
          }
        }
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
    init: async function() {
      if (this._initialized) return;
      this._initialized = true;

      // Ensure page scrolling is clean on startup
      this.restorePageScroll();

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

      // Handle OAuth redirect callback tokens in URL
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
          } else {
            // Reconcile: If Supabase has NO active session, but localStorage has a non-demo session,
            // check if user can be fetched. If not, clear stale session to eliminate ghost accounts (e.g. Khushi).
            const localUser = this.getCurrentUser();
            if (localUser && !localUser.isDemo) {
              const liveUser = await window.TradeXPSupabase.getUser();
              if (!liveUser) {
                console.warn('[TradeXP Auth] Reconciling: Clearing stale local session.');
                this.clearSession();
              }
            }
          }
        } catch (err) {
          console.warn('[TradeXP Auth] Session handshake note:', err);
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

      // Live clock and countdown interval
      setInterval(() => {
        this.syncUserAcrossDom();
      }, 1000);

      // Activity heartbeat
      this.initHeartbeat();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Auth.init());
  } else {
    Auth.init();
  }

  window.TradeXPAuth = Auth;

})(window);
