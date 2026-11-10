/* ==========================================================================
   TRADEXP 3D LEARNING JOURNEY — INTERACTION CONTROLLER (V3.0)
   Exact Image A Specification: 3D Illustrated Floating Islands,
   Chapter Details with ABC Ltd. Graphic, 4 Learning Stages & Progress Sync
   ========================================================================== */

(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function getSelectedCourse() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('course') || localStorage.getItem('tradexp_active_course') || 'stock_fundamentals';
    return (window.COURSES_DB || []).find(c => c.id === courseId) || (window.COURSES_DB || [])[0];
  }

  function initJourney() {
    const course = getSelectedCourse();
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
    const userXp = Number(localStorage.getItem('xp') ?? 1250) || 1250;
    const userStreak = Number(localStorage.getItem('streak') ?? 7) || 7;

    // Update Header Status Chips
    if ($('journey-xp')) $('journey-xp').textContent = `${userXp} XP`;
    if ($('journey-streak')) $('journey-streak').textContent = `${userStreak} Day Streak`;
    if ($('nav-xp-val')) $('nav-xp-val').textContent = `${userXp} XP`;
    if ($('nav-streak-val')) $('nav-streak-val').textContent = `${userStreak} Days`;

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

    // Update Course Progress Strip (Matching Image A)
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

    // Island Configuration matching the 5 Landmark Chapters in Image A
    const islandMeta = [
      {
        title: 'Shares & Ownership',
        desc: 'Understand what a stock is, how it represents ownership, and why companies issue stocks.',
        image: 'assets/island_1_bse.png',
        previewImage: 'assets/preview_graphic_abc_ltd.png'
      },
      {
        title: 'Exchanges & IPOs',
        desc: 'Explore the role of NSE, BSE, market regulators, intermediaries, and how companies go public.',
        image: 'assets/island_2_nse.png',
        previewImage: 'assets/island_2_nse.png'
      },
      {
        title: 'Orders & Candlesticks',
        desc: 'Master market vs limit orders, read candlestick sentiment, and understand price charts.',
        image: 'assets/island_3_candles.png',
        previewImage: 'assets/island_3_candles.png'
      },
      {
        title: 'Corporate Actions',
        desc: 'Learn how dividends, stock splits, bonus shares, and buybacks reward long-term shareholders.',
        image: 'assets/island_4_dividend.png',
        previewImage: 'assets/island_4_dividend.png'
      },
      {
        title: 'Smart Investing',
        desc: 'Harness the compounding engine, apply position sizing, and build a risk management checklist.',
        image: 'assets/island_5_target.png',
        previewImage: 'assets/island_5_target.png'
      }
    ];

    // Unlocking Rules
    const isUnlocked = (index) => index === 0 || passed.includes(course.modules[index - 1].id);
    const getNextLesson = (index) => course.modules[index].lessons.find((l, i, a) => 
      !finished.includes(l.id) && (i === 0 || finished.includes(a[i - 1].id))
    );

    const islandButtons = [];

    // Render Chapter Details Panel (Right Column - Matching Image A)
    function showChapterDetails(index) {
      const mod = course.modules[index];
      const unlocked = isUnlocked(index);
      const doneCount = mod.lessons.filter(l => finished.includes(l.id)).length;
      const complete = passed.includes(mod.id);
      const nextLesson = getNextLesson(index);
      const allLessonsDone = doneCount === mod.lessons.length;

      // Update selected state on island buttons
      islandButtons.forEach((btn, i) => btn.classList.toggle('selected', i === index));

      // Build lesson links list (Strictly preserves .module-lesson class for tests)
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

      // Primary Start / Continue button (Exact Match to Approved Reference Image A)
      const primaryCtaHtml = unlocked
        ? (nextLesson
            ? `<a class="journey-cta start-lesson-cta" href="lesson.html?id=${encodeURIComponent(nextLesson.id)}" id="journey-start-lesson-btn">
                <span class="btn-play-icon">▶</span> Start Lesson &rarr;
              </a>`
            : examCtaHtml)
        : `<div class="locked-explainer">
            🔒 Pass the previous chapter assessment to unlock this island.
          </div>`;

      // 3D Visual Preview Graphic for Chapter (ABC Ltd for Chapter 1, Island artwork for other chapters)
      const previewGraphicHtml = `
        <div class="chapter-preview-graphic-card" aria-label="${index === 0 ? 'Ownership illustration: ABC Ltd 1% share' : mod.title + ' preview'}">
          <img src="${islandMeta[index].previewImage}" alt="${index === 0 ? 'ABC Ltd 1% share ownership graphic' : mod.title + ' illustration'}" class="preview-graphic-img">
        </div>
      `;

      // 4 Interactive Stages Preview (Learn, Watch, Practice, Quiz - matching Image A)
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
                <small>Selected YouTube videos (5–10 min)</small>
              </div>
            </div>
            <span class="stage-chevron">›</span>
          </a>
          <a class="stage-nav-item" href="lesson.html?id=${encodeURIComponent(currentLessonForStages.id)}#stage-practice">
            <div class="stage-left-info">
              <span class="stage-icon">🎮</span>
              <div class="stage-label-group">
                <strong>Practice</strong>
                <small>Apply what you've learned</small>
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

      const activeLessonForTitle = nextLesson || mod.lessons[0];
      const lessonTitleDisplay = (index === 0) ? `Lesson 1: What is a Stock?` : `Lesson ${index + 1}.1: ${activeLessonForTitle.title}`;
      const chapterDescDisplay = islandMeta[index]?.desc || mod.description;

      // Render into Details Aside Element (Matching Image A structure)
      detailsContainer.innerHTML = `
        <div class="chapter-card-header">
          <span class="chapter-meta-tag">Chapter ${index + 1} &bull; Lesson ${Math.min(doneCount + 1, mod.lessons.length)} of ${mod.lessons.length}</span>
          <h2 class="chapter-main-title">
            <span class="play-icon-badge">▶</span> ${lessonTitleDisplay}
          </h2>
          <p class="chapter-description">${chapterDescDisplay}</p>
        </div>
        
        ${previewGraphicHtml}

        ${stagesNavHtml}

        ${primaryCtaHtml}

        <div class="journey-lessons-wrapper" style="margin-top: 14px; border-top: 1px solid var(--border-subtle); padding-top: 10px;">
          <h3 class="lessons-subheading" style="font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 8px;">
            Chapter Lessons (${doneCount}/${mod.lessons.length})
          </h3>
          <div class="journey-lessons">${lessonItemsHtml}</div>
        </div>
        
        <p class="note" style="margin-top: 10px;">Practice safely &bull; Virtual educational balance has zero real monetary value</p>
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
      islandBtn.setAttribute('data-island', String(i));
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

      // Purple Play button for active island
      const playBtnHtml = (i === 0 && !complete)
        ? `<a href="lesson.html?id=stock_basics_1" class="island-play-btn" aria-label="Start Lesson 1: What is a Stock?">▶</a>`
        : '';

      islandBtn.innerHTML = `
        <span class="island-number-circle">${i + 1}</span>
        <span class="island-title-pill">${islandMeta[i].title}</span>
        ${statusPillHtml}
        ${playBtnHtml}
      `;

      // Click listener to select island
      islandBtn.addEventListener('click', (e) => {
        // If clicking directly on the play button link, allow normal navigation
        if (e.target && e.target.closest('.island-play-btn')) return;
        showChapterDetails(i);
      });

      // 3D Tilt interaction on pointer move (respects prefers-reduced-motion)
      islandBtn.addEventListener('pointermove', (e) => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const rect = islandBtn.getBoundingClientRect();
        const tiltX = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
        const tiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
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

  // Expose for dynamic re-initialization on tab switch or course selection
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
