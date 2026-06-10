/* 
================================================================
   TRADEXP PREMIUM FINTECH STUDENT DASHBOARD LOGIC
   Interactivity: Theme Manager, Daily Mission Loop, Confetti, SVGs
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ================= STATE LOADING FROM LOCAL STORAGE =================
  let userXp = parseInt(localStorage.getItem('xp')) || 350;
  let userStreak = parseInt(localStorage.getItem('streak')) || 3;
  let completedLessons = [];
  try {
    completedLessons = JSON.parse(localStorage.getItem('completed_lessons')) || [];
  } catch(e) {
    completedLessons = [];
  }
  let userBadges = [];
  try {
    userBadges = JSON.parse(localStorage.getItem('badges')) || ["first_trade", "streak_3", "bull_run"];
  } catch(e) {
    userBadges = ["first_trade", "streak_3", "bull_run"];
  }

  const calculateLevel = (xp) => Math.floor(xp / 1000) + 1;
  const calculateRank = (xp) => {
    if (xp >= 500) return 10;
    if (xp >= 450) return 13;
    if (xp >= 400) return 14;
    return 15;
  };

  const renderStats = () => {
    const levelVal = calculateLevel(userXp);
    const rankVal = calculateRank(userXp);

    const vanshXpText = document.getElementById('vansh-xp-text');
    const vanshXpNum = document.getElementById('vansh-xp-num');
    const vanshLevelProgressBar = document.getElementById('vansh-level-progress-bar');
    const xpNeededText = document.getElementById('xp-needed-text');
    const vanshRankPill = document.getElementById('vansh-rank-pill');
    const vanshRankNum = document.getElementById('vansh-rank-num');
    const claimRewardBtn = document.getElementById('claim-reward-btn');
    const thursdayChartBar = document.getElementById('thursday-chart-bar');
    const calToday = document.getElementById('cal-today');
    const calTodayDot = document.getElementById('cal-today-dot');

    if (vanshXpText) vanshXpText.textContent = `${userXp} / 1000 XP`;
    if (vanshXpNum) vanshXpNum.textContent = userXp;
    if (vanshLevelProgressBar) vanshLevelProgressBar.style.width = `${(userXp % 1000) / 10}%`;
    if (xpNeededText) xpNeededText.textContent = `Earn ${1000 - (userXp % 1000)} XP more to level up!`;
    if (vanshRankPill) vanshRankPill.textContent = `#${rankVal}`;
    if (vanshRankNum) vanshRankNum.textContent = rankVal;

    const levelLabel = levelVal > 1 ? `Level ${levelVal}: Intermediate` : `Level 1: Rookie Trader`;
    const profileLevelLabel = document.querySelector('.dropdown-user-level');
    const welcomeLevelLabel = document.querySelector('.welcome-stat-pill:first-child .pill-value');
    if (profileLevelLabel) profileLevelLabel.textContent = levelLabel;
    if (welcomeLevelLabel) welcomeLevelLabel.textContent = levelLabel;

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

    // ================= DYNAMIC MODULES AND LESSONS =================
    const modulesGridContainer = document.getElementById('modules-grid-container');
    if (modulesGridContainer) {
      modulesGridContainer.innerHTML = ''; // clear

      // Define modules and descriptions
      const modulesData = [
        { name: "Stock Market Basics", desc: "Learn shares, indices, IPOs, dividends, and corporate actions." },
        { name: "Market Ecosystem", desc: "SEBI, financial intermediaries, asset classes, and the power of compounding." },
        { name: "Technical Analysis", desc: "Master support/resistance, moving averages, RSI, and trading indicators." },
        { name: "Candlestick Patterns", desc: "Dojis, engulfing candles, hammers, morning star reversals and more." },
        { name: "Risk Management", desc: "Position sizing, risk-reward ratios, stop losses, and emotional discipline." },
        { name: "Paper Trading", desc: "Execute simulated buy/sell orders in the live chart sandboxed module." },
        { name: "Fundamental Analysis", desc: "Financial statements, valuation ratios, moat analysis, and company research." },
        { name: "Futures Trading", desc: "Derivatives, futures contracts, leverage, margin, M2M, and portfolio hedging." },
        { name: "Options Basics", desc: "Learn calls, puts, strike prices, premiums, payoff charts, and strategies." }
      ];

      const isLessonUnlocked = (lessonId) => {
        const idx = LESSONS_DB.findIndex(l => l.id === lessonId);
        if (idx === 0) return true;
        const prevLesson = LESSONS_DB[idx - 1];
        return completedLessons.includes(prevLesson.id);
      };

      modulesData.forEach((mod, modIdx) => {
        const moduleLessons = LESSONS_DB.filter(l => l.module === mod.name);
        const totalLessons = moduleLessons.length;
        const completedCount = moduleLessons.filter(l => completedLessons.includes(l.id)).length;
        const percentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

        // Determine if module is unlocked
        const firstLesson = moduleLessons[0];
        const isUnlocked = firstLesson ? isLessonUnlocked(firstLesson.id) : false;
        const isActive = percentage > 0 && percentage < 100;
        const isCompleted = percentage === 100;

        // Create card element
        const modCard = document.createElement('div');
        
        let cardClass = 'module-card glass-panel';
        let badgeClass = 'status-locked';
        let badgeText = 'Locked';

        if (isCompleted) {
          cardClass += ' completed';
          badgeClass = 'status-completed';
          badgeText = 'Completed';
        } else if (isActive) {
          cardClass += ' active';
          badgeClass = 'status-active';
          badgeText = 'Active';
        } else if (isUnlocked) {
          cardClass += ' ready';
          badgeClass = 'status-ready';
          badgeText = 'Unlocked';
        } else {
          cardClass += ' locked';
          modCard.setAttribute('data-lock-msg', `Complete prior lessons to unlock!`);
        }

        modCard.className = cardClass;
        
        // Build radial progress markup
        let radialMarkup = '';
        if (isUnlocked) {
          radialMarkup = `
            <div class="module-radial-progress" style="--percent: ${percentage};">
              <svg>
                <circle cx="36" cy="36" r="30"></circle>
                <circle cx="36" cy="36" r="30"></circle>
              </svg>
              <div class="radial-center-text">${percentage}%</div>
            </div>
          `;
        } else {
          radialMarkup = `
            <div class="module-radial-progress locked-radial">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lock-svg"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            </div>
          `;
        }

        // Action button markup
        let actionMarkup = '';
        if (isCompleted) {
          actionMarkup = `<span class="check-mark-badge">✓</span>`;
        } else if (isUnlocked) {
          actionMarkup = `
            <button class="module-play-btn" aria-label="Expand Module">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" style="transform: rotate(90deg); transition: transform 0.3s ease;"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          `;
        }

        // Build lesson list items
        let lessonItemsHtml = '';
        moduleLessons.forEach((lesson, lIdx) => {
          const lCompleted = completedLessons.includes(lesson.id);
          const lUnlocked = isLessonUnlocked(lesson.id);
          
          let itemClass = 'lesson-card-item';
          let statusIcon = '🔒';
          if (lCompleted) {
            itemClass += ' completed';
            statusIcon = '✓';
          } else if (lUnlocked) {
            itemClass += ' active';
            statusIcon = '⚡';
          } else {
            itemClass += ' locked';
          }

          // Calculate global lesson index
          const globalIdx = LESSONS_DB.findIndex(l => l.id === lesson.id) + 1;

          lessonItemsHtml += `
            <div class="${itemClass}" data-lesson-id="${lesson.id}" data-unlocked="${lUnlocked}">
              <div class="lesson-item-left">
                <span class="lesson-item-status-icon">${statusIcon}</span>
                <div class="lesson-item-title-col">
                  <span class="lesson-item-title">Lesson ${globalIdx}: ${lesson.title}</span>
                  <span class="lesson-item-meta">${lesson.difficulty} &bull; ${lesson.timeEst}</span>
                </div>
              </div>
              <div class="lesson-item-right">
                <span class="lesson-item-xp">+${lesson.xp} XP</span>
                <button class="lesson-item-play-btn" aria-label="Play Lesson" ${!lUnlocked ? 'disabled' : ''}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                </button>
              </div>
            </div>
          `;
        });

        // Set inner HTML
        modCard.innerHTML = `
          <div class="module-header-row">
            ${radialMarkup}
            <div class="module-info">
              <span class="module-badge ${badgeClass}">${badgeText}</span>
              <h3 class="module-title-text">Module ${modIdx + 1}: ${mod.name}</h3>
              <p class="module-desc-text">${mod.desc}</p>
            </div>
            <div class="module-action">
              ${actionMarkup}
            </div>
          </div>
          <div class="module-lessons-list">
            ${lessonItemsHtml}
          </div>
        `;

        // Click to expand card
        modCard.addEventListener('click', (e) => {
          // If locked, show toast and exit
          if (!isUnlocked) {
            showToast(`Complete previous modules to unlock ${mod.name}!`, 'warning');
            
            // Pulse lock animation
            const radial = modCard.querySelector('.locked-radial');
            if (radial) {
              radial.style.transform = 'scale(1.15)';
              radial.style.borderColor = 'var(--danger)';
              setTimeout(() => {
                radial.style.transform = 'scale(1)';
                radial.style.borderColor = 'var(--border-glass)';
              }, 300);
            }
            return;
          }

          // Toggle expand class
          modCard.classList.toggle('expanded');
          
          // Toggle play btn rotation
          const playSvg = modCard.querySelector('.module-play-btn svg');
          if (playSvg) {
            playSvg.style.transform = modCard.classList.contains('expanded') ? 'rotate(-90deg)' : 'rotate(90deg)';
          }
        });

        // Attach listeners to lesson items
        const lessonItems = modCard.querySelectorAll('.lesson-card-item');
        lessonItems.forEach(item => {
          item.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent collapsing the parent card

            const lessonId = item.getAttribute('data-lesson-id');
            const unlocked = item.getAttribute('data-unlocked') === 'true';

            if (unlocked) {
              window.location.href = `lesson.html?id=${lessonId}`;
            } else {
              showToast("This lesson is locked! Complete the previous lesson first.", "warning");
            }
          });
        });

        modulesGridContainer.appendChild(modCard);
      });
    }

    // ================= UPDATE CONTINUE LEARNING SECTION =================
    const continueLessonTitle = document.getElementById('continue-lesson-title');
    const continueLessonDesc = document.getElementById('continue-lesson-desc');
    const coursePercentVal = document.getElementById('course-progress-percentage');
    const courseProgressBar = document.getElementById('course-progress-bar');
    const continueBtn = document.getElementById('continue-learning-btn');

    if (continueLessonTitle && continueLessonDesc && coursePercentVal && courseProgressBar && continueBtn) {
      const isLessonUnlocked = (lessonId) => {
        const idx = LESSONS_DB.findIndex(l => l.id === lessonId);
        if (idx === 0) return true;
        const prevLesson = LESSONS_DB[idx - 1];
        return completedLessons.includes(prevLesson.id);
      };

      const nextLesson = LESSONS_DB.find(l => isLessonUnlocked(l.id) && !completedLessons.includes(l.id));
      const totalLessons = LESSONS_DB.length;
      const totalCompleted = completedLessons.length;
      const overallProgress = Math.round((totalCompleted / totalLessons) * 100);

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
    
    // Update Vansh Row in Leaderboard
    const vanshRow = document.getElementById('vansh-leaderboard-row');
    if (vanshRow) {
      const rNum = vanshRow.querySelector('.rank-num-span');
      const xNum = vanshRow.querySelector('.xp-num-span');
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


  // ================= 1. THEME SWITCHER LOGIC =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Sync with localStorage or fallback to dark theme default
  const getThemePref = () => localStorage.getItem('theme') || 'dark';
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
  };
  
  // Initialize Theme
  applyTheme(getThemePref());

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(targetTheme);
    localStorage.setItem('theme', targetTheme);
  });


  // ================= 2. DROPDOWNS (NOTIFICATIONS & PROFILE) =================
  const notifTrigger = document.getElementById('notification-trigger');
  const notifDropdown = document.getElementById('notification-dropdown');
  const profileTrigger = document.getElementById('profile-trigger');
  const profileDropdown = document.getElementById('profile-dropdown');
  const markReadBtn = document.getElementById('mark-read-btn');
  const notifBadge = document.getElementById('notif-badge');

  // Toggle Notifications
  notifTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown.classList.toggle('active');
    profileDropdown.classList.remove('active');
  });

  // Toggle Profile
  profileTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    profileDropdown.classList.toggle('active');
    notifDropdown.classList.remove('active');
  });

  // Clear notifications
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

  // Close dropdowns on clicking outside
  document.addEventListener('click', () => {
    notifDropdown.classList.remove('active');
    profileDropdown.classList.remove('active');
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
  
  const vanshXpText = document.getElementById('vansh-xp-text');
  const vanshXpNum = document.getElementById('vansh-xp-num');
  const vanshRankPill = document.getElementById('vansh-rank-pill');
  const vanshRankNum = document.getElementById('vansh-rank-num');
  const vanshLevelProgressBar = document.getElementById('vansh-level-progress-bar');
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
    if (claimRewardBtn.disabled) return;

    // 1. Play Confetti
    triggerConfetti();

    // 2. Update user XP by +50 XP
    userXp += 50;
    localStorage.setItem('xp', userXp);
    localStorage.setItem('daily_mission_claimed', 'true');

    // 3. Trigger visual feedback row glow
    const vanshRow = document.getElementById('vansh-leaderboard-row');
    if (vanshRow) {
      vanshRow.classList.add('feed-addition-animation');
      vanshRow.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.4)';
      setTimeout(() => {
        vanshRow.style.boxShadow = 'none';
        vanshRow.classList.remove('feed-addition-animation');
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

    showToast('50 XP Claimed! Rank updated.', 'info');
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
        navigator.clipboard.writeText('TRADEXP-VANSH-STREAK');
      }
    });
  }

  if (paperBtn) {
    paperBtn.addEventListener('click', () => {
      showToast('Redirecting to the Paper Trading Sandbox... Get ready to place orders!', 'info');
      setTimeout(() => {
        window.location.href = 'index.html#trading-simulator';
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

  // ================= 9. AI MENTOR DRAWER LOGIC =================
  const aiMentorContainer = document.getElementById('ai-mentor-container');
  const aiMentorLauncher = document.getElementById('ai-mentor-launcher');
  const aiChatDrawer = document.getElementById('ai-chat-drawer');
  const aiChatClose = document.getElementById('ai-chat-close');
  const aiChatMessages = document.getElementById('ai-chat-messages');
  const aiChatForm = document.getElementById('ai-chat-form');
  const aiChatInput = document.getElementById('ai-chat-input');
  const bnavMentor = document.getElementById('bnav-mentor');
  const promptPills = document.querySelectorAll('.prompt-pill');

  const toggleAiChat = (state) => {
    if (state === undefined) {
      aiChatDrawer.classList.toggle('open');
    } else if (state) {
      aiChatDrawer.classList.add('open');
    } else {
      aiChatDrawer.classList.remove('open');
    }
  };

  if (aiMentorLauncher) aiMentorLauncher.addEventListener('click', () => toggleAiChat());
  if (aiChatClose) aiChatClose.addEventListener('click', () => toggleAiChat(false));
  if (bnavMentor) bnavMentor.addEventListener('click', () => toggleAiChat());

  // Handle prompt pills
  promptPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const question = pill.getAttribute('data-q');
      handleUserMsg(question);
    });
  });

  // Handle form submission
  if (aiChatForm) {
    aiChatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const question = aiChatInput.value.trim();
      if (question) {
        handleUserMsg(question);
        aiChatInput.value = '';
      }
    });
  }

  const handleUserMsg = (text) => {
    appendMsg(text, 'user');
    const quickPrompts = document.getElementById('ai-quick-prompts');
    if (quickPrompts) quickPrompts.style.display = 'none';

    const typingIndicator = showTypingIndicator();

    setTimeout(() => {
      typingIndicator.remove();
      const responseText = getAiResponse(text);
      appendMsg(responseText, 'bot');
    }, 1500);
  };

  const appendMsg = (text, sender) => {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${sender}`;
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = text.replace(/\n/g, '<br>');
    msgDiv.appendChild(contentDiv);
    aiChatMessages.appendChild(msgDiv);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
  };

  const showTypingIndicator = () => {
    const indicatorDiv = document.createElement('div');
    indicatorDiv.className = 'chat-message bot typing';
    indicatorDiv.innerHTML = `
      <div class="message-content">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    aiChatMessages.appendChild(indicatorDiv);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    return indicatorDiv;
  };

  const getAiResponse = (query) => {
    const q = query.toLowerCase();
    
    if (q.includes('stock')) {
      return `📊 **What is a Stock?**\n\nA stock represents fractional ownership in a business. \n\n*Example:* If a company like **Reliance Industries** divides its ownership into 10 Lakh shares and you buy 1,000 shares, you own 0.1% of Reliance! As the company makes profits and expands, your share value grows, and you may receive cash payouts called **dividends**.`;
    }
    if (q.includes('option') || q.includes('call') || q.includes('put')) {
      return `🔄 **Options Trading Explained**\n\nOptions are derivatives that give you the *right* (but not obligation) to buy or sell a stock/index at a fixed price in the future.\n\n* **Call Option (CE):** You buy this if you expect the price to rise (e.g., NIFTY going up).\n* **Put Option (PE):** You buy this if you expect the price to fall (e.g., NIFTY going down).\n\nThink of it like paying a small deposit (premium) to lock the price of a house before it goes up!`;
    }
    if (q.includes('support') || q.includes('resistance')) {
      return `📈 **Support & Resistance**\n\n* **Support (Floor):** A price level where buying demand is strong enough to stop the price from falling further. E.g., NIFTY bouncing back every time it touches 22,800.\n* **Resistance (Ceiling):** A price level where selling pressure overcomes buying interest, stopping the price from rising higher. E.g., NIFTY reversing down whenever it hits 23,500.\n\n*Pro Tip:* A breakout happens when the price pushes past these boundaries with high volume!`;
    }
    if (q.includes('nifty') || q.includes('index') || q.includes('sensex')) {
      return `🇮🇳 **How NIFTY & SENSEX Work**\n\nThese are the benchmark indexes representing the health of the Indian economy:\n\n* **NIFTY 50:** Tracks the weighted performance of the top 50 largest companies listed on the National Stock Exchange (NSE), like Reliance, TCS, HDFC.\n* **SENSEX:** Tracks the top 30 companies on the Bombay Stock Exchange (BSE).\n\nIf NIFTY goes up, it means the top Indian businesses are doing well.`;
    }
    if (q.includes('invest') || q.includes('start')) {
      return `💰 **How to Start Investing in India**\n\n1. **Open Demat & Trading Account:** You need this to buy shares (via brokers like Zerodha, Groww, AngelOne).\n2. **Start Small (SIP):** Invest ₹500 or ₹1,000 monthly in a NIFTY 50 Index Mutual Fund. This spreads your money across India's top 50 companies.\n3. **Learn First:** Practice using the TradeXP Paper Trading Simulator before putting in real capital!`;
    }
    if (q.includes('future')) {
      return `⏳ **Futures Trading**\n\nFutures are contract agreements to buy or sell an asset (like NIFTY index or Reliance stock) at a predetermined price on a specified future date.\n\nUnlike options, futures are an *obligation* for both buyers and sellers. Traders use them to hedge risk or trade with high leverage (borrowed money).`;
    }
    if (q.includes('risk') || q.includes('stop loss') || q.includes('loss')) {
      return `🛡️ **Risk Management Rules**\n\n* **1% Rule:** Never risk more than 1% of your total capital on a single trade. E.g., if your account has ₹1,00,000, your maximum loss on a trade should be ₹1,000.\n* **Stop Loss (SL):** A pre-set order that automatically sells your stock if the price falls below a threshold, protecting you from huge losses.`;
    }
    
    return `💡 **TradeXP AI Mentor**\n\nThat's a great question! In the Indian markets (NSE/BSE), it is crucial to understand the basics before entering. \n\nFeel free to ask about:\n* **Nifty 50 & Bank Nifty**\n* **Support and Resistance levels**\n* **Options (Call/Put CE & PE) & Futures**\n* **SEBI regulations & risk management**\n\nOr click one of the quick prompts above!`;
  };

  // ================= 10. MOBILE BOTTOM NAVIGATION CLICKS =================
  const bottomNavItems = document.querySelectorAll('.bottom-nav-bar .bottom-nav-item');
  bottomNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
      if (item.id === 'bnav-mentor') {
        e.preventDefault();
        return; // Handled by AI Mentor drawer
      }
      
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
});
