/* 
================================================================
   TRADEXP ACADEMY DASHBOARD MASTER CONTROLLER (V5.0)
   Simple, Premium, Interactive, Course-First Academy Home
================================================================
*/

document.addEventListener('DOMContentLoaded', async () => {
  'use strict';

  // ================= 1. THEME INITIALIZATION =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const getThemePref = () => localStorage.getItem('tradexp_theme') || localStorage.getItem('theme') || 'light';
  
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
  };
  applyTheme(getThemePref());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const target = current === 'dark' ? 'light' : 'dark';
      applyTheme(target);
      localStorage.setItem('tradexp_theme', target);
      localStorage.setItem('theme', target);
    });
  }

  // ================= 2. USER AUTHENTICATION & CORE STATS =================
  let userXp = Number(localStorage.getItem('xp') ?? 0) || 0;
  let userStreak = Number(localStorage.getItem('streak') ?? 0) || 0;
  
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

  const formatINR = (val) => '₹' + Math.round(val).toLocaleString('en-IN');

  // Update Navbar & Welcome Banner
  const updateUserDataUI = () => {
    const navXp = document.getElementById('nav-xp-val');
    const navStreak = document.getElementById('nav-streak-val');
    const navAvatar = document.getElementById('dashboard-avatar-circle');
    const navProfileName = document.getElementById('dashboard-profile-name');
    const dropdownUserName = document.getElementById('dropdown-user-name');
    const dropdownUserEmail = document.getElementById('popover-user-email');
    const welcomeName = document.getElementById('dashboard-welcome-name');
    const welcomeLevel = document.getElementById('welcome-level-label');
    const dropdownLevel = document.getElementById('profile-dropdown-level');
    const userXpText = document.getElementById('user-xp-text');
    const xpNeededText = document.getElementById('xp-needed-text');
    const xpProgressBar = document.getElementById('user-level-progress-bar');
    const sideStreakDays = document.getElementById('sidebar-streak-days');

    const userLevel = Math.floor(userXp / 1000) + 1;
    const currentLvlXp = userXp % 1000;
    const neededXp = 1000 - currentLvlXp;
    const lvlStr = `Level ${userLevel}: ${userLevel > 1 ? 'Intermediate Trader' : 'Rookie Trader'}`;

    if (navXp) navXp.textContent = `${userXp} XP`;
    if (navStreak) navStreak.textContent = `${userStreak} Days`;
    if (sideStreakDays) sideStreakDays.textContent = `${userStreak}`;
    if (welcomeLevel) welcomeLevel.textContent = lvlStr;
    if (dropdownLevel) dropdownLevel.textContent = lvlStr;

    if (userXpText) userXpText.textContent = `${currentLvlXp} / 1000 XP`;
    if (xpNeededText) xpNeededText.textContent = `Earn ${neededXp} XP more to level up`;
    if (xpProgressBar) xpProgressBar.style.width = `${(currentLvlXp / 1000) * 100}%`;

    const displayName = currentUser?.name || 'Trader';
    if (welcomeName) welcomeName.textContent = displayName;
    if (navProfileName) navProfileName.textContent = displayName;
    if (dropdownUserName) dropdownUserName.textContent = displayName;

    if (dropdownUserEmail && currentUser?.email) {
      dropdownUserEmail.textContent = currentUser.email;
      dropdownUserEmail.style.display = 'block';
    }

    if (navAvatar) {
      if (currentUser?.name) {
        const initials = currentUser.name.trim().split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase();
        navAvatar.textContent = initials || 'TR';
      } else {
        navAvatar.textContent = 'TR';
      }
    }

    // 7-Day Streak Tracker UI
    const dayCircles = document.querySelectorAll('#streak-week-tracker .streak-day-circle');
    if (dayCircles.length === 7) {
      const todayDay = (new Date().getDay() + 6) % 7; // Convert Sun(0)->6, Mon(1)->0
      dayCircles.forEach((circle, idx) => {
        circle.classList.remove('active', 'today');
        if (idx === todayDay) {
          circle.classList.add('today');
          if (userStreak > 0) circle.classList.add('active');
        } else if (idx < todayDay && (todayDay - idx) < userStreak) {
          circle.classList.add('active');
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

  // ================= 3. ACTIVE COURSE & MODULE TIMELINE =================
  const coursesDb = window.COURSES_DB || [];
  const activeCourse = coursesDb.find(c => c.id === 'stock_fundamentals') || coursesDb[0];

  const courseSequence = activeCourse ? activeCourse.modules.flatMap((module, moduleIndex) =>
    module.lessons.map((lesson, lessonIndex) => ({
      ...lesson, moduleId: module.id, moduleTitle: module.title, moduleIndex, lessonIndex
    }))) : [];

  const updateCourseProgress = () => {
    const totalLessons = courseSequence.length || 15;
    const completedCount = courseSequence.filter(l => completedLessons.includes(l.id)).length;
    const pct = Math.round((completedCount / totalLessons) * 100);

    const lessonsDoneEl = document.getElementById('course-lessons-done');
    const progressPctEl = document.getElementById('course-progress-pct');
    const progressFillEl = document.getElementById('course-progress-fill');
    const badgeStatusEl = document.getElementById('course-badge-status-text');

    if (lessonsDoneEl) lessonsDoneEl.textContent = `${completedCount} / ${totalLessons} Lessons Completed`;
    if (progressPctEl) progressPctEl.textContent = `${pct}% Complete`;
    if (progressFillEl) progressFillEl.style.width = `${pct}%`;

    if (badgeStatusEl) {
      if (completedCount === totalLessons && completedAssessments.length >= activeCourse.modules.length) {
        badgeStatusEl.textContent = 'Course Badge: 🏆 Flagship Master (Earned)';
        badgeStatusEl.style.color = 'var(--mint-green)';
      } else {
        badgeStatusEl.textContent = 'Course Badge: In Progress';
      }
    }
  };

  updateCourseProgress();

  // Render Interactive Module Timeline
  const timelineList = document.getElementById('modules-timeline-list');
  const moduleIcons = ['🏢', '🏛️', '📊', '💰', '🛡️'];

  const renderModuleTimeline = () => {
    if (!timelineList || !activeCourse) return;
    timelineList.innerHTML = '';

    activeCourse.modules.forEach((mod, idx) => {
      // Module State evaluation
      const modLessons = mod.lessons || [];
      const completedModLessons = modLessons.filter(l => completedLessons.includes(l.id)).length;
      const isAllLessonsDone = completedModLessons === modLessons.length;
      const isExamPassed = completedAssessments.includes(mod.id);
      const isCompleted = isAllLessonsDone && isExamPassed;

      // Unlocked rule: Module 1 always unlocked. Next modules unlocked if previous module exam passed or in unlockedModules.
      const isUnlocked = idx === 0 || completedAssessments.includes(activeCourse.modules[idx - 1].id) || unlockedModules.includes(mod.id);
      const isActive = isUnlocked && !isCompleted;

      let statusBadgeHtml = '<span class="mod-status-tag locked">🔒 Locked</span>';
      let actionBtnHtml = `<button type="button" class="btn btn-muted btn-sm btn-locked-module" data-idx="${idx + 1}" data-prereq="Complete Chapter ${idx} and pass its exam first">Locked 🔒</button>`;

      if (isCompleted) {
        statusBadgeHtml = '<span class="mod-status-tag completed">✓ Completed</span>';
        actionBtnHtml = `<button type="button" class="btn btn-outline btn-sm btn-open-module" data-module="${mod.id}">Review Module &rarr;</button>`;
      } else if (isActive) {
        statusBadgeHtml = `<span class="mod-status-tag active">● In Progress (${completedModLessons}/${modLessons.length})</span>`;
        actionBtnHtml = `<button type="button" class="btn btn-primary btn-sm btn-open-module" data-module="${mod.id}">Start Module &rarr;</button>`;
      }

      const item = document.createElement('div');
      item.className = `timeline-module-card ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''} ${!isUnlocked ? 'locked' : ''}`;
      item.dataset.moduleId = mod.id;

      item.innerHTML = `
        <div class="timeline-node-pin">
          <span class="node-number">0${idx + 1}</span>
          <span class="node-icon">${moduleIcons[idx] || '📘'}</span>
        </div>
        <div class="timeline-card-content">
          <div class="timeline-card-header">
            <div>
              <span class="timeline-eyebrow">MODULE ${idx + 1}</span>
              <h3 class="timeline-module-title">${mod.title}</h3>
            </div>
            ${statusBadgeHtml}
          </div>
          <p class="timeline-module-desc">${mod.description}</p>
          <div class="timeline-card-footer">
            <div class="timeline-meta-chips">
              <span>⏱️ ${mod.timeEst}</span>
              <span class="dot">&bull;</span>
              <span>📚 ${modLessons.length} Lessons</span>
              <span class="dot">&bull;</span>
              <span>⭐ +${mod.xp} XP</span>
            </div>
            <div class="timeline-action-wrap">
              ${actionBtnHtml}
            </div>
          </div>
        </div>
      `;

      // Click to open module overview if unlocked
      if (isUnlocked) {
        item.style.cursor = 'pointer';
        item.addEventListener('click', (e) => {
          if (e.target.closest('.btn-locked-module')) return;
          openModuleOverviewModal(mod.id);
        });
      } else {
        item.querySelectorAll('.btn-locked-module').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            showToast(`🔒 Module ${idx + 1} is locked. Pass Module ${idx} assessment first!`, 'warning');
          });
        });
      }

      timelineList.appendChild(item);
    });
  };

  renderModuleTimeline();

  // ================= 4. CONTINUE LEARNING (NEXT LESSON CARD) =================
  const updateContinueLearningCard = () => {
    // Find next uncompleted lesson in courseSequence
    const nextLesson = courseSequence.find(l => !completedLessons.includes(l.id)) || courseSequence[0];
    
    const titleEl = document.getElementById('next-lesson-title');
    const descEl = document.getElementById('next-lesson-desc');
    const moduleTagEl = document.getElementById('next-lesson-module-tag');
    const timeTagEl = document.getElementById('next-lesson-time-tag');
    const xpTagEl = document.getElementById('next-lesson-xp-tag');
    const resumeBtn = document.getElementById('btn-resume-lesson');

    if (nextLesson) {
      if (titleEl) titleEl.textContent = `${nextLesson.moduleIndex + 1}.${nextLesson.lessonIndex + 1} ${nextLesson.title}`;
      if (descEl) descEl.textContent = `Master ${nextLesson.title} through interactive simulations, curated videos, and quiz.`;
      if (moduleTagEl) moduleTagEl.textContent = `Module ${nextLesson.moduleIndex + 1}`;
      if (timeTagEl) timeTagEl.textContent = `⏱️ ${nextLesson.duration || '5 Mins'}`;
      if (xpTagEl) xpTagEl.textContent = `⭐ +${nextLesson.xp || 50} XP`;
      if (resumeBtn) resumeBtn.href = `lesson.html?id=${nextLesson.id}`;
    }
  };

  updateContinueLearningCard();

  // ================= 5. TODAY'S MISSIONS & CLAIM REWARD =================
  const updateMissionsUI = () => {
    const lessonRatio = document.getElementById('mission-lesson-ratio');
    const quizRatio = document.getElementById('mission-quiz-ratio');
    const toolRatio = document.getElementById('mission-tool-ratio');
    const claimBtn = document.getElementById('claim-reward-btn');

    const isLessonDone = completedLessons.length > 0;
    const isQuizDone = completedAssessments.length > 0;
    const isToolDone = localStorage.getItem('tool_explored') === 'true';
    const isClaimed = localStorage.getItem('daily_mission_claimed') === 'true';

    if (lessonRatio) lessonRatio.textContent = isLessonDone ? '1 / 1 completed ✓' : '0 / 1 completed';
    if (quizRatio) quizRatio.textContent = isQuizDone ? '1 / 1 completed ✓' : '0 / 1 completed';
    if (toolRatio) toolRatio.textContent = isToolDone ? '1 / 1 tested ✓' : '0 / 1 tested';

    if (claimBtn) {
      if (isClaimed) {
        claimBtn.disabled = true;
        claimBtn.textContent = 'Daily Reward Claimed ✓';
        claimBtn.classList.remove('btn-primary');
        claimBtn.classList.add('btn-muted');
      } else if (isLessonDone || isQuizDone || isToolDone) {
        claimBtn.disabled = false;
        claimBtn.textContent = 'Claim Daily Reward (+50 XP) 🎁';
        claimBtn.classList.add('btn-primary');
      } else {
        claimBtn.disabled = true;
        claimBtn.textContent = 'Claim Daily Mission Reward (+50 XP)';
      }
    }
  };

  updateMissionsUI();

  // Claim Daily Mission Reward
  const claimMissionBtn = document.getElementById('claim-reward-btn');
  if (claimMissionBtn) {
    claimMissionBtn.addEventListener('click', () => {
      if (claimMissionBtn.disabled || localStorage.getItem('daily_mission_claimed') === 'true') return;

      userXp += 50;
      localStorage.setItem('xp', String(userXp));
      localStorage.setItem('daily_mission_claimed', 'true');

      if (userStreak === 0) {
        userStreak = 1;
        localStorage.setItem('streak', '1');
      }

      triggerConfetti();
      updateUserDataUI();
      updateMissionsUI();
      showToast('🎉 +50 XP Claimed! Daily mission completed.', 'success');
    });
  }

  // ================= 6. EXPLORE FINANCIAL TOOLS WORKSPACES =================
  
  // Track that user explored a tool
  const markToolExplored = () => {
    if (localStorage.getItem('tool_explored') !== 'true') {
      localStorage.setItem('tool_explored', 'true');
      updateMissionsUI();
    }
  };

  // 1. SIP Calculator
  const sipMonthly = document.getElementById('sip-monthly');
  const sipRate = document.getElementById('sip-rate');
  const sipYears = document.getElementById('sip-years');
  const sipYearsOut = document.getElementById('sip-years-out');
  const sipInvested = document.getElementById('sip-res-invested');
  const sipReturns = document.getElementById('sip-res-returns');
  const sipTotal = document.getElementById('sip-res-total');

  const calcSIP = () => {
    if (!sipMonthly || !sipRate || !sipYears) return;
    const P = Math.max(100, Number(sipMonthly.value) || 5000);
    const r = Math.max(0.1, Number(sipRate.value) || 12);
    const y = Math.max(1, Number(sipYears.value) || 15);

    if (sipYearsOut) sipYearsOut.textContent = `${y} Years`;

    const i = r / 12 / 100;
    const n = y * 12;
    // Beginning of period annuity
    const fv = P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    const invested = P * n;
    const gain = fv - invested;

    if (sipInvested) sipInvested.textContent = formatINR(invested);
    if (sipReturns) sipReturns.textContent = `+${formatINR(gain)}`;
    if (sipTotal) sipTotal.textContent = formatINR(fv);
    markToolExplored();
  };

  [sipMonthly, sipRate, sipYears].forEach(el => el?.addEventListener('input', calcSIP));
  calcSIP();

  // 2. Lump-Sum Calculator
  const lumpPrincipal = document.getElementById('lump-principal');
  const lumpRate = document.getElementById('lump-rate');
  const lumpYears = document.getElementById('lump-years');
  const lumpYearsOut = document.getElementById('lump-years-out');
  const lumpInvested = document.getElementById('lump-res-invested');
  const lumpGain = document.getElementById('lump-res-gain');
  const lumpTotal = document.getElementById('lump-res-total');

  const calcLumpSum = () => {
    if (!lumpPrincipal || !lumpRate || !lumpYears) return;
    const P = Math.max(100, Number(lumpPrincipal.value) || 50000);
    const r = Math.max(0.1, Number(lumpRate.value) || 12);
    const y = Math.max(1, Number(lumpYears.value) || 10);

    if (lumpYearsOut) lumpYearsOut.textContent = `${y} Years`;

    const fv = P * Math.pow(1 + r / 100, y);
    const gain = fv - P;

    if (lumpInvested) lumpInvested.textContent = formatINR(P);
    if (lumpGain) lumpGain.textContent = `+${formatINR(gain)}`;
    if (lumpTotal) lumpTotal.textContent = formatINR(fv);
    markToolExplored();
  };

  [lumpPrincipal, lumpRate, lumpYears].forEach(el => el?.addEventListener('input', calcLumpSum));
  calcLumpSum();

  // 3. SWP Retirement Planner
  const swpCorpus = document.getElementById('swp-corpus');
  const swpWithdrawal = document.getElementById('swp-withdrawal');
  const swpYears = document.getElementById('swp-years');
  const swpYearsOut = document.getElementById('swp-years-out');
  const swpResWithdrawn = document.getElementById('swp-res-withdrawn');
  const swpResRemaining = document.getElementById('swp-res-remaining');
  const swpResStatus = document.getElementById('swp-res-status');

  const calcSWP = () => {
    if (!swpCorpus || !swpWithdrawal || !swpYears) return;
    const corpus0 = Math.max(1000, Number(swpCorpus.value) || 5000000);
    const W = Math.max(100, Number(swpWithdrawal.value) || 30000);
    const y = Math.max(1, Number(swpYears.value) || 15);
    const annualReturn = 9; // 9% assumed long term retirement portfolio return

    if (swpYearsOut) swpYearsOut.textContent = `${y} Yrs @ ${annualReturn}%`;

    const months = y * 12;
    const monthlyRate = annualReturn / 12 / 100;
    let balance = corpus0;
    let totalWithdrawn = 0;
    let depletedMonth = null;

    for (let m = 1; m <= months; m++) {
      balance = balance * (1 + monthlyRate) - W;
      if (balance <= 0) {
        depletedMonth = m;
        totalWithdrawn += (W + balance); // only remaining portion
        balance = 0;
        break;
      }
      totalWithdrawn += W;
    }

    if (swpResWithdrawn) swpResWithdrawn.textContent = formatINR(totalWithdrawn);
    if (swpResRemaining) swpResRemaining.textContent = formatINR(balance);

    if (swpResStatus) {
      if (depletedMonth) {
        const depYrs = (depletedMonth / 12).toFixed(1);
        swpResStatus.textContent = `⚠️ Depleted at Yr ${depYrs}`;
        swpResStatus.className = 'text-coral';
      } else {
        swpResStatus.textContent = 'Sustainable ✓';
        swpResStatus.className = 'text-mint';
      }
    }
    markToolExplored();
  };

  [swpCorpus, swpWithdrawal, swpYears].forEach(el => el?.addEventListener('input', calcSWP));
  calcSWP();

  // 4. Risk-to-Reward Calculator
  let tradeType = 'long';
  const btnTradeLong = document.getElementById('btn-trade-long');
  const btnTradeShort = document.getElementById('btn-trade-short');
  const rrEntry = document.getElementById('rr-entry');
  const rrSl = document.getElementById('rr-sl');
  const rrTarget = document.getElementById('rr-target');
  const rrRiskVal = document.getElementById('rr-risk-val');
  const rrRewardVal = document.getElementById('rr-reward-val');
  const rrRatioVal = document.getElementById('rr-ratio-val');

  const calcRR = () => {
    if (!rrEntry || !rrSl || !rrTarget) return;
    const E = Number(rrEntry.value) || 100;
    const SL = Number(rrSl.value) || 95;
    const T = Number(rrTarget.value) || 115;

    let risk = 0;
    let reward = 0;

    if (tradeType === 'long') {
      risk = E - SL;
      reward = T - E;
    } else {
      risk = SL - E;
      reward = E - T;
    }

    if (risk <= 0 || reward <= 0) {
      if (rrRiskVal) rrRiskVal.textContent = '—';
      if (rrRewardVal) rrRewardVal.textContent = '—';
      if (rrRatioVal) {
        rrRatioVal.textContent = 'Invalid Setup ⚠️';
        rrRatioVal.className = 'text-coral';
      }
      return;
    }

    const ratio = (reward / risk).toFixed(1);
    if (rrRiskVal) rrRiskVal.textContent = `₹${risk.toFixed(2)}`;
    if (rrRewardVal) rrRewardVal.textContent = `₹${reward.toFixed(2)}`;
    if (rrRatioVal) {
      const isGood = Number(ratio) >= 2.0;
      rrRatioVal.textContent = `1 : ${ratio} (${isGood ? 'Pass ✓' : 'Caution ⚠️'})`;
      rrRatioVal.className = isGood ? 'text-mint' : 'text-amber';
    }
    markToolExplored();
  };

  if (btnTradeLong && btnTradeShort) {
    btnTradeLong.addEventListener('click', () => {
      tradeType = 'long';
      btnTradeLong.classList.add('active');
      btnTradeShort.classList.remove('active');
      if (Number(rrSl.value) > Number(rrEntry.value)) {
        rrSl.value = String(Math.round(Number(rrEntry.value) * 0.95));
        rrTarget.value = String(Math.round(Number(rrEntry.value) * 1.15));
      }
      calcRR();
    });

    btnTradeShort.addEventListener('click', () => {
      tradeType = 'short';
      btnTradeShort.classList.add('active');
      btnTradeLong.classList.remove('active');
      rrSl.value = String(Math.round(Number(rrEntry.value) * 1.05));
      rrTarget.value = String(Math.round(Number(rrEntry.value) * 0.85));
      calcRR();
    });
  }

  [rrEntry, rrSl, rrTarget].forEach(el => el?.addEventListener('input', calcRR));
  calcRR();

  // 5. Compounding Growth Visualizer
  const compYears = document.getElementById('comp-years');
  const compYearsOut = document.getElementById('comp-years-out');
  const compSimpleVal = document.getElementById('comp-simple-val');
  const compCompoundVal = document.getElementById('comp-compound-val');
  const compSimpleFill = document.getElementById('comp-simple-fill');
  const compCompoundFill = document.getElementById('comp-compound-fill');
  const compNote = document.getElementById('comp-multiplier-note');

  const calcCompounding = () => {
    if (!compYears) return;
    const y = Math.max(5, Number(compYears.value) || 20);
    const P = 10000;
    const r = 12;

    if (compYearsOut) compYearsOut.textContent = `${y} Years`;

    const simple = P + (P * (r / 100) * y);
    const compound = P * Math.pow(1 + r / 100, y);
    const multiplier = (compound / simple).toFixed(1);

    if (compSimpleVal) compSimpleVal.textContent = formatINR(simple);
    if (compCompoundVal) compCompoundVal.textContent = formatINR(compound);
    
    // Scale fill bars relative to compound value
    if (compSimpleFill) compSimpleFill.style.width = `${Math.round((simple / compound) * 100)}%`;
    if (compCompoundFill) compCompoundFill.style.width = '100%';

    if (compNote) {
      compNote.innerHTML = `Compounding generates <strong>${multiplier}x</strong> more wealth than simple interest over ${y} years!`;
    }
    markToolExplored();
  };

  if (compYears) {
    compYears.addEventListener('input', calcCompounding);
    calcCompounding();
  }

  // ================= 7. TRADING PSYCHOLOGY MINI-SCENARIO =================
  const scenarioButtons = document.querySelectorAll('.scenario-option-btn');
  const scenarioFeedback = document.getElementById('scenario-feedback-box');

  scenarioButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      scenarioButtons.forEach(b => {
        b.classList.remove('selected', 'correct', 'incorrect');
        b.disabled = false;
      });

      const isCorrect = btn.dataset.correct === 'true';
      const feedbackText = btn.dataset.feedback || '';

      btn.classList.add('selected', isCorrect ? 'correct' : 'incorrect');

      if (scenarioFeedback) {
        scenarioFeedback.classList.remove('hidden');
        scenarioFeedback.innerHTML = `
          <div class="feedback-badge ${isCorrect ? 'mint' : 'coral'}">${isCorrect ? '✅ Well Done!' : '⚠️ Learning Opportunity'}</div>
          <p class="feedback-text">${feedbackText}</p>
        `;
      }
    });
  });

  // ================= 8. CURATED EDUCATIONAL VIDEOS (IN-PAGE PLAY) =================
  document.querySelectorAll('.dashboard-video-card .play-source').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.dashboard-video-card');
      const videoId = card?.dataset?.video;
      if (!videoId) return;

      const thumbWrap = card.querySelector('.video-thumb-wrap');
      if (!thumbWrap) return;

      const iframe = document.createElement('iframe');
      iframe.loading = 'lazy';
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
      iframe.title = 'Educational Masterclass Video';
      iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = 'none';

      thumbWrap.replaceChildren(iframe);
    });
  });

  // ================= 9. MODULE OVERVIEW MODAL =================
  const moduleModal = document.getElementById('module-overview-modal');
  const btnCloseModuleModal = document.getElementById('btn-close-module-modal');
  const modalModuleNum = document.getElementById('modal-module-num');
  const modalModuleTitle = document.getElementById('modal-module-title');
  const modalModuleDesc = document.getElementById('modal-module-desc');
  const modalProgressText = document.getElementById('modal-module-progress-text');
  const modalProgressFill = document.getElementById('modal-module-progress-fill');
  const modalLessonsList = document.getElementById('modal-lessons-list');
  const btnModalAssessment = document.getElementById('btn-modal-assessment-cta');

  const openModuleOverviewModal = (moduleId) => {
    if (!moduleModal || !activeCourse) return;
    const mod = activeCourse.modules.find(m => m.id === moduleId);
    if (!mod) return;

    const modIdx = activeCourse.modules.findIndex(m => m.id === moduleId);
    const modLessons = mod.lessons || [];
    const completedCount = modLessons.filter(l => completedLessons.includes(l.id)).length;
    const pct = Math.round((completedCount / modLessons.length) * 100);

    if (modalModuleNum) modalModuleNum.textContent = `MODULE ${modIdx + 1}`;
    if (modalModuleTitle) modalModuleTitle.textContent = mod.title;
    if (modalModuleDesc) modalModuleDesc.textContent = mod.description;
    if (modalProgressText) modalProgressText.textContent = `${completedCount} / ${modLessons.length} Lessons Completed (${pct}%)`;
    if (modalProgressFill) modalProgressFill.style.width = `${pct}%`;

    if (btnModalAssessment) {
      btnModalAssessment.href = `assessment.html?module=${mod.id}`;
      if (completedCount < modLessons.length) {
        btnModalAssessment.classList.add('btn-secondary');
        btnModalAssessment.classList.remove('btn-primary');
        btnModalAssessment.textContent = 'Assessment Locked (Finish Lessons First) 🔒';
        btnModalAssessment.style.pointerEvents = 'none';
        btnModalAssessment.style.opacity = '0.6';
      } else {
        btnModalAssessment.classList.remove('btn-secondary');
        btnModalAssessment.classList.add('btn-primary');
        btnModalAssessment.textContent = 'Take Module Assessment →';
        btnModalAssessment.style.pointerEvents = 'auto';
        btnModalAssessment.style.opacity = '1';
      }
    }

    if (modalLessonsList) {
      modalLessonsList.innerHTML = '';
      modLessons.forEach((l, lIdx) => {
        const isDone = completedLessons.includes(l.id);
        const isUnlocked = lIdx === 0 || completedLessons.includes(modLessons[lIdx - 1].id);

        const card = document.createElement('div');
        card.className = `modal-lesson-card ${isDone ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}`;

        card.innerHTML = `
          <div class="lesson-num-badge">${modIdx + 1}.${lIdx + 1}</div>
          <div class="lesson-meta-body">
            <strong>${l.title}</strong>
            <small>⏱️ ${l.duration || '5 Mins'} &bull; ⭐ +${l.xp || 50} XP &bull; ${isDone ? '<span class="text-mint">Passed ✓</span>' : 'Interactive'}</small>
          </div>
          <div class="lesson-action-btn">
            ${isUnlocked ? `
              <a href="lesson.html?id=${l.id}" class="btn btn-primary btn-sm">
                ${isDone ? 'Review' : 'Start'} &rarr;
              </a>
            ` : `
              <span class="locked-chip">Locked 🔒</span>
            `}
          </div>
        `;

        modalLessonsList.appendChild(card);
      });
    }

    moduleModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeModuleModal = () => {
    if (moduleModal) {
      moduleModal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  };

  if (btnCloseModuleModal) btnCloseModuleModal.addEventListener('click', closeModuleModal);
  if (moduleModal) {
    moduleModal.addEventListener('click', (e) => {
      if (e.target === moduleModal) closeModuleModal();
    });
  }

  // ================= 10. ALL COURSES DIRECTORY MODAL =================
  const coursesModal = document.getElementById('courses-directory-modal');
  const btnCloseCoursesModal = document.getElementById('btn-close-courses-modal');
  const btnOpenCoursesHeader = document.getElementById('btn-browse-courses-header');
  const btnOpenCoursesCard = document.getElementById('btn-open-courses-modal');
  const coursesGrid = document.getElementById('courses-directory-grid');

  const openCoursesModal = () => {
    if (!coursesModal) return;
    if (coursesGrid && coursesDb.length > 0) {
      coursesGrid.innerHTML = '';
      coursesDb.forEach(c => {
        const isCurrent = c.id === activeCourse.id;
        const card = document.createElement('div');
        card.className = `course-directory-card ${isCurrent ? 'active' : ''}`;

        card.innerHTML = `
          <div class="course-card-top">
            <span class="course-icon">${c.icon || '🌱'}</span>
            <span class="course-level-tag ${c.level?.toLowerCase()}">${c.level}</span>
          </div>
          <h3 class="course-card-title">${c.title}</h3>
          <p class="course-card-desc">${c.description}</p>
          <div class="course-card-meta">
            <span>📚 ${c.modulesCount} Modules</span>
            <span>⏱️ ${c.duration}</span>
            <span>⭐ +${c.xpReward} XP</span>
          </div>
          <div class="course-card-action">
            ${isCurrent ? `
              <span class="current-course-badge">Active Learning Path ✓</span>
            ` : `
              <button type="button" class="btn btn-outline btn-sm btn-select-course" data-cid="${c.id}">
                Explore Course &rarr;
              </button>
            `}
          </div>
        `;

        coursesGrid.appendChild(card);
      });
    }

    coursesModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeCoursesModal = () => {
    if (coursesModal) {
      coursesModal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  };

  if (btnOpenCoursesHeader) btnOpenCoursesHeader.addEventListener('click', openCoursesModal);
  if (btnOpenCoursesCard) btnOpenCoursesCard.addEventListener('click', openCoursesModal);
  if (btnCloseCoursesModal) btnCloseCoursesModal.addEventListener('click', closeCoursesModal);
  if (coursesModal) {
    coursesModal.addEventListener('click', (e) => {
      if (e.target === coursesModal) closeCoursesModal();
    });
  }

  // Keyboard Escape listener for modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModuleModal();
      closeCoursesModal();
    }
  });

  // ================= 11. CONFETTI & ACCESSIBLE TOASTS =================
  function triggerConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    container.innerHTML = '';
    const colors = ['#6738E8', '#20C9A8', '#FFB938', '#38BDF8', '#EC4899'];
    for (let i = 0; i < 50; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = `${Math.random() * 0.5}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      container.appendChild(piece);
    }
    setTimeout(() => { container.innerHTML = ''; }, 3500);
  }

  function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast-pill ${type}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 400);
    }, 3200);
  }

});
