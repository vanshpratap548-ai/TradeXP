/* 
================================================================
   TRADEXP PREMIUM FINTECH STUDENT DASHBOARD LOGIC
   Interactivity: Theme Manager, Daily Mission Loop, Confetti, SVGs
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ================= STATE LOADING FROM LOCAL STORAGE =================
  let userXp = Number(localStorage.getItem('xp') ?? 0) || 0;
  let userStreak = Number(localStorage.getItem('streak') ?? 0) || 0;
  let completedLessons = [];
  try {
    completedLessons = JSON.parse(localStorage.getItem('completed_lessons')) || [];
  } catch(e) {
    completedLessons = [];
  }
  let userBadges = [];
  try {
    userBadges = JSON.parse(localStorage.getItem('badges')) || [];
  } catch(e) {
    userBadges = [];
  }

  const calculateLevel = (xp) => Math.floor(xp / 1000) + 1;
  const calculateRank = () => '—'; // Rankings require actual cross-user leaderboard data.

  const renderStats = () => {
    const levelVal = calculateLevel(userXp);
    const rankVal = calculateRank(userXp);

    const userXpText = document.getElementById('user-xp-text');
    const userXpNum = document.getElementById('user-xp-num');
    const userLevelProgressBar = document.getElementById('user-level-progress-bar');
    const xpNeededText = document.getElementById('xp-needed-text');
    const userRankPill = document.getElementById('user-rank-pill');
    const userRankNum = document.getElementById('user-rank-num');
    const claimRewardBtn = document.getElementById('claim-reward-btn');
    const thursdayChartBar = document.getElementById('thursday-chart-bar');
    const calToday = document.getElementById('cal-today');
    const calTodayDot = document.getElementById('cal-today-dot');

    if (userXpText) userXpText.textContent = `${userXp} / 1000 XP`;
    if (userXpNum) userXpNum.textContent = userXp;
    if (userLevelProgressBar) userLevelProgressBar.style.width = `${(userXp % 1000) / 10}%`;
    if (xpNeededText) xpNeededText.textContent = `Earn ${1000 - (userXp % 1000)} XP more to level up!`;
    if (userRankPill) userRankPill.textContent = `#${rankVal}`;
    if (userRankNum) userRankNum.textContent = rankVal;

    const levelLabel = levelVal > 1 ? `Level ${levelVal}: Intermediate` : `Level 1: Rookie Trader`;
    const profileLevelLabel = document.querySelector('.dropdown-user-level');
    const welcomeLevelLabel = document.querySelector('.welcome-stat-pill:first-child .pill-value');
    const heroLevelLabel = document.getElementById('welcome-level-label');
    if (profileLevelLabel) profileLevelLabel.textContent = levelLabel;
    if (welcomeLevelLabel) welcomeLevelLabel.textContent = levelLabel;
    if (heroLevelLabel) heroLevelLabel.textContent = levelLabel;

    const navXpVal = document.getElementById('nav-xp-val');
    const navStreakVal = document.getElementById('nav-streak-val');
    if (navXpVal) navXpVal.textContent = `${userXp} XP`;
    if (navStreakVal) navStreakVal.textContent = `${userStreak} Days`;

    // Sync guest user name across dashboard UI
    if (window.TradeXPAuth && typeof window.TradeXPAuth.getCurrentUser === 'function') {
      const user = window.TradeXPAuth.getCurrentUser();
      if (user && user.name) {
        const welcomeName = document.getElementById('dashboard-welcome-name');
        if (welcomeName) welcomeName.textContent = user.name;
        const profileSpans = document.querySelectorAll('.profile-name-span, .dropdown-user-name');
        profileSpans.forEach(el => { el.textContent = user.name; });
        const avCircles = document.querySelectorAll('.avatar-circle');
        avCircles.forEach(el => { el.textContent = user.initials || user.name.charAt(0).toUpperCase(); });
        const lbName = document.getElementById('leaderboard-user-name');
        if (lbName) lbName.textContent = `${user.name} (You)`;
        const lbAvatar = document.getElementById('leaderboard-user-avatar');
        if (lbAvatar) lbAvatar.textContent = user.initials || user.name.charAt(0).toUpperCase();
      }
    }

    // Welcome Section Extended Stats
    const welcomeTotalXp = document.getElementById('welcome-total-xp');
    const welcomeCompletedLessons = document.getElementById('welcome-completed-lessons');
    const welcomeCoursePercent = document.getElementById('welcome-course-percent');

    if (welcomeTotalXp) welcomeTotalXp.textContent = `${userXp} XP`;
    const firstCourse = (window.COURSES_DB || []).find(c => c.id === 'stock_fundamentals');
    const firstCourseLessons = firstCourse ? firstCourse.modules.flatMap(m => m.lessons) : [];
    const doneCount = firstCourseLessons.filter(l => completedLessons.includes(l.id)).length;
    const totalCourseLessons = firstCourseLessons.length;
    if (welcomeCompletedLessons) welcomeCompletedLessons.textContent = `${doneCount} / ${totalCourseLessons}`;
    const overallPct = totalCourseLessons ? Math.round((doneCount / totalCourseLessons) * 100) : 0;
    if (welcomeCoursePercent) welcomeCoursePercent.textContent = `${overallPct}%`;

    // Mastery scores need topic-tagged assessment results; do not fabricate percentages.
    const overallSkillScore = document.getElementById('overall-skill-score');
    if (overallSkillScore) overallSkillScore.textContent = '—';
    for (const name of ['fundamentals', 'technical', 'research', 'risk']) {
      const valueEl = document.getElementById('skill-val-' + name);
      const fillEl = document.getElementById('skill-fill-' + name);
      if (valueEl) valueEl.textContent = '—';
      if (fillEl) fillEl.style.width = '0%';
    }

    // Update achievements count
    const achievementsCount = document.querySelector('.achievements-count');
    if (achievementsCount) {
      achievementsCount.textContent = `${userBadges.length} / 5 Unlocked`;
    }

    // Toggle Badge Visibilities
    const badgeItems = document.querySelectorAll('.badge-item');
    badgeItems.forEach(badge => {
      const titleEl = badge.querySelector('.badge-title');
      if (!titleEl) return;
      const title = titleEl.textContent.trim();
      
      if (title === 'First Lesson') {
        if (userBadges.includes('first_lesson')) {
          badge.className = 'badge-item earned';
        } else {
          badge.className = 'badge-item locked';
        }
      }
      if (title === 'Stock Explorer') {
        if (userBadges.includes('stock_explorer')) {
          badge.className = 'badge-item earned';
        } else {
          badge.className = 'badge-item locked';
        }
      }
      if (title === 'Quiz Master') {
        if (userBadges.includes('quiz_master')) {
          badge.className = 'badge-item earned';
        } else {
          badge.className = 'badge-item locked';
        }
      }
    });

    // ================= DYNAMIC 6-COURSE ARCHITECTURE & ROADMAP (PHASE 2) =================
    const modulesGridContainer = document.getElementById('modules-grid-container');
    const coursesList = window.COURSES_DB || [];
    
    // Unlocked modules state
    let unlockedModules = [];
    try {
      unlockedModules = JSON.parse(localStorage.getItem('unlocked_modules')) || ['stock_m1'];
    } catch(e) {
      unlockedModules = ['stock_m1'];
    }

    let completedAssessments = [];
    try {
      completedAssessments = JSON.parse(localStorage.getItem('completed_assessments')) || [];
    } catch(e) {
      completedAssessments = [];
    }

    if (modulesGridContainer && coursesList.length > 0) {
      modulesGridContainer.innerHTML = '';

      coursesList.forEach((course, cIdx) => {
        // Calculate course completion
        let totalLessonsInCourse = 0;
        let completedLessonsInCourse = 0;
        let totalModulesInCourse = course.modules ? course.modules.length : 0;
        let completedModulesInCourse = 0;

        if (course.modules) {
          course.modules.forEach(m => {
            if (completedAssessments.includes(m.id)) completedModulesInCourse++;
            if (m.lessons) {
              totalLessonsInCourse += m.lessons.length;
              m.lessons.forEach(l => {
                if (completedLessons.includes(l.id)) completedLessonsInCourse++;
              });
            }
          });
        }

        const coursePercent = totalLessonsInCourse > 0 
          ? Math.round((completedLessonsInCourse / totalLessonsInCourse) * 100) 
          : 0;

        // Phase 1: keep other courses locked until their lesson mappings and assessments are repaired.
        const isCourseUnlocked = cIdx === 0;
        const isCourseCompleted = coursePercent === 100 && totalLessonsInCourse > 0;

        // Card Element
        const card = document.createElement('div');
        card.setAttribute('data-category', course.category);
        card.className = `module-card glass-panel ${isCourseCompleted ? 'completed' : isCourseUnlocked ? 'ready' : 'locked'} ${cIdx === 0 ? 'expanded' : ''}`;

        // Radial progress SVG
        const radialMarkup = isCourseUnlocked ? `
          <div class="module-radial-progress" style="--percent: ${coursePercent};">
            <svg>
              <circle cx="36" cy="36" r="30"></circle>
              <circle cx="36" cy="36" r="30"></circle>
            </svg>
            <div class="radial-center-text">${coursePercent}%</div>
          </div>
        ` : `
          <div class="module-radial-progress locked-radial">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lock-svg"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          </div>
        `;

        // Outcomes bullet list
        let outcomesHtml = '';
        if (course.outcomes && course.outcomes.length > 0) {
          outcomesHtml = `
            <div class="course-card-outcomes">
              <span class="outcomes-title">Core Learning Outcomes</span>
              <ul class="outcomes-list">
                ${course.outcomes.slice(0, 3).map(o => `<li><span class="bullet-check">✓</span> <span>${o}</span></li>`).join('')}
              </ul>
            </div>
          `;
        }

        // Build Module Roadmap HTML
        let roadmapModulesHtml = '';
        if (course.modules) {
          course.modules.forEach((mod, mIdx) => {
            const priorModule = course.modules[mIdx - 1];
            const isModUnlocked = isCourseUnlocked && (mIdx === 0 || unlockedModules.includes(mod.id) ||
              (priorModule && completedAssessments.includes(priorModule.id)));
            const isModPassed = completedAssessments.includes(mod.id);

            let lessonsListHtml = '';
            if (mod.lessons) {
              mod.lessons.forEach((les, lIdx) => {
                const isLesDone = completedLessons.includes(les.id);
                const previousLesson = mod.lessons[lIdx - 1];
                const isLesUnlocked = isModUnlocked && (lIdx === 0 || isLesDone ||
                  (previousLesson && completedLessons.includes(previousLesson.id)));
                lessonsListHtml += `
                  <div class="lesson-card-item ${isLesDone ? 'completed' : isLesUnlocked ? 'active' : 'locked'}" data-lesson-id="${les.id}" data-unlocked="${isLesUnlocked}">
                    <div class="lesson-item-left">
                      <span class="lesson-item-status-icon">${isLesDone ? '✓' : isLesUnlocked ? '⚡' : '🔒'}</span>
                      <div class="lesson-item-title-col">
                        <span class="lesson-item-title">Lesson ${mIdx + 1}.${lIdx + 1}: ${les.title}</span>
                        <span class="lesson-item-meta">${les.duration} &bull; +${les.xp} XP</span>
                      </div>
                    </div>
                    <div class="lesson-item-right">
                      <button class="lesson-item-play-btn" ${!isLesUnlocked ? 'disabled' : ''} aria-label="Play Lesson">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                      </button>
                    </div>
                  </div>
                `;
              });
            }

            roadmapModulesHtml += `
              <div class="roadmap-module-block ${isModUnlocked ? '' : 'locked'}">
                <div class="roadmap-module-header">
                  <div class="module-title-group">
                    <div class="module-num-badge">M${mod.number || mIdx + 1}</div>
                    <div>
                      <h4 class="module-block-title">${mod.title}</h4>
                      <span class="module-block-meta">⏱️ ${mod.timeEst} &bull; 3 Short Lessons &bull; End-of-Module Exam</span>
                    </div>
                  </div>
                  <span class="module-badge ${isModPassed ? 'status-completed' : isModUnlocked ? 'status-ready' : 'status-locked'}">
                    ${isModPassed ? '✓ Passed (80%+)' : isModUnlocked ? 'Active' : 'Locked'}
                  </span>
                </div>

                <div class="module-lessons-list">
                  ${lessonsListHtml}
                </div>

                <div class="module-assessment-btn-row">
                  <span style="font-size: 0.75rem; color: var(--text-muted);">
                    Pass smart assessment with <strong>80%+</strong> to unlock next module (+150 XP).
                  </span>
                  <a href="assessment.html?module=${mod.id}" class="btn-take-assessment ${isModPassed ? 'passed' : isModUnlocked ? '' : 'locked'}" ${!isModUnlocked ? 'tabindex="-1"' : ''}>
                    ${isModPassed ? '✓ Retake Assessment' : 'Take Module Assessment 🎯'}
                  </a>
                </div>
              </div>
            `;
          });
        }

        // Card Markup
        card.innerHTML = `
          <div class="module-header-row">
            ${radialMarkup}
            <div class="module-info" style="flex: 1;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px; flex-wrap: wrap;">
                <span class="module-badge ${isCourseCompleted ? 'status-completed' : isCourseUnlocked ? 'status-ready' : 'status-locked'}">
                  ${isCourseCompleted ? 'Completed' : isCourseUnlocked ? 'Unlocked' : 'Locked'}
                </span>
                <span style="font-size: 0.72rem; padding: 2px 8px; border-radius: 8px; background: rgba(105, 86, 245, 0.15); color: var(--secondary); font-weight: 700;">${course.level}</span>
                <span style="font-size: 0.72rem; color: var(--text-muted); font-weight: 600;">⏱️ ${course.duration}</span>
                <span style="font-size: 0.72rem; padding: 2px 8px; border-radius: 8px; background: rgba(255, 194, 74, 0.12); color: var(--accent); font-weight: 700;">+${course.xpReward} XP</span>
              </div>
              <h3 class="module-title-text" style="margin-bottom: 4px;">
                <span style="margin-right: 6px;">${course.icon}</span> Course ${cIdx + 1}: ${course.title}
              </h3>
              <p class="module-desc-text">${course.description}</p>
              ${outcomesHtml}
            </div>
            <div class="module-action">
              <button class="module-play-btn" aria-label="Toggle Course Modules">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" style="transform: ${cIdx === 0 ? 'rotate(-90deg)' : 'rotate(90deg)'}; transition: transform 0.3s ease;"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>
          </div>

          <!-- Expandable Module Roadmap -->
          <div class="course-roadmap-container">
            <h4 style="font-size: 0.88rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 14px;">
              Course Roadmap &bull; ${course.modulesCount} Modules
            </h4>
            ${roadmapModulesHtml}
          </div>
        `;

        // Card expand/collapse toggle
        card.addEventListener('click', (e) => {
          // Ignore clicks on assessment links or play buttons
          if (e.target.closest('.btn-take-assessment') || e.target.closest('.lesson-card-item')) {
            return;
          }

          if (!isCourseUnlocked) {
            showToast(`Complete previous course modules to unlock ${course.title}!`, 'warning');
            return;
          }

          card.classList.toggle('expanded');
          const svg = card.querySelector('.module-play-btn svg');
          if (svg) {
            svg.style.transform = card.classList.contains('expanded') ? 'rotate(-90deg)' : 'rotate(90deg)';
          }
        });

        // Lesson click triggers
        const lessonItems = card.querySelectorAll('.lesson-card-item');
        lessonItems.forEach(item => {
          item.addEventListener('click', (e) => {
            e.stopPropagation();
            const lessonId = item.getAttribute('data-lesson-id');
            const unlocked = item.getAttribute('data-unlocked') === 'true';

            if (unlocked) {
              window.location.href = `lesson.html?id=${lessonId}`;
            } else {
              showToast("This module is currently locked! Pass the previous module assessment to unlock.", "warning");
            }
          });
        });

        modulesGridContainer.appendChild(card);
      });

      // Course filter tabs
      const filterBtns = document.querySelectorAll('.course-filter-btn');
      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          filterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const filter = btn.getAttribute('data-filter');

          const allCards = modulesGridContainer.querySelectorAll('.module-card');
          allCards.forEach(card => {
            const cardCat = card.getAttribute('data-category');
            if (filter === 'all' || cardCat === filter) {
              card.style.display = 'flex';
            } else {
              card.style.display = 'none';
            }
          });
        });
      });
    }

    // ================= INITIALIZE PERSONALIZED LEARNING ANALYTICS (SECTION 6) =================
    const initPersonalizedAnalytics = () => {
      let history = [];
      try {
        history = JSON.parse(localStorage.getItem('assessment_history')) || [];
      } catch(e) {
        history = [];
      }

      const totalAttempts = history.length;
      const avgAccuracy = totalAttempts > 0 
        ? Math.round(history.reduce((acc, h) => acc + h.percentage, 0) / totalAttempts)
        : null;

      const accuracyEl = document.getElementById('analytics-avg-accuracy');
      if (accuracyEl) accuracyEl.textContent = avgAccuracy === null ? '—' : `${avgAccuracy}%`;

      const coursesCompletedEl = document.getElementById('analytics-courses-completed');
      if (coursesCompletedEl) {
        const completedCoursesCount = completedAssessments.includes('stock_m5') ? 1 : 0;
        coursesCompletedEl.textContent = `${completedCoursesCount} / 6`;
      }

      const currentModEl = document.getElementById('analytics-current-module');
      if (currentModEl) {
        if (completedAssessments.includes('stock_m4')) currentModEl.textContent = 'Module 5';
        else if (completedAssessments.includes('stock_m3')) currentModEl.textContent = 'Module 4';
        else if (completedAssessments.includes('stock_m2')) currentModEl.textContent = 'Module 3';
        else if (completedAssessments.includes('stock_m1')) currentModEl.textContent = 'Module 2';
        else currentModEl.textContent = 'Module 1';
      }

      const totalXpEl = document.getElementById('analytics-total-xp');
      if (totalXpEl) totalXpEl.textContent = `${userXp} XP`;
    };
    initPersonalizedAnalytics();

    // ================= INITIALIZE VISUAL LEARNING LAB (SECTION 3) =================
    const initVisualLearningLab = () => {
      // 1. Candlestick Anatomy Explorer
      const candleBox = document.getElementById('candle-sentiment-box');
      const candleParts = document.querySelectorAll('.candle-part');

      const sentimentExplanations = {
        'cp-upper-wick': '<strong>Selected: Upper Shadow / Wick</strong><br>Shows highest price reached (₹2,350) before sellers pushed the price back down to the close (₹2,300). Indicates upper price rejection.',
        'cp-real-body': '<strong>Selected: Bullish Real Body (Open ₹2,100 → Close ₹2,300)</strong><br>Buyers dominated the session. Price closed ₹200 higher than it opened, proving net capital accumulation by bulls.',
        'cp-lower-wick': '<strong>Selected: Lower Shadow / Tail</strong><br>Bears pushed price down to session low (₹2,050), but aggressive dip-buyers absorbed all supply and drove prices back up. Strong support!'
      };

      candleParts.forEach(part => {
        part.addEventListener('click', () => {
          candleParts.forEach(p => p.classList.remove('active'));
          part.classList.add('active');
          if (candleBox && sentimentExplanations[part.id]) {
            candleBox.innerHTML = sentimentExplanations[part.id];
          }
        });
      });

      // 2. Company Ownership Pizza Slice Visualizer
      const sliderVal = document.getElementById('slider-company-val');
      const sliderShares = document.getElementById('slider-shares-owned');
      const lblCompanyVal = document.getElementById('lbl-company-val');
      const lblSharesOwned = document.getElementById('lbl-shares-owned');
      const stakePercentEl = document.getElementById('pizza-stake-percent');
      const rupeeValEl = document.getElementById('pizza-rupee-val');
      const pizzaPath = document.getElementById('pizza-slice-path');

      const updatePizzaVisualizer = () => {
        if (!sliderVal || !sliderShares) return;
        const compValCrores = parseFloat(sliderVal.value); // in Crores
        const sharesOwned = parseFloat(sliderShares.value);
        const totalCompanyShares = 100000; // 1 Lakh total shares benchmark

        const stakePercentage = (sharesOwned / totalCompanyShares) * 100;
        const totalValueRupees = (compValCrores * 10000000) * (stakePercentage / 100);

        if (lblCompanyVal) lblCompanyVal.textContent = `₹${compValCrores} Crores`;
        if (lblSharesOwned) lblSharesOwned.textContent = `${sharesOwned.toLocaleString()} Shares`;
        if (stakePercentEl) stakePercentEl.textContent = `${stakePercentage.toFixed(2)}%`;
        if (rupeeValEl) rupeeValEl.textContent = `₹${Math.round(totalValueRupees).toLocaleString()}`;

        // Update SVG arc
        if (pizzaPath) {
          const angle = Math.min(359.9, Math.max(1, (stakePercentage / 100) * 360));
          const rad = (angle - 90) * (Math.PI / 180);
          const x = 50 + 42 * Math.cos(rad);
          const y = 50 + 42 * Math.sin(rad);
          const largeArc = angle > 180 ? 1 : 0;
          pizzaPath.setAttribute('d', `M 50 50 L 50 8 A 42 42 0 ${largeArc} 1 ${x.toFixed(2)} ${y.toFixed(2)} Z`);
        }
      };

      if (sliderVal) sliderVal.addEventListener('input', updatePizzaVisualizer);
      if (sliderShares) sliderShares.addEventListener('input', updatePizzaVisualizer);
      updatePizzaVisualizer();

      // 3. SIP Compounding Wealth Visualizer
      const sipMonthlyInput = document.getElementById('sip-monthly-input');
      const sipReturnInput = document.getElementById('sip-return-input');
      const sipYearsInput = document.getElementById('sip-years-input');
      const sipYearsVal = document.getElementById('sip-years-val');
      const sipResInvested = document.getElementById('sip-res-invested');
      const sipResGains = document.getElementById('sip-res-gains');
      const sipResTotal = document.getElementById('sip-res-total');

      const updateSipCalculator = () => {
        if (!sipMonthlyInput || !sipReturnInput || !sipYearsInput) return;
        const p = parseFloat(sipMonthlyInput.value) || 0;
        const annualRate = parseFloat(sipReturnInput.value) || 0;
        const years = parseInt(sipYearsInput.value) || 15;

        if (sipYearsVal) sipYearsVal.textContent = `${years} Years`;

        const months = years * 12;
        const r = (annualRate / 100) / 12;

        let totalValue = 0;
        if (r > 0) {
          totalValue = p * ((Math.pow(1 + r, months) - 1) / r) * (1 + r);
        } else {
          totalValue = p * months;
        }

        const invested = p * months;
        const gains = Math.max(0, totalValue - invested);

        if (sipResInvested) sipResInvested.textContent = `₹${Math.round(invested).toLocaleString()}`;
        if (sipResGains) sipResGains.textContent = `+₹${Math.round(gains).toLocaleString()}`;
        if (sipResTotal) sipResTotal.textContent = `₹${Math.round(totalValue).toLocaleString()}`;
      };

      if (sipMonthlyInput) sipMonthlyInput.addEventListener('input', updateSipCalculator);
      if (sipReturnInput) sipReturnInput.addEventListener('input', updateSipCalculator);
      if (sipYearsInput) sipYearsInput.addEventListener('input', updateSipCalculator);
      updateSipCalculator();

      // 4. Risk-to-Reward Ratio Calculator
      const rrEntry = document.getElementById('rr-entry-input');
      const rrStop = document.getElementById('rr-stop-input');
      const rrTarget = document.getElementById('rr-target-input');
      const rrRiskVal = document.getElementById('rr-risk-val');
      const rrRewardVal = document.getElementById('rr-reward-val');
      const rrRatioVal = document.getElementById('rr-ratio-val');

      const updateRrCalculator = () => {
        if (!rrEntry || !rrStop || !rrTarget) return;
        const entry = parseFloat(rrEntry.value) || 0;
        const stop = parseFloat(rrStop.value) || 0;
        const target = parseFloat(rrTarget.value) || 0;

        const risk = Math.max(0.1, entry - stop);
        const reward = Math.max(0, target - entry);
        const ratio = (reward / risk).toFixed(1);

        if (rrRiskVal) rrRiskVal.textContent = `₹${risk.toFixed(2)}`;
        if (rrRewardVal) rrRewardVal.textContent = `₹${reward.toFixed(2)}`;
        if (rrRatioVal) {
          const isFavorable = parseFloat(ratio) >= 2.0;
          rrRatioVal.style.color = isFavorable ? 'var(--primary)' : 'var(--danger)';
          rrRatioVal.textContent = `1 : ${ratio} ${isFavorable ? '(Pass ✓)' : '(Too Low ⚠️)'}`;
        }
      };

      if (rrEntry) rrEntry.addEventListener('input', updateRrCalculator);
      if (rrStop) rrStop.addEventListener('input', updateRrCalculator);
      if (rrTarget) rrTarget.addEventListener('input', updateRrCalculator);
      updateRrCalculator();
    };
    initVisualLearningLab();


    // ================= UPDATE CONTINUE LEARNING SECTION =================
    const continueLessonTitle = document.getElementById('continue-lesson-title');
    const continueLessonDesc = document.getElementById('continue-lesson-desc');
    const coursePercentVal = document.getElementById('course-progress-percentage');
    const courseProgressBar = document.getElementById('course-progress-bar');
    const continueBtn = document.getElementById('continue-learning-btn');

    if (continueLessonTitle && continueLessonDesc && coursePercentVal && courseProgressBar && continueBtn) {
      const firstCourse = (window.COURSES_DB || []).find(c => c.id === 'stock_fundamentals');
      const courseModules = firstCourse ? firstCourse.modules : [];
      const lessonSequence = courseModules.flatMap(mod => mod.lessons.map(lesson => ({ ...lesson, module: mod.title, moduleId: mod.id })));
      const isLessonUnlocked = (lessonId) => {
        const idx = lessonSequence.findIndex(l => l.id === lessonId);
        if (idx < 0) return false;
        const candidate = lessonSequence[idx];
        const modIdx = courseModules.findIndex(m => m.id === candidate.moduleId);
        if (modIdx > 0 && !completedAssessments.includes(courseModules[modIdx - 1].id)) return false;
        const moduleLessons = courseModules[modIdx].lessons;
        const lessonIdx = moduleLessons.findIndex(l => l.id === lessonId);
        return lessonIdx === 0 || completedLessons.includes(moduleLessons[lessonIdx - 1].id);
      };

      const nextLesson = lessonSequence.find(l => isLessonUnlocked(l.id) && !completedLessons.includes(l.id));
      const totalLessons = lessonSequence.length;
      const totalCompleted = lessonSequence.filter(l => completedLessons.includes(l.id)).length;
      const overallProgress = totalLessons ? Math.round((totalCompleted / totalLessons) * 100) : 0;

      coursePercentVal.textContent = `${overallProgress}%`;
      courseProgressBar.style.width = `${overallProgress}%`;

      if (nextLesson) {
        continueLessonTitle.textContent = nextLesson.title;
        continueLessonDesc.textContent = `Module: ${nextLesson.module} | Earn +${nextLesson.xp} XP to level up.`;
        continueBtn.setAttribute('href', `lesson.html?id=${nextLesson.id}`);
        continueBtn.innerHTML = `Continue Lesson <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="14" height="14" style="margin-left: 6px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
      } else {
        continueLessonTitle.textContent = "All Lessons Completed! 🎉";
        continueLessonDesc.textContent = "Congratulations, you have completed the TradeXP Academy curriculum!";
        continueBtn.setAttribute('href', `lesson.html?id=stock_basics_1`);
        continueBtn.innerHTML = `Review Lessons <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="14" height="14" style="margin-left: 6px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
      }
    }

    // Daily Mission Progress check
    const isMissionComplete = completedLessons.length > 0;
    if (isMissionComplete && claimRewardBtn) {
      const mBar = document.getElementById('mission-bar');
      const mRatio = document.getElementById('mission-ratio');
      if (mBar) mBar.style.width = '100%';
      if (mRatio) mRatio.textContent = '1 / 1 completed';
      
      const claimedState = localStorage.getItem('daily_mission_claimed') === 'true';
      if (claimedState) {
        claimRewardBtn.disabled = true;
        claimRewardBtn.textContent = 'Claimed';
        claimRewardBtn.classList.remove('btn-primary');
      } else {
        claimRewardBtn.disabled = false;
        claimRewardBtn.classList.add('btn-primary');
      }
    }
    
    // Update Current User Row in Leaderboard
    const currentUserRow = document.getElementById('user-leaderboard-row');
    if (currentUserRow) {
      const rNum = currentUserRow.querySelector('.rank-num-span');
      const xNum = currentUserRow.querySelector('.xp-num-span');
      if (rNum) rNum.textContent = rankVal;
      if (xNum) xNum.textContent = userXp;
    }

    // Update Thursday Chart Bar if claimed or earned
    if (thursdayChartBar) {
      if (completedLessons.length > 0) {
        const isClaimed = localStorage.getItem('daily_mission_claimed') === 'true';
        const totalThursdayXp = 50 + (isClaimed ? 50 : 0);
        thursdayChartBar.setAttribute('height', `${totalThursdayXp * 0.8}`);
        thursdayChartBar.setAttribute('y', `${140 - (totalThursdayXp * 0.8)}`);
        thursdayChartBar.setAttribute('data-xp', `${totalThursdayXp}`);
        thursdayChartBar.setAttribute('opacity', '0.85');
        thursdayChartBar.style.fill = 'var(--accent)';
      }
    }

    // Update Streak Calendar
    if (calToday) {
      if (completedLessons.length > 0) {
        calToday.classList.add('completed');
        if (calTodayDot) calTodayDot.textContent = '✓';
      }
    }
  };


  // ================= 1. THEME SWITCHER LOGIC (UNIFIED) =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.TradeXPTheme && typeof window.TradeXPTheme.toggleTheme === 'function') {
        window.TradeXPTheme.toggleTheme();
      } else {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        const target = cur === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', target);
        localStorage.setItem('theme', target);
        localStorage.setItem('tradexp_theme', target);
      }
    });
  }


  // ================= 2. DROPDOWNS (NOTIFICATIONS & PROFILE) =================
  const notifTrigger = document.getElementById('notification-trigger');
  const notifDropdown = document.getElementById('notification-dropdown');
  const profileTrigger = document.getElementById('profile-trigger');
  const profileDropdown = document.getElementById('profile-dropdown');
  const markReadBtn = document.getElementById('mark-read-btn');
  const notifBadge = document.getElementById('notif-badge');

  // Toggle Notifications (if present)
  if (notifTrigger && notifDropdown) {
    notifTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      notifDropdown.classList.toggle('active');
      if (profileDropdown) profileDropdown.classList.remove('active');
    });
  }

  // Toggle Profile
  if (profileTrigger && profileDropdown) {
    profileTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      profileDropdown.classList.toggle('active');
      if (notifDropdown) notifDropdown.classList.remove('active');
    });
  }

  // Header Settings trigger -> Opens Settings modal
  const headerSettingsTrigger = document.getElementById('header-settings-trigger');
  if (headerSettingsTrigger) {
    headerSettingsTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (profileDropdown) profileDropdown.classList.remove('active');
      const settingsModal = document.getElementById('tradexp-settings-modal');
      if (settingsModal) settingsModal.classList.add('show');
    });
  }

  // Clear notifications
  if (markReadBtn && notifDropdown) {
    markReadBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (notifBadge) {
        notifBadge.style.display = 'none';
      }
      const unreadItems = notifDropdown.querySelectorAll('.dropdown-item.unread');
      unreadItems.forEach(item => {
        item.classList.remove('unread');
        const dot = item.querySelector('.item-dot');
        if (dot) dot.remove();
      });
    });
  }

  // Close dropdowns on clicking outside
  document.addEventListener('click', () => {
    if (notifDropdown) notifDropdown.classList.remove('active');
    if (profileDropdown) profileDropdown.classList.remove('active');
  });


  // ================= 3. SVG XP CHART TOOLTIPS =================
  const chartBars = document.querySelectorAll('.chart-bar');
  const chartTooltip = document.getElementById('chart-tooltip');

  chartBars.forEach(bar => {
    bar.addEventListener('mousemove', (e) => {
      const day = bar.getAttribute('data-day');
      const xp = bar.getAttribute('data-xp');
      
      chartTooltip.textContent = `${day}: ${xp} XP`;
      chartTooltip.style.visibility = 'visible';
      chartTooltip.style.opacity = '1';
      
      // Position tooltip relative to the SVG chart container
      const containerRect = e.currentTarget.parentElement.getBoundingClientRect();
      const x = e.clientX - containerRect.left + 10;
      const y = e.clientY - containerRect.top - 35;
      
      chartTooltip.style.left = `${x}px`;
      chartTooltip.style.top = `${y}px`;
    });

    bar.addEventListener('mouseleave', () => {
      chartTooltip.style.visibility = 'hidden';
      chartTooltip.style.opacity = '0';
    });
  });


  // ================= 4. INTERACTIVE MOCK LESSON & QUIZ MODAL =================
  const continueBtn = document.getElementById('continue-learning-btn');
  const mod2Play = document.getElementById('module-2-play');
  const mod3Play = document.getElementById('module-3-play');
  
  const quizModal = document.getElementById('quiz-modal');
  const closeQuizModal = document.getElementById('close-quiz-modal');
  const modalProgressFill = document.getElementById('modal-progress-fill');
  
  const modalView1 = document.getElementById('modal-view-1');
  const modalView2 = document.getElementById('modal-view-2');
  
  const nextView1Btn = document.getElementById('next-view-btn-1');
  const quizOptions = document.querySelectorAll('.quiz-opt');
  const quizFeedbackBox = document.getElementById('quiz-feedback-box');
  const finishLessonBtn = document.getElementById('finish-lesson-btn');

  let isLessonCompleted = false;

  const openLessonModal = () => {
    quizModal.classList.add('active');
    modalView1.classList.add('active');
    modalView2.classList.remove('active');
    modalProgressFill.style.width = '30%';
    isLessonCompleted = false;
    
    // Reset quiz options
    quizOptions.forEach(opt => {
      opt.classList.remove('correct', 'incorrect');
      opt.disabled = false;
    });
    quizFeedbackBox.classList.add('hidden');
    finishLessonBtn.disabled = true;
  };

  // Dynamic routing: continueBtn and dynamic play buttons handle links directly,
  // leaving the practice modal accessible only via quick actions.

  // Initialize values
  renderStats();

  closeQuizModal.addEventListener('click', () => {
    quizModal.classList.remove('active');
  });

  // Next view inside modal
  nextView1Btn.addEventListener('click', () => {
    modalView1.classList.remove('active');
    modalView2.classList.add('active');
    modalProgressFill.style.width = '70%';
  });

  // Quiz Option Click Validation
  quizOptions.forEach(option => {
    option.addEventListener('click', () => {
      const isCorrect = option.getAttribute('data-correct') === 'true';
      
      if (isCorrect) {
        option.classList.add('correct');
        // Disable all buttons once correct answer is chosen
        quizOptions.forEach(opt => opt.disabled = true);
        quizFeedbackBox.classList.remove('hidden');
        finishLessonBtn.disabled = false;
        modalProgressFill.style.width = '100%';
      } else {
        option.classList.add('incorrect');
        option.disabled = true;
      }
    });
  });


  // ================= 5. CLAIMING REWARD LOOP =================
  const claimRewardBtn = document.getElementById('claim-reward-btn');
  const missionBar = document.getElementById('mission-bar');
  const missionRatio = document.getElementById('mission-ratio');
  const courseProgressBar = document.getElementById('course-progress-bar');
  const courseProgressPercentage = document.getElementById('course-progress-percentage');
  const module2RadialText = document.getElementById('module-2-radial-text');
  
  const userXpText = document.getElementById('user-xp-text');
  const userXpNum = document.getElementById('user-xp-num');
  const userRankPill = document.getElementById('user-rank-pill');
  const userRankNum = document.getElementById('user-rank-num');
  const userLevelProgressBar = document.getElementById('user-level-progress-bar');
  const xpNeededText = document.getElementById('xp-needed-text');
  
  const activityFeedList = document.getElementById('activity-feed-list');
  const thursdayChartBar = document.getElementById('thursday-chart-bar');
  const calToday = document.getElementById('cal-today');
  const calTodayDot = document.getElementById('cal-today-dot');

  // Finish Lesson clicked
  finishLessonBtn.addEventListener('click', () => {
    quizModal.classList.remove('active');
    isLessonCompleted = true;

    // 1. Fill Daily Mission progress to 100%
    missionBar.style.width = '100%';
    missionRatio.textContent = '1 / 1 completed';

    // 2. Enable Claim Reward button
    claimRewardBtn.disabled = false;
    claimRewardBtn.classList.add('btn-primary'); // Make sure it glows

    // 3. Update course progress from 35% to 40%
    courseProgressBar.style.width = '40%';
    courseProgressPercentage.textContent = '40%';

    // 4. Update Module 2 card progress to 40%
    const module2Card = document.querySelector('.module-card.active');
    if (module2Card) {
      module2Card.style.setProperty('--percent', '40');
      // Update circular dash offset programmatically
      const circle2 = module2Card.querySelector('.module-radial-progress circle:nth-child(2)');
      if (circle2) {
        circle2.style.strokeDashoffset = 188.4 - (188.4 * 40) / 100;
      }
      if (module2RadialText) {
        module2RadialText.textContent = '40%';
      }
    }

    // 5. Complete today's calendar streak tick
    if (calToday) {
      calToday.classList.add('completed');
      if (calTodayDot) {
        calTodayDot.textContent = '✓';
      }
    }

    // 6. Push temporary notification that lesson was completed
    showToast('Lesson Completed! Claim your +50 XP on Daily Mission Card.', 'success');
  });

  // Claim XP Reward Action
  claimRewardBtn.addEventListener('click', () => {
    if (claimRewardBtn.disabled || localStorage.getItem('daily_mission_claimed') === 'true') return;
    claimRewardBtn.disabled = true;
    claimRewardBtn.textContent = 'Claimed';

    // 1. Play Confetti
    triggerConfetti();

    // 2. Update user XP by +50 XP
    userXp += 50;
    localStorage.setItem('xp', userXp);
    localStorage.setItem('daily_mission_claimed', 'true');
    window.TradeXPProgress?.save?.('daily-mission');

    // 3. Trigger visual feedback row glow
    const currentUserRow = document.getElementById('user-leaderboard-row');
    if (currentUserRow) {
      currentUserRow.classList.add('feed-addition-animation');
      currentUserRow.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.4)';
      setTimeout(() => {
        currentUserRow.style.boxShadow = 'none';
        currentUserRow.classList.remove('feed-addition-animation');
      }, 1500);
    }

    // 4. Update stats panel indicators
    const timeStat = document.getElementById('stat-learning-time');
    const quizStat = document.getElementById('stat-quizzes-solved');
    if (timeStat) timeStat.textContent = '4.8 hrs';
    if (quizStat) quizStat.textContent = '13 / 16';

    // 5. Log activity to recent feed
    const newActivity = document.createElement('li');
    newActivity.className = 'activity-feed-item feed-addition-animation';
    newActivity.innerHTML = `
      <div class="activity-badge f-amber">🎁</div>
      <div class="activity-details">
        <p class="activity-msg">Completed Daily Mission: <strong>Complete 1 Lesson (+50 XP)</strong></p>
        <span class="activity-time">Just now</span>
      </div>
    `;
    activityFeedList.insertBefore(newActivity, activityFeedList.firstChild);

    // 6. Rerender Stats
    renderStats();

    showToast('50 XP Claimed!', 'info');
  });


  // ================= 6. LOCKED MODULES MICRO-INTERACTION =================
  const lockedModules = document.querySelectorAll('.module-card.locked');
  lockedModules.forEach(mod => {
    mod.addEventListener('click', () => {
      const msg = mod.getAttribute('data-lock-msg') || 'This module is locked!';
      showToast(msg, 'warning');
      
      // Pulse animation on the padlock circle
      const radial = mod.querySelector('.locked-radial');
      if (radial) {
        radial.style.transform = 'scale(1.15)';
        radial.style.borderColor = 'var(--danger)';
        setTimeout(() => {
          radial.style.transform = 'scale(1)';
          radial.style.borderColor = 'var(--border-glass)';
        }, 300);
      }
    });
  });


  // ================= 7. QUICK ACTION BUTTONS =================
  const inviteBtn = document.getElementById('action-invite-btn');
  const paperBtn = document.getElementById('action-paper-btn');
  const quizPracticeBtn = document.getElementById('action-quiz-btn');
  
  const glossaryBtn = document.getElementById('action-glossary-btn');
  const glossaryModal = document.getElementById('glossary-modal');
  const closeGlossaryModal = document.getElementById('close-glossary-modal');

  if (inviteBtn) {
    inviteBtn.addEventListener('click', () => {
      showToast('Invite code copied to clipboard! Send to friends to earn 100 XP.', 'info');
      if (navigator.clipboard) {
        navigator.clipboard.writeText('TRADEXP-TRADER-STREAK');
      }
    });
  }

  if (paperBtn) {
    paperBtn.addEventListener('click', () => {
      showToast('Redirecting to the Paper Trading Sandbox... Get ready to place orders!', 'info');
      setTimeout(() => {
        window.location.href = 'paper-trading.html';
      }, 1500);
    });
  }

  if (quizPracticeBtn) {
    quizPracticeBtn.addEventListener('click', openLessonModal);
  }

  if (glossaryBtn && glossaryModal) {
    glossaryBtn.addEventListener('click', () => {
      glossaryModal.classList.add('active');
    });
  }

  if (closeGlossaryModal && glossaryModal) {
    closeGlossaryModal.addEventListener('click', () => {
      glossaryModal.classList.remove('active');
    });
  }

  // Close modals clicking outside card
  window.addEventListener('click', (e) => {
    if (e.target === quizModal) quizModal.classList.remove('active');
    if (e.target === glossaryModal) glossaryModal.classList.remove('active');
  });


  // ================= 8. UTILITIES (CONFETTI & TOASTS) =================
  
  // Confetti particles generator
  function triggerConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;

    const colors = ['#10b981', '#34d399', '#8b5cf6', '#a78bfa', '#f59e0b', '#ec4899'];
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.classList.add('confetti-piece');
      
      // Random coordinates & specs
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = `${Math.random() * 8 + 6}px`;
      piece.style.height = `${Math.random() * 12 + 8}px`;
      piece.style.animationDelay = `${Math.random() * 0.4}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      
      container.appendChild(piece);
      
      // Cleanup DOM
      setTimeout(() => {
        piece.remove();
      }, 3000);
    }
  }

  // Premium Toast System
  function showToast(message, type = 'info') {
    // Check if toast container exists, if not create
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
      
      // Inline styles for toast container
      toastContainer.style.position = 'fixed';
      toastContainer.style.bottom = '24px';
      toastContainer.style.right = '24px';
      toastContainer.style.display = 'flex';
      toastContainer.style.flexDirection = 'column';
      toastContainer.style.gap = '10px';
      toastContainer.style.zIndex = '9999';
    }

    const toast = document.createElement('div');
    toast.className = 'toast-notification glass-panel feed-addition-animation';
    
    // Icon mappings
    let icon = 'ℹ️';
    let borderLeftColor = 'var(--secondary)';
    if (type === 'success') { icon = '🎉'; borderLeftColor = 'var(--primary)'; }
    if (type === 'warning') { icon = '🔒'; borderLeftColor = 'var(--danger)'; }
    
    toast.innerHTML = `
      <div style="display: flex; align-items: center; gap: 10px; padding: 12px 20px;">
        <span>${icon}</span>
        <span style="font-size: 0.85rem; font-weight: 600;">${message}</span>
      </div>
    `;
    
    // Toast decoration styling
    toast.style.borderLeft = `4px solid ${borderLeftColor}`;
    toast.style.minWidth = '280px';
    toast.style.maxWidth = '360px';
    toast.style.background = 'var(--bg-card-solid)';
    toast.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
    toast.style.borderRadius = '8px';
    toast.style.color = 'var(--text-main)';
    
    toastContainer.appendChild(toast);
    
    // Dismiss toast after 3 seconds
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(15px)';
      toast.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, 3200);
  }

  // ================= 10. MOBILE BOTTOM NAVIGATION CLICKS =================
  const bottomNavItems = document.querySelectorAll('.bottom-nav-bar .bottom-nav-item');
  bottomNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const href = item.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
          bottomNavItems.forEach(i => i.classList.remove('active'));
          item.classList.add('active');
        }
      }
    });
  });

  // ================= 11. ACADEMY DASHBOARD TAB CONTROLLER =================
  const academyTabBtns = document.querySelectorAll('.academy-tab-btn');
  const academyTabPanes = document.querySelectorAll('.academy-tab-pane');

  function switchAcademyTab(targetTab) {
    if (!targetTab) return;
    academyTabBtns.forEach(b => {
      const active = b.getAttribute('data-tab') === targetTab;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });

    academyTabPanes.forEach(pane => {
      const active = pane.getAttribute('data-tab-content') === targetTab;
      pane.classList.toggle('active', active);
    });

    if (targetTab === 'journey' && typeof window.initTradeXPJourney === 'function') {
      window.initTradeXPJourney();
    }

    try {
      history.replaceState(null, '', '#' + targetTab);
    } catch(e) {}
  }

  academyTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      switchAcademyTab(btn.getAttribute('data-tab'));
    });
  });

  // Wire quick action buttons in sidebar to jump to tabs
  const btnQuickFinLab = document.getElementById('btn-quick-finlab');
  const btnQuickProgress = document.getElementById('btn-quick-progress');
  const btnQuickRewards = document.getElementById('btn-quick-rewards');

  if (btnQuickFinLab) {
    btnQuickFinLab.addEventListener('click', () => switchAcademyTab('fin-lab'));
  }
  if (btnQuickProgress) {
    btnQuickProgress.addEventListener('click', () => switchAcademyTab('progress'));
  }
  if (btnQuickRewards) {
    btnQuickRewards.addEventListener('click', () => switchAcademyTab('rewards'));
  }

  // Handle URL hash deep linking (e.g. #courses, #fin-lab, #progress, #rewards)
  const initialTab = window.location.hash ? window.location.hash.substring(1) : 'journey';
  if (['journey', 'courses', 'fin-lab', 'skill-lab', 'progress', 'rewards'].includes(initialTab)) {
    switchAcademyTab(initialTab);
  }
});
