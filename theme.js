/* 
================================================================
   TRADEXP UNIFIED GLOBAL THEME PROVIDER
   - Light Mode is the DEFAULT for all new visitors
   - Dark Mode activates only when user manually toggles it ON
   - Persisted in localStorage ('theme' & 'tradexp_theme')
   - Real-time cross-tab synchronization via storage events
   - Zero-flash inline initialization
   - Global API: window.TradeXPTheme
================================================================
*/

(function(window) {
  'use strict';

  const STORAGE_KEY = 'theme';
  const ALT_KEY = 'tradexp_theme';

  const ThemeProvider = {
    // 1. Get current theme (LIGHT IS DEFAULT)
    getTheme: function() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(ALT_KEY);
        // Explicitly check for 'dark'; anything else (null, undefined, 'light') defaults to 'light'
        return saved === 'dark' ? 'dark' : 'light';
      } catch (e) {
        return 'light';
      }
    },

    // 2. Set theme and broadcast to DOM & other tabs
    setTheme: function(theme, broadcast = true) {
      const activeTheme = theme === 'dark' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', activeTheme);
      
      try {
        localStorage.setItem(STORAGE_KEY, activeTheme);
        localStorage.setItem(ALT_KEY, activeTheme);
      } catch (e) {
        // Storage might be restricted
      }

      // Update all toggle buttons in DOM
      this.syncToggleButtons(activeTheme);

      if (broadcast) {
        window.dispatchEvent(new CustomEvent('tradexp:themechange', {
          detail: { theme: activeTheme }
        }));
      }

      return activeTheme;
    },

    // 3. Toggle between Light and Dark
    toggleTheme: function() {
      const current = this.getTheme();
      const next = current === 'light' ? 'dark' : 'light';
      return this.setTheme(next);
    },

    // 4. Synchronize all theme toggle buttons across the DOM
    syncToggleButtons: function(theme) {
      const isDark = theme === 'dark';
      
      // Update buttons with sun/moon SVG icons or emoji indicators
      document.querySelectorAll('#theme-toggle, .theme-toggle-btn, #settings-theme-toggle-btn').forEach(btn => {
        const sunIcon = btn.querySelector('.sun-icon');
        const moonIcon = btn.querySelector('.moon-icon');

        if (sunIcon && moonIcon) {
          if (isDark) {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
          } else {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
          }
        } else if (btn.id === 'settings-theme-toggle-btn') {
          btn.textContent = isDark ? '☀️' : '🌙';
        }

        const label = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
      });
    },

    // 5. Initialize listeners & storage event listener for cross-tab sync
    init: function() {
      const current = this.getTheme();
      document.documentElement.setAttribute('data-theme', current);
      this.syncToggleButtons(current);

      // Cross-tab theme sync
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY || e.key === ALT_KEY) {
          const syncedTheme = e.newValue === 'dark' ? 'dark' : 'light';
          document.documentElement.setAttribute('data-theme', syncedTheme);
          ThemeProvider.syncToggleButtons(syncedTheme);
          window.dispatchEvent(new CustomEvent('tradexp:themechange', {
            detail: { theme: syncedTheme }
          }));
        }
      });

      // Bind all theme toggles across the page
      document.querySelectorAll('#theme-toggle, .theme-toggle-btn, #settings-theme-toggle-btn').forEach(btn => {
        // Remove existing onclick and replace with unified handler
        btn.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          ThemeProvider.toggleTheme();
        };
      });
    }
  };

  // Immediate execution to ensure data-theme is set before full rendering
  const active = ThemeProvider.getTheme();
  document.documentElement.setAttribute('data-theme', active);

  // Bind buttons once DOM is loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => ThemeProvider.init());
  } else {
    ThemeProvider.init();
  }

  // Expose to window
  window.TradeXPTheme = ThemeProvider;

})(window);
