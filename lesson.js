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
  let userXp = Number(localStorage.getItem('xp') ?? 0) || 0;
  let userStreak = Number(localStorage.getItem('streak') ?? 0) || 0;
  
  let userBadges = [];
  try {
    userBadges = JSON.parse(localStorage.getItem('badges')) || [];
  } catch(e) {
    userBadges = [];
  }

  let completedLessons = [];
  try {
    completedLessons = JSON.parse(localStorage.getItem('completed_lessons')) || [];
  } catch(e) {
    completedLessons = [];
  }

  const calculateLevel = (xp) => Math.floor(xp / 1000) + 1;
  let userLvl = calculateLevel(userXp);

  // Assessment tracking state across all interactive questions
  window.assessmentAnswers = {
    mcq: null,
    calc: null,
    candlestick: null,
    company: null,
    trading: null
  };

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
  
  // Never silently fall back to a different lesson for a missing ID.
  const activeLesson = LESSONS_DB.find(l => l.id === activeLessonId);
  if (!activeLesson) { window.location.replace('dashboard.html'); return; }
  const firstCourse = (window.COURSES_DB || []).find(c => c.id === 'stock_fundamentals');
  const courseSequence = firstCourse ? firstCourse.modules.flatMap((module, moduleIndex) =>
    module.lessons.map((lesson, lessonIndex) => ({
      ...lesson, moduleId: module.id, moduleTitle: module.title, moduleIndex, lessonIndex
    }))) : [];
  const courseLessonIndex = courseSequence.findIndex(l => l.id === activeLessonId);
  const globalLessonIdx = LESSONS_DB.findIndex(l => l.id === activeLesson.id);
  const displayLessonIndex = courseLessonIndex >= 0 ? courseLessonIndex : globalLessonIdx;
  const displayLessonTotal = courseLessonIndex >= 0 ? courseSequence.length : LESSONS_DB.length;
  const nextCourseEntry = courseSequence[courseLessonIndex + 1] || null;
  // At a module boundary, the learner must pass that module's assessment first.
  const nextLesson = courseLessonIndex >= 0
    ? (nextCourseEntry && nextCourseEntry.moduleId === courseSequence[courseLessonIndex].moduleId
      ? nextCourseEntry : null)
    : (LESSONS_DB[globalLessonIdx + 1] || null);
  const completedModules = (() => {
    try { return JSON.parse(localStorage.getItem('completed_assessments')) || []; }
    catch (_) { return []; }
  })();
  if (courseLessonIndex >= 0) {
    const entry = courseSequence[courseLessonIndex];
    const previousModule = firstCourse.modules[entry.moduleIndex - 1];
    const previousLesson = firstCourse.modules[entry.moduleIndex].lessons[entry.lessonIndex - 1];
    const moduleReady = !previousModule || completedModules.includes(previousModule.id);
    const lessonReady = !previousLesson || completedLessons.includes(previousLesson.id);
    if ((!moduleReady || !lessonReady) && !completedLessons.includes(activeLessonId)) {
      window.location.replace('dashboard.html');
      return;
    }
  }

  // Set breadcrumbs & meta headers
  document.title = `Lesson: ${activeLesson.title} - TradeXP Academy`;
  
  const breadcrumbModule = document.getElementById('breadcrumb-module-name');
  const breadcrumbLesson = document.getElementById('breadcrumb-lesson-name');
  const badgeDifficulty = document.getElementById('badge-difficulty');
  const badgeXp = document.getElementById('badge-xp-reward');
  const badgeTime = document.getElementById('badge-time-est');
  const sideWidgetModuleTitle = document.getElementById('sidebar-widget-module-title');

  if (breadcrumbModule) breadcrumbModule.textContent = courseLessonIndex >= 0 ? courseSequence[courseLessonIndex].moduleTitle : activeLesson.module;
  if (breadcrumbLesson) breadcrumbLesson.textContent = `Lesson ${displayLessonIndex + 1} of ${displayLessonTotal}: ${activeLesson.title}`;
  if (badgeDifficulty) {
    badgeDifficulty.textContent = activeLesson.difficulty;
    badgeDifficulty.className = 'meta-badge';
    if (activeLesson.difficulty === 'Beginner') badgeDifficulty.classList.add('diff-beginner');
    else if (activeLesson.difficulty === 'Intermediate') badgeDifficulty.classList.add('diff-intermediate');
    else if (activeLesson.difficulty === 'Advanced') badgeDifficulty.classList.add('diff-advanced');
  }
  if (badgeXp) badgeXp.textContent = `+${activeLesson.xp} XP Reward`;
  if (badgeTime) badgeTime.textContent = `⏱️ ${activeLesson.timeEst}`;
  if (sideWidgetModuleTitle) sideWidgetModuleTitle.textContent = courseLessonIndex >= 0 ? courseSequence[courseLessonIndex].moduleTitle : activeLesson.module;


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

    // 8. ASSESSMENT: NUMERICAL FINANCIAL CALCULATION SLIDE
    const calcProgress = getProgressPercent(slideIdx);
    slideIdx++;
    slidesHtml += `
      <div class="stepper-slide" data-progress="${calcProgress}" data-type="numerical_calc" data-slide-index="${slideIdx - 1}">
        <div class="slide-content-layout">
          <div class="slide-header">
            <span class="slide-step-badge">Assessment &bull; Numerical Problem</span>
            <h2>Financial Calculation Challenge</h2>
          </div>
          <div class="slide-body">
            <div class="calc-card-container">
              <span class="calc-formula-badge">📐 Formula: Investment = Shares × Share Price | Ownership = (Shares / Total Shares) × 100</span>
              <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 8px;">Valuation &amp; Fractional Sizing</h4>
              <p class="story-paragraph" style="margin-bottom: 16px;">
                Rahul's enterprise issued 10,000 equity shares priced at ₹100 each. You invest ₹25,000 into the business. What is your total fractional ownership slice?
              </p>
              <div class="calc-quick-chips">
                <button type="button" class="calc-chip-btn" data-correct="false" data-val="1.0%">1.0% (100 shares)</button>
                <button type="button" class="calc-chip-btn" data-correct="true" data-val="2.5%">2.5% (250 shares)</button>
                <button type="button" class="calc-chip-btn" data-correct="false" data-val="5.0%">5.0% (500 shares)</button>
                <button type="button" class="calc-chip-btn" data-correct="false" data-val="10.0%">10.0% (1,000 shares)</button>
              </div>
              <div class="quiz-feedback-box hidden" style="margin-top: 16px;">
                <p class="feedback-verdict"></p>
                <p class="feedback-explanation">Shares bought = ₹25,000 / ₹100 = 250 shares. Ownership percentage = (250 / 10,000) × 100 = 2.5% fractional equity.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // 9. ASSESSMENT: CANDLESTICK PATTERN IDENTIFICATION SLIDE
    const candleProgress = getProgressPercent(slideIdx);
    slideIdx++;
    slidesHtml += `
      <div class="stepper-slide" data-progress="${candleProgress}" data-type="candlestick_id" data-slide-index="${slideIdx - 1}">
        <div class="slide-content-layout">
          <div class="slide-header">
            <span class="slide-step-badge">Assessment &bull; Pattern Recognition</span>
            <h2>Candlestick Identification</h2>
          </div>
          <div class="slide-body">
            <div class="candlestick-challenge-box">
              <span class="candle-meta-pill">Daily Chart Formation</span>
              <p class="story-paragraph" style="margin-bottom: 10px;">
                Observe this single candlestick formed right at the support floor following a multi-day selloff. Identify the pattern:
              </p>
              
              <div class="candlestick-preview-card">
                <svg width="220" height="150" viewBox="0 0 220 150">
                  <line x1="20" y1="130" x2="200" y2="130" stroke="rgba(18, 191, 165, 0.4)" stroke-dasharray="4,4" stroke-width="1.5" />
                  <text x="25" y="142" fill="#12BFA5" font-size="9" font-weight="700">Support Floor ₹2,400</text>
                  
                  <line x1="50" y1="40" x2="50" y2="75" stroke="#FF6B87" stroke-width="1.5" />
                  <rect x="44" y="48" width="12" height="20" fill="#FF6B87" rx="2" />
                  
                  <line x1="80" y1="55" x2="80" y2="95" stroke="#FF6B87" stroke-width="1.5" />
                  <rect x="74" y="65" width="12" height="22" fill="#FF6B87" rx="2" />

                  <!-- Bullish Hammer -->
                  <line x1="125" y1="65" x2="125" y2="128" stroke="#12BFA5" stroke-width="2.5" />
                  <line x1="125" y1="58" x2="125" y2="65" stroke="#12BFA5" stroke-width="1.5" />
                  <rect x="116" y="65" width="18" height="18" fill="#12BFA5" rx="3" stroke="#fff" stroke-width="1" />
                  <text x="142" y="78" fill="#12BFA5" font-size="10" font-weight="700">Reversal Candle</text>
                </svg>
              </div>

              <div class="candle-options-grid">
                <button type="button" class="candle-opt-btn" data-correct="true" data-name="Bullish Hammer">
                  <strong>Bullish Hammer</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">Long lower shadow rejects lower prices</span>
                </button>
                <button type="button" class="candle-opt-btn" data-correct="false" data-name="Bearish Shooting Star">
                  <strong>Bearish Shooting Star</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">Long upper wick at resistance</span>
                </button>
                <button type="button" class="candle-opt-btn" data-correct="false" data-name="Neutral Doji">
                  <strong>Neutral Doji</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">Open equals Close, no body</span>
                </button>
                <button type="button" class="candle-opt-btn" data-correct="false" data-name="Bearish Marubozu">
                  <strong>Bearish Marubozu</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">Solid red candle with zero wicks</span>
                </button>
              </div>
              <div class="quiz-feedback-box hidden" style="margin-top: 14px;">
                <p class="feedback-verdict"></p>
                <p class="feedback-explanation">A Hammer features a lower shadow at least twice the length of the body, indicating buyers aggressively rejected lower prices at the support zone.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // 10. ASSESSMENT: COMPANY COMPARISON EXERCISE
    const compProgress = getProgressPercent(slideIdx);
    slideIdx++;
    slidesHtml += `
      <div class="stepper-slide" data-progress="${compProgress}" data-type="company_comparison" data-slide-index="${slideIdx - 1}">
        <div class="slide-content-layout">
          <div class="slide-header">
            <span class="slide-step-badge">Assessment &bull; Company Analysis</span>
            <h2>Financial Moat Comparison</h2>
          </div>
          <div class="slide-body">
            <div class="company-compare-box">
              <p class="story-paragraph" style="margin-bottom: 12px;">
                An institutional investor is seeking a business with durable profitability, high return on equity, and low balance sheet leverage. Select the fundamentally superior company:
              </p>

              <div class="companies-duo-grid">
                <div class="company-compare-card" data-winner="true" data-name="Tata Consultancy Services">
                  <div class="company-card-top">
                    <div class="company-logo-avatar" style="background: linear-gradient(135deg, #6956F5, #12BFA5);">TCS</div>
                    <div>
                      <h4 style="margin: 0; font-size: 0.95rem;">Tata Consultancy Services</h4>
                      <span style="font-size: 0.72rem; color: var(--text-muted);">IT Services &bull; Mega Cap</span>
                    </div>
                  </div>
                  <div class="company-metric-row">
                    <span class="company-metric-lbl">Operating Margin</span>
                    <span class="company-metric-val" style="color: var(--primary); font-weight: 700;">24.5%</span>
                  </div>
                  <div class="company-metric-row">
                    <span class="company-metric-lbl">Return on Equity (ROE)</span>
                    <span class="company-metric-val" style="color: var(--primary); font-weight: 700;">48.2%</span>
                  </div>
                  <div class="company-metric-row">
                    <span class="company-metric-lbl">Debt-to-Equity</span>
                    <span class="company-metric-val" style="color: var(--accent); font-weight: 700;">0.00 (Zero Debt)</span>
                  </div>
                  <div class="company-metric-row">
                    <span class="company-metric-lbl">Free Cash Flow</span>
                    <span class="company-metric-val" style="font-weight: 700;">₹42,000 Cr</span>
                  </div>
                </div>

                <div class="company-compare-card" data-winner="false" data-name="Tech Infra Global">
                  <div class="company-card-top">
                    <div class="company-logo-avatar" style="background: linear-gradient(135deg, #FF6B87, #FFC24A);">TIG</div>
                    <div>
                      <h4 style="margin: 0; font-size: 0.95rem;">Tech Infra Global</h4>
                      <span style="font-size: 0.72rem; color: var(--text-muted);">IT Infra &bull; Mid Cap</span>
                    </div>
                  </div>
                  <div class="company-metric-row">
                    <span class="company-metric-lbl">Operating Margin</span>
                    <span class="company-metric-val" style="color: var(--coral); font-weight: 700;">7.8%</span>
                  </div>
                  <div class="company-metric-row">
                    <span class="company-metric-lbl">Return on Equity (ROE)</span>
                    <span class="company-metric-val" style="color: var(--coral); font-weight: 700;">11.2%</span>
                  </div>
                  <div class="company-metric-row">
                    <span class="company-metric-lbl">Debt-to-Equity</span>
                    <span class="company-metric-val" style="color: var(--coral); font-weight: 700;">2.40 (High Debt)</span>
                  </div>
                  <div class="company-metric-row">
                    <span class="company-metric-lbl">Free Cash Flow</span>
                    <span class="company-metric-val" style="font-weight: 700;">-₹450 Cr</span>
                  </div>
                </div>
              </div>

              <div class="quiz-feedback-box hidden" style="margin-top: 14px;">
                <p class="feedback-verdict"></p>
                <p class="feedback-explanation">TCS maintains an industry-leading 48.2% ROE and zero debt, generating pristine free cash flows that protect it during rate hikes.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // 11. SUMMARY TAKEAWAYS SLIDE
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

    // 12. SUCCESS ASSESSMENT RESULTS DASHBOARD SLIDE
    const successProgress = getProgressPercent(slideIdx);
    
    slidesHtml += `
      <div class="stepper-slide" data-progress="${successProgress}" data-type="success" data-slide-index="${slideIdx - 1}">
        <div class="slide-content-layout text-center" id="assessment-dashboard-container">
          <!-- Populated dynamically by handleLessonCompletion -->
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

    const courseEntry = courseSequence[courseLessonIndex];
    const moduleLessons = courseEntry
      ? firstCourse.modules[courseEntry.moduleIndex].lessons
      : LESSONS_DB.filter(l => l.module === activeLesson.module);
    const isLessonUnlocked = (lessonId) => {
      const courseIdx = courseSequence.findIndex(l => l.id === lessonId);
      if (courseIdx >= 0) {
        const candidate = courseSequence[courseIdx];
        const previousModule = firstCourse.modules[candidate.moduleIndex - 1];
        const previousLesson = firstCourse.modules[candidate.moduleIndex].lessons[candidate.lessonIndex - 1];
        return (!previousModule || completedModules.includes(previousModule.id)) &&
          (!previousLesson || completedLessons.includes(previousLesson.id));
      }
      const idx = LESSONS_DB.findIndex(l => l.id === lessonId);
      return idx === 0 || (idx > 0 && completedLessons.includes(LESSONS_DB[idx - 1].id));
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
      const roadmapIdx = courseSequence.findIndex(l => l.id === lesson.id);
      const globalIdx = roadmapIdx >= 0 ? roadmapIdx + 1 : LESSONS_DB.findIndex(l => l.id === lesson.id) + 1;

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
    updateLessonStagesTracker(currentSlideIndex);
  };

  const updateLessonStagesTracker = (slideIdx) => {
    const slide = slides[slideIdx];
    if (!slide) return;
    const type = slide.getAttribute('data-type');
    
    let currentStage = 1;
    if (type === 'story') {
      currentStage = 1; // 1. Learn
    } else if (['scenario', 'drag_drop', 'click_reveal', 'match_following'].includes(type)) {
      currentStage = 2; // 2. Understand
    } else if (type === 'simulation') {
      currentStage = 3; // 3. Practice
    } else if (['mcq', 'numerical_calc', 'candlestick_id', 'company_comparison', 'trading_challenge'].includes(type)) {
      currentStage = 4; // 4. Assessment
    } else if (['summary', 'success'].includes(type)) {
      currentStage = 5; // 5. Feedback
    }

    const stages = [
      { id: 'stage-pill-learn', line: 'stage-line-1' },
      { id: 'stage-pill-understand', line: 'stage-line-2' },
      { id: 'stage-pill-practice', line: 'stage-line-3' },
      { id: 'stage-pill-assessment', line: 'stage-line-4' },
      { id: 'stage-pill-feedback', line: null }
    ];

    stages.forEach((st, sIdx) => {
      const pill = document.getElementById(st.id);
      const line = st.line ? document.getElementById(st.line) : null;
      const stageNum = sIdx + 1;

      if (pill) {
        pill.classList.remove('active', 'completed');
        if (stageNum === currentStage) {
          pill.classList.add('active');
        } else if (stageNum < currentStage) {
          pill.classList.add('completed');
        }
      }

      if (line) {
        line.classList.remove('passed');
        if (stageNum < currentStage) {
          line.classList.add('passed');
        }
      }
    });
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

    // 7. ASSESSMENT: MCQ
    else if (type === 'mcq') {
      const slideDomIndex = currentSlideIndex;
      const options = slideContainer.querySelectorAll('.mcq-opt');
      const feedbackBox = slideContainer.querySelector('.quiz-feedback-box');
      const feedbackVerdict = feedbackBox ? feedbackBox.querySelector('.feedback-verdict') : null;
      
      options.forEach(opt => {
        opt.onclick = () => {
          options.forEach(o => o.disabled = true);
          const isCorrect = opt.getAttribute('data-correct') === 'true';
          const text = opt.querySelector('.opt-text') ? opt.querySelector('.opt-text').textContent.trim() : opt.textContent.trim();
          
          window.assessmentAnswers.mcq = {
            title: "Concept Knowledge Check",
            userAnswer: text,
            correctAnswer: (slideContainer.querySelector('.mcq-opt[data-correct="true"]') || {}).textContent || text,
            isCorrect: isCorrect,
            explanation: feedbackBox ? feedbackBox.querySelector('.feedback-explanation').textContent : "Public equity listings allow companies to raise expansion capital from millions of investors."
          };

          if (isCorrect) {
            opt.classList.add('correct');
            if (feedbackVerdict) {
              feedbackVerdict.textContent = '✓ Correct Answer';
              feedbackVerdict.style.color = 'var(--primary)';
            }
          } else {
            opt.classList.add('incorrect');
            if (feedbackVerdict) {
              feedbackVerdict.textContent = '✗ Incorrect Choice';
              feedbackVerdict.style.color = 'var(--coral)';
            }
          }
          if (feedbackBox) feedbackBox.classList.remove('hidden');
          completedSlides.add(slideDomIndex);
          updateNavigationState();
        };
      });
    }

    // 8. ASSESSMENT: NUMERICAL FINANCIAL CALCULATION
    else if (type === 'numerical_calc') {
      const slideDomIndex = currentSlideIndex;
      const chips = slideContainer.querySelectorAll('.calc-chip-btn');
      const feedbackBox = slideContainer.querySelector('.quiz-feedback-box');
      const feedbackVerdict = feedbackBox ? feedbackBox.querySelector('.feedback-verdict') : null;

      chips.forEach(chip => {
        chip.onclick = () => {
          chips.forEach(c => c.disabled = true);
          const isCorrect = chip.getAttribute('data-correct') === 'true';
          const val = chip.getAttribute('data-val');
          
          window.assessmentAnswers.calc = {
            title: "Valuation & Fractional Ownership Sizing",
            userAnswer: val,
            correctAnswer: "2.5% (250 shares)",
            isCorrect: isCorrect,
            explanation: "Shares = ₹25,000 / ₹100 = 250 shares. Equity slice = (250 / 10,000) × 100 = 2.5% ownership."
          };

          if (isCorrect) {
            chip.style.background = 'rgba(18, 191, 165, 0.2)';
            chip.style.borderColor = 'var(--primary)';
            chip.style.color = 'var(--primary)';
            if (feedbackVerdict) {
              feedbackVerdict.textContent = '✓ Correct Calculation!';
              feedbackVerdict.style.color = 'var(--primary)';
            }
          } else {
            chip.style.background = 'rgba(255, 107, 135, 0.2)';
            chip.style.borderColor = 'var(--coral)';
            chip.style.color = 'var(--coral)';
            if (feedbackVerdict) {
              feedbackVerdict.textContent = '✗ Sub-optimal Calculation';
              feedbackVerdict.style.color = 'var(--coral)';
            }
          }
          if (feedbackBox) feedbackBox.classList.remove('hidden');
          completedSlides.add(slideDomIndex);
          updateNavigationState();
        };
      });
    }

    // 9. ASSESSMENT: CANDLESTICK PATTERN IDENTIFICATION
    else if (type === 'candlestick_id') {
      const slideDomIndex = currentSlideIndex;
      const buttons = slideContainer.querySelectorAll('.candle-opt-btn');
      const feedbackBox = slideContainer.querySelector('.quiz-feedback-box');
      const feedbackVerdict = feedbackBox ? feedbackBox.querySelector('.feedback-verdict') : null;

      buttons.forEach(btn => {
        btn.onclick = () => {
          buttons.forEach(b => b.disabled = true);
          const isCorrect = btn.getAttribute('data-correct') === 'true';
          const name = btn.getAttribute('data-name');

          window.assessmentAnswers.candlestick = {
            title: "Candlestick Pattern Recognition",
            userAnswer: name,
            correctAnswer: "Bullish Hammer",
            isCorrect: isCorrect,
            explanation: "A Hammer features a long lower shadow at support, indicating aggressive buyer absorption of the selloff."
          };

          if (isCorrect) {
            btn.classList.add('correct');
            if (feedbackVerdict) {
              feedbackVerdict.textContent = '✓ Bullseye! Pattern Identified.';
              feedbackVerdict.style.color = 'var(--primary)';
            }
          } else {
            btn.classList.add('incorrect');
            if (feedbackVerdict) {
              feedbackVerdict.textContent = '✗ Incorrect Pattern Identification';
              feedbackVerdict.style.color = 'var(--coral)';
            }
          }
          if (feedbackBox) feedbackBox.classList.remove('hidden');
          completedSlides.add(slideDomIndex);
          updateNavigationState();
        };
      });
    }

    // 10. ASSESSMENT: COMPANY COMPARISON EXERCISE
    else if (type === 'company_comparison') {
      const slideDomIndex = currentSlideIndex;
      const cards = slideContainer.querySelectorAll('.company-compare-card');
      const feedbackBox = slideContainer.querySelector('.quiz-feedback-box');
      const feedbackVerdict = feedbackBox ? feedbackBox.querySelector('.feedback-verdict') : null;

      cards.forEach(card => {
        card.onclick = () => {
          cards.forEach(c => c.classList.add('locked-choice'));
          const isWinner = card.getAttribute('data-winner') === 'true';
          const name = card.getAttribute('data-name');

          window.assessmentAnswers.company = {
            title: "Balance Sheet & Moat Comparison",
            userAnswer: name,
            correctAnswer: "Tata Consultancy Services",
            isCorrect: isWinner,
            explanation: "TCS has an industry-leading 48.2% ROE and zero debt, generating high free cash flow."
          };

          if (isWinner) {
            card.classList.add('selected-winner');
            if (feedbackVerdict) {
              feedbackVerdict.textContent = '✓ Institutional Choice! Superior Moat.';
              feedbackVerdict.style.color = 'var(--primary)';
            }
          } else {
            card.classList.add('selected-wrong');
            if (feedbackVerdict) {
              feedbackVerdict.textContent = '✗ Higher Financial Risk';
              feedbackVerdict.style.color = 'var(--coral)';
            }
          }
          if (feedbackBox) feedbackBox.classList.remove('hidden');
          completedSlides.add(slideDomIndex);
          updateNavigationState();
        };
      });
    }

    // 11. ASSESSMENT: TRADING CHALLENGE
    else if (type === 'trading_challenge') {
      const slideDomIndex = currentSlideIndex;
      const choices = slideContainer.querySelectorAll('.challenge-choice-btn');
      const outcomeBox = slideContainer.querySelector('.challenge-outcome-box');
      const outcomeTitle = outcomeBox ? outcomeBox.querySelector('.outcome-title') : null;
      const outcomeDesc = outcomeBox ? outcomeBox.querySelector('.outcome-desc') : null;

      choices.forEach(btn => {
        btn.onclick = () => {
          choices.forEach(b => b.disabled = true);
          const isCorrect = btn.getAttribute('data-correct') === 'true';
          const outcome = btn.getAttribute('data-outcome');

          window.assessmentAnswers.trading = {
            title: "Live Market Execution Challenge",
            userAnswer: btn.textContent.trim(),
            correctAnswer: "Optimal Risk-Adjusted Decision",
            isCorrect: isCorrect,
            explanation: outcome
          };

          if (isCorrect) {
            btn.classList.add('selected-correct');
            if (outcomeTitle) outcomeTitle.textContent = 'Trade Success! 🚀';
            if (outcomeBox) outcomeBox.className = 'challenge-outcome-box success';
          } else {
            btn.classList.add('selected-incorrect');
            if (outcomeTitle) outcomeTitle.textContent = 'Trade Loss / Sub-optimal Decision ⚠️';
            if (outcomeBox) outcomeBox.className = 'challenge-outcome-box failed';
          }

          if (outcomeDesc) outcomeDesc.innerHTML = outcome;
          if (outcomeBox) outcomeBox.classList.remove('hidden');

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
    // Pre-complete all slides leading up to the saved index so user doesn't get blocked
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

  // ================= 9. COMPLETE LESSON ASSESSMENT ENGINE =================
  const handleLessonCompletion = () => {
    const dashboardContainer = document.getElementById('assessment-dashboard-container');
    if (!dashboardContainer) return;

    // 1. Gather all answered assessment questions
    const answersList = Object.values(window.assessmentAnswers).filter(Boolean);
    const totalQ = 5; // Standard 5 assessment questions
    const correctQ = answersList.filter(a => a.isCorrect).length;
    const scorePercent = Math.round((correctQ / totalQ) * 100);
    const isPassed = scorePercent >= 80;

    // 2. Anti-grind XP Protection
    let completedAssessments = [];
    try {
      completedAssessments = JSON.parse(localStorage.getItem('completed_assessments')) || [];
    } catch(e) {
      completedAssessments = [];
    }

    const alreadyPassed = completedAssessments.includes(activeLesson.id);
    let earnedXp = 0;

    if (isPassed) {
      if (!alreadyPassed) {
        earnedXp = activeLesson.xp;
        completedAssessments.push(activeLesson.id);
        localStorage.setItem('completed_assessments', JSON.stringify(completedAssessments));
      } else {
        earnedXp = 0; // Retakes are free practice without repeatable XP.
      }

      userXp += earnedXp;
      userLvl = calculateLevel(userXp);

      if (!completedLessons.includes(activeLesson.id)) {
        completedLessons.push(activeLesson.id);
      }

      if (!userBadges.includes("lesson_master")) {
        userBadges.push("lesson_master");
      }
      if (activeLesson.badgeName) {
        const slug = activeLesson.badgeName.toLowerCase().replace(/ /g, "_");
        if (!userBadges.includes(slug)) userBadges.push(slug);
      }

      localStorage.setItem('xp', userXp);
      localStorage.setItem('completed_lessons', JSON.stringify(completedLessons));
      localStorage.setItem('badges', JSON.stringify(userBadges));
      window.TradeXPProgress?.recordLesson?.(activeLesson.id);
      localStorage.setItem('daily_mission_progress', 100);

      initStatsUI();

      // Trigger Confetti Celebration
      setTimeout(() => { triggerConfetti(); }, 400);
    }

    // 3. Build Teaser Markup
    let teaserMarkup = '';
    const moduleAssessmentMap = {};
    if (courseLessonIndex >= 0) {
      firstCourse.modules.forEach((mod, idx) => {
        const last = mod.lessons[mod.lessons.length - 1];
        moduleAssessmentMap[last.id] = { id: mod.id, title: `Module ${idx + 1} Assessment: ${mod.title}` };
      });
    }
    const endAssessment = moduleAssessmentMap[activeLesson.id];

    if (isPassed) {
      if (endAssessment) {
        teaserMarkup = `
          <div class="next-lesson-teaser-card glass-panel unlocked-anim" style="margin-top: 24px; border: 2px solid #FFC24A; background: rgba(255, 194, 74, 0.08);">
            <div class="teaser-header">
              <span class="teaser-locked-badge" style="background: rgba(255, 194, 74, 0.2); color: #FFC24A; border-color: rgba(255, 194, 74, 0.4);">🎯 Module Milestone Reached</span>
              <span class="teaser-meta" style="color: #FFC24A; font-weight: 800;">+150 XP</span>
            </div>
            <h3 class="teaser-title" style="color: #FFFFFF;">${endAssessment.title}</h3>
            <p class="teaser-desc">Test your real-world skills with 5 MCQs, 1 numerical challenge, and 1 visual chart interpretation. Score 80% to unlock the next module!</p>
            <a href="assessment.html?module=${endAssessment.id}" class="btn btn-primary" style="width: 100%; margin-top: 10px; background: linear-gradient(135deg, #FFC24A, #12BFA5); color: #111C44; font-weight: 800; text-decoration: none; display: flex; align-items: center; justify-content: center; gap: 8px;">
              <span>Take Smart Assessment Now ➔</span>
            </a>
            ${nextLesson ? `<button class="btn btn-secondary" id="btn-proceed-next" style="width: 100%; margin-top: 8px;">Or Continue to Next Lesson (${nextLesson.title})</button>` : ''}
          </div>
        `;
      } else if (nextLesson) {
        teaserMarkup = `
          <div class="next-lesson-teaser-card glass-panel unlocked-anim" style="margin-top: 24px; border-color: var(--primary);">
            <div class="teaser-header">
              <span class="teaser-locked-badge" style="background: rgba(18, 191, 165, 0.15); color: var(--primary); border-color: rgba(18, 191, 165, 0.3);">✓ Next Lesson Unlocked</span>
              <span class="teaser-meta">+${nextLesson.xp} XP</span>
            </div>
            <h3 class="teaser-title">${nextLesson.title}</h3>
            <p class="teaser-desc">Advance your financial mastery in the ${nextLesson.module} module.</p>
            <button class="btn btn-primary" id="btn-proceed-next" style="width: 100%; margin-top: 10px;">Proceed to Next Lesson ➔</button>
          </div>
        `;
      } else {
        teaserMarkup = `
          <div class="next-lesson-teaser-card glass-panel unlocked-anim" style="margin-top: 24px; border-color: var(--primary);">
            <div class="teaser-header">
              <span class="teaser-locked-badge" style="background: rgba(18, 191, 165, 0.15); color: var(--primary);">🏆 Full Course Mastered</span>
            </div>
            <h3 class="teaser-title">Congratulations! All Lessons Complete 🎉</h3>
            <p class="teaser-desc">You've unlocked the entire curriculum and can execute trades in the sandbox simulator.</p>
            <button class="btn btn-primary" id="btn-return-dash" style="width: 100%; margin-top: 10px;">Return to Student Dashboard</button>
          </div>
        `;
      }
    } else {
      teaserMarkup = `
        <div class="results-actions-bar">
          <button type="button" class="btn-retry-assessment" id="retry-assessment-btn">
            🔄 Retry Assessment (Need 80% to Pass)
          </button>
          <button type="button" class="btn btn-secondary" id="btn-return-dash" style="flex: 1;">
            Return to Dashboard
          </button>
        </div>
      `;
    }

    // 4. Render Dynamic Assessment Results Dashboard HTML
    dashboardContainer.innerHTML = `
      <div class="assessment-dashboard">
        <!-- Hero Score Card -->
        <div class="score-hero-card ${isPassed ? 'passed' : 'failed'}">
          <div class="status-callout-pill ${isPassed ? 'passed' : 'failed'}">
            ${isPassed ? '🎉 Assessment Passed &bull; Mastery Certified' : '⚠️ Assessment Incomplete &bull; 80% Required to Pass'}
          </div>

          <!-- Circular Score Dial -->
          <div class="score-dial-outer">
            <svg class="score-dial-svg" viewBox="0 0 120 120">
              <circle class="score-dial-track" cx="60" cy="60" r="50"></circle>
              <circle class="score-dial-bar ${isPassed ? 'passed' : 'failed'}" cx="60" cy="60" r="50" 
                      style="stroke-dasharray: 314; stroke-dashoffset: ${314 - (314 * scorePercent / 100)};"></circle>
            </svg>
            <div class="score-dial-center">
              <span class="score-dial-percent" style="color: ${isPassed ? 'var(--primary)' : 'var(--coral)'};">${scorePercent}%</span>
              <span class="score-dial-label">${isPassed ? 'Mastery' : 'Need 80%'}</span>
            </div>
          </div>

          <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 6px;">
            ${isPassed ? 'Outstanding Financial Literacy!' : 'Review &amp; Retry Needed'}
          </h2>
          <p style="color: var(--text-muted); font-size: 0.88rem; max-width: 520px; margin: 0 auto;">
            ${isPassed 
              ? `You answered ${correctQ} of ${totalQ} questions correctly, unlocking the certification threshold for <strong>${activeLesson.title}</strong>.` 
              : `TradeXP requires at least 80% accuracy to certify lesson completion. You scored ${scorePercent}% (${correctQ}/${totalQ} correct). Review your mistakes below and retry.`
            }
          </p>

          <!-- 3 Stats Pills -->
          <div class="results-stats-row">
            <div class="stat-metric-card">
              <span class="stat-lbl">Questions Passed</span>
              <span class="stat-val" style="color: ${isPassed ? 'var(--primary)' : 'var(--coral)'};">${correctQ} / ${totalQ}</span>
            </div>
            <div class="stat-metric-card">
              <span class="stat-lbl">XP Payout</span>
              <span class="stat-val" style="color: var(--accent);">${isPassed ? (alreadyPassed ? '+10 XP (Practice)' : `+${earnedXp} XP`) : '0 XP (Need 80%)'}</span>
            </div>
            <div class="stat-metric-card">
              <span class="stat-lbl">Pass Threshold</span>
              <span class="stat-val">${isPassed ? '✓ Passed (≥80%)' : 'Retries Left: ∞'}</span>
            </div>
          </div>
        </div>

        <!-- Question-by-Question Review Section -->
        <div class="results-review-section">
          <div class="review-section-title">
            <span>Assessment Breakdown &amp; Financial Explanations</span>
            <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: normal;">${answersList.length} Items Evaluated</span>
          </div>
          <div class="review-items-list">
            ${answersList.map((item, idx) => `
              <div class="review-item-card ${item.isCorrect ? 'correct' : 'incorrect'}">
                <div class="review-q-header">
                  <span class="review-q-title">${idx + 1}. ${item.title}</span>
                  <span class="review-q-verdict ${item.isCorrect ? 'correct' : 'incorrect'}">
                    ${item.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                  </span>
                </div>
                <div style="font-size: 0.8rem; margin: 4px 0;">
                  <span style="color: var(--text-muted);">Your choice:</span> <strong>${item.userAnswer}</strong>
                  ${!item.isCorrect ? `<br><span style="color: var(--primary);">Correct answer:</span> <strong>${item.correctAnswer}</strong>` : ''}
                </div>
                <p class="review-explanation">${item.explanation}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Recommended Revision Topics -->
        ${(!isPassed || answersList.some(a => !a.isCorrect)) ? `
          <div class="revision-topics-wrapper">
            <div class="revision-header">
              <span>🔍 Recommended Revision Topics:</span>
            </div>
            <div class="revision-chips-row">
              <span class="revision-chip">💡 Market Cap &amp; Fractional Sizing</span>
              <span class="revision-chip">📈 Candlestick Reversals at Support</span>
              <span class="revision-chip">📊 Balance Sheet Debt &amp; ROE Efficiency</span>
            </div>
            <div style="margin-top: 12px; text-align: left;">
              <a href="ai.html?topic=assessment_mistake" class="btn-ask-mentor-card" style="display: inline-flex; align-items: center; gap: 8px; font-size: 0.82rem; font-weight: 700; color: #6956F5; text-decoration: none; padding: 8px 14px; background: rgba(105, 86, 245, 0.12); border: 1px solid rgba(105, 86, 245, 0.3); border-radius: 8px; transition: all 0.2s ease;">
                🤖 Ask AI Mentor to Explain These Concepts
              </a>
            </div>
          </div>
        ` : ''}

        <!-- Next Lesson / Retry Action Buttons -->
        ${teaserMarkup}
      </div>
    `;

    // 5. Attach Action Listeners
    const retryBtn = document.getElementById('retry-assessment-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        // Find index of the first assessment slide (mcq)
        let firstAssessmentIdx = 6;
        slides.forEach((sl, idx) => {
          const type = sl.getAttribute('data-type');
          if (type === 'mcq') {
            firstAssessmentIdx = idx;
          }
        });

        // Reset answers
        window.assessmentAnswers = { mcq: null, calc: null, candlestick: null, company: null, trading: null };

        // Clear completed state for assessment slides
        slides.forEach((sl, idx) => {
          const type = sl.getAttribute('data-type');
          if (['mcq', 'numerical_calc', 'candlestick_id', 'company_comparison', 'trading_challenge'].includes(type)) {
            completedSlides.delete(idx);
            sl.querySelectorAll('button, .calc-chip-btn, .candle-opt-btn, .company-compare-card').forEach(el => {
              el.disabled = false;
              el.classList.remove('correct', 'incorrect', 'selected-winner', 'selected-wrong', 'selected-correct', 'selected-incorrect');
              if (el.style) {
                el.style.background = '';
                el.style.borderColor = '';
                el.style.color = '';
              }
            });
            sl.querySelectorAll('.quiz-feedback-box, .challenge-outcome-box').forEach(fb => fb.classList.add('hidden'));
          }
        });

        // Jump back to first assessment slide
        showSlide(firstAssessmentIdx, 'left');
      });
    }

    const proceedBtn = document.getElementById('btn-proceed-next');
    if (proceedBtn && nextLesson) {
      proceedBtn.addEventListener('click', () => {
        window.location.href = `lesson.html?id=${nextLesson.id}`;
      });
    }

    const returnBtn = document.getElementById('btn-return-dash');
    if (returnBtn) {
      returnBtn.addEventListener('click', () => {
        window.location.href = 'dashboard.html';
      });
    }

    generateSidebarRoadmap();
  };

  // Note: The floating AI Mentor launcher redirects directly to ai.html, so drawer popup logic has been removed.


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
