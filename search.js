/**
 * TradeXP Smart Search & Command Palette (v5.0)
 * Global intelligent search across Courses, Lessons, Financial Tools, Markets, and AI Mentor.
 * 
 * Features:
 * - Shortcut support: Cmd+K / Ctrl+K / '/'
 * - Centered desktop command palette with dimmed backdrop & mobile sheet
 * - Instant indexed local search with typo tolerance and synonyms
 * - Natural Hinglish mapping ("share kya hota hai" -> What is a Stock?, "sip calculate" -> SIP Calculator)
 * - Keyboard navigation (Up/Down arrows, Enter to open, Esc to close)
 * - Category filtering (All, Courses, Lessons, Tools, Markets, AI)
 * - Zero external dependencies, fast and accessible
 */

(function(window) {
  'use strict';

  // Comprehensive TradeXP Knowledge & Feature Index
  const SEARCH_INDEX = [
    // --- COURSES & PATHWAYS ---
    {
      id: 'course-1',
      title: 'Stock Market Fundamentals',
      category: 'Courses',
      badge: 'Course 1',
      desc: 'Complete foundation covering shares, exchanges, candlesticks, corporate actions, and investing.',
      url: 'dashboard.html',
      icon: '🎓',
      keywords: ['fundamentals', 'basics', 'course', 'curriculum', 'beginner', 'introduction', 'stock market', 'learning']
    },
    {
      id: 'module-1',
      title: 'Module 1: Shares & Ownership',
      category: 'Courses',
      badge: 'Module 1',
      desc: 'Understand fractional business equity, company ownership, and why firms issue shares.',
      url: 'dashboard.html?module=1',
      icon: '🏢',
      keywords: ['shares', 'ownership', 'equity', 'abc ltd', 'what is a stock', 'hissedari', 'malkana haq']
    },
    {
      id: 'module-2',
      title: 'Module 2: Exchanges & Participants',
      category: 'Courses',
      badge: 'Module 2',
      desc: 'Explore NSE, BSE, SEBI regulation, FII, DII, and retail demat accounts.',
      url: 'dashboard.html?module=2',
      icon: '🏛️',
      keywords: ['nse', 'bse', 'exchanges', 'participants', 'retail', 'fii', 'dii', 'demat', 'sebi', 'dalal street']
    },
    {
      id: 'module-3',
      title: 'Module 3: Orders & Candlesticks',
      category: 'Courses',
      badge: 'Module 3',
      desc: 'Master candlestick charts, green vs red candles, market vs limit orders, and order books.',
      url: 'dashboard.html?module=3',
      icon: '📊',
      keywords: ['candlesticks', 'orders', 'green candle', 'red candle', 'limit order', 'market order', 'bid ask', 'charts']
    },
    {
      id: 'module-4',
      title: 'Module 4: Corporate Actions & Dividends',
      category: 'Courses',
      badge: 'Module 4',
      desc: 'Learn how dividends, stock splits, bonus shares, rights issues, and buybacks work.',
      url: 'dashboard.html?module=4',
      icon: '📄',
      keywords: ['dividends', 'stock split', 'bonus shares', 'rights issue', 'buyback', 'corporate actions', 'dividend yield']
    },
    {
      id: 'module-5',
      title: 'Module 5: Smart Investing & Compounding',
      category: 'Courses',
      badge: 'Module 5',
      desc: 'Harness the exponential power of compounding, SIP disciplined investing, and portfolio allocation.',
      url: 'dashboard.html?module=5',
      icon: '🎯',
      keywords: ['compounding', 'sip', 'long term', 'investing', 'mutual funds', 'portfolio', 'asset allocation', 'wealth']
    },

    // --- LESSONS ---
    {
      id: 'lesson-1-1',
      title: 'Lesson 1: What is a Stock? (ABC Ltd. Simulator)',
      category: 'Lessons',
      badge: 'Lesson 1.1',
      desc: 'Interactive equity slice simulation: understand fractional ownership and why businesses issue stock.',
      url: 'lesson.html?course=course-1&lesson=lesson-1-1',
      icon: '🍕',
      keywords: ['what is a stock', 'share kya hota hai', 'stock definition', 'fractional ownership', 'abc ltd', 'shares', 'equity']
    },
    {
      id: 'lesson-1-2',
      title: 'Lesson 2: How Stocks are Traded in India',
      category: 'Lessons',
      badge: 'Lesson 1.2',
      desc: 'How buyers and sellers match on electronic order books through licensed stock brokers.',
      url: 'lesson.html?course=course-1&lesson=lesson-1-2',
      icon: '🔄',
      keywords: ['how stocks trade', 'trading mechanism', 'electronic order book', 'brokers', 'matching engine']
    },
    {
      id: 'lesson-1-3',
      title: 'Lesson 3: Why Do Stock Prices Move?',
      category: 'Lessons',
      badge: 'Lesson 1.3',
      desc: 'Supply and demand dynamics, company earnings, news flow, and macroeconomic catalysts.',
      url: 'lesson.html?course=course-1&lesson=lesson-1-3',
      icon: '📈',
      keywords: ['why prices move', 'supply and demand', 'earnings', 'price fluctuation', 'volatility', 'bhav kyun badhta hai']
    },
    {
      id: 'lesson-2-1',
      title: 'Lesson 4: NSE vs BSE — Indian Stock Exchanges',
      category: 'Lessons',
      badge: 'Lesson 2.1',
      desc: 'Compare the National Stock Exchange (NSE) and Bombay Stock Exchange (BSE), NIFTY 50 and SENSEX.',
      url: 'lesson.html?course=course-1&lesson=lesson-2-1',
      icon: '🇮🇳',
      keywords: ['nse vs bse', 'national stock exchange', 'bombay stock exchange', 'nifty', 'sensex', 'indices']
    },
    {
      id: 'lesson-2-2',
      title: 'Lesson 5: Market Participants: Retail, DII & FII',
      category: 'Lessons',
      badge: 'Lesson 2.2',
      desc: 'Understand who moves markets: Domestic Institutional Investors, Foreign Institutions, and Retail traders.',
      url: 'lesson.html?course=course-1&lesson=lesson-2-2',
      icon: '👥',
      keywords: ['fii', 'dii', 'retail', 'institutions', 'market participants', 'foreign investors', 'mutual funds']
    },
    {
      id: 'lesson-2-3',
      title: 'Lesson 6: Demat & Trading Accounts Explained',
      category: 'Lessons',
      badge: 'Lesson 2.3',
      desc: 'The essential trio: Savings Bank Account, Trading Account, and Demat Repository (NSDL/CDSL).',
      url: 'lesson.html?course=course-1&lesson=lesson-2-3',
      icon: '💼',
      keywords: ['demat account', 'trading account', 'nsdl', 'cdsl', 'broker account', 'how to open demat']
    },
    {
      id: 'lesson-3-1',
      title: 'Lesson 7: Reading Candlestick Charts (Green vs Red)',
      category: 'Lessons',
      badge: 'Lesson 3.1',
      desc: 'Understand OHLC: Open, High, Low, Close, upper/lower wicks, and bullish vs bearish sentiment.',
      url: 'lesson.html?course=course-1&lesson=lesson-3-1',
      icon: '🕯️',
      keywords: ['candlestick', 'candle pattern', 'green candle', 'red candle', 'ohlc', 'wicks', 'bullish', 'bearish', 'chart reading']
    },
    {
      id: 'lesson-3-2',
      title: 'Lesson 8: Market Orders vs Limit Orders',
      category: 'Lessons',
      badge: 'Lesson 3.2',
      desc: 'When to execute instantly at current market price vs locking in an exact price limit.',
      url: 'lesson.html?course=course-1&lesson=lesson-3-2',
      icon: '⚡',
      keywords: ['market order', 'limit order', 'order types', 'slippage', 'execution', 'order place kaise kare']
    },
    {
      id: 'lesson-3-3',
      title: 'Lesson 9: Bid-Ask Spread and Order Book Depth',
      category: 'Lessons',
      badge: 'Lesson 3.3',
      desc: 'Level 2 market depth: bid quantities, ask prices, liquidity, and execution spread.',
      url: 'lesson.html?course=course-1&lesson=lesson-3-3',
      icon: '📖',
      keywords: ['bid ask spread', 'order book depth', 'market depth', 'liquidity', 'spread']
    },
    {
      id: 'lesson-4-1',
      title: 'Lesson 10: Dividends & Bonus Shares',
      category: 'Lessons',
      badge: 'Lesson 4.1',
      desc: 'Cash payout of corporate earnings and free additional shares awarded to shareholders.',
      url: 'lesson.html?course=course-1&lesson=lesson-4-1',
      icon: '💰',
      keywords: ['dividend', 'bonus shares', 'record date', 'ex-dividend date', 'dividend yield', 'munafa']
    },
    {
      id: 'lesson-4-2',
      title: 'Lesson 11: Stock Splits & Face Value',
      category: 'Lessons',
      badge: 'Lesson 4.2',
      desc: 'Why companies split shares (e.g. 1:10 split), impact on share price and liquidity.',
      url: 'lesson.html?course=course-1&lesson=lesson-4-2',
      icon: '✂️',
      keywords: ['stock split', 'face value', 'share split', 'liquidity', 'split ratio']
    },
    {
      id: 'lesson-5-1',
      title: 'Lesson 13: Power of Compounding & Disciplined SIP',
      category: 'Lessons',
      badge: 'Lesson 5.1',
      desc: 'Albert Einstein\'s 8th wonder: how monthly automated SIP compounding generates exponential wealth over time.',
      url: 'lesson.html?course=course-1&lesson=lesson-5-1',
      icon: '🌱',
      keywords: ['compounding', 'sip', 'systematic investment plan', 'power of compounding', 'wealth creation', 'sip return']
    },
    {
      id: 'lesson-5-2',
      title: 'Lesson 14: Risk vs Return & Diversification',
      category: 'Lessons',
      badge: 'Lesson 5.2',
      desc: 'Never put all your eggs in one basket: sector diversification and risk management.',
      url: 'lesson.html?course=course-1&lesson=lesson-5-2',
      icon: '🛡️',
      keywords: ['risk management', 'diversification', 'risk vs return', 'asset allocation', 'portfolio risk']
    },

    // --- FINANCIAL TOOLS ---
    {
      id: 'tool-sip',
      title: 'SIP Calculator',
      category: 'Tools',
      badge: 'Calculator',
      desc: 'Calculate expected returns on monthly Systematic Investment Plans with compound interest projections.',
      url: 'hub.html?tool=sip',
      icon: '🧮',
      keywords: ['sip calculator', 'sip calculate', 'sip return', 'sip formula', 'monthly investment', 'sip planner']
    },
    {
      id: 'tool-lumpsum',
      title: 'Lumpsum Calculator',
      category: 'Tools',
      badge: 'Calculator',
      desc: 'Project wealth growth on one-time mutual fund or equity investments across multi-year horizons.',
      url: 'hub.html?tool=lump',
      icon: '🪙',
      keywords: ['lumpsum calculator', 'one time investment', 'mutual fund lumpsum', 'compound growth']
    },
    {
      id: 'tool-swp',
      title: 'SWP Planner (Systematic Withdrawal)',
      category: 'Tools',
      badge: 'Calculator',
      desc: 'Plan monthly regular income cashflows while keeping your remaining principal invested.',
      url: 'hub.html?tool=swp',
      icon: '📅',
      keywords: ['swp planner', 'systematic withdrawal plan', 'pension', 'monthly income', 'retirement']
    },
    {
      id: 'tool-rr',
      title: 'Risk–Reward Calculator & Position Sizer',
      category: 'Tools',
      badge: 'Risk Tool',
      desc: 'Determine exact entry, stop-loss, target, and position lot size based on the 1% capital risk rule.',
      url: 'hub.html?tool=rr',
      icon: '⚖️',
      keywords: ['risk reward calculator', 'r:r', 'risk reward ratio', 'position sizing', 'stop loss calculator', '1% rule']
    },
    {
      id: 'tool-compound',
      title: 'Compounding Planner',
      category: 'Tools',
      badge: 'Wealth Tool',
      desc: 'Visualize exponential compounding curves across 5, 10, 20, and 30-year horizons.',
      url: 'hub.html?tool=compound',
      icon: '📈',
      keywords: ['compounding planner', 'compound interest', 'growth curve', 'wealth trajectory']
    },

    // --- MARKETS & PRACTICE ---
    {
      id: 'market-terminal',
      title: 'Live Market Terminal & Screener',
      category: 'Markets',
      badge: 'Terminal',
      desc: 'Real-time charts, technical indicators, candlestick OHLC, and Indian market research.',
      url: 'research.html',
      icon: '📊',
      keywords: ['market terminal', 'research', 'nifty chart', 'sensex chart', 'live market', 'screener', 'stocks']
    },
    {
      id: 'paper-trading',
      title: 'Virtual Paper Trading Simulator',
      category: 'Practice',
      badge: 'Simulator',
      desc: 'Practice buying and selling Indian equities with ₹10,00,000 virtual capital in real market conditions.',
      url: 'paper-trading.html',
      icon: '🎮',
      keywords: ['paper trading', 'virtual trading', 'simulator', 'demo trade', 'practice trading', 'zero risk', 'fake money']
    },
    {
      id: 'psychology-sim',
      title: 'Trading Psychology & Discipline Simulator',
      category: 'Practice',
      badge: 'Interactive',
      desc: 'Master FOMO, revenge trading, loss acceptance, and trader mindset through interactive scenarios.',
      url: 'dashboard.html#psychology',
      icon: '🧠',
      keywords: ['trading psychology', 'fomo', 'revenge trading', 'discipline', 'mark douglas', 'mindset', 'emotions']
    },
    {
      id: 'learning-hub',
      title: 'Video Learning Hub & Masterclasses',
      category: 'Courses',
      badge: 'Media Hub',
      desc: 'Curated stock market masterclasses from Zerodha Varsity, Mark Douglas, and Naval Ravikant.',
      url: 'hub.html',
      icon: '🎥',
      keywords: ['videos', 'youtube', 'zerodha varsity', 'naval ravikant', 'mark douglas', 'masterclass', 'learning hub']
    },

    // --- AI MENTOR ---
    {
      id: 'ai-mentor-main',
      title: 'TradeXP AI Market Mentor',
      category: 'AI Mentor',
      badge: '24/7 AI',
      desc: 'Ask any stock market question in English or Hinglish. Get instant, grounded explanations.',
      url: 'ai.html',
      icon: '🤖',
      keywords: ['ai mentor', 'ask ai', 'ai doubt solver', 'chatbot', 'mentor', 'help', 'financial questions', 'ai tutor']
    },
    {
      id: 'ai-mentor-stock',
      title: 'Ask AI: "What is a stock and equity?"',
      category: 'AI Mentor',
      badge: 'Prompt',
      desc: 'Get a beginner-friendly explanation of shares, ownership, and stock market mechanics.',
      url: 'ai.html?q=What+is+a+stock%3F',
      icon: '💡',
      keywords: ['what is a stock', 'share kya hota hai', 'equity explanation', 'stock basics']
    },
    {
      id: 'ai-mentor-risk',
      title: 'Ask AI: "Explain the 1% Risk Management Rule"',
      category: 'AI Mentor',
      badge: 'Prompt',
      desc: 'Learn how professional traders protect capital and prevent catastrophic account drawdown.',
      url: 'ai.html?q=Explain+the+1%25+Risk+Management+Rule',
      icon: '🛡️',
      keywords: ['risk management', '1% rule', 'capital preservation', 'stop loss discipline']
    },
    {
      id: 'ai-mentor-sip',
      title: 'Ask AI: "How does SIP compounding create wealth?"',
      category: 'AI Mentor',
      badge: 'Prompt',
      desc: 'Understand long-term index investing and rupee cost averaging in Indian markets.',
      url: 'ai.html?q=How+does+SIP+work%3F',
      icon: '💰',
      keywords: ['how sip works', 'sip compounding', 'mutual fund sip', 'sip kaise kare']
    }
  ];

  // Natural Hinglish & Synonym Keyword Map
  const HINGLISH_SYNONYMS = {
    'share kya hota hai': ['what is a stock', 'equity', 'shares'],
    'share kya hai': ['what is a stock', 'shares'],
    'stock kya hota hai': ['what is a stock', 'abc ltd'],
    'hissedari': ['shares', 'ownership', 'equity'],
    'malkana haq': ['ownership', 'equity'],
    'sip calculate': ['sip calculator', 'compounding'],
    'sip kaise kare': ['sip', 'compounding', 'investing'],
    'demat kya hota hai': ['demat account', 'trading account'],
    'laal hara candle': ['candlestick', 'green candle', 'red candle'],
    'candle pattern': ['candlestick', 'charts'],
    'risk reward': ['risk reward calculator', '1% rule'],
    'stop loss': ['risk reward calculator', 'position sizing'],
    'nifty kya hai': ['nse vs bse', 'national stock exchange', 'nifty 50'],
    'sensex kya hai': ['nse vs bse', 'bombay stock exchange', 'sensex'],
    'dalal street': ['bse', 'nse', 'exchanges'],
    'fake money': ['paper trading', 'virtual trading'],
    'munafa': ['dividends', 'earnings'],
    'kaha se start kare': ['fundamentals', 'course 1', 'basics']
  };

  const SmartSearch = {
    isOpen: false,
    activeCategory: 'All',
    selectedIndex: 0,
    currentResults: [],

    // 1. Inject Search Palette HTML into DOM
    injectModal: function() {
      if (document.getElementById('tradexp-search-modal')) return;

      const modalHtml = `
        <div id="tradexp-search-modal" class="search-palette-backdrop" aria-hidden="true">
          <div class="search-palette-modal glass-card" role="dialog" aria-modal="true" aria-labelledby="search-modal-label">
            
            <!-- Search Header Bar -->
            <div class="search-input-wrapper">
              <span class="search-input-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </span>
              <input type="text" id="global-search-input" class="search-input-field" placeholder="Search lessons, tools, markets, AI topics... (or ask in Hinglish)" autocomplete="off" spellcheck="false" aria-label="Search TradeXP">
              <button type="button" class="search-clear-btn" id="search-clear-btn" aria-label="Clear search" style="display: none;">
                &times;
              </button>
              <kbd class="search-esc-badge" id="search-close-esc" title="Press Esc to close">ESC</kbd>
            </div>

            <!-- Category Pills Bar -->
            <div class="search-category-strip" role="tablist" aria-label="Search Categories">
              <button type="button" class="search-cat-pill active" data-category="All" role="tab" aria-selected="true">All</button>
              <button type="button" class="search-cat-pill" data-category="Courses" role="tab" aria-selected="false">Courses</button>
              <button type="button" class="search-cat-pill" data-category="Lessons" role="tab" aria-selected="false">Lessons</button>
              <button type="button" class="search-cat-pill" data-category="Tools" role="tab" aria-selected="false">Tools</button>
              <button type="button" class="search-cat-pill" data-category="Markets" role="tab" aria-selected="false">Markets</button>
              <button type="button" class="search-cat-pill" data-category="AI Mentor" role="tab" aria-selected="false">AI Mentor</button>
            </div>

            <!-- Search Results Scroll Area -->
            <div class="search-results-area" id="search-results-area" role="listbox">
              <div class="search-empty-state" id="search-empty-state">
                <div class="empty-quick-prompts">
                  <span class="quick-title">Popular Searches:</span>
                  <div class="quick-chips">
                    <button type="button" class="search-chip-btn" data-query="What is a stock?">🍕 What is a Stock?</button>
                    <button type="button" class="search-chip-btn" data-query="SIP calculator">🧮 SIP Calculator</button>
                    <button type="button" class="search-chip-btn" data-query="Candlestick charts">📊 Candlesticks</button>
                    <button type="button" class="search-chip-btn" data-query="Risk management 1% rule">🛡️ 1% Risk Rule</button>
                    <button type="button" class="search-chip-btn" data-query="share kya hota hai">🇮🇳 "share kya hota hai"</button>
                  </div>
                </div>
              </div>
              <div class="search-results-list" id="search-results-list"></div>
            </div>

            <!-- Keyboard Navigation Footer -->
            <div class="search-footer-bar">
              <div class="search-footer-hints">
                <span class="hint-item"><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
                <span class="hint-item"><kbd>↵</kbd> Select</span>
                <span class="hint-item"><kbd>ESC</kbd> Close</span>
              </div>
              <div class="search-footer-brand">
                <span>Trade<strong>XP</strong> Smart Search</span>
              </div>
            </div>

          </div>
        </div>
      `;

      const div = document.createElement('div');
      div.innerHTML = modalHtml;
      document.body.appendChild(div.firstElementChild);

      this.bindEvents();
    },

    // 2. Open Search Palette
    open: function(initialQuery = '') {
      this.injectModal();
      const modal = document.getElementById('tradexp-search-modal');
      const input = document.getElementById('global-search-input');
      if (!modal || !input) return;

      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      this.isOpen = true;

      if (initialQuery) {
        input.value = initialQuery;
        this.performSearch(initialQuery);
      } else {
        input.value = '';
        this.renderPopularSuggestions();
      }

      setTimeout(() => input.focus(), 50);
    },

    // 3. Close Search Palette
    close: function() {
      const modal = document.getElementById('tradexp-search-modal');
      if (!modal) return;

      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      this.isOpen = false;
      this.selectedIndex = 0;
    },

    // 4. Bind DOM & Keyboard Events
    bindEvents: function() {
      const modal = document.getElementById('tradexp-search-modal');
      const input = document.getElementById('global-search-input');
      const clearBtn = document.getElementById('search-clear-btn');
      const escBadge = document.getElementById('search-close-esc');
      const resultsList = document.getElementById('search-results-list');

      // Click outside to close
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.close();
      });

      // Clear button
      clearBtn.addEventListener('click', () => {
        input.value = '';
        clearBtn.style.display = 'none';
        this.renderPopularSuggestions();
        input.focus();
      });

      // Esc badge click
      if (escBadge) {
        escBadge.addEventListener('click', () => this.close());
      }

      // Input changes
      input.addEventListener('input', (e) => {
        const q = e.target.value;
        clearBtn.style.display = q.length > 0 ? 'block' : 'none';
        this.performSearch(q);
      });

      // Keyboard navigation
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          this.close();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.navigateResults(1);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.navigateResults(-1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          this.selectCurrent();
        }
      });

      // Category buttons
      document.querySelectorAll('.search-cat-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          document.querySelectorAll('.search-cat-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          this.activeCategory = pill.getAttribute('data-category') || 'All';
          this.performSearch(input.value);
        });
      });

      // Quick prompt buttons
      modal.addEventListener('click', (e) => {
        const chip = e.target.closest('.search-chip-btn');
        if (chip) {
          const q = chip.getAttribute('data-query');
          if (q) {
            input.value = q;
            clearBtn.style.display = 'block';
            this.performSearch(q);
            input.focus();
          }
        }
      });
    },

    // 5. Intelligent Query Resolution with Hinglish & Typos
    performSearch: function(query) {
      const q = (query || '').trim().toLowerCase();
      const emptyState = document.getElementById('search-empty-state');
      const resultsList = document.getElementById('search-results-list');

      if (!q) {
        this.renderPopularSuggestions();
        return;
      }

      emptyState.style.display = 'none';
      resultsList.style.display = 'flex';

      // Check Hinglish / Synonym expansions
      let expandedTerms = [q];
      for (const [hinglish, synonyms] of Object.entries(HINGLISH_SYNONYMS)) {
        if (q.includes(hinglish) || hinglish.includes(q)) {
          expandedTerms.push(...synonyms);
        }
      }

      const qTokens = q.split(/\s+/).filter(Boolean);

      // Score items in search index
      const scored = [];

      for (const item of SEARCH_INDEX) {
        // Category filtering
        if (this.activeCategory !== 'All' && item.category !== this.activeCategory) {
          continue;
        }

        let score = 0;
        const titleLower = item.title.toLowerCase();
        const descLower = item.desc.toLowerCase();
        const keywords = item.keywords || [];

        // Exact title match gets highest score
        if (titleLower === q) score += 100;
        else if (titleLower.startsWith(q)) score += 60;
        else if (titleLower.includes(q)) score += 40;

        // Expanded Hinglish terms
        for (const term of expandedTerms) {
          if (titleLower.includes(term)) score += 35;
          if (keywords.some(k => k.includes(term))) score += 30;
        }

        // Token matching
        for (const tok of qTokens) {
          if (titleLower.includes(tok)) score += 20;
          if (keywords.some(k => k.includes(tok))) score += 15;
          if (descLower.includes(tok)) score += 10;
        }

        if (score > 0) {
          scored.push({ item, score });
        }
      }

      // Sort by score descending
      scored.sort((a, b) => b.score - a.score);
      this.currentResults = scored.map(s => s.item);
      this.selectedIndex = 0;

      this.renderResults(this.currentResults, q);
    },

    // 6. Render Results List
    renderResults: function(results, query) {
      const listEl = document.getElementById('search-results-list');
      if (!listEl) return;

      if (results.length === 0) {
        listEl.innerHTML = `
          <div class="search-no-results">
            <span class="no-res-icon">🔍</span>
            <h4>No matching TradeXP content found for "${this.escapeHtml(query)}"</h4>
            <p>Try searching for <strong>stock</strong>, <strong>SIP</strong>, <strong>candlestick</strong>, <strong>demat</strong>, or ask in Hinglish.</p>
            <a href="ai.html?q=${encodeURIComponent(query)}" class="btn-ask-ai-search">
              <span>Ask AI Mentor about "${this.escapeHtml(query)}" &rarr;</span>
            </a>
          </div>
        `;
        return;
      }

      let html = '';
      results.forEach((item, idx) => {
        const isSelected = idx === this.selectedIndex;
        html += `
          <div class="search-result-item ${isSelected ? 'selected' : ''}" data-idx="${idx}" data-url="${this.escapeHtml(item.url)}" role="option" aria-selected="${isSelected}">
            <div class="result-icon-badge">${item.icon}</div>
            <div class="result-details">
              <div class="result-title-row">
                <span class="result-title">${this.highlightMatch(item.title, query)}</span>
                <span class="result-cat-badge badge-${item.category.toLowerCase().replace(/\s+/g, '-')}">${item.badge || item.category}</span>
              </div>
              <p class="result-desc">${this.highlightMatch(item.desc, query)}</p>
            </div>
            <span class="result-enter-arrow" aria-hidden="true">&rarr;</span>
          </div>
        `;
      });

      listEl.innerHTML = html;

      // Click event for each item
      listEl.querySelectorAll('.search-result-item').forEach(el => {
        el.addEventListener('click', () => {
          const url = el.getAttribute('data-url');
          if (url) {
            this.close();
            window.location.href = url;
          }
        });
        el.addEventListener('mouseenter', () => {
          const idx = parseInt(el.getAttribute('data-idx'), 10);
          if (!isNaN(idx)) {
            this.selectedIndex = idx;
            this.updateSelectionClasses();
          }
        });
      });
    },

    renderPopularSuggestions: function() {
      const emptyState = document.getElementById('search-empty-state');
      const resultsList = document.getElementById('search-results-list');
      if (emptyState) emptyState.style.display = 'block';
      if (resultsList) {
        resultsList.innerHTML = '';
        resultsList.style.display = 'none';
      }
      this.currentResults = [];
    },

    navigateResults: function(delta) {
      if (!this.currentResults || this.currentResults.length === 0) return;
      this.selectedIndex = (this.selectedIndex + delta + this.currentResults.length) % this.currentResults.length;
      this.updateSelectionClasses();
      this.scrollSelectedIntoView();
    },

    updateSelectionClasses: function() {
      const items = document.querySelectorAll('.search-result-item');
      items.forEach((item, idx) => {
        if (idx === this.selectedIndex) {
          item.classList.add('selected');
          item.setAttribute('aria-selected', 'true');
        } else {
          item.classList.remove('selected');
          item.setAttribute('aria-selected', 'false');
        }
      });
    },

    scrollSelectedIntoView: function() {
      const selectedEl = document.querySelector('.search-result-item.selected');
      if (selectedEl) {
        selectedEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    },

    selectCurrent: function() {
      if (this.currentResults && this.currentResults[this.selectedIndex]) {
        const item = this.currentResults[this.selectedIndex];
        this.close();
        window.location.href = item.url;
      }
    },

    highlightMatch: function(text, query) {
      if (!query || !text) return this.escapeHtml(text);
      const q = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (!q) return this.escapeHtml(text);
      const regex = new RegExp(`(${q})`, 'gi');
      return this.escapeHtml(text).replace(regex, '<mark>$1</mark>');
    },

    escapeHtml: function(str) {
      return (str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    },

    // Global Key Listener for Cmd+K / Ctrl+K / '/'
    initGlobalShortcut: function() {
      window.addEventListener('keydown', (e) => {
        // Cmd+K or Ctrl+K
        if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
          e.preventDefault();
          if (this.isOpen) this.close();
          else this.open();
        }
        // '/' when not in input or textarea
        else if (e.key === '/' && !this.isOpen) {
          const tag = (document.activeElement && document.activeElement.tagName) || '';
          if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
            e.preventDefault();
            this.open();
          }
        }
      });

      // Bind search button triggers across page
      document.querySelectorAll('#header-search-btn, .search-circular-btn, .search-trigger-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          this.open();
        });
      });
    }
  };

  // Auto-initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => SmartSearch.initGlobalShortcut());
  } else {
    SmartSearch.initGlobalShortcut();
  }

  // Expose global API
  window.TradeXPSearch = SmartSearch;

})(window);
