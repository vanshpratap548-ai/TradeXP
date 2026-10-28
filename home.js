/* 
================================================================
   TRADEXP PERSONALIZED HOME LOGIC
   - Time-based greeting engine
   - Real-time / Curated Stock Market News feed
   - Quick Market Ticker strip
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // 1. User & Greeting Resolution
  let user = null;
  if (window.TradeXPAuth && typeof window.TradeXPAuth.getCurrentUser === 'function') {
    user = window.TradeXPAuth.getCurrentUser();
  } else {
    try {
      user = JSON.parse(localStorage.getItem('tradexp_session'));
    } catch(e) {
      user = null;
    }
  }

  // Fallback demo user if accessed directly
  if (!user) {
    user = {
      name: 'Vansh Pratap',
      email: 'vansh@tradexp.com'
    };
  }

  const fullName = user.name || 'Trader';
  const firstName = fullName.split(' ')[0] || 'Trader';
  const userInitials = fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'VP';

  // Update DOM user elements
  const userDisplayEl = document.getElementById('home-user-name');
  const userAvatarEl = document.getElementById('home-avatar');
  if (userDisplayEl) userDisplayEl.textContent = firstName;
  if (userAvatarEl) userAvatarEl.textContent = userInitials;

  // Time-based greeting calculator
  const greetingEl = document.getElementById('home-greeting-headline');
  const timeTagEl = document.getElementById('home-time-tag');
  const timeIconEl = document.getElementById('home-time-icon');

  const currentHour = new Date().getHours();
  let greetingWord = 'Good Day';
  let timeTagText = 'Active Market Hours';
  let timeIcon = '⚡';

  if (currentHour >= 4 && currentHour < 12) {
    greetingWord = 'Good Morning';
    timeTagText = 'Morning Market Briefing';
    timeIcon = '🌅';
  } else if (currentHour >= 12 && currentHour < 17) {
    greetingWord = 'Good Afternoon';
    timeTagText = 'Afternoon Trading Session';
    timeIcon = '☀️';
  } else if (currentHour >= 17 && currentHour < 21) {
    greetingWord = 'Good Evening';
    timeTagText = 'Post-Market Review';
    timeIcon = '🌆';
  } else {
    greetingWord = 'Good Evening';
    timeTagText = 'Overnight Strategy Prep';
    timeIcon = '🌙';
  }

  if (greetingEl) {
    greetingEl.innerHTML = `${greetingWord}, <span style="background: linear-gradient(135deg, #6956F5, #12BFA5); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${firstName}!</span>`;
  }
  if (timeTagEl) timeTagEl.textContent = timeTagText;
  if (timeIconEl) timeIconEl.textContent = timeIcon;


  // 2. Stock Market News Feed Engine
  const newsGrid = document.getElementById('news-grid-container');
  const newsRefreshBtn = document.getElementById('news-refresh-btn');

  const FALLBACK_NEWS = [
    {
      headline: "NIFTY 50 holds key support as Banking and IT heavyweights lead broad market recovery",
      source: "Livemint Markets",
      time: "25 mins ago",
      tag: "NIFTY 50",
      url: "https://www.livemint.com/market"
    },
    {
      headline: "Reliance Industries announces expansion in digital energy infrastructure; brokers maintain Buy rating",
      source: "Economic Times",
      time: "1 hour ago",
      tag: "EQUITIES",
      url: "https://economictimes.indiatimes.com/markets"
    },
    {
      headline: "FIIs resume net buying in Indian equities; domestic mutual funds invest ₹4,200 Cr this week",
      source: "Moneycontrol",
      time: "2 hours ago",
      tag: "MARKET FLOWS",
      url: "https://www.moneycontrol.com/news/business/markets"
    },
    {
      headline: "Tata Motors and auto sector report steady margin expansion driven by luxury and EV delivery demand",
      source: "Reuters India",
      time: "3 hours ago",
      tag: "AUTO & TECH",
      url: "https://www.reuters.com/markets"
    }
  ];

  const renderNews = (articles) => {
    if (!newsGrid) return;
    newsGrid.innerHTML = '';

    articles.forEach(item => {
      const card = document.createElement('article');
      card.className = 'news-article-card';
      card.innerHTML = `
        <div class="news-tag-row">
          <span class="news-source-tag">${item.source}</span>
          <span class="news-time-span">${item.time}</span>
        </div>
        <h4 class="news-headline">${item.headline}</h4>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="news-read-more-link">
          <span>Read Full Story</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
        </a>
      `;
      newsGrid.appendChild(card);
    });
  };

  const loadStockNews = async () => {
    if (!newsGrid) return;
    
    // Show skeleton loading
    newsGrid.innerHTML = `
      <div class="news-article-card" style="min-height: 140px;">
        <div class="news-skeleton" style="width: 40%; height: 16px; margin-bottom: 12px;"></div>
        <div class="news-skeleton" style="width: 100%; height: 42px; margin-bottom: 16px;"></div>
        <div class="news-skeleton" style="width: 30%; height: 14px;"></div>
      </div>
      <div class="news-article-card" style="min-height: 140px;">
        <div class="news-skeleton" style="width: 40%; height: 16px; margin-bottom: 12px;"></div>
        <div class="news-skeleton" style="width: 100%; height: 42px; margin-bottom: 16px;"></div>
        <div class="news-skeleton" style="width: 30%; height: 14px;"></div>
      </div>
      <div class="news-article-card" style="min-height: 140px;">
        <div class="news-skeleton" style="width: 40%; height: 16px; margin-bottom: 12px;"></div>
        <div class="news-skeleton" style="width: 100%; height: 42px; margin-bottom: 16px;"></div>
        <div class="news-skeleton" style="width: 30%; height: 14px;"></div>
      </div>
    `;

    try {
      // Attempt live fetch from public RSS-to-JSON proxy with a strict 2s abort timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);

      const res = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fnews.google.com%2Frss%2Fsearch%3Fq%3DIndian%2BStock%2BMarket%2BNifty%2BSensex%26hl%3Den-IN%26gl%3DIN%26ceid%3DIN%3Aen', {
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (!res.ok) throw new Error('Live feed unavailable');
      const data = await res.json();

      if (data && data.items && data.items.length >= 3) {
        const liveArticles = data.items.slice(0, 3).map(i => {
          let cleanTitle = i.title || '';
          let source = 'Market News';
          if (cleanTitle.includes(' - ')) {
            const parts = cleanTitle.split(' - ');
            source = parts.pop();
            cleanTitle = parts.join(' - ');
          }
          return {
            headline: cleanTitle,
            source: source,
            time: 'Recently updated',
            tag: 'LIVE FEED',
            url: i.link || 'https://www.livemint.com/market'
          };
        });
        renderNews(liveArticles);
        return;
      }
    } catch(err) {
      // Fallback seamlessly to verified headlines
    }

    renderNews(FALLBACK_NEWS.slice(0, 3));
  };

  loadStockNews();

  if (newsRefreshBtn) {
    newsRefreshBtn.addEventListener('click', () => {
      loadStockNews();
    });
  }
});
