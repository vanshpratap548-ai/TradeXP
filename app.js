/* 
================================================================
   TRADEXP PREMIUM FINTECH LANDING PAGE SCRIPT
   Interactivity: Theme Switcher, Hero Tabs, Live Simulator, Quiz Engine
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. THEME SWITCHER (UNIFIED LIGHT DEFAULT) =================
  const themeToggle = document.getElementById('theme-toggle');
  let updateChartTheme = null;
  
  if (window.TradeXPTheme) {
    window.addEventListener('tradexp:themechange', (e) => {
      if (typeof updateChartTheme === 'function' && e.detail && e.detail.theme) {
        updateChartTheme(e.detail.theme);
      }
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.TradeXPTheme && typeof window.TradeXPTheme.toggleTheme === 'function') {
        const newTheme = window.TradeXPTheme.toggleTheme();
        if (typeof updateChartTheme === 'function') {
          updateChartTheme(newTheme);
        }
      } else {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        const targetTheme = cur === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', targetTheme);
        localStorage.setItem('theme', targetTheme);
        localStorage.setItem('tradexp_theme', targetTheme);
        if (typeof updateChartTheme === 'function') {
          updateChartTheme(targetTheme);
        }
      }
    });
  }


  // ================= 2. NAVBAR SCROLL EFFECT & MOBILE MENU =================
  const navbar = document.getElementById('navbar');
  const hamburgerToggle = document.getElementById('hamburger-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Add background blur/color on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Highlight active link based on scroll position
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  if (hamburgerToggle && navMenu) {
    hamburgerToggle.addEventListener('click', () => {
      hamburgerToggle.classList.toggle('active');
      navMenu.classList.toggle('mobile-open');
    });

    // Close mobile menu when links are clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerToggle.classList.remove('active');
        navMenu.classList.remove('mobile-open');
      });
    });
  }


  // ================= 3. SCROLL REVEAL (INTERSECTION OBSERVER) =================
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // ================= 4. STATS COUNT-UP ANIMATION =================
  const statsSection = document.getElementById('stats');
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  // Generic formatter using data-suffix attribute
  const formatStatNumber = (num, target, suffix) => {
    const formatted = num >= 1000 ? num.toLocaleString('en-IN') : num.toString();
    return formatted + (suffix || '');
  };

  const animateStats = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const suffix = stat.getAttribute('data-suffix') || '';
      const duration = 1800;
      const startTime = performance.now();

      const updateNumber = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(ease * target);
        stat.textContent = formatStatNumber(current, target, suffix);
        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          stat.textContent = formatStatNumber(target, target, suffix);
        }
      };
      requestAnimationFrame(updateNumber);
    });
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        animateStats();
        statsAnimated = true;
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }


  // ================= 5. INTERACTIVE TRADING SIMULATOR =================
  // Initial Simulation parameters
  let wallet = 1000000;
  let streak = 5;
  let xp = 450;
  let currentLevel = 2;
  const xpNeeded = 1000;
  let simulatorTradesCount = 0; // count user actions for Daily Mission check
  
  // Stock price simulation state (Last 8 coordinates for Reliance)
  let prices = [2410.50, 2420.20, 2415.90, 2435.10, 2422.20, 2458.90, 2432.40, 2450.00];
  let currentPrice = prices[prices.length - 1];
  let prevPrice = prices[prices.length - 2];

  // DOM elements
  const walletVal = document.getElementById('wallet-val');
  const streakVal = document.getElementById('streak-val');
  const streakBadge = document.getElementById('streak-badge');
  const xpVal = document.getElementById('xp-val');
  const xpProgressBar = document.getElementById('xp-progress-bar');
  const simPriceVal = document.getElementById('sim-price-val');
  const simChangeVal = document.getElementById('sim-change-val');
  const btnBuy = document.getElementById('btn-sim-buy');
  const btnSell = document.getElementById('btn-sim-sell');
  const simCard = document.getElementById('trading-simulator');
  const tvChartContainer = document.getElementById('tvchart');

  // ================= TRADINGVIEW LIGHTWEIGHT CHARTS SETUP =================
  let tvChart = null;
  let candlestickSeries = null;
  let latestCandle = null;
  let initialFirstClose = 2450.0;

  // Generate realistic fallback candlestick data (used if backend is offline or loading)
  const generateFallbackCandles = (ticker = 'RELIANCE.NS') => {
    const candles = [];
    let base = ticker.includes('TCS') ? 3850 : 2450;
    const now = Math.floor(Date.now() / 1000);
    const count = 40;
    for (let i = count; i >= 0; i--) {
      const time = now - (i * 900); // 15-minute intervals
      const drift = (Math.random() - 0.49) * 8;
      const open = parseFloat(base.toFixed(2));
      const close = parseFloat((base + drift).toFixed(2));
      const high = parseFloat((Math.max(open, close) + Math.random() * 4).toFixed(2));
      const low = parseFloat((Math.min(open, close) - Math.random() * 4).toFixed(2));
      base = close;
      candles.push({ time, open, high, low, close });
    }
    return candles;
  };

  // Initialize TradingView Chart with sleek Dark Theme matching Glassmorphism UI
  const initTradingViewChart = () => {
    try {
      if (!tvChartContainer || typeof LightweightCharts === 'undefined') {
        console.warn('TradingView LightweightCharts library or container not found.');
        return;
      }

      const lineStyle = (LightweightCharts.LineStyle && LightweightCharts.LineStyle.Dashed !== undefined)
        ? LightweightCharts.LineStyle.Dashed
        : 2;

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      updateChartTheme = (theme) => {
        if (!tvChart) return;
        const isL = theme === 'light';
        tvChart.applyOptions({
          layout: {
            textColor: isL ? '#475569' : '#94a3b8',
          },
          grid: {
            vertLines: { color: isL ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.05)' },
            horzLines: { color: isL ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.05)' },
          },
          rightPriceScale: {
            borderColor: isL ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)',
          },
          timeScale: {
            borderColor: isL ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)',
          },
          crosshair: {
            vertLine: {
              color: isL ? 'rgba(105, 86, 245, 0.35)' : 'rgba(139, 92, 246, 0.4)',
              width: 1,
              style: lineStyle,
            },
            horzLine: {
              color: isL ? 'rgba(105, 86, 245, 0.35)' : 'rgba(139, 92, 246, 0.4)',
              width: 1,
              style: lineStyle,
            },
          },
        });
      };

      tvChart = LightweightCharts.createChart(tvChartContainer, {
        width: tvChartContainer.clientWidth || 320,
        height: 250,
        layout: {
          background: { type: 'solid', color: 'transparent' },
          textColor: isLight ? '#475569' : '#94a3b8',
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: 11,
        },
        grid: {
          vertLines: { color: isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.05)' },
          horzLines: { color: isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.05)' },
        },
        crosshair: {
          vertLine: {
            color: isLight ? 'rgba(105, 86, 245, 0.35)' : 'rgba(139, 92, 246, 0.4)',
            width: 1,
            style: lineStyle,
          },
          horzLine: {
            color: isLight ? 'rgba(105, 86, 245, 0.35)' : 'rgba(139, 92, 246, 0.4)',
            width: 1,
            style: lineStyle,
          },
        },
        rightPriceScale: {
          borderColor: isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)',
          scaleMargins: {
            top: 0.15,
            bottom: 0.15,
          },
        },
        timeScale: {
          borderColor: isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)',
          timeVisible: true,
          secondsVisible: false,
        },
        handleScroll: { mouseWheel: true, pressedMouseMove: true },
        handleScale: { axisPressedMouseMove: true, mouseWheel: true, pinch: true },
      });

      const seriesOpts = {
        upColor: '#10b981',        // Emerald Green (Buy / Profit)
        downColor: '#ef4444',      // Red (Sell / Loss)
        borderVisible: false,
        wickUpColor: '#10b981',
        wickDownColor: '#ef4444',
      };

      // Support both LightweightCharts v4 (addCandlestickSeries) and v5 (addSeries)
      if (typeof tvChart.addCandlestickSeries === 'function') {
        candlestickSeries = tvChart.addCandlestickSeries(seriesOpts);
      } else if (typeof tvChart.addSeries === 'function' && LightweightCharts.CandlestickSeries) {
        candlestickSeries = tvChart.addSeries(LightweightCharts.CandlestickSeries, seriesOpts);
      }

      // Responsive Auto-Resize via ResizeObserver
      if (window.ResizeObserver) {
        const resizeObserver = new ResizeObserver((entries) => {
          if (!entries || entries.length === 0 || !entries[0].contentRect) return;
          const newWidth = entries[0].contentRect.width;
          if (newWidth > 0 && tvChart) {
            tvChart.applyOptions({ width: newWidth });
          }
        });
        resizeObserver.observe(tvChartContainer);
      }
    } catch (err) {
      console.error('Error initializing TradingView chart:', err);
    }
  };

  // Fetch Live Chart Data from Python FastAPI backend or Instant Market Simulation
  const loadLiveChart = async (ticker = 'RELIANCE.NS') => {
    // 1. Immediately render high-fidelity market candle series with zero latency
    const fallbackData = generateFallbackCandles(ticker);
    if (candlestickSeries) {
      candlestickSeries.setData(fallbackData);
      latestCandle = { ...fallbackData[fallbackData.length - 1] };
      initialFirstClose = fallbackData[0].close;
      currentPrice = latestCandle.close;
      if (simPriceVal) simPriceVal.textContent = `₹${currentPrice.toFixed(2)}`;
      if (tvChart) tvChart.timeScale().fitContent();
    }

    // 2. Fetch exchange-delayed candle data from Vercel Serverless API
    try {
      const cleanSymbol = ticker.replace('.NS', '').replace('^', '');
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      const response = await fetch(`/api/chart-data?symbol=${encodeURIComponent(cleanSymbol)}&range=1D`, {
        headers: { 'Accept': 'application/json' },
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        const payload = await response.json();
        const data = payload.candles || (Array.isArray(payload) ? payload : null);
        if (Array.isArray(data) && data.length > 0 && candlestickSeries) {
          candlestickSeries.setData(data);
          latestCandle = { ...data[data.length - 1] };
          initialFirstClose = data[0].close;
          currentPrice = latestCandle.close;
          if (simPriceVal) simPriceVal.textContent = `₹${currentPrice.toFixed(2)}`;
          if (tvChart) tvChart.timeScale().fitContent();
        }
      }
    } catch (err) {
      // Serverless API offline or rate-limited; fallback educational simulation stream remains active
    }
  };

  // Price Tick generator: simulates micro-ticks on the live candle
  const priceTick = () => {
    prevPrice = currentPrice;
    
    // Random fluctuation percentage between -0.4% and +0.45%
    const changePct = (Math.random() * 0.0085 - 0.004);
    currentPrice = parseFloat((currentPrice * (1 + changePct)).toFixed(2));
    
    // Update tickers
    simPriceVal.textContent = `₹${currentPrice.toFixed(2)}`;
    
    // Calculate total net change from first candle
    const totalChangePct = ((currentPrice - initialFirstClose) / initialFirstClose) * 100;
    const sign = totalChangePct >= 0 ? '+' : '';
    
    simChangeVal.textContent = `${sign}${totalChangePct.toFixed(2)}%`;
    simChangeVal.style.color = totalChangePct >= 0 ? 'var(--primary)' : 'var(--danger)';
    
    // Update live candle on TradingView chart
    if (candlestickSeries && latestCandle) {
      latestCandle.close = currentPrice;
      if (currentPrice > latestCandle.high) latestCandle.high = currentPrice;
      if (currentPrice < latestCandle.low) latestCandle.low = currentPrice;
      candlestickSeries.update(latestCandle);
    }
  };

  // Start pricing intervals
  let tickInterval = setInterval(priceTick, 2000);

  // Add XP function
  const addXP = (amount, clickEvent) => {
    xp += amount;
    if (xp >= xpNeeded) {
      xp = xp - xpNeeded;
      currentLevel++;
      
      const levelLabel = document.querySelector('.sim-level');
      if (levelLabel) {
        levelLabel.textContent = `LEVEL ${currentLevel} (${currentLevel === 3 ? 'ELITE' : 'LEGEND'})`;
        levelLabel.style.color = 'var(--primary)';
        setTimeout(() => levelLabel.style.color = 'var(--secondary)', 1500);
      }
    }
    
    // Update text and progress bar
    if (xpVal) xpVal.textContent = xp;
    if (xpProgressBar) xpProgressBar.style.width = `${(xp / xpNeeded) * 100}%`;

    // Create floating XP element at action point
    if (simCard) createXpPopup(amount, clickEvent);

    // Bump streak animation
    bumpStreak();

    // If Student Dashboard is currently visible, sync it instantly
    const hubViewEl = document.getElementById('hub-view');
    if (hubViewEl && hubViewEl.style.display === 'block') {
      syncHubData();
    }
  };

  const createXpPopup = (amount, event) => {
    const popup = document.createElement('div');
    popup.className = 'xp-popup';
    popup.textContent = `+${amount} XP`;
    
    // Calculate relative click inside simulator card
    if (!simCard) return;
    const rect = simCard.getBoundingClientRect();
    let x, y;
    
    if (event) {
      x = event.clientX - rect.left;
      y = event.clientY - rect.top - 20;
    } else {
      x = rect.width / 2;
      y = rect.height / 2;
    }

    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;
    
    simCard.appendChild(popup);
    
    setTimeout(() => {
      popup.remove();
    }, 800);
  };

  const bumpStreak = () => {
    if (streakVal) streakVal.textContent = streak;
    if (streakBadge) {
      streakBadge.classList.add('streak-bump');
      setTimeout(() => {
        streakBadge.classList.remove('streak-bump');
      }, 300);
    }
  };

  // Simulation transactions
  if (btnBuy) {
    btnBuy.addEventListener('click', (e) => {
      if (wallet >= currentPrice) {
        wallet = parseFloat((wallet - currentPrice).toFixed(2));
        if (walletVal) walletVal.textContent = `₹${wallet.toLocaleString('en-IN')}`;
        
        streak += 1;
        simulatorTradesCount++;
        addXP(10, e);
      }
    });
  }

  if (btnSell) {
    btnSell.addEventListener('click', (e) => {
      wallet = parseFloat((wallet + currentPrice).toFixed(2));
      if (walletVal) walletVal.textContent = `₹${wallet.toLocaleString('en-IN')}`;
      
      streak += 1;
      simulatorTradesCount++;
      addXP(10, e);
    });
  }

  // Initialize TradingView Interactive Chart
  initTradingViewChart();
  loadLiveChart('RELIANCE.NS');


  // ================= 6. HERO TABS: SIMULATOR VS STUDENT DASHBOARD (if present) =================
  const tabBtnSim = document.getElementById('tab-btn-sim');
  const tabBtnHub = document.getElementById('tab-btn-hub');
  const simView = document.getElementById('sim-view');
  const hubView = document.getElementById('hub-view');

  if (tabBtnSim && tabBtnHub && simView && hubView) {
    tabBtnSim.addEventListener('click', () => {
      tabBtnSim.classList.add('active');
      tabBtnHub.classList.remove('active');
      simView.style.display = 'block';
      hubView.style.display = 'none';
      if (tvChart && tvChartContainer) {
        setTimeout(() => {
          tvChart.applyOptions({ width: tvChartContainer.clientWidth });
          tvChart.timeScale().fitContent();
        }, 60);
      }
    });

    tabBtnHub.addEventListener('click', () => {
      tabBtnHub.classList.add('active');
      tabBtnSim.classList.remove('active');
      hubView.style.display = 'block';
      simView.style.display = 'none';
      syncHubData();
    });
  }

  // Sync Simulator variables with Dashboard Widgets
  const syncHubData = () => {
    // 1. Level text
    const hubLevelTitle = document.querySelector('.hub-level-title');
    if (hubLevelTitle) {
      hubLevelTitle.textContent = document.querySelector('.sim-level').textContent;
    }
    
    // 2. XP Count text
    const hubXpVal = document.querySelector('.hub-xp-val');
    if (hubXpVal) {
      hubXpVal.textContent = xp;
    }
    
    // 3. Progress bar width
    const hubXpBar = document.querySelector('.hub-xp-bar');
    if (hubXpBar) {
      hubXpBar.style.width = `${(xp / xpNeeded) * 100}%`;
    }
    
    // 4. Daily Streak count
    const streakDaysVal = document.querySelector('.streak-days-val');
    if (streakDaysVal) {
      streakDaysVal.textContent = streak;
    }

    // Adjust streak calendar highlights
    const calendarDays = document.querySelectorAll('.streak-calendar-grid .streak-day');
    if (calendarDays.length > 4) {
      // Fridays is index 4 (M, T, W, T, F)
      const currentDayVal = calendarDays[4].querySelector('.streak-days-val');
      // If streak exceeds default 5, update current day label to highlight progress
      calendarDays[4].querySelector('span').textContent = `F (${streak})`;
    }

    // 5. Daily Mission trades count
    const missionTradeCheck = document.getElementById('mission-trade-check');
    const missionProgressText = document.querySelector('.mission-progress-text');
    if (simulatorTradesCount >= 2) {
      if (missionTradeCheck) {
        missionTradeCheck.textContent = '✓';
        missionTradeCheck.className = 'mission-checkbox checked';
      }
      if (missionProgressText) {
        missionProgressText.textContent = '2 / 2 Completed';
      }
    } else {
      if (missionTradeCheck) {
        missionTradeCheck.textContent = `${simulatorTradesCount}/2`;
        missionTradeCheck.className = 'mission-checkbox';
      }
      if (missionProgressText) {
        missionProgressText.textContent = '1 / 2 Completed';
      }
    }

    // 6. Cumulative Gold League Rank Standings
    const leaderboardUserXp = document.querySelector('.leaderboard-user-xp');
    if (leaderboardUserXp) {
      const cumulativeXp = (currentLevel - 1) * xpNeeded + xp;
      leaderboardUserXp.textContent = cumulativeXp.toLocaleString();
    }
  };


  // ================= 7. CURRICULUM TIMELINE & QUIZ PLAYER =================
  const timelineSteps = document.querySelectorAll('.timeline-step');
  const quizTopicBadge = document.getElementById('quiz-topic-badge');
  const quizQText = document.getElementById('quiz-q-text');
  const quizOptionsBox = document.getElementById('quiz-options-box');
  const quizResultMsg = document.getElementById('quiz-result');

  let activeQuizIndex = 0;

  // Render active level quiz content
  const loadTimelineQuiz = (stepEl) => {
    // Clear previous states
    quizResultMsg.style.display = 'none';
    quizResultMsg.textContent = '';
    quizResultMsg.className = 'quiz-result-msg';

    const topic = stepEl.getAttribute('data-level');
    const qText = stepEl.getAttribute('data-q');
    const correctIdx = parseInt(stepEl.getAttribute('data-correct'), 10);
    
    quizTopicBadge.textContent = topic;
    quizQText.textContent = qText;

    // Clear options
    quizOptionsBox.innerHTML = '';

    // Create 4 option buttons
    for (let i = 1; i <= 4; i++) {
      const optText = stepEl.getAttribute(`data-a${i}`);
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.setAttribute('data-opt', i - 1);
      btn.textContent = optText;

      // Handle Option Selection Click
      btn.addEventListener('click', (e) => {
        const selectedIdx = parseInt(btn.getAttribute('data-opt'), 10);
        const allOptions = quizOptionsBox.querySelectorAll('.quiz-option');
        
        // Disable options
        allOptions.forEach(opt => opt.classList.add('disabled'));

        if (selectedIdx === correctIdx) {
          // Success
          btn.classList.add('correct');
          quizResultMsg.textContent = 'Correct! Awesome job! +100 XP';
          quizResultMsg.classList.add('success');
          quizResultMsg.style.display = 'flex';
          
          // Reward Main Profile XP
          addXP(100, e);
        } else {
          // Error
          btn.classList.add('incorrect');
          allOptions[correctIdx].classList.add('correct');
          
          quizResultMsg.textContent = 'Incorrect! Try reviewing the lesson details.';
          quizResultMsg.classList.add('error');
          quizResultMsg.style.display = 'flex';
        }
      });

      quizOptionsBox.appendChild(btn);
    }
  };

  // Timeline Step Clicks
  timelineSteps.forEach(step => {
    step.addEventListener('click', () => {
      // Deactivate all steps
      timelineSteps.forEach(s => s.classList.remove('active'));
      
      // Activate clicked step
      step.classList.add('active');
      activeQuizIndex = parseInt(step.getAttribute('data-index'), 10);
      
      // Load corresponding quiz details
      loadTimelineQuiz(step);
    });
  });

  // Initial load of first timeline index quiz
  if (timelineSteps.length > 0) {
    loadTimelineQuiz(timelineSteps[0]);
  }


  // ================= 8. PRICING PERIOD TOGGLE =================
  const billingToggle = document.getElementById('billing-toggle');
  const labelMonthly = document.getElementById('label-monthly');
  const labelYearly = document.getElementById('label-yearly');
  const proPriceVal = document.getElementById('pro-price-val');
  const proPricePeriod = document.getElementById('pro-price-period');

  let billingCycleYearly = false;

  if (billingToggle) {
    billingToggle.addEventListener('click', () => {
      billingCycleYearly = !billingCycleYearly;
      billingToggle.classList.toggle('toggle-active');

      if (billingCycleYearly) {
        if (labelMonthly) labelMonthly.classList.remove('active');
        if (labelYearly) labelYearly.classList.add('active');
        if (proPriceVal) proPriceVal.textContent = '15';
        if (proPricePeriod) proPricePeriod.textContent = '/ month, billed yearly';
      } else {
        if (labelMonthly) labelMonthly.classList.add('active');
        if (labelYearly) labelYearly.classList.remove('active');
        if (proPriceVal) proPriceVal.textContent = '19';
        if (proPricePeriod) proPricePeriod.textContent = '/ month';
      }
    });
  }


  // ================= 9. FAQ ACCORDION =================
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const parent = question.parentElement;
      const answer = parent.querySelector('.faq-answer');
      const isActive = parent.classList.contains('active');

      // Close all other FAQs first
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-answer').style.maxHeight = null;
      });

      // Toggle current FAQ
      if (!isActive) {
        parent.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        parent.classList.remove('active');
        answer.style.maxHeight = null;
      }
    });
  });

  // ================= 10. DEMO TRIGGER WATCH =================
  const watchDemoBtn = document.getElementById('btn-watch-demo');
  if (watchDemoBtn) {
    watchDemoBtn.addEventListener('click', () => {
      alert("TradeXP Demo video coming soon! Check out the interactive paper trading simulator on the right to see how it works.");
    });
  }

  // ================= 11. MOBILE STICKY BOTTOM NAV ACTIONS & ACTIVE LINK HIGHLIGHTS =================
  const bottomNavItems = document.querySelectorAll('.bottom-nav-bar .bottom-nav-item');
  
  // Update active status in bottom nav on click
  bottomNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const href = item.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
          bottomNavItems.forEach(i => i.classList.remove('active'));
          item.classList.add('active');
        }
      }
    });
  });

  // Highlight bottom nav items based on page scroll
  window.addEventListener('scroll', () => {
    let currentSection = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
      if (!sec) return;
      const secTop = sec.offsetTop - 150;
      if (window.pageYOffset >= secTop) {
        currentSection = sec.getAttribute('id');
      }
    });

    const bnavHome = document.getElementById('bnav-home');
    const bnavFeatures = document.getElementById('bnav-features');

    if (bnavHome && bnavFeatures) {
      if (currentSection === 'home' || currentSection === 'stats') {
        bnavHome.classList.add('active');
        bnavFeatures.classList.remove('active');
      } else if (currentSection === 'features' || currentSection === 'journey' || currentSection === 'why') {
        bnavHome.classList.remove('active');
        bnavFeatures.classList.add('active');
      }
    }
  });

  // ================= 13. BROWSER HISTORY & BACK BUTTON NAV FIXES =================
  // Smooth scroll with URL hash support
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#ai-mentor-container') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Push state to browser history
        history.pushState({ target: targetId }, "", targetId);
        
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });

        // Close mobile hamburger menu
        if (hamburgerToggle && hamburgerToggle.classList.contains('active')) {
          hamburgerToggle.classList.remove('active');
          navMenu.classList.remove('mobile-open');
        }
      }
    });
  });

  // Handle browser back/forward buttons
  window.addEventListener('popstate', (event) => {
    const hash = window.location.hash;
    if (hash) {
      const targetElement = document.querySelector(hash);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });


  // ================= APP LOADER (First Visit) =================
  const appLoader = document.getElementById('app-loader');
  const loaderShown = sessionStorage.getItem('loader_shown');

  if (appLoader) {
    if (!loaderShown) {
      // Show loader for ~2.6s then hide
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        appLoader.classList.add('hide');
        document.body.style.overflow = '';
        sessionStorage.setItem('loader_shown', '1');

        // After loader hides, show disclaimer if not accepted
        setTimeout(() => {
          showDisclaimerIfNeeded();
        }, 400);
      }, 2600);
    } else {
      // Already seen: instantly hide loader
      appLoader.classList.add('hide');
      showDisclaimerIfNeeded();
    }
  }


  // ================= DISCLAIMER MODAL (First Visit) =================
  function showDisclaimerIfNeeded() {
    const accepted = localStorage.getItem('disclaimer_accepted');
    if (accepted) return;

    const overlay = document.getElementById('disclaimer-overlay');
    if (!overlay) return;

    overlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    const acceptBtn = document.getElementById('disclaimer-accept');
    if (acceptBtn) {
      acceptBtn.addEventListener('click', () => {
        localStorage.setItem('disclaimer_accepted', '1');
        overlay.style.display = 'none';
        document.body.style.overflow = '';
      });
    }
  }


  // ================= HERO STOCK SEARCH =================
  const heroSearchInput = document.getElementById('hero-stock-search');
  const heroSearchSubmit = document.getElementById('hero-search-submit');
  const searchChips = document.querySelectorAll('.search-chip');

  const doStockSearch = (query) => {
    const q = (query || '').trim().toUpperCase();
    if (!q) return;
    window.location.href = `research.html?q=${encodeURIComponent(q)}`;
  };

  if (heroSearchSubmit) {
    heroSearchSubmit.addEventListener('click', () => {
      doStockSearch(heroSearchInput?.value);
    });
  }

  if (heroSearchInput) {
    heroSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') doStockSearch(heroSearchInput.value);
    });
  }

  searchChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.getAttribute('data-q');
      if (heroSearchInput) heroSearchInput.value = q;
      doStockSearch(q);
    });
  });

});
