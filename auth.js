/* 
================================================================
   TRADEXP UNIFIED GUEST AUTHENTICATION & SESSION CONTROLLER
   - Single Application-Level GuestSessionProvider
   - Sliding Guest Login Modal with Animated Candlestick
   - Absolute 120-minute (2-Hour) session with live timer
   - Never resets or extends on refresh
   - Cross-tab synchronization via storage events
   - Universal DOM synchronizer (Names, Avatars, Timers, Clock, Date)
   - Global API: window.TradeXPAuth
================================================================
*/

(function(window) {
  'use strict';

  const STORAGE_SESSION_KEY = 'tradexp_session';
  const TWO_HOURS_MS = 120 * 60 * 1000; // Exactly 120 Minutes = 7,200,000 ms

  const Auth = {
    // 1. Session Retrieval & Validation
    getCurrentUser: function() {
      try {
        const raw = localStorage.getItem(STORAGE_SESSION_KEY);
        if (!raw) return null;
        const session = JSON.parse(raw);
        if (!session || !session.name) return null;

        // Discard any non-guest or invalid legacy format
        if (session.role !== 'guest' || !session.expiresAt) {
          localStorage.removeItem(STORAGE_SESSION_KEY);
          return null;
        }

        const now = Date.now();
        // Check absolute 120-minute expiry
        if (now >= session.expiresAt) {
          localStorage.removeItem(STORAGE_SESSION_KEY);
          window.dispatchEvent(new CustomEvent('tradexp:authchange', { detail: null }));
          return null;
        }

        // Return valid active guest session
        return session;
      } catch (e) {
        localStorage.removeItem(STORAGE_SESSION_KEY);
        return null;
      }
    },

    isLoggedIn: function() {
      return Boolean(this.getCurrentUser());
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

    getLiveClockString: function() {
      const now = new Date();
      return now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
    },

    getLocalDateString: function() {
      const now = new Date();
      return now.toLocaleDateString('en-US', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    },

    // 2. Guest Login Action
    loginAsGuest: function(name, options = { redirect: true }) {
      const cleanName = (name || '').trim();
      if (!cleanName || cleanName.length < 2) {
        return { 
          success: false, 
          error: 'Please enter your name (at least 2 characters) to explore the markets.' 
        };
      }

      const now = Date.now();
      const guestSession = {
        id: 'guest_' + now,
        name: cleanName,
        role: 'guest',
        loginTime: now,
        expiresAt: now + TWO_HOURS_MS, // Absolute expiry: exactly 120 minutes
        xp: parseInt(localStorage.getItem('xp')) || 350,
        streak: parseInt(localStorage.getItem('streak')) || 3
      };

      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(guestSession));

      // Broadcast auth change event to all tabs and listeners
      window.dispatchEvent(new CustomEvent('tradexp:authchange', { detail: guestSession }));

      // Render updated UI on current page
      this.renderNavAuthStates();
      this.syncUserAcrossDom();
      this.closeGuestModal();

      if (options.redirect) {
        const currentPath = window.location.pathname.toLowerCase();
        if (currentPath.includes('dashboard.html') || currentPath.endsWith('/dashboard')) {
          window.location.reload();
        } else if (currentPath.includes('home.html') || currentPath.endsWith('/home')) {
          window.location.reload();
        } else {
          // Standard guest login navigates to the Dashboard
          window.location.href = 'dashboard.html';
        }
      }

      return { success: true, user: guestSession };
    },

    // 3. Logout Action
    logout: function(redirectUrl) {
      localStorage.removeItem(STORAGE_SESSION_KEY);
      window.dispatchEvent(new CustomEvent('tradexp:authchange', { detail: null }));

      const currentPath = window.location.pathname.toLowerCase();
      const isIndex = currentPath.endsWith('index.html') || currentPath.endsWith('/') || currentPath === '';

      if (isIndex) {
        this.renderNavAuthStates();
        this.syncUserAcrossDom();
      } else {
        window.location.href = redirectUrl || 'index.html';
      }
    },

    // 4. Sliding Guest Login Modal Injection
    injectGuestModal: function() {
      if (document.getElementById('tradexp-guest-modal-backdrop')) return;

      const modalMarkup = `
        <div id="tradexp-guest-modal-backdrop" class="tradexp-guest-backdrop">
          <div class="tradexp-guest-card" role="dialog" aria-modal="true" aria-labelledby="tradexp-guest-title">
            <button type="button" class="tradexp-guest-close" id="tradexp-guest-close-btn" aria-label="Close modal">&times;</button>
            
            <!-- Subtle Animated Candlestick Illustration -->
            <div class="guest-candlestick-strip" aria-hidden="true">
              <div class="guest-candle green candle-1">
                <span class="candle-wick top"></span>
                <span class="candle-body"></span>
                <span class="candle-wick bottom"></span>
              </div>
              <div class="guest-candle red candle-2">
                <span class="candle-wick top"></span>
                <span class="candle-body"></span>
                <span class="candle-wick bottom"></span>
              </div>
              <div class="guest-candle green candle-3">
                <span class="candle-wick top"></span>
                <span class="candle-body"></span>
                <span class="candle-wick bottom"></span>
              </div>
              <div class="guest-candle green candle-4">
                <span class="candle-wick top"></span>
                <span class="candle-body"></span>
                <span class="candle-wick bottom"></span>
              </div>
            </div>

            <div class="tradexp-guest-badge">
              <span class="guest-pulse-dot"></span>
              <span>Zero-Risk Indian Fintech Sandbox</span>
            </div>

            <h2 class="tradexp-guest-title" id="tradexp-guest-title">Welcome to TradeXP</h2>
            <p class="tradexp-guest-subtitle">Enter your name to explore the markets.</p>

            <div id="tradexp-guest-alert" class="tradexp-guest-alert hidden">
              <span id="tradexp-guest-alert-text"></span>
            </div>

            <form id="tradexp-guest-login-form" class="tradexp-guest-form" autocomplete="on">
              <div class="tradexp-guest-input-wrap">
                <label for="tradexp-guest-name-input" class="guest-field-label">Your Name</label>
                <div class="guest-field-input-box">
                  <span class="tradexp-guest-input-icon">👤</span>
                  <input 
                    type="text" 
                    id="tradexp-guest-name-input" 
                    class="tradexp-guest-input" 
                    placeholder="Enter your name (e.g. Rahul Sharma)" 
                    maxlength="32" 
                    required 
                    autocomplete="name" 
                    aria-label="Your Name"
                  />
                </div>
              </div>

              <button type="submit" id="tradexp-guest-submit-btn" class="tradexp-guest-btn">
                <span>Continue as Guest</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </form>

            <div class="tradexp-guest-footer-meta">
              <span class="timer-meta-badge">⏱️ 120-Minute Guest Session</span>
              <span class="meta-separator">&bull;</span>
              <span>No Password or OTP Required</span>
            </div>
          </div>
        </div>
      `;

      const wrapper = document.createElement('div');
      wrapper.innerHTML = modalMarkup;
      document.body.appendChild(wrapper.firstElementChild);

      // Bind events
      const backdrop = document.getElementById('tradexp-guest-modal-backdrop');
      const closeBtn = document.getElementById('tradexp-guest-close-btn');
      const form = document.getElementById('tradexp-guest-login-form');
      const nameInput = document.getElementById('tradexp-guest-name-input');
      const alertBox = document.getElementById('tradexp-guest-alert');
      const alertText = document.getElementById('tradexp-guest-alert-text');

      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          this.closeGuestModal();
        });
      }

      if (backdrop) {
        backdrop.addEventListener('click', (e) => {
          if (e.target === backdrop) {
            this.closeGuestModal();
          }
        });
      }

      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const nameVal = nameInput ? nameInput.value : '';
          const res = this.loginAsGuest(nameVal, { redirect: true });
          if (!res.success) {
            if (alertBox && alertText) {
              alertText.textContent = res.error;
              alertBox.classList.remove('hidden');
            }
          }
        });
      }

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop && backdrop.classList.contains('active')) {
          this.closeGuestModal();
        }
      });
    },

    openGuestModal: function(customMessage) {
      this.injectGuestModal();
      const backdrop = document.getElementById('tradexp-guest-modal-backdrop');
      const nameInput = document.getElementById('tradexp-guest-name-input');
      const alertBox = document.getElementById('tradexp-guest-alert');
      const alertText = document.getElementById('tradexp-guest-alert-text');

      if (alertBox && alertText) {
        if (customMessage) {
          alertText.textContent = customMessage;
          alertBox.classList.remove('hidden');
        } else {
          alertBox.classList.add('hidden');
        }
      }

      if (backdrop) {
        backdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
          if (nameInput) nameInput.focus();
        }, 200);
      }
    },

    closeGuestModal: function() {
      const backdrop = document.getElementById('tradexp-guest-modal-backdrop');
      if (backdrop) {
        backdrop.classList.remove('active');
        document.body.style.overflow = '';
      }
      if (!this.isLoggedIn()) {
        const path = window.location.pathname.toLowerCase();
        if (path.includes('home.html') || path.endsWith('/home')) {
          window.location.href = 'index.html';
        }
      }
    },

    // 5. Dynamic Navigation & CTA Rendering
    renderNavAuthStates: function() {
      const user = this.getCurrentUser();
      const isLoggedIn = Boolean(user);
      const countdownStr = this.getFormattedCountdown();

      // --- Index Navbar Auth Actions ---
      const indexNavActions = document.getElementById('index-nav-auth-actions');
      if (indexNavActions) {
        if (isLoggedIn) {
          const initials = user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'GT';
          indexNavActions.innerHTML = `
            <div class="guest-nav-profile-pill">
              <!-- Live Session Countdown Badge -->
              <span class="guest-nav-timer-badge" title="Session Remaining">
                ⏱️ <span class="guest-countdown-timer">${countdownStr}</span>
              </span>
              <a href="dashboard.html" class="guest-nav-link" title="Open My Dashboard">
                <div class="guest-avatar-circle">${initials}</div>
                <span class="guest-name-label">${user.name}</span>
              </a>
              <button type="button" class="guest-nav-logout-btn" id="btn-quick-logout" title="Sign Out">
                Logout
              </button>
            </div>
          `;
          const logoutBtn = document.getElementById('btn-quick-logout');
          if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
              e.preventDefault();
              if (confirm('Are you sure you want to exit your guest session?')) {
                Auth.logout();
              }
            });
          }
        } else {
          indexNavActions.innerHTML = `
            <button type="button" class="btn btn-primary" id="btn-open-guest-modal" style="padding: 10px 22px; font-size: 0.92rem; font-weight: 700;">
              <span>Continue as Guest</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
          `;
          const openModalBtn = document.getElementById('btn-open-guest-modal');
          if (openModalBtn) {
            openModalBtn.addEventListener('click', () => Auth.openGuestModal());
          }
        }
      }

      // --- Index Hero Auth Container ---
      const heroAuthContainer = document.getElementById('hero-auth-cta-container');
      if (heroAuthContainer) {
        if (isLoggedIn) {
          const firstName = user.name.split(' ')[0] || 'Trader';
          heroAuthContainer.innerHTML = `
            <a href="dashboard.html" class="btn btn-primary" style="padding: 14px 32px; font-size: 1.05rem;">
              <span>Go to Dashboard (${firstName})</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
            <a href="#overview" class="btn btn-secondary" style="padding: 14px 28px;">
              <span>Explore TradeXP</span>
            </a>
          `;
        } else {
          heroAuthContainer.innerHTML = `
            <button type="button" class="btn btn-primary" id="btn-hero-guest-open" style="padding: 14px 32px; font-size: 1.05rem;">
              <span>Continue as Guest</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
            <a href="#overview" class="btn btn-secondary" style="padding: 14px 28px;">
              <span>Explore TradeXP</span>
            </a>
          `;
          const btnHeroGuest = document.getElementById('btn-hero-guest-open');
          if (btnHeroGuest) {
            btnHeroGuest.addEventListener('click', () => Auth.openGuestModal());
          }
        }
      }

      // --- Index Bottom CTA Container ---
      const finalCtaAuth = document.getElementById('final-cta-auth-container');
      if (finalCtaAuth) {
        if (isLoggedIn) {
          const firstName = user.name.split(' ')[0] || 'Trader';
          finalCtaAuth.innerHTML = `
            <a href="dashboard.html" class="btn btn-primary btn-cta-main">
              <span>Continue to Academy, ${firstName}</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
          `;
        } else {
          finalCtaAuth.innerHTML = `
            <button type="button" class="btn btn-primary btn-cta-main" id="btn-final-cta-guest">
              <span>Start as Guest</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
          `;
          const btnFinal = document.getElementById('btn-final-cta-guest');
          if (btnFinal) {
            btnFinal.addEventListener('click', () => Auth.openGuestModal());
          }
        }
      }

      // Hide all legacy login/signup triggers if present
      document.querySelectorAll('.btn-login, [href*="login.html"], [href*="signup.html"]').forEach(el => {
        if (el.getAttribute('href') && el.getAttribute('href').includes('admin')) return;
        
        if (isLoggedIn) {
          el.style.display = 'none';
        } else {
          el.onclick = (e) => {
            e.preventDefault();
            Auth.openGuestModal();
          };
        }
      });
    },

    // 6. Universal Real-Time DOM Synchronizer (Names, Avatars, Countdown & Clock)
    syncUserAcrossDom: function() {
      const user = this.getCurrentUser();
      const countdownStr = this.getFormattedCountdown();
      const clockStr = this.getLiveClockString();
      const dateStr = this.getLocalDateString();

      // Update Live Clock and Date Elements across entire app
      document.querySelectorAll('.live-clock-time, #dashboard-clock-time, #header-clock-time').forEach(el => {
        el.textContent = clockStr;
      });
      document.querySelectorAll('.live-clock-date, #dashboard-clock-date, #header-clock-date').forEach(el => {
        el.textContent = dateStr;
      });

      // Update Countdown Timers
      document.querySelectorAll('.guest-countdown-timer, #guest-header-countdown, #hero-countdown-timer, #profile-session-countdown').forEach(el => {
        el.textContent = countdownStr;
      });
      document.querySelectorAll('.guest-countdown-full').forEach(el => {
        el.textContent = `Guest Session: ${countdownStr}`;
      });

      if (!user) return;

      const fullName = (user.name || 'Guest Trader').trim();
      const firstName = fullName.split(' ')[0] || 'Trader';
      const initials = fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'GT';

      // 1. First Name elements (navbar pill, header greeting)
      document.querySelectorAll('.profile-name-span, #nav-user-name, #sidebar-user-name, #home-user-name, .guest-name-label').forEach(el => {
        el.textContent = firstName;
      });

      // 2. Full Name elements (dropdown header, profile modal)
      document.querySelectorAll('.dropdown-user-name, #profile-user-fullname, #profile-modal-name, .user-name, .research-user-name, #greeting-display-name').forEach(el => {
        el.textContent = fullName;
      });

      // 3. Welcome Headlines
      // In dashboard.html: Welcome Back, Rahul
      const dashboardWelcomeName = document.getElementById('dashboard-welcome-name');
      if (dashboardWelcomeName) {
        dashboardWelcomeName.textContent = firstName;
      } else {
        const welcomeHeadline = document.querySelector('.welcome-headline .text-gradient-primary');
        if (welcomeHeadline) welcomeHeadline.textContent = firstName;
      }

      // In home.html: Welcome, Rahul
      const homeGreetingHeadline = document.getElementById('home-greeting-headline');
      if (homeGreetingHeadline) {
        homeGreetingHeadline.innerHTML = `Welcome, <span class="gradient-text">${fullName}!</span>`;
      }

      // In AI Mentor: Namaste, Rahul
      const aiWelcomeEl = document.getElementById('ai-welcome-msg');
      if (aiWelcomeEl) {
        aiWelcomeEl.innerHTML = `Namaste, ${firstName}! I am your TradeXP AI Mentor. I specialize in explaining stock market concepts simply, with Indian market context (NSE/BSE).`;
      }

      // In Agent: Hello Rahul
      const agentWelcomeEl = document.getElementById('agent-welcome-msg');
      if (agentWelcomeEl) {
        agentWelcomeEl.innerHTML = `Hello ${firstName}! I am your **AI Research Agent**. I can help you analyze companies, compare stocks, evaluate risk profiles, and outline key takeaways.`;
      }

      // 4. Leaderboard rows
      const leaderboardUserAv = document.getElementById('leaderboard-user-avatar');
      const leaderboardUserName = document.getElementById('leaderboard-user-name');
      if (leaderboardUserAv) leaderboardUserAv.textContent = initials;
      if (leaderboardUserName) leaderboardUserName.textContent = `${firstName} (You)`;

      const gamesUserCol = document.querySelector('.leaderboard-table .name');
      if (gamesUserCol && gamesUserCol.textContent.includes('(You)')) {
        gamesUserCol.textContent = `${fullName} (You)`;
      }

      // 5. Avatars across all pages
      document.querySelectorAll('.profile-avatar-btn .avatar-circle, #home-avatar, .sidebar-user-avatar, .tradexp-user-avatar, .user-profile-tile .avatar-circle, .guest-avatar-circle, #dashboard-avatar-circle').forEach(el => {
        el.textContent = initials;
      });

      // 6. User role tags
      document.querySelectorAll('.dropdown-user-level').forEach(el => {
        el.textContent = `Guest Trader • Session: ${countdownStr}`;
      });
      document.querySelectorAll('.tradexp-user-role').forEach(el => {
        el.textContent = `Guest Trader • ${countdownStr}`;
      });

      // 7. Bind all logout triggers across all pages
      document.querySelectorAll('#dashboard-logout-link, .logout-item a, #sidebar-logout-link, #header-logout-btn, #profile-modal-logout-btn, #btn-dashboard-signout').forEach(btn => {
        btn.onclick = (e) => {
          e.preventDefault();
          if (confirm('Are you sure you want to exit your guest session?')) {
            Auth.logout();
          }
        };
      });
    },

    // 7. Live 1-Second Ticking Monitor
    initLiveTicker: function() {
      // Run once immediately
      this.syncUserAcrossDom();

      // Tick every second
      setInterval(() => {
        const user = this.getCurrentUser();
        if (user) {
          this.syncUserAcrossDom();
        } else {
          // If session just expired while user is on page
          const raw = localStorage.getItem(STORAGE_SESSION_KEY);
          if (raw) {
            localStorage.removeItem(STORAGE_SESSION_KEY);
            window.dispatchEvent(new CustomEvent('tradexp:authchange', { detail: null }));
            const currentPath = window.location.pathname.toLowerCase();
            const isIndex = currentPath.endsWith('index.html') || currentPath.endsWith('/') || currentPath === '';
            if (isIndex) {
              this.renderNavAuthStates();
              this.openGuestModal('Your 120-minute guest session has expired. Enter your name to explore again.');
            } else {
              window.location.href = 'index.html?expired=1';
            }
          }
        }
      }, 1000);
    },

    // 8. Cross-Tab Storage Event Synchronization
    initStorageListener: function() {
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_SESSION_KEY) {
          this.renderNavAuthStates();
          this.syncUserAcrossDom();
          
          if (!e.newValue) {
            // Logged out in another tab
            const currentPath = window.location.pathname.toLowerCase();
            const isIndex = currentPath.endsWith('index.html') || currentPath.endsWith('/') || currentPath === '';
            if (!isIndex) {
              window.location.href = 'index.html?guest=1';
            }
          }
        }
      });
    },

    // 9. Startup Initializer
    init: function() {
      // Check query params: ?guest=1 triggers guest modal
      const params = new URLSearchParams(window.location.search);
      if (params.get('guest') === '1' && !this.isLoggedIn()) {
        setTimeout(() => {
          this.openGuestModal();
        }, 300);
      } else if (params.get('expired') === '1') {
        setTimeout(() => {
          this.openGuestModal('Your previous guest session expired. Enter your name to begin a new 120-minute session.');
        }, 300);
      }

      this.renderNavAuthStates();
      this.initLiveTicker();
      this.initStorageListener();
    }
  };

  // Auto-init on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Auth.init());
  } else {
    Auth.init();
  }

  // Expose to window
  window.TradeXPAuth = Auth;

})(window);
