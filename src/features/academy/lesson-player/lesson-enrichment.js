/* Phase 2: Learning enrichment for verified first-lesson video and ownership practice. */
(() => {
  'use strict';
  const id = new URLSearchParams(location.search).get('id') || 'stock_basics_1';
  if (id !== 'stock_basics_1') return; // quality-first pilot; no invented videos for other lessons

  const videos = [
    { title: 'What is a Share? (Hindi)', creator: 'Samco Securities', id: 'Hamu6UGrFFE', note: 'Simple explanation of fractional ownership', lang: 'Hindi' },
    { title: 'Basics of Share Market (Hindi)', creator: 'Samco Securities', id: '28U8FvJZIiA', note: 'Start at 05:01 for “What is a Share?”', lang: 'Hindi' }
  ];
  window.TradeXPCuratedVideos = Object.freeze(videos);

  const initEnrichment = () => {
    // If the unified 4-stage player already exists in lesson.html, enhance its native elements
    const existing = document.getElementById('lesson-enrichment');
    if (existing) {
      existing.querySelectorAll('.play-source').forEach(button => {
        button.addEventListener('click', () => {
          const card = button.closest('.enrich-video');
          const videoId = card?.dataset?.video;
          if (!videoId || !videos.some(v => v.id === videoId)) return;
          const previewDiv = card.querySelector('.video-preview');
          if (!previewDiv) return;
          const found = videos.find(v => v.id === videoId);
          const iframe = document.createElement('iframe');
          iframe.loading = 'lazy';
          iframe.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?autoplay=1';
          iframe.title = found ? found.title : 'YouTube Video';
          iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
          iframe.allowFullscreen = true;
          iframe.style.width = '100%';
          iframe.style.height = '100%';
          iframe.style.border = 'none';
          previewDiv.replaceChildren(iframe);
        });
      });
      return;
    }

    // Fallback legacy injector if rendered inside legacy DOM with stages-nav
    const stage = document.getElementById('lesson-stages-nav');
    if (!stage) return;
    const wrapper = document.createElement('section');
    wrapper.id = 'lesson-enrichment';
    wrapper.className = 'lesson-enrichment';
    wrapper.setAttribute('aria-label', 'Learning resources and hands-on ownership simulator');
    wrapper.innerHTML = `
      <div class="enrich-panel" data-panel="watch">
        <div class="enrich-video-grid">${videos.map(v => `<article class="enrich-video" data-video="${v.id}">
          <div class="video-preview"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg"><button class="play-source" type="button" aria-label="Load ${v.title} on YouTube">▶ Play video</button></div>
          <h4>${v.title}</h4>
          <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>
        </article>`).join('')}</div>
      </div>
      <div class="enrich-panel" data-panel="practice">
        <input type="range" id="ownership-shares" min="0" max="1000" step="10" value="100">
        <span id="ownership-percent">1.00%</span>
        <button class="ownership-answer" data-correct="true" type="button">2.5%</button>
        <p id="ownership-feedback"></p>
      </div>
    `;
    stage.insertAdjacentElement('beforebegin', wrapper);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEnrichment, { once: true });
  } else {
    initEnrichment();
  }
})();
