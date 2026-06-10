/* 
================================================================
   TRADEXP PREMIUM FINTECH LESSON PLAYER LOGIC (REDESIGNED)
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. THEME SWITCHER LOGIC =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  const getThemePref = () => localStorage.getItem('theme') || 'dark';
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    // Redraw charts if simulation is running
    const activeCanvas = document.querySelector('.stepper-slide.active canvas');
    if (activeCanvas) {
      const slideIdx = activeCanvas.id.split('-').pop();
      if (window.activeSimulations && window.activeSimulations[slideIdx]) {
        window.activeSimulations[slideIdx].redraw();
      }
    }
  };
  
  applyTheme(getThemePref());

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(targetTheme);
    localStorage.setItem('theme', targetTheme);
  });


  // ================= 2. LOCAL STORAGE CORE STATE =================
  let userXp = parseInt(localStorage.getItem('xp')) || 350;
  let userStreak = parseInt(localStorage.getItem('streak')) || 3;
  
  let userBadges = [];
  try {
    userBadges = JSON.parse(localStorage.getItem('badges')) || ["first_trade", "streak_3", "bull_run"];
  } catch(e) {
    userBadges = ["first_trade", "streak_3", "bull_run"];
  }

  let completedLessons = [];
  try {
    completedLessons = JSON.parse(localStorage.getItem('completed_lessons')) || [];
  } catch(e) {
    completedLessons = [];
  }

  const calculateLevel = (xp) => Math.floor(xp / 1000) + 1;
  let userLvl = calculateLevel(userXp);

  const initStatsUI = () => {
    const navXp = document.getElementById('nav-xp-val');
    const navLvl = document.getElementById('nav-lvl-val');
    const navStreak = document.getElementById('nav-streak-val');
    
    const sideXpText = document.getElementById('sidebar-xp-text');
    const sideProgress = document.getElementById('sidebar-level-progress-bar');
    const sideNeeded = document.getElementById('sidebar-xp-needed-text');

    if (navXp) navXp.textContent = `${userXp} XP`;
    if (navLvl) navLvl.textContent = `Lvl ${userLvl}`;
    if (navStreak) navStreak.textContent = `${userStreak} Days`;

    if (sideXpText && sideProgress && sideNeeded) {
      const currentLvlXp = userXp % 1000;
      sideXpText.textContent = `${userXp} / 1000 XP`;
      sideProgress.style.width = `${currentLvlXp / 10}%`;
      sideNeeded.textContent = `Earn ${1000 - currentLvlXp} XP more to level up!`;
    }
  };

  initStatsUI();


  // ================= 3. ACTIVE LESSON PARSING & DATA LOADING =================
  const urlParams = new URLSearchParams(window.location.search);
  const activeLessonId = urlParams.get('id') || 'stock_basics_1';
  
  // Find active lesson in database
  const activeLesson = LESSONS_DB.find(l => l.id === activeLessonId) || LESSONS_DB[0];
  const globalLessonIdx = LESSONS_DB.findIndex(l => l.id === activeLesson.id);
  
  // Check if next lesson exists
  const nextLesson = LESSONS_DB[globalLessonIdx + 1] || null;

  // Set breadcrumbs & meta headers
  document.title = `Lesson: ${activeLesson.title} - TradeXP Academy`;
  
  const breadcrumbModule = document.getElementById('breadcrumb-module-name');
  const breadcrumbLesson = document.getElementById('breadcrumb-lesson-name');
  const badgeDifficulty = document.getElementById('badge-difficulty');
  const badgeXp = document.getElementById('badge-xp-reward');
  const badgeTime = document.getElementById('badge-time-est');
  const sideWidgetModuleTitle = document.getElementById('sidebar-widget-module-title');

  if (breadcrumbModule) breadcrumbModule.textContent = activeLesson.module;
  if (breadcrumbLesson) breadcrumbLesson.textContent = `Lesson ${globalLessonIdx + 1} of 32: ${activeLesson.title}`;
  if (badgeDifficulty) {
    badgeDifficulty.textContent = activeLesson.difficulty;
    badgeDifficulty.className = 'meta-badge';
    if (activeLesson.difficulty === 'Beginner') badgeDifficulty.classList.add('diff-beginner');
    else if (activeLesson.difficulty === 'Intermediate') badgeDifficulty.classList.add('diff-intermediate');
    else if (activeLesson.difficulty === 'Advanced') badgeDifficulty.classList.add('diff-advanced');
  }
  if (badgeXp) badgeXp.textContent = `+${activeLesson.xp} XP Reward`;
  if (badgeTime) badgeTime.textContent = `⏱️ ${activeLesson.timeEst}`;
  if (sideWidgetModuleTitle) sideWidgetModuleTitle.textContent = `${activeLesson.module}`;


  // ================= 4. TAKEAWAYS DICTIONARY =================
  const TAKEAWAYS_DICT = {
    "stock_basics_1": [
      "<strong>Fractional Ownership:</strong> A share of stock represents a tiny slice of ownership in a business.",
      "<strong>Funding Growth:</strong> Companies sell shares (go public) to raise cash for expanding without bank debt.",
      "<strong>Wealth Mechanics:</strong> You earn wealth via stock price increases (capital gains) and direct profit sharing (dividends)."
    ],
    "stock_basics_2": [
      "<strong>Marketplaces:</strong> Stock exchanges like NSE and BSE act as regulated platforms matching stock buyers and sellers.",
      "<strong>Liquidity Concept:</strong> High trading volume ensures you can buy or sell shares instantly without altering price.",
      "<strong>Stock Index:</strong> Baskets of shares that measure general market direction (Nifty 50 for NSE, Sensex for BSE)."
    ]
  };

  const getTakeaways = (lessonId) => {
    return TAKEAWAYS_DICT[lessonId] || [
      "<strong>Curriculum Foundations:</strong> Master technical indicators, charting rules, and options contracts.",
      "<strong>Risk Disciplines:</strong> Always use position sizing and pre-set exits to secure trading capital.",
      "<strong>Practice Frameworks:</strong> Use paper trading sandboxes to validate strategies before risking real capital."
    ];
  };


  // ================= 5. DYNAMIC SLIDES GENERATION =================
  const slidesWrapper = document.getElementById('stepper-slides-wrapper');
  
  const generateSlidesHTML = () => {
    let slidesHtml = '';
    let slideIdx = 0;
    
    // Total slides: activeLesson.slides.length + 1 (Summary) + 1 (Success)
    const numSlides = activeLesson.slides.length + 2;

    const getProgressPercent = (idx) => Math.round((idx / (numSlides - 1)) * 100);

    // Render interactive slides
    activeLesson.slides.forEach((slide) => {
      const progressPercent = getProgressPercent(slideIdx);
      slideIdx++;

      // 1. STORY SLIDE
      if (slide.type === 'story') {
        slidesHtml += `
          <div class="stepper-slide ${slideIdx === 1 ? 'active' : ''}" data-progress="${progressPercent}" data-type="story" data-slide-index="${slideIdx - 1}">
            <div class="slide-content-layout">
              <div class="slide-header">
                <span class="slide-step-badge">1. Concept Story</span>
                <h2>${slide.title || activeLesson.title}</h2>
              </div>
              <div class="slide-body">
                <div class="story-character-container">
                  <div class="story-avatar-wrapper">
                    <div class="story-avatar-circle">${slide.avatar || '🧑‍🏫'}</div>
                    <span class="story-character-name">${slide.character || 'Mentor'}</span>
                  </div>
                  <div class="story-speech-bubble">
                    <p class="story-dialog-text">${slide.text}</p>
                  </div>
                </div>
                <div class="story-illustration-card">
                  ${slide.illustration || '🍕'}
                </div>
              </div>
            </div>
          </div>
        `;
      } 
      
      // 2. SCENARIO SLIDE
      else if (slide.type === 'scenario') {
        let optsHtml = slide.options.map((opt, oIdx) => {
          return `
            <button class="scenario-choice-btn" data-correct="${opt.correct}" data-feedback="${opt.feedback}" data-index="${oIdx}">
              <div class="choice-header-row">
                <span class="choice-label-text">${opt.text}</span>
                <span class="choice-badge-status"></span>
              </div>
              <div class="choice-feedback-text hidden"></div>
            </button>
          `;
        }).join('');

        slidesHtml += `
          <div class="stepper-slide" data-progress="${progressPercent}" data-type="scenario" data-slide-index="${slideIdx - 1}">
            <div class="slide-content-layout">
              <div class="slide-header">
                <span class="slide-step-badge">2. Scenario Decision</span>
                <h2>What would you do?</h2>
              </div>
              <div class="slide-body">
                <div class="scenario-situation-box">
                  ${slide.situation}
                </div>
                <p class="story-paragraph" style="margin-bottom: 12px; font-weight: 600;">${slide.question}</p>
                <div class="scenario-choices-wrapper">
                  ${optsHtml}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // 3. SIMULATION SLIDE
      else if (slide.type === 'simulation') {
        slidesHtml += `
          <div class="stepper-slide" data-progress="${progressPercent}" data-type="simulation" data-slide-index="${slideIdx - 1}">
            <div class="slide-content-layout">
              <div class="slide-header">
                <span class="slide-step-badge">3. Interactive Simulation</span>
                <h2>Market Simulator</h2>
              </div>
              <div class="slide-body">
                <p class="story-paragraph" style="margin-bottom: 8px;">${slide.instructions}</p>
                
                <div class="sim-grid-layout">
                  <div class="sim-chart-panel glass-panel">
                    <div class="sim-chart-header">
                      <span class="sim-ticker-badge">${slide.symbol}</span>
                      <div class="sim-price-block">
                        <span class="sim-price-val" id="sim-price-${slideIdx}">₹${slide.initialPrice}</span>
                        <span class="sim-price-change up" id="sim-change-${slideIdx}">+0.00%</span>
                      </div>
                    </div>
                    
                    <div class="sim-chart-canvas-wrapper">
                      <canvas class="sim-canvas" id="sim-canvas-${slideIdx}"></canvas>
                    </div>
                  </div>
                  
                  <div class="sim-dashboard-panel">
                    <div class="sim-metrics-grid">
                      <div class="sim-metric-box glass-panel">
                        <span class="sim-metric-lbl">Balance</span>
                        <span class="sim-metric-val" id="sim-balance-${slideIdx}">₹${slide.balance}</span>
                      </div>
                      <div class="sim-metric-box glass-panel">
                        <span class="sim-metric-lbl">Shares Owned</span>
                        <span class="sim-metric-val" id="sim-shares-${slideIdx}">0</span>
                      </div>
                      <div class="sim-metric-box glass-panel">
                        <span class="sim-metric-lbl">Equity Value</span>
                        <span class="sim-metric-val" id="sim-equity-${slideIdx}">₹0</span>
                      </div>
                      <div class="sim-metric-box glass-panel pnl-box">
                        <span class="sim-metric-lbl">Profit / Loss</span>
                        <span class="sim-metric-val" id="sim-pnl-${slideIdx}">₹0 (0%)</span>
                      </div>
                    </div>
                    
                    <div class="sim-news-box">
                      <span class="sim-news-title">Breaking News</span>
                      <span class="sim-news-content" id="sim-news-${slideIdx}">Loading news...</span>
                    </div>
                    
                    <div class="sim-target-alert" id="sim-alert-${slideIdx}">
                      Target: Reach ₹${slide.targetProfit} profit to unlock.
                    </div>
                    
                    <div class="sim-action-controls">
                      <button class="btn btn-buy" id="sim-buy-btn-${slideIdx}">BUY</button>
                      <button class="btn btn-sell" id="sim-sell-btn-${slideIdx}" disabled>SELL</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // 4. DRAG & DROP SLIDE
      else if (slide.type === 'drag_drop') {
        let pillsHtml = slide.items.map(item => {
          return `<div class="drag-pill" draggable="true" id="pill-${item.id}" data-match="${item.matchId}">⠿ ${item.label}</div>`;
        }).join('');

        let zonesHtml = slide.zones.map(zone => {
          return `
            <div class="drop-zone-card">
              <span class="drop-zone-desc">${zone.text}</span>
              <div class="drop-target-area" data-zone-id="${zone.id}">
                Tap / Drop here
              </div>
            </div>
          `;
        }).join('');

        slidesHtml += `
          <div class="stepper-slide" data-progress="${progressPercent}" data-type="drag_drop" data-slide-index="${slideIdx - 1}">
            <div class="slide-content-layout">
              <div class="slide-header">
                <span class="slide-step-badge">4. Drag & Drop Activity</span>
                <h2>Match Definitions</h2>
              </div>
              <div class="slide-body">
                <p class="story-paragraph" style="margin-bottom: 12px;">${slide.instructions}</p>
                <div class="drag-drop-wrapper">
                  <div class="draggable-pills-row" id="drag-pills-row-${slideIdx}">
                    ${pillsHtml}
                  </div>
                  <div class="drag-drop-zones-col">
                    ${zonesHtml}
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // 5. CLICK TO REVEAL SLIDE
      else if (slide.type === 'click_reveal') {
        let cardsHtml = slide.cards.map((card, cIdx) => {
          return `
            <div class="reveal-card" data-card-index="${cIdx}">
              <div class="reveal-card-inner">
                <div class="reveal-card-front">
                  <span class="reveal-emoji">${card.emoji}</span>
                  <h4>${card.title}</h4>
                  <span class="reveal-instruction">Tap to reveal</span>
                </div>
                <div class="reveal-card-back">
                  <h4>${card.title}</h4>
                  <p>${card.reveal}</p>
                </div>
              </div>
            </div>
          `;
        }).join('');

        slidesHtml += `
          <div class="stepper-slide" data-progress="${progressPercent}" data-type="click_reveal" data-slide-index="${slideIdx - 1}">
            <div class="slide-content-layout">
              <div class="slide-header">
                <span class="slide-step-badge">5. Click to Reveal</span>
                <h2>Asset Exploration</h2>
              </div>
              <div class="slide-body">
                <p class="story-paragraph" style="margin-bottom: 12px;">${slide.instructions}</p>
                <div class="reveal-cards-container">
                  ${cardsHtml}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // 6. MATCH THE FOLLOWING SLIDE
      else if (slide.type === 'match_following') {
        const shuffledLeft = [...slide.pairs].sort(() => Math.random() - 0.5);
        const shuffledRight = [...slide.pairs].sort(() => Math.random() - 0.5);

        let leftHtml = shuffledLeft.map(pair => {
          return `<button class="match-item-btn match-left" data-id="${pair.leftId}">${pair.leftText}</button>`;
        }).join('');

        let rightHtml = shuffledRight.map(pair => {
          return `<button class="match-item-btn match-right" data-id="${pair.rightId}">${pair.rightId}</button>`;
        }).join('');

        slidesHtml += `
          <div class="stepper-slide" data-progress="${progressPercent}" data-type="match_following" data-slide-index="${slideIdx - 1}">
            <div class="slide-content-layout">
              <div class="slide-header">
                <span class="slide-step-badge">6. Match the Following</span>
                <h2>Connect Pairs</h2>
              </div>
              <div class="slide-body">
                <p class="story-paragraph" style="margin-bottom: 12px;">${slide.instructions}</p>
                <div class="matching-game-container">
                  <div class="matching-grid">
                    <div class="matching-column left-column">
                      ${leftHtml}
                    </div>
                    <div class="matching-column right-column">
                      ${rightHtml}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // 7. MCQ SLIDE
      else if (slide.type === 'mcq') {
        let optsHtml = slide.options.map((opt, oIdx) => {
          return `
            <button class="quiz-opt-btn mcq-opt" data-correct="${opt.correct}" data-index="${oIdx}">
              <span class="opt-text">${opt.text}</span>
            </button>
          `;
        }).join('');

        slidesHtml += `
          <div class="stepper-slide" data-progress="${progressPercent}" data-type="mcq" data-slide-index="${slideIdx - 1}">
            <div class="slide-content-layout">
              <div class="slide-header">
                <span class="slide-step-badge">7. Multiple Choice</span>
                <h2>Knowledge Check</h2>
              </div>
              <div class="slide-body">
                <div class="quiz-question-box">
                  <h4 class="question-text">${slide.question}</h4>
                  <div class="options-grid">
                    ${optsHtml}
                  </div>
                  <div class="quiz-feedback-box hidden">
                    <p class="feedback-verdict"></p>
                    <p class="feedback-explanation">${slide.explanation}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      // 8. TRADING CHALLENGE SLIDE
      else if (slide.type === 'trading_challenge') {
        let choicesHtml = slide.choices.map((choice, cIdx) => {
          return `
            <button class="challenge-choice-btn" data-correct="${choice.correct}" data-outcome="${choice.outcome}" data-xp="${choice.xp}" data-index="${cIdx}">
              ${choice.text}
            </button>
          `;
        }).join('');

        slidesHtml += `
          <div class="stepper-slide" data-progress="${progressPercent}" data-type="trading_challenge" data-slide-index="${slideIdx - 1}">
            <div class="slide-content-layout">
              <div class="slide-header">
                <span class="slide-step-badge">8. Trading Challenge</span>
                <h2>${slide.title}</h2>
              </div>
              <div class="slide-body">
                <div class="challenge-card">
                  <div class="challenge-badge-row">
                    <span class="challenge-badge">Live Market Scenario</span>
                  </div>
                  <p class="challenge-desc-para">${slide.description}</p>
                  <div class="challenge-choices-col">
                    ${choicesHtml}
                  </div>
                  <div class="challenge-outcome-box hidden">
                    <p class="outcome-title"></p>
                    <p class="outcome-desc"></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }
    });

    // 9. SUMMARY TAKEAWAYS SLIDE
    const summaryProgress = getProgressPercent(slideIdx);
    slideIdx++;
    
    const takeaways = getTakeaways(activeLesson.id);
    const takeawaysListHtml = takeaways.map((point, index) => {
      return `
        <li>
          <span class="bullet-num">${index + 1}</span>
          <p>${point}</p>
        </li>
      `;
    }).join('');

    slidesHtml += `
      <div class="stepper-slide" data-progress="${summaryProgress}" data-type="summary" data-slide-index="${slideIdx - 1}">
        <div class="slide-content-layout">
          <div class="slide-header">
            <span class="slide-step-badge">Key Takeaways</span>
            <h2>Lesson Summary</h2>
          </div>
          <div class="slide-body">
            <p class="story-paragraph">You've unlocked the essentials! Here are the core pillars to remember as you apply these strategies:</p>
            <ul class="summary-points-list">
              ${takeawaysListHtml}
            </ul>
          </div>
        </div>
      </div>
    `;

    // 10. SUCCESS COMPLETION SLIDE
    const successProgress = getProgressPercent(slideIdx);
    
    // Dynamic next lesson teaser
    let teaserMarkup = '';
    if (nextLesson) {
      teaserMarkup = `
        <div class="next-lesson-teaser-card glass-panel locked" id="next-lesson-teaser">
          <div class="teaser-header">
            <span class="teaser-locked-badge" id="teaser-badge">🔒 Locked</span>
            <span class="teaser-meta">Next Lesson &bull; +${nextLesson.xp} XP</span>
          </div>
          <h3 class="teaser-title">${nextLesson.title}</h3>
          <p class="teaser-desc">Build on your foundations in the next section of the ${nextLesson.module} module.</p>
          <button class="btn btn-glow-purple" id="complete-action-btn" disabled>Complete Lesson &amp; Unlock</button>
        </div>
      `;
    } else {
      teaserMarkup = `
        <div class="next-lesson-teaser-card glass-panel unlocked-anim" id="next-lesson-teaser" style="border-color: var(--primary);">
          <div class="teaser-header">
            <span class="teaser-locked-badge" style="background: rgba(16, 185, 129, 0.1); color: var(--primary); border-color: rgba(16, 185, 129, 0.2);">✓ Completed</span>
            <span class="teaser-meta">Full Course Mastered</span>
          </div>
          <h3 class="teaser-title">All Lessons Completed! 🎉</h3>
          <p class="teaser-desc">Outstanding work! You've unlocked the entire curriculum and can execute trades in the sandbox simulator.</p>
          <button class="btn btn-primary" id="complete-action-btn" style="width: 100%; margin-top: 10px;">Return to Dashboard</button>
        </div>
      `;
    }

    slidesHtml += `
      <div class="stepper-slide" data-progress="${successProgress}" data-type="success" data-slide-index="${slideIdx - 1}">
        <div class="slide-content-layout text-center">
          <div class="success-trophy-box">
            <div class="glowing-halo"></div>
            <span class="trophy-emoji">🎓</span>
          </div>
          
          <h1 class="success-title">Lesson Completed!</h1>
          <p class="success-sub">You have mastered <strong>${activeLesson.title}</strong></p>
          
          <div class="success-scores-row">
            <div class="score-card glass-panel">
              <span class="score-label">Base Payout</span>
              <span class="score-val">+${activeLesson.xp} XP</span>
            </div>
            <div class="score-card glass-panel">
              <span class="score-label">Interaction Bonus</span>
              <span class="score-val" id="quiz-correct-count">+15 XP</span>
            </div>
            <div class="score-card glass-panel">
              <span class="score-label">Total Earned Today</span>
              <span class="score-val" id="quiz-total-xp">+65 XP</span>
            </div>
          </div>

          <!-- Unlocked Badges Section -->
          <div class="unlocked-badges-block">
            <h4 class="block-title">Achievements Unlocked</h4>
            <div class="badges-row-flex" id="success-badges-list">
              <div class="badge-item earned hide-initially" id="badge-success-lesson">
                <div class="badge-icon-circle f-emerald">🎓</div>
                <span class="badge-title">Lesson Master</span>
              </div>
              <div class="badge-item earned hide-initially" id="badge-success-custom">
                <div class="badge-icon-circle f-violet">${activeLesson.badgeIcon || '🧭'}</div>
                <span class="badge-title">${activeLesson.badgeName || 'Stock Explorer'}</span>
              </div>
            </div>
          </div>

          <!-- Teaser Card -->
          ${teaserMarkup}

        </div>
      </div>
    `;

    slidesWrapper.innerHTML = slidesHtml;
  };

  generateSlidesHTML();


  // ================= 6. DYNAMIC SIDEBAR ROADMAP =================
  const sidebarLessonsList = document.getElementById('sidebar-lessons-list');
  
  const generateSidebarRoadmap = () => {
    if (!sidebarLessonsList) return;
    sidebarLessonsList.innerHTML = ''; // clear

    // Filter database for lessons in the same module
    const moduleLessons = LESSONS_DB.filter(l => l.module === activeLesson.module);

    const isLessonUnlocked = (lessonId) => {
      const idx = LESSONS_DB.findIndex(l => l.id === lessonId);
      if (idx === 0) return true;
      const prevLesson = LESSONS_DB[idx - 1];
      return completedLessons.includes(prevLesson.id);
    };

    moduleLessons.forEach((lesson) => {
      const isCurrent = lesson.id === activeLesson.id;
      const isCompleted = completedLessons.includes(lesson.id);
      const isUnlocked = isLessonUnlocked(lesson.id);

      // Determine class
      let liClass = 'sidebar-lesson-item';
      let statusIndicator = '🔒';

      if (isCurrent) {
        liClass += ' active';
        statusIndicator = '⚡';
      } else if (isCompleted) {
        liClass += ' passed';
        statusIndicator = '✓';
      } else if (isUnlocked) {
        liClass += ' unlocked';
        statusIndicator = '⚡';
      }

      // Calculate global lesson index
      const globalIdx = LESSONS_DB.findIndex(l => l.id === lesson.id) + 1;

      const li = document.createElement('li');
      li.className = liClass;
      li.innerHTML = `
        <span class="lesson-status-indicator">${statusIndicator}</span>
        <div class="lesson-meta-info">
          <span class="lesson-index-lbl">Lesson ${globalIdx}${isCurrent ? ' (Active)' : ''}</span>
          <span class="lesson-index-title">${lesson.title}</span>
        </div>
      `;

      li.addEventListener('click', () => {
        if (isCurrent) return;
        if (isUnlocked || isCompleted) {
          window.location.href = `lesson.html?id=${lesson.id}`;
        } else {
          const indicator = li.querySelector('.lesson-status-indicator');
          if (indicator) {
            indicator.style.transform = 'scale(1.2)';
            indicator.style.color = '#ef4444';
            setTimeout(() => {
              indicator.style.transform = 'scale(1)';
              indicator.style.color = 'inherit';
            }, 300);
          }
        }
      });

      sidebarLessonsList.appendChild(li);
    });
  };

  generateSidebarRoadmap();


  // ================= 7. STEPPER CONTROLLER CORE =================
  const slides = document.querySelectorAll('.stepper-slide');
  const prevBtn = document.getElementById('prev-step-btn');
  const nextBtn = document.getElementById('next-step-btn');
  const progressBar = document.getElementById('lesson-progress-bar');
  const progressPercent = document.getElementById('lesson-progress-percent');

  let currentSlideIndex = 0;
  const totalSlides = slides.length;
  const completedSlides = new Set();
  window.activeSimulations = {}; // Global simulation container to allow cleanup/redraws
  
  // Pre-complete story and summary slides initially
  const initCompletedSlides = () => {
    slides.forEach((slide, sIdx) => {
      const type = slide.getAttribute('data-type');
      if (type === 'story' || type === 'summary') {
        completedSlides.add(sIdx);
      }
    });
  };

  initCompletedSlides();

  const updateNavigationState = () => {
    // Back button should be disabled only on the final success slide
    if (currentSlideIndex === totalSlides - 1) {
      prevBtn.disabled = true;
    } else {
      prevBtn.disabled = false;
    }

    // Hide navigation bar completely on last slide (success slide)
    const navigationBar = document.querySelector('.stepper-navigation-bar');
    if (currentSlideIndex === totalSlides - 1) {
      if (navigationBar) navigationBar.style.display = 'none';
    } else {
      if (navigationBar) navigationBar.style.display = 'flex';
    }

    // Toggle next button (using .btn-locked class to allow clicks for wiggling)
    if (completedSlides.has(currentSlideIndex)) {
      nextBtn.classList.remove('btn-locked');
      nextBtn.textContent = (currentSlideIndex === totalSlides - 2) ? 'Finish Lesson' : 'Continue';
    } else {
      nextBtn.classList.add('btn-locked');
      nextBtn.textContent = 'Complete Activity';
    }

    // Update Progress Bar automatically based on current card index
    const progressVal = Math.round((currentSlideIndex / (totalSlides - 1)) * 100);
    progressBar.style.width = `${progressVal}%`;
    progressPercent.textContent = `${progressVal}% Completed`;
  };

  const showSlide = (index, direction = 'right') => {
    // Stop any active simulations running on other slides
    Object.keys(window.activeSimulations).forEach(key => {
      window.activeSimulations[key].stop();
    });

    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.add('active');
        // Reset slide animation
        slide.classList.remove('slide-animate-left', 'slide-animate-right');
        void slide.offsetWidth; // Force reflow
        
        // Add slide animation depending on direction
        if (direction === 'right') {
          slide.classList.add('slide-animate-right');
        } else {
          slide.classList.add('slide-animate-left');
        }
        
        // Trigger initialization for the specific slide type
        const type = slide.getAttribute('data-type');
        const slideIdxStr = slide.getAttribute('data-slide-index');
        initSlideBehavior(slide, type, parseInt(slideIdxStr));
      } else {
        slide.classList.remove('active', 'slide-animate-left', 'slide-animate-right');
      }
    });
    
    currentSlideIndex = index;
    // Save current card index in localStorage
    localStorage.setItem(`lesson_${activeLesson.id}_card_idx`, currentSlideIndex);
    updateNavigationState();
  };

  nextBtn.addEventListener('click', () => {
    if (completedSlides.has(currentSlideIndex)) {
      if (currentSlideIndex < totalSlides - 1) {
        const nextIndex = currentSlideIndex + 1;
        showSlide(nextIndex, 'right');
        
        if (nextIndex === totalSlides - 1) {
          handleLessonCompletion();
        }
      }
    } else {
      // Wiggle animation if user clicks the locked button
      nextBtn.classList.remove('button-locked-wiggle');
      void nextBtn.offsetWidth; // Force reflow
      nextBtn.classList.add('button-locked-wiggle');
      setTimeout(() => nextBtn.classList.remove('button-locked-wiggle'), 400);
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentSlideIndex > 0) {
      showSlide(currentSlideIndex - 1, 'left');
    } else {
      // Go to dashboard if on the first card
      window.location.href = 'dashboard.html';
    }
  });

  // ================= 8. DYNAMIC INTERACTIVE BEHAVIORS =================

  const initSlideBehavior = (slideContainer, type, idx) => {
    // 1. STORY (Pre-completed)
    if (type === 'story') {
      completedSlides.add(currentSlideIndex);
      updateNavigationState();
    }

    // 2. SCENARIO
    else if (type === 'scenario') {
      const choiceButtons = slideContainer.querySelectorAll('.scenario-choice-btn');
      choiceButtons.forEach(btn => {
        btn.onclick = () => {
          // Disable all buttons in this scenario
          choiceButtons.forEach(b => b.disabled = true);
          
          const isCorrect = btn.getAttribute('data-correct') === 'true';
          const feedback = btn.getAttribute('data-feedback');
          
          const feedbackBox = btn.querySelector('.choice-feedback-text');
          const badge = btn.querySelector('.choice-badge-status');
          
          feedbackBox.textContent = feedback;
          feedbackBox.classList.remove('hidden');
          
          if (isCorrect) {
            btn.classList.add('selected-correct');
            badge.textContent = '✓ Correct';
            completedSlides.add(currentSlideIndex);
            updateNavigationState();
          } else {
            btn.classList.add('selected-incorrect');
            badge.textContent = '✗ Incorrect';
            // Wait 1.5s then let them try again
            setTimeout(() => {
              choiceButtons.forEach(b => {
                b.disabled = false;
                b.classList.remove('selected-incorrect');
                const bFeedback = b.querySelector('.choice-feedback-text');
                const bBadge = b.querySelector('.choice-badge-status');
                bFeedback.classList.add('hidden');
                bBadge.textContent = '';
              });
            }, 1800);
          }
        };
      });
    }

    // 3. SIMULATION
    else if (type === 'simulation') {
      const dbSlide = activeLesson.slides[idx];
      const slideDomIndex = currentSlideIndex;
      
      const canvas = slideContainer.querySelector('.sim-canvas');
      const buyBtn = slideContainer.querySelector('.btn-buy');
      const sellBtn = slideContainer.querySelector('.btn-sell');
      const priceText = slideContainer.querySelector(`.sim-price-val`);
      const changeText = slideContainer.querySelector(`.sim-price-change`);
      
      const balText = slideContainer.querySelector(`#sim-balance-${slideDomIndex + 1}`);
      const sharesText = slideContainer.querySelector(`#sim-shares-${slideDomIndex + 1}`);
      const equityText = slideContainer.querySelector(`#sim-equity-${slideDomIndex + 1}`);
      const pnlText = slideContainer.querySelector(`#sim-pnl-${slideDomIndex + 1}`);
      const newsText = slideContainer.querySelector(`#sim-news-${slideDomIndex + 1}`);
      const alertText = slideContainer.querySelector(`#sim-alert-${slideDomIndex + 1}`);

      let balance = dbSlide.balance;
      let shares = 0;
      let prices = [dbSlide.initialPrice];
      let currentPrice = dbSlide.initialPrice;
      let simStep = 0;
      let running = true;
      let timer = null;

      const events = dbSlide.events || [
        { price: 2000, news: "Market Opens." },
        { price: 2100, news: "Positive reviews boost confidence." }
      ];

      const drawChart = () => {
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
        
        const w = rect.width;
        const h = rect.height;
        ctx.clearRect(0, 0, w, h);
        
        if (prices.length < 2) return;
        
        const min = Math.min(...prices) * 0.95;
        const max = Math.max(...prices) * 1.05;
        const range = max - min;
        
        const getX = (i) => (i / (prices.length - 1)) * (w - 30) + 15;
        const getY = (price) => h - ((price - min) / range) * (h - 30) - 15;
        
        // Draw grid
        ctx.strokeStyle = document.documentElement.getAttribute('data-theme') === 'light' ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.03)';
        ctx.lineWidth = 1;
        for (let i = 1; i < 4; i++) {
          const gridY = (h / 4) * i;
          ctx.beginPath(); ctx.moveTo(0, gridY); ctx.lineTo(w, gridY); ctx.stroke();
        }
        
        // Draw gradient area
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, 'rgba(16, 185, 129, 0.2)');
        grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.beginPath();
        ctx.moveTo(getX(0), h);
        for (let i = 0; i < prices.length; i++) {
          ctx.lineTo(getX(i), getY(prices[i]));
        }
        ctx.lineTo(getX(prices.length - 1), h);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
        
        // Draw chart line
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(getX(0), getY(prices[0]));
        for (let i = 1; i < prices.length; i++) {
          ctx.lineTo(getX(i), getY(prices[i]));
        }
        ctx.stroke();
        
        // Draw last point dot
        const lastX = getX(prices.length - 1);
        const lastY = getY(prices[prices.length - 1]);
        ctx.fillStyle = '#10b981';
        ctx.beginPath(); ctx.arc(lastX, lastY, 5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(lastX, lastY, 5, 0, Math.PI * 2); ctx.stroke();
      };

      const updateUI = () => {
        const equity = shares * currentPrice;
        const totalValue = balance + equity;
        const profit = totalValue - dbSlide.balance;
        const changePct = ((currentPrice - dbSlide.initialPrice) / dbSlide.initialPrice * 100).toFixed(2);
        
        priceText.textContent = `₹${currentPrice}`;
        changeText.textContent = `${changePct >= 0 ? '+' : ''}${changePct}%`;
        changeText.className = `sim-price-change ${changePct >= 0 ? 'up' : 'down'}`;
        
        balText.textContent = `₹${balance.toLocaleString('en-IN')}`;
        sharesText.textContent = shares;
        equityText.textContent = `₹${equity.toLocaleString('en-IN')}`;
        pnlText.textContent = `₹${profit.toLocaleString('en-IN')} (${(profit / dbSlide.balance * 100).toFixed(1)}%)`;
        pnlText.className = `sim-metric-val ${profit >= 0 ? 'up' : 'down'}`;
        
        // Check target profit
        if (profit >= dbSlide.targetProfit) {
          alertText.textContent = `Target Reached! Target: ₹${dbSlide.targetProfit}. Profit: ₹${profit}. Click CONTINUE above!`;
          alertText.className = 'sim-target-alert success';
          completedSlides.add(slideDomIndex);
          updateNavigationState();
        } else {
          alertText.textContent = `Target: Earn ₹${dbSlide.targetProfit} profit. Current Profit: ₹${profit}`;
          alertText.className = 'sim-target-alert';
        }
        
        buyBtn.disabled = balance < currentPrice;
        sellBtn.disabled = shares <= 0;
      };

      const stepSimulation = () => {
        if (!running) return;
        simStep++;
        
        let nextEvent;
        if (simStep < events.length) {
          nextEvent = events[simStep];
        } else {
          // Keep generating random prices after the scripted events run out
          const lastPrice = prices[prices.length - 1];
          const pct = (Math.random() * 10 - 5) / 100; // -5% to +5%
          const nextPrice = Math.round(lastPrice * (1 + pct));
          const newsArr = [
            "Heavy retail buying triggers volume spike.",
            "Market volatility settles; steady trading.",
            "Slight correction on global cues.",
            "Buying surge seen at support levels."
          ];
          nextEvent = {
            price: nextPrice,
            news: newsArr[Math.floor(Math.random() * newsArr.length)]
          };
        }
        
        currentPrice = nextEvent.price;
        prices.push(currentPrice);
        newsText.textContent = nextEvent.news;
        
        drawChart();
        updateUI();
        
        timer = setTimeout(stepSimulation, 3500);
      };

      // Control binds
      buyBtn.onclick = () => {
        if (balance >= currentPrice) {
          shares++;
          balance -= currentPrice;
          updateUI();
        }
      };
      
      sellBtn.onclick = () => {
        if (shares > 0) {
          balance += shares * currentPrice;
          shares = 0;
          updateUI();
        }
      };

      // Save simulator instance
      window.activeSimulations[slideDomIndex + 1] = {
        stop: () => {
          running = false;
          clearTimeout(timer);
        },
        redraw: () => {
          drawChart();
        }
      };

      // Kick off
      newsText.textContent = events[0].news;
      drawChart();
      updateUI();
      timer = setTimeout(stepSimulation, 3500);
    }

    // 4. DRAG & DROP
    else if (type === 'drag_drop') {
      const slideDomIndex = currentSlideIndex;
      const dragPills = slideContainer.querySelectorAll('.drag-pill');
      const dropTargets = slideContainer.querySelectorAll('.drop-target-area');
      const dbSlide = activeLesson.slides[idx];
      let selectedPill = null;
      let matchedCount = 0;

      // Reset
      dragPills.forEach(p => {
        p.classList.remove('dragging');
        p.style.display = 'inline-flex';
      });
      dropTargets.forEach(t => {
        t.innerHTML = 'Tap / Drop here';
        t.className = 'drop-target-area';
      });

      // Desktop HTML5 dragging
      dragPills.forEach(pill => {
        pill.addEventListener('dragstart', (e) => {
          pill.classList.add('dragging');
          e.dataTransfer.setData('text/plain', pill.id);
        });

        pill.addEventListener('dragend', () => {
          pill.classList.remove('dragging');
        });

        // Mobile touch / click fallback
        pill.addEventListener('click', () => {
          // Toggle selection
          dragPills.forEach(p => p.style.borderColor = '');
          selectedPill = pill;
          pill.style.borderColor = 'var(--secondary)';
        });
      });

      dropTargets.forEach(target => {
        target.addEventListener('dragover', (e) => {
          e.preventDefault();
          target.classList.add('drag-over');
        });

        target.addEventListener('dragleave', () => {
          target.classList.remove('drag-over');
        });

        target.addEventListener('drop', (e) => {
          e.preventDefault();
          target.classList.remove('drag-over');
          const pillId = e.dataTransfer.getData('text/plain');
          const pill = document.getElementById(pillId);
          handleDropAction(pill, target);
        });

        // Mobile click target
        target.addEventListener('click', () => {
          if (selectedPill) {
            handleDropAction(selectedPill, target);
            selectedPill.style.borderColor = '';
            selectedPill = null;
          }
        });
      });

      const handleDropAction = (pill, target) => {
        if (!pill || !target) return;
        const pillMatch = pill.getAttribute('data-match');
        const targetId = target.getAttribute('data-zone-id');

        if (pillMatch === targetId) {
          // Matched!
          target.innerHTML = '';
          target.appendChild(pill);
          target.classList.add('matched');
          
          pill.style.cursor = 'default';
          pill.setAttribute('draggable', 'false');
          
          matchedCount++;
          if (matchedCount === dbSlide.items.length) {
            completedSlides.add(slideDomIndex);
            updateNavigationState();
          }
        } else {
          // Flash red incorrect
          target.style.borderColor = '#ef4444';
          target.style.backgroundColor = 'rgba(239,68,68,0.1)';
          setTimeout(() => {
            target.style.borderColor = '';
            target.style.backgroundColor = '';
          }, 600);
        }
      };
    }

    // 5. CLICK TO REVEAL
    else if (type === 'click_reveal') {
      const slideDomIndex = currentSlideIndex;
      const revealCards = slideContainer.querySelectorAll('.reveal-card');
      const dbSlide = activeLesson.slides[idx];
      let revealedSet = new Set();

      revealCards.forEach(card => {
        card.onclick = () => {
          card.classList.add('flipped');
          const cardIdx = card.getAttribute('data-card-index');
          revealedSet.add(cardIdx);

          if (revealedSet.size === dbSlide.cards.length) {
            completedSlides.add(slideDomIndex);
            updateNavigationState();
          }
        };
      });
    }

    // 6. MATCH THE FOLLOWING
    else if (type === 'match_following') {
      const slideDomIndex = currentSlideIndex;
      const matchBtns = slideContainer.querySelectorAll('.match-item-btn');
      const dbSlide = activeLesson.slides[idx];
      
      let selectedLeft = null;
      let selectedRight = null;
      let matchedPairs = 0;

      matchBtns.forEach(btn => {
        btn.onclick = () => {
          if (btn.classList.contains('matched') || btn.classList.contains('incorrect')) return;

          const isLeft = btn.classList.contains('match-left');
          
          if (isLeft) {
            // Select left
            slideContainer.querySelectorAll('.match-left').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedLeft = btn;
          } else {
            // Select right
            slideContainer.querySelectorAll('.match-right').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedRight = btn;
          }

          // Evaluate pair
          if (selectedLeft && selectedRight) {
            const leftId = selectedLeft.getAttribute('data-id');
            const rightId = selectedRight.getAttribute('data-id');

            // Find matching pair in DB
            const correctPair = dbSlide.pairs.find(p => p.leftId === leftId && p.rightId === rightId);

            if (correctPair) {
              // Correct Match
              selectedLeft.classList.remove('selected');
              selectedRight.classList.remove('selected');
              
              selectedLeft.classList.add('matched');
              selectedRight.classList.add('matched');
              
              selectedLeft = null;
              selectedRight = null;
              matchedPairs++;

              if (matchedPairs === dbSlide.pairs.length) {
                completedSlides.add(slideDomIndex);
                updateNavigationState();
              }
            } else {
              // Incorrect Match
              const l = selectedLeft;
              const r = selectedRight;
              
              l.classList.add('incorrect');
              r.classList.add('incorrect');
              
              selectedLeft = null;
              selectedRight = null;

              setTimeout(() => {
                l.classList.remove('incorrect', 'selected');
                r.classList.remove('incorrect', 'selected');
              }, 800);
            }
          }
        };
      });
    }

    // 7. MCQ
    else if (type === 'mcq') {
      const slideDomIndex = currentSlideIndex;
      const options = slideContainer.querySelectorAll('.mcq-opt');
      const feedbackBox = slideContainer.querySelector('.quiz-feedback-box');
      const feedbackVerdict = feedbackBox.querySelector('.feedback-verdict');
      
      options.forEach(opt => {
        opt.onclick = () => {
          const isCorrect = opt.getAttribute('data-correct') === 'true';
          
          if (isCorrect) {
            opt.classList.add('correct');
            options.forEach(o => o.disabled = true);
            
            feedbackVerdict.textContent = '✓ Correct Answer';
            feedbackVerdict.style.color = 'var(--primary)';
            feedbackBox.classList.remove('hidden');
            
            completedSlides.add(slideDomIndex);
            updateNavigationState();
          } else {
            opt.classList.add('incorrect');
            opt.disabled = true;
          }
        };
      });
    }

    // 8. TRADING CHALLENGE
    else if (type === 'trading_challenge') {
      const slideDomIndex = currentSlideIndex;
      const choices = slideContainer.querySelectorAll('.challenge-choice-btn');
      const outcomeBox = slideContainer.querySelector('.challenge-outcome-box');
      const outcomeTitle = outcomeBox.querySelector('.outcome-title');
      const outcomeDesc = outcomeBox.querySelector('.outcome-desc');

      choices.forEach(btn => {
        btn.onclick = () => {
          choices.forEach(b => b.disabled = true);
          
          const isCorrect = btn.getAttribute('data-correct') === 'true';
          const outcome = btn.getAttribute('data-outcome');
          
          if (isCorrect) {
            btn.classList.add('selected-correct');
            outcomeTitle.textContent = 'Trade Success! 🚀';
            outcomeBox.className = 'challenge-outcome-box success';
          } else {
            btn.classList.add('selected-incorrect');
            outcomeTitle.textContent = 'Trade Loss / Sub-optimal Decision ⚠️';
            outcomeBox.className = 'challenge-outcome-box failed';
          }

          outcomeDesc.innerHTML = outcome;
          outcomeBox.classList.remove('hidden');

          // Add to completed
          completedSlides.add(slideDomIndex);
          updateNavigationState();
        };
      });
    }
  };
  // Resume last viewed card from localStorage on page refresh
  let initialSlideIdx = 0;
  const savedCardIdx = parseInt(localStorage.getItem(`lesson_${activeLesson.id}_card_idx`)) || 0;
  if (savedCardIdx >= 0 && savedCardIdx < totalSlides) {
    initialSlideIdx = savedCardIdx;
    // Pre-complete all slides leading up to the saved index so the user doesn't get blocked
    for (let i = 0; i < initialSlideIdx; i++) {
      completedSlides.add(i);
    }
  }

  showSlide(initialSlideIdx, 'right');

  // Keyboard navigation support: Left Arrow = Back, Right Arrow = Continue
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'ArrowLeft') {
      prevBtn.click();
    } else if (e.key === 'ArrowRight') {
      nextBtn.click();
    }
  });

  // ================= 9. COMPLETE LESSON SUCCESS ENGINE =================
  const quizCorrectCountText = document.getElementById('quiz-correct-count');
  const quizTotalXpText = document.getElementById('quiz-total-xp');
  const completeActionBtn = document.getElementById('complete-action-btn');

  // Success Badges nodes
  const badgeLesson = document.getElementById('badge-success-lesson');
  const badgeCustom = document.getElementById('badge-success-custom');

  const handleLessonCompletion = () => {
    // 1. Calculate XP payouts
    const baseReward = activeLesson.xp;
    const bonusXp = 15; // Complete all interactive slides bonus
    const totalEarnedToday = baseReward + bonusXp;

    // Render stats on success slide
    if (quizCorrectCountText) {
      quizCorrectCountText.textContent = `+${bonusXp} XP (Interactive Bonus)`;
    }
    if (quizTotalXpText) {
      quizTotalXpText.textContent = `+${totalEarnedToday} XP`;
    }

    // 2. Confetti Explosion
    setTimeout(() => {
      triggerConfetti();
    }, 400);

    // 3. Save new values to state
    userXp += totalEarnedToday;
    userLvl = calculateLevel(userXp);

    if (!completedLessons.includes(activeLesson.id)) {
      completedLessons.push(activeLesson.id);
    }

    // Update badges array
    if (!userBadges.includes("lesson_master")) {
      userBadges.push("lesson_master");
    }
    
    // Add specific badge defined in lesson
    if (activeLesson.badgeName) {
      const slug = activeLesson.badgeName.toLowerCase().replace(/ /g, "_");
      if (!userBadges.includes(slug)) {
        userBadges.push(slug);
      }
    }

    // Save states
    localStorage.setItem('xp', userXp);
    localStorage.setItem('completed_lessons', JSON.stringify(completedLessons));
    localStorage.setItem('badges', JSON.stringify(userBadges));
    localStorage.setItem('daily_mission_progress', 100);

    // Update Header and Sidebar counters with new values
    initStatsUI();

    // 5. Trigger Badge Unlocked Animations on success slide
    setTimeout(() => {
      if (badgeLesson) {
        badgeLesson.classList.add('unlocked-anim');
      }
    }, 800);

    setTimeout(() => {
      if (badgeCustom) {
        badgeCustom.classList.add('unlocked-anim');
      }
    }, 1400);

    // 6. Unlock Next Lesson Card Teaser
    setTimeout(() => {
      const teaserCard = document.getElementById('next-lesson-teaser');
      const teaserBadge = document.getElementById('teaser-badge');
      
      if (teaserCard && teaserBadge && completeActionBtn) {
        teaserCard.classList.remove('locked');
        
        if (nextLesson) {
          teaserBadge.textContent = '✓ Unlocked';
          teaserBadge.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
          teaserBadge.style.color = 'var(--primary)';
          teaserBadge.style.borderColor = 'rgba(16, 185, 129, 0.2)';
        }
        completeActionBtn.disabled = false;
      }
    }, 2200);

    generateSidebarRoadmap();
  };

  // Teaser Button redirects back to Student Dashboard
  if (completeActionBtn) {
    completeActionBtn.addEventListener('click', () => {
      window.location.href = 'dashboard.html';
    });
  }

  // ================= 9.5. AI MENTOR DRAWER LOGIC =================
  const aiMentorContainer = document.getElementById('ai-mentor-container');
  const aiMentorLauncher = document.getElementById('ai-mentor-launcher');
  const aiChatDrawer = document.getElementById('ai-chat-drawer');
  const aiChatClose = document.getElementById('ai-chat-close');
  const aiChatMessages = document.getElementById('ai-chat-messages');
  const aiChatForm = document.getElementById('ai-chat-form');
  const aiChatInput = document.getElementById('ai-chat-input');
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
      return `📊 **What is a Stock?**\n\nA stock represents fractional ownership in a business. \n\n*Example:* If a company like **Reliance Industries** divides its ownership into 10 Lakh shares and you buy 1,00,000 shares, you own 10% of Reliance! As the company makes profits and expands, your share value grows, and you may receive cash payouts called **dividends**.`;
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


  // ================= 10. UTILITIES (CONFETTI) =================
  function triggerConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;

    const colors = ['#10b981', '#34d399', '#8b5cf6', '#a78bfa', '#f59e0b', '#ec4899'];
    for (let i = 0; i < 70; i++) {
      const piece = document.createElement('div');
      piece.classList.add('confetti-piece');
      
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = `${Math.random() * 8 + 6}px`;
      piece.style.height = `${Math.random() * 12 + 8}px`;
      piece.style.animationDelay = `${Math.random() * 0.4}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      
      container.appendChild(piece);
      
      setTimeout(() => {
        piece.remove();
      }, 3000);
    }
  }

});
