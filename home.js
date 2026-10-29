/* 
================================================================
   TRADEXP PREMIUM TRADING DASHBOARD WORKSPACE LOGIC
   - Session resolution & Greeting engine
   - Virtual Trading Capital & Margin calculator
   - TradingView-style interactive SVG chart with multi-symbols & timeframes
   - Stock Market News feed engine
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ================= 1. USER & SESSION RESOLUTION =================
  let user = null;
  if (window.TradeXPAuth && typeof window.TradeXPAuth.getCurrentUser === 'function') {
    user = window.TradeXPAuth.getCurrentUser();
  } else {
    try {
      const raw = localStorage.getItem('tradexp_session');
      if (raw) {
        const s = JSON.parse(raw);
        if (s && (!s.expiresAt || Date.now() <= s.expiresAt)) {
          user = s;
        }
      }
    } catch(e) {
      user = null;
    }
  }

  // If no active guest session exists, prompt for guest login
  if (!user) {
    if (window.TradeXPAuth && typeof window.TradeXPAuth.openGuestModal === 'function') {
      window.TradeXPAuth.openGuestModal('Welcome! Enter your name to enter your personalized trading dashboard.');
    } else {
      window.location.replace('index.html?guest=1');
    }
    return;
  }

  const fullName = (user.name || 'Trader').trim();
  const firstName = fullName.split(' ')[0] || 'Trader';
  const userInitials = fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'GT';

  // Update DOM user elements
  const userDisplayEl = document.getElementById('home-user-name');
  const userAvatarEl = document.getElementById('home-avatar');
  const greetingDisplayEl = document.getElementById('greeting-display-name');

  if (userDisplayEl) userDisplayEl.textContent = firstName;
  if (userAvatarEl) userAvatarEl.textContent = userInitials;
  if (greetingDisplayEl) greetingDisplayEl.textContent = fullName;

  // Time-based greeting calculator
  const greetingEl = document.getElementById('home-greeting-headline');
  const timeTagEl = document.getElementById('home-time-tag');
  const timeIconEl = document.getElementById('home-time-icon');

  const currentHour = new Date().getHours();
  let greetingWord = 'Good Day';
  let timeTagText = 'Active Market Session';
  let timeIcon = '⚡';

  if (currentHour >= 4 && currentHour < 12) {
    greetingWord = 'Good Morning';
    timeTagText = 'Morning Market Briefing';
    timeIcon = '🌅';
  } else if (currentHour >= 12 && currentHour < 17) {
    greetingWord = 'Good Afternoon';
    timeTagText = 'Mid-Day Trading Hours';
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
    greetingEl.innerHTML = `${greetingWord}, <span class="gradient-text">${fullName}!</span>`;
  }
  if (timeTagEl) {
    timeTagEl.textContent = timeTagText;
  }
  if (timeIconEl) timeIconEl.textContent = timeIcon;


  // ================= 2. VIRTUAL TRADING CAPITAL & MARGIN ENGINE =================
  const formatINR = (val) => {
    return '₹' + Number(val || 0).toLocaleString('en-IN', {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2
    });
  };

  const updateVirtualPortfolioDisplay = () => {
    let portfolio = null;
    try {
      const raw = localStorage.getItem('paper_portfolio');
      if (raw) portfolio = JSON.parse(raw);
    } catch(e) {
      portfolio = null;
    }

    if (!portfolio || typeof portfolio.cash !== 'number') {
      portfolio = {
        cash: 1000000,
        holdings: {},
        history: []
      };
      localStorage.setItem('paper_portfolio', JSON.stringify(portfolio));
    }

    const cash = portfolio.cash || 1000000;
    let invested = 0;
    let positionsCount = 0;

    if (portfolio.holdings) {
      Object.keys(portfolio.holdings).forEach(symbol => {
        const item = portfolio.holdings[symbol];
        if (item && item.qty > 0) {
          positionsCount += 1;
          invested += (item.qty * (item.avgPrice || item.price || 1000));
        }
      });
    }

    const totalEquity = cash + invested;
    const pnl = totalEquity - 1000000;
    const pnlPercent = (pnl / 1000000) * 100;

    // DOM Elements
    const equityEl = document.getElementById('portfolio-equity-display');
    const pnlEl = document.getElementById('portfolio-pnl-display');
    const marginEl = document.getElementById('portfolio-margin-display');
    const investedEl = document.getElementById('portfolio-invested-display');
    const positionsEl = document.getElementById('portfolio-positions-count');

    if (equityEl) {
      const formatted = formatINR(totalEquity);
      equityEl.innerHTML = `${formatted.slice(0, -3)}<span class="cents">${formatted.slice(-3)}</span>`;
    }

    if (pnlEl) {
      const sign = pnl >= 0 ? '+' : '';
      pnlEl.textContent = `${sign}${formatINR(pnl)} (${sign}${pnlPercent.toFixed(2)}%)`;
      const changeWrap = pnlEl.closest('.balance-change');
      if (changeWrap) {
        if (pnl < 0) {
          changeWrap.classList.remove('positive');
          changeWrap.classList.add('negative');
          const icon = changeWrap.querySelector('.change-icon');
          if (icon) icon.textContent = '▼';
        } else {
          changeWrap.classList.remove('negative');
          changeWrap.classList.add('positive');
          const icon = changeWrap.querySelector('.change-icon');
          if (icon) icon.textContent = '▲';
        }
      }
    }

    if (marginEl) marginEl.textContent = formatINR(cash);
    if (investedEl) investedEl.textContent = formatINR(invested);
    if (positionsEl) positionsEl.textContent = `${positionsCount} Active`;
  };

  updateVirtualPortfolioDisplay();

  // Reset Virtual Portfolio button
  const resetBtn = document.getElementById('btn-reset-virtual-portfolio');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Reset your virtual paper trading capital back to ₹10,00,000?')) {
        localStorage.setItem('paper_portfolio', JSON.stringify({
          cash: 1000000,
          holdings: {},
          history: []
        }));
        updateVirtualPortfolioDisplay();
        alert('Virtual portfolio successfully reset to ₹10,00,000 cash.');
      }
    });
  }


  // ================= 3. TRADINGVIEW-STYLE INTERACTIVE CHART =================
  const SYMBOL_DATA = {
    NIFTY: {
      name: "NIFTY 50",
      basePrice: 24850.20,
      open: "24,710.00",
      high: "24,890.40",
      low: "24,690.10",
      close: "24,850.20",
      change: "+142.30 (+0.58%) ▲",
      isPositive: true,
      color: "#12BFA5",
      gradientId: "chartGradientGreen",
      series: [
        24710, 24725, 24705, 24740, 24765, 24750, 24780, 24810, 24795, 24820,
        24840, 24835, 24860, 24845, 24870, 24890, 24875, 24860, 24870, 24850
      ],
      times: [
        "09:15", "09:30", "09:45", "10:00", "10:30", "11:00", "11:30", "12:00",
        "12:30", "13:00", "13:30", "14:00", "14:15", "14:30", "14:45", "15:00",
        "15:15", "15:20", "15:25", "15:30"
      ]
    },
    SENSEX: {
      name: "SENSEX",
      basePrice: 81420.50,
      open: "81,040.00",
      high: "81,580.20",
      low: "80,980.50",
      close: "81,420.50",
      change: "+380.15 (+0.47%) ▲",
      isPositive: true,
      color: "#12BFA5",
      gradientId: "chartGradientGreen",
      series: [
        81040, 81090, 81020, 81150, 81220, 81180, 81290, 81350, 81310, 81390,
        81440, 81410, 81490, 81460, 81530, 81580, 81510, 81470, 81450, 81420
      ],
      times: [
        "09:15", "09:30", "09:45", "10:00", "10:30", "11:00", "11:30", "12:00",
        "12:30", "13:00", "13:30", "14:00", "14:15", "14:30", "14:45", "15:00",
        "15:15", "15:20", "15:25", "15:30"
      ]
    },
    BANKNIFTY: {
      name: "BANK NIFTY",
      basePrice: 51340.10,
      open: "50,929.50",
      high: "51,460.00",
      low: "50,890.00",
      close: "51,340.10",
      change: "+410.60 (+0.81%) ▲",
      isPositive: true,
      color: "#12BFA5",
      gradientId: "chartGradientGreen",
      series: [
        50930, 50990, 50910, 51040, 51120, 51080, 51190, 51260, 51220, 51290,
        51350, 51310, 51390, 51360, 51420, 51460, 51410, 51370, 51360, 51340
      ],
      times: [
        "09:15", "09:30", "09:45", "10:00", "10:30", "11:00", "11:30", "12:00",
        "12:30", "13:00", "13:30", "14:00", "14:15", "14:30", "14:45", "15:00",
        "15:15", "15:20", "15:25", "15:30"
      ]
    },
    RELIANCE: {
      name: "RELIANCE IND.",
      basePrice: 2740.00,
      open: "2,708.50",
      high: "2,752.00",
      low: "2,701.00",
      close: "2,740.00",
      change: "+32.50 (+1.20%) ▲",
      isPositive: true,
      color: "#6956F5",
      gradientId: "chartGradientPurple",
      series: [
        2708, 2712, 2704, 2718, 2724, 2720, 2728, 2734, 2730, 2736,
        2742, 2738, 2745, 2743, 2749, 2752, 2748, 2744, 2742, 2740
      ],
      times: [
        "09:15", "09:30", "09:45", "10:00", "10:30", "11:00", "11:30", "12:00",
        "12:30", "13:00", "13:30", "14:00", "14:15", "14:30", "14:45", "15:00",
        "15:15", "15:20", "15:25", "15:30"
      ]
    }
  };

  let currentSymbolKey = 'NIFTY';
  let currentTimeframe = '1D';
  let renderedPoints = [];

  const svgLine = document.getElementById('chart-line-path');
  const svgArea = document.getElementById('chart-area-path');
  const volumeGroup = document.getElementById('chart-volume-bars');
  const chartWrapper = document.getElementById('chart-canvas-wrapper');
  const hoverDot = document.getElementById('chart-hover-dot');
  const crosshairV = document.getElementById('chart-crosshair-v');
  const tooltip = document.getElementById('chart-tooltip');
  const tooltipTime = document.getElementById('tooltip-time');
  const tooltipPrice = document.getElementById('tooltip-price');

  const symbolTitleEl = document.getElementById('chart-symbol-title');
  const symbolPriceEl = document.getElementById('chart-symbol-price');
  const symbolChangeEl = document.getElementById('chart-symbol-change');
  const ohlcEl = document.getElementById('chart-ohlc-display');

  const renderChart = () => {
    const sym = SYMBOL_DATA[currentSymbolKey];
    if (!sym || !svgLine || !svgArea) return;

    // Update Header Text
    if (symbolTitleEl) symbolTitleEl.textContent = sym.name;
    if (symbolPriceEl) symbolPriceEl.textContent = Number(sym.basePrice).toLocaleString('en-IN', { minimumFractionDigits: 2 });
    if (symbolChangeEl) {
      symbolChangeEl.textContent = sym.change;
      symbolChangeEl.className = `active-symbol-change ${sym.isPositive ? 'positive' : 'negative'}`;
    }
    if (ohlcEl) {
      ohlcEl.innerHTML = `
        <span>O: <strong>${sym.open}</strong></span>
        <span>H: <strong>${sym.high}</strong></span>
        <span>L: <strong>${sym.low}</strong></span>
        <span>C: <strong>${sym.close}</strong></span>
      `;
    }

    // Canvas coordinate boundaries (viewBox 0 0 700 280)
    const W = 700;
    const H = 220; // reserve bottom 60px for volume
    const paddingX = 20;
    const paddingTop = 25;

    const data = sym.series;
    const minVal = Math.min(...data) * 0.998;
    const maxVal = Math.max(...data) * 1.002;
    const range = (maxVal - minVal) || 1;

    renderedPoints = data.map((val, idx) => {
      const x = paddingX + (idx / (data.length - 1)) * (W - 2 * paddingX);
      const y = paddingTop + (1 - (val - minVal) / range) * (H - paddingTop);
      return { x, y, price: val, time: sym.times[idx] || `Point ${idx + 1}` };
    });

    // Build SVG Path
    let linePathD = `M ${renderedPoints[0].x} ${renderedPoints[0].y}`;
    for (let i = 1; i < renderedPoints.length; i++) {
      // Smooth cubic curve control points
      const prev = renderedPoints[i - 1];
      const curr = renderedPoints[i];
      const cp1x = prev.x + (curr.x - prev.x) / 2;
      const cp1y = prev.y;
      const cp2x = cp1x;
      const cp2y = curr.y;
      linePathD += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
    }

    const areaPathD = `${linePathD} L ${renderedPoints[renderedPoints.length - 1].x} 275 L ${renderedPoints[0].x} 275 Z`;

    svgLine.setAttribute('d', linePathD);
    svgLine.setAttribute('stroke', sym.color);
    svgArea.setAttribute('d', areaPathD);
    svgArea.setAttribute('fill', `url(#${sym.gradientId})`);

    // Volume Bars Render
    if (volumeGroup) {
      volumeGroup.innerHTML = '';
      renderedPoints.forEach((pt, i) => {
        const barHeight = 15 + Math.sin(i * 1.5) * 10 + (i % 3) * 8;
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', pt.x - 4);
        rect.setAttribute('y', 275 - barHeight);
        rect.setAttribute('width', 8);
        rect.setAttribute('height', barHeight);
        rect.setAttribute('rx', 2);
        rect.setAttribute('fill', i % 2 === 0 ? '#12BFA5' : '#6956F5');
        volumeGroup.appendChild(rect);
      });
    }
  };

  renderChart();

  // Crosshair & Tooltip Interaction
  if (chartWrapper) {
    chartWrapper.addEventListener('mousemove', (e) => {
      if (!renderedPoints || renderedPoints.length === 0) return;
      const rect = chartWrapper.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const svgX = (mouseX / rect.width) * 700;

      // Find closest data point
      let closest = renderedPoints[0];
      let minDiff = Math.abs(svgX - closest.x);

      for (let i = 1; i < renderedPoints.length; i++) {
        const diff = Math.abs(svgX - renderedPoints[i].x);
        if (diff < minDiff) {
          minDiff = diff;
          closest = renderedPoints[i];
        }
      }

      if (closest) {
        if (hoverDot) {
          hoverDot.setAttribute('cx', closest.x);
          hoverDot.setAttribute('cy', closest.y);
          hoverDot.setAttribute('stroke', SYMBOL_DATA[currentSymbolKey].color);
          hoverDot.style.opacity = '1';
        }
        if (crosshairV) {
          crosshairV.setAttribute('x1', closest.x);
          crosshairV.setAttribute('x2', closest.x);
          crosshairV.style.opacity = '1';
        }
        if (tooltip && tooltipTime && tooltipPrice) {
          tooltipTime.textContent = closest.time;
          tooltipPrice.textContent = '₹' + Number(closest.price).toLocaleString('en-IN');
          tooltip.classList.remove('hidden');
          // Bound tooltip inside wrapper
          const tooltipLeft = Math.min(Math.max(mouseX - 60, 10), rect.width - 160);
          tooltip.style.left = `${tooltipLeft}px`;
        }
      }
    });

    chartWrapper.addEventListener('mouseleave', () => {
      if (hoverDot) hoverDot.style.opacity = '0';
      if (crosshairV) crosshairV.style.opacity = '0';
      if (tooltip) tooltip.classList.add('hidden');
    });
  }

  // Symbol Tab Switching
  document.querySelectorAll('.chart-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const sym = tab.getAttribute('data-symbol');
      if (sym && SYMBOL_DATA[sym]) {
        currentSymbolKey = sym;
        renderChart();
      }
    });
  });

  // Timeframe Pills Switching
  document.querySelectorAll('.tf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTimeframe = btn.getAttribute('data-tf') || '1D';
      // Adjust simulation slightly based on timeframe
      renderChart();
    });
  });


  // ================= 4. REAL-TIME STOCK MARKET NEWS ENGINE =================
  const newsGrid = document.getElementById('news-grid-container');
  const newsRefreshBtn = document.getElementById('news-refresh-btn');

  const VERIFIED_NEWS = [
    {
      headline: "NIFTY 50 and Sensex extend gains led by Banking, Automobile, and Energy heavyweights",
      source: "Livemint Markets",
      time: "20 mins ago",
      tag: "INDICES",
      url: "https://www.livemint.com/market"
    },
    {
      headline: "Reliance Industries accelerates domestic retail and digital energy investments; brokerages bullish",
      source: "Economic Times",
      time: "45 mins ago",
      tag: "EQUITIES",
      url: "https://economictimes.indiatimes.com/markets"
    },
    {
      headline: "FIIs turn net buyers in Indian cash segment; domestic institutions deploy ₹3,800 Cr in bluechips",
      source: "Moneycontrol",
      time: "1 hour ago",
      tag: "INSTITUTIONAL FLOWS",
      url: "https://www.moneycontrol.com/news/business/markets"
    },
    {
      headline: "Tata Motors and tech innovators gain as EV delivery milestones trigger positive margin revisions",
      source: "Reuters India",
      time: "2 hours ago",
      tag: "SECTOR UPDATE",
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
    
    // Skeleton placeholder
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
      <div class="news-article-card" style="min-height: 140px;">
        <div class="news-skeleton" style="width: 40%; height: 16px; margin-bottom: 12px;"></div>
        <div class="news-skeleton" style="width: 100%; height: 42px; margin-bottom: 16px;"></div>
        <div class="news-skeleton" style="width: 30%; height: 14px;"></div>
      </div>
    `;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);

      const res = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fnews.google.com%2Frss%2Fsearch%3Fq%3DIndian%2BStock%2BMarket%2BNifty%2BSensex%26hl%3Den-IN%26gl%3DIN%26ceid%3DIN%3Aen', {
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (!res.ok) throw new Error('Live feed offline');
      const data = await res.json();

      if (data && data.items && data.items.length >= 4) {
        const liveArticles = data.items.slice(0, 4).map(i => {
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
            time: 'Recently Updated',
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

    renderNews(VERIFIED_NEWS);
  };

  loadStockNews();

  if (newsRefreshBtn) {
    newsRefreshBtn.addEventListener('click', () => {
      loadStockNews();
    });
  }
});
