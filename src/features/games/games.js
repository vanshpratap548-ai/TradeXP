/* 
================================================================
   TRADEXP TRADING GAMES ENGINE
   Features: SVG Canvas charts, Support/Resistance coordinate grids,
             Portfolio ticking loop, Quiz Arena countdown timer.
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ================= STATE & THEME SYNC =================
  let userXp = parseInt(localStorage.getItem('xp')) || 350;
  let userStreak = parseInt(localStorage.getItem('streak')) || 3;

  const updateHeaderStats = () => {
    const xpVal = document.getElementById('top-xp-val');
    const streakVal = document.getElementById('top-streak-val');
    if (xpVal) xpVal.textContent = `${userXp} XP`;
    if (streakVal) streakVal.textContent = `${userStreak} Days`;
  };

  const addXp = (amount) => {
    userXp += amount;
    localStorage.setItem('xp', userXp);
    updateHeaderStats();
    showToast(`+${amount} XP Awarded!`, 'success');
    triggerConfetti();
  };

  // Theme Toggle
  const themeToggleBtn = document.getElementById('theme-toggle');
  const getThemePref = () => localStorage.getItem('theme') || 'dark';
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
  };
  applyTheme(getThemePref());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
      applyTheme(targetTheme);
      localStorage.setItem('theme', targetTheme);
    });
  }

  updateHeaderStats();


  // ================= GENERAL MODAL CONTROLS =================
  const overlayTrend = document.getElementById('overlay-game-trend');
  const overlayCandle = document.getElementById('overlay-game-candle');
  const overlaySr = document.getElementById('overlay-game-sr');
  const overlayPortfolio = document.getElementById('overlay-game-portfolio');
  const overlayQuiz = document.getElementById('overlay-game-quiz');

  // Open modals
  document.querySelectorAll('.play-game-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const game = btn.getAttribute('data-game');
      if (game === 'trend') { overlayTrend.classList.add('active'); launchTrendGame(); }
      if (game === 'candle') { overlayCandle.classList.add('active'); launchCandleGame(); }
      if (game === 'sr') { overlaySr.classList.add('active'); launchSrGame(); }
      if (game === 'portfolio') { overlayPortfolio.classList.add('active'); launchPortfolioGame(); }
      if (game === 'quiz') { overlayQuiz.classList.add('active'); launchQuizGame(); }
    });
  });

  // Close modals
  document.querySelectorAll('.close-modal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const game = btn.getAttribute('data-close');
      if (game === 'trend') overlayTrend.classList.remove('active');
      if (game === 'candle') overlayCandle.classList.remove('active');
      if (game === 'sr') overlaySr.classList.remove('active');
      if (game === 'portfolio') { overlayPortfolio.classList.remove('active'); stopPortfolioTicker(); }
      if (game === 'quiz') { overlayQuiz.classList.remove('active'); stopQuizTimer(); }
    });
  });


  // ================= GAME 1: GUESS THE TREND =================
  const trendCharts = [
    {
      patternName: "Ascending Triangle",
      correct: "bullish",
      prices: [120, 115, 122, 118, 122, 120, 122, 121, 123, 122, 124],
      explanation: "Ascending Triangle: The price maintains horizontal resistance but forms higher lows. This shows buyers are aggressive, resulting in a bullish breakout!"
    },
    {
      patternName: "Double Top",
      correct: "bearish",
      prices: [200, 210, 205, 215, 202, 215, 205, 214, 200, 195, 185],
      explanation: "Double Top (M Pattern): The price twice fails to break key resistance. Sellers gain control, causing a bearish breakout below support!"
    },
    {
      patternName: "Consolidation Channel",
      correct: "sideways",
      prices: [150, 153, 149, 152, 150, 148, 151, 149, 151, 150, 149],
      explanation: "Consolidation (Rectangle Channel): Buying and selling demand are perfectly balanced. The price bounces sideways within parallel boundaries."
    }
  ];

  let currentTrendIndex = 0;
  let hasGuessedTrend = false;

  const drawTrendChart = (prices, lineColors) => {
    const svg = document.getElementById('trend-chart-svg');
    svg.innerHTML = '';
    
    const maxVal = Math.max(...prices);
    const minVal = Math.min(...prices);
    const range = maxVal - minVal || 1;

    const width = 400;
    const height = 180;
    const padding = 20;

    const chartHeight = height - padding * 2;
    const chartWidth = width - padding * 2;

    const coords = prices.map((p, i) => {
      const x = padding + (i * (chartWidth / (prices.length - 1)));
      const y = height - padding - (((p - minVal) / range) * chartHeight);
      return { x, y };
    });

    let lineD = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 1; i < coords.length; i++) {
      lineD += ` L ${coords[i].x} ${coords[i].y}`;
    }

    const fillD = `${lineD} L ${coords[coords.length - 1].x} ${height - padding} L ${coords[0].x} ${height - padding} Z`;

    // Add fill
    const pathFill = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathFill.setAttribute('d', fillD);
    pathFill.setAttribute('fill', 'rgba(139, 92, 246, 0.05)');
    svg.appendChild(pathFill);

    // Add line
    const pathLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathLine.setAttribute('d', lineD);
    pathLine.setAttribute('fill', 'none');
    pathLine.setAttribute('stroke', lineColors);
    pathLine.setAttribute('stroke-width', '3.5');
    pathLine.setAttribute('stroke-linecap', 'round');
    svg.appendChild(pathLine);

    // Indicator dot on last point
    const last = coords[coords.length - 1];
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', last.x);
    circle.setAttribute('cy', last.y);
    circle.setAttribute('r', '6');
    circle.setAttribute('fill', lineColors);
    svg.appendChild(circle);
  };

  const launchTrendGame = () => {
    currentTrendIndex = Math.floor(Math.random() * trendCharts.length);
    hasGuessedTrend = false;
    document.getElementById('trend-feedback').style.display = 'none';
    
    // Clear selected state
    document.querySelectorAll('.guess-btn').forEach(btn => btn.classList.remove('selected'));
    
    const chart = trendCharts[currentTrendIndex];
    drawTrendChart(chart.prices.slice(0, 8), 'var(--secondary)');
  };

  document.querySelectorAll('.guess-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (hasGuessedTrend) return;
      
      document.querySelectorAll('.guess-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      const guess = btn.getAttribute('data-guess');
      const chart = trendCharts[currentTrendIndex];
      const isCorrect = guess === chart.correct;

      hasGuessedTrend = true;
      
      // Draw complete price line
      drawTrendChart(chart.prices, isCorrect ? 'var(--primary)' : 'var(--danger)');

      const feedback = document.getElementById('trend-feedback');
      if (isCorrect) {
        feedback.className = 'feedback-result-block';
        feedback.querySelector('.feedback-status-title').textContent = 'Correct! +20 XP';
        feedback.querySelector('.feedback-text').textContent = chart.explanation;
        feedback.style.display = 'flex';
        addXp(20);
      } else {
        feedback.className = 'feedback-result-block incorrect-block';
        feedback.querySelector('.feedback-status-title').textContent = 'Incorrect! Try Again';
        feedback.querySelector('.feedback-text').textContent = chart.explanation;
        feedback.style.display = 'flex';
      }
    });
  });

  document.getElementById('next-trend-btn').addEventListener('click', launchTrendGame);


  // ================= GAME 2: CANDLESTICK MASTER =================
  const candleQuestions = [
    {
      name: "Hammer",
      open: 80, close: 100, high: 105, low: 20,
      isGreen: true,
      options: ["Doji", "Hammer", "Engulfing", "Shooting Star"],
      correct: "Hammer",
      explanation: "Hammer: Identified by a small body at the top with a long lower shadow (at least 2x body). It indicates sellers drove prices low, but buyers strongly rejected and pushed back up."
    },
    {
      name: "Doji",
      open: 60, close: 60, high: 110, low: 10,
      isGreen: true,
      options: ["Hammer", "Shooting Star", "Doji", "Engulfing"],
      correct: "Doji",
      explanation: "Doji: Open and Close prices are identical. It looks like a cross and represents complete indecision/equilibrium between buyers and sellers."
    },
    {
      name: "Shooting Star",
      open: 80, close: 60, high: 140, low: 55,
      isGreen: false,
      options: ["Doji", "Engulfing", "Hammer", "Shooting Star"],
      correct: "Shooting Star",
      explanation: "Shooting Star: Small body at the bottom with a long upper shadow. It shows buyers drove prices high, but sellers took control and forced prices down."
    }
  ];

  let currentCandleIndex = 0;
  let hasGuessedCandle = false;

  const drawCandleIllustration = (c) => {
    const svg = document.getElementById('candle-svg-element');
    svg.innerHTML = '';

    const width = 200;
    const height = 150;
    const x = width / 2;

    const color = c.isGreen ? 'var(--primary)' : 'var(--danger)';

    // Draw shadow line (Wick)
    const wick = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    wick.setAttribute('x1', x);
    wick.setAttribute('y1', c.high);
    wick.setAttribute('x2', x);
    wick.setAttribute('y2', c.low);
    wick.setAttribute('stroke', 'var(--text-muted)');
    wick.setAttribute('stroke-width', '3');
    svg.appendChild(wick);

    // Draw body rect
    const bodyHeight = Math.abs(c.open - c.close) || 2; // min height 2
    const bodyY = Math.min(c.open, c.close);
    
    const body = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    body.setAttribute('x', x - 15);
    body.setAttribute('y', bodyY);
    body.setAttribute('width', '30');
    body.setAttribute('height', bodyHeight);
    body.setAttribute('fill', color);
    body.setAttribute('stroke', color);
    body.setAttribute('stroke-width', '1');
    body.setAttribute('rx', '2');
    svg.appendChild(body);
  };

  const launchCandleGame = () => {
    currentCandleIndex = Math.floor(Math.random() * candleQuestions.length);
    hasGuessedCandle = false;
    document.getElementById('candle-feedback').style.display = 'none';

    const q = candleQuestions[currentCandleIndex];
    drawCandleIllustration(q);

    // Load options buttons
    const container = document.getElementById('candle-options-container');
    container.innerHTML = '';

    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'guess-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if (hasGuessedCandle) return;
        
        hasGuessedCandle = true;
        btn.classList.add('selected');
        
        const isCorrect = opt === q.correct;
        const feedback = document.getElementById('candle-feedback');
        
        if (isCorrect) {
          feedback.className = 'feedback-result-block';
          feedback.querySelector('.feedback-status-title').textContent = 'Correct! +20 XP';
          feedback.querySelector('.feedback-text').textContent = q.explanation;
          feedback.style.display = 'flex';
          addXp(20);
        } else {
          feedback.className = 'feedback-result-block incorrect-block';
          feedback.querySelector('.feedback-status-title').textContent = 'Incorrect! Try Again';
          feedback.querySelector('.feedback-text').textContent = q.explanation;
          feedback.style.display = 'flex';
        }
      });
      container.appendChild(btn);
    });
  };

  document.getElementById('next-candle-btn').addEventListener('click', launchCandleGame);


  // ================= GAME 3: SUPPORT & RESISTANCE CHALLENGE =================
  const srCharts = [
    {
      prices: [180, 160, 175, 140, 170, 140, 165, 141, 172, 139, 155],
      supportY: 140,
      resistanceY: 170
    },
    {
      prices: [230, 210, 225, 211, 230, 209, 226, 212, 231, 210, 220],
      supportY: 210,
      resistanceY: 230
    }
  ];

  let currentSrIndex = 0;
  let activeDrawingMode = 'support'; // support or resistance
  let supportValY = null;
  let resistanceValY = null;
  let hasSubmittedSr = false;

  const drawSrChart = (prices) => {
    const svg = document.getElementById('sr-chart-svg');
    svg.innerHTML = '';

    const width = 450;
    const height = 200;
    const padding = 20;

    const maxVal = Math.max(...prices);
    const minVal = Math.min(...prices);
    const range = maxVal - minVal || 1;

    const chartHeight = height - padding * 2;
    const chartWidth = width - padding * 2;

    const coords = prices.map((p, i) => {
      const x = padding + (i * (chartWidth / (prices.length - 1)));
      const y = height - padding - (((p - minVal) / range) * chartHeight);
      return { x, y, price: p };
    });

    let lineD = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 1; i < coords.length; i++) {
      lineD += ` L ${coords[i].x} ${coords[i].y}`;
    }

    const pathLine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pathLine.setAttribute('d', lineD);
    pathLine.setAttribute('fill', 'none');
    pathLine.setAttribute('stroke', 'var(--text-muted)');
    pathLine.setAttribute('stroke-width', '2');
    svg.appendChild(pathLine);

    // Draw little circles on peaks
    coords.forEach(coord => {
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('cx', coord.x);
      dot.setAttribute('cy', coord.y);
      dot.setAttribute('r', '3');
      dot.setAttribute('fill', 'rgba(255,255,255,0.2)');
      svg.appendChild(dot);
    });
  };

  const launchSrGame = () => {
    currentSrIndex = Math.floor(Math.random() * srCharts.length);
    supportValY = null;
    resistanceValY = null;
    hasSubmittedSr = false;
    activeDrawingMode = 'support';

    document.getElementById('draw-support-btn').className = 'sr-toggle-btn active';
    document.getElementById('draw-resistance-btn').className = 'sr-toggle-btn';
    document.getElementById('drawn-support-line').style.display = 'none';
    document.getElementById('drawn-resistance-line').style.display = 'none';
    document.getElementById('sr-feedback').style.display = 'none';

    drawSrChart(srCharts[currentSrIndex].prices);
  };

  // Toggle drawing modes
  document.getElementById('draw-support-btn').addEventListener('click', () => {
    activeDrawingMode = 'support';
    document.getElementById('draw-support-btn').className = 'sr-toggle-btn active';
    document.getElementById('draw-resistance-btn').className = 'sr-toggle-btn';
  });

  document.getElementById('draw-resistance-btn').addEventListener('click', () => {
    activeDrawingMode = 'resistance';
    document.getElementById('draw-support-btn').className = 'sr-toggle-btn';
    document.getElementById('draw-resistance-btn').className = 'sr-toggle-btn active';
  });

  // Track click coordinates inside SVG
  const srWrapper = document.getElementById('sr-canvas-wrapper');
  srWrapper.addEventListener('click', (e) => {
    if (hasSubmittedSr) return;

    const rect = srWrapper.getBoundingClientRect();
    const clickedY = e.clientY - rect.top; // pixel Y relative to container
    
    if (activeDrawingMode === 'support') {
      supportValY = clickedY;
      const line = document.getElementById('drawn-support-line');
      line.style.top = `${clickedY}px`;
      line.style.display = 'flex';
      showToast('Support placed! Place Resistance now.', 'info');
    } else {
      resistanceValY = clickedY;
      const line = document.getElementById('drawn-resistance-line');
      line.style.top = `${clickedY}px`;
      line.style.display = 'flex';
      showToast('Resistance placed! Ready to submit.', 'info');
    }
  });

  document.getElementById('submit-sr-lines-btn').addEventListener('click', () => {
    if (hasSubmittedSr) return;
    if (supportValY === null || resistanceValY === null) {
      showToast('Please place both Support and Resistance lines first!', 'warning');
      return;
    }

    hasSubmittedSr = true;
    const chart = srCharts[currentSrIndex];
    const prices = chart.prices;

    // Scale calculations
    const maxVal = Math.max(...prices);
    const minVal = Math.min(...prices);
    const range = maxVal - minVal;

    const rect = srWrapper.getBoundingClientRect();
    const height = 200; // SVG viewBox height
    const padding = 20;

    // Convert support pixel Y to relative price
    const chartHeight = height - padding * 2;
    
    const translatePixelToPrice = (pixelY) => {
      // relative Y from 0 to 1 inside chart box
      const relativeY = 1 - ((pixelY * (height / rect.height)) - padding) / chartHeight;
      return minVal + relativeY * range;
    };

    const guessedSupportPrice = translatePixelToPrice(supportValY);
    const guessedResistancePrice = translatePixelToPrice(resistanceValY);

    // Accuracy scoring compared to correct target prices
    const supportError = Math.abs(guessedSupportPrice - chart.supportY) / chart.supportY;
    const resistanceError = Math.abs(guessedResistancePrice - chart.resistanceY) / chart.resistanceY;
    const avgError = (supportError + resistanceError) / 2;
    const accuracy = Math.max(0, Math.round((1 - avgError) * 100));

    // Show feedback
    const feedback = document.getElementById('sr-feedback');
    feedback.querySelector('.feedback-status-title').textContent = `${accuracy}% Accuracy! +30 XP`;
    feedback.querySelector('.feedback-text').textContent = `Correct values: Support Floor at ₹${chart.supportY}, Resistance Ceiling at ₹${chart.resistanceY}. Your lines: Support Floor at ₹${Math.round(guessedSupportPrice)}, Resistance Ceiling at ₹${Math.round(guessedResistancePrice)}.`;
    feedback.style.display = 'flex';

    if (accuracy >= 80) {
      addXp(30);
    } else {
      feedback.querySelector('.feedback-status-title').textContent = `${accuracy}% Accuracy. Retry to earn XP`;
    }
  });

  document.getElementById('next-sr-btn').addEventListener('click', launchSrGame);


  // ================= GAME 4: PORTFOLIO BUILDER =================
  let portfolioState = {
    cash: 100000.00,
    stocks: {
      RELIANCE: { quantity: 0, avgBuyPrice: 0 },
      TCS: { quantity: 0, avgBuyPrice: 0 },
      SBIN: { quantity: 0, avgBuyPrice: 0 },
      TATAMOTORS: { quantity: 0, avgBuyPrice: 0 }
    }
  };

  const MOCK_STOCK_PRICES = {
    RELIANCE: { name: "Reliance", price: 2450.00, initial: 2450.00, isGreen: true, change: "+0.00%" },
    TCS: { name: "TCS", price: 3780.00, initial: 3780.00, isGreen: true, change: "+0.00%" },
    SBIN: { name: "SBI", price: 810.00, initial: 810.00, isGreen: true, change: "+0.00%" },
    TATAMOTORS: { name: "Tata Motors", price: 960.00, initial: 960.00, isGreen: true, change: "+0.00%" }
  };

  let portfolioTickerId = null;

  const renderPortfolioTickers = () => {
    const container = document.getElementById('portfolio-tickers-container');
    container.innerHTML = '';

    Object.keys(MOCK_STOCK_PRICES).forEach(symbol => {
      const s = MOCK_STOCK_PRICES[symbol];
      const div = document.createElement('div');
      div.className = 'p-stock-row';
      div.innerHTML = `
        <div class="p-stock-info">
          <strong>${s.name}</strong>
          <span class="symbol">${symbol}</span>
        </div>
        <div class="p-stock-price-col">
          <span class="price">₹${s.price.toFixed(2)}</span>
          <span class="change ${s.isGreen ? 'green' : 'red'}">${s.change}</span>
        </div>
        <div class="p-action-btns">
          <button class="btn-buy" data-symbol="${symbol}">BUY</button>
          <button class="btn-sell" data-symbol="${symbol}">SELL</button>
        </div>
      `;

      // Buy click
      div.querySelector('.btn-buy').addEventListener('click', () => buyStock(symbol));
      // Sell click
      div.querySelector('.btn-sell').addEventListener('click', () => sellStock(symbol));

      container.appendChild(div);
    });
  };

  const buyStock = (symbol) => {
    const stockPrice = MOCK_STOCK_PRICES[symbol].price;
    if (portfolioState.cash < stockPrice) {
      showToast("Insufficient cash balance to buy this stock!", "warning");
      return;
    }

    portfolioState.cash -= stockPrice;
    
    const holding = portfolioState.stocks[symbol];
    const newQty = holding.quantity + 1;
    const newAvg = ((holding.quantity * holding.avgBuyPrice) + stockPrice) / newQty;
    
    holding.quantity = newQty;
    holding.avgBuyPrice = newAvg;

    showToast(`Bought 1 share of ${symbol} at ₹${stockPrice.toFixed(2)}`, 'success');
    updatePortfolioUI();
  };

  const sellStock = (symbol) => {
    const holding = portfolioState.stocks[symbol];
    if (holding.quantity <= 0) {
      showToast(`You do not own any shares of ${symbol} to sell!`, 'warning');
      return;
    }

    const stockPrice = MOCK_STOCK_PRICES[symbol].price;
    portfolioState.cash += stockPrice;
    holding.quantity -= 1;
    if (holding.quantity === 0) holding.avgBuyPrice = 0;

    showToast(`Sold 1 share of ${symbol} at ₹${stockPrice.toFixed(2)}`, 'success');
    updatePortfolioUI();
  };

  const updatePortfolioUI = () => {
    document.getElementById('game-cash-val').textContent = `₹${portfolioState.cash.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    const tbody = document.getElementById('portfolio-holdings-tbody');
    tbody.innerHTML = '';

    let holdingsTotalValue = 0;
    let holdingsTotalCost = 0;

    let hasHoldings = false;

    Object.keys(portfolioState.stocks).forEach(symbol => {
      const holding = portfolioState.stocks[symbol];
      if (holding.quantity > 0) {
        hasHoldings = true;
        const currentPrice = MOCK_STOCK_PRICES[symbol].price;
        const value = holding.quantity * currentPrice;
        const cost = holding.quantity * holding.avgBuyPrice;
        const pnl = value - cost;
        const pnlPct = cost > 0 ? (pnl / cost) * 100 : 0;

        holdingsTotalValue += value;
        holdingsTotalCost += cost;

        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><strong>${symbol}</strong></td>
          <td>${holding.quantity}</td>
          <td>₹${holding.avgBuyPrice.toFixed(2)}</td>
          <td>₹${currentPrice.toFixed(2)}</td>
          <td>₹${value.toFixed(2)}</td>
          <td class="${pnl >= 0 ? 'green' : 'red'}">${pnl >= 0 ? '+' : ''}₹${pnl.toFixed(2)} (${pnlPct.toFixed(2)}%)</td>
          <td><button class="p-table-sell-btn" data-symbol="${symbol}">SELL ALL</button></td>
        `;

        tr.querySelector('.p-table-sell-btn').addEventListener('click', () => {
          const qty = holding.quantity;
          portfolioState.cash += qty * currentPrice;
          holding.quantity = 0;
          holding.avgBuyPrice = 0;
          showToast(`Sold all ${qty} shares of ${symbol}`, 'success');
          updatePortfolioUI();
        });

        tbody.appendChild(tr);
      }
    });

    if (!hasHoldings) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="empty-table-text">No active stock holdings. Select buy from the list to allocate your ₹1,00,000!</td>
        </tr>
      `;
    }

    // Update P&L metrics
    const totalAssetVal = portfolioState.cash + holdingsTotalValue;
    const profitValue = totalAssetVal - 100000.00;
    const profitPct = (profitValue / 100000.00) * 100;

    const pnlLabel = document.getElementById('game-total-pnl');
    pnlLabel.textContent = `${profitValue >= 0 ? '+' : ''}₹${profitValue.toFixed(2)} (${profitPct.toFixed(2)}%)`;
    pnlLabel.className = `pnl-value ${profitValue >= 0 ? 'green' : 'red'}`;

    document.getElementById('user-leaderboard-pnl').textContent = `${profitValue >= 0 ? '+' : ''}${profitPct.toFixed(2)}% P&L`;
    document.getElementById('user-leaderboard-pnl').className = `pnl ${profitValue >= 0 ? 'green' : 'red'}`;
  };

  const runPortfolioTicker = () => {
    Object.keys(MOCK_STOCK_PRICES).forEach(symbol => {
      const s = MOCK_STOCK_PRICES[symbol];
      const changePct = (Math.random() * 0.012 - 0.005); // -0.5% to +0.7%
      s.price = parseFloat((s.price * (1 + changePct)).toFixed(2));
      s.isGreen = s.price >= s.initial;
      
      const totalChange = ((s.price - s.initial) / s.initial) * 100;
      s.change = `${totalChange >= 0 ? '+' : ''}${totalChange.toFixed(2)}%`;
    });

    renderPortfolioTickers();
    updatePortfolioUI();
  };

  const launchPortfolioGame = () => {
    // Reset cash to ₹1,00,000 if first open or restart
    portfolioState = {
      cash: 100000.00,
      stocks: {
        RELIANCE: { quantity: 0, avgBuyPrice: 0 },
        TCS: { quantity: 0, avgBuyPrice: 0 },
        SBIN: { quantity: 0, avgBuyPrice: 0 },
        TATAMOTORS: { quantity: 0, avgBuyPrice: 0 }
      }
    };

    renderPortfolioTickers();
    updatePortfolioUI();

    // Start interval
    if (portfolioTickerId) clearInterval(portfolioTickerId);
    portfolioTickerId = setInterval(runPortfolioTicker, 2000);
  };

  const stopPortfolioTicker = () => {
    if (portfolioTickerId) {
      clearInterval(portfolioTickerId);
      portfolioTickerId = null;
    }
  };


  // ================= GAME 5: MARKET QUIZ ARENA =================
  const quizQuestions = {
    easy: [
      {
        q: "What does a stock represent?",
        opts: ["Ownership in a company", "A loan to the government", "A bank deposit certificate", "A insurance guarantee"],
        correct: 0,
        xpVal: 10
      },
      {
        q: "Which index tracks the top 50 companies on the National Stock Exchange of India?",
        opts: ["SENSEX", "NASDAQ", "NIFTY 50", "NSE 500"],
        correct: 2,
        xpVal: 10
      },
      {
        q: "What color traditionally indicates that a stock price went up during the day?",
        opts: ["Red", "Green", "Blue", "Black"],
        correct: 1,
        xpVal: 10
      }
    ],
    medium: [
      {
        q: "What is support in technical analysis?",
        opts: ["A ceiling level where prices reverse down", "A floor level where buying interest halts downward price trends", "A ratio measuring corporate debt", "A indicator indicating overbought states"],
        correct: 1,
        xpVal: 20
      },
      {
        q: "What is a Systematic Investment Plan (SIP)?",
        opts: ["A one-time bulk investment", "A systematic way to trade options weekly", "Investing a fixed amount regularly into mutual funds/stocks", "A tax deduction scheme"],
        correct: 2,
        xpVal: 20
      },
      {
        q: "What does PE Ratio stand for?",
        opts: ["Price to Earnings", "Portfolio to Equity", "Premium to Expiry", "Profit to Expense"],
        correct: 0,
        xpVal: 20
      }
    ],
    hard: [
      {
        q: "Which option contract should you buy if you are extremely bearish on NIFTY index?",
        opts: ["Call Option (CE)", "Put Option (PE)", "Futures Contract", "Government Bond"],
        correct: 1,
        xpVal: 45
      },
      {
        q: "What is theta decay in options contracts?",
        opts: ["Price changes due to volatility", "Loss of option value due to passage of time", "Increase in strike price on expiry day", "Dividend payout adjustment"],
        correct: 1,
        xpVal: 45
      },
      {
        q: "What is Mark-to-Market (M2M) settlement in futures trading?",
        opts: ["Settling trades only on contract expiry", "Daily settlement of profits and losses in the trading account", "Verifying the market cap of the company", "A bonus credit granted by the broker"],
        correct: 1,
        xpVal: 45
      }
    ]
  };

  let activeDifficulty = 'easy';
  let activeQuestionIndex = 0;
  let quizScore = 0;
  let quizTimerId = null;
  let quizSecondsLeft = 15;
  let accumulatedQuizXp = 0;

  const launchQuizGame = () => {
    stopQuizTimer();
    document.getElementById('quiz-difficulty-view').style.display = 'block';
    document.getElementById('quiz-question-view').style.display = 'none';
    document.getElementById('quiz-results-view').style.display = 'none';
  };

  // Difficulty triggers
  document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeDifficulty = btn.getAttribute('data-diff');
      activeQuestionIndex = 0;
      quizScore = 0;
      accumulatedQuizXp = 0;

      document.getElementById('quiz-difficulty-view').style.display = 'none';
      document.getElementById('quiz-question-view').style.display = 'block';
      loadQuizQuestion();
    });
  });

  const loadQuizQuestion = () => {
    stopQuizTimer();
    
    const questionsList = quizQuestions[activeDifficulty];
    if (activeQuestionIndex >= questionsList.length) {
      showQuizResults();
      return;
    }

    const q = questionsList[activeQuestionIndex];
    document.getElementById('quiz-q-tracker').textContent = `Question ${activeQuestionIndex + 1} of ${questionsList.length}`;
    document.getElementById('quiz-question-text').textContent = q.q;

    // Load options
    const container = document.getElementById('quiz-options-box');
    container.innerHTML = '';

    q.opts.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        validateQuizAnswer(idx);
      });
      container.appendChild(btn);
    });

    // Start 15s timer
    quizSecondsLeft = 15;
    document.getElementById('quiz-timer-text').textContent = `${quizSecondsLeft}s`;
    document.getElementById('quiz-timer-bar').style.width = '100%';

    quizTimerId = setInterval(() => {
      quizSecondsLeft--;
      document.getElementById('quiz-timer-text').textContent = `${quizSecondsLeft}s`;
      document.getElementById('quiz-timer-bar').style.width = `${(quizSecondsLeft / 15) * 100}%`;

      if (quizSecondsLeft <= 0) {
        validateQuizAnswer(-1); // timeout
      }
    }, 1000);
  };

  const validateQuizAnswer = (selectedIdx) => {
    stopQuizTimer();
    
    const questionsList = quizQuestions[activeDifficulty];
    const q = questionsList[activeQuestionIndex];
    const correctIdx = q.correct;

    const btns = document.querySelectorAll('#quiz-options-box .quiz-opt-btn');
    btns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === correctIdx) {
        btn.classList.add('correct');
      } else if (idx === selectedIdx) {
        btn.classList.add('incorrect');
      }
    });

    if (selectedIdx === correctIdx) {
      quizScore++;
      accumulatedQuizXp += q.xpVal;
      showToast('Correct! Well done.', 'success');
    } else {
      showToast(selectedIdx === -1 ? 'Time out!' : 'Incorrect answer.', 'warning');
    }

    // Wait 1.5 seconds and load next
    setTimeout(() => {
      activeQuestionIndex++;
      loadQuizQuestion();
    }, 1500);
  };

  const showQuizResults = () => {
    stopQuizTimer();
    document.getElementById('quiz-question-view').style.display = 'none';
    document.getElementById('quiz-results-view').style.display = 'flex';

    const questionsList = quizQuestions[activeDifficulty];
    document.getElementById('quiz-score-display').textContent = `You scored ${quizScore} / ${questionsList.length} correct!`;
    document.getElementById('quiz-xp-display').textContent = `+${accumulatedQuizXp} XP Earned`;

    if (accumulatedQuizXp > 0) {
      addXp(accumulatedQuizXp);
    }
  };

  const stopQuizTimer = () => {
    if (quizTimerId) {
      clearInterval(quizTimerId);
      quizTimerId = null;
    }
  };

  document.getElementById('restart-quiz-btn').addEventListener('click', launchQuizGame);


  // ================= UTILITY SYSTEMS (TOASTS & CONFETTI) =================
  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-notification glass-panel feed-addition-animation';
    
    let icon = 'ℹ️';
    let borderColor = 'var(--secondary)';
    if (type === 'success') { icon = '🎉'; borderColor = 'var(--primary)'; }
    if (type === 'warning') { icon = '🛑'; borderColor = 'var(--danger)'; }

    toast.innerHTML = `
      <div style="display: flex; align-items: center; gap: 10px; padding: 12px 20px;">
        <span>${icon}</span>
        <span style="font-size: 0.85rem; font-weight: 600;">${message}</span>
      </div>
    `;

    toast.style.borderLeft = `4px solid ${borderColor}`;
    toast.style.minWidth = '250px';
    toast.style.maxWidth = '360px';
    toast.style.background = 'var(--bg-card-solid)';
    toast.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
    toast.style.borderRadius = '8px';
    toast.style.color = 'var(--text-main)';

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(15px)';
      toast.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, 2800);
  }

  function triggerConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;

    const colors = ['#10b981', '#34d399', '#8b5cf6', '#a78bfa', '#f59e0b', '#ec4899'];
    for (let i = 0; i < 50; i++) {
      const piece = document.createElement('div');
      piece.classList.add('confetti-piece');
      
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = `${Math.random() * 8 + 6}px`;
      piece.style.height = `${Math.random() * 12 + 8}px`;
      piece.style.animationDelay = `${Math.random() * 0.3}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      
      container.appendChild(piece);
      
      setTimeout(() => {
        piece.remove();
      }, 3000);
    }
  }

});
