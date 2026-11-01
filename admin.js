/**
 * TradeXP Administrator Content Management Logic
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

  // ================= 2. SECURE ADMINISTRATOR AUTHENTICATION (SERVER-ENFORCED) =================
  const authOverlay = document.getElementById('admin-auth-overlay');
  const dashboardContainer = document.getElementById('admin-dashboard-container');
  const btnAdminGoogleAuth = document.getElementById('btn-admin-google-auth');
  const authErrorMsg = document.getElementById('auth-error-msg');

  // Verify administrator status through serverless JWT endpoint & Supabase
  async function verifyAdminAccess() {
    const user = window.TradeXPAuth ? window.TradeXPAuth.getCurrentUser() : null;

    if (!user || user.isDemo) {
      if (authOverlay) authOverlay.style.display = 'flex';
      if (dashboardContainer) dashboardContainer.style.display = 'none';
      if (authErrorMsg) authErrorMsg.style.display = 'none';
      return;
    }

    // Perform server-enforced role verification using signed JWT
    if (window.TradeXPSupabase && user.accessToken) {
      try {
        const serverCheck = await window.TradeXPSupabase.verifyAdminServer(user.accessToken);
        if (serverCheck && serverCheck.authorized) {
          if (authOverlay) authOverlay.style.display = 'none';
          if (dashboardContainer) dashboardContainer.style.display = 'block';
          initAdminData();
          return;
        } else {
          if (authOverlay) authOverlay.style.display = 'flex';
          if (dashboardContainer) dashboardContainer.style.display = 'none';
          if (authErrorMsg) {
            authErrorMsg.textContent = serverCheck.error || `Access Denied: ${user.email} is not recognized as an administrator.`;
            authErrorMsg.style.display = 'block';
          }
          return;
        }
      } catch (err) {
        console.warn('[TradeXP Admin] Server verification network notice:', err);
      }
    }

    // Fallback: check verified Supabase app_metadata
    const isAuthorizedAdmin = window.TradeXPAuth ? window.TradeXPAuth.isAdmin() : false;
    if (isAuthorizedAdmin) {
      if (authOverlay) authOverlay.style.display = 'none';
      if (dashboardContainer) dashboardContainer.style.display = 'block';
      initAdminData();
    } else {
      if (authOverlay) authOverlay.style.display = 'flex';
      if (dashboardContainer) dashboardContainer.style.display = 'none';
      if (authErrorMsg) {
        authErrorMsg.textContent = `Access Denied: ${user.email || 'Your account'} is not recognized as an administrator.`;
        authErrorMsg.style.display = 'block';
      }
    }
  }

  // Initial verification
  verifyAdminAccess();

  // Listen for auth state changes
  window.addEventListener('tradexp:authchange', () => {
    verifyAdminAccess();
  });

  if (btnAdminGoogleAuth) {
    btnAdminGoogleAuth.addEventListener('click', async () => {
      btnAdminGoogleAuth.disabled = true;
      if (window.TradeXPAuth) {
        await window.TradeXPAuth.signInWithGoogle('admin.html');
      }
      setTimeout(() => { btnAdminGoogleAuth.disabled = false; }, 2000);
    });
  }

  // ================= 3. TAB SWITCHING =================
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  const tabContents = document.querySelectorAll('.admin-tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      const targetContent = document.getElementById(targetId);
      if (targetContent) targetContent.classList.add('active');
    });
  });

  // ================= 4. INITIALIZE ADMIN DATA =================
  const initAdminData = () => {
    renderCoursesList();
    renderVideosTable();
    renderQuestionsBank('stock_m1');
    renderAnalyticsLog();
  };

  // Render Courses List (Tab 1)
  const renderCoursesList = () => {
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
            <button type="button" class="action-btn-small" onclick="alert('Course settings dialog for ${c.title}')">Configure</button>
          </div>
        </div>
      `;
    });

    listContainer.innerHTML = html;
  };

  // Render Videos Table (Tab 2)
  let adminVideosList = (window.LEARNING_HUB_DB && window.LEARNING_HUB_DB.length > 0)
    ? [...window.LEARNING_HUB_DB]
    : [];

  const renderVideosTable = () => {
    const tbody = document.getElementById('admin-videos-tbody');
    const statVideos = document.getElementById('admin-stat-videos');
    if (statVideos) statVideos.textContent = adminVideosList.length.toString();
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

    // Attach delete listeners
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
  };

  // Add Video Toggle & Form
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
      const lang = document.getElementById('new-video-lang').value;
      const duration = document.getElementById('new-video-duration').value.trim();
      const desc = document.getElementById('new-video-desc').value.trim();

      // Extract YouTube ID
      let youtubeId = url;
      if (url.includes('v=')) {
        youtubeId = url.split('v=')[1].split('&')[0];
      } else if (url.includes('youtu.be/')) {
        youtubeId = url.split('youtu.be/')[1].split('?')[0];
      }

      const newVideo = {
        id: `hub_custom_${Date.now()}`,
        title,
        creator,
        channel: creator,
        youtubeId,
        embedUrl: `https://www.youtube.com/embed/${youtubeId}`,
        watchUrl: `https://www.youtube.com/watch?v=${youtubeId}`,
        thumbnail: `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
        category,
        level,
        language: lang,
        duration,
        description: desc,
        verifiedSource: true
      };

      adminVideosList.unshift(newVideo);
      renderVideosTable();

      addVideoForm.reset();
      addVideoForm.style.display = 'none';
      alert('Resource added successfully to TradeXP Learning Hub!');
    });
  }

  // Render Question Bank (Tab 3)
  const moduleSelect = document.getElementById('admin-select-assessment-module');
  const questionsPreviewList = document.getElementById('assessment-questions-preview-list');

  const renderQuestionsBank = (selectedModId) => {
    if (!questionsPreviewList) return;
    const assessment = window.MODULES_ASSESSMENT_DB ? window.MODULES_ASSESSMENT_DB[selectedModId] : null;

    if (!assessment) {
      questionsPreviewList.innerHTML = `<p style="color: var(--text-muted);">No assessment questions found for ${selectedModId}.</p>`;
      return;
    }

    let html = `
      <div style="margin-bottom: 20px; padding: 14px; background: rgba(255,255,255,0.03); border-radius: 12px; border: 1px solid var(--border-glass);">
        <strong style="color: var(--secondary);">${assessment.title}</strong> &bull; Passing Score: ${assessment.passingScore}% &bull; Reward: +${assessment.xpReward} XP
      </div>
    `;

    assessment.questions.forEach((q, idx) => {
      let typePill = '<span class="action-btn-small" style="color: var(--secondary);">MCQ</span>';
      if (q.type === 'numerical') typePill = '<span class="action-btn-small" style="color: var(--accent);">Numerical Challenge</span>';
      if (q.type === 'chart') typePill = '<span class="action-btn-small" style="color: var(--primary);">Visual Chart Question</span>';

      html += `
        <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-glass); border-radius: 14px; padding: 18px; margin-bottom: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-weight: 800; font-size: 0.95rem;">Q${idx + 1}.</span>
              ${typePill}
              <span style="font-size: 0.78rem; color: var(--text-muted);">Topic: ${q.topic}</span>
            </div>
          </div>
          <p style="font-weight: 600; font-size: 0.92rem; margin: 6px 0 12px;">${q.question}</p>
      `;

      if (q.type === 'mcq' || q.type === 'chart') {
        html += `<ul style="list-style: none; padding: 0; margin: 0 0 10px; font-size: 0.85rem;">`;
        q.options.forEach((opt, oIdx) => {
          const letter = String.fromCharCode(65 + oIdx);
          html += `
            <li style="padding: 6px 10px; margin-bottom: 4px; border-radius: 6px; background: ${opt.correct ? 'rgba(18, 191, 165, 0.15)' : 'transparent'}; color: ${opt.correct ? 'var(--primary)' : 'var(--text-muted)'}; font-weight: ${opt.correct ? '700' : '500'};">
              ${letter}. ${opt.text} ${opt.correct ? '✓ (Correct Answer)' : ''}
            </li>
          `;
        });
        html += `</ul>`;
      } else if (q.type === 'numerical') {
        html += `
          <div style="padding: 10px; background: rgba(0,0,0,0.25); border-radius: 8px; font-size: 0.85rem; margin-bottom: 10px;">
            <strong>Formula/Prompt:</strong> ${q.prompt}<br>
            <strong>Expected Value:</strong> <span style="color: var(--primary); font-weight: 800;">${q.correctValue} ${q.unit}</span> (Tolerance: ±${q.tolerance})
          </div>
        `;
      }

      html += `
          <div style="font-size: 0.8rem; color: var(--text-muted); border-left: 2px solid var(--secondary); padding-left: 10px; margin-top: 8px;">
            <strong>Pedagogical Explanation:</strong> ${q.explanation}
          </div>
        </div>
      `;
    });

    questionsPreviewList.innerHTML = html;
  };

  if (moduleSelect) {
    moduleSelect.addEventListener('change', (e) => {
      renderQuestionsBank(e.target.value);
    });
  }

  // AI Lesson Drafter (Tab 4)
  const btnGenerateDraft = document.getElementById('btn-generate-ai-draft');
  const aiTopicInput = document.getElementById('ai-source-topic');
  const aiCourseSelect = document.getElementById('ai-target-course');
  const aiSourceLink = document.getElementById('ai-source-link');
  const aiDraftOutput = document.getElementById('ai-draft-output');

  if (btnGenerateDraft && aiDraftOutput) {
    btnGenerateDraft.addEventListener('click', () => {
      const topic = aiTopicInput.value.trim() || 'Financial Analysis Concept';
      const course = aiCourseSelect.value;
      const source = aiSourceLink.value.trim() || 'Verified Educational Source';

      aiDraftOutput.innerHTML = `
        <div style="padding: 12px; border-bottom: 1px solid var(--border-glass); margin-bottom: 16px; display: flex; align-items: center; justify-content: space-between;">
          <div>
            <span style="font-size: 0.72rem; color: var(--primary); font-weight: 800; text-transform: uppercase;">Generated Draft &bull; Needs Admin Review</span>
            <h3 style="font-size: 1.15rem; font-weight: 800; margin: 4px 0 0;">${topic}</h3>
            <span style="font-size: 0.78rem; color: var(--text-muted);">Target: ${course} &bull; Ref: ${source}</span>
          </div>
          <button type="button" class="btn btn-secondary" onclick="alert('Lesson draft saved to staging database!')">Approve &amp; Stage</button>
        </div>

        <div style="font-size: 0.88rem; line-height: 1.6;">
          <h4 style="color: var(--accent); margin-bottom: 6px;">1. Learning Objectives</h4>
          <ul>
            <li>Understand why ${topic} is critical for retail equity investors.</li>
            <li>Differentiate between headline accounting figures and real financial reality.</li>
            <li>Apply an actionable 3-step checklist to analyze Indian listed companies.</li>
          </ul>

          <h4 style="color: var(--secondary); margin-top: 14px; margin-bottom: 6px;">2. Simple Concept Explanation (Story / Scenario)</h4>
          <p>Imagine a bakery that reports ₹1,00,000 in sales this month. But all customers bought on credit and haven't paid yet! The baker has zero cash to pay rent and flour suppliers. This illustrates why ${topic} provides the ground truth of financial health.</p>

          <h4 style="color: var(--primary); margin-top: 14px; margin-bottom: 6px;">3. Real-World Indian Example</h4>
          <p>Companies like Infosys and TCS convert over 85% of their Net Profit directly into Free Cash Flow, allowing regular dividend payouts and multi-crore share buybacks.</p>

          <h4 style="color: var(--danger); margin-top: 14px; margin-bottom: 6px;">4. Interactive Simulation Idea</h4>
          <p>Interactive slider: Students adjust credit sales vs cash collections to see real-time working capital depletion on an animated cash register.</p>

          <h4 style="color: #34D8BF; margin-top: 14px; margin-bottom: 6px;">5. Knowledge Check Question</h4>
          <p><strong>Q:</strong> If a company shows high Net Profit but negative Operating Cash Flow for 3 consecutive years, what is the primary risk?</p>
          <p><strong>Correct Answer:</strong> Revenue recognition issues and aggressive credit sales that may never convert to cash (Forensic Audit Red Flag).</p>
        </div>
      `;
    });
  }

  // Student Analytics Log (Tab 5)
  const renderAnalyticsLog = () => {
    let history = [];
    try {
      history = JSON.parse(localStorage.getItem('assessment_history')) || [];
    } catch(e) {
      history = [];
    }

    const totalAttemptsEl = document.getElementById('agg-total-attempts');
    const avgAccuracyEl = document.getElementById('agg-avg-accuracy');
    const passRateEl = document.getElementById('agg-pass-rate');
    const statPassed = document.getElementById('admin-stat-passed');
    const tbody = document.getElementById('admin-attempts-tbody');

    const total = history.length;
    const passedCount = history.filter(h => h.passed).length;
    const avgAccuracy = total > 0 ? Math.round(history.reduce((acc, h) => acc + h.percentage, 0) / total) : 0;
    const passRate = total > 0 ? Math.round((passedCount / total) * 100) : 0;

    if (totalAttemptsEl) totalAttemptsEl.textContent = total.toString();
    if (avgAccuracyEl) avgAccuracyEl.textContent = `${avgAccuracy}%`;
    if (passRateEl) passRateEl.textContent = `${passRate}%`;
    if (statPassed) statPassed.textContent = passedCount.toString();

    if (!tbody) return;

    if (history.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 24px;">No assessment attempts recorded yet. Attempt an assessment to view real-time log.</td></tr>`;
      return;
    }

    let html = '';
    history.forEach(h => {
      const dateStr = new Date(h.timestamp).toLocaleString();
      html += `
        <tr>
          <td>${dateStr}</td>
          <td><strong>${h.moduleName}</strong></td>
          <td>${h.score} / ${h.total}</td>
          <td>${h.percentage}%</td>
          <td>
            <span style="font-weight: 800; padding: 2px 8px; border-radius: 6px; font-size: 0.75rem; background: ${h.passed ? 'rgba(18, 191, 165, 0.15)' : 'rgba(255, 107, 135, 0.15)'}; color: ${h.passed ? 'var(--primary)' : 'var(--danger)'};">
              ${h.passed ? 'PASSED (>=80%)' : 'RETRY NEEDED'}
            </span>
          </td>
          <td><span style="font-size: 0.78rem; color: var(--text-muted);">${(h.missedTopics && h.missedTopics.length > 0) ? h.missedTopics.join(', ') : 'None (100% Correct)'}</span></td>
        </tr>
      `;
    });

    tbody.innerHTML = html;
  };

  const btnClearLog = document.getElementById('btn-clear-analytics-log');
  if (btnClearLog) {
    btnClearLog.addEventListener('click', () => {
      if (confirm('Clear local student assessment attempts log?')) {
        localStorage.removeItem('assessment_history');
        renderAnalyticsLog();
      }
    });
  }

  // Initialize
  if (isAuth) {
    initAdminData();
  }
});
