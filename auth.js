/* 
================================================================
   TRADEXP AUTHENTICATION CORE & SESSION MANAGER
   Local-first, secure, persistent user authentication system
================================================================
*/

(function(window) {
  'use strict';

  const STORAGE_USERS_KEY = 'tradexp_users';
  const STORAGE_SESSION_KEY = 'tradexp_session';

  // Seed default demo user if not already present
  const initDefaultUsers = () => {
    let users = [];
    try {
      users = JSON.parse(localStorage.getItem(STORAGE_USERS_KEY)) || [];
    } catch(e) {
      users = [];
    }

    const demoExists = users.some(u => u.email.toLowerCase() === 'vansh@tradexp.com');
    if (!demoExists) {
      users.push({
        id: 'usr_' + Date.now(),
        name: 'Vansh Pratap',
        email: 'vansh@tradexp.com',
        password: 'password123',
        joinedAt: new Date().toISOString(),
        xp: parseInt(localStorage.getItem('xp')) || 350,
        streak: parseInt(localStorage.getItem('streak')) || 3
      });
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
    }
  };

  initDefaultUsers();

  const Auth = {
    // Get all registered users
    getUsers: function() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY)) || [];
      } catch(e) {
        return [];
      }
    },

    // Get current logged-in user session
    getCurrentUser: function() {
      try {
        const session = JSON.parse(localStorage.getItem(STORAGE_SESSION_KEY));
        if (session && session.email) return session;
        return null;
      } catch(e) {
        return null;
      }
    },

    // Register a new user
    signup: function(name, email, password, confirmPassword) {
      name = (name || '').trim();
      email = (email || '').trim().toLowerCase();
      password = password || '';
      confirmPassword = confirmPassword || '';

      if (!name || name.length < 2) {
        return { success: false, error: 'Please enter your full name (at least 2 characters).' };
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        return { success: false, error: 'Please enter a valid email address.' };
      }

      if (password.length < 6) {
        return { success: false, error: 'Password must be at least 6 characters long.' };
      }

      if (password !== confirmPassword) {
        return { success: false, error: 'Passwords do not match. Please re-check.' };
      }

      const users = this.getUsers();
      const existing = users.find(u => u.email.toLowerCase() === email);
      if (existing) {
        return { success: false, error: 'An account with this email already exists. Please log in.' };
      }

      const newUser = {
        id: 'usr_' + Date.now(),
        name: name,
        email: email,
        password: password, // client-side simulation
        joinedAt: new Date().toISOString(),
        xp: 100, // Welcome signup bonus
        streak: 1
      };

      users.push(newUser);
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));

      // Create session
      const sessionUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        joinedAt: newUser.joinedAt,
        xp: newUser.xp,
        streak: newUser.streak
      };
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(sessionUser));
      localStorage.setItem('xp', '100');
      localStorage.setItem('streak', '1');

      return { success: true, user: sessionUser };
    },

    // Log in existing user
    login: function(email, password) {
      email = (email || '').trim().toLowerCase();
      password = password || '';

      if (!email || !password) {
        return { success: false, error: 'Please provide both email and password.' };
      }

      const users = this.getUsers();
      const user = users.find(u => u.email.toLowerCase() === email);

      if (!user) {
        return { success: false, error: 'No account found with this email. Please sign up.' };
      }

      if (user.password !== password) {
        return { success: false, error: 'Incorrect password. Please try again or use Forgot Password.' };
      }

      const sessionUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        joinedAt: user.joinedAt || new Date().toISOString(),
        xp: user.xp || parseInt(localStorage.getItem('xp')) || 350,
        streak: user.streak || parseInt(localStorage.getItem('streak')) || 3
      };
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(sessionUser));

      return { success: true, user: sessionUser };
    },

    // Instant demo login
    loginDemo: function() {
      const sessionUser = {
        id: 'usr_demo',
        name: 'Vansh Pratap',
        email: 'vansh@tradexp.com',
        joinedAt: '2026-10-01T00:00:00.000Z',
        xp: parseInt(localStorage.getItem('xp')) || 350,
        streak: parseInt(localStorage.getItem('streak')) || 3
      };
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(sessionUser));
      return { success: true, user: sessionUser };
    },

    // Reset password
    resetPassword: function(email, newPassword) {
      email = (email || '').trim().toLowerCase();
      newPassword = newPassword || '';

      if (!email) {
        return { success: false, error: 'Please enter your registered email address.' };
      }
      if (newPassword.length < 6) {
        return { success: false, error: 'New password must be at least 6 characters long.' };
      }

      const users = this.getUsers();
      const user = users.find(u => u.email.toLowerCase() === email);
      if (!user) {
        return { success: false, error: 'No account registered with this email.' };
      }

      user.password = newPassword;
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
      return { success: true, message: 'Password updated successfully! Please log in.' };
    },

    // Log out user
    logout: function(redirectTo) {
      localStorage.removeItem(STORAGE_SESSION_KEY);
      window.location.href = redirectTo || 'login.html';
    },

    // Guard route: redirect if not logged in
    requireAuth: function(redirectUrl) {
      const user = this.getCurrentUser();
      if (!user) {
        window.location.href = redirectUrl || 'login.html';
        return false;
      }
      return true;
    }
  };

  window.TradeXPAuth = Auth;
})(window);
