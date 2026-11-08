/**
 * TradeXP Smart Assessment Engine Logic
 * Handles:
 * - 5 MCQs + 1 Numerical Challenge + 1 Visual Chart Question
 * - 80% passing threshold gate (unlocks next module, awards +150 XP)
 * - Immediate feedback & explanations
 * - Unlimited retries
 * - Stores attempt history and topic performance in localStorage
 * - Animated results screen with score ring & confetti
 */

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. THEME SWITCHER =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const getThemePref = () => localStorage.getItem('theme') || 'dark';
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
  };
  applyTheme(getThemePref());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const target = current === 'light' ? 'dark' : 'light';
      applyTheme(target);
      localStorage.setItem('theme', target);
    });
  }

  // ================= 2. USER STATE =================
  let userXp = Number(localStorage.getItem('xp') ?? 0) || 0;
  const navUserXp = document.getElementById('nav-user-xp');
  if (navUserXp) navUserXp.textContent = `${userXp} XP`;

  let completedAssessments = [];
  try {
    completedAssessments = JSON.parse(localStorage.getItem('completed_assessments')) || [];
  } catch(e) {
    completedAssessments = [];
  }

  let unlockedModules = [];
  try {
    unlockedModules = JSON.parse(localStorage.getItem('unlocked_modules')) || ['stock_m1'];
  } catch(e) {
    unlockedModules = ['stock_m1'];
  }

  // ================= 3. LOAD MODULE ASSESSMENT DATA =================
  const urlParams = new URLSearchParams(window.location.search);
  const moduleId = urlParams.get('module') || 'stock_m1';
  
  // Invalid/unimplemented module IDs must never render Stock Module 1's questions.
  const assessmentData = window.MODULES_ASSESSMENT_DB?.[moduleId] || null;

  if (!assessmentData) {
    alert('Assessment data not found. Returning to dashboard.');
    window.location.href = 'dashboard.html';
    return;
  }

  const moduleList = (window.COURSES_DB || []).flatMap(c => c.modules || []);
  const currentModuleIndex = moduleList.findIndex(m => m.id === moduleId);
  const currentModule = moduleList[currentModuleIndex];
  const completedLessonsForGate = (() => {
    try { return JSON.parse(localStorage.getItem('completed_lessons')) || []; }
    catch (_) { return []; }
  })();
  // Only let the learner take a module exam after completing all module lessons.
  if (!currentModule || !currentModule.lessons.every(l => completedLessonsForGate.includes(l.id))) {
    alert('Complete all lessons in this module before starting its assessment.');
    window.location.replace('dashboard.html');
    return;
  }

  // Set Nav and Header text
  const navModuleTitle = document.getElementById('nav-module-title');
  const stepperCourseName = document.getElementById('stepper-course-name');
  const stepperModuleName = document.getElementById('stepper-module-name');

  if (navModuleTitle) navModuleTitle.textContent = assessmentData.moduleName;
  const matchingCourse = (window.COURSES_DB || []).find(c => c.modules?.some(m => m.id === moduleId));
  if (stepperCourseName) stepperCourseName.textContent = matchingCourse?.title || 'TradeXP Academy';
  if (stepperModuleName) stepperModuleName.textContent = assessmentData.title;

  // ================= 4. ASSESSMENT STEPPER STATE =================
  const questions = assessmentData.questions;
  const totalQuestions = questions.length;
  let currentQIdx = 0;
  const userAnswers = {}; // { q1: optionIdx, q6: numericalValue, ... }

  const questionViewport = document.getElementById('question-viewport');
  const questionsNavStrip = document.getElementById('questions-nav-strip');
  const stepperProgressFill = document.getElementById('stepper-progress-fill');
  const footerCenterHint = document.getElementById('footer-center-hint');
  const btnPrevQ = document.getElementById('btn-prev-q');
  const btnNextQ = document.getElementById('btn-next-q');
  const btnSubmitAssessment = document.getElementById('btn-submit-assessment');

  // Render question pills in top strip
  const renderNavPills = () => {
    questionsNavStrip.innerHTML = '';
    questions.forEach((q, idx) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'q-pill';
      if (idx === currentQIdx) pill.classList.add('active');
      if (userAnswers[q.id] !== undefined && userAnswers[q.id] !== null && userAnswers[q.id] !== '') {
        pill.classList.add('answered');
      }
      if (q.type === 'numerical') pill.classList.add('special-num');
      if (q.type === 'chart') pill.classList.add('special-chart');

      pill.textContent = `Q${idx + 1}`;
      pill.setAttribute('aria-label', `Go to Question ${idx + 1}`);

      pill.addEventListener('click', () => {
        currentQIdx = idx;
        renderActiveQuestion();
      });

      questionsNavStrip.appendChild(pill);
    });
  };

  // Render Active Question
  const renderActiveQuestion = () => {
    const q = questions[currentQIdx];
    renderNavPills();

    // Update Progress Fill
    const progressPercent = Math.round(((currentQIdx + 1) / totalQuestions) * 100);
    if (stepperProgressFill) stepperProgressFill.style.width = `${progressPercent}%`;

    // Update Footer Buttons
    if (btnPrevQ) btnPrevQ.disabled = currentQIdx === 0;
    
    if (currentQIdx === totalQuestions - 1) {
      if (btnNextQ) btnNextQ.style.display = 'none';
      if (btnSubmitAssessment) btnSubmitAssessment.style.display = 'inline-flex';
    } else {
      if (btnNextQ) btnNextQ.style.display = 'inline-flex';
      if (btnSubmitAssessment) btnSubmitAssessment.style.display = 'none';
    }

    if (footerCenterHint) {
      footerCenterHint.textContent = `Question ${currentQIdx + 1} of ${totalQuestions}`;
    }

    // Build Question HTML
    let questionTypeLabel = 'MULTIPLE CHOICE';
    if (q.type === 'numerical') questionTypeLabel = '🧮 PRACTICAL NUMERICAL CHALLENGE';
    if (q.type === 'chart') questionTypeLabel = '📊 VISUAL CHART INTERPRETATION';

    let contentHtml = `
      <div class="question-box">
        <div class="question-header">
          <span class="question-type-badge">${questionTypeLabel}</span>
          <span class="question-topic-badge">Topic: ${q.topic}</span>
        </div>
        <h3 class="question-title-text">${q.question}</h3>
    `;

    // 1. MCQ Question Type
    if (q.type === 'mcq') {
      contentHtml += `<div class="options-grid">`;
      q.options.forEach((opt, optIdx) => {
        const isSelected = userAnswers[q.id] === optIdx;
        const letter = String.fromCharCode(65 + optIdx);
        contentHtml += `
          <div class="option-choice-card ${isSelected ? 'selected' : ''}" data-opt-idx="${optIdx}">
            <div class="option-index-badge">${letter}</div>
            <span class="option-text-span">${opt.text}</span>
          </div>
        `;
      });
      contentHtml += `</div>`;
    }

    // 2. Numerical Challenge Type
    else if (q.type === 'numerical') {
      const currentVal = userAnswers[q.id] !== undefined ? userAnswers[q.id] : '';
      contentHtml += `
        <div class="numerical-challenge-wrap">
          <div class="num-formula-hint">
            <span>💡 <strong>Prompt:</strong> ${q.prompt}</span>
          </div>
          <div class="num-input-row">
            <input type="number" step="any" class="num-input-field" id="num-input-${q.id}" placeholder="Enter number..." value="${currentVal}">
            <span class="num-unit-badge">${q.unit}</span>
          </div>
          <p style="margin-top: 12px; font-size: 0.8rem; color: var(--text-muted);">
            <em>Hint: ${q.hint}</em>
          </p>
        </div>
      `;
    }

    // 3. Visual Chart Type
    else if (q.type === 'chart') {
      contentHtml += `<div class="chart-challenge-wrap">`;
      
      // Order book visualization
      if (q.chartType === 'order_book') {
        contentHtml += `
          <div style="margin-bottom: 12px; font-size: 0.82rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">
            Live Market Depth (NSE: 5 Best Bids vs Asks)
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div>
              <table class="order-book-depth-table">
                <thead><tr><th>Orders</th><th>Qty</th><th>Bid Price</th></tr></thead>
                <tbody>
                  ${q.chartData.bids.map(b => `
                    <tr class="bid-row"><td>${b.orders}</td><td>${b.qty}</td><td class="price-col">₹${b.price.toFixed(2)}</td></tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            <div>
              <table class="order-book-depth-table">
                <thead><tr><th>Ask Price</th><th>Qty</th><th>Orders</th></tr></thead>
                <tbody>
                  ${q.chartData.asks.map(a => `
                    <tr class="ask-row"><td class="price-col">₹${a.price.toFixed(2)}</td><td>${a.qty}</td><td>${a.orders}</td></tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } 
      // Candlestick OHLC
      else if (q.chartType === 'candlestick_ohlc') {
        contentHtml += `
          <div class="candlestick-svg-wrap">
            <svg width="260" height="240" viewBox="0 0 260 240" style="background: rgba(0,0,0,0.3); border-radius: 12px; border: 1px solid var(--border-glass);">
              <!-- Price Scale Lines -->
              <line x1="20" y1="30" x2="240" y2="30" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3,3"/>
              <text x="245" y="34" fill="#A3AED0" font-size="10" font-family="monospace">High ₹225</text>

              <line x1="20" y1="70" x2="240" y2="70" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3,3"/>
              <text x="245" y="74" fill="#12BFA5" font-size="10" font-family="monospace">Close ₹220</text>

              <line x1="20" y1="160" x2="240" y2="160" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3,3"/>
              <text x="245" y="164" fill="#A3AED0" font-size="10" font-family="monospace">Open ₹200</text>

              <line x1="20" y1="200" x2="240" y2="200" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3,3"/>
              <text x="245" y="204" fill="#FF6B87" font-size="10" font-family="monospace">Low ₹195</text>

              <!-- Upper Wick -->
              <line x1="110" y1="30" x2="110" y2="70" stroke="#FFC24A" stroke-width="4"/>
              
              <!-- Real Body -->
              <rect x="85" y="70" width="50" height="90" fill="#12BFA5" rx="3" stroke="#34D8BF" stroke-width="2"/>

              <!-- Lower Wick -->
              <line x1="110" y1="160" x2="110" y2="200" stroke="#12BFA5" stroke-width="3"/>

              <!-- Highlight Indicator -->
              <polygon points="150,50 170,45 170,55" fill="#FFC24A"/>
              <text x="175" y="53" fill="#FFC24A" font-size="12" font-weight="bold">Question Target 🎯</text>
            </svg>
          </div>
        `;
      }
      // Hierarchy
      else if (q.chartType === 'hierarchy') {
        contentHtml += `
          <div style="display: flex; align-items: center; justify-content: space-around; gap: 8px; flex-wrap: wrap; padding: 12px 0;">
            ${q.chartData.nodes.map(n => `
              <div style="background: ${n.id === 'clearing' ? 'rgba(105, 86, 245, 0.25)' : 'rgba(255,255,255,0.04)'}; border: 1px solid ${n.id === 'clearing' ? 'var(--secondary)' : 'var(--border-glass)'}; border-radius: 12px; padding: 10px 14px; text-align: center; flex: 1; min-width: 120px;">
                <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700;">${n.role}</div>
                <div style="font-size: 0.88rem; font-weight: 800; color: ${n.id === 'clearing' ? 'var(--secondary)' : 'var(--text-main)'}; margin-top: 4px;">${n.label}</div>
              </div>
            `).join('')}
          </div>
        `;
      }
      // Split comparison
      else if (q.chartType === 'split_comparison') {
        contentHtml += `
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); border-radius: 12px; padding: 16px; text-align: center;">
              <span style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">Pre-Split Status</span>
              <div style="font-size: 1.2rem; font-weight: 800; color: var(--text-main); margin-top: 6px;">50 Shares @ ₹1,000</div>
              <div style="font-size: 1.4rem; font-weight: 900; color: var(--primary); margin-top: 6px;">Total: ₹50,000</div>
            </div>
            <div style="background: rgba(105, 86, 245, 0.1); border: 1px solid var(--border-purple); border-radius: 12px; padding: 16px; text-align: center;">
              <span style="font-size: 0.75rem; color: var(--secondary); text-transform: uppercase; font-weight: 700;">Post 1:2 Split Status</span>
              <div style="font-size: 1.2rem; font-weight: 800; color: var(--text-main); margin-top: 6px;">100 Shares @ ₹500</div>
              <div style="font-size: 1.4rem; font-weight: 900; color: var(--primary); margin-top: 6px;">Total: ₹50,000</div>
            </div>
          </div>
        `;
      }
      // Compounding curve
      else if (q.chartType === 'compounding_hockey_stick') {
        contentHtml += `
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; text-align: center;">
            <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); border-radius: 12px; padding: 14px;">
              <div style="font-size: 0.72rem; color: var(--text-muted); font-weight: 700;">Year 10 (Linear)</div>
              <div style="font-size: 1.1rem; font-weight: 800; color: var(--text-main); margin-top: 4px;">₹23.2 Lakhs</div>
              <div style="font-size: 0.75rem; color: var(--accent); margin-top: 2px;">48% Gains Share</div>
            </div>
            <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass); border-radius: 12px; padding: 14px;">
              <div style="font-size: 0.72rem; color: var(--text-muted); font-weight: 700;">Year 20 (Accelerating)</div>
              <div style="font-size: 1.1rem; font-weight: 800; color: var(--text-main); margin-top: 4px;">₹99.9 Lakhs</div>
              <div style="font-size: 0.75rem; color: var(--accent); margin-top: 2px;">76% Gains Share</div>
            </div>
            <div style="background: rgba(18, 191, 165, 0.12); border: 1px solid var(--border-emerald); border-radius: 12px; padding: 14px;">
              <div style="font-size: 0.72rem; color: var(--primary); font-weight: 700;">Year 30 (Exponential 🚀)</div>
              <div style="font-size: 1.25rem; font-weight: 900; color: var(--primary); margin-top: 4px;">₹3.53 Crores</div>
              <div style="font-size: 0.75rem; color: var(--emerald-light); margin-top: 2px;">90% Compounded Gain</div>
            </div>
          </div>
        `;
      }

      contentHtml += `</div>`; // end chart-challenge-wrap

      // Chart options
      contentHtml += `<div class="options-grid">`;
      q.options.forEach((opt, optIdx) => {
        const isSelected = userAnswers[q.id] === optIdx;
        const letter = String.fromCharCode(65 + optIdx);
        contentHtml += `
          <div class="option-choice-card ${isSelected ? 'selected' : ''}" data-opt-idx="${optIdx}">
            <div class="option-index-badge">${letter}</div>
            <span class="option-text-span">${opt.text}</span>
          </div>
        `;
      });
      contentHtml += `</div>`;
    }

    contentHtml += `</div>`; // end question-box

    questionViewport.innerHTML = contentHtml;

    // Attach Click Handlers to Options
    const optionCards = questionViewport.querySelectorAll('.option-choice-card');
    optionCards.forEach(card => {
      card.addEventListener('click', () => {
        const optIdx = parseInt(card.getAttribute('data-opt-idx'));
        userAnswers[q.id] = optIdx;
        
        optionCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');

        renderNavPills();
      });
    });

    // Attach Input Handler to Numerical Field
    const numInput = questionViewport.querySelector(`#num-input-${q.id}`);
    if (numInput) {
      numInput.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        userAnswers[q.id] = isNaN(val) ? '' : val;
        renderNavPills();
      });
    }
  };

  // Nav actions
  if (btnPrevQ) {
    btnPrevQ.addEventListener('click', () => {
      if (currentQIdx > 0) {
        currentQIdx--;
        renderActiveQuestion();
      }
    });
  }

  if (btnNextQ) {
    btnNextQ.addEventListener('click', () => {
      if (currentQIdx < totalQuestions - 1) {
        currentQIdx++;
        renderActiveQuestion();
      }
    });
  }

  // Submit Assessment Engine
  if (btnSubmitAssessment) {
    btnSubmitAssessment.addEventListener('click', () => {
      // Check if all questions are answered
      const unansweredCount = questions.filter(q => userAnswers[q.id] === undefined || userAnswers[q.id] === '').length;
      if (unansweredCount > 0) {
        if (!confirm(`You still have ${unansweredCount} unanswered question(s). Are you sure you want to submit?`)) {
          return;
        }
      }

      evaluateAssessment();
    });
  }

  // ================= 5. EVALUATION & SCORING =================
  const evaluateAssessment = () => {
    let correctCount = 0;
    const reviewData = [];
    const missedTopics = [];

    questions.forEach((q) => {
      let isCorrect = false;

      if (q.type === 'mcq' || q.type === 'chart') {
        const userChoice = userAnswers[q.id];
        const correctOptIdx = q.options.findIndex(opt => opt.correct === true);
        isCorrect = userChoice === correctOptIdx;
      } else if (q.type === 'numerical') {
        const userVal = parseFloat(userAnswers[q.id]);
        if (!isNaN(userVal)) {
          isCorrect = Math.abs(userVal - q.correctValue) <= (q.tolerance || 0);
        }
      }

      if (isCorrect) {
        correctCount++;
      } else {
        missedTopics.push(q.topic);
      }

      reviewData.push({
        question: q.question,
        topic: q.topic,
        isCorrect,
        explanation: q.explanation
      });
    });

    const scorePercentage = Math.round((correctCount / totalQuestions) * 100);
    const passed = scorePercentage >= assessmentData.passingScore; // 80%

    // 1. Award XP on first pass
    let xpAwarded = 0;
    if (passed && !completedAssessments.includes(moduleId)) {
      completedAssessments.push(moduleId);
      localStorage.setItem('completed_assessments', JSON.stringify(completedAssessments));

      xpAwarded = assessmentData.xpReward || 150;
      userXp += xpAwarded;
      localStorage.setItem('xp', userXp.toString());
      if (navUserXp) navUserXp.textContent = `${userXp} XP`;

      // 2. Unlock Next Module
      const nextModMap = {
        'stock_m1': 'stock_m2',
        'stock_m2': 'stock_m3',
        'stock_m3': 'stock_m4',
        'stock_m4': 'stock_m5',
        'stock_m5': null // Other courses need their own assessments before unlocking.
      };
      const nextModuleId = nextModMap[moduleId];
      if (nextModuleId && !unlockedModules.includes(nextModuleId)) {
        unlockedModules.push(nextModuleId);
        localStorage.setItem('unlocked_modules', JSON.stringify(unlockedModules));
      }
    }

    // The authenticated learner's course state can also be restored on another device.
    if (passed) window.TradeXPProgress?.recordAssessment?.();

    // 3. Save to Assessment History in localStorage
    let assessmentHistory = [];
    try {
      assessmentHistory = JSON.parse(localStorage.getItem('assessment_history')) || [];
    } catch(e) {
      assessmentHistory = [];
    }
    assessmentHistory.unshift({
      id: Date.now(),
      timestamp: new Date().toISOString(),
      moduleId,
      moduleName: assessmentData.moduleName,
      score: correctCount,
      total: totalQuestions,
      percentage: scorePercentage,
      passed,
      missedTopics
    });
    localStorage.setItem('assessment_history', JSON.stringify(assessmentHistory));

    // Non-blocking sync to Supabase quiz_attempts and learning_progress
    try {
      const user = window.TradeXPAuth ? window.TradeXPAuth.getCurrentUser() : null;
      if (user && !user.isDemo && user.accessToken) {
        const client = window.TradeXPSupabase ? window.TradeXPSupabase.getClient() : null;
        if (client) {
          client.from('quiz_attempts').insert([{
            user_id: user.id,
            course_id: currentCourseId || 'stock-market-basics',
            module_id: moduleId,
            score: correctCount,
            total_questions: totalQuestions,
            passed: passed,
            missed_topics: missedTopics
          }]).then(() => {});

          client.from('user_learning_progress').upsert({
            user_id: user.id,
            course_id: currentCourseId || 'stock-market-basics',
            module_id: moduleId,
            completed: true,
            quiz_passed: passed,
            updated_at: new Date().toISOString()
          }, { onConflict: 'user_id,course_id,module_id' }).then(() => {});
        }
      }
    } catch (e) {
      // Non-blocking
    }

    // 4. Update Topic-wise performance
    let topicPerf = {};
    try {
      topicPerf = JSON.parse(localStorage.getItem('topic_performance')) || {};
    } catch(e) {
      topicPerf = {};
    }
    reviewData.forEach(r => {
      if (!topicPerf[r.topic]) {
        topicPerf[r.topic] = { correct: 0, total: 0 };
      }
      topicPerf[r.topic].total++;
      if (r.isCorrect) topicPerf[r.topic].correct++;
    });
    localStorage.setItem('topic_performance', JSON.stringify(topicPerf));

    // Render Results Screen
    renderResultsScreen(correctCount, totalQuestions, scorePercentage, passed, xpAwarded, reviewData);
  };

  // ================= 6. RENDER RESULTS SCREEN =================
  const renderResultsScreen = (correctCount, total, percentage, passed, xpAwarded, reviewData) => {
    const mainCard = document.getElementById('assessment-main-card');
    const resultsCard = document.getElementById('assessment-results-card');

    if (mainCard) mainCard.style.display = 'none';
    if (!resultsCard) return;

    resultsCard.style.display = 'block';

    // Calculate circumference for stroke dashoffset
    // Radius = 60, circumference = 2 * PI * 60 = 377
    const dashoffset = 377 - (377 * (percentage / 100));

    // Next Module Map
    const nextModInfo = {
      'stock_m1': { id: 'stock_m2', name: 'Module 2: Market Ecosystem & Participants' },
      'stock_m2': { id: 'stock_m3', name: 'Module 3: Stock Prices & Candlesticks' },
      'stock_m3': { id: 'stock_m4', name: 'Module 4: Corporate Actions & Returns' },
      'stock_m4': { id: 'stock_m5', name: 'Module 5: Safe Investing & Compounding' },
      'stock_m5': { id: 'stock_m1', name: 'Course Complete! Return to Academy' }
    };
    const nextMod = nextModInfo[moduleId] || { id: 'stock_m1', name: 'Return to Academy' };

    let resultsHtml = `
      <!-- Animated Radial Score Ring -->
      <div class="score-radial-wrap">
        <svg class="score-radial-svg" viewBox="0 0 140 140">
          <circle class="score-radial-track" cx="70" cy="70" r="60"></circle>
          <circle class="score-radial-fill" id="results-score-circle" cx="70" cy="70" r="60" style="stroke: ${passed ? 'var(--primary)' : 'var(--danger)'};"></circle>
        </svg>
        <div class="score-radial-text">
          <span class="score-percent-val">${percentage}%</span>
          <span class="score-fraction-sub">${correctCount} of ${total} Correct</span>
        </div>
      </div>

      <!-- Status Banner -->
      <div class="results-status-banner">
        <h2 class="status-badge-celebration ${passed ? 'pass' : 'fail'}">
          ${passed ? '🎉 Module Mastered! 👑' : '⚠️ Assessment Incomplete'}
        </h2>
        <p class="status-sub-msg">
          ${passed 
            ? `Outstanding performance! You met the 80% threshold required by the TradeXP Smart Assessment Engine. The next module is officially unlocked.`
            : `You scored ${percentage}%. TradeXP requires an 80% passing grade (${Math.ceil(total * 0.8)}/${total}) to ensure conceptual mastery before unlocking the next module. You have unlimited free retries!`}
        </p>
      </div>
    `;

    if (xpAwarded > 0) {
      resultsHtml += `
        <div class="results-xp-pill">
          <span>🏆 First-Time Completion Bonus: +${xpAwarded} XP Awarded!</span>
        </div>
      `;
    }

    // Action buttons row
    resultsHtml += `
      <div class="results-actions-row">
        ${passed ? `
          <button type="button" class="btn btn-primary" id="btn-next-module-action">
            Continue to ${nextMod.name}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        ` : `
          <button type="button" class="btn btn-primary" id="btn-retry-assessment-action">
            🔄 Retry Assessment (Unlimited)
          </button>
        `}
        <a href="dashboard.html" class="btn btn-secondary">
          Back to Course Roadmap
        </a>
      </div>
    `;

    // Detailed Review Breakdown
    resultsHtml += `
      <div class="answers-review-container">
        <h3 class="review-section-title">Comprehensive Concept Review</h3>
    `;

    reviewData.forEach((rev, idx) => {
      resultsHtml += `
        <div class="answer-review-card">
          <div class="review-card-header">
            <span class="review-q-num">Question ${idx + 1} &bull; ${rev.topic}</span>
            <span class="review-status-tag ${rev.isCorrect ? 'correct' : 'incorrect'}">
              ${rev.isCorrect ? '✓ Correct' : '✗ Needs Review'}
            </span>
          </div>
          <div class="review-q-title">${rev.question}</div>
          <div class="review-explanation-box">
            <strong>Key Financial Takeaway:</strong> ${rev.explanation}
          </div>
        </div>
      `;
    });

    resultsHtml += `</div>`; // end answers-review-container

    resultsCard.innerHTML = resultsHtml;

    // Trigger score circle animation
    setTimeout(() => {
      const circle = document.getElementById('results-score-circle');
      if (circle) circle.style.strokeDashoffset = dashoffset.toString();
    }, 100);

    // Launch Confetti if passed!
    if (passed) {
      launchConfetti();
    }

    // Attach action button events
    const btnNextModuleAction = document.getElementById('btn-next-module-action');
    if (btnNextModuleAction) {
      btnNextModuleAction.addEventListener('click', () => {
        window.location.href = `dashboard.html?course=stock_fundamentals&unlocked=${nextMod.id}`;
      });
    }

    const btnRetryAction = document.getElementById('btn-retry-assessment-action');
    if (btnRetryAction) {
      btnRetryAction.addEventListener('click', () => {
        // Reset state
        currentQIdx = 0;
        Object.keys(userAnswers).forEach(k => delete userAnswers[k]);
        resultsCard.style.display = 'none';
        if (mainCard) mainCard.style.display = 'block';
        renderActiveQuestion();
      });
    }
  };

  // Simple Confetti Cannon
  const launchConfetti = () => {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    container.innerHTML = '';

    const colors = ['#12BFA5', '#6956F5', '#FFC24A', '#FF6B87', '#34D8BF'];
    for (let i = 0; i < 70; i++) {
      const piece = document.createElement('div');
      piece.style.position = 'absolute';
      piece.style.width = `${Math.floor(Math.random() * 8 + 6)}px`;
      piece.style.height = `${Math.floor(Math.random() * 14 + 8)}px`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.top = '-20px';
      piece.style.opacity = '1';
      piece.style.borderRadius = '2px';
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      piece.style.transition = `all ${Math.random() * 2 + 1.5}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;

      container.appendChild(piece);

      setTimeout(() => {
        piece.style.top = `${Math.random() * 80 + 20}%`;
        piece.style.transform = `rotate(${Math.random() * 720}deg)`;
        piece.style.opacity = '0';
      }, 50);
    }

    setTimeout(() => {
      container.innerHTML = '';
    }, 3500);
  };

  // Initial render
  renderActiveQuestion();
});
