/*
================================================================
   TRADEXP PAPER TRADING TERMINAL JAVASCRIPT
   Core features:
   - Real-time stock ticker and SVG chart simulator
   - Market, Limit, and Stop Loss order execution
   - Active position and pending order management
   - Live P&L tracking and margin utilization math
   - LocalStorage persistence for cash, positions, pending, and logs
   - Toast alerts and theme toggle sync
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  // --- ISOLATED STORAGE NAMESPACING (GUEST DEMO SANDBOX VS AUTHENTICATED USER) ---
  const getStoragePrefix = () => {
    if (window.TradeXPAuth && typeof window.TradeXPAuth.getStorageNamespace === 'function') {
      return window.TradeXPAuth.getStorageNamespace();
    }
    return 'tradexp_guest_';
  };
  const getStorageKey = (key) => `${getStoragePrefix()}${key}`;
  const getPaperItem = (key, fallback) => {
    const namespaced = localStorage.getItem(getStorageKey(key));
    if (namespaced !== null) return namespaced;
    const legacy = localStorage.getItem(key);
    return legacy !== null ? legacy : fallback;
  };
  const setPaperItem = (key, val) => {
    localStorage.setItem(getStorageKey(key), val);
  };

  // --- STATE VARIABLES ---
  let userXp = parseInt(localStorage.getItem('xp')) || 350;
  let cashBalance = parseFloat(getPaperItem('paper_cash', '1000000.00'));
  if (isNaN(cashBalance)) {
    cashBalance = 1000000.00;
    setPaperItem('paper_cash', cashBalance);
  }

  let positions = [];
  try {
    positions = JSON.parse(getPaperItem('paper_positions', '[]')) || [];
  } catch (e) {
    positions = [];
  }

  let pendingOrders = [];
  try {
    pendingOrders = JSON.parse(getPaperItem('paper_pending', '[]')) || [];
  } catch (e) {
    pendingOrders = [];
  }

  let tradeLogs = [];
  try {
    tradeLogs = JSON.parse(getPaperItem('paper_history', '[]')) || [];
  } catch (e) {
    tradeLogs = [];
  }

  // Comprehensive stock configuration database with Major Indices & Top 50 NSE Heavyweights
  const stocks = {
    // 📊 Major Indices
    NIFTY: { name: 'NIFTY 50 INDEX', tickerYf: '^NSEI', basePrice: 24850.00, currentPrice: 24850.00, high: 24960.00, low: 24720.00, history: [], tickSize: 1.25, decimals: 2 },
    BANKNIFTY: { name: 'NIFTY BANK', tickerYf: '^NSEBANK', basePrice: 51320.00, currentPrice: 51320.00, high: 51650.00, low: 50980.00, history: [], tickSize: 2.50, decimals: 2 },
    FINNIFTY: { name: 'NIFTY FINANCIAL SERVICES', tickerYf: 'NIFTY_FIN_SERVICE.NS', basePrice: 23680.00, currentPrice: 23680.00, high: 23820.00, low: 23510.00, history: [], tickSize: 1.50, decimals: 2 },
    SENSEX: { name: 'BSE SENSEX', tickerYf: '^BSESN', basePrice: 81450.00, currentPrice: 81450.00, high: 81800.00, low: 81100.00, history: [], tickSize: 4.00, decimals: 2 },

    // 🏦 Banking & Financial Services
    HDFCBANK: { name: 'HDFC BANK', tickerYf: 'HDFCBANK.NS', basePrice: 1645.00, currentPrice: 1645.00, high: 1670.00, low: 1625.00, history: [], tickSize: 0.25, decimals: 2 },
    ICICIBANK: { name: 'ICICI BANK', tickerYf: 'ICICIBANK.NS', basePrice: 1235.00, currentPrice: 1235.00, high: 1255.00, low: 1218.00, history: [], tickSize: 0.20, decimals: 2 },
    SBIN: { name: 'STATE BANK OF INDIA', tickerYf: 'SBIN.NS', basePrice: 815.50, currentPrice: 815.50, high: 830.00, low: 805.00, history: [], tickSize: 0.15, decimals: 2 },
    KOTAKBANK: { name: 'KOTAK MAHINDRA BANK', tickerYf: 'KOTAKBANK.NS', basePrice: 1780.00, currentPrice: 1780.00, high: 1810.00, low: 1760.00, history: [], tickSize: 0.30, decimals: 2 },
    AXISBANK: { name: 'AXIS BANK', tickerYf: 'AXISBANK.NS', basePrice: 1190.00, currentPrice: 1190.00, high: 1210.00, low: 1175.00, history: [], tickSize: 0.20, decimals: 2 },
    BAJFINANCE: { name: 'BAJAJ FINANCE', tickerYf: 'BAJFINANCE.NS', basePrice: 7120.00, currentPrice: 7120.00, high: 7240.00, low: 7010.00, history: [], tickSize: 1.00, decimals: 2 },
    BAJAJFINSV: { name: 'BAJAJ FINSERV', tickerYf: 'BAJAJFINSV.NS', basePrice: 1840.00, currentPrice: 1840.00, high: 1870.00, low: 1815.00, history: [], tickSize: 0.30, decimals: 2 },
    JIOFIN: { name: 'JIO FINANCIAL SERVICES', tickerYf: 'JIOFIN.NS', basePrice: 348.00, currentPrice: 348.00, high: 358.00, low: 341.00, history: [], tickSize: 0.05, decimals: 2 },

    // 💻 Technology & IT Giants
    TCS: { name: 'TATA CONSULTANCY SERVICES', tickerYf: 'TCS.NS', basePrice: 3940.00, currentPrice: 3940.00, high: 3980.00, low: 3890.00, history: [], tickSize: 0.50, decimals: 2 },
    INFY: { name: 'INFOSYS LTD', tickerYf: 'INFY.NS', basePrice: 1860.00, currentPrice: 1860.00, high: 1890.00, low: 1835.00, history: [], tickSize: 0.30, decimals: 2 },
    HCLTECH: { name: 'HCL TECHNOLOGIES', tickerYf: 'HCLTECH.NS', basePrice: 1740.00, currentPrice: 1740.00, high: 1770.00, low: 1715.00, history: [], tickSize: 0.25, decimals: 2 },
    WIPRO: { name: 'WIPRO LTD', tickerYf: 'WIPRO.NS', basePrice: 530.00, currentPrice: 530.00, high: 542.00, low: 521.00, history: [], tickSize: 0.10, decimals: 2 },
    TECHM: { name: 'TECH MAHINDRA', tickerYf: 'TECHM.NS', basePrice: 1580.00, currentPrice: 1580.00, high: 1610.00, low: 1555.00, history: [], tickSize: 0.25, decimals: 2 },
    ZOMATO: { name: 'ZOMATO LTD', tickerYf: 'ZOMATO.NS', basePrice: 265.00, currentPrice: 265.00, high: 275.00, low: 258.00, history: [], tickSize: 0.05, decimals: 2 },

    // ⚡ Energy, Oil & Utilities
    RELIANCE: { name: 'RELIANCE INDUSTRIES', tickerYf: 'RELIANCE.NS', basePrice: 2980.50, currentPrice: 2980.50, high: 3020.00, low: 2945.00, history: [], tickSize: 0.35, decimals: 2 },
    ONGC: { name: 'OIL & NATURAL GAS CORP', tickerYf: 'ONGC.NS', basePrice: 315.00, currentPrice: 315.00, high: 324.00, low: 308.00, history: [], tickSize: 0.05, decimals: 2 },
    NTPC: { name: 'NTPC LIMITED', tickerYf: 'NTPC.NS', basePrice: 405.00, currentPrice: 405.00, high: 416.00, low: 396.00, history: [], tickSize: 0.05, decimals: 2 },
    POWERGRID: { name: 'POWER GRID CORP', tickerYf: 'POWERGRID.NS', basePrice: 335.00, currentPrice: 335.00, high: 344.00, low: 328.00, history: [], tickSize: 0.05, decimals: 2 },
    COALINDIA: { name: 'COAL INDIA', tickerYf: 'COALINDIA.NS', basePrice: 510.00, currentPrice: 510.00, high: 524.00, low: 498.00, history: [], tickSize: 0.10, decimals: 2 },
    BPCL: { name: 'BHARAT PETROLEUM', tickerYf: 'BPCL.NS', basePrice: 355.00, currentPrice: 355.00, high: 365.00, low: 348.00, history: [], tickSize: 0.05, decimals: 2 },

    // 🚗 Automobile & Mobility
    TATAMOTORS: { name: 'TATA MOTORS', tickerYf: 'TATAMOTORS.NS', basePrice: 975.25, currentPrice: 975.25, high: 995.00, low: 955.00, history: [], tickSize: 0.20, decimals: 2 },
    MARUTI: { name: 'MARUTI SUZUKI', tickerYf: 'MARUTI.NS', basePrice: 12350.00, currentPrice: 12350.00, high: 12550.00, low: 12150.00, history: [], tickSize: 2.00, decimals: 2 },
    'M&M': { name: 'MAHINDRA & MAHINDRA', tickerYf: 'M&M.NS', basePrice: 2780.00, currentPrice: 2780.00, high: 2840.00, low: 2730.00, history: [], tickSize: 0.50, decimals: 2 },
    'BAJAJ-AUTO': { name: 'BAJAJ AUTO', tickerYf: 'BAJAJ-AUTO.NS', basePrice: 9850.00, currentPrice: 9850.00, high: 10050.00, low: 9680.00, history: [], tickSize: 1.50, decimals: 2 },
    EICHERMOT: { name: 'EICHER MOTORS', tickerYf: 'EICHERMOT.NS', basePrice: 4850.00, currentPrice: 4850.00, high: 4950.00, low: 4760.00, history: [], tickSize: 0.80, decimals: 2 },
    HEROMOTOCO: { name: 'HERO MOTOCORP', tickerYf: 'HEROMOTOCO.NS', basePrice: 5280.00, currentPrice: 5280.00, high: 5390.00, low: 5190.00, history: [], tickSize: 0.80, decimals: 2 },

    // 🏗️ Infrastructure, Metals & Defence
    LT: { name: 'LARSEN & TOUBRO', tickerYf: 'LT.NS', basePrice: 3620.00, currentPrice: 3620.00, high: 3680.00, low: 3560.00, history: [], tickSize: 0.50, decimals: 2 },
    TATASTEEL: { name: 'TATA STEEL', tickerYf: 'TATASTEEL.NS', basePrice: 152.00, currentPrice: 152.00, high: 157.00, low: 148.00, history: [], tickSize: 0.05, decimals: 2 },
    JSWSTEEL: { name: 'JSW STEEL', tickerYf: 'JSWSTEEL.NS', basePrice: 945.00, currentPrice: 945.00, high: 965.00, low: 928.00, history: [], tickSize: 0.15, decimals: 2 },
    HINDALCO: { name: 'HINDALCO INDUSTRIES', tickerYf: 'HINDALCO.NS', basePrice: 675.00, currentPrice: 675.00, high: 692.00, low: 660.00, history: [], tickSize: 0.10, decimals: 2 },
    ADANIENT: { name: 'ADANI ENTERPRISES', tickerYf: 'ADANIENT.NS', basePrice: 3040.00, currentPrice: 3040.00, high: 3120.00, low: 2970.00, history: [], tickSize: 0.50, decimals: 2 },
    ADANIPORTS: { name: 'ADANI PORTS', tickerYf: 'ADANIPORTS.NS', basePrice: 1460.00, currentPrice: 1460.00, high: 1495.00, low: 1425.00, history: [], tickSize: 0.25, decimals: 2 },
    HAL: { name: 'HINDUSTAN AERONAUTICS', tickerYf: 'HAL.NS', basePrice: 4680.00, currentPrice: 4680.00, high: 4790.00, low: 4580.00, history: [], tickSize: 0.80, decimals: 2 },
    BEL: { name: 'BHARAT ELECTRONICS', tickerYf: 'BEL.NS', basePrice: 298.00, currentPrice: 298.00, high: 308.00, low: 291.00, history: [], tickSize: 0.05, decimals: 2 },

    // 🛒 FMCG, Healthcare & Consumer
    ITC: { name: 'ITC LIMITED', tickerYf: 'ITC.NS', basePrice: 505.00, currentPrice: 505.00, high: 516.00, low: 497.00, history: [], tickSize: 0.10, decimals: 2 },
    HINDUNILVR: { name: 'HINDUSTAN UNILEVER', tickerYf: 'HINDUNILVR.NS', basePrice: 2780.00, currentPrice: 2780.00, high: 2835.00, low: 2730.00, history: [], tickSize: 0.40, decimals: 2 },
    TITAN: { name: 'TITAN COMPANY', tickerYf: 'TITAN.NS', basePrice: 3620.00, currentPrice: 3620.00, high: 3690.00, low: 3550.00, history: [], tickSize: 0.50, decimals: 2 },
    TRENT: { name: 'TRENT LIMITED', tickerYf: 'TRENT.NS', basePrice: 7150.00, currentPrice: 7150.00, high: 7320.00, low: 6980.00, history: [], tickSize: 1.00, decimals: 2 },
    ASIANPAINT: { name: 'ASIAN PAINTS', tickerYf: 'ASIANPAINT.NS', basePrice: 3180.00, currentPrice: 3180.00, high: 3240.00, low: 3120.00, history: [], tickSize: 0.50, decimals: 2 },
    SUNPHARMA: { name: 'SUN PHARMA', tickerYf: 'SUNPHARMA.NS', basePrice: 1820.00, currentPrice: 1820.00, high: 1855.00, low: 1790.00, history: [], tickSize: 0.30, decimals: 2 },
    CIPLA: { name: 'CIPLA LIMITED', tickerYf: 'CIPLA.NS', basePrice: 1620.00, currentPrice: 1620.00, high: 1650.00, low: 1590.00, history: [], tickSize: 0.25, decimals: 2 },
    DRREDDY: { name: "DR. REDDY'S LABS", tickerYf: 'DRREDDY.NS', basePrice: 6650.00, currentPrice: 6650.00, high: 6780.00, low: 6520.00, history: [], tickSize: 1.00, decimals: 2 },
    APOLLOHOSP: { name: 'APOLLO HOSPITALS', tickerYf: 'APOLLOHOSP.NS', basePrice: 6950.00, currentPrice: 6950.00, high: 7100.00, low: 6820.00, history: [], tickSize: 1.00, decimals: 2 },
    ULTRACEMCO: { name: 'ULTRATECH CEMENT', tickerYf: 'ULTRACEMCO.NS', basePrice: 11450.00, currentPrice: 11450.00, high: 11680.00, low: 11250.00, history: [], tickSize: 2.00, decimals: 2 }
  };

  let activeStockId = 'NIFTY';
  let activeOrderTab = 'buy'; // 'buy' or 'sell'
  let activeOrderStyle = 'market'; // 'market', 'limit', 'sl'
  let activePositionTab = 'active'; // 'active' or 'pending'
  let activeInterval = '1m'; // '1m', '5m', '15m'

  // Initialize stock histories with clean decimal rounding
  const initStockHistories = () => {
    Object.keys(stocks).forEach(key => {
      const stock = stocks[key];
      let price = stock.basePrice;
      stock.history = [];
      for (let i = 0; i < 40; i++) {
        const change = (Math.random() - 0.49) * stock.tickSize * 3;
        price = parseFloat(Math.max(stock.low, Math.min(stock.high, price + change)).toFixed(stock.decimals));
        stock.history.push(price);
      }
      stock.currentPrice = price;
    });
  };
  initStockHistories();

  // --- DOM ELEMENTS ---
  const xpIndicator = document.getElementById('top-xp-val');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const stockSelect = document.getElementById('paper-stock-select');
  
  const tickerPriceVal = document.getElementById('ticker-price-val');
  const tickerChangeVal = document.getElementById('ticker-change-val');
  const tickerHighVal = document.getElementById('ticker-high-val');
  const tickerLowVal = document.getElementById('ticker-low-val');
  
  const chartSvg = document.getElementById('paper-chart-svg');
  const chartIntervalBtns = document.querySelectorAll('.interval-btn');
  
  const posTabActive = document.querySelector('[data-tab="active"]');
  const posTabPending = document.querySelector('[data-tab="pending"]');
  const activePositionsCount = document.getElementById('active-positions-count');
  const pendingOrdersCount = document.getElementById('pending-orders-count');
  
  const tableActivePositions = document.getElementById('table-active-positions');
  const tablePendingOrders = document.getElementById('table-pending-orders');
  const positionsTbody = document.getElementById('positions-tbody');
  const pendingTbody = document.getElementById('pending-tbody');
  
  const balanceCashVal = document.getElementById('balance-cash-val');
  const balanceWorthVal = document.getElementById('balance-worth-val');
  const balancePnlVal = document.getElementById('balance-pnl-val');
  const balanceMarginVal = document.getElementById('balance-margin-val');
  
  const orderTabBuy = document.getElementById('order-tab-buy');
  const orderTabSell = document.getElementById('order-tab-sell');
  const styleBtns = document.querySelectorAll('.style-btn');
  const limitPriceGroup = document.getElementById('limit-price-group');
  const orderPriceInput = document.getElementById('order-price-input');
  const orderQtyInput = document.getElementById('order-qty-input');
  
  const estLtpVal = document.getElementById('est-ltp-val');
  const estMarginVal = document.getElementById('est-margin-val');
  const estBalanceVal = document.getElementById('est-balance-val');
  const orderExecuteBtn = document.getElementById('order-execute-btn');
  
  const tradeHistoryList = document.getElementById('trade-history-list');
  const toastContainer = document.getElementById('toast-container');

  // --- TOAST SYSTEM ---
  const showToast = (message, type = 'info') => {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '❌';
    if (type === 'warning') icon = '⚠️';
    
    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-message">${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Animate out and remove
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  };

  // --- XP & NAVIGATION UTILS ---
  const updateXpHeader = () => {
    if (xpIndicator) {
      xpIndicator.textContent = `${userXp} XP`;
    }
  };
  updateXpHeader();

  // --- THEME SWITCHER (UNIFIED) ---
  if (window.TradeXPTheme) {
    window.addEventListener('tradexp:themechange', () => {
      updateChartTheme();
    });
  }

  // ================= TRADINGVIEW LIGHTWEIGHT CHARTS SETUP =================
  let paperTvChart = null;
  let paperCandleSeries = null;
  let currentCandles = [];
  let latestCandle = null;
  let activePriceLine = null;

  const getChartThemeColors = () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return {
      bg: 'transparent',
      text: isLight ? '#475569' : '#94a3b8',
      grid: isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)',
      border: isLight ? 'rgba(203, 213, 225, 0.6)' : 'rgba(255, 255, 255, 0.08)',
      crosshair: isLight ? 'rgba(99, 102, 241, 0.3)' : 'rgba(139, 92, 246, 0.4)',
    };
  };

  const updateChartTheme = () => {
    if (!paperTvChart) return;
    const colors = getChartThemeColors();
    paperTvChart.applyOptions({
      layout: { textColor: colors.text },
      grid: {
        vertLines: { color: colors.grid },
        horzLines: { color: colors.grid },
      },
      rightPriceScale: { borderColor: colors.border },
      timeScale: { borderColor: colors.border },
    });
  };

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.TradeXPTheme && typeof window.TradeXPTheme.toggleTheme === 'function') {
        window.TradeXPTheme.toggleTheme();
        updateChartTheme();
      } else {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        const targetTheme = cur === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', targetTheme);
        localStorage.setItem('theme', targetTheme);
        localStorage.setItem('tradexp_theme', targetTheme);
        updateChartTheme();
      }
    });
  }

  const initPaperTradingViewChart = () => {
    const container = document.getElementById('paper-tvchart');
    if (!container || typeof LightweightCharts === 'undefined') {
      console.warn('TradingView LightweightCharts library or container not found.');
      return;
    }

    const colors = getChartThemeColors();
    const lineStyle = (LightweightCharts.LineStyle && LightweightCharts.LineStyle.Dashed !== undefined) ? LightweightCharts.LineStyle.Dashed : 2;

    paperTvChart = LightweightCharts.createChart(container, {
      width: container.clientWidth || 550,
      height: 300,
      layout: {
        background: { type: 'solid', color: colors.bg },
        textColor: colors.text,
        fontFamily: "'Inter', sans-serif",
        fontSize: 11,
      },
      grid: {
        vertLines: { color: colors.grid },
        horzLines: { color: colors.grid },
      },
      crosshair: {
        vertLine: { color: colors.crosshair, width: 1, style: lineStyle },
        horzLine: { color: colors.crosshair, width: 1, style: lineStyle },
      },
      rightPriceScale: {
        borderColor: colors.border,
        scaleMargins: { top: 0.12, bottom: 0.12 },
      },
      timeScale: {
        borderColor: colors.border,
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: { mouseWheel: true, pressedMouseMove: true },
      handleScale: { axisPressedMouseMove: true, mouseWheel: true, pinch: true },
    });

    const seriesOpts = {
      upColor: '#10b981',        // Emerald Green (NSE Bullish)
      downColor: '#ef4444',      // Red (NSE Bearish)
      borderVisible: false,
      wickUpColor: '#10b981',
      wickDownColor: '#ef4444',
    };

    if (typeof paperTvChart.addCandlestickSeries === 'function') {
      paperCandleSeries = paperTvChart.addCandlestickSeries(seriesOpts);
    } else if (typeof paperTvChart.addSeries === 'function' && LightweightCharts.CandlestickSeries) {
      paperCandleSeries = paperTvChart.addSeries(LightweightCharts.CandlestickSeries, seriesOpts);
    }

    if (window.ResizeObserver) {
      const resizeObs = new ResizeObserver(entries => {
        if (!entries || entries.length === 0 || !entries[0].contentRect) return;
        const w = entries[0].contentRect.width;
        if (w > 0 && paperTvChart) {
          paperTvChart.applyOptions({ width: w });
        }
      });
      resizeObs.observe(container);
    }
  };

  // Load Real or High-Fidelity Candlestick Series
  const loadStockCandles = async (stockId, interval = activeInterval) => {
    const stock = stocks[stockId];
    if (!stock) return;

    let intervalSecs = 60;
    if (interval === '5m') intervalSecs = 300;
    if (interval === '15m') intervalSecs = 900;

    // 1. Instantly generate and render realistic NSE candlestick history (0ms latency)
    const candles = [];
    const count = 45;
    const now = Math.floor(Date.now() / 1000);
    let cur = stock.basePrice;

    for (let i = count; i >= 0; i--) {
      const time = now - (i * intervalSecs);
      const pctDrift = (Math.sin(i * 0.35) * 0.003) + ((Math.random() - 0.49) * 0.0035);
      const o = parseFloat(cur.toFixed(stock.decimals));
      const c = parseFloat(Math.max(stock.low, Math.min(stock.high, cur * (1 + pctDrift))).toFixed(stock.decimals));
      const spread = Math.abs(c - o);
      const h = parseFloat((Math.max(o, c) + Math.random() * (spread * 0.5 + stock.tickSize)).toFixed(stock.decimals));
      const l = parseFloat((Math.min(o, c) - Math.random() * (spread * 0.5 + stock.tickSize)).toFixed(stock.decimals));
      cur = c;
      candles.push({ time, open: o, high: h, low: l, close: c });
    }

    currentCandles = candles;
    latestCandle = { ...candles[candles.length - 1] };
    stock.currentPrice = latestCandle.close;
    if (paperCandleSeries) {
      paperCandleSeries.setData(currentCandles);
      if (paperTvChart) paperTvChart.timeScale().fitContent();
    }
    updateTicker();
    updateChartPositionOverlay();

    // 2. Fetch exchange-delayed or historical candle data from Vercel Serverless API
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(`/api/chart-data?symbol=${encodeURIComponent(stockId)}&range=1D`, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (res.ok) {
        const payload = await res.json();
        const candles = payload.candles || (Array.isArray(payload) ? payload : null);
        if (Array.isArray(candles) && candles.length > 0) {
          currentCandles = candles;
          latestCandle = { ...candles[candles.length - 1] };
          stock.currentPrice = latestCandle.close;
          if (paperCandleSeries) {
            paperCandleSeries.setData(currentCandles);
            if (paperTvChart) paperTvChart.timeScale().fitContent();
          }
          // Update data feed indicator if available
          const feedLabel = document.getElementById('market-feed-status-label');
          if (feedLabel) {
            feedLabel.textContent = payload.dataStatusLabel || '15-Min Delayed NSE Feed';
            feedLabel.className = 'feed-status-badge live-feed';
          }
          updateTicker();
          updateChartPositionOverlay();
        }
      }
    } catch (e) {
      // Serverless API offline or rate-limited; instant educational simulation candles remain active
      const feedLabel = document.getElementById('market-feed-status-label');
      if (feedLabel) {
        feedLabel.textContent = 'Simulated Sandbox Feed';
        feedLabel.className = 'feed-status-badge demo-feed';
      }
    }
  };

  const drawChart = () => {
    // If candles already loaded, update latest point
    const stock = stocks[activeStockId];
    if (paperCandleSeries && latestCandle && stock) {
      latestCandle.close = stock.currentPrice;
      if (stock.currentPrice > latestCandle.high) latestCandle.high = stock.currentPrice;
      if (stock.currentPrice < latestCandle.low) latestCandle.low = stock.currentPrice;
      paperCandleSeries.update(latestCandle);
    }
    updateChartPositionOverlay();
  };

  // --- ON-CHART TRADE POSITION & QUICK CUT TRADE OVERLAY ---
  const updateChartPositionOverlay = () => {
    const overlay = document.getElementById('chart-position-overlay');
    const badge = document.getElementById('chart-stock-badge');
    const tag = document.getElementById('chart-pos-tag');
    const entry = document.getElementById('chart-pos-entry');
    const pnlEl = document.getElementById('chart-pos-pnl');
    const cutBtn = document.getElementById('chart-cut-trade-btn');

    if (badge && stocks[activeStockId]) {
      badge.textContent = stocks[activeStockId].name;
    }

    // Remove old price line from chart series if any
    if (activePriceLine && paperCandleSeries) {
      try {
        paperCandleSeries.removePriceLine(activePriceLine);
      } catch (e) {}
      activePriceLine = null;
    }

    // Find if there is an active position in the currently selected stock
    const activePosIndex = positions.findIndex(p => p.assetId === activeStockId);
    if (activePosIndex === -1 || !overlay) {
      if (overlay) overlay.style.display = 'none';
      return;
    }

    const pos = positions[activePosIndex];
    overlay.style.display = 'flex';

    if (tag) {
      tag.className = `chart-pos-tag ${pos.type.toLowerCase()}`;
      tag.textContent = `${pos.type} ${pos.quantity} Qty`;
    }

    if (entry) {
      entry.textContent = `Avg: ₹${pos.avgPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    if (pnlEl) {
      const pnlSign = pos.pnl >= 0 ? '+' : '';
      const pnlPct = pos.totalCost > 0 ? ((pos.pnl / pos.totalCost) * 100).toFixed(2) : '0.00';
      pnlEl.className = `chart-pos-pnl ${pos.pnl >= 0 ? 'green' : 'red'}`;
      pnlEl.textContent = `P&L: ${pnlSign}₹${pos.pnl.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (${pnlSign}${pnlPct}%)`;
    }

    // Draw price line on chart
    if (paperCandleSeries && typeof paperCandleSeries.createPriceLine === 'function') {
      try {
        const isBuy = pos.type === 'BUY';
        const lineStyle = (LightweightCharts && LightweightCharts.LineStyle && LightweightCharts.LineStyle.Dashed !== undefined) ? LightweightCharts.LineStyle.Dashed : 2;
        activePriceLine = paperCandleSeries.createPriceLine({
          price: pos.avgPrice,
          color: isBuy ? '#10b981' : '#ef4444',
          lineWidth: 2,
          lineStyle: lineStyle,
          axisLabelVisible: true,
          title: `${pos.type} ${pos.quantity}x @ ₹${pos.avgPrice.toFixed(1)}`,
        });
      } catch (err) {
        // PriceLine drawing fallback
      }
    }

    // Bind Quick Cut Trade button directly from chart
    if (cutBtn) {
      cutBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        closePosition(activePosIndex);
        showToast(`Trade cut for ${pos.assetId} directly from chart!`, 'info');
      };
    }
  };

  // --- UPDATE VIEW AND METRICS ---
  const updateTicker = () => {
    const stock = stocks[activeStockId];
    const currentPrice = stock.currentPrice;
    
    // Calculate percentage change from first historical point
    const firstPrice = stock.history[0] || stock.basePrice;
    const changePct = ((currentPrice - firstPrice) / firstPrice) * 100;
    
    tickerPriceVal.textContent = `₹${currentPrice.toLocaleString('en-IN', { minimumFractionDigits: stock.decimals, maximumFractionDigits: stock.decimals })}`;
    
    const sign = changePct >= 0 ? '+' : '';
    tickerChangeVal.textContent = `${sign}${changePct.toFixed(2)}%`;
    
    if (changePct >= 0) {
      tickerChangeVal.className = 'change green';
    } else {
      tickerChangeVal.className = 'change red';
    }

    // Adjust high and low based on ticks
    if (currentPrice > stock.high) stock.high = currentPrice;
    if (currentPrice < stock.low) stock.low = currentPrice;

    tickerHighVal.textContent = `₹${stock.high.toLocaleString('en-IN', { minimumFractionDigits: stock.decimals })}`;
    tickerLowVal.textContent = `₹${stock.low.toLocaleString('en-IN', { minimumFractionDigits: stock.decimals })}`;

    // Order Desk estimation sync
    estLtpVal.textContent = `₹${currentPrice.toLocaleString('en-IN', { minimumFractionDigits: stock.decimals })}`;
    updateOrderEstimate();
  };

  const updatePortfolioSummary = () => {
    let totalPositionsCost = 0;
    let totalPositionsValue = 0;

    positions.forEach(pos => {
      const stock = stocks[pos.assetId];
      if (stock) {
        pos.marketPrice = stock.currentPrice;
        pos.currentValue = pos.marketPrice * pos.quantity;
        pos.totalCost = pos.avgPrice * pos.quantity;
        
        // P&L calculation
        if (pos.type === 'BUY') {
          pos.pnl = pos.currentValue - pos.totalCost;
        } else { // SHORT SELL position P&L
          pos.pnl = pos.totalCost - pos.currentValue;
        }
        
        totalPositionsCost += pos.totalCost;
        totalPositionsValue += pos.currentValue;
      }
    });

    const netWorth = cashBalance + positions.reduce((acc, pos) => acc + (pos.type === 'BUY' ? pos.currentValue : (pos.totalCost + pos.pnl)), 0);
    const totalPnl = positions.reduce((acc, pos) => acc + pos.pnl, 0);
    const totalPnlPct = netWorth > 0 ? (totalPnl / netWorth) * 100 : 0;

    balanceCashVal.textContent = `₹${cashBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    balanceWorthVal.textContent = `₹${netWorth.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    const sign = totalPnl >= 0 ? '+' : '';
    balancePnlVal.textContent = `₹${totalPnl.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (${sign}${totalPnlPct.toFixed(2)}%)`;
    if (totalPnl >= 0) {
      balancePnlVal.className = 'value green';
    } else {
      balancePnlVal.className = 'value red';
    }

    // Margin utilised is the total cost base of open positions
    balanceMarginVal.textContent = `₹${totalPositionsCost.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

    setPaperItem('paper_positions', JSON.stringify(positions));
    setPaperItem('paper_cash', cashBalance);

    renderTables();
    updateChartPositionOverlay();
  };

  const renderTables = () => {
    activePositionsCount.textContent = positions.length;
    pendingOrdersCount.textContent = pendingOrders.length;

    // 1. Render Active Positions
    if (positions.length === 0) {
      positionsTbody.innerHTML = `
        <tr>
          <td colspan="9" class="empty-table-text">No active positions open. Place an order on the right to start trading!</td>
        </tr>
      `;
    } else {
      positionsTbody.innerHTML = '';
      positions.forEach((pos, index) => {
        const tr = document.createElement('tr');
        const pnlSign = pos.pnl >= 0 ? '+' : '';
        const pnlClass = pos.pnl >= 0 ? 'green' : 'red';
        const pnlPct = pos.totalCost > 0 ? ((pos.pnl / pos.totalCost) * 100).toFixed(2) : '0.00';
        const costBasisVal = pos.type === 'BUY' ? pos.totalCost : pos.totalCost;
        const currentBasisVal = pos.type === 'BUY' ? pos.currentValue : (pos.totalCost + pos.pnl);

        tr.innerHTML = `
          <td><strong>${pos.assetId}</strong> <span style="font-size:0.65rem; color:var(--text-muted); background:rgba(255,255,255,0.08); padding:2px 5px; border-radius:4px; margin-left:4px;">NSE</span></td>
          <td><span class="type-badge ${pos.type.toLowerCase()}">${pos.type}</span></td>
          <td>${pos.quantity}</td>
          <td>₹${pos.avgPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
          <td>₹${pos.marketPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
          <td>₹${costBasisVal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
          <td>₹${currentBasisVal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
          <td class="${pnlClass}" style="font-weight:700;">${pnlSign}₹${pos.pnl.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span style="font-size:0.75rem; opacity:0.85;">(${pnlSign}${pnlPct}%)</span></td>
          <td><button class="pos-close-btn" data-idx="${index}">Square Off</button></td>
        `;
        positionsTbody.appendChild(tr);
      });

      // Bind close button actions
      document.querySelectorAll('.pos-close-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const index = parseInt(e.target.getAttribute('data-idx'));
          closePosition(index);
        });
      });
    }

    // 2. Render Pending Orders
    if (pendingOrders.length === 0) {
      pendingTbody.innerHTML = `
        <tr>
          <td colspan="8" class="empty-table-text">No pending limit or stop loss orders.</td>
        </tr>
      `;
    } else {
      pendingTbody.innerHTML = '';
      pendingOrders.forEach((ord, index) => {
        const stock = stocks[ord.assetId];
        const ltp = stock ? stock.currentPrice : 0;
        const tr = document.createElement('tr');
        const estTotal = ord.price * ord.quantity;
        
        tr.innerHTML = `
          <td><strong>${ord.assetId}</strong></td>
          <td><span class="type-badge style">${ord.style.toUpperCase()}</span></td>
          <td><span class="type-badge ${ord.action.toLowerCase()}">${ord.action}</span></td>
          <td>₹${ord.price.toFixed(2)}</td>
          <td>${ord.quantity}</td>
          <td>₹${ltp.toFixed(2)}</td>
          <td>₹${estTotal.toFixed(2)}</td>
          <td><button class="pos-close-btn pending" data-idx="${index}">Cancel</button></td>
        `;
        pendingTbody.appendChild(tr);
      });

      // Bind cancel button actions
      document.querySelectorAll('.pos-close-btn.pending').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const index = parseInt(e.target.getAttribute('data-idx'));
          cancelPendingOrder(index);
        });
      });
    }
  };

  const renderLogs = () => {
    if (tradeLogs.length === 0) {
      tradeHistoryList.innerHTML = `<span class="no-logs-text">No executed trades in this session.</span>`;
    } else {
      tradeHistoryList.innerHTML = '';
      // Show latest logs first
      [...tradeLogs].reverse().forEach(log => {
        const li = document.createElement('li');
        li.className = 'log-item';
        
        const timestamp = new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        
        li.innerHTML = `
          <div class="log-item-left">
            <strong>${log.assetId} (${log.style})</strong>
            <span class="type-badge ${log.action.toLowerCase()}">${log.action}</span>
            <span style="font-size:0.6rem; color:var(--text-muted);">Qty: ${log.quantity} @ ₹${log.price.toFixed(2)}</span>
          </div>
          <div class="log-item-right">
            <span class="value">₹${(log.price * log.quantity).toFixed(2)}</span>
            <span class="time">${timestamp}</span>
          </div>
        `;
        tradeHistoryList.appendChild(li);
      });
    }
  };
  renderLogs();

  // --- ORDER PLACEMENT AND TRIGGERS ---
  const updateOrderEstimate = () => {
    const stock = stocks[activeStockId];
    const qty = parseInt(orderQtyInput.value) || 0;
    let price = stock ? stock.currentPrice : 0;

    if ((activeOrderStyle === 'limit' || activeOrderStyle === 'sl') && orderPriceInput.value) {
      price = parseFloat(orderPriceInput.value) || price;
    }

    price = parseFloat(price.toFixed(2));
    const marginRequired = parseFloat((price * qty).toFixed(2));

    if (estLtpVal) {
      estLtpVal.textContent = `₹${price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    estMarginVal.textContent = `₹${marginRequired.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    estBalanceVal.textContent = `₹${cashBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    if (marginRequired > cashBalance && activeOrderTab === 'buy') {
      estMarginVal.style.color = 'var(--danger)';
    } else {
      estMarginVal.style.color = 'var(--text-main)';
    }
  };

  orderQtyInput.addEventListener('input', updateOrderEstimate);
  orderPriceInput.addEventListener('input', updateOrderEstimate);

  const executeMarketOrder = (action, assetId, quantity, currentPrice) => {
    const stock = stocks[assetId];
    const totalCost = currentPrice * quantity;

    if (action === 'BUY') {
      if (totalCost > cashBalance) {
        showToast('Insufficient cash balance to execute Buy Order!', 'error');
        return;
      }
      cashBalance -= totalCost;
      
      // Update or create active position
      const existingPos = positions.find(p => p.assetId === assetId && p.type === 'BUY');
      if (existingPos) {
        const totalQty = existingPos.quantity + quantity;
        existingPos.avgPrice = ((existingPos.avgPrice * existingPos.quantity) + totalCost) / totalQty;
        existingPos.quantity = totalQty;
      } else {
        positions.push({
          assetId,
          type: 'BUY',
          quantity,
          avgPrice: currentPrice,
          marketPrice: currentPrice,
          totalCost,
          currentValue: totalCost,
          pnl: 0
        });
      }
      showToast(`Market BUY of ${quantity} shares of ${assetId} executed @ ₹${currentPrice.toFixed(2)}`, 'success');
    } else { // SELL
      // Standard paper trading: allow both closing an existing buy position and short selling
      const existingBuyPos = positions.find(p => p.assetId === assetId && p.type === 'BUY');
      
      if (existingBuyPos) {
        if (quantity > existingBuyPos.quantity) {
          // Close buy position and open short position for the remainder
          const closeQty = existingBuyPos.quantity;
          const shortQty = quantity - closeQty;
          
          cashBalance += closeQty * currentPrice;
          positions = positions.filter(p => !(p.assetId === assetId && p.type === 'BUY'));
          
          // Short sell remainder
          cashBalance += shortQty * currentPrice; // add cash from short sale
          positions.push({
            assetId,
            type: 'SELL',
            quantity: shortQty,
            avgPrice: currentPrice,
            marketPrice: currentPrice,
            totalCost: shortQty * currentPrice,
            currentValue: shortQty * currentPrice,
            pnl: 0
          });
          showToast(`Market SELL of ${quantity} shares of ${assetId} executed (Closed Buy & Shorted ${shortQty})`, 'success');
        } else {
          // Just partial/full close of buy position
          cashBalance += quantity * currentPrice;
          existingBuyPos.quantity -= quantity;
          if (existingBuyPos.quantity === 0) {
            positions = positions.filter(p => !(p.assetId === assetId && p.type === 'BUY'));
          } else {
            existingBuyPos.totalCost = existingBuyPos.avgPrice * existingBuyPos.quantity;
          }
          showToast(`Closed ${quantity} shares of ${assetId} @ ₹${currentPrice.toFixed(2)}`, 'success');
        }
      } else {
        // Open a pure short position
        cashBalance += totalCost; // Short sale adds cash base
        const existingShortPos = positions.find(p => p.assetId === assetId && p.type === 'SELL');
        if (existingShortPos) {
          const totalQty = existingShortPos.quantity + quantity;
          existingShortPos.avgPrice = ((existingShortPos.avgPrice * existingShortPos.quantity) + totalCost) / totalQty;
          existingShortPos.quantity = totalQty;
        } else {
          positions.push({
            assetId,
            type: 'SELL',
            quantity,
            avgPrice: currentPrice,
            marketPrice: currentPrice,
            totalCost,
            currentValue: totalCost,
            pnl: 0
          });
        }
        showToast(`Market SHORT SELL of ${quantity} shares of ${assetId} executed @ ₹${currentPrice.toFixed(2)}`, 'success');
      }
    }

    // Add to logs
    const newLog = {
      assetId,
      action,
      style: 'Market',
      quantity,
      price: currentPrice,
      timestamp: Date.now()
    };
    tradeLogs.push(newLog);
    setPaperItem('paper_history', JSON.stringify(tradeLogs));

    updatePortfolioSummary();
    renderLogs();
    
    // Non-blocking sync to Supabase paper_orders if authenticated
    syncPaperOrderToSupabase(newLog);

    // Add XP reward for executing orders to incentivize learning
    awardTradeXp(10);
  };

  const syncPaperOrderToSupabase = async (log) => {
    try {
      const user = window.TradeXPAuth ? window.TradeXPAuth.getCurrentUser() : null;
      if (!user || user.isDemo || !user.accessToken) return;
      const client = window.TradeXPSupabase ? window.TradeXPSupabase.getClient() : null;
      if (client) {
        await client.from('paper_orders').insert([{
          user_id: user.id,
          asset_id: log.assetId,
          action: log.action,
          order_type: (log.style || 'MARKET').toUpperCase(),
          quantity: log.quantity,
          execution_price: log.price,
          total_amount: Number((log.quantity * log.price).toFixed(2)),
          status: 'EXECUTED'
        }]);

        // Also update portfolio snapshot
        await client.from('portfolios').upsert({
          user_id: user.id,
          cash_balance: Number(cashBalance.toFixed(2)),
          positions: positions,
          trade_history: tradeLogs.slice(0, 30),
          is_sandbox: true,
          currency: 'INR_VIRTUAL',
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id' });
      }
    } catch (e) {
      // Non-blocking fallback
    }
  };

  const addPendingOrder = (action, assetId, quantity, price, style) => {
    pendingOrders.push({
      assetId,
      action,
      quantity,
      price,
      style,
      timestamp: Date.now()
    });
    setPaperItem('paper_pending', JSON.stringify(pendingOrders));
    
    showToast(`Pending ${style.toUpperCase()} ${action} order placed for ${quantity} shares of ${assetId} @ ₹${price.toFixed(2)}`, 'info');
    
    updatePortfolioSummary();
  };

  const cancelPendingOrder = (index) => {
    const order = pendingOrders[index];
    if (order) {
      showToast(`Cancelled pending ${order.style} ${order.action} order for ${order.quantity} shares of ${order.assetId}`, 'warning');
      pendingOrders.splice(index, 1);
      setPaperItem('paper_pending', JSON.stringify(pendingOrders));
      updatePortfolioSummary();
    }
  };

  const closePosition = (index) => {
    const pos = positions[index];
    if (pos) {
      const stock = stocks[pos.assetId];
      const exitPrice = stock ? stock.currentPrice : pos.avgPrice;
      const oppAction = pos.type === 'BUY' ? 'SELL' : 'BUY';
      
      if (pos.type === 'BUY') {
        cashBalance += pos.quantity * exitPrice;
        showToast(`Closed long position in ${pos.assetId}: sold ${pos.quantity} shares @ ₹${exitPrice.toFixed(2)}. P&L: ₹${pos.pnl.toFixed(2)}`, pos.pnl >= 0 ? 'success' : 'warning');
      } else { // SHORT position
        const coverCost = pos.quantity * exitPrice;
        if (coverCost > cashBalance) {
          showToast(`Insufficient balance to cover short position cost of ₹${coverCost.toFixed(2)}!`, 'error');
          return;
        }
        cashBalance -= coverCost;
        showToast(`Covered short position in ${pos.assetId}: bought ${pos.quantity} shares @ ₹${exitPrice.toFixed(2)}. P&L: ₹${pos.pnl.toFixed(2)}`, pos.pnl >= 0 ? 'success' : 'warning');
      }

      // Add to logs
      tradeLogs.push({
        assetId: pos.assetId,
        action: oppAction,
        style: 'Cover/Exit',
        quantity: pos.quantity,
        price: exitPrice,
        timestamp: Date.now()
      });
      setPaperItem('paper_history', JSON.stringify(tradeLogs));

      positions.splice(index, 1);
      updatePortfolioSummary();
      renderLogs();
      awardTradeXp(15);
    }
  };

  const awardTradeXp = (amount) => {
    userXp += amount;
    localStorage.setItem('xp', userXp);
    updateXpHeader();
  };

  // Check pending limit / stop loss triggers on every price tick
  const checkPendingOrderTriggers = () => {
    let triggeredAny = false;
    const remainingPending = [];

    pendingOrders.forEach(ord => {
      const stock = stocks[ord.assetId];
      if (!stock) {
        remainingPending.push(ord);
        return;
      }
      const ltp = stock.currentPrice;
      let triggerCondition = false;

      if (ord.style === 'limit') {
        if (ord.action === 'BUY' && ltp <= ord.price) {
          triggerCondition = true;
        } else if (ord.action === 'SELL' && ltp >= ord.price) {
          triggerCondition = true;
        }
      } else if (ord.style === 'sl') {
        if (ord.action === 'BUY' && ltp >= ord.price) {
          triggerCondition = true;
        } else if (ord.action === 'SELL' && ltp <= ord.price) {
          triggerCondition = true;
        }
      }

      if (triggerCondition) {
        triggeredAny = true;
        // Execute the trade
        executeMarketOrder(ord.action, ord.assetId, ord.quantity, ord.price);
        showToast(`Pending ${ord.style.toUpperCase()} order triggered for ${ord.assetId}!`, 'success');
      } else {
        remainingPending.push(ord);
      }
    });

    if (triggeredAny) {
      pendingOrders = remainingPending;
      setPaperItem('paper_pending', JSON.stringify(pendingOrders));
      updatePortfolioSummary();
    }
  };

  // --- SUBMIT ORDER FORM ---
  const orderForm = document.getElementById('paper-order-form');
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const qty = parseInt(orderQtyInput.value);
    if (isNaN(qty) || qty <= 0) {
      showToast('Please enter a valid quantity!', 'error');
      return;
    }

    const action = activeOrderTab.toUpperCase(); // BUY or SELL
    const assetId = activeStockId;
    const stock = stocks[assetId];
    const ltp = stock.currentPrice;

    if (activeOrderStyle === 'market') {
      executeMarketOrder(action, assetId, qty, ltp);
    } else {
      // Limit or SL
      const triggerPrice = parseFloat(orderPriceInput.value);
      if (isNaN(triggerPrice) || triggerPrice <= 0) {
        showToast('Please enter a valid price trigger!', 'error');
        return;
      }
      addPendingOrder(action, assetId, qty, triggerPrice, activeOrderStyle);
    }

    orderQtyInput.value = '';
    orderPriceInput.value = '';
    updateOrderEstimate();
  });

  // --- EVENT LISTENERS FOR CONTROLS ---

  // Stock selector
  stockSelect.addEventListener('change', (e) => {
    activeStockId = e.target.value;
    updateTicker();
    loadStockCandles(activeStockId, activeInterval);
    updateChartPositionOverlay();
  });

  // Order tabs (BUY vs SELL)
  orderTabBuy.addEventListener('click', () => {
    activeOrderTab = 'buy';
    orderTabBuy.classList.add('active');
    orderTabSell.classList.remove('active');
    orderExecuteBtn.className = 'order-execute-btn btn-buy-mode';
    orderExecuteBtn.textContent = `EXECUTE BUY ORDER`;
    updateOrderEstimate();
  });

  orderTabSell.addEventListener('click', () => {
    activeOrderTab = 'sell';
    orderTabSell.classList.add('active');
    orderTabBuy.classList.remove('active');
    orderExecuteBtn.className = 'order-execute-btn btn-sell-mode';
    orderExecuteBtn.textContent = `EXECUTE SELL ORDER`;
    updateOrderEstimate();
  });

  // Order style buttons (Market, Limit, Stop Loss)
  styleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      styleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeOrderStyle = btn.getAttribute('data-style');

      if (activeOrderStyle === 'market') {
        limitPriceGroup.style.display = 'none';
        orderPriceInput.removeAttribute('required');
      } else {
        limitPriceGroup.style.display = 'flex';
        orderPriceInput.setAttribute('required', 'true');
        if (activeOrderStyle === 'limit') {
          limitPriceGroup.querySelector('label').textContent = 'Limit Price (₹)';
        } else {
          limitPriceGroup.querySelector('label').textContent = 'Stop Loss Trigger (₹)';
        }
      }
      updateOrderEstimate();
    });
  });

  // Positions tab selector
  posTabActive.addEventListener('click', () => {
    activePositionTab = 'active';
    posTabActive.classList.add('active');
    posTabPending.classList.remove('active');
    tableActivePositions.style.display = 'table';
    tablePendingOrders.style.display = 'none';
  });

  posTabPending.addEventListener('click', () => {
    activePositionTab = 'pending';
    posTabPending.classList.add('active');
    posTabActive.classList.remove('active');
    tableActivePositions.style.display = 'none';
    tablePendingOrders.style.display = 'table';
  });

  // Chart intervals toggles (1m, 5m, 15m)
  chartIntervalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      chartIntervalBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeInterval = btn.textContent.trim();
      showToast(`Switched chart timeframe to ${activeInterval}`, 'info');
      loadStockCandles(activeStockId, activeInterval);
    });
  });

  // --- LIVE TICKS SIMULATOR LOOP ---
  const tickPriceSimulator = () => {
    Object.keys(stocks).forEach(key => {
      const stock = stocks[key];
      // Micro price movement
      const bias = key === 'NIFTY' ? 0.04 : 0;
      const change = ((Math.random() - 0.49) + bias) * stock.tickSize;
      
      const newPrice = parseFloat(Math.max(stock.low, Math.min(stock.high, stock.currentPrice + change)).toFixed(stock.decimals));
      stock.currentPrice = newPrice;
      
      if (newPrice > stock.high) stock.high = newPrice;
      if (newPrice < stock.low) stock.low = newPrice;
    });

    // Update live candle on TradingView chart
    const activeStock = stocks[activeStockId];
    if (paperCandleSeries && latestCandle && activeStock) {
      latestCandle.close = activeStock.currentPrice;
      if (activeStock.currentPrice > latestCandle.high) latestCandle.high = activeStock.currentPrice;
      if (activeStock.currentPrice < latestCandle.low) latestCandle.low = activeStock.currentPrice;
      paperCandleSeries.update(latestCandle);
    }

    // Update active UI elements
    updateTicker();
    checkPendingOrderTriggers();
    updatePortfolioSummary();
  };

  // Run price updates every 1.8 seconds
  setInterval(tickPriceSimulator, 1800);

  // Initialize display and TradingView chart
  initPaperTradingViewChart();
  updateTicker();
  loadStockCandles(activeStockId, activeInterval);
  updatePortfolioSummary();

  // ================================================================
  //  PAGE-LEVEL TAB SWITCHER  (Terminal ↔ Portfolio)
  // ================================================================
  const pageTabBtns = document.querySelectorAll('.page-tab');
  const viewTerminal = document.getElementById('view-terminal');
  const viewPortfolio = document.getElementById('view-portfolio');

  pageTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      pageTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const page = btn.getAttribute('data-page');
      if (page === 'terminal') {
        viewTerminal.style.display = '';
        viewTerminal.classList.add('active');
        viewPortfolio.style.display = 'none';
        viewPortfolio.classList.remove('active');
      } else {
        viewTerminal.style.display = 'none';
        viewTerminal.classList.remove('active');
        viewPortfolio.style.display = '';
        viewPortfolio.classList.add('active');
        refreshPortfolioSection();
      }
    });
  });

}); // end DOMContentLoaded


// ================================================================
//  PORTFOLIO MODULE  (runs outside the main closure for clean scoping)
// ================================================================
(function PortfolioModule() {

  // ---- All NSE stock data (extended list for watchlist) ----
  const ALL_STOCKS = {
    NIFTY:      { name: 'NIFTY 50 INDEX',             basePrice: 23356.20, tickSize: 1.5,  sector: 'Index' },
    RELIANCE:   { name: 'RELIANCE INDUSTRIES',         basePrice: 2950.50,  tickSize: 0.35, sector: 'Energy' },
    TCS:        { name: 'TATA CONSULTANCY SERVICES',   basePrice: 3850.75,  tickSize: 0.50, sector: 'IT' },
    INFY:       { name: 'INFOSYS LTD',                 basePrice: 1654.30,  tickSize: 0.25, sector: 'IT' },
    HDFCBANK:   { name: 'HDFC BANK LTD',               basePrice: 1720.40,  tickSize: 0.30, sector: 'Banking' },
    SBIN:       { name: 'STATE BANK OF INDIA',          basePrice: 830.40,   tickSize: 0.15, sector: 'Banking' },
    ICICIBANK:  { name: 'ICICI BANK LTD',              basePrice: 1125.60,  tickSize: 0.20, sector: 'Banking' },
    TATAMOTORS: { name: 'TATA MOTORS LTD',             basePrice: 960.15,   tickSize: 0.20, sector: 'Auto' },
    WIPRO:      { name: 'WIPRO LTD',                   basePrice: 457.80,   tickSize: 0.10, sector: 'IT' },
    BAJFINANCE: { name: 'BAJAJ FINANCE LTD',           basePrice: 7214.50,  tickSize: 1.0,  sector: 'Finance' }
  };

  // Live price store (updated by ticker)
  const livePrices = {};
  const priceHistories = {};

  // Initialise live prices & mini-histories
  Object.keys(ALL_STOCKS).forEach(key => {
    const stock = ALL_STOCKS[key];
    let price = stock.basePrice;
    livePrices[key] = { price, change: 0, changePct: 0 };
    priceHistories[key] = [];
    for (let i = 0; i < 20; i++) {
      const delta = (Math.random() - 0.5) * stock.tickSize * 3;
      price = Math.max(stock.basePrice * 0.92, Math.min(stock.basePrice * 1.08, price + delta));
      priceHistories[key].push(price);
    }
    livePrices[key].price = price;
    const firstPrice = priceHistories[key][0];
    livePrices[key].change = price - firstPrice;
    livePrices[key].changePct = ((price - firstPrice) / firstPrice) * 100;
  });

  // Tick all portfolio stocks
  const portfolioTickSimulator = () => {
    Object.keys(ALL_STOCKS).forEach(key => {
      const stock = ALL_STOCKS[key];
      const prev = livePrices[key].price;
      const bias = 0.02;
      const delta = ((Math.random() - 0.49) + bias) * stock.tickSize;
      const newPrice = Math.max(stock.basePrice * 0.9, Math.min(stock.basePrice * 1.1, prev + delta));
      livePrices[key].price = newPrice;
      priceHistories[key].push(newPrice);
      if (priceHistories[key].length > 25) priceHistories[key].shift();

      const firstPrice = priceHistories[key][0];
      livePrices[key].change = newPrice - firstPrice;
      livePrices[key].changePct = ((newPrice - firstPrice) / firstPrice) * 100;
    });
    // Refresh watchlist prices if visible
    refreshWatchlistPrices();
    // Refresh overview if visible
    const portfolioView = document.getElementById('view-portfolio');
    if (portfolioView && portfolioView.style.display !== 'none') {
      const overviewPane = document.getElementById('port-overview');
      if (overviewPane && overviewPane.style.display !== 'none') {
        updateOverviewStats();
      }
    }
  };
  setInterval(portfolioTickSimulator, 2500);

  // ---- Helper formatters ----
  const fmtRs = (n) => '₹' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtPct = (n) => (n >= 0 ? '+' : '-') + Math.abs(n).toFixed(2) + '%';
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

  // ---- State helpers ----
  const getPositions = () => {
    try { return JSON.parse(getPaperItem('paper_positions', '[]')) || []; }
    catch(e) { return []; }
  };
  const getCash = () => parseFloat(getPaperItem('paper_cash', '1000000.00')) || 1000000;
  const getTradeLogs = () => {
    try { return JSON.parse(getPaperItem('paper_history', '[]')) || []; }
    catch(e) { return []; }
  };
  const getWatchlist = () => {
    try { return JSON.parse(localStorage.getItem('watchlist')) || ['RELIANCE', 'TCS', 'SBIN']; }
    catch(e) { return ['RELIANCE', 'TCS', 'SBIN']; }
  };
  const saveWatchlist = (list) => localStorage.setItem('watchlist', JSON.stringify(list));

  // ---- Portfolio value calculation ----
  const calcPortfolio = () => {
    const positions = getPositions();
    const cash = getCash();
    let invested = 0;
    let currentValue = 0;
    let unrealizedPnl = 0;

    positions.forEach(pos => {
      const liveData = livePrices[pos.assetId];
      const curPrice = liveData ? liveData.price : pos.avgPrice;
      const cost = pos.avgPrice * pos.quantity;
      const val  = curPrice * pos.quantity;

      if (pos.type === 'BUY') {
        invested += cost;
        currentValue += val;
        unrealizedPnl += val - cost;
      }
    });

    const totalValue = cash + currentValue;
    const totalReturn = totalValue - 1000000;

    return { cash, invested, currentValue, unrealizedPnl, totalValue, totalReturn };
  };

  // ---- Portfolio Mock History (simulate 90 days) ----
  let portfolioHistory = null;
  const buildPortfolioHistory = (days) => {
    const pf = calcPortfolio();
    const baseVal = 1000000;
    const currentVal = pf.totalValue;
    const history = [];
    let val = baseVal;
    const trend = (currentVal - baseVal) / days;
    for (let i = 0; i < days; i++) {
      const noise = (Math.random() - 0.5) * 3000;
      val = clamp(val + trend + noise, baseVal * 0.85, baseVal * 1.3);
      history.push(val);
    }
    history[history.length - 1] = currentVal;
    return history;
  };

  // ================================================================
  //  SECTION: OVERVIEW
  // ================================================================
  const updateOverviewStats = () => {
    const pf = calcPortfolio();
    const positions = getPositions();
    const logs = getTradeLogs();

    // Overview cards
    document.getElementById('pov-total-value').textContent = fmtRs(pf.totalValue);
    document.getElementById('pov-total-change').textContent =
      (pf.totalReturn >= 0 ? '▲ ' : '▼ ') + fmtRs(pf.totalReturn) + ' since start';

    // Today P&L (simulate as fraction of unrealized)
    const todayPnl = pf.unrealizedPnl * 0.18 + (Math.random() - 0.5) * 200;
    const todayPct = pf.totalValue > 0 ? (todayPnl / pf.totalValue) * 100 : 0;
    const todayEl = document.getElementById('pov-today-pnl');
    const todayPctEl = document.getElementById('pov-today-pct');
    if (todayEl) {
      todayEl.textContent = (todayPnl >= 0 ? '+' : '') + fmtRs(todayPnl);
      todayEl.className = 'pov-value ' + (todayPnl >= 0 ? 'pnl-positive' : 'pnl-negative');
    }
    if (todayPctEl) todayPctEl.textContent = fmtPct(todayPct);

    // Total P&L
    const totalPnlEl = document.getElementById('pov-total-pnl');
    const totalPnlPctEl = document.getElementById('pov-total-pnl-pct');
    if (totalPnlEl) {
      totalPnlEl.textContent = (pf.totalReturn >= 0 ? '+' : '') + fmtRs(pf.totalReturn);
      totalPnlEl.className = 'pov-value ' + (pf.totalReturn >= 0 ? 'pnl-positive' : 'pnl-negative');
    }
    const returnPct = ((pf.totalReturn) / 1000000) * 100;
    if (totalPnlPctEl) {
      totalPnlPctEl.textContent = fmtPct(returnPct);
      totalPnlPctEl.className = 'pov-change ' + (returnPct >= 0 ? 'pnl-positive' : 'pnl-negative');
    }

    // Cash
    const cashEl = document.getElementById('pov-cash');
    if (cashEl) cashEl.textContent = fmtRs(pf.cash);

    // Invested
    const investedEl = document.getElementById('pov-invested');
    if (investedEl) investedEl.textContent = fmtRs(pf.invested);
    const posCountEl = document.getElementById('pov-positions-count');
    if (posCountEl) posCountEl.textContent = positions.length + ' position' + (positions.length !== 1 ? 's' : '');

    // ---- Allocation Donut ----
    drawAllocationDonut(pf, positions);

    // ---- Quick Stats ----
    // Best / Worst performer
    let best = null, worst = null;
    positions.forEach(pos => {
      if (pos.type !== 'BUY') return;
      const live = livePrices[pos.assetId];
      const curPrice = live ? live.price : pos.avgPrice;
      const pnlPct = ((curPrice - pos.avgPrice) / pos.avgPrice) * 100;
      if (best === null || pnlPct > best.pct) best = { id: pos.assetId, pct: pnlPct };
      if (worst === null || pnlPct < worst.pct) worst = { id: pos.assetId, pct: pnlPct };
    });

    const bestEl = document.getElementById('qs-best');
    const worstEl = document.getElementById('qs-worst');
    if (bestEl) bestEl.textContent = best ? `${best.id} (${fmtPct(best.pct)})` : '--';
    if (worstEl) worstEl.textContent = worst ? `${worst.id} (${fmtPct(worst.pct)})` : '--';

    // Trades
    const tradesEl = document.getElementById('qs-trades');
    if (tradesEl) tradesEl.textContent = logs.length;

    // Win rate (based on closed trades with positive P&L)
    const closedLogs = logs.filter(l => l.action === 'SELL' || l.style === 'Cover/Exit');
    const wins = closedLogs.filter(l => {
      const buyPos = logs.find(b => b.assetId === l.assetId && b.action === 'BUY');
      return buyPos && l.price > buyPos.price;
    });
    const winRateEl = document.getElementById('qs-winrate');
    if (winRateEl) {
      winRateEl.textContent = closedLogs.length > 0
        ? ((wins.length / closedLogs.length) * 100).toFixed(0) + '%'
        : '--';
    }

    // Return %
    const returnEl = document.getElementById('qs-return');
    if (returnEl) {
      returnEl.textContent = fmtPct(returnPct);
      returnEl.className = 'qs-val ' + (returnPct >= 0 ? 'green' : 'red');
    }

    // Risk level
    const riskEl = document.getElementById('qs-risk');
    if (riskEl) {
      const riskPct = (pf.invested / 1000000) * 100;
      if (riskPct < 30) { riskEl.textContent = 'Low'; riskEl.className = 'qs-val qs-badge qs-low'; }
      else if (riskPct < 70) { riskEl.textContent = 'Medium'; riskEl.className = 'qs-val qs-badge qs-medium'; }
      else { riskEl.textContent = 'High'; riskEl.className = 'qs-val qs-badge qs-high'; }
    }
  };

  const drawAllocationDonut = (pf, positions) => {
    const svg = document.getElementById('allocation-donut-svg');
    const legendEl = document.getElementById('allocation-legend');
    const centerEl = document.getElementById('donut-center-val');
    if (!svg) return;

    const total = pf.totalValue;
    const slices = [];
    const PALETTE = ['#10b981','#8b5cf6','#3b82f6','#f59e0b','#ef4444','#ec4899','#06b6d4'];

    // Build slices: one per holding + cash
    let colorIdx = 0;
    positions.forEach(pos => {
      if (pos.type !== 'BUY') return;
      const live = livePrices[pos.assetId];
      const curPrice = live ? live.price : pos.avgPrice;
      const val = curPrice * pos.quantity;
      if (val > 0) {
        slices.push({ label: pos.assetId, value: val, color: PALETTE[colorIdx % PALETTE.length] });
        colorIdx++;
      }
    });
    slices.push({ label: 'Cash', value: pf.cash, color: '#374151' });

    // Draw donut
    svg.innerHTML = '';
    const cx = 100, cy = 100, r = 80, innerR = 54;
    let startAngle = -Math.PI / 2;

    slices.forEach(slice => {
      const pct = slice.value / total;
      const angle = pct * 2 * Math.PI;
      const endAngle = startAngle + angle;

      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);
      const ix1 = cx + innerR * Math.cos(startAngle);
      const iy1 = cy + innerR * Math.sin(startAngle);
      const ix2 = cx + innerR * Math.cos(endAngle);
      const iy2 = cy + innerR * Math.sin(endAngle);
      const large = angle > Math.PI ? 1 : 0;

      const path = document.createElementNS('http://www.w3.org/2000/svg','path');
      path.setAttribute('d',
        `M ${ix1} ${iy1} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${innerR} ${innerR} 0 ${large} 0 ${ix1} ${iy1} Z`
      );
      path.setAttribute('fill', slice.color);
      path.setAttribute('stroke', 'var(--bg-dark-base)');
      path.setAttribute('stroke-width', '2');
      svg.appendChild(path);
      startAngle = endAngle;
    });

    // Center label
    const investedPct = ((total - pf.cash) / total) * 100;
    if (centerEl) centerEl.textContent = investedPct.toFixed(0) + '%';

    // Legend
    if (legendEl) {
      legendEl.innerHTML = '';
      slices.forEach(slice => {
        const pct = ((slice.value / total) * 100).toFixed(1);
        const div = document.createElement('div');
        div.className = 'alloc-legend-item';
        div.innerHTML = `
          <span class="alloc-dot" style="background:${slice.color};"></span>
          <span class="alloc-legend-label">${slice.label}</span>
          <span class="alloc-legend-pct">${pct}%</span>
        `;
        legendEl.appendChild(div);
      });
    }
  };

  // ================================================================
  //  SECTION: HOLDINGS
  // ================================================================
  const renderHoldings = () => {
    const positions = getPositions();
    const tbody = document.getElementById('holdings-tbody');
    const unrealizedEl = document.getElementById('holdings-unrealized-pill');
    if (!tbody) return;

    const buyPositions = positions.filter(p => p.type === 'BUY');

    if (buyPositions.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" class="empty-table-text">No holdings. Buy stocks from the Trading Terminal to see them here.</td></tr>';
      if (unrealizedEl) unrealizedEl.textContent = 'Unrealized P&L: ₹0.00';
      return;
    }

    let totalUnrealized = 0;
    tbody.innerHTML = '';

    buyPositions.forEach((pos, idx) => {
      const live = livePrices[pos.assetId];
      const curPrice = live ? live.price : pos.avgPrice;
      const curValue = curPrice * pos.quantity;
      const cost = pos.avgPrice * pos.quantity;
      const pnl = curValue - cost;
      const pnlPct = ((pnl) / cost) * 100;
      totalUnrealized += pnl;

      const stockInfo = ALL_STOCKS[pos.assetId];
      const pnlClass = pnl >= 0 ? 'pnl-positive' : 'pnl-negative';

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="stock-name-cell">
            <span class="stock-symbol">${pos.assetId}</span>
            <span class="stock-fullname">${stockInfo ? stockInfo.name : pos.assetId}</span>
          </div>
        </td>
        <td>${pos.quantity}</td>
        <td>${fmtRs(pos.avgPrice)}</td>
        <td>${fmtRs(curPrice)}</td>
        <td>${fmtRs(curValue)}</td>
        <td class="${pnlClass}">${pnl >= 0 ? '+' : ''}${fmtRs(pnl)}</td>
        <td class="${pnlClass}">${fmtPct(pnlPct)}</td>
        <td>
          <button class="sell-holdings-btn" data-assetid="${pos.assetId}" data-qty="${pos.quantity}">
            Sell All
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    // Bind sell buttons
    document.querySelectorAll('.sell-holdings-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const assetId = e.target.getAttribute('data-assetid');
        const qty = parseInt(e.target.getAttribute('data-qty'));
        quickSellFromPortfolio(assetId, qty);
      });
    });

    if (unrealizedEl) {
      unrealizedEl.textContent = `Unrealized P&L: ${totalUnrealized >= 0 ? '+' : ''}${fmtRs(totalUnrealized)}`;
      unrealizedEl.className = 'pill ' + (totalUnrealized >= 0 ? 'green' : 'red');
    }
  };

  const quickSellFromPortfolio = (assetId, qty) => {
    // Read current state
    let positions = getPositions();
    let cashBalance = getCash();
    let tradeLogs = getTradeLogs();
    const live = livePrices[assetId];
    const exitPrice = live ? live.price : (ALL_STOCKS[assetId]?.basePrice || 100);

    const posIdx = positions.findIndex(p => p.assetId === assetId && p.type === 'BUY');
    if (posIdx === -1) return;

    const pos = positions[posIdx];
    cashBalance += qty * exitPrice;
    positions.splice(posIdx, 1);

    tradeLogs.push({
      assetId,
      action: 'SELL',
      style: 'Portfolio Sale',
      quantity: qty,
      price: exitPrice,
      timestamp: Date.now()
    });

    setPaperItem('paper_positions', JSON.stringify(positions));
    setPaperItem('paper_cash', cashBalance);
    setPaperItem('paper_history', JSON.stringify(tradeLogs));

    showPortfolioToast(`Sold ${qty} shares of ${assetId} @ ${fmtRs(exitPrice)}`, 'success');
    renderHoldings();
    updateOverviewStats();
    renderTransactionHistory();
  };

  // ================================================================
  //  SECTION: TRANSACTION HISTORY
  // ================================================================
  const renderTransactionHistory = () => {
    const logs = getTradeLogs();
    const tbody = document.getElementById('history-tbody');
    if (!tbody) return;

    if (logs.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" class="empty-table-text">No transaction history yet. Execute trades to see history here.</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    // Show newest first
    [...logs].reverse().forEach(log => {
      const dt = new Date(log.timestamp);
      const date = dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
      const time = dt.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const total = log.price * log.quantity;
      const actionClass = log.action === 'BUY' ? 'buy' : 'sell';

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${date}</td>
        <td>${time}</td>
        <td>
          <div class="stock-name-cell">
            <span class="stock-symbol">${log.assetId}</span>
          </div>
        </td>
        <td><span class="action-badge ${actionClass}">${log.action}</span></td>
        <td>${log.quantity}</td>
        <td>${fmtRs(log.price)}</td>
        <td>${fmtRs(total)}</td>
        <td><span class="status-executed">✓ Executed</span></td>
      `;
      tbody.appendChild(tr);
    });
  };

  // Clear history button
  const clearHistoryBtn = document.getElementById('clear-history-btn');
  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener('click', () => {
      localStorage.removeItem('paper_history');
      renderTransactionHistory();
      showPortfolioToast('Transaction history cleared.', 'info');
    });
  }

  // ================================================================
  //  SECTION: PERFORMANCE CHART
  // ================================================================
  let currentPerfDays = 7;

  const drawPerformanceChart = (days) => {
    const svg = document.getElementById('perf-chart-svg');
    if (!svg) return;

    const history = buildPortfolioHistory(days);
    const pf = calcPortfolio();

    const width = 800, height = 300;
    const padX = 60, padY = 30;

    const minV = Math.min(...history);
    const maxV = Math.max(...history);
    const vRange = maxV - minV || 1;

    svg.innerHTML = '';

    // Gradient defs
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    grad.setAttribute('id', 'perf-fill-gradient');
    grad.setAttribute('x1','0'); grad.setAttribute('y1','0');
    grad.setAttribute('x2','0'); grad.setAttribute('y2','1');
    const isUp = history[history.length-1] >= history[0];
    const stopColor = isUp ? '#10b981' : '#ef4444';
    grad.innerHTML = `
      <stop offset="0%" stop-color="${stopColor}" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="${stopColor}" stop-opacity="0.0"/>
    `;
    defs.appendChild(grad);
    svg.appendChild(defs);

    // Grid lines
    for (let i = 0; i <= 5; i++) {
      const y = padY + (height - 2*padY) * (i/5);
      const price = maxV - vRange*(i/5);

      const gridLine = document.createElementNS('http://www.w3.org/2000/svg','line');
      gridLine.setAttribute('x1', padX); gridLine.setAttribute('y1', y.toString());
      gridLine.setAttribute('x2', width - padX); gridLine.setAttribute('y2', y.toString());
      gridLine.setAttribute('stroke','rgba(255,255,255,0.05)'); gridLine.setAttribute('stroke-width','1');
      svg.appendChild(gridLine);

      const label = document.createElementNS('http://www.w3.org/2000/svg','text');
      label.setAttribute('x', (padX - 5).toString()); label.setAttribute('y', (y + 4).toString());
      label.setAttribute('fill','rgba(255,255,255,0.4)'); label.setAttribute('font-size','9');
      label.setAttribute('text-anchor','end');
      label.textContent = '₹' + (price/100000).toFixed(1) + 'L';
      svg.appendChild(label);
    }

    // Date labels on X-axis
    const labelCount = Math.min(7, days);
    for (let i = 0; i <= labelCount; i++) {
      const dataIdx = Math.floor((i / labelCount) * (history.length - 1));
      const x = padX + (dataIdx / (history.length - 1)) * (width - 2*padX);
      const daysAgo = days - Math.floor((dataIdx / (history.length - 1)) * days);
      const date = new Date(Date.now() - daysAgo * 86400000);
      const label = date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });

      const xLabel = document.createElementNS('http://www.w3.org/2000/svg','text');
      xLabel.setAttribute('x', x.toString()); xLabel.setAttribute('y', (height - padY + 16).toString());
      xLabel.setAttribute('fill','rgba(255,255,255,0.35)'); xLabel.setAttribute('font-size','9');
      xLabel.setAttribute('text-anchor','middle');
      xLabel.textContent = label;
      svg.appendChild(xLabel);
    }

    // Line path
    const pts = history.map((val, idx) => {
      const x = padX + (idx / (history.length - 1)) * (width - 2*padX);
      const y = padY + (1 - (val - minV) / vRange) * (height - 2*padY);
      return { x, y };
    });

    let pathD = pts.map((pt, i) => (i === 0 ? `M ${pt.x} ${pt.y}` : ` L ${pt.x} ${pt.y}`)).join('');

    const strokePath = document.createElementNS('http://www.w3.org/2000/svg','path');
    strokePath.setAttribute('d', pathD);
    strokePath.setAttribute('fill','none');
    strokePath.setAttribute('stroke', stopColor);
    strokePath.setAttribute('stroke-width','2.5');
    strokePath.setAttribute('stroke-linecap','round');
    svg.appendChild(strokePath);

    // Fill area
    const fillD = pathD + ` L ${pts[pts.length-1].x} ${height-padY} L ${pts[0].x} ${height-padY} Z`;
    const fillPath = document.createElementNS('http://www.w3.org/2000/svg','path');
    fillPath.setAttribute('d', fillD);
    fillPath.setAttribute('fill','url(#perf-fill-gradient)');
    svg.appendChild(fillPath);

    // Dot on last point
    const last = pts[pts.length-1];
    const dotOuter = document.createElementNS('http://www.w3.org/2000/svg','circle');
    dotOuter.setAttribute('cx', last.x); dotOuter.setAttribute('cy', last.y);
    dotOuter.setAttribute('r','7'); dotOuter.setAttribute('fill', isUp ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)');
    svg.appendChild(dotOuter);
    const dotInner = document.createElementNS('http://www.w3.org/2000/svg','circle');
    dotInner.setAttribute('cx', last.x); dotInner.setAttribute('cy', last.y);
    dotInner.setAttribute('r','3.5'); dotInner.setAttribute('fill', stopColor);
    svg.appendChild(dotInner);

    // Baseline (starting value)
    const baseY = padY + (1 - (1000000 - minV) / vRange) * (height - 2*padY);
    const baseLine = document.createElementNS('http://www.w3.org/2000/svg','line');
    baseLine.setAttribute('x1', padX); baseLine.setAttribute('y1', baseY.toString());
    baseLine.setAttribute('x2', width-padX); baseLine.setAttribute('y2', baseY.toString());
    baseLine.setAttribute('stroke','rgba(255,255,255,0.15)'); baseLine.setAttribute('stroke-width','1');
    baseLine.setAttribute('stroke-dasharray','4 4');
    svg.appendChild(baseLine);

    // Update stat cards
    const currentValEl = document.getElementById('perf-current-val');
    const totalReturnEl = document.getElementById('perf-total-return');
    const maxDdEl = document.getElementById('perf-max-dd');

    if (currentValEl) currentValEl.textContent = fmtRs(pf.totalValue);

    const totalReturn = pf.totalValue - 1000000;
    const totalReturnPct = (totalReturn / 1000000) * 100;
    if (totalReturnEl) {
      totalReturnEl.textContent = (totalReturn >= 0 ? '+' : '') + fmtRs(totalReturn) + ' (' + fmtPct(totalReturnPct) + ')';
      totalReturnEl.className = 'perf-stat-val ' + (totalReturn >= 0 ? 'pnl-positive' : 'pnl-negative');
    }

    // Max drawdown
    let maxVal = history[0];
    let maxDrawdown = 0;
    history.forEach(v => {
      if (v > maxVal) maxVal = v;
      const dd = (maxVal - v) / maxVal * 100;
      if (dd > maxDrawdown) maxDrawdown = dd;
    });
    if (maxDdEl) maxDdEl.textContent = '-' + maxDrawdown.toFixed(2) + '%';
  };

  // Stock performance breakdown cards
  const renderStockPerfCards = () => {
    const grid = document.getElementById('stock-perf-grid');
    if (!grid) return;
    grid.innerHTML = '';

    Object.keys(ALL_STOCKS).forEach(key => {
      const stock = ALL_STOCKS[key];
      const live = livePrices[key];
      const isUp = live.changePct >= 0;
      const history = priceHistories[key] || [];

      const card = document.createElement('div');
      card.className = 'stock-perf-card';

      // Mini SVG sparkline
      let miniSvgPath = '';
      if (history.length >= 2) {
        const minP = Math.min(...history);
        const maxP = Math.max(...history);
        const rng = maxP - minP || 1;
        const pts = history.map((v, i) => {
          const x = (i / (history.length-1)) * 120;
          const y = 30 - ((v - minP) / rng) * 28;
          return `${x} ${y}`;
        });
        miniSvgPath = `<polyline points="${pts.join(', ')}" fill="none" stroke="${isUp ? '#10b981' : '#ef4444'}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      }

      card.innerHTML = `
        <div>
          <div class="stock-perf-symbol">${key}</div>
          <div class="stock-perf-name">${stock.sector}</div>
        </div>
        <div class="stock-perf-price">${fmtRs(live.price)}</div>
        <span class="stock-perf-change ${isUp ? 'positive' : 'negative'}">${fmtPct(live.changePct)}</span>
        <svg viewBox="0 0 120 30" class="watchlist-mini-chart" style="height:32px;">${miniSvgPath}</svg>
        <div class="stock-mini-bar">
          <div class="stock-mini-bar-fill" style="width:${Math.abs(live.changePct)*10}%;background:${isUp ? '#10b981':'#ef4444'};"></div>
        </div>
      `;
      grid.appendChild(card);
    });
  };

  // Perf interval buttons
  document.querySelectorAll('.perf-interval-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.perf-interval-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentPerfDays = parseInt(btn.getAttribute('data-days'));
      drawPerformanceChart(currentPerfDays);
    });
  });

  // ================================================================
  //  SECTION: WATCHLIST
  // ================================================================
  const renderWatchlist = () => {
    const grid = document.getElementById('watchlist-grid');
    const emptyMsg = document.getElementById('watchlist-empty-msg');
    if (!grid) return;

    const watchlist = getWatchlist();
    grid.innerHTML = '';

    if (watchlist.length === 0) {
      if (emptyMsg) emptyMsg.style.display = '';
      return;
    }
    if (emptyMsg) emptyMsg.style.display = 'none';

    watchlist.forEach(symbol => {
      const stock = ALL_STOCKS[symbol];
      if (!stock) return;

      const live = livePrices[symbol];
      if (!live) return;

      const history = priceHistories[symbol] || [];
      const isUp = live.changePct >= 0;

      // Mini sparkline
      let miniSvgPath = '';
      if (history.length >= 2) {
        const minP = Math.min(...history);
        const maxP = Math.max(...history);
        const rng = maxP - minP || 1;
        const pts = history.map((v, i) => {
          const x = (i / (history.length-1)) * 160;
          const y = 40 - ((v - minP) / rng) * 36;
          return `${x} ${y}`;
        });
        miniSvgPath = `<polyline points="${pts.join(', ')}" fill="none" stroke="${isUp ? '#10b981':'#ef4444'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
      }

      const item = document.createElement('div');
      item.className = 'watchlist-item';
      item.setAttribute('data-symbol', symbol);
      item.innerHTML = `
        <div class="watchlist-item-header">
          <div>
            <div class="watchlist-symbol">${symbol}</div>
            <div class="watchlist-fullname">${stock.name}</div>
          </div>
          <button class="watchlist-remove-btn" data-symbol="${symbol}" title="Remove from watchlist">✕</button>
        </div>
        <div class="watchlist-price-row">
          <span class="watchlist-price" id="wl-price-${symbol}">${fmtRs(live.price)}</span>
          <span class="watchlist-change ${isUp ? 'up' : 'down'}" id="wl-change-${symbol}">
            ${isUp ? '▲' : '▼'} ${Math.abs(live.changePct).toFixed(2)}%
          </span>
        </div>
        <div class="watchlist-mini-chart">
          <svg viewBox="0 0 160 40">${miniSvgPath}</svg>
        </div>
        <div class="watchlist-actions">
          <button class="watchlist-buy-btn" data-symbol="${symbol}">▲ Buy</button>
          <button class="watchlist-sell-btn" data-symbol="${symbol}">▼ Sell</button>
        </div>
      `;
      grid.appendChild(item);
    });

    // Bind remove buttons
    document.querySelectorAll('.watchlist-remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sym = e.target.getAttribute('data-symbol');
        removeFromWatchlist(sym);
      });
    });

    // Bind buy/sell buttons (switch to terminal + select stock)
    document.querySelectorAll('.watchlist-buy-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sym = e.target.getAttribute('data-symbol');
        switchToTerminalAndSelect(sym, 'buy');
      });
    });
    document.querySelectorAll('.watchlist-sell-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sym = e.target.getAttribute('data-symbol');
        switchToTerminalAndSelect(sym, 'sell');
      });
    });
  };

  const refreshWatchlistPrices = () => {
    const watchlist = getWatchlist();
    watchlist.forEach(symbol => {
      const live = livePrices[symbol];
      if (!live) return;
      const isUp = live.changePct >= 0;

      const priceEl = document.getElementById(`wl-price-${symbol}`);
      const changeEl = document.getElementById(`wl-change-${symbol}`);

      if (priceEl) priceEl.textContent = fmtRs(live.price);
      if (changeEl) {
        changeEl.textContent = `${isUp ? '▲' : '▼'} ${Math.abs(live.changePct).toFixed(2)}%`;
        changeEl.className = 'watchlist-change ' + (isUp ? 'up' : 'down');
      }
    });
  };

  const removeFromWatchlist = (symbol) => {
    let list = getWatchlist().filter(s => s !== symbol);
    saveWatchlist(list);
    renderWatchlist();
    showPortfolioToast(`${symbol} removed from watchlist`, 'info');
  };

  const switchToTerminalAndSelect = (symbol, action) => {
    // Check if stock is in terminal selector
    const terminalSelector = document.getElementById('paper-stock-select');
    if (terminalSelector) {
      const option = terminalSelector.querySelector(`option[value="${symbol}"]`);
      if (option) {
        terminalSelector.value = symbol;
        terminalSelector.dispatchEvent(new Event('change'));
      }
    }
    // Switch to terminal tab
    document.getElementById('tab-terminal')?.click();
    // Trigger buy or sell mode
    if (action === 'buy') {
      document.getElementById('order-tab-buy')?.click();
    } else {
      document.getElementById('order-tab-sell')?.click();
    }
  };

  // Add to watchlist button
  const addWatchlistBtn = document.getElementById('watchlist-add-btn');
  if (addWatchlistBtn) {
    addWatchlistBtn.addEventListener('click', () => {
      const select = document.getElementById('watchlist-add-select');
      const symbol = select?.value;
      if (!symbol) return;

      let list = getWatchlist();
      if (list.includes(symbol)) {
        showPortfolioToast(`${symbol} is already in your watchlist`, 'warning');
        return;
      }
      list.push(symbol);
      saveWatchlist(list);
      if (select) select.value = '';
      renderWatchlist();
      showPortfolioToast(`${symbol} added to watchlist!`, 'success');
    });
  }

  // ================================================================
  //  PORTFOLIO SUB-TAB ROUTING
  // ================================================================
  document.querySelectorAll('.port-subtab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.port-subtab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const subtab = btn.getAttribute('data-subtab');
      ['overview', 'holdings', 'history', 'chart', 'watchlist'].forEach(id => {
        const el = document.getElementById(`port-${id}`);
        if (el) el.style.display = (id === subtab) ? '' : 'none';
      });

      // Load section data
      if (subtab === 'overview') updateOverviewStats();
      if (subtab === 'holdings') renderHoldings();
      if (subtab === 'history') renderTransactionHistory();
      if (subtab === 'chart')   { drawPerformanceChart(currentPerfDays); renderStockPerfCards(); }
      if (subtab === 'watchlist') renderWatchlist();
    });
  });

  // ================================================================
  //  GLOBAL REFRESH (called when switching to Portfolio tab)
  // ================================================================
  window.refreshPortfolioSection = () => {
    updateOverviewStats();
  };

  // ================================================================
  //  PORTFOLIO TOAST
  // ================================================================
  const showPortfolioToast = (message, type = 'info') => {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span class="toast-message">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 4000);
  };

  // Initialize default watchlist if none exists
  if (!localStorage.getItem('watchlist')) {
    saveWatchlist(['RELIANCE', 'TCS', 'SBIN', 'TATAMOTORS']);
  }

})();
