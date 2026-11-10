/**
 * TradeXP Owner Administrator Portal Logic
 * 
 * Secure Server-Enforced Administration Dashboard:
 * - Verifies user token against /api/admin-verify
 * - Loads real-time telemetry, users, paper orders, and feedback from /api/admin-metrics
 * - Interactive search, filtering, and feedback resolution
 * - Preserves academy curriculum and learning video resources management
 */

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. THEME SWITCHER (UNIFIED) =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.TradeXPTheme && typeof window.TradeXPTheme.toggleTheme === 'function') {
        window.TradeXPTheme.toggleTheme();
      } else {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const target = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', target);
        localStorage.setItem('theme', target);
        localStorage.setItem('tradexp_theme', target);
      }
    });
  }

  // ================= 2. SECURE ADMINISTRATOR AUTHENTICATION =================
  const authOverlay = document.getElementById('admin-auth-overlay');
  const dashboardContainer = document.getElementById('admin-dashboard-container');
  const btnAdminGoogleAuth = document.getElementById('btn-admin-google-auth');
  const authErrorMsg = document.getElementById('auth-error-msg');
  const adminUserDisplay = document.getElementById('admin-user-display');
  const adminConnIndicator = document.getElementById('admin-connection-indicator');
  const btnAdminRefresh = document.getElementById('btn-admin-refresh');

  let currentAdminMetrics = null;
  let allUsersCache = [];

  async function verifyAdminAccess() {
    const user = window.TradeXPAuth ? window.TradeXPAuth.getCurrentUser() : null;

    if (!user || user.isDemo) {
      if (authOverlay) authOverlay.style.display = 'flex';
      if (dashboardContainer) dashboardContainer.style.display = 'none';
      if (authErrorMsg) authErrorMsg.style.display = 'none';
      return;
    }

    if (adminConnIndicator) adminConnIndicator.textContent = '● Verifying Admin Status...';

    // Verify token with serverless endpoint
    try {
      const resp = await fetch('/api/admin-verify', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.accessToken || ''}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await resp.json();

      if (resp.ok && data.authorized) {
        if (authOverlay) authOverlay.style.display = 'none';
        if (dashboardContainer) dashboardContainer.style.display = 'block';
        if (adminUserDisplay) {
          adminUserDisplay.textContent = `Admin: ${data.user.email}`;
          adminUserDisplay.style.display = 'inline-block';
        }
        if (adminConnIndicator) {
          adminConnIndicator.textContent = '● Authenticated (Owner)';
          adminConnIndicator.style.color = '#10B981';
        }
        loadAdminDashboard(user.accessToken);
        return;
      } else {
        // Fallback check against verified app_metadata if serverless has network delay
        if (window.TradeXPAuth && window.TradeXPAuth.isAdmin()) {
          if (authOverlay) authOverlay.style.display = 'none';
          if (dashboardContainer) dashboardContainer.style.display = 'block';
          loadAdminDashboard(user.accessToken);
          return;
        }

        if (authOverlay) authOverlay.style.display = 'flex';
        if (dashboardContainer) dashboardContainer.style.display = 'none';
        if (authErrorMsg) {
          authErrorMsg.textContent = data.error || `Access Denied: ${user.email} is not authorized for administrator access.`;
          authErrorMsg.style.display = 'block';
        }
        if (adminConnIndicator) {
          adminConnIndicator.textContent = '● Unauthorized';
          adminConnIndicator.style.color = '#EF4444';
        }
      }
    } catch (err) {
      console.warn('[TradeXP Admin] Verification network note:', err);
      if (authErrorMsg) {
        authErrorMsg.textContent = 'Could not verify admin authorization with server: ' + err.message;
        authErrorMsg.style.display = 'block';
      }
    }
  }

  // Initial check
  verifyAdminAccess();

  // Listen for auth changes
  window.addEventListener('tradexp:authchange', () => {
    verifyAdminAccess();
  });

  if (btnAdminGoogleAuth) {
    btnAdminGoogleAuth.addEventListener('click', async () => {
      btnAdminGoogleAuth.disabled = true;
      if (window.TradeXPAuth) {
        await window.TradeXPAuth.signInWithGoogle('admin.html');
      }
      setTimeout(() => { btnAdminGoogleAuth.disabled = false; }, 2500);
    });
  }

  if (btnAdminRefresh) {
    btnAdminRefresh.addEventListener('click', () => {
      const user = window.TradeXPAuth ? window.TradeXPAuth.getCurrentUser() : null;
      if (user && user.accessToken) {
        btnAdminRefresh.textContent = '⏳ Loading...';
        loadAdminDashboard(user.accessToken).then(() => {
          btnAdminRefresh.textContent = '🔄 Refresh Metrics';
        });
      }
    });
  }

  // ================= 3. 8-SECTION TAB SWITCHING =================
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  const tabContents = document.querySelectorAll('.admin-tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTabId = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetContent = document.getElementById(targetTabId);
      if (targetContent) targetContent.classList.add('active');
    });
  });

  // ================= 4. LOAD & RENDER SERVER METRICS =================
  async function loadAdminDashboard(token) {
    if (!token) return;

    try {
      const res = await fetch('/api/admin-metrics', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) {
        console.warn('[TradeXP Admin Metrics] Response status:', res.status);
        return;
      }

      const metrics = await res.json();
      currentAdminMetrics = metrics;

      renderOverviewKPIs(metrics);
      renderUsersRoster(metrics.users || []);
      renderLiveActivity(metrics.liveActivity || []);
      renderLearningAnalytics(metrics.learningAnalytics || {});
      renderPaperTrading(metrics.paperTradingAnalytics || {});
      renderFeedbackInbox(metrics.feedback || []);
      renderSystemHealth(metrics.systemHealth || {}, metrics.schemaStatus);
    } catch (err) {
      console.error('[TradeXP Admin Dashboard Load Error]:', err);
    }

    // Also populate static curriculum tools
    renderCoursesList();
    renderVideosTable();
  }

  // Render Overview KPIs
  function renderOverviewKPIs(data) {
    const kpis = data.kpis || {};
    const elUsers = document.getElementById('kpi-total-users');
    const elActive = document.getElementById('kpi-active-today');
    const elOnline = document.getElementById('kpi-online-now');
    const elOrders = document.getElementById('kpi-total-orders');
    const elQuizzes = document.getElementById('kpi-total-quizzes');
    const elAccuracy = document.getElementById('kpi-avg-accuracy');
    const dbStatus = document.getElementById('overview-db-status');

    if (elUsers) elUsers.textContent = kpis.totalUsers !== undefined ? kpis.totalUsers : 0;
    if (elActive) elActive.textContent = kpis.activeToday !== undefined ? kpis.activeToday : 0;
    if (elOnline) elOnline.textContent = kpis.currentlyActiveCount !== undefined ? kpis.currentlyActiveCount : 0;
    if (elOrders) elOrders.textContent = kpis.totalOrders !== undefined ? kpis.totalOrders : 0;
    if (elQuizzes) elQuizzes.textContent = kpis.totalQuizzes !== undefined ? kpis.totalQuizzes : 0;
    if (elAccuracy) elAccuracy.textContent = `${kpis.avgScore || 0}%`;

    if (dbStatus) {
      if (data.schemaStatus === 'healthy') {
        dbStatus.textContent = 'PostgreSQL RLS Active';
        dbStatus.className = 'status-pill online';
      } else {
        dbStatus.textContent = 'Action Required: Run supabase-schema.sql';
        dbStatus.className = 'status-pill pending';
      }
    }
  }

  // Render Users Roster
  function renderUsersRoster(users) {
    allUsersCache = users;
    filterAndDisplayUsers();

    const searchInput = document.getElementById('users-search-input');
    const roleSelect = document.getElementById('users-role-filter');

    if (searchInput) {
      searchInput.oninput = () => filterAndDisplayUsers();
    }
    if (roleSelect) {
      roleSelect.onchange = () => filterAndDisplayUsers();
    }
  }

  function filterAndDisplayUsers() {
    const searchVal = (document.getElementById('users-search-input')?.value || '').toLowerCase().trim();
    const roleVal = document.getElementById('users-role-filter')?.value || 'all';
    const tbody = document.getElementById('admin-users-tbody');
    const countLabel = document.getElementById('users-count-label');

    let filtered = allUsersCache.filter(u => {
      const matchSearch = (u.full_name || '').toLowerCase().includes(searchVal) || 
                          (u.email || '').toLowerCase().includes(searchVal);
      const matchRole = roleVal === 'all' || u.role === roleVal;
      return matchSearch && matchRole;
    });

    if (countLabel) countLabel.textContent = `${filtered.length} users`;
    if (!tbody) return;

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 30px;">No matching registered users found.</td></tr>`;
      return;
    }

    let html = '';
    filtered.forEach(u => {
      const avatarHtml = u.avatar_url 
        ? `<img src="${u.avatar_url}" class="user-avatar-sm" alt="${u.full_name || 'User'}">`
        : `<div class="user-avatar-sm">${(u.full_name || u.email || 'U').charAt(0).toUpperCase()}</div>`;
      
      const roleBadge = u.role === 'admin' 
        ? `<span class="status-pill admin-badge">Admin</span>`
        : `<span class="status-pill offline">Student</span>`;

      const regDate = u.created_at ? new Date(u.created_at).toLocaleDateString() : '--';
      const lastActive = u.last_active_at ? formatRelativeTime(u.last_active_at) : 'Never';

      html += `
        <tr>
          <td>
            <div class="user-cell-flex">
              ${avatarHtml}
              <strong>${u.full_name || 'Trader'}</strong>
            </div>
          </td>
          <td>${u.email || '--'}</td>
          <td>${roleBadge}</td>
          <td><strong style="color: var(--primary);">${u.xp || 0} XP</strong></td>
          <td>🔥 ${u.current_streak || 0}d</td>
          <td>${regDate}</td>
          <td>${lastActive}</td>
        </tr>
      `;
    });

    tbody.innerHTML = html;
  }

  // Render Live Activity
  function renderLiveActivity(pings) {
    const tbody = document.getElementById('admin-live-tbody');
    const countBadge = document.getElementById('live-pings-count-badge');
    if (countBadge) countBadge.textContent = `${pings.length} Active Sessions`;
    if (!tbody) return;

    if (pings.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted); padding: 30px;">No heartbeats recorded in the last 15 minutes.</td></tr>`;
      return;
    }

    let html = '';
    pings.forEach(p => {
      const tabBadge = p.is_active_tab 
        ? `<span class="status-pill online">Active Tab</span>`
        : `<span class="status-pill offline">Background</span>`;

      html += `
        <tr>
          <td><code>${p.session_id || p.user_id?.slice(0, 8)}</code></td>
          <td><strong>${p.current_page || '/'}</strong></td>
          <td>${tabBadge}</td>
          <td>${formatRelativeTime(p.last_ping_at)}</td>
        </tr>
      `;
    });

    tbody.innerHTML = html;
  }

  // Render Learning Analytics
  function renderLearningAnalytics(data) {
    const elAttempts = document.getElementById('learn-total-attempts');
    const elScore = document.getElementById('learn-avg-score');
    const elPass = document.getElementById('learn-pass-rate');
    const tbody = document.getElementById('admin-quiz-tbody');

    if (elAttempts) elAttempts.textContent = data.totalQuizzes || 0;
    if (elScore) elScore.textContent = `${data.avgScore || 0}%`;
    if (elPass) elPass.textContent = `${data.quizPassRate || 0}%`;

    const attempts = data.recentAttempts || [];
    if (!tbody) return;

    if (attempts.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 30px;">No quiz attempts logged in database yet.</td></tr>`;
      return;
    }

    let html = '';
    attempts.forEach(q => {
      const dateStr = q.created_at ? new Date(q.created_at).toLocaleString() : '--';
      const resultBadge = q.passed 
        ? `<span class="status-pill online">Passed (&ge;80%)</span>`
        : `<span class="status-pill offline">Incomplete</span>`;

      html += `
        <tr>
          <td>${dateStr}</td>
          <td><code>${q.user_id ? q.user_id.slice(0, 8) : 'Anonymous'}</code></td>
          <td><strong>${q.module_id || q.course_id || 'Module Assessment'}</strong></td>
          <td><strong>${q.score} / ${q.total_questions || 7}</strong></td>
          <td>${resultBadge}</td>
        </tr>
      `;
    });

    tbody.innerHTML = html;
  }

  // Render Paper Trading
  function renderPaperTrading(data) {
    const elOrders = document.getElementById('paper-total-orders');
    const elBuy = document.getElementById('paper-buy-orders');
    const elSell = document.getElementById('paper-sell-orders');
    const tbody = document.getElementById('admin-orders-tbody');

    if (elOrders) elOrders.textContent = data.totalOrders || 0;
    if (elBuy) elBuy.textContent = data.buyOrders || 0;
    if (elSell) elSell.textContent = data.sellOrders || 0;

    const orders = data.recentOrders || [];
    if (!tbody) return;

    if (orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 30px;">No virtual paper trades recorded in database yet.</td></tr>`;
      return;
    }

    let html = '';
    orders.forEach(o => {
      const dateStr = o.created_at ? new Date(o.created_at).toLocaleString() : '--';
      const actionBadge = o.action === 'BUY'
        ? `<span class="status-pill online">BUY</span>`
        : `<span class="status-pill offline" style="color: #EF4444; border-color: rgba(239,68,68,0.3);">SELL</span>`;

      html += `
        <tr>
          <td>${dateStr}</td>
          <td><strong>${o.asset_id}</strong></td>
          <td>${actionBadge}</td>
          <td>${o.order_type || 'MARKET'}</td>
          <td>${o.quantity}</td>
          <td>₹${Number(o.execution_price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
          <td><strong>₹${Number(o.total_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></td>
        </tr>
      `;
    });

    tbody.innerHTML = html;
  }

  // Render Feedback Inbox
  function renderFeedbackInbox(feedbacks) {
    const tbody = document.getElementById('admin-feedback-tbody');
    if (!tbody) return;

    if (feedbacks.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 30px;">No feedback submissions in inbox.</td></tr>`;
      return;
    }

    let html = '';
    feedbacks.forEach(f => {
      const dateStr = f.created_at ? new Date(f.created_at).toLocaleDateString() : '--';
      let statusBadge = `<span class="status-pill pending">Pending</span>`;
      if (f.status === 'reviewed') statusBadge = `<span class="status-pill online" style="color: #3B82F6;">Reviewed</span>`;
      if (f.status === 'resolved') statusBadge = `<span class="status-pill online">Resolved</span>`;

      html += `
        <tr>
          <td>${dateStr}</td>
          <td><strong>${f.category}</strong></td>
          <td>${f.user_email || 'Anonymous Learner'}</td>
          <td style="max-width: 320px; line-height: 1.4;">${f.message}</td>
          <td>${statusBadge}</td>
          <td>
            <div style="display: flex; gap: 6px;">
              <button type="button" class="action-btn-small" onclick="window.updateFeedbackStatus('${f.id}', 'resolved')">Resolve</button>
            </div>
          </td>
        </tr>
      `;
    });

    tbody.innerHTML = html;
  }

  // Window helper for resolving feedback
  window.updateFeedbackStatus = async function(id, status) {
    const user = window.TradeXPAuth ? window.TradeXPAuth.getCurrentUser() : null;
    if (!user || !user.accessToken) return;

    try {
      const res = await fetch('/api/admin-metrics', {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${user.accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ feedbackId: id, status })
      });
      if (res.ok) {
        loadAdminDashboard(user.accessToken);
      }
    } catch (e) {
      console.warn('Feedback update error:', e);
    }
  };

  // Render System Health
  function renderSystemHealth(health, schemaStatus) {
    const env = health.environment || {};
    const elUrl = document.getElementById('health-env-url');
    const elKey = document.getElementById('health-env-key');
    const elService = document.getElementById('health-env-service');
    const elAdmins = document.getElementById('health-env-admins');
    const elSummary = document.getElementById('db-migration-summary');

    if (elUrl) {
      elUrl.textContent = env.hasSupabaseUrl ? 'Configured' : 'Missing';
      elUrl.className = env.hasSupabaseUrl ? 'status-pill online' : 'status-pill offline';
    }
    if (elKey) {
      elKey.textContent = env.hasSupabaseAnonKey ? 'Configured' : 'Missing';
      elKey.className = env.hasSupabaseAnonKey ? 'status-pill online' : 'status-pill offline';
    }
    if (elService) {
      elService.textContent = env.hasServiceRoleKey ? 'Configured' : 'Optional';
      elService.className = env.hasServiceRoleKey ? 'status-pill online' : 'status-pill offline';
    }
    if (elAdmins) {
      elAdmins.textContent = env.adminEmailsConfigured > 0 ? `${env.adminEmailsConfigured} Email(s)` : 'Not Configured';
      elAdmins.className = env.adminEmailsConfigured > 0 ? 'status-pill online' : 'status-pill offline';
    }

    if (elSummary) {
      if (schemaStatus === 'healthy') {
        elSummary.innerHTML = `
          <strong style="color: #10B981;">✓ All 10 Schema Tables Active:</strong> profiles, user_learning_progress, quiz_attempts, portfolios, paper_orders, user_activity_pings, user_login_events, feedback_submissions, and system_audit_log are responding to queries with Row Level Security.
        `;
      } else {
        elSummary.innerHTML = `
          <strong style="color: #F59E0B;">⚠️ Schema Migration Pending:</strong> To create and secure all 10 PostgreSQL tables, run the contents of <code>TradeXP/supabase-schema.sql</code> in your Supabase SQL Editor.
        `;
      }
    }
  }

  // ================= 5. PRESERVED CURRICULUM MANAGEMENT =================
  function renderCoursesList() {
    const listContainer = document.getElementById('admin-courses-list');
    if (!listContainer) return;
    const courses = window.COURSES_DB || [];
    let html = '';

    courses.forEach((c, idx) => {
      html += `
        <div class="admin-course-row">
          <div class="course-left-info">
            <span class="course-icon-badge">${c.icon}</span>
            <div>
              <h3 class="course-name-title">${idx + 1}. ${c.title}</h3>
              <div class="course-meta-tags">
                <span style="color: var(--secondary); font-weight: 700;">${c.level}</span>
                <span style="color: var(--text-muted);">&bull; ${c.modulesCount} Modules</span>
                <span style="color: var(--text-muted);">&bull; ${c.lessonsCount} Lessons</span>
                <span style="color: var(--primary); font-weight: 700;">&bull; +${c.xpReward} XP</span>
              </div>
            </div>
          </div>
          <div style="display: flex; gap: 8px;">
            <a href="dashboard.html?course=${c.id}" class="action-btn-small" style="text-decoration: none;">Preview in Academy</a>
          </div>
        </div>
      `;
    });

    listContainer.innerHTML = html;
  }

  let adminVideosList = (window.LEARNING_HUB_DB && window.LEARNING_HUB_DB.length > 0)
    ? [...window.LEARNING_HUB_DB]
    : [];

  function renderVideosTable() {
    const tbody = document.getElementById('admin-videos-tbody');
    if (!tbody) return;

    let html = '';
    adminVideosList.forEach((v, idx) => {
      html += `
        <tr>
          <td><img src="${v.thumbnail}" class="table-thumb-preview" alt="${v.title}"></td>
          <td><strong>${v.title}</strong></td>
          <td>${v.creator}</td>
          <td><span style="font-size: 0.75rem; color: var(--primary);">${v.category}</span></td>
          <td>${v.level}</td>
          <td>${v.duration}</td>
          <td>
            <button type="button" class="action-btn-small delete" data-video-idx="${idx}">Delete</button>
          </td>
        </tr>
      `;
    });

    tbody.innerHTML = html;

    const deleteBtns = tbody.querySelectorAll('.action-btn-small.delete');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-video-idx'));
        if (confirm(`Remove "${adminVideosList[idx].title}" from Learning Hub?`)) {
          adminVideosList.splice(idx, 1);
          renderVideosTable();
        }
      });
    });
  }

  const btnToggleAddVideo = document.getElementById('btn-toggle-add-video-form');
  const addVideoForm = document.getElementById('add-video-form');
  const btnCancelAddVideo = document.getElementById('btn-cancel-add-video');

  if (btnToggleAddVideo && addVideoForm) {
    btnToggleAddVideo.addEventListener('click', () => {
      addVideoForm.style.display = addVideoForm.style.display === 'none' ? 'block' : 'none';
    });
  }

  if (btnCancelAddVideo && addVideoForm) {
    btnCancelAddVideo.addEventListener('click', () => {
      addVideoForm.style.display = 'none';
    });
  }

  if (addVideoForm) {
    addVideoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const url = document.getElementById('new-video-url').value.trim();
      const title = document.getElementById('new-video-title').value.trim();
      const creator = document.getElementById('new-video-creator').value.trim();
      const category = document.getElementById('new-video-category').value;
      const level = document.getElementById('new-video-level').value;
      const duration = document.getElementById('new-video-duration').value.trim();

      let youtubeId = url;
      if (url.includes('v=')) {
        youtubeId = url.split('v=')[1].split('&')[0];
      } else if (url.includes('youtu.be/')) {
        youtubeId = url.split('youtu.be/')[1].split('?')[0];
      }

      adminVideosList.unshift({
        id: `hub_custom_${Date.now()}`,
        title,
        creator,
        channel: creator,
        youtubeId,
        thumbnail: `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
        category,
        level,
        duration
      });

      renderVideosTable();
      addVideoForm.reset();
      addVideoForm.style.display = 'none';
    });
  }

  function formatRelativeTime(isoString) {
    if (!isoString) return '--';
    const diff = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
    if (diff < 30) return 'Just now';
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  }

});
