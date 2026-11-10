/**
 * TradeXP Learning Hub - Free Video Resources Hub Logic
 * Features:
 * - 8 Educational categories
 * - Search by keyword, title, creator
 * - Language (English/Hindi) & Level filters
 * - YouTube official IFrame player modal
 * - Bookmark / Save for Later with localStorage persistence
 */

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. THEME TOGGLE (UNIFIED) =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.TradeXPTheme && typeof window.TradeXPTheme.toggleTheme === 'function') {
        window.TradeXPTheme.toggleTheme();
      } else {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const target = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', target);
        localStorage.setItem('theme', target);
        localStorage.setItem('tradexp_theme', target);
      }
    });
  }

  // ================= 2. SAVED BOOKMARKS STATE =================
  let savedVideos = [];
  try {
    savedVideos = JSON.parse(localStorage.getItem('tradexp_saved_videos')) || [];
  } catch(e) {
    savedVideos = [];
  }

  const savedCountBadge = document.getElementById('saved-count-badge');
  const updateSavedBadge = () => {
    if (savedCountBadge) savedCountBadge.textContent = savedVideos.length.toString();
  };
  updateSavedBadge();

  // ================= 3. FILTER STATE =================
  let currentCategory = 'all';
  let currentLang = 'all';
  let currentLevel = 'all';
  let searchQuery = '';
  let currentSort = 'recommended';
  let showSavedOnly = false;

  const videosList = (window.LEARNING_HUB_DB && window.LEARNING_HUB_DB.length > 0) 
    ? window.LEARNING_HUB_DB 
    : [];

  const videosGrid = document.getElementById('hub-videos-grid');
  const emptyState = document.getElementById('hub-empty-state');
  const visibleCountEl = document.getElementById('visible-videos-count');
  const searchInput = document.getElementById('hub-search-input');
  const searchClearBtn = document.getElementById('hub-search-clear');
  const langSelect = document.getElementById('hub-lang-filter');
  const levelSelect = document.getElementById('hub-level-filter');
  const sortSelect = document.getElementById('hub-sort-select');
  const categoryPills = document.querySelectorAll('.category-pill');
  const btnShowSaved = document.getElementById('btn-show-saved');
  const btnResetFilters = document.getElementById('btn-reset-filters');

  // Unknown video runtimes stay last; never invent exact durations.
  const parseDuration = (str) => {
    if (!str) return null;
    const parts = str.split(':').map(Number);
    if (parts.length === 2 && parts.every(Number.isFinite)) return parts[0] * 60 + parts[1];
    if (parts.length === 3 && parts.every(Number.isFinite)) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    const approximate = str.match(/^(\\d+)\\+?\\s*min/i);
    return approximate ? Number(approximate[1]) * 60 : null;
  };
  const compareDuration = (a,b,longest=false)=>{
    const x=parseDuration(a.duration), y=parseDuration(b.duration);
    if(x===null) return y===null?0:1;
    if(y===null) return -1;
    return longest ? y-x : x-y;
  };

  // Render Videos
  const renderVideos = () => {
    let filtered = videosList.filter(v => {
      // Category filter
      if (currentCategory !== 'all' && v.category !== currentCategory) return false;
      // Language filter
      if (currentLang !== 'all' && v.language !== currentLang) return false;
      // Level filter
      if (currentLevel !== 'all' && v.level !== currentLevel) return false;
      // Saved only
      if (showSavedOnly && !savedVideos.includes(v.id)) return false;

      // Search query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesTitle = v.title.toLowerCase().includes(q);
        const matchesCreator = v.creator.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q);
        const matchesCategory = v.category.toLowerCase().includes(q);
        const matchesDesc = (v.description || '').toLowerCase().includes(q);
        const matchesTakeaways = (v.keyTakeaways || []).some(t => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCreator && !matchesCategory && !matchesDesc && !matchesTakeaways) {
          return false;
        }
      }

      return true;
    });

    // Sorting
    if (currentSort === 'duration_short') {
      filtered.sort((a, b) => compareDuration(a,b));
    } else if (currentSort === 'duration_long') {
      filtered.sort((a, b) => compareDuration(a,b,true));
    } else if (currentSort === 'title') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    // Update count
    if (visibleCountEl) visibleCountEl.textContent = filtered.length.toString();

    // Empty state
    if (filtered.length === 0) {
      if (videosGrid) videosGrid.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    // Build Cards
    let html = '';
    filtered.forEach(video => {
      const isSaved = savedVideos.includes(video.id);
      const levelClass = (video.level || 'beginner').toLowerCase();

      html += `
        <div class="video-card" data-video-id="${video.id}">
          <div class="video-thumb-wrapper" data-action="watch">
            <img class="video-thumb-img" src="${video.thumbnail}" alt="${video.title}" loading="lazy">
            <div class="video-play-overlay">
              <div class="play-circle-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
              </div>
            </div>
            <span class="video-category-tag">${video.category}</span>
            <span class="video-duration-tag">⏱️ ${video.duration}</span>
          </div>

          <div class="video-card-body">
            <div class="video-creator-row">
              <span class="video-channel-name">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                ${video.creator}
              </span>
              <button type="button" class="bookmark-btn ${isSaved ? 'saved' : ''}" data-video-id="${video.id}" title="${isSaved ? 'Remove from Saved' : 'Save for Later'}">
                ${isSaved ? '🔖' : '🏷️'}
              </button>
            </div>

            <h3 class="video-card-title" title="${video.title}">${video.title}</h3>
            <p class="video-card-desc">${video.description || ''}</p>

            <div class="video-card-meta">
              <span class="video-level-pill ${levelClass}">${video.level}</span>
              <span class="video-lang-pill">🗣️ ${video.language}</span>
            </div>

            <button type="button" class="btn-watch-video" data-action="watch">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              Watch Video
            </button>
          </div>
        </div>
      `;
    });

    if (videosGrid) videosGrid.innerHTML = html;

    // Attach card event listeners
    attachCardListeners();
  };

  // Attach card event listeners
  const attachCardListeners = () => {
    // Watch video buttons and thumbnails
    const watchTriggers = document.querySelectorAll('[data-action="watch"]');
    watchTriggers.forEach(el => {
      el.addEventListener('click', (e) => {
        const card = el.closest('.video-card');
        if (card) {
          const videoId = card.getAttribute('data-video-id');
          const video = videosList.find(v => v.id === videoId);
          if (video) openVideoModal(video);
        }
      });
    });

    // Bookmark buttons
    const bookmarkBtns = document.querySelectorAll('.bookmark-btn');
    bookmarkBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const videoId = btn.getAttribute('data-video-id');
        toggleBookmark(videoId, btn);
      });
    });
  };

  // Bookmark toggle
  const toggleBookmark = (videoId, btn) => {
    const idx = savedVideos.indexOf(videoId);
    if (idx === -1) {
      savedVideos.push(videoId);
      btn.classList.add('saved');
      btn.textContent = '🔖';
      btn.title = 'Remove from Saved';
    } else {
      savedVideos.splice(idx, 1);
      btn.classList.remove('saved');
      btn.textContent = '🏷️';
      btn.title = 'Save for Later';
      if (showSavedOnly) {
        renderVideos();
      }
    }
    localStorage.setItem('tradexp_saved_videos', JSON.stringify(savedVideos));
    updateSavedBadge();
  };

  // ================= 4. YOUTUBE EMBED MODAL =================
  const modal = document.getElementById('hub-video-modal');
  const modalChannelName = document.getElementById('modal-channel-name');
  const modalVideoTitle = document.getElementById('modal-video-title');
  const modalVideoDesc = document.getElementById('modal-video-desc');
  const modalMetaBadges = document.getElementById('modal-meta-badges');
  const modalDirectLink = document.getElementById('modal-direct-youtube-link');
  const playerWrapper = document.getElementById('youtube-player-wrapper');
  const btnCloseModal = document.getElementById('btn-close-video-modal');

  const openVideoModal = (video) => {
    if (!modal) return;

    if (modalChannelName) modalChannelName.textContent = `${video.creator} (${video.channel})`;
    if (modalVideoTitle) modalVideoTitle.textContent = video.title;
    if (modalVideoDesc) {
      let descText = video.description || '';
      if (video.keyTakeaways && video.keyTakeaways.length > 0) {
        descText += `<br><br><strong>Key Takeaways:</strong> &bull; ` + video.keyTakeaways.join(' &bull; ');
      }
      modalVideoDesc.innerHTML = descText;
    }

    if (modalMetaBadges) {
      modalMetaBadges.innerHTML = `
        <span class="category-pill" style="padding: 4px 10px; font-size: 0.75rem;">${video.category}</span>
        <span class="category-pill" style="padding: 4px 10px; font-size: 0.75rem;">${video.level}</span>
        <span class="category-pill" style="padding: 4px 10px; font-size: 0.75rem;">🗣️ ${video.language}</span>
        <span class="category-pill" style="padding: 4px 10px; font-size: 0.75rem;">⏱️ ${video.duration}</span>
      `;
    }

    if (modalDirectLink) {
      modalDirectLink.href = video.watchUrl || `https://www.youtube.com/watch?v=${video.youtubeId}`;
    }

    // Official YouTube IFrame embed with controls and modest branding
    if (playerWrapper) {
      playerWrapper.innerHTML = `
        <iframe 
          src="https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1" 
          title="${video.title}" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowfullscreen>
        </iframe>
      `;
    }

    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeVideoModal = () => {
    if (!modal) return;
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    if (playerWrapper) playerWrapper.innerHTML = ''; // stops playback cleanly
    document.body.style.overflow = '';
  };

  if (btnCloseModal) btnCloseModal.addEventListener('click', closeVideoModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeVideoModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.style.display === 'flex') {
      closeVideoModal();
    }
  });

  // ================= 5. FILTER HANDLERS =================
  // Category pills
  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.getAttribute('data-category');
      renderVideos();
    });
  });

  // Search input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (searchClearBtn) {
        searchClearBtn.style.display = searchQuery ? 'block' : 'none';
      }
      renderVideos();
    });
  }

  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      searchClearBtn.style.display = 'none';
      renderVideos();
    });
  }

  // Language select
  if (langSelect) {
    langSelect.addEventListener('change', (e) => {
      currentLang = e.target.value;
      renderVideos();
    });
  }

  // Level select
  if (levelSelect) {
    levelSelect.addEventListener('change', (e) => {
      currentLevel = e.target.value;
      renderVideos();
    });
  }

  // Sort select
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderVideos();
    });
  }

  // Saved only toggle
  if (btnShowSaved) {
    btnShowSaved.addEventListener('click', () => {
      showSavedOnly = !showSavedOnly;
      btnShowSaved.classList.toggle('active', showSavedOnly);
      renderVideos();
    });
  }

  // Reset all filters button
  if (btnResetFilters) {
    btnResetFilters.addEventListener('click', () => {
      currentCategory = 'all';
      currentLang = 'all';
      currentLevel = 'all';
      searchQuery = '';
      showSavedOnly = false;
      currentSort = 'recommended';

      if (searchInput) searchInput.value = '';
      if (searchClearBtn) searchClearBtn.style.display = 'none';
      if (langSelect) langSelect.value = 'all';
      if (levelSelect) levelSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'recommended';
      if (btnShowSaved) btnShowSaved.classList.remove('active');

      categoryPills.forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-category') === 'all');
      });

      renderVideos();
    });
  }

  // Initial render
  renderVideos();
});
