/* 
================================================================
   TRADEXP UNIFIED SIDEBAR NAVIGATION SCRIPT
   Provides consistent sliding drawer navigation across all pages
================================================================
*/

(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    // Determine active user
    let currentUser = null;
    if (window.TradeXPAuth && typeof window.TradeXPAuth.getCurrentUser === 'function') {
      currentUser = window.TradeXPAuth.getCurrentUser();
    } else {
      try {
        currentUser = JSON.parse(localStorage.getItem('tradexp_session'));
      } catch(e) {
        currentUser = null;
      }
    }

    const userName = currentUser ? currentUser.name : 'Guest Trader';
    const userRole = currentUser ? 'Guest Trader • 2h Active' : 'Guest';
    const userInitials = userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'GT';

    // Current page path detection
    const currentPath = window.location.pathname.toLowerCase();
    const isHome = currentPath.endsWith('index.html') || currentPath === '/' || currentPath === '' || currentPath.endsWith('home.html');
    const isLearn = currentPath.endsWith('dashboard.html') || currentPath.endsWith('/dashboard') || currentPath.includes('lesson.html') || currentPath.includes('assessment.html');
    const isHub = currentPath.endsWith('hub.html') || currentPath.endsWith('/hub');
    const isMarkets = currentPath.endsWith('research.html') || currentPath.endsWith('/research');
    const isPaper = currentPath.endsWith('paper-trading.html') || currentPath.endsWith('/paper-trading');
    const isAI = currentPath.endsWith('ai.html') || currentPath.endsWith('/ai');
    const isAdmin = currentPath.endsWith('admin.html') || currentPath.endsWith('/admin');

    // Admin authorization check: Show admin portal only to server/session-authorized administrators
    let isServerAuthorizedAdmin = false;
    try {
      isServerAuthorizedAdmin = sessionStorage.getItem('tradexp_admin_auth') === 'true' || 
                                (currentUser && currentUser.role === 'admin');
    } catch(e) {
      isServerAuthorizedAdmin = false;
    }

    // Create Drawer & Overlay if not present
    if (!document.getElementById('tradexp-sidebar-drawer')) {
      const overlay = document.createElement('div');
      overlay.id = 'tradexp-sidebar-overlay';
      overlay.className = 'tradexp-sidebar-overlay';

      const drawer = document.createElement('aside');
      drawer.id = 'tradexp-sidebar-drawer';
      drawer.className = 'tradexp-sidebar-drawer';

      drawer.innerHTML = `
        <div class="tradexp-drawer-header">
          <a href="index.html" class="tradexp-drawer-logo">
            <img src="logo.png?v=2" alt="TradeXP Logo" class="tradexp-drawer-brand-img" width="36" height="30">
            <span>Trade<span style="color: #12BFA5;">XP</span></span>
          </a>
          <button type="button" class="tradexp-drawer-close" id="tradexp-drawer-close" aria-label="Close Navigation Drawer">&times;</button>
        </div>

        <div class="tradexp-drawer-user">
          <div class="tradexp-user-avatar">${userInitials}</div>
          <div class="tradexp-user-info">
            <div class="tradexp-user-name" id="sidebar-user-name">${userName}</div>
            <span class="tradexp-user-role">${userRole}</span>
          </div>
        </div>

        <div class="tradexp-drawer-scroll-body">
          <!-- Category: Primary -->
          <div class="tradexp-drawer-section">
            <div class="tradexp-menu-heading">Main Navigation</div>
            <ul class="tradexp-drawer-menu">
              <li>
                <a href="index.html" class="tradexp-menu-link ${isHome ? 'active' : ''}">
                  <span class="tradexp-menu-icon">🏠</span>
                  <span>Home</span>
                </a>
              </li>
            </ul>
          </div>

          <!-- Category: Learn -->
          <div class="tradexp-drawer-section">
            <div class="tradexp-menu-heading">Learn &amp; Master</div>
            <ul class="tradexp-drawer-menu">
              <li>
                <a href="dashboard.html" class="tradexp-menu-link ${isLearn ? 'active' : ''}">
                  <span class="tradexp-menu-icon">📚</span>
                  <span>Interactive Courses</span>
                </a>
              </li>
              <li>
                <a href="hub.html" class="tradexp-menu-link ${isHub ? 'active' : ''}">
                  <span class="tradexp-menu-icon">🎬</span>
                  <span>Learning Hub</span>
                </a>
              </li>
              <li>
                <a href="assessment.html" class="tradexp-menu-link">
                  <span class="tradexp-menu-icon">📝</span>
                  <span>Assessments &amp; Quizzes</span>
                </a>
              </li>
              <li>
                <a href="ai.html" class="tradexp-menu-link ${isAI ? 'active' : ''}">
                  <span class="tradexp-menu-icon">🤖</span>
                  <span>AI Mentor</span>
                </a>
              </li>
            </ul>
          </div>

          <!-- Category: Markets & Research -->
          <div class="tradexp-drawer-section">
            <div class="tradexp-menu-heading">Markets &amp; Analysis</div>
            <ul class="tradexp-drawer-menu">
              <li>
                <a href="research.html" class="tradexp-menu-link ${isMarkets ? 'active' : ''}">
                  <span class="tradexp-menu-icon">🔍</span>
                  <span>Research Terminal</span>
                </a>
              </li>
              <li>
                <a href="research.html#advanced-research-view" class="tradexp-menu-link">
                  <span class="tradexp-menu-icon">📊</span>
                  <span>Stock Explorer</span>
                </a>
              </li>
              <li>
                <a href="research.html#macbook-metrics-grid" class="tradexp-menu-link">
                  <span class="tradexp-menu-icon">🏢</span>
                  <span>Company Analysis</span>
                </a>
              </li>
            </ul>
          </div>

          <!-- Category: Practice & Simulator -->
          <div class="tradexp-drawer-section">
            <div class="tradexp-menu-heading">Practice &amp; Simulation</div>
            <ul class="tradexp-drawer-menu">
              <li>
                <a href="paper-trading.html" class="tradexp-menu-link ${isPaper ? 'active' : ''}">
                  <span class="tradexp-menu-icon">📈</span>
                  <span>Paper Trading Simulator</span>
                </a>
              </li>
              <li>
                <a href="dashboard.html#gamified-learning-arena" class="tradexp-menu-link">
                  <span class="tradexp-menu-icon">⚔️</span>
                  <span>Trading Arena &amp; Crashes</span>
                </a>
              </li>
              <li>
                <a href="games.html" class="tradexp-menu-link">
                  <span class="tradexp-menu-icon">🎯</span>
                  <span>Trading Challenges</span>
                </a>
              </li>
            </ul>
          </div>

          <!-- Category: Account & Settings -->
          <div class="tradexp-drawer-section">
            <div class="tradexp-menu-heading">Account &amp; Preferences</div>
            <ul class="tradexp-drawer-menu">
              ${isServerAuthorizedAdmin ? `
              <li>
                <a href="admin.html" class="tradexp-menu-link ${isAdmin ? 'active' : ''}">
                  <span class="tradexp-menu-icon">🛠️</span>
                  <span>Admin Portal</span>
                </a>
              </li>` : ''}
              <li>
                <a href="#" id="sidebar-profile-link" class="tradexp-menu-link">
                  <span class="tradexp-menu-icon">👤</span>
                  <span>My Profile</span>
                </a>
              </li>
              <li>
                <a href="#" id="sidebar-settings-link" class="tradexp-menu-link">
                  <span class="tradexp-menu-icon">⚙️</span>
                  <span>Settings &amp; Preferences</span>
                </a>
              </li>
              <li>
                <a href="#" id="sidebar-logout-link" class="tradexp-menu-link logout-link">
                  <span class="tradexp-menu-icon">🚪</span>
                  <span>Exit Session</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="tradexp-drawer-footer">
          <span>TradeXP v2.0</span>
          <span>Zero-Risk Fintech</span>
        </div>
      `;

      document.body.appendChild(overlay);
      document.body.appendChild(drawer);
    }

    // Modal creation for Profile and Settings
    if (!document.getElementById('tradexp-profile-modal')) {
      const modalMarkup = `
        <div id="tradexp-profile-modal" class="auth-modal-backdrop">
          <div class="auth-modal-card" style="max-width: 460px;">
            <div class="auth-modal-header">
              <h3 class="auth-modal-title">Guest Trader Profile</h3>
              <button type="button" id="close-profile-modal" class="auth-modal-close" aria-label="Close profile modal">&times;</button>
            </div>
            
            <div style="text-align: center; margin-bottom: 20px;">
              <div style="width: 68px; height: 68px; border-radius: 20px; background: linear-gradient(135deg, #6956F5, #12BFA5); color: #fff; font-size: 1.8rem; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 12px; box-shadow: 0 8px 24px rgba(105, 86, 245, 0.35);">
                ${userInitials}
              </div>
              <h4 style="font-size: 1.3rem; font-weight: 700; margin-bottom: 4px; color: #FFFFFF;" id="profile-modal-name">${userName}</h4>
              <span style="display: inline-block; font-size: 0.78rem; font-weight: 700; color: #12BFA5; background: rgba(18, 191, 165, 0.15); border: 1px solid rgba(18, 191, 165, 0.3); padding: 3px 12px; border-radius: 50px;">
                Guest Trader Session
              </span>
            </div>

            <!-- Expanded Session Countdown Card (Task 3 Requirement) -->
            <div style="background: rgba(17, 28, 68, 0.85); border: 1px solid rgba(105, 86, 245, 0.35); border-radius: 14px; padding: 14px 18px; margin-bottom: 18px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span style="font-size: 0.8rem; color: #94A3B8; font-weight: 600;">⏱️ Guest Session Remaining</span>
                <span style="font-size: 0.75rem; color: #12BFA5; font-weight: 700; background: rgba(18, 191, 165, 0.15); padding: 2px 8px; border-radius: 4px;">2-Hour Limit</span>
              </div>
              <div style="font-size: 1.8rem; font-weight: 800; font-family: 'Outfit', sans-serif; color: #FFFFFF; letter-spacing: 1px; display: flex; align-items: center; gap: 8px;">
                <span class="guest-countdown-timer" id="profile-session-countdown">01:59:59</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(255, 255, 255, 0.08); font-size: 0.78rem; color: #94A3B8;">
                <span>📅 <span class="live-clock-date">--</span></span>
                <span>🕒 <span class="live-clock-time">--</span></span>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px;">
              <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); padding: 12px; border-radius: 12px; text-align: center;">
                <span style="font-size: 0.72rem; color: #94A3B8; text-transform: uppercase; font-weight: 700;">Virtual Capital</span>
                <h5 style="font-size: 1.15rem; color: #12BFA5; margin-top: 4px; font-weight: 800;">₹10,00,000</h5>
              </div>
              <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); padding: 12px; border-radius: 12px; text-align: center;">
                <span style="font-size: 0.72rem; color: #94A3B8; text-transform: uppercase; font-weight: 700;">Account Mode</span>
                <h5 style="font-size: 1.05rem; color: #8B7EFF; margin-top: 4px; font-weight: 800;">Risk-Free Sandbox</h5>
              </div>
            </div>

            <div style="display: flex; gap: 10px;">
              <button type="button" id="profile-modal-logout-btn" class="demo-account-btn" style="flex: 1; border-color: rgba(239, 68, 68, 0.4); color: #EF4444; background: rgba(239, 68, 68, 0.1);">
                Logout Session
              </button>
              <button type="button" id="profile-close-btn" class="auth-submit-btn" style="flex: 1;">
                Done
              </button>
            </div>
          </div>
        </div>

        <div id="tradexp-settings-modal" class="auth-modal-backdrop">
          <div class="auth-modal-card" style="max-width: 440px;">
            <div class="auth-modal-header">
              <h3 class="auth-modal-title">Settings &amp; Preferences</h3>
              <button type="button" id="close-settings-modal" class="auth-modal-close">&times;</button>
            </div>
            <div style="display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px;">
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08);">
                <div>
                  <h5 style="font-size: 0.92rem; font-weight: 600;">Dark Theme Mode</h5>
                  <p style="font-size: 0.75rem; color: #94A3B8;">Toggle between fintech dark and light themes</p>
                </div>
                <button type="button" id="settings-theme-toggle-btn" class="tradexp-hamburger-btn" style="width: 36px; height: 36px;" title="Toggle theme">🌓</button>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.08);">
                <div>
                  <h5 style="font-size: 0.92rem; font-weight: 600;">Reset Paper Portfolio</h5>
                  <p style="font-size: 0.75rem; color: #94A3B8;">Restore virtual cash to ₹10,00,000</p>
                </div>
                <button type="button" id="btn-reset-portfolio-setting" class="demo-account-btn" style="width: auto; padding: 6px 14px; font-size: 0.8rem;">Reset</button>
              </div>
            </div>
            <button type="button" id="settings-close-btn" class="auth-submit-btn" style="width: 100%;">Close</button>
          </div>
        </div>
      `;
      const div = document.createElement('div');
      div.innerHTML = modalMarkup;
      document.body.appendChild(div);
    }

    // DOM Elements
    const drawer = document.getElementById('tradexp-sidebar-drawer');
    const overlay = document.getElementById('tradexp-sidebar-overlay');
    const closeBtn = document.getElementById('tradexp-drawer-close');
    const profileModal = document.getElementById('tradexp-profile-modal');
    const settingsModal = document.getElementById('tradexp-settings-modal');

    const openDrawer = () => {
      if (drawer && overlay) {
        drawer.classList.add('open');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    };

    const closeDrawer = () => {
      if (drawer && overlay) {
        drawer.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    };

    // Attach to any TradeXP hamburger drawer buttons on the page
    document.querySelectorAll('.tradexp-hamburger-btn, [data-tradexp-drawer-trigger]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openDrawer();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    // Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
        if (profileModal) profileModal.classList.remove('show');
        if (settingsModal) settingsModal.classList.remove('show');
      }
    });

    // Profile link
    const profileLink = document.getElementById('sidebar-profile-link');
    if (profileLink) {
      profileLink.addEventListener('click', (e) => {
        e.preventDefault();
        closeDrawer();
        if (profileModal) profileModal.classList.add('show');
      });
    }
    const closeProfile = document.getElementById('close-profile-modal');
    const closeProfileBtn = document.getElementById('profile-close-btn');
    if (closeProfile) closeProfile.addEventListener('click', () => profileModal.classList.remove('show'));
    if (closeProfileBtn) closeProfileBtn.addEventListener('click', () => profileModal.classList.remove('show'));

    // Settings link
    const settingsLink = document.getElementById('sidebar-settings-link');
    if (settingsLink) {
      settingsLink.addEventListener('click', (e) => {
        e.preventDefault();
        closeDrawer();
        if (settingsModal) settingsModal.classList.add('show');
      });
    }
    const closeSettings = document.getElementById('close-settings-modal');
    const closeSettingsBtn = document.getElementById('settings-close-btn');
    if (closeSettings) closeSettings.addEventListener('click', () => settingsModal.classList.remove('show'));
    if (closeSettingsBtn) closeSettingsBtn.addEventListener('click', () => settingsModal.classList.remove('show'));

    // Theme toggle button in settings
    const settingsThemeBtn = document.getElementById('settings-theme-toggle-btn');
    if (settingsThemeBtn) {
      settingsThemeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('theme', nextTheme);
      });
    }

    // Reset portfolio
    const btnResetPort = document.getElementById('btn-reset-portfolio-setting');
    if (btnResetPort) {
      btnResetPort.addEventListener('click', () => {
        localStorage.setItem('paper_portfolio', JSON.stringify({
          cash: 1000000,
          holdings: {},
          history: []
        }));
        alert('Virtual portfolio reset to ₹10,00,000 cash!');
      });
    }

    // Logout link
    const logoutLink = document.getElementById('sidebar-logout-link');
    const profileLogoutBtn = document.getElementById('profile-modal-logout-btn');

    const handleLogout = (e) => {
      if (e) e.preventDefault();
      if (confirm('Are you sure you want to exit your guest session?')) {
        if (window.TradeXPAuth && typeof window.TradeXPAuth.logout === 'function') {
          window.TradeXPAuth.logout('index.html?guest=1');
        } else {
          localStorage.removeItem('tradexp_session');
          window.location.href = 'index.html?guest=1';
        }
      }
    };

    if (logoutLink) logoutLink.addEventListener('click', handleLogout);
    if (profileLogoutBtn) profileLogoutBtn.addEventListener('click', handleLogout);

    // ================= SMART AUTO-HIDE NAVBAR ON SCROLL =================
    // Intelligent Scroll Behavior:
    // - At top (< 80px): Fully visible, normal appearance
    // - Scroll down > 80px: Smoothly slide upward and hide
    // - Scroll up: Smoothly reveal with translucent backdrop blur (.scrolled)
    // - Focus inside nav or drawer open: Keep visible
    // - Small movement threshold prevents flickering
    let lastScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    let navScrollTicking = false;
    const SCROLL_MIN_DOWN = 80;   // Downward scroll threshold past 80px
    const SCROLL_DELTA = 10;      // Movement delta to prevent jitter

    const isNavFocusInside = () => {
      const activeEl = document.activeElement;
      if (!activeEl) return false;
      return Boolean(activeEl.closest('.navbar, .home-navbar'));
    };

    const isDrawerOrModalOpen = () => {
      const activeDrawer = document.querySelector('.tradexp-sidebar-drawer.open');
      const activeOverlay = document.querySelector('.tradexp-sidebar-overlay.active');
      const profileModal = document.querySelector('#tradexp-profile-modal.show');
      const settingsModal = document.querySelector('#tradexp-settings-modal.show');
      const openMega = document.querySelector('.nav-mega-item.open');
      const openNotif = document.querySelector('#notification-dropdown.active');
      const openProfile = document.querySelector('#profile-dropdown.active');
      return Boolean(activeDrawer || activeOverlay || profileModal || settingsModal || openMega || openNotif || openProfile);
    };

    const handleNavScroll = () => {
      const currentScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop || 0);
      const navbars = document.querySelectorAll('.navbar, .home-navbar');

      // Keep header visible if keyboard focus is inside, or if dropdown/drawer/modal is open
      const forceVisible = isNavFocusInside() || isDrawerOrModalOpen();

      navbars.forEach(nav => {
        if (forceVisible) {
          nav.classList.remove('navbar-hidden');
        } else if (currentScrollY > SCROLL_MIN_DOWN) {
          if (currentScrollY > lastScrollY + SCROLL_DELTA) {
            // Scrolling DOWN past 80-100px -> smoothly slide upward and hide
            nav.classList.add('navbar-hidden');
            // Close any open mega menus when header hides
            document.querySelectorAll('.nav-mega-item.open').forEach(item => {
              item.classList.remove('open');
              const btn = item.querySelector('.nav-mega-trigger');
              if (btn) btn.setAttribute('aria-expanded', 'false');
            });
          } else if (currentScrollY < lastScrollY - SCROLL_DELTA) {
            // Scrolling UP -> smoothly reveal with translucent blur
            nav.classList.remove('navbar-hidden');
          }
        } else {
          // Returning to top (< 80px) -> fully visible, restore normal state
          nav.classList.remove('navbar-hidden');
        }

        // Translucent backdrop blur state after scrolling past 20px
        if (currentScrollY > 20) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
      });

      lastScrollY = currentScrollY;
      navScrollTicking = false;
    };

    window.addEventListener('scroll', () => {
      if (!navScrollTicking) {
        window.requestAnimationFrame(handleNavScroll);
        navScrollTicking = true;
      }
    }, { passive: true });

    // Accessibility: when keyboard focus enters navigation, ensure it is revealed
    document.addEventListener('focusin', (e) => {
      if (e.target && e.target.closest && e.target.closest('.navbar, .home-navbar')) {
        document.querySelectorAll('.navbar, .home-navbar').forEach(nav => {
          nav.classList.remove('navbar-hidden');
        });
      }
    });

    // ================= INTERACTIVE MEGA DROPDOWNS CONTROLLER =================
    const megaItems = document.querySelectorAll('.nav-mega-item');
    
    const closeAllMegaMenus = () => {
      megaItems.forEach(item => {
        item.classList.remove('open');
        const trigger = item.querySelector('.nav-mega-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
    };

    megaItems.forEach(item => {
      const trigger = item.querySelector('.nav-mega-trigger');
      if (!trigger) return;

      // Click to toggle
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isOpen = item.classList.contains('open');
        closeAllMegaMenus();
        
        // Also close other popups
        const notifDropdown = document.getElementById('notification-dropdown');
        const profileDropdown = document.getElementById('profile-dropdown');
        if (notifDropdown) notifDropdown.classList.remove('active');
        if (profileDropdown) profileDropdown.classList.remove('active');

        if (!isOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });

      // Desktop hover support (smooth UX)
      let hoverTimeout;
      item.addEventListener('mouseenter', () => {
        if (window.innerWidth > 900) {
          clearTimeout(hoverTimeout);
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });

      item.addEventListener('mouseleave', () => {
        if (window.innerWidth > 900) {
          hoverTimeout = setTimeout(() => {
            item.classList.remove('open');
            trigger.setAttribute('aria-expanded', 'false');
          }, 150);
        }
      });

      // Close when clicking any menu item inside
      const menuLinks = item.querySelectorAll('.mega-card');
      menuLinks.forEach(link => {
        link.addEventListener('click', () => {
          closeAllMegaMenus();
        });
      });
    });

    // Global click outside closes mega menus
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-mega-item')) {
        closeAllMegaMenus();
      }
    });

    // Escape key closes mega menus
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllMegaMenus();
      }
    });

    window.TradeXPSidebar = {
      open: openDrawer,
      close: closeDrawer
    };
  });
})();
