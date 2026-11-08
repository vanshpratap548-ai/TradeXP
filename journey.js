/* ==========================================================================
   TRADEXP 3D LEARNING JOURNEY — INTERACTION CONTROLLER (V2.0)
   Full Integration: 3D Floating Islands, Chapter Detail Panel & Progress Sync
   ========================================================================== */

(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function initJourney() {
    const course = (window.COURSES_DB || []).find(c => c.id === 'stock_fundamentals');
    const islandsContainer = $('journey-islands');
    const detailsContainer = $('journey-details');
    if (!course || !islandsContainer || !detailsContainer) return;

    // Helper: Safely read arrays from localStorage
    const readArray = (key) => {
      try {
        const parsed = JSON.parse(localStorage.getItem(key));
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    };

    const finished = readArray('completed_lessons');
    const passed = readArray('completed_assessments');
    const badges = readArray('badges');
    const userXp = Number(localStorage.getItem('xp')) || 0;
    const userStreak = Number(localStorage.getItem('streak')) || 0;

    // Update Header Status Chips
    if ($('journey-xp')) $('journey-xp').textContent = `${userXp} XP`;
    if ($('journey-streak')) $('journey-streak').textContent = `${userStreak} Day Streak`;

    // Update User Avatar
    if (window.TradeXPAuth && typeof window.TradeXPAuth.getCurrentUser === 'function') {
      const u = window.TradeXPAuth.getCurrentUser();
      if (u && $('journey-user-avatar')) {
        const initials = u.initials || (u.name ? u.name.split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase() : 'TR');
        $('journey-user-avatar').textContent = initials;
      }
    }

    // Progress Calculations
    const allLessons = course.modules.flatMap(m => m.lessons);
    const completedCount = allLessons.filter(l => finished.includes(l.id)).length;
    const progressPercent = allLessons.length ? Math.round((completedCount / allLessons.length) * 100) : 0;
    const courseEarnedXp = completedCount * 50;

    // Update Course Progress Strip
    if ($('journey-count')) $('journey-count').textContent = `${completedCount} / ${allLessons.length} Lessons Completed`;
    if ($('journey-progress')) $('journey-progress').style.width = `${progressPercent}%`;
    if ($('journey-percent')) $('journey-percent').textContent = `${progressPercent}% complete`;
    if ($('journey-course-xp')) $('journey-course-xp').textContent = `${courseEarnedXp} / 750 XP`;
    if ($('journey-badge-status')) {
      $('journey-badge-status').textContent = (completedCount === allLessons.length) ? 'Stock Explorer 🏆' : 'Not Earned Yet';
      if (completedCount === allLessons.length) {
        $('journey-badge-status').classList.add('earned');
      }
    }

    // Island Configuration & Artwork Vectors
    const islandMeta = [
      {
        title: 'Shares & Ownership',
        desc: 'Understand business equity, stock issuance, and what it truly means to own a piece of a company.',
        artworkSvg: `
          <svg viewBox="0 0 100 80" width="85" height="70" aria-hidden="true">
            <!-- Classic BSE Dome Architecture -->
            <path d="M20,68 L80,68 L80,50 L75,50 L75,32 L50,18 L25,32 L25,50 L20,50 Z" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="1.5"/>
            <!-- Pillars -->
            <rect x="28" y="34" width="4" height="16" fill="#94A3B8"/>
            <rect x="38" y="34" width="4" height="16" fill="#94A3B8"/>
            <rect x="48" y="34" width="4" height="16" fill="#94A3B8"/>
            <rect x="58" y="34" width="4" height="16" fill="#94A3B8"/>
            <rect x="68" y="34" width="4" height="16" fill="#94A3B8"/>
            <!-- BSE Spire & Indian Flag -->
            <line x1="50" y1="18" x2="50" y2="4" stroke="#64748B" stroke-width="2"/>
            <rect x="50" y="4" width="16" height="3" fill="#FF9933"/>
            <rect x="50" y="7" width="16" height="3" fill="#FFFFFF"/>
            <rect x="50" y="10" width="16" height="3" fill="#138808"/>
            <circle cx="58" cy="8.5" r="1.2" fill="#000080"/>
            <!-- Golden Bull Statue Silhouette -->
            <path d="M12,68 C14,60 22,58 28,62 C32,60 36,65 34,68 Z" fill="#F59E0B" stroke="#D97706" stroke-width="1"/>
            <circle cx="16" cy="62" r="3" fill="#FBBF24"/>
          </svg>
        `
      },
      {
        title: 'Exchanges & IPOs',
        desc: 'Explore the role of NSE, BSE, market regulators, intermediaries, and how companies go public.',
        artworkSvg: `
          <svg viewBox="0 0 100 80" width="85" height="70" aria-hidden="true">
            <!-- Modern NSE Glass Tower -->
            <rect x="22" y="16" width="36" height="52" rx="4" fill="#3B82F6" stroke="#2563EB" stroke-width="1.5"/>
            <rect x="48" y="28" width="32" height="40" rx="3" fill="#60A5FA" stroke="#3B82F6" stroke-width="1.5"/>
            <!-- Window Panes -->
            <line x1="28" y1="22" x2="28" y2="62" stroke="#93C5FD" stroke-width="1"/>
            <line x1="36" y1="22" x2="36" y2="62" stroke="#93C5FD" stroke-width="1"/>
            <line x1="44" y1="22" x2="44" y2="62" stroke="#93C5FD" stroke-width="1"/>
            <line x1="56" y1="34" x2="56" y2="62" stroke="#BFDBFE" stroke-width="1"/>
            <line x1="68" y1="34" x2="68" y2="62" stroke="#BFDBFE" stroke-width="1"/>
            <!-- Digital Ticker Ribbon -->
            <rect x="18" y="60" width="66" height="8" rx="2" fill="#1E293B"/>
            <circle cx="26" cy="64" r="1.5" fill="#10B981"/>
            <circle cx="34" cy="64" r="1.5" fill="#10B981"/>
            <circle cx="42" cy="64" r="1.5" fill="#EF4444"/>
            <circle cx="50" cy="64" r="1.5" fill="#10B981"/>
          </svg>
        `
      },
      {
        title: 'Orders & Candlesticks',
        desc: 'Master market vs limit orders, read candlestick sentiment, and understand price charts.',
        artworkSvg: `
          <svg viewBox="0 0 100 80" width="85" height="70" aria-hidden="true">
            <!-- Green Bullish Candle -->
            <line x1="38" y1="12" x2="38" y2="68" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/>
            <rect x="30" y="24" width="16" height="34" rx="3" fill="#10B981" filter="drop-shadow(0 2px 4px rgba(16,185,129,0.3))"/>
            <!-- Red Bearish Candle -->
            <line x1="62" y1="18" x2="62" y2="62" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>
            <rect x="54" y="28" width="16" height="26" rx="3" fill="#EF4444" filter="drop-shadow(0 2px 4px rgba(239,68,68,0.3))"/>
            <!-- Buy Order Pill -->
            <rect x="18" y="62" width="64" height="12" rx="4" fill="#065F46"/>
            <text x="50" y="70" fill="#6EE7B7" font-size="7" font-weight="bold" text-anchor="middle" font-family="sans-serif">BUY LIMIT ₹2,450</text>
          </svg>
        `
      },
      {
        title: 'Corporate Actions',
        desc: 'Learn how dividends, stock splits, bonus shares, and buybacks reward long-term shareholders.',
        artworkSvg: `
          <svg viewBox="0 0 100 80" width="85" height="70" aria-hidden="true">
            <!-- Official Folded Certificate -->
            <rect x="25" y="14" width="38" height="50" rx="3" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.5"/>
            <text x="44" y="26" fill="#92400E" font-size="6" font-weight="900" text-anchor="middle" font-family="sans-serif">DIVIDEND</text>
            <line x1="30" y1="32" x2="58" y2="32" stroke="#FBBF24" stroke-width="1.5"/>
            <line x1="30" y1="38" x2="58" y2="38" stroke="#FBBF24" stroke-width="1.5"/>
            <line x1="30" y1="44" x2="52" y2="44" stroke="#FBBF24" stroke-width="1.5"/>
            <!-- Golden Rupee Coin -->
            <circle cx="68" cy="46" r="16" fill="url(#goldCoinGrad)" stroke="#B45309" stroke-width="1.5" filter="drop-shadow(0 4px 8px rgba(180,83,9,0.3))"/>
            <text x="68" y="52" fill="#78350F" font-size="16" font-weight="bold" text-anchor="middle" font-family="'Outfit', sans-serif">₹</text>
            <defs>
              <linearGradient id="goldCoinGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FDE047"/>
                <stop offset="50%" stop-color="#F59E0B"/>
                <stop offset="100%" stop-color="#D97706"/>
              </linearGradient>
            </defs>
          </svg>
        `
      },
      {
        title: 'Smart Investing',
        desc: 'Harness the compounding engine, apply position sizing, and build a risk management checklist.',
        artworkSvg: `
          <svg viewBox="0 0 100 80" width="85" height="70" aria-hidden="true">
            <!-- Archery Bullseye Target -->
            <circle cx="45" cy="38" r="24" fill="#EF4444" stroke="#DC2626" stroke-width="1.5"/>
            <circle cx="45" cy="38" r="18" fill="#FFFFFF"/>
            <circle cx="45" cy="38" r="12" fill="#EF4444"/>
            <circle cx="45" cy="38" r="6" fill="#FBBF24"/>
            <!-- Arrow -->
            <line x1="20" y1="18" x2="43" y2="36" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
            <polygon points="41,38 45,38 45,34" fill="#1E293B"/>
            <!-- Trophy Cup on Right -->
            <path d="M68,26 L78,26 L78,36 C78,42 72,46 68,46 Z" fill="#F59E0B"/>
            <path d="M68,22 L82,22 L80,44 C78,50 72,52 68,52 L68,22 Z" fill="#FBBF24"/>
            <rect x="64" y="52" width="8" height="8" fill="#D97706"/>
            <rect x="60" y="60" width="16" height="5" rx="2" fill="#78350F"/>
          </svg>
        `
      }
    ];

    // Island relative positions on canvas (matching reference artwork layout)
    const islandPositions = [
      [12, 54],  // Island 1: Shares & Ownership (Left Foreground)
      [28, 30],  // Island 2: Exchanges & IPOs
      [47, 48],  // Island 3: Orders & Candlesticks
      [68, 24],  // Island 4: Corporate Actions
      [86, 36]   // Island 5: Smart Investing (Far Right Peak)
    ];

    // Unlocking Rules
    const isUnlocked = (index) => index === 0 || passed.includes(course.modules[index - 1].id);
    const getNextLesson = (index) => course.modules[index].lessons.find((l, i, a) => 
      !finished.includes(l.id) && (i === 0 || finished.includes(a[i - 1].id))
    );

    const islandButtons = [];

    // Render Chapter Details Panel (Right Column)
    function showChapterDetails(index) {
      const mod = course.modules[index];
      const unlocked = isUnlocked(index);
      const doneCount = mod.lessons.filter(l => finished.includes(l.id)).length;
      const complete = passed.includes(mod.id);
      const nextLesson = getNextLesson(index);
      const allLessonsDone = doneCount === mod.lessons.length;

      // Update selected state on island buttons
      islandButtons.forEach((btn, i) => btn.classList.toggle('selected', i === index));

      // Build lesson links list
      const lessonItemsHtml = mod.lessons.map((lesson, i) => {
        const isDone = finished.includes(lesson.id);
        const isAvailable = unlocked && (i === 0 || finished.includes(mod.lessons[i - 1].id));
        const statusSymbol = isDone ? '✓' : (isAvailable ? '▶' : '🔒');
        const lessonNumber = `${index + 1}.${i + 1}`;
        const lessonHref = `lesson.html?id=${encodeURIComponent(lesson.id)}`;

        return isAvailable
          ? `<a class="module-lesson ${isDone ? 'done' : ''}" href="${lessonHref}">
              <span>${statusSymbol}</span>
              <strong>${lessonNumber} ${lesson.title}</strong>
              <small>${lesson.duration}</small>
            </a>`
          : `<div class="module-lesson disabled" aria-disabled="true">
              <span>${statusSymbol}</span>
              <strong>${lessonNumber} ${lesson.title}</strong>
              <small>Locked</small>
            </div>`;
      }).join('');

      // Assessment CTA or explanation
      const examCtaHtml = allLessonsDone && unlocked
        ? `<a class="journey-cta secondary" href="assessment.html?module=${encodeURIComponent(mod.id)}">
            ${complete ? '🏆 Review Module Assessment' : '📝 Take Module Assessment (Pass to Unlock Next Island)'} →
          </a>`
        : `<p class="note">Complete all 3 chapter lessons to unlock the module assessment.</p>`;

      // Primary Start / Continue button
      const primaryCtaHtml = unlocked
        ? (nextLesson
            ? `<a class="journey-cta" href="lesson.html?id=${encodeURIComponent(nextLesson.id)}">
                ▶ Start / Continue Lesson →
              </a>`
            : examCtaHtml)
        : `<div class="locked-explainer">
            🔒 Pass the previous chapter assessment to unlock this island.
          </div>`;

      // 3D Visual Preview Graphic for Chapter
      const previewGraphicHtml = index === 0
        ? `
          <div class="chapter-preview-graphic-card" aria-label="Ownership illustration: ABC Ltd 1% share">
            <svg class="preview-graphic-svg" viewBox="0 0 240 130">
              <defs>
                <linearGradient id="buildingGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#93C5FD"/>
                  <stop offset="100%" stop-color="#3B82F6"/>
                </linearGradient>
                <linearGradient id="pieBaseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#C7D2FE"/>
                  <stop offset="100%" stop-color="#818CF8"/>
                </linearGradient>
                <linearGradient id="pieSliceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#A855F7"/>
                  <stop offset="100%" stop-color="#6738E8"/>
                </linearGradient>
              </defs>
              <!-- ABC Ltd Building -->
              <rect x="20" y="35" width="55" height="75" rx="4" fill="url(#buildingGrad)" stroke="#1D4ED8" stroke-width="1.5"/>
              <rect x="26" y="44" width="8" height="10" rx="1.5" fill="#EFF6FF"/>
              <rect x="40" y="44" width="8" height="10" rx="1.5" fill="#EFF6FF"/>
              <rect x="54" y="44" width="8" height="10" rx="1.5" fill="#EFF6FF"/>
              <rect x="26" y="60" width="8" height="10" rx="1.5" fill="#EFF6FF"/>
              <rect x="40" y="60" width="8" height="10" rx="1.5" fill="#EFF6FF"/>
              <rect x="54" y="60" width="8" height="10" rx="1.5" fill="#EFF6FF"/>
              <rect x="36" y="88" width="16" height="22" rx="2" fill="#1E3A8A"/>
              <!-- Signboard -->
              <rect x="18" y="24" width="60" height="14" rx="3" fill="#FFFFFF" stroke="#3B82F6" stroke-width="1.5"/>
              <text x="48" y="34" fill="#1E40AF" font-size="8" font-weight="900" text-anchor="middle" font-family="'Outfit', sans-serif">ABC Ltd.</text>
              <!-- Tree next to building -->
              <circle cx="85" cy="80" r="12" fill="#22C55E"/>
              <rect x="83" y="88" width="4" height="22" fill="#78350F"/>
              <!-- 3D Isometric Pie Chart -->
              <!-- Base 99% Cylinder -->
              <path d="M110,80 C110,95 190,95 190,80 L190,92 C190,107 110,107 110,92 Z" fill="#6366F1"/>
              <ellipse cx="150" cy="80" rx="42" ry="18" fill="url(#pieBaseGrad)" stroke="#4338CA" stroke-width="1"/>
              <!-- Separated 1% Wedge -->
              <path d="M174,68 L198,72 L192,84 L170,78 Z" fill="url(#pieSliceGrad)" stroke="#4C1D95" stroke-width="1.2"/>
              <text x="185" y="78" fill="#FFFFFF" font-size="7" font-weight="bold">1%</text>
              <!-- Arrow & Annotation -->
              <path d="M198,72 Q215,60 210,42" fill="none" stroke="#6738E8" stroke-width="2" stroke-linecap="round"/>
              <polyline points="204,46 210,42 216,46" fill="none" stroke="#6738E8" stroke-width="2" stroke-linecap="round"/>
              <text x="205" y="30" fill="#151441" font-size="8.5" font-weight="900" text-anchor="middle" font-family="sans-serif">You own 1%</text>
              <text x="205" y="38" fill="#64748B" font-size="7" font-weight="600" text-anchor="middle" font-family="sans-serif">of the company</text>
            </svg>
          </div>
        `
        : `
          <div class="chapter-preview-graphic-card">
            ${islandMeta[index].artworkSvg}
          </div>
        `;

      // 4 Interactive Stages Preview Accordion
      const currentLessonForStages = nextLesson || mod.lessons[0];
      const stagesNavHtml = `
        <div class="chapter-stages-list" aria-label="Four learning stages for this chapter">
          <a class="stage-nav-item" href="lesson.html?id=${encodeURIComponent(currentLessonForStages.id)}#stage-learn">
            <div class="stage-left-info">
              <span class="stage-icon">📖</span>
              <div class="stage-label-group">
                <strong>Learn</strong>
                <small>Key concepts &amp; simple explanation</small>
              </div>
            </div>
            <span class="stage-chevron">›</span>
          </a>
          <a class="stage-nav-item" href="lesson.html?id=${encodeURIComponent(currentLessonForStages.id)}#stage-watch">
            <div class="stage-left-info">
              <span class="stage-icon">▶</span>
              <div class="stage-label-group">
                <strong>Watch</strong>
                <small>Curated YouTube resources (5–10 min)</small>
              </div>
            </div>
            <span class="stage-chevron">›</span>
          </a>
          <a class="stage-nav-item" href="lesson.html?id=${encodeURIComponent(currentLessonForStages.id)}#stage-practice">
            <div class="stage-left-info">
              <span class="stage-icon">🎮</span>
              <div class="stage-label-group">
                <strong>Practice</strong>
                <small>Hands-on virtual simulation lab</small>
              </div>
            </div>
            <span class="stage-chevron">›</span>
          </a>
          <a class="stage-nav-item" href="lesson.html?id=${encodeURIComponent(currentLessonForStages.id)}#stage-quiz">
            <div class="stage-left-info">
              <span class="stage-icon">📋</span>
              <div class="stage-label-group">
                <strong>Quiz</strong>
                <small>Test your understanding (5 questions)</small>
              </div>
            </div>
            <span class="stage-chevron">›</span>
          </a>
        </div>
      `;

      // Render into Details Aside Element
      detailsContainer.innerHTML = `
        <span class="chapter-meta-tag">CHAPTER ${index + 1} &bull; ${unlocked ? (complete ? 'COMPLETED' : 'IN PROGRESS') : 'LOCKED'}</span>
        <h2 class="chapter-main-title">${mod.title}</h2>
        <p class="chapter-description">${mod.description}</p>
        
        ${previewGraphicHtml}

        ${stagesNavHtml}

        <div class="journey-lessons-wrapper">
          <h3 style="font-size: 0.8rem; letter-spacing: 0.05em; color: var(--text-muted); margin: 12px 0 6px; text-transform: uppercase;">
            Chapter Lessons (${doneCount}/${mod.lessons.length})
          </h3>
          <div class="journey-lessons">${lessonItemsHtml}</div>
        </div>

        ${primaryCtaHtml}
        
        <p class="note">Practice safely &bull; Virtual educational balance has zero real monetary value</p>
      `;
    }

    // Populate the 5 Floating Islands on the Map
    islandsContainer.innerHTML = '';
    islandButtons.length = 0;

    course.modules.forEach((mod, i) => {
      const unlocked = isUnlocked(i);
      const doneCount = mod.lessons.filter(l => finished.includes(l.id)).length;
      const complete = passed.includes(mod.id);
      const isCurrentActive = unlocked && !complete;

      const islandBtn = document.createElement('button');
      islandBtn.type = 'button';
      islandBtn.className = `journey-island ${unlocked ? 'is-unlocked' : 'is-locked'} ${isCurrentActive ? 'is-active' : ''}`;
      islandBtn.style.setProperty('--x', `${islandPositions[i][0]}%`);
      islandBtn.style.setProperty('--y', `${islandPositions[i][1]}%`);
      
      islandBtn.setAttribute('aria-label', `Chapter ${i + 1}: ${mod.title}, ${doneCount} of 3 lessons completed. ${unlocked ? 'Unlocked' : 'Locked'}.`);

      // Status Pill Text
      let statusPillHtml = '';
      if (complete) {
        statusPillHtml = `<span class="island-status-pill completed">✓ Mastered (3/3)</span>`;
      } else if (unlocked) {
        statusPillHtml = `<span class="island-status-pill in-progress">✓ In Progress (${doneCount}/3)</span>`;
      } else {
        statusPillHtml = `<span class="island-status-pill locked">🔒 Locked</span>`;
      }

      // Play button for active island
      const playBtnHtml = (i === 0 && !complete)
        ? `<div class="island-play-btn" aria-hidden="true">▶</div>`
        : '';

      islandBtn.innerHTML = `
        <span class="island-number-circle">${i + 1}</span>
        <div class="island-3d-rock">
          <div class="island-structure-artwork">
            ${islandMeta[i].artworkSvg}
          </div>
          <div class="island-floating-ground"></div>
        </div>
        <span class="island-title-pill">${islandMeta[i].title}</span>
        ${statusPillHtml}
        ${playBtnHtml}
      `;

      // Click listener to select island
      islandBtn.addEventListener('click', () => showChapterDetails(i));

      // 3D Tilt interaction on pointer move
      islandBtn.addEventListener('pointermove', (e) => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const rect = islandBtn.getBoundingClientRect();
        const tiltX = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
        const tiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
        islandBtn.style.setProperty('--tilt-x', `${tiltX}deg`);
        islandBtn.style.setProperty('--tilt-y', `${tiltY}deg`);
      });

      islandBtn.addEventListener('pointerleave', () => {
        islandBtn.style.removeProperty('--tilt-x');
        islandBtn.style.removeProperty('--tilt-y');
      });

      islandsContainer.appendChild(islandBtn);
      islandButtons.push(islandBtn);
    });

    // Determine initial island to display: first unlocked but incomplete module, or first module
    let initialIndex = course.modules.findIndex((m, i) => isUnlocked(i) && !passed.includes(m.id));
    if (initialIndex < 0) initialIndex = 0;
    showChapterDetails(initialIndex);

    // Update Bottom Achievements Badges
    if ($('badge-item-first-lesson')) {
      const hasFirstLesson = finished.includes('stock_basics_1');
      $('badge-item-first-lesson').className = `achievement-badge-item ${hasFirstLesson ? 'unlocked' : 'locked'}`;
    }
    if ($('badge-item-quiz-master')) {
      const isQuizMaster = passed.length > 0;
      $('badge-item-quiz-master').className = `achievement-badge-item ${isQuizMaster ? 'unlocked' : 'locked'}`;
    }
    if ($('badge-item-streak')) {
      const hasStreak = userStreak >= 3;
      $('badge-item-streak').className = `achievement-badge-item ${hasStreak ? 'unlocked' : 'locked'}`;
    }
    if ($('badge-item-course-complete')) {
      const isCourseDone = completedCount === allLessons.length && passed.includes('stock_m5');
      $('badge-item-course-complete').className = `achievement-badge-item ${isCourseDone ? 'unlocked' : 'locked'}`;
    }
  }

  // Expose for dynamic re-initialization on tab switch
  window.initTradeXPJourney = initJourney;

  // Initial load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initJourney);
  } else {
    initJourney();
  }

  // Reactive updates on auth change or progress sync
  window.addEventListener('tradexp:authchange', initJourney);
  window.addEventListener('tradexp:progress_synced', initJourney);

})();
