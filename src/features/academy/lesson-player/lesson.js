/* 
================================================================
   TRADEXP PREMIUM FINTECH 4-STAGE LESSON PLAYER CONTROLLER
   Unified 4-Stage Learning: Learn -> Watch -> Practice -> Quiz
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

  let userBadges = [];
  try {
    userBadges = JSON.parse(localStorage.getItem('badges')) || [];
  } catch (e) {
    userBadges = [];
  }

  // Wait for auth readiness if present
  let currentUser = null;
  if (window.TradeXPAuth) {
    try {
      if (typeof window.TradeXPAuth.ready === 'function') {
        await window.TradeXPAuth.ready();
      }
      currentUser = typeof window.TradeXPAuth.getCurrentUser === 'function' ? window.TradeXPAuth.getCurrentUser() : null;
    } catch (e) {
      console.warn('Auth ready check warning:', e);
    }
  }

  // Update top navbar and stats chips
  const updateStatsUI = () => {
    const navXp = document.getElementById('nav-xp-val');
    const navStreak = document.getElementById('nav-streak-val');
    const navAvatar = document.getElementById('nav-user-avatar');
    const sideStreakDays = document.getElementById('sidebar-streak-days');

    if (navXp) navXp.textContent = `${userXp} XP`;
    if (navStreak) navStreak.textContent = `${userStreak} Days`;
    if (sideStreakDays) sideStreakDays.textContent = `${userStreak}`;

    if (navAvatar) {
      if (currentUser && currentUser.name) {
        const initials = currentUser.name.trim().split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase();
        navAvatar.textContent = initials || 'XP';
      } else {
        navAvatar.textContent = 'XP';
      }
    }

    // 7-Day Streak Tracker UI
    const dayCircles = document.querySelectorAll('#streak-week-tracker .day-circle');
    if (dayCircles.length === 7) {
      // Days: 0=Mon, 1=Tue, 2=Wed, 3=Thu, 4=Fri, 5=Sat, 6=Sun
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

  updateStatsUI();

  // ================= 3. LESSON RESOLUTION & PROGRESSION GUARD =================
  const urlParams = new URLSearchParams(window.location.search);
  const activeLessonId = urlParams.get('id') || 'stock_basics_1';

  // Strict check: if lesson ID does not exist in database, never fall back silently.
  const activeLesson = (window.LESSONS_DB || []).find(l => l.id === activeLessonId);
  if (!activeLesson) {
    window.location.replace('dashboard.html');
    return;
  }

  // Check progression gating from courses database
  const firstCourse = (window.COURSES_DB || []).find(c => c.id === 'stock_fundamentals');
  const courseSequence = firstCourse ? firstCourse.modules.flatMap((module, moduleIndex) =>
    module.lessons.map((lesson, lessonIndex) => ({
      ...lesson, moduleId: module.id, moduleTitle: module.title, moduleIndex, lessonIndex
    }))) : [];

  const courseLessonIndex = courseSequence.findIndex(l => l.id === activeLessonId);
  const completedAssessments = (() => {
    try { return JSON.parse(localStorage.getItem('completed_assessments')) || []; }
    catch (_) { return []; }
  })();

  const currentEntry = courseLessonIndex >= 0 ? courseSequence[courseLessonIndex] : null;
  if (currentEntry) {
    const previousModule = firstCourse.modules[currentEntry.moduleIndex - 1];
    const previousLesson = firstCourse.modules[currentEntry.moduleIndex].lessons[currentEntry.lessonIndex - 1];
    const moduleReady = !previousModule || completedAssessments.includes(previousModule.id);
    const lessonReady = !previousLesson || completedLessons.includes(previousLesson.id);
    if ((!moduleReady || !lessonReady) && !completedLessons.includes(activeLessonId)) {
      window.location.replace('dashboard.html');
      return;
    }
  }

  // Set page headers and breadcrumbs
  document.title = `Lesson: ${activeLesson.title} - TradeXP Academy`;
  const crumbCourse = document.getElementById('breadcrumb-course');
  const crumbLesson = document.getElementById('breadcrumb-lesson');
  const eyebrowText = document.getElementById('lesson-eyebrow-text');
  const titleText = document.getElementById('lesson-title-text');

  const lessonNumStr = currentEntry ? `${currentEntry.moduleIndex + 1}.${currentEntry.lessonIndex + 1}` : '1.1';
  if (crumbCourse && firstCourse) crumbCourse.textContent = firstCourse.title;
  if (crumbLesson) crumbLesson.textContent = `Lesson ${lessonNumStr}`;
  if (eyebrowText) eyebrowText.textContent = `LESSON ${lessonNumStr}`;
  if (titleText) titleText.textContent = activeLesson.title;

  // ================= 4. UNIFIED 4-STAGE CONTROLLER =================
  const stageTabs = document.querySelectorAll('.stage-tab');
  const stagePanels = [
    document.getElementById('stage-panel-learn'),
    document.getElementById('stage-panel-watch'),
    document.getElementById('stage-panel-practice'),
    document.getElementById('stage-panel-quiz')
  ];

  const stageProgressFill = document.getElementById('lesson-stage-progress-fill');
  const currentStageNum = document.getElementById('current-stage-num');
  const btnPrevStage = document.getElementById('btn-prev-stage');
  const btnNextStage = document.getElementById('btn-next-stage');

  const STAGE_KEYS = ['learn', 'watch', 'practice', 'quiz'];
  const NEXT_BTN_TEXTS = [
    'Continue to Watch →',
    'Continue to Practice →',
    'Continue to Quiz →',
    'Complete Quiz →'
  ];

  let currentStageIndex = 0;

  const goToStage = (targetIdx, updateHash = true) => {
    if (targetIdx < 0 || targetIdx >= STAGE_KEYS.length) return;
    currentStageIndex = targetIdx;

    // Update Tab Buttons
    stageTabs.forEach((tab, idx) => {
      const isActive = idx === targetIdx;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    // Update Panels
    stagePanels.forEach((panel, idx) => {
      if (!panel) return;
      if (idx === targetIdx) {
        panel.removeAttribute('hidden');
        panel.classList.add('active');
      } else {
        panel.setAttribute('hidden', '');
        panel.classList.remove('active');
      }
    });

    // Update Stepper Bar
    if (currentStageNum) currentStageNum.textContent = String(targetIdx + 1);
    if (stageProgressFill) {
      stageProgressFill.style.width = `${((targetIdx + 1) / STAGE_KEYS.length) * 100}%`;
    }
    if (btnPrevStage) {
      btnPrevStage.disabled = targetIdx === 0;
    }
    if (btnNextStage) {
      btnNextStage.textContent = NEXT_BTN_TEXTS[targetIdx] || 'Continue →';
    }

    if (updateHash) {
      window.location.hash = `stage-${STAGE_KEYS[targetIdx]}`;
    }

    // Smooth scroll workspace into view
    const mainWorkspace = document.querySelector('.lesson-player-container');
    if (mainWorkspace && window.scrollY > 180) {
      mainWorkspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Stage Tab Clicks
  stageTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.dataset.tab;
      const stageIdx = STAGE_KEYS.indexOf(tabName);
      if (stageIdx >= 0) goToStage(stageIdx);
    });
  });

  // Inline "Jump Stage" CTA Buttons
  document.querySelectorAll('.btn-jump-stage').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetStage = parseInt(btn.dataset.targetStage, 10);
      if (!isNaN(targetStage)) goToStage(targetStage);
    });
  });

  // Bottom Stepper Buttons
  if (btnPrevStage) {
    btnPrevStage.addEventListener('click', () => {
      if (currentStageIndex > 0) goToStage(currentStageIndex - 1);
    });
  }

  if (btnNextStage) {
    btnNextStage.addEventListener('click', () => {
      if (currentStageIndex < STAGE_KEYS.length - 1) {
        goToStage(currentStageIndex + 1);
      } else {
        // In Quiz stage: scroll to quiz workspace
        const quizWs = document.getElementById('quiz-workspace');
        if (quizWs) quizWs.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Initial stage from URL hash if provided
  const initialHash = window.location.hash.replace('#stage-', '');
  const initialHashIdx = STAGE_KEYS.indexOf(initialHash);
  if (initialHashIdx >= 0) {
    goToStage(initialHashIdx, false);
  } else {
    goToStage(0, false);
  }

  // ================= 5. STAGE 3: ABC LTD. OWNERSHIP SIMULATOR =================
  const sharesSlider = document.getElementById('ownership-shares');
  const sharesOut = document.getElementById('ownership-shares-out');
  const ownershipPercent = document.getElementById('ownership-percent');
  const gaugeRingFill = document.getElementById('gauge-ring-fill');
  const ownershipCost = document.getElementById('ownership-cost');
  const ownershipUp = document.getElementById('ownership-up');
  const ownershipDown = document.getElementById('ownership-down');
  const ownershipFeedback = document.getElementById('ownership-feedback');

  const formatINR = (val) => '₹' + Math.round(val).toLocaleString('en-IN');

  const updateSimulator = () => {
    if (!sharesSlider) return;
    const shares = Number(sharesSlider.value) || 0;
    
    // Total company parameters
    const totalShares = 10000;
    const issuePrice = 100;
    const pct = (shares / totalShares) * 100;

    if (sharesOut) sharesOut.textContent = `${shares} shares`;
    if (ownershipPercent) ownershipPercent.textContent = `${pct.toFixed(2)}%`;

    // Dynamic SVG gauge ring
    if (gaugeRingFill) {
      const radius = 50;
      const circumference = 2 * Math.PI * radius; // ~314.16
      // Normalize: slider max is 1,000 shares (10% of company)
      const maxSharesOnSlider = 1000;
      const ratio = Math.min(shares / maxSharesOnSlider, 1);
      const offset = circumference * (1 - ratio);
      gaugeRingFill.style.strokeDashoffset = offset;
    }

    // Capital Invested
    const cost = shares * issuePrice;
    if (ownershipCost) ownershipCost.textContent = formatINR(cost);

    // Bull Scenario (+20% @ ₹120)
    const bullValue = shares * 120;
    const bullGain = bullValue - cost;
    if (ownershipUp) {
      ownershipUp.textContent = `${formatINR(bullValue)} (+${formatINR(bullGain)})`;
    }

    // Bear Scenario (-20% @ ₹80)
    const bearValue = shares * 80;
    const bearLoss = cost - bearValue;
    if (ownershipDown) {
      ownershipDown.textContent = `${formatINR(bearValue)} (-${formatINR(bearLoss)})`;
    }
  };

  if (sharesSlider) {
    sharesSlider.addEventListener('input', updateSimulator);
    updateSimulator();
  }

  // Quick Check Question
  const checkButtons = document.querySelectorAll('.ownership-answer');
  checkButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const isCorrect = btn.dataset.correct === 'true';
      checkButtons.forEach(b => {
        b.classList.remove('correct', 'incorrect');
        b.disabled = false;
      });

      if (isCorrect) {
        btn.classList.add('correct');
        if (ownershipFeedback) {
          ownershipFeedback.innerHTML = '✅ <strong>Correct!</strong> 250 shares ÷ 10,000 total shares × 100 = <strong>2.50%</strong> ownership of ABC Ltd.';
          ownershipFeedback.className = 'ownership-feedback-message success';
        }
      } else {
        btn.classList.add('incorrect');
        if (ownershipFeedback) {
          ownershipFeedback.innerHTML = '❌ <strong>Try again:</strong> Divide 250 shares by 10,000 total shares, then multiply by 100 = 2.50%.';
          ownershipFeedback.className = 'ownership-feedback-message error';
        }
      }
    });
  });

  // ================= 6. STAGE 4: COMPREHENSION QUIZ ENGINE =================
  const QUIZ_QUESTIONS = [
    {
      q: "What does holding a share of stock represent?",
      options: [
        { text: "A temporary money loan you provided to the company", correct: false },
        { text: "A fractional equity ownership stake in the company", correct: true },
        { text: "A guaranteed fixed interest payment every month", correct: false },
        { text: "An employment contract with the executive team", correct: false }
      ],
      explanation: "A share is a legal unit of equity. Owning it makes you an authentic co-owner in the underlying business."
    },
    {
      q: "ABC Ltd. has 10,000 total shares. You buy 100 shares at ₹100 each. What fraction of ABC Ltd. do you own?",
      options: [
        { text: "0.10%", correct: false },
        { text: "1.00%", correct: true },
        { text: "10.00%", correct: false },
        { text: "5.00%", correct: false }
      ],
      explanation: "100 shares ÷ 10,000 shares = 0.01 × 100 = 1.00% ownership of ABC Ltd."
    },
    {
      q: "Why do private companies issue shares to the public on an exchange (IPO)?",
      options: [
        { text: "To raise growth capital without taking on high-interest loan debt", correct: true },
        { text: "Because Indian regulations force all businesses to list immediately", correct: false },
        { text: "To transfer 100% of executive responsibilities to public customers", correct: false },
        { text: "To avoid filing corporate income taxes", correct: false }
      ],
      explanation: "Public stock issuance raises capital from investors to build factories, hire talent, and innovate without incurring bank debt."
    },
    {
      q: "What are the two primary ways equity investors can build wealth from holding shares?",
      options: [
        { text: "Bank fixed deposit interest and government pensions", correct: false },
        { text: "Capital appreciation (share price growth) and dividend payouts", correct: true },
        { text: "Fixed employee salaries and festive cash bonuses", correct: false },
        { text: "Credit card reward points and consumer discounts", correct: false }
      ],
      explanation: "Shareholders earn wealth as the market price rises over time (capital gains) and when management distributes profits (dividends)."
    },
    {
      q: "Does owning 100 shares of a publicly listed company give you the right to run daily office operations?",
      options: [
        { text: "Yes, any shareholder can direct employees inside company offices", correct: false },
        { text: "No, company management directs operations while shareholders hold ownership rights", correct: true },
        { text: "Yes, but only during stock market trading hours", correct: false },
        { text: "Only if you hold more than 50 shares", correct: false }
      ],
      explanation: "Shareholders are equity owners who elect the board of directors; daily operations are handled by professional management."
    }
  ];

  const quizWorkspace = document.getElementById('quiz-workspace');
  const quizCompletionCard = document.getElementById('quiz-completion-card');
  const userQuizAnswers = {};

  const renderQuiz = () => {
    if (!quizWorkspace) return;
    quizWorkspace.innerHTML = '';

    QUIZ_QUESTIONS.forEach((item, qIdx) => {
      const qCard = document.createElement('div');
      qCard.className = 'quiz-question-card';
      qCard.dataset.qIndex = String(qIdx);

      const qHeader = document.createElement('div');
      qHeader.className = 'quiz-question-header';
      qHeader.innerHTML = `
        <span class="quiz-q-num">Question ${qIdx + 1} of ${QUIZ_QUESTIONS.length}</span>
        <span class="quiz-q-badge">10 XP</span>
      `;
      qCard.appendChild(qHeader);

      const qText = document.createElement('h3');
      qText.className = 'quiz-question-prompt';
      qText.textContent = item.q;
      qCard.appendChild(qText);

      const optionsGrid = document.createElement('div');
      optionsGrid.className = 'quiz-options-grid';

      const letters = ['A', 'B', 'C', 'D'];
      item.options.forEach((opt, optIdx) => {
        const optBtn = document.createElement('button');
        optBtn.type = 'button';
        optBtn.className = 'quiz-option-button';
        optBtn.dataset.optIndex = String(optIdx);
        optBtn.innerHTML = `
          <span class="opt-letter">${letters[optIdx]}</span>
          <span class="opt-text">${opt.text}</span>
        `;

        optBtn.addEventListener('click', () => handleQuizOptionSelect(qIdx, optIdx, qCard));
        optionsGrid.appendChild(optBtn);
      });

      qCard.appendChild(optionsGrid);

      // Feedback explanation container
      const expBox = document.createElement('div');
      expBox.className = 'quiz-explanation-box hidden';
      qCard.appendChild(expBox);

      quizWorkspace.appendChild(qCard);
    });
  };

  const handleQuizOptionSelect = (qIdx, optIdx, qCard) => {
    if (userQuizAnswers[qIdx] !== undefined) return; // already answered

    const question = QUIZ_QUESTIONS[qIdx];
    const isCorrect = question.options[optIdx].correct;
    userQuizAnswers[qIdx] = { selected: optIdx, correct: isCorrect };

    const buttons = qCard.querySelectorAll('.quiz-option-button');
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === optIdx) {
        btn.classList.add(isCorrect ? 'correct' : 'incorrect');
      } else if (question.options[idx].correct) {
        btn.classList.add('correct');
      }
    });

    const expBox = qCard.querySelector('.quiz-explanation-box');
    if (expBox) {
      expBox.classList.remove('hidden');
      expBox.innerHTML = `
        <div class="exp-title">${isCorrect ? '🎉 Correct!' : '💡 Explanation:'}</div>
        <div class="exp-desc">${question.explanation}</div>
      `;
    }

    // Check if all questions are answered
    const answeredCount = Object.keys(userQuizAnswers).length;
    if (answeredCount === QUIZ_QUESTIONS.length) {
      evaluateQuizResults();
    }
  };

  const evaluateQuizResults = () => {
    let correctCount = 0;
    Object.values(userQuizAnswers).forEach(ans => {
      if (ans.correct) correctCount++;
    });

    const passingScore = 4; // 80% passing threshold
    if (correctCount >= passingScore) {
      // Award XP and complete lesson
      completeLessonSuccess(correctCount);
    } else {
      // Show Retry Bar
      const retryBar = document.createElement('div');
      retryBar.className = 'quiz-retry-banner';
      retryBar.innerHTML = `
        <div class="retry-msg">
          <strong>Score: ${correctCount} / ${QUIZ_QUESTIONS.length} (${Math.round((correctCount / QUIZ_QUESTIONS.length) * 100)}%)</strong>
          <p>You need at least 4 out of 5 (80%) to master this lesson and unlock Lesson 1.2.</p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-retry-quiz">Retry Quiz ↻</button>
      `;
      quizWorkspace.appendChild(retryBar);

      const btnRetry = retryBar.querySelector('#btn-retry-quiz');
      if (btnRetry) {
        btnRetry.addEventListener('click', () => {
          Object.keys(userQuizAnswers).forEach(k => delete userQuizAnswers[k]);
          renderQuiz();
        });
      }
    }
  };

  const triggerConfetti = () => {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    container.innerHTML = '';
    const colors = ['#6B38FB', '#10B981', '#F59E0B', '#3B82F6', '#EC4899'];
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = `${Math.random() * 0.8}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      container.appendChild(piece);
    }
    setTimeout(() => { container.innerHTML = ''; }, 4000);
  };

  const completeLessonSuccess = (score) => {
    const isFirstTime = !completedLessons.includes(activeLesson.id);

    if (isFirstTime) {
      completedLessons.push(activeLesson.id);
      localStorage.setItem('completed_lessons', JSON.stringify(completedLessons));

      // Award XP
      userXp += activeLesson.xp || 50;
      localStorage.setItem('xp', String(userXp));

      // Award Badge
      if (!userBadges.includes('Stock Explorer')) {
        userBadges.push('Stock Explorer');
        localStorage.setItem('badges', JSON.stringify(userBadges));
      }

      // Update streak
      if (userStreak === 0) userStreak = 1;
      localStorage.setItem('streak', String(userStreak));

      // Sync with cloud progress if enabled
      if (window.TradeXPProgress && typeof window.TradeXPProgress.recordLesson === 'function') {
        try {
          window.TradeXPProgress.recordLesson(activeLesson.id, { xp: activeLesson.xp || 50 });
        } catch (e) {
          console.warn('Progress sync warning:', e);
        }
      }

      updateStatsUI();
      updateSidebarProgress();
    }

    // Reveal completion card
    if (quizWorkspace) quizWorkspace.style.display = 'none';
    if (quizCompletionCard) {
      quizCompletionCard.classList.remove('hidden');
      quizCompletionCard.style.display = 'block';
    }

    triggerConfetti();
  };

  renderQuiz();

  // ================= 7. YOUR JOURNEY SIDEBAR POPULATION =================
  const updateSidebarProgress = () => {
    const coursePercent = document.getElementById('sidebar-course-percent');
    const courseProgressFill = document.getElementById('sidebar-course-progress-fill');
    const courseCount = document.getElementById('sidebar-course-count');

    // Total 15 lessons in Course 1
    const totalCourseLessons = 15;
    const completedCount = courseSequence.filter(l => completedLessons.includes(l.id)).length;
    const pct = Math.round((completedCount / totalCourseLessons) * 100);

    if (coursePercent) coursePercent.textContent = `${pct}%`;
    if (courseProgressFill) courseProgressFill.style.width = `${pct}%`;
    if (courseCount) courseCount.textContent = `${completedCount} / ${totalCourseLessons} Lessons Completed`;

    // Outline items
    const outlineList = document.getElementById('sidebar-lessons-list');
    if (outlineList && firstCourse) {
      outlineList.innerHTML = '';
      const module1 = firstCourse.modules[0];
      if (module1 && module1.lessons) {
        module1.lessons.forEach((l, idx) => {
          const isCurrent = l.id === activeLesson.id;
          const isDone = completedLessons.includes(l.id);
          const isPrevDone = idx === 0 || completedLessons.includes(module1.lessons[idx - 1].id);
          const isLocked = !isDone && !isPrevDone;

          const li = document.createElement('li');
          li.className = `sidebar-lesson-item ${isCurrent ? 'active' : ''} ${isDone ? 'completed' : ''} ${isLocked ? 'locked' : 'available'}`;

          let icon = '○';
          if (isCurrent) icon = '▶';
          else if (isDone) icon = '✓';
          else if (isLocked) icon = '🔒';

          li.innerHTML = `
            <span class="lesson-status-icon">${icon}</span>
            <div class="lesson-item-meta">
              <strong>1.${idx + 1} ${l.title}</strong>
              <small>${l.duration} &bull; +${l.xp} XP</small>
            </div>
          `;

          if (!isLocked && !isCurrent) {
            li.style.cursor = 'pointer';
            li.addEventListener('click', () => {
              window.location.href = `lesson.html?id=${l.id}`;
            });
          }

          outlineList.appendChild(li);
        });
      }
    }
  };

  updateSidebarProgress();
});
