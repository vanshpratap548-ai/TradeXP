/* 
================================================================================
   TRADEXP ACADEMY DASHBOARD MASTER CONTROLLER (V6.0)
   Exact Approved Reference Implementation
   - Live Session & User Telemetry from TradeXPAuth & localStorage
   - Horizontal 5-Module Illustrated Roadmap with real prerequisites
   - Quick Financial Tools Workspace with live calculators & Chart.js
   - Interactive Trading Psychology Lab & verified video player
   - Dynamic Continue Learning, Missions, and 7-Day Streak
================================================================================
*/

document.addEventListener('DOMContentLoaded', async () => {
  'use strict';

  // ================= 1. THEME INITIALIZATION =================
  const getThemePref = () => localStorage.getItem('tradexp_theme') || localStorage.getItem('theme') || 'light';
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
  };
  applyTheme(getThemePref());

  // ================= 2. USER AUTHENTICATION & CORE STATS =================
  let userXp = Number(localStorage.getItem('xp') ?? 1250) || 1250;
  let userStreak = Number(localStorage.getItem('streak') ?? 7) || 7;
  
  let completedLessons = [];
  try {
    completedLessons = JSON.parse(localStorage.getItem('completed_lessons')) || [];
  } catch (e) {
    completedLessons = [];
  }

  let completedAssessments = [];
  try {
    completedAssessments = JSON.parse(localStorage.getItem('completed_assessments')) || [];
  } catch (e) {
    completedAssessments = [];
  }

  let unlockedModules = [];
  try {
    unlockedModules = JSON.parse(localStorage.getItem('unlocked_modules')) || ['stock_m1'];
  } catch (e) {
    unlockedModules = ['stock_m1'];
  }

  let triedFinancialTool = localStorage.getItem('tradexp_mission_tool_done') === 'true';

  let currentUser = null;
  if (window.TradeXPAuth) {
    try {
      if (typeof window.TradeXPAuth.ready === 'function') {
        await window.TradeXPAuth.ready();
      }
      currentUser = typeof window.TradeXPAuth.getCurrentUser === 'function' ? window.TradeXPAuth.getCurrentUser() : null;
    } catch (e) {
      console.warn('TradeXPAuth init warning:', e);
    }
  }

  // Format Indian Rupee currency
  const formatINR = (val) => '₹' + Math.round(val).toLocaleString('en-IN');

  // Simple clean toast alert
  const showToast = (msg, isSuccess = false) => {
    const existing = document.getElementById('tradexp-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'tradexp-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 28px;
      right: 28px;
      padding: 12px 20px;
      border-radius: 999px;
      background: ${isSuccess ? 'linear-gradient(135deg, #10B981, #059669)' : 'linear-gradient(135deg, #1E1B4B, #2D275A)'};
      color: #FFFFFF;
      font-size: 0.88rem;
      font-weight: 700;
      box-shadow: 0 10px 25px rgba(0,0,0,0.25);
      z-index: 99999;
      display: flex;
      align-items: center;
      gap: 8px;
      animation: toastFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    toast.innerHTML = isSuccess ? `<span>✓</span> <span>${msg}</span>` : `<span>ℹ️</span> <span>${msg}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  };

  // Update Navbar & Welcome Banner
  const updateUserDataUI = () => {
    const navXp = document.getElementById('nav-xp-val');
    const navStreak = document.getElementById('nav-streak-val');
    const navAvatar = document.getElementById('dashboard-avatar-circle');
    const dropdownUserName = document.getElementById('dropdown-user-name');
    const dropdownUserEmail = document.getElementById('popover-user-email');
    const welcomeName = document.getElementById('dashboard-welcome-name');
    const welcomeLevelNum = document.getElementById('welcome-level-num');
    const welcomeLevelTitle = document.getElementById('welcome-level-title');
    const welcomeXpRatio = document.getElementById('welcome-xp-ratio');
    const xpProgressBar = document.getElementById('user-level-progress-bar');
    const sidebarStreakBadge = document.getElementById('sidebar-streak-days');

    // Level calculation (Level 1: <1000, Level 2: 1000-2000, etc.)
    const userLevel = Math.max(1, Math.floor(userXp / 1000) + 1);
    const nextLevelTarget = userLevel * 1000;
    const currentLevelBase = (userLevel - 1) * 1000;
    const progressInLevel = userXp - currentLevelBase;
    const levelPct = Math.min(100, Math.max(5, Math.round((progressInLevel / 1000) * 100)));

    if (navXp) navXp.textContent = `${userXp.toLocaleString('en-IN')} XP`;
    if (navStreak) navStreak.textContent = `${userStreak} Day Streak`;
    if (sidebarStreakBadge) sidebarStreakBadge.textContent = `${userStreak} Days`;

    if (welcomeLevelNum) welcomeLevelNum.textContent = `Level ${userLevel}`;
    if (welcomeLevelTitle) welcomeLevelTitle.textContent = userLevel >= 2 ? 'Rookie Trader' : 'Apprentice Trader';

    if (welcomeXpRatio) welcomeXpRatio.textContent = `${userXp.toLocaleString('en-IN')} / ${nextLevelTarget.toLocaleString('en-IN')} XP`;
    if (xpProgressBar) xpProgressBar.style.width = `${levelPct}%`;

    const displayName = currentUser?.name || 'Vansh';
    if (welcomeName) welcomeName.textContent = displayName;
    if (dropdownUserName) dropdownUserName.textContent = displayName;

    if (dropdownUserEmail && currentUser?.email) {
      dropdownUserEmail.textContent = currentUser.email;
      dropdownUserEmail.style.display = 'block';
    }

    if (navAvatar) {
      if (currentUser?.name) {
        const initials = currentUser.name.trim().split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase();
        navAvatar.textContent = initials || 'VR';
      } else {
        navAvatar.textContent = 'VR';
      }
    }

    // 7-Day Streak Tracker UI (Mon to Sun)
    const dayCircles = document.querySelectorAll('#streak-week-tracker .ref-streak-day');
    if (dayCircles.length === 7) {
      dayCircles.forEach((dayEl, idx) => {
        const circle = dayEl.querySelector('.ref-day-circle');
        if (circle) {
          if (idx < Math.min(7, userStreak)) {
            dayEl.classList.remove('inactive');
            dayEl.classList.add('active');
            circle.classList.remove('empty');
            circle.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
          } else {
            dayEl.classList.remove('active');
            dayEl.classList.add('inactive');
            circle.classList.add('empty');
            circle.innerHTML = '';
          }
        }
      });
    }
  };

  updateUserDataUI();

  // Profile dropdown toggle
  const profileTrigger = document.getElementById('profile-trigger');
  const profileDropdown = document.getElementById('profile-dropdown');
  if (profileTrigger && profileDropdown) {
    profileTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      profileDropdown.classList.toggle('active');
    });
    document.addEventListener('click', () => {
      profileDropdown.classList.remove('active');
    });
  }

  // Logout button
  const logoutBtn = document.getElementById('dashboard-logout-link');
  if (logoutBtn && window.TradeXPAuth) {
    logoutBtn.addEventListener('click', async () => {
      try {
        await window.TradeXPAuth.logout();
      } catch (e) {
        localStorage.removeItem('tradexp_session');
        window.location.replace('index.html');
      }
    });
  }

  // ================= 3. ACTIVE COURSE & ROADMAP MODULES =================
  const coursesDb = window.COURSES_DB || [];
  const activeCourse = coursesDb.find(c => c.id === 'stock_fundamentals') || coursesDb[0];

  const courseSequence = activeCourse ? activeCourse.modules.flatMap((module, moduleIndex) =>
    module.lessons.map((lesson, lessonIndex) => ({
      ...lesson, moduleId: module.id, moduleTitle: module.title, moduleIndex, lessonIndex
    }))) : [];

  // Update Course Progress stats
  const updateCourseProgress = () => {
    const totalLessons = courseSequence.length || 15;
    const completedCount = courseSequence.filter(l => completedLessons.includes(l.id)).length;
    const pct = Math.round((completedCount / totalLessons) * 100);

    const completedModCount = activeCourse.modules.filter(m => {
      const isAllLessonsDone = (m.lessons || []).every(l => completedLessons.includes(l.id));
      const isExamPassed = completedAssessments.includes(m.id);
      return isAllLessonsDone && isExamPassed;
    }).length;

    const pathModulesDone = document.getElementById('path-modules-done');
    const pathProgressPct = document.getElementById('path-progress-pct');
    const courseProgressFill = document.getElementById('course-progress-fill');

    if (pathModulesDone) pathModulesDone.textContent = `${completedModCount} of 5 Modules`;
    if (pathProgressPct) pathProgressPct.textContent = `${pct}%`;
    if (courseProgressFill) courseProgressFill.style.width = `${pct}%`;
  };

  updateCourseProgress();

  // Handle Module Card Clicks & Unlock Logic
  const moduleCards = document.querySelectorAll('.ref-module-card');
  moduleCards.forEach((card, idx) => {
    const moduleId = card.dataset.moduleId;
    const modData = activeCourse?.modules?.find(m => m.id === moduleId) || activeCourse?.modules?.[idx];

    // Determine lock state
    const isUnlocked = idx === 0 || completedAssessments.includes(activeCourse.modules[idx - 1]?.id) || unlockedModules.includes(moduleId);
    const isCompleted = (modData?.lessons || []).every(l => completedLessons.includes(l.id)) && completedAssessments.includes(moduleId);

    // Sync card classes
    card.classList.remove('locked', 'active', 'completed');
    if (isCompleted) {
      card.classList.add('completed');
    } else if (isUnlocked) {
      card.classList.add('active');
    } else {
      card.classList.add('locked');
    }

    card.addEventListener('click', (e) => {
      // Don't double trigger if clicked directly on a button inside
      if (e.target.closest('.ref-btn-module-start')) {
        openModuleOverview(moduleId);
        return;
      }

      if (!isUnlocked) {
        const prevTitle = activeCourse.modules[idx - 1]?.title || `Module ${idx}`;
        showToast(`Complete "${prevTitle}" to unlock this module!`);
      } else {
        openModuleOverview(moduleId);
      }
    });
  });

  // Start Module 1 CTA
  const btnStartMod1 = document.getElementById('btn-start-module-1');
  if (btnStartMod1) {
    btnStartMod1.addEventListener('click', (e) => {
      e.stopPropagation();
      openModuleOverview('stock_m1');
    });
  }

  // ================= 4. MODULE OVERVIEW MODAL =================
  const moduleOverviewModal = document.getElementById('module-overview-modal');
  const btnCloseModuleModal = document.getElementById('btn-close-module-modal');

  const openModuleOverview = (moduleId) => {
    if (!moduleOverviewModal || !activeCourse) return;

    const mod = activeCourse.modules.find(m => m.id === moduleId) || activeCourse.modules[0];
    const modIdx = activeCourse.modules.indexOf(mod) + 1;

    const modalNum = document.getElementById('modal-module-num');
    const modalTitle = document.getElementById('modal-module-title');
    const modalDesc = document.getElementById('modal-module-desc');
    const modalProgText = document.getElementById('modal-module-progress-text');
    const modalProgFill = document.getElementById('modal-module-progress-fill');
    const modalLessonsList = document.getElementById('modal-lessons-list');
    const btnStartAssessment = document.getElementById('btn-start-assessment');

    if (modalNum) modalNum.textContent = `MODULE ${modIdx}`;
    if (modalTitle) modalTitle.textContent = mod.title;
    if (modalDesc) modalDesc.textContent = mod.description;

    const modLessons = mod.lessons || [];
    const completedCount = modLessons.filter(l => completedLessons.includes(l.id)).length;
    const pct = Math.round((completedCount / (modLessons.length || 1)) * 100);

    if (modalProgText) modalProgText.textContent = `${completedCount} / ${modLessons.length}`;
    if (modalProgFill) modalProgFill.style.width = `${pct}%`;

    if (modalLessonsList) {
      modalLessonsList.innerHTML = '';
      modLessons.forEach((lesson, lIdx) => {
        const isDone = completedLessons.includes(lesson.id);
        const item = document.createElement('div');
        item.className = 'modal-lesson-item';
        item.innerHTML = `
          <div class="modal-lesson-left">
            <span class="modal-lesson-num">${modIdx}.${lIdx + 1}</span>
            <div>
              <strong class="modal-lesson-title">${lesson.title}</strong>
              <div style="font-size: 0.74rem; color: #64748B;">⏱️ ${lesson.duration} &bull; ⭐ +${lesson.xp} XP</div>
            </div>
          </div>
          <a href="lesson.html?id=${lesson.id}" class="btn btn-sm ${isDone ? 'btn-outline' : 'btn-primary'}" style="padding: 6px 14px; font-size: 0.8rem; border-radius: 999px; text-decoration: none;">
            ${isDone ? 'Review ✓' : 'Start &rarr;'}
          </a>
        `;
        modalLessonsList.appendChild(item);
      });
    }

    if (btnStartAssessment) {
      btnStartAssessment.href = `assessment.html?module=${mod.id}`;
      if (completedCount === modLessons.length) {
        btnStartAssessment.classList.remove('btn-outline');
        btnStartAssessment.classList.add('btn-primary');
        btnStartAssessment.textContent = 'Take Assessment &rarr;';
      } else {
        btnStartAssessment.classList.add('btn-outline');
        btnStartAssessment.classList.remove('btn-primary');
        btnStartAssessment.textContent = `Complete All Lessons First (${completedCount}/${modLessons.length})`;
      }
    }

    moduleOverviewModal.classList.remove('hidden');
  };

  if (btnCloseModuleModal) {
    btnCloseModuleModal.addEventListener('click', () => {
      moduleOverviewModal.classList.add('hidden');
    });
  }

  // ================= 5. QUICK FINANCIAL TOOLS WORKSPACE MODAL =================
  const financialToolsModal = document.getElementById('financial-tools-modal');
  const btnCloseCalcModal = document.getElementById('btn-close-calc-modal');
  const calcTabs = document.querySelectorAll('.calc-tab-btn');
  const calcPanes = document.querySelectorAll('.calc-pane');

  // Chart instances
  let sipChart = null;
  let lumpChart = null;
  let swpChart = null;
  let compChart = null;

  const markToolMissionDone = () => {
    if (!triedFinancialTool) {
      triedFinancialTool = true;
      localStorage.setItem('tradexp_mission_tool_done', 'true');
      updateMissionsUI();
      showToast('Mission Progress: Financial Tool Explored! (+30 XP ready)', true);
    }
  };

  const switchCalcTab = (toolKey) => {
    calcTabs.forEach(tab => {
      tab.classList.toggle('active', tab.dataset.tab === toolKey);
    });
    calcPanes.forEach(pane => {
      pane.classList.toggle('active', pane.id === `pane-${toolKey}`);
    });

    markToolMissionDone();

    // Trigger chart render for selected tab
    setTimeout(() => {
      if (toolKey === 'sip') updateSipCalc();
      if (toolKey === 'lumpsum') updateLumpCalc();
      if (toolKey === 'swp') updateSwpCalc();
      if (toolKey === 'risk-reward') updateRiskRewardCalc();
      if (toolKey === 'compounding') updateCompCalc();
    }, 50);
  };

  calcTabs.forEach(tab => {
    tab.addEventListener('click', () => switchCalcTab(tab.dataset.tab));
  });

  const openFinancialTools = (toolKey = 'sip') => {
    if (!financialToolsModal) return;
    financialToolsModal.classList.remove('hidden');
    switchCalcTab(toolKey);
  };

  // Wire dashboard tool card clicks
  document.querySelectorAll('.ref-tool-item').forEach(btn => {
    btn.addEventListener('click', () => {
      openFinancialTools(btn.dataset.tool);
    });
  });

  const btnExploreAllTools = document.getElementById('btn-explore-all-tools');
  if (btnExploreAllTools) {
    btnExploreAllTools.addEventListener('click', (e) => {
      e.preventDefault();
      openFinancialTools('sip');
    });
  }

  const navBtnFinancialLab = document.getElementById('nav-btn-financial-lab');
  if (navBtnFinancialLab) {
    navBtnFinancialLab.addEventListener('click', () => {
      openFinancialTools('sip');
    });
  }

  if (btnCloseCalcModal) {
    btnCloseCalcModal.addEventListener('click', () => {
      financialToolsModal.classList.add('hidden');
    });
  }

  // --- Calculator Calculations & Chart.js Visualizations ---

  // 1. SIP Calculator
  const sipMonthly = document.getElementById('sip-monthly');
  const sipRate = document.getElementById('sip-rate');
  const sipYears = document.getElementById('sip-years');
  const sipYearsOut = document.getElementById('sip-years-out');
  const sipResInvested = document.getElementById('sip-res-invested');
  const sipResReturns = document.getElementById('sip-res-returns');
  const sipResTotal = document.getElementById('sip-res-total');

  const updateSipCalc = () => {
    if (!sipMonthly || !sipRate || !sipYears) return;
    const P = parseFloat(sipMonthly.value) || 0;
    const r = parseFloat(sipRate.value) || 0;
    const y = parseInt(sipYears.value, 10) || 1;
    if (sipYearsOut) sipYearsOut.textContent = `${y} Years`;

    const n = y * 12;
    const i = (r / 100) / 12;
    let totalInvested = P * n;
    let futureValue = 0;

    if (i > 0) {
      futureValue = P * (((Math.pow(1 + i, n) - 1) / i) * (1 + i));
    } else {
      futureValue = totalInvested;
    }
    const wealthGain = Math.max(0, futureValue - totalInvested);

    if (sipResInvested) sipResInvested.textContent = formatINR(totalInvested);
    if (sipResReturns) sipResReturns.textContent = `+${formatINR(wealthGain)}`;
    if (sipResTotal) sipResTotal.textContent = formatINR(futureValue);

    // Chart.js SIP Doughnut
    const ctx = document.getElementById('sip-chart-canvas');
    if (ctx && window.Chart) {
      if (sipChart) sipChart.destroy();
      sipChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Total Invested', 'Est. Wealth Gain'],
          datasets: [{
            data: [totalInvested, wealthGain],
            backgroundColor: ['#A78BFA', '#10B981'],
            borderWidth: 2,
            borderColor: '#FFFFFF'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { family: 'Inter', size: 11 } } }
          }
        }
      });
    }
  };

  [sipMonthly, sipRate, sipYears].forEach(el => {
    if (el) el.addEventListener('input', updateSipCalc);
  });

  // 2. Lumpsum Calculator
  const lumpPrincipal = document.getElementById('lump-principal');
  const lumpRate = document.getElementById('lump-rate');
  const lumpYears = document.getElementById('lump-years');
  const lumpYearsOut = document.getElementById('lump-years-out');
  const lumpResInvested = document.getElementById('lump-res-invested');
  const lumpResReturns = document.getElementById('lump-res-returns');
  const lumpResTotal = document.getElementById('lump-res-total');

  const updateLumpCalc = () => {
    if (!lumpPrincipal || !lumpRate || !lumpYears) return;
    const P = parseFloat(lumpPrincipal.value) || 0;
    const r = (parseFloat(lumpRate.value) || 0) / 100;
    const t = parseInt(lumpYears.value, 10) || 1;
    if (lumpYearsOut) lumpYearsOut.textContent = `${t} Years`;

    const futureValue = P * Math.pow(1 + r, t);
    const wealthGain = Math.max(0, futureValue - P);

    if (lumpResInvested) lumpResInvested.textContent = formatINR(P);
    if (lumpResReturns) lumpResReturns.textContent = `+${formatINR(wealthGain)}`;
    if (lumpResTotal) lumpResTotal.textContent = formatINR(futureValue);

    const ctx = document.getElementById('lump-chart-canvas');
    if (ctx && window.Chart) {
      if (lumpChart) lumpChart.destroy();
      lumpChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Principal', 'Wealth Growth'],
          datasets: [{
            data: [P, wealthGain],
            backgroundColor: ['#6366F1', '#10B981'],
            borderWidth: 2,
            borderColor: '#FFFFFF'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { family: 'Inter', size: 11 } } }
          }
        }
      });
    }
  };

  [lumpPrincipal, lumpRate, lumpYears].forEach(el => {
    if (el) el.addEventListener('input', updateLumpCalc);
  });

  // 3. SWP Planner
  const swpCorpus = document.getElementById('swp-corpus');
  const swpMonthly = document.getElementById('swp-monthly');
  const swpRate = document.getElementById('swp-rate');
  const swpYears = document.getElementById('swp-years');
  const swpYearsOut = document.getElementById('swp-years-out');
  const swpResWithdrawn = document.getElementById('swp-res-withdrawn');
  const swpResRemaining = document.getElementById('swp-res-remaining');
  const swpResStatus = document.getElementById('swp-res-status');

  const updateSwpCalc = () => {
    if (!swpCorpus || !swpMonthly || !swpRate || !swpYears) return;
    let balance = parseFloat(swpCorpus.value) || 0;
    const withdrawal = parseFloat(swpMonthly.value) || 0;
    const annualRate = (parseFloat(swpRate.value) || 0) / 100;
    const monthlyRate = annualRate / 12;
    const years = parseInt(swpYears.value, 10) || 1;
    if (swpYearsOut) swpYearsOut.textContent = `${years} Years`;

    const totalMonths = years * 12;
    let totalWithdrawn = 0;
    let depletedMonth = null;

    for (let m = 1; m <= totalMonths; m++) {
      balance = balance * (1 + monthlyRate) - withdrawal;
      if (balance <= 0) {
        depletedMonth = m;
        balance = 0;
        totalWithdrawn += withdrawal;
        break;
      }
      totalWithdrawn += withdrawal;
    }

    if (swpResWithdrawn) swpResWithdrawn.textContent = formatINR(totalWithdrawn);
    if (swpResRemaining) swpResRemaining.textContent = formatINR(balance);

    if (swpResStatus) {
      if (depletedMonth) {
        swpResStatus.textContent = `Depletes in Year ${(depletedMonth / 12).toFixed(1)} ⚠️`;
        swpResStatus.className = 'text-coral';
      } else {
        swpResStatus.textContent = 'Sustainable ✓';
        swpResStatus.className = 'text-mint';
      }
    }

    const ctx = document.getElementById('swp-chart-canvas');
    if (ctx && window.Chart) {
      if (swpChart) swpChart.destroy();
      swpChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Total Withdrawn', 'Remaining Corpus'],
          datasets: [{
            data: [totalWithdrawn, balance],
            backgroundColor: ['#0284C7', balance > 0 ? '#10B981' : '#EF4444'],
            borderWidth: 2,
            borderColor: '#FFFFFF'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { family: 'Inter', size: 11 } } }
          }
        }
      });
    }
  };

  [swpCorpus, swpMonthly, swpRate, swpYears].forEach(el => {
    if (el) el.addEventListener('input', updateSwpCalc);
  });

  // 4. Risk-Reward Calculator
  const rrEntry = document.getElementById('rr-entry');
  const rrSl = document.getElementById('rr-sl');
  const rrTarget = document.getElementById('rr-target');
  const rrLong = document.getElementById('rr-long');
  const rrResRisk = document.getElementById('rr-res-risk');
  const rrResReward = document.getElementById('rr-res-reward');
  const rrRatioVal = document.getElementById('rr-ratio-val');
  const rrBarRisk = document.getElementById('rr-bar-risk-visual');
  const rrBarReward = document.getElementById('rr-bar-reward-visual');
  const rrVerdictCard = document.getElementById('rr-verdict-card');

  const updateRiskRewardCalc = () => {
    if (!rrEntry || !rrSl || !rrTarget) return;
    const entry = parseFloat(rrEntry.value) || 0;
    const sl = parseFloat(rrSl.value) || 0;
    const target = parseFloat(rrTarget.value) || 0;
    const isLong = rrLong ? rrLong.checked : true;

    let risk = 0;
    let reward = 0;

    if (isLong) {
      risk = Math.max(0.1, entry - sl);
      reward = Math.max(0.1, target - entry);
    } else {
      risk = Math.max(0.1, sl - entry);
      reward = Math.max(0.1, entry - target);
    }

    const ratio = (reward / risk);
    const ratioStr = `1 : ${ratio.toFixed(1)}`;
    const isGood = ratio >= 2.0;

    if (rrResRisk) rrResRisk.textContent = formatINR(risk);
    if (rrResReward) rrResReward.textContent = formatINR(reward);
    if (rrRatioVal) {
      rrRatioVal.textContent = `${ratioStr} ${isGood ? '(Pass ✓)' : '(Low RR ⚠️)'}`;
      rrRatioVal.style.color = isGood ? 'var(--mint-green)' : 'var(--coral-red)';
    }

    const totalDistance = risk + reward;
    const riskPct = Math.round((risk / totalDistance) * 100);
    const rewardPct = 100 - riskPct;

    if (rrBarRisk) rrBarRisk.style.height = `${riskPct}%`;
    if (rrBarReward) rrBarReward.style.height = `${rewardPct}%`;

    if (rrVerdictCard) {
      if (isGood) {
        rrVerdictCard.innerHTML = `
          <h4 style="color:#10B981; font-weight:800;">Trade Quality: Institutional Grade</h4>
          <p>Risking ₹1 to make ₹${ratio.toFixed(1)}. Meets strict risk-to-reward criteria.</p>
        `;
      } else {
        rrVerdictCard.innerHTML = `
          <h4 style="color:#EF4444; font-weight:800;">Trade Quality: Sub-optimal</h4>
          <p>Risk-to-reward of 1:${ratio.toFixed(1)} is below recommended 1:2. Consider adjusting target or tight stop.</p>
        `;
      }
    }
  };

  [rrEntry, rrSl, rrTarget].forEach(el => {
    if (el) el.addEventListener('input', updateRiskRewardCalc);
  });
  document.querySelectorAll('input[name="rr-side"]').forEach(radio => {
    radio.addEventListener('change', updateRiskRewardCalc);
  });

  // 5. Compounding Growth Visualizer
  const compInitial = document.getElementById('comp-initial');
  const compMonthly = document.getElementById('comp-monthly');
  const compRate = document.getElementById('comp-rate');
  const compRes5yr = document.getElementById('comp-res-5yr');
  const compRes10yr = document.getElementById('comp-res-10yr');
  const compRes20yr = document.getElementById('comp-res-20yr');

  const updateCompCalc = () => {
    if (!compInitial || !compMonthly || !compRate) return;
    const P0 = parseFloat(compInitial.value) || 0;
    const P_month = parseFloat(compMonthly.value) || 0;
    const r = (parseFloat(compRate.value) || 0) / 100;
    const monthlyRate = r / 12;

    const calcCorpusAtYears = (years) => {
      let total = P0;
      const months = years * 12;
      for (let m = 1; m <= months; m++) {
        total = total * (1 + monthlyRate) + P_month;
      }
      return total;
    };

    const val5 = calcCorpusAtYears(5);
    const val10 = calcCorpusAtYears(10);
    const val20 = calcCorpusAtYears(20);

    if (compRes5yr) compRes5yr.textContent = formatINR(val5);
    if (compRes10yr) compRes10yr.textContent = formatINR(val10);
    if (compRes20yr) compRes20yr.textContent = formatINR(val20);

    // Chart.js Bar Chart
    const ctx = document.getElementById('comp-chart-canvas');
    if (ctx && window.Chart) {
      if (compChart) compChart.destroy();
      compChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Year 5', 'Year 10', 'Year 20'],
          datasets: [{
            label: 'Wealth Accumulation',
            data: [val5, val10, val20],
            backgroundColor: ['#A78BFA', '#818CF8', '#10B981'],
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { ticks: { callback: (v) => '₹' + (v >= 100000 ? (v / 100000).toFixed(0) + 'L' : v) } }
          }
        }
      });
    }
  };

  [compInitial, compMonthly, compRate].forEach(el => {
    if (el) el.addEventListener('input', updateCompCalc);
  });

  // ================= 6. TRADING PSYCHOLOGY LAB =================
  const psychologyModal = document.getElementById('psychology-modal');
  const btnClosePsychModal = document.getElementById('btn-close-psych-modal');
  const btnPlayPsychology = document.getElementById('btn-play-psychology');
  const psychologyLaunchCard = document.getElementById('psychology-launch-card');
  const psychFeedbackBox = document.getElementById('psych-feedback-box');
  const psychFeedbackHeading = document.getElementById('psych-feedback-heading');
  const psychFeedbackMsg = document.getElementById('psych-feedback-msg');
  const btnClaimPsychXp = document.getElementById('btn-claim-psych-xp');

  const openPsychologyModal = () => {
    if (!psychologyModal) return;
    psychologyModal.classList.remove('hidden');
  };

  if (btnPlayPsychology) btnPlayPsychology.addEventListener('click', (e) => { e.stopPropagation(); openPsychologyModal(); });
  if (psychologyLaunchCard) psychologyLaunchCard.addEventListener('click', openPsychologyModal);

  if (btnClosePsychModal) {
    btnClosePsychModal.addEventListener('click', () => {
      psychologyModal.classList.add('hidden');
    });
  }

  // Interactive Scenario Choices
  const choiceBtns = document.querySelectorAll('.choice-btn');
  choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      choiceBtns.forEach(b => b.classList.remove('selected-correct', 'selected-wrong'));
      const choice = btn.dataset.choice;

      if (psychFeedbackBox) psychFeedbackBox.classList.remove('hidden');

      if (choice === 'discipline') {
        btn.classList.add('selected-correct');
        if (psychFeedbackHeading) {
          psychFeedbackHeading.textContent = 'Spot On! You have the Disciplined Trader Mindset.';
          psychFeedbackHeading.style.color = '#10B981';
        }
        if (psychFeedbackMsg) {
          psychFeedbackMsg.textContent = 'Accepting losses as standard operational expense prevents tilt and emotional revenge trading. Mark Douglas calls this "thinking in probabilities".';
        }
        if (btnClaimPsychXp) btnClaimPsychXp.style.display = 'inline-block';
      } else if (choice === 'revenge') {
        btn.classList.add('selected-wrong');
        if (psychFeedbackHeading) {
          psychFeedbackHeading.textContent = 'Revenge Trading Trap!';
          psychFeedbackHeading.style.color = '#EF4444';
        }
        if (psychFeedbackMsg) {
          psychFeedbackMsg.textContent = 'Doubling lot sizes after consecutive losses is classic gambler fallacy (martingale). It drastically spikes risk of account blowup.';
        }
        if (btnClaimPsychXp) btnClaimPsychXp.style.display = 'none';
      } else {
        btn.classList.add('selected-wrong');
        if (psychFeedbackHeading) {
          psychFeedbackHeading.textContent = 'FOMO Trap!';
          psychFeedbackHeading.style.color = '#EF4444';
        }
        if (psychFeedbackMsg) {
          psychFeedbackMsg.textContent = 'Chasing a stock because "everyone is making money" leads to buying at the absolute exhaustion top.';
        }
        if (btnClaimPsychXp) btnClaimPsychXp.style.display = 'none';
      }
    });
  });

  if (btnClaimPsychXp) {
    btnClaimPsychXp.addEventListener('click', () => {
      userXp += 30;
      localStorage.setItem('xp', String(userXp));
      updateUserDataUI();
      if (window.confetti) {
        window.confetti({ particleCount: 60, spread: 55, origin: { y: 0.6 } });
      }
      showToast('Discipline Badge Earned! +30 XP added to account.', true);
      btnClaimPsychXp.style.display = 'none';
      setTimeout(() => psychologyModal.classList.add('hidden'), 1200);
    });
  }

  // ================= 7. RECOMMENDED VIDEOS PLAYER MODAL =================
  const videoPlayerModal = document.getElementById('video-player-modal');
  const btnCloseVideoModal = document.getElementById('btn-close-video-modal');
  const videoEmbedContainer = document.getElementById('video-embed-container');
  const modalVideoTitle = document.getElementById('modal-video-title');
  const modalVideoCreator = document.getElementById('modal-video-creator');
  const btnYoutubeExternal = document.getElementById('btn-youtube-external');

  const openVideoModal = (ytId, title, creator) => {
    if (!videoPlayerModal) return;
    if (modalVideoTitle) modalVideoTitle.textContent = title;
    if (modalVideoCreator) modalVideoCreator.textContent = creator.toUpperCase();
    if (btnYoutubeExternal) btnYoutubeExternal.href = `https://www.youtube.com/watch?v=${ytId}`;

    if (videoEmbedContainer) {
      videoEmbedContainer.innerHTML = `
        <iframe 
          src="https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0" 
          title="${title}" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowfullscreen>
        </iframe>
      `;
    }
    videoPlayerModal.classList.remove('hidden');
  };

  document.querySelectorAll('.ref-video-item').forEach(vItem => {
    vItem.addEventListener('click', () => {
      const vidId = vItem.dataset.videoId;
      const title = vItem.dataset.videoTitle;
      const creator = vItem.dataset.videoAuthor;
      openVideoModal(vidId, title, creator);
    });
  });

  if (btnCloseVideoModal) {
    btnCloseVideoModal.addEventListener('click', () => {
      if (videoEmbedContainer) videoEmbedContainer.innerHTML = '';
      videoPlayerModal.classList.add('hidden');
    });
  }

  // ================= 8. CONTINUE LEARNING RESOLUTION =================
  const nextLessonTitle = document.getElementById('next-lesson-title');
  const sidebarLessonNum = document.getElementById('sidebar-lesson-num');
  const btnResumeLesson = document.getElementById('btn-resume-lesson');

  const updateContinueLearningCard = () => {
    if (!courseSequence.length) return;
    const nextUncompleted = courseSequence.find(l => !completedLessons.includes(l.id)) || courseSequence[0];

    if (nextLessonTitle) nextLessonTitle.textContent = nextUncompleted.title;
    if (sidebarLessonNum) {
      sidebarLessonNum.textContent = `Module ${nextUncompleted.moduleIndex + 1} • Lesson ${nextUncompleted.moduleIndex + 1}.${nextUncompleted.lessonIndex + 1}`;
    }
    if (btnResumeLesson) {
      btnResumeLesson.href = `lesson.html?id=${nextUncompleted.id}`;
    }
  };

  updateContinueLearningCard();

  // ================= 9. TODAY'S MISSIONS CHECKLIST =================
  const chkMissionLesson = document.getElementById('chk-mission-lesson');
  const chkMissionTool = document.getElementById('chk-mission-tool');
  const chkMissionQuiz = document.getElementById('chk-mission-quiz');
  const missionsFraction = document.getElementById('missions-fraction');
  const claimRewardBtn = document.getElementById('claim-reward-btn');

  const updateMissionsUI = () => {
    const isLessonDone = completedLessons.length > 0;
    const isToolDone = triedFinancialTool;
    const isQuizDone = completedAssessments.length > 0;

    let completedCount = 0;
    if (isLessonDone) {
      completedCount++;
      if (chkMissionLesson) chkMissionLesson.classList.add('checked');
    }
    if (isToolDone) {
      completedCount++;
      if (chkMissionTool) chkMissionTool.classList.add('checked');
    }
    if (isQuizDone) {
      completedCount++;
      if (chkMissionQuiz) chkMissionQuiz.classList.add('checked');
    }

    if (missionsFraction) missionsFraction.textContent = `(${completedCount} / 3)`;

    const isClaimedToday = localStorage.getItem('tradexp_mission_claimed_date') === new Date().toISOString().slice(0, 10);

    if (claimRewardBtn) {
      if (isClaimedToday) {
        claimRewardBtn.textContent = 'Mission Reward Claimed Today ✓';
        claimRewardBtn.disabled = true;
        claimRewardBtn.classList.remove('ready');
      } else if (completedCount >= 1) {
        claimRewardBtn.textContent = `Claim Daily Mission Reward (+50 XP)`;
        claimRewardBtn.disabled = false;
        claimRewardBtn.classList.add('ready');
      } else {
        claimRewardBtn.textContent = 'Claim Daily Mission Reward (+50 XP)';
        claimRewardBtn.disabled = true;
        claimRewardBtn.classList.remove('ready');
      }
    }
  };

  updateMissionsUI();

  if (claimRewardBtn) {
    claimRewardBtn.addEventListener('click', () => {
      userXp += 50;
      localStorage.setItem('xp', String(userXp));
      localStorage.setItem('tradexp_mission_claimed_date', new Date().toISOString().slice(0, 10));

      if (window.confetti) {
        window.confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }

      showToast('Daily Missions Reward Claimed! +50 XP added.', true);
      updateUserDataUI();
      updateMissionsUI();
    });
  }

  // ================= 10. COURSES DIRECTORY MODAL =================
  const coursesDirectoryModal = document.getElementById('courses-directory-modal');
  const btnCloseCoursesModal = document.getElementById('btn-close-courses-modal');
  const coursesDirectoryList = document.getElementById('courses-directory-list');

  const renderCoursesDirectory = () => {
    if (!coursesDirectoryList) return;
    coursesDirectoryList.innerHTML = '';

    coursesDb.forEach(course => {
      const card = document.createElement('div');
      card.className = 'course-dir-card';
      const isStockFundamentals = course.id === 'stock_fundamentals';
      card.innerHTML = `
        <span class="course-dir-badge">${course.level.toUpperCase()}</span>
        <h3 class="course-dir-title">${course.icon} ${course.title}</h3>
        <p class="course-dir-desc">${course.description}</p>
        <div style="font-size: 0.78rem; color: #64748B; margin-top: auto; display: flex; justify-content: space-between; align-items: center;">
          <span>📚 ${course.modulesCount} Modules &bull; ${course.lessonsCount} Lessons</span>
          <span style="font-weight: 700; color: #7C3AED;">+${course.xpReward} XP</span>
        </div>
        <div style="margin-top: 12px; display: flex; gap: 8px;">
          ${isStockFundamentals ? `
            <button type="button" class="btn btn-primary btn-sm btn-view-course-path" data-course-id="${course.id}" style="flex: 1; text-align: center; padding: 8px 14px; border-radius: 8px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer;">
              <span>View Learning Path</span> &rarr;
            </button>
          ` : `
            <span class="btn btn-outline btn-sm" style="flex: 1; text-align: center; opacity: 0.6; cursor: not-allowed; padding: 8px 14px; border-radius: 8px;">
              Coming Soon
            </span>
          `}
        </div>
      `;
      coursesDirectoryList.appendChild(card);
    });
  };

  const openCoursesDirectory = () => {
    if (!coursesDirectoryModal) return;
    renderCoursesDirectory();
    coursesDirectoryModal.classList.remove('hidden');

    const viewBtn = coursesDirectoryModal.querySelector('.btn-view-course-path');
    if (viewBtn) {
      viewBtn.onclick = () => {
        coursesDirectoryModal.classList.add('hidden');
        const grid = document.getElementById('ref-modules-grid');
        if (grid) {
          grid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      };
    }
  };

  const navBtnCourses = document.getElementById('nav-btn-courses');
  if (navBtnCourses) navBtnCourses.addEventListener('click', openCoursesDirectory);

  if (btnCloseCoursesModal) {
    btnCloseCoursesModal.addEventListener('click', () => {
      coursesDirectoryModal.classList.add('hidden');
    });
  }

  // ================= 11. GLOBAL MODAL DISMISS HANDLERS =================
  const allModals = [
    financialToolsModal, psychologyModal, moduleOverviewModal, videoPlayerModal, coursesDirectoryModal
  ];

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      allModals.forEach(m => {
        if (m && !m.classList.contains('hidden')) {
          if (m === videoPlayerModal && videoEmbedContainer) videoEmbedContainer.innerHTML = '';
          m.classList.add('hidden');
        }
      });
    }
  });

  allModals.forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          if (modal === videoPlayerModal && videoEmbedContainer) videoEmbedContainer.innerHTML = '';
          modal.classList.add('hidden');
        }
      });
    }
  });

});
