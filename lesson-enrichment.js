/* Phase 2: Learning enrichment for verified first-lesson video and ownership practice. */
(() => {
  'use strict';
  const id=new URLSearchParams(location.search).get('id')||'stock_basics_1';
  if(id!=='stock_basics_1') return; // quality-first pilot; no invented videos for other lessons
  const videos=[
    {title:'What is a Share? (Hindi)',creator:'Samco Securities',id:'Hamu6UGrFFE',note:'Simple explanation of fractional ownership',lang:'Hindi'},
    {title:'Basics of Share Market (Hindi)',creator:'Samco Securities',id:'28U8FvJZIiA',note:'Start at 05:01 for “What is a Share?”',lang:'Hindi'}
  ];
  window.TradeXPCuratedVideos=Object.freeze(videos);
  const create=()=>{
    const stepper=document.querySelector('.lesson-stepper-panel');
    const stage=document.getElementById('lesson-stages-nav');
    if(!stepper||!stage) return;
    const wrapper=document.createElement('section');wrapper.id='lesson-enrichment';wrapper.className='lesson-enrichment';wrapper.setAttribute('aria-label','Learning resources and hands-on ownership simulator');
    wrapper.innerHTML=`<div class="enrichment-intro"><span class="enrich-eyebrow">🚀 YOUR FIRST MISSION</span><h2>Become a virtual shareholder</h2><p>A stock is a small unit of ownership in a company. You do not lend money to a company when you buy its shares—you own a fraction of it, and its market value can go up or down.</p></div>
      <div class="enrichment-tabs" role="tablist" aria-label="Lesson resources">
        <button class="enrich-tab active" data-tab="learn" type="button" role="tab" aria-selected="true">📖 Learn</button>
        <button class="enrich-tab" data-tab="watch" type="button" role="tab" aria-selected="false">▶ Watch</button>
        <button class="enrich-tab" data-tab="practice" type="button" role="tab" aria-selected="false">🎮 Practice</button>
      </div>
      <div class="enrich-panel" data-panel="learn">
        <h3>The company-as-a-pizza idea 🍕</h3><p>Imagine ABC Ltd. is divided into 10,000 equal shares. Buying 100 shares means you own <strong>1%</strong> of those shares. As an owner, you may benefit from price appreciation and dividends, but both returns and losses are possible.</p>
        <div class="enrich-key-points"><span>🏢 Share = ownership</span><span>📈 Price can change</span><span>⚠️ Profit is never guaranteed</span></div>
        <p class="enrich-disclaimer">Illustrative numbers only. Share ownership does not mean controlling daily management of the company.</p>
      </div>
      <div class="enrich-panel" data-panel="watch" hidden>
        <p>These free videos are from the original creators. Watch here when embedding is allowed, or open on YouTube. No scraped, unverified playlist links.</p>
        <div class="enrich-video-grid">${videos.map(v=>`<article class="enrich-video" data-video="${v.id}">
          <div class="video-preview"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg"><button class="play-source" type="button" aria-label="Load ${v.title} on YouTube">▶ Play video</button></div>
          <h4>${v.title}</h4><p>${v.creator} · ${v.lang}</p><p>${v.note}</p>
          <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a></article>`).join('')}</div>
        <p class="enrich-disclaimer">Videos belong to their creators. YouTube may restrict embedded playback; the direct links remain available.</p>
      </div>
      <div class="enrich-panel" data-panel="practice" hidden>
        <h3>Interactive ownership lab 🧮</h3>
        <p>ABC Ltd. has <strong>10,000 shares</strong> priced at <strong>₹100 each</strong>. Move the slider to purchase virtual shares.</p>
        <label for="ownership-shares">How many shares would you buy? <strong><output id="ownership-shares-out">100 shares</output></strong></label>
        <input type="range" id="ownership-shares" min="0" max="1000" step="10" value="100">
        <div class="ownership-metrics"><div><small>OWNERSHIP</small><strong id="ownership-percent">1.00%</strong></div><div><small>VIRTUAL COST</small><strong id="ownership-cost">₹10,000</strong></div><div><small>IF PRICE FALLS 20%</small><strong id="ownership-down">₹8,000</strong></div></div>
        <div class="ownership-question"><p><strong>Quick check:</strong> If you hold 250 of 10,000 shares, what fraction of the company do you own?</p>
          <button class="ownership-answer" data-correct="false" type="button">0.25%</button><button class="ownership-answer" data-correct="true" type="button">2.5%</button><button class="ownership-answer" data-correct="false" type="button">25%</button><p id="ownership-feedback" role="status" aria-live="polite"></p></div>
        <p class="enrich-disclaimer">This lab is educational, not a live market quote or an investment recommendation.</p>
      </div>`;
    stage.insertAdjacentElement('beforebegin',wrapper);
    wrapper.querySelectorAll('.enrich-tab').forEach(b=>b.addEventListener('click',()=>{
      wrapper.querySelectorAll('.enrich-tab').forEach(t=>{const active=t===b;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));});
      wrapper.querySelectorAll('.enrich-panel').forEach(p=>p.hidden=p.dataset.panel!==b.dataset.tab);
    }));
    wrapper.querySelectorAll('.play-source').forEach(button=>button.addEventListener('click',()=>{
      const card=button.closest('.enrich-video'),videoId=card.dataset.video;
      if(!videos.some(v=>v.id===videoId))return;
      const div=card.querySelector('.video-preview');
      const iframe=document.createElement('iframe');iframe.loading='lazy';iframe.src='https://www.youtube-nocookie.com/embed/'+videoId;iframe.title=videos.find(v=>v.id===videoId).title;iframe.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;div.replaceChildren(iframe);
    }));
    const slider=document.getElementById('ownership-shares');
    const fmt=n=>'₹'+n.toLocaleString('en-IN');
    const update=()=>{const shares=Number(slider.value);document.getElementById('ownership-shares-out').textContent=shares+' shares';document.getElementById('ownership-percent').textContent=(shares/100).toFixed(2)+'%';document.getElementById('ownership-cost').textContent=fmt(shares*100);document.getElementById('ownership-down').textContent=fmt(shares*80);};
    slider.addEventListener('input',update);update();
    wrapper.querySelectorAll('.ownership-answer').forEach(btn=>btn.addEventListener('click',()=>{
      const correct=btn.dataset.correct==='true';
      document.getElementById('ownership-feedback').textContent=correct?'✅ Correct! 250 ÷ 10,000 × 100 = 2.5%.':'Try again: divide 250 shares by 10,000 total shares, then multiply by 100.';
    }));
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',create,{once:true});else create();
})();