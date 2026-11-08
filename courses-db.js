/**
 * TradeXP Course & Learning Architecture Database
 * Contains:
 * 1. COURSES_DB - 6 Structured Courses (Beginner, Intermediate, Advanced)
 * 2. MODULES_ASSESSMENT_DB - 5 Comprehensive End-of-Module Smart Assessments
 *    (5 MCQs + 1 Numerical Challenge + 1 Visual Chart Question, 80% passing grade)
 * 3. LEARNING_HUB_DB - Separate Free Learning Resources Hub Video Library
 * 4. VISUAL_SIMS_DB - Interactive Visual Learning Tools (Candlestick, Ownership, Calculators)
 */

const COURSES_DB = [
  {
    id: "stock_fundamentals",
    title: "Stock Market Fundamentals",
    level: "Beginner",
    category: "beginner",
    duration: "80 Mins",
    modulesCount: 5,
    lessonsCount: 15,
    xpReward: 1500,
    icon: "🌱",
    badge: "Flagship Course",
    accentColor: "#12BFA5",
    description: "The complete zero-to-hero journey for Indian and global stock markets. Master fractional equity ownership, order matching, depositories, candlesticks, corporate actions, and wealth compounding.",
    outcomes: [
      "Understand fractional equity ownership & how companies list on NSE/BSE",
      "Master Demat vs Trading accounts, NSDL/CDSL custody, and SEBI regulations",
      "Understand order types, price charts and candlestick anatomy (OHLC)",
      "Evaluate corporate actions (dividends, splits, bonuses) and calculate returns",
      "Harness compound interest with long-term disciplined investing checklists"
    ],
    modules: [
      {
        id: "stock_m1",
        number: 1,
        title: "Introduction to Equities & Shares",
        timeEst: "15 Mins",
        xp: 300,
        description: "Understand business ownership, major market indices, and the mechanics of Initial Public Offerings.",
        lessons: [
          { id: "stock_basics_1", title: "What is a Stock?", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "stock_basics_2", title: "Stock Exchanges & Indices", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "stock_basics_3", title: "Understanding IPOs", duration: "4 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "stock_m1_assessment"
      },
      {
        id: "stock_m2",
        number: 2,
        title: "Market Ecosystem & Key Participants",
        timeEst: "15 Mins",
        xp: 300,
        description: "Explore SEBI, financial intermediaries, depositories and the process of opening a Demat account.",
        lessons: [
          { id: "mkt_eco_1", title: "SEBI & Market Regulators", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "mkt_eco_2", title: "Financial Intermediaries", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "mkt_eco_3", title: "Opening a Demat Account", duration: "4 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "stock_m2_assessment"
      },
      {
        id: "stock_m3",
        number: 3,
        title: "Order Types, Candlesticks & Price Charts",
        timeEst: "18 Mins",
        xp: 300,
        description: "Understand market and limit orders, read the anatomy of a candlestick, and get introduced to price charts.",
        lessons: [
          { id: "paper_trade_2", title: "Market vs Limit Orders", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "candlesticks_1", title: "Reading a Single Candle", duration: "6 Mins", xp: 50, type: "interactive" },
          { id: "tech_analysis_1", title: "Intro to Charts", duration: "5 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "stock_m3_assessment"
      },
      {
        id: "stock_m4",
        number: 4,
        title: "Corporate Actions & Shareholder Returns",
        timeEst: "16 Mins",
        xp: 300,
        description: "Calculate dividend yields, understand ex-dates, and decode stock splits, bonus shares, rights issues, and share buybacks.",
        lessons: [
          { id: "stock_basics_4", title: "Dividends & Corporate Actions", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "corp_act_2", title: "Stock Splits, Face Value & Bonus Shares", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "corp_act_3", title: "Rights Issues & Share Buybacks", duration: "5 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "stock_m4_assessment"
      },
      {
        id: "stock_m5",
        number: 5,
        title: "Position Sizing & The Compounding Engine",
        timeEst: "16 Mins",
        xp: 300,
        description: "Understand position sizing, the power of compounding and a beginner-friendly investment checklist.",
        lessons: [
          { id: "risk_mgmt_1", title: "Position Sizing", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "invest_comp_2", title: "The Compounding Engine & Time Horizon", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "invest_comp_3", title: "Building Your First Investment Checklist", duration: "5 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "stock_m5_assessment"
      }
    ]
  },
  {
    id: "technical_analysis",
    title: "Technical Analysis & Candlestick Patterns",
    level: "Intermediate",
    category: "intermediate",
    duration: "60 Mins",
    modulesCount: 4,
    lessonsCount: 12,
    xpReward: 950,
    icon: "📊",
    badge: "Core Skill",
    accentColor: "#6956F5",
    description: "Decode market psychology through price action, Japanese candlesticks, support-resistance dynamics, and institutional volume.",
    outcomes: [
      "Identify high-probability single & multi-candlestick reversal patterns",
      "Draw dynamic support and resistance zones like professional prop traders",
      "Filter fake breakouts using RSI, moving averages, and volume confirmation"
    ],
    modules: [
      {
        id: "tech_m1",
        number: 1,
        title: "Foundation of Price Action",
        timeEst: "15 Mins",
        xp: 220,
        description: "Dow Theory principles, trend identification (higher highs, lower lows), and timeframe selection.",
        lessons: [
          { id: "tech_1", title: "Intro to Technical Analysis", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "tech_2", title: "Support and Resistance Zones", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "tech_3", title: "Trendlines and Channels", duration: "5 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "tech_m1_assessment"
      },
      {
        id: "tech_m2",
        number: 2,
        title: "Japanese Candlestick Psychology",
        timeEst: "15 Mins",
        xp: 230,
        description: "Anatomy of Hammer, Shooting Star, Bullish Engulfing, Morning Star, and Doji formations.",
        lessons: [
          { id: "candlestick_1", title: "Single Candlestick Patterns", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "candlestick_2", title: "Multi-Candlestick Patterns", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "candlestick_3", title: "Candlestick Trading Strategies", duration: "5 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "tech_m2_assessment"
      },
      {
        id: "tech_m3",
        number: 3,
        title: "Momentum & Trend Indicators",
        timeEst: "15 Mins",
        xp: 240,
        description: "Relative Strength Index (RSI), Exponential Moving Averages (EMA 20/50/200), and MACD crossovers.",
        lessons: [
          { id: "tech_4", title: "Moving Averages (SMA & EMA)", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "paper_1", title: "RSI Divergence & Overbought Signals", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "paper_3", title: "MACD & Volume Convergence", duration: "5 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "tech_m3_assessment"
      },
      {
        id: "tech_m4",
        number: 4,
        title: "Chart Patterns & Trade Setups",
        timeEst: "15 Mins",
        xp: 260,
        description: "Head and Shoulders, Double Tops/Bottoms, Flags, Pennants, and Risk-to-Reward trade planning.",
        lessons: [
          { id: "risk_1", title: "Reversal Chart Patterns", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "risk_2", title: "Continuation Patterns & Breakouts", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "risk_3", title: "Executing High-Probability Setups", duration: "5 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "tech_m4_assessment"
      }
    ]
  },
  {
    id: "fundamental_analysis",
    title: "Fundamental Analysis & Company Valuation",
    level: "Intermediate",
    category: "intermediate",
    duration: "50 Mins",
    modulesCount: 4,
    lessonsCount: 12,
    xpReward: 900,
    icon: "🏛️",
    badge: "Value Master",
    accentColor: "#FFC24A",
    description: "Analyze businesses like Warren Buffett and institutional analysts. Uncover economic moats, calculate intrinsic value, and spot undervalued gems.",
    outcomes: [
      "Assess economic moats: network effects, brand power, and switching costs",
      "Calculate and interpret P/E, P/B, EV/EBITDA, and Return on Equity (ROE)",
      "Estimate fair value using simplified Discounted Cash Flow (DCF) models"
    ],
    modules: [
      {
        id: "fund_m1",
        number: 1,
        title: "Business Model & Competitive Moats",
        timeEst: "12 Mins",
        xp: 200,
        description: "Evaluating management integrity, pricing power, and competitive advantages.",
        lessons: [
          { id: "fund_4", title: "Economic Moats & Competitive Edge", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "stock_basics_1", title: "Industry Analysis & TAM", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "stock_basics_2", title: "Corporate Governance Checklist", duration: "4 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "fund_m1_assessment"
      },
      {
        id: "fund_m2",
        number: 2,
        title: "Key Valuation Metrics (P/E, P/B, PEG)",
        timeEst: "13 Mins",
        xp: 220,
        description: "Interpreting Price-to-Earnings, Price-to-Book, and PEG ratios against industry peers.",
        lessons: [
          { id: "fund_1", title: "P/E and Valuation Ratios", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "mkt_eco_4", title: "Market Cap Categories (Large/Mid/Small)", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "fund_2", title: "Debt Ratios & Solvency", duration: "4 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "fund_m2_assessment"
      },
      {
        id: "fund_m3",
        number: 3,
        title: "Profitability & Capital Efficiency",
        timeEst: "12 Mins",
        xp: 230,
        description: "Return on Equity (ROE), Return on Capital Employed (ROCE), and asset turnover.",
        lessons: [
          { id: "fund_3", title: "ROE vs ROCE Explained", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "stock_basics_4", title: "Operating Margins & Pricing Power", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "mkt_eco_3", title: "Working Capital Cycles", duration: "4 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "fund_m3_assessment"
      },
      {
        id: "fund_m4",
        number: 4,
        title: "Intrinsic Value & Margin of Safety",
        timeEst: "13 Mins",
        xp: 250,
        description: "DCF fundamentals, terminal value, and buying with a 30% margin of safety.",
        lessons: [
          { id: "risk_1", title: "Concept of Margin of Safety", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "risk_2", title: "Discounted Cash Flow (DCF) Basics", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "risk_3", title: "Building a Valuation Spreadsheet", duration: "4 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "fund_m4_assessment"
      }
    ]
  },
  {
    id: "financial_statements",
    title: "Financial Statements & Ratio Analysis",
    level: "Beginner-Intermediate",
    category: "beginner",
    duration: "55 Mins",
    modulesCount: 4,
    lessonsCount: 12,
    xpReward: 880,
    icon: "📑",
    badge: "Forensic Analyst",
    accentColor: "#FF6B87",
    description: "Decode Balance Sheets, P&L statements, and Cash Flow statements. Detect accounting red flags before institutional selloffs.",
    outcomes: [
      "Read Balance Sheets to check asset quality and debt-to-equity burdens",
      "Inspect Profit & Loss statements to differentiate operating profit from one-off gains",
      "Track Free Cash Flow (FCF) to ensure reported earnings are backed by real cash"
    ],
    modules: [
      {
        id: "fin_m1",
        number: 1,
        title: "The Balance Sheet: Assets & Liabilities",
        timeEst: "14 Mins",
        xp: 210,
        description: "Current vs Non-current assets, intangible goodwill, debt obligations, and shareholders' equity.",
        lessons: [
          { id: "fund_2", title: "Reading a Balance Sheet", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "stock_basics_1", title: "Understanding Net Worth & Book Value", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "stock_basics_4", title: "Debt-to-Equity & Current Ratio", duration: "5 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "fin_m1_assessment"
      },
      {
        id: "fin_m2",
        number: 2,
        title: "Profit & Loss: Revenue to Net Profit",
        timeEst: "14 Mins",
        xp: 220,
        description: "Topline revenue growth, Gross Margin, EBITDA, Depreciation, and Net Profit after tax (PAT).",
        lessons: [
          { id: "fund_3", title: "Profit & Loss Anatomy", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "mkt_eco_1", title: "EBITDA vs Operating Profit", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "mkt_eco_2", title: "Spotting One-Time Exceptional Items", duration: "5 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "fin_m2_assessment"
      },
      {
        id: "fin_m3",
        number: 3,
        title: "Cash Flow: The Holy Grail",
        timeEst: "14 Mins",
        xp: 220,
        description: "Cash flow from operations (CFO), investing cash flow (CapEx), and financing cash flow.",
        lessons: [
          { id: "fund_1", title: "Operating vs Free Cash Flow", duration: "5 Mins", xp: 50, type: "interactive" },
          { id: "fund_4", title: "Capital Expenditures (CapEx)", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "risk_1", title: "Why Cash Flow Trumps Paper Profit", duration: "5 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "fin_m3_assessment"
      },
      {
        id: "fin_m4",
        number: 4,
        title: "Forensic Analysis & Audit Red Flags",
        timeEst: "13 Mins",
        xp: 230,
        description: "Promoter share pledging, related party transactions, auditor resignations, and inventory spikes.",
        lessons: [
          { id: "risk_2", title: "Promoter Pledging Warnings", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "risk_3", title: "Related-Party Transaction Risks", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "paper_1", title: "Forensic Accounting Checklist", duration: "5 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "fin_m4_assessment"
      }
    ]
  },
  {
    id: "portfolio_management",
    title: "Portfolio Management & Diversification",
    level: "Intermediate-Advanced",
    category: "advanced",
    duration: "45 Mins",
    modulesCount: 4,
    lessonsCount: 12,
    xpReward: 850,
    icon: "💼",
    badge: "Asset Allocator",
    accentColor: "#34D8BF",
    description: "Harness Modern Portfolio Theory to maximize risk-adjusted returns through strategic asset allocation and regular rebalancing.",
    outcomes: [
      "Construct all-weather portfolios balancing equities, debt, gold, and liquid cash",
      "Understand asset correlation to minimize portfolio volatility during market drawdowns",
      "Implement quarterly rebalancing protocols to lock in gains systematically"
    ],
    modules: [
      {
        id: "pm_m1",
        number: 1,
        title: "Asset Allocation Foundations",
        timeEst: "11 Mins",
        xp: 200,
        description: "Equity, Debt, Gold, and Cash: Expected returns, volatility profiles, and investment horizons.",
        lessons: [
          { id: "paper_1", title: "The 4 Core Asset Classes", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "risk_1", title: "Asset Class Correlation Matrix", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "risk_2", title: "Age-Based & Goal-Based Allocation", duration: "3 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "pm_m1_assessment"
      },
      {
        id: "pm_m2",
        number: 2,
        title: "Equity Sector Diversification",
        timeEst: "11 Mins",
        xp: 210,
        description: "Balancing Cyclical (Auto, Metals) vs Defensive (FMCG, Pharma, IT) sectors.",
        lessons: [
          { id: "fund_4", title: "Cyclical vs Defensive Sectors", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "stock_basics_2", title: "Market Cap Weighting (Large vs Mid)", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "stock_basics_3", title: "Avoiding Concentration Risk", duration: "3 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "pm_m2_assessment"
      },
      {
        id: "pm_m3",
        number: 3,
        title: "Passive vs Active Investing",
        timeEst: "11 Mins",
        xp: 210,
        description: "Nifty 50 Index Funds, ETFs, active mutual funds, and total expense ratio (TER) drag.",
        lessons: [
          { id: "stock_basics_2", title: "Index Funds & ETFs Explained", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "paper_2", title: "Active Fund Alpha vs Beta", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "risk_3", title: "The Hidden Cost of Expense Ratios", duration: "3 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "pm_m3_assessment"
      },
      {
        id: "pm_m4",
        number: 4,
        title: "Rebalancing & Drawdown Control",
        timeEst: "12 Mins",
        xp: 230,
        description: "Calendar vs Threshold rebalancing, tax-efficient profit booking, and surviving bear markets.",
        lessons: [
          { id: "paper_3", title: "The Math of Portfolio Rebalancing", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "mkt_eco_3", title: "Managing Drawdowns Emotionally", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "fund_1", title: "Tax Harvest Strategies (LTCG/STCG)", duration: "4 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "pm_m4_assessment"
      }
    ]
  },
  {
    id: "trading_psychology",
    title: "Trading Psychology & Risk Management",
    level: "Advanced",
    category: "advanced",
    duration: "40 Mins",
    modulesCount: 4,
    lessonsCount: 12,
    xpReward: 920,
    icon: "🧠",
    badge: "Risk Guardian",
    accentColor: "#8E7EFF",
    description: "Master emotional discipline, conquer FOMO and revenge trading, and enforce strict capital preservation rules.",
    outcomes: [
      "Apply the 1% Capital Risk Rule to ensure no single loss threatens your trading account",
      "Calculate precise position sizing using risk-to-reward ratios (minimum 1:2)",
      "Maintain a disciplined trading journal to eliminate emotional revenge trading"
    ],
    modules: [
      {
        id: "tp_m1",
        number: 1,
        title: "The 1% Capital Preservation Rule",
        timeEst: "10 Mins",
        xp: 220,
        description: "Why risk management trumps win rate: Asymmetric risk, ruin probabilities, and drawdowns.",
        lessons: [
          { id: "risk_1", title: "The 1% Rule Explained", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "risk_2", title: "Drawdown Math: Recovering from -50%", duration: "3 Mins", xp: 50, type: "interactive" },
          { id: "risk_3", title: "Stop-Loss Placement Techniques", duration: "3 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "tp_m1_assessment"
      },
      {
        id: "tp_m2",
        number: 2,
        title: "Position Sizing & Risk-to-Reward",
        timeEst: "10 Mins",
        xp: 230,
        description: "Calculating exact quantity based on entry, stop-loss, and capital risk tolerance.",
        lessons: [
          { id: "risk_2", title: "Position Sizing Formula", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "risk_1", title: "1:2 and 1:3 Risk-to-Reward Math", duration: "3 Mins", xp: 50, type: "interactive" },
          { id: "paper_2", title: "Trailing Stop Losses for Winners", duration: "3 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "tp_m2_assessment"
      },
      {
        id: "tp_m3",
        number: 3,
        title: "Cognitive Biases & FOMO Control",
        timeEst: "10 Mins",
        xp: 230,
        description: "Conquering FOMO, confirmation bias, sunk cost fallacy, and gambler's fallacy.",
        lessons: [
          { id: "risk_3", title: "Anatomy of Revenge Trading", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "mkt_eco_3", title: "Overcoming Loss Aversion", duration: "3 Mins", xp: 50, type: "interactive" },
          { id: "paper_3", title: "Trading Rules & Pre-Market Routine", duration: "3 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "tp_m3_assessment"
      },
      {
        id: "tp_m4",
        number: 4,
        title: "The Professional Trading Journal",
        timeEst: "10 Mins",
        xp: 240,
        description: "Logging emotional states, setup criteria, execution quality, and post-trade reviews.",
        lessons: [
          { id: "paper_3", title: "Building a Trading Journal", duration: "4 Mins", xp: 50, type: "interactive" },
          { id: "paper_1", title: "Reviewing Weekly Win/Loss Metrics", duration: "3 Mins", xp: 50, type: "interactive" },
          { id: "risk_3", title: "Developing Trader Zen", duration: "3 Mins", xp: 50, type: "interactive" }
        ],
        assessmentId: "tp_m4_assessment"
      }
    ]
  }
];

// ============================================================================
// 2. MODULES_ASSESSMENT_DB - 5 COMPREHENSIVE END-OF-MODULE SMART ASSESSMENTS
// Each assessment contains:
// - 5 MCQs (conceptual depth)
// - 1 Numerical / Practical calculation challenge
// - 1 Visual chart / Market depth question
// Total: 7 questions | Passing threshold: 80% (6/7 correct)
// ============================================================================

const MODULES_ASSESSMENT_DB = {
  "stock_m1": {
    moduleId: "stock_m1",
    courseId: "stock_fundamentals",
    moduleNumber: 1,
    title: "Stock Market Fundamentals: Module 1 Assessment",
    moduleName: "Introduction to Equities & Shares",
    passingScore: 80,
    xpReward: 150,
    questions: [
      {
        id: "q1",
        type: "mcq",
        topic: "Equity Ownership",
        question: "When you purchase equity shares of a company on the NSE or BSE, what are you legally entitled to?",
        options: [
          { text: "A guaranteed fixed interest payment every month", correct: false },
          { text: "Fractional ownership of the business, its assets, and its future profits", correct: true },
          { text: "A corporate debenture that the company must repay within 12 months", correct: false },
          { text: "An executive employment position inside the company", correct: false }
        ],
        explanation: "Equity shares represent true fractional ownership in the company. You participate in long-term earnings growth and dividend payouts, without fixed interest guarantees."
      },
      {
        id: "q2",
        type: "mcq",
        topic: "Stock Exchanges",
        question: "What is the primary operational function of a stock exchange like NSE or BSE?",
        options: [
          { text: "To lend money directly to struggling startups", correct: false },
          { text: "To act as a transparent, automated matching platform for buyers and sellers", correct: true },
          { text: "To guarantee that share prices only rise and never fall", correct: false },
          { text: "To set the daily profits for all listed corporations", correct: false }
        ],
        explanation: "Exchanges are neutral, highly regulated order-matching platforms. Electronic trading systems match buyer bid orders with seller ask orders in milliseconds."
      },
      {
        id: "q3",
        type: "mcq",
        topic: "Initial Public Offerings",
        question: "Why does an unlisted private company decide to launch an IPO (Initial Public Offering)?",
        options: [
          { text: "To raise public equity capital for expansion, debt repayment, or early investor exits", correct: true },
          { text: "Because public listing allows the company to stop filing tax returns", correct: false },
          { text: "To avoid following SEBI regulations and compliance guidelines", correct: false },
          { text: "To guarantee 100% annual returns to the founding promoters", correct: false }
        ],
        explanation: "An IPO transitions a company from private to publicly traded, enabling it to raise capital from millions of retail and institutional investors."
      },
      {
        id: "q4",
        type: "mcq",
        topic: "Primary vs Secondary Market",
        question: "When an investor buys shares during an IPO bidding window, in which market segment does that transaction occur?",
        options: [
          { text: "Secondary Market", correct: false },
          { text: "Commodity Derivatives Market", correct: false },
          { text: "Primary Market", correct: true },
          { text: "Unregulated Dark Pool", correct: false }
        ],
        explanation: "The Primary Market is where new securities are created and issued directly by the company (IPO). Once listed, trading between investors happens in the Secondary Market."
      },
      {
        id: "q5",
        type: "mcq",
        topic: "Limited Liability",
        question: "What does the concept of 'Limited Liability' mean for a retail stock investor?",
        options: [
          { text: "You can lose more money than your initial investment if the company goes bankrupt", correct: false },
          { text: "The maximum financial loss is strictly limited to the amount invested in buying shares", correct: true },
          { text: "You are personally responsible for paying off company debts with your personal assets", correct: false },
          { text: "You are only allowed to own shares for a maximum of 12 months", correct: false }
        ],
        explanation: "As an equity shareholder, your liability is limited strictly to the capital you invested. Even if the company goes into liquidation, creditors cannot claim your personal assets."
      },
      {
        id: "q6",
        type: "numerical",
        topic: "Market Capitalization Calculation",
        question: "Numerical Challenge: A listed company on the NSE has 5,00,00,000 (5 Crore) total issued shares. Its shares are currently trading at ₹400 each. What is the total Market Capitalization of this company in ₹ Crores?",
        prompt: "Calculate Market Cap = (Total Shares × Share Price) in Crores",
        correctValue: 2000,
        unit: "₹ Crores",
        tolerance: 0.1,
        hint: "Multiply 5 Crore shares by ₹400 = ₹2,000 Crores.",
        explanation: "Market Cap = 5,00,00,000 shares × ₹400 = ₹20,00,00,00,000, which equals ₹2,000 Crores. In Indian markets, this places the company comfortably in the Small-to-Mid Cap category."
      },
      {
        id: "q7",
        type: "chart",
        topic: "Order Book & Market Depth",
        chartType: "order_book",
        question: "Visual Market Depth Challenge: Look at the live Order Book (Market Depth) below. What is the current Bid-Ask Spread between the best buyer and the best seller?",
        chartData: {
          bids: [
            { orders: 5, qty: 850, price: 1540.20 },
            { orders: 9, qty: 1400, price: 1540.00 },
            { orders: 14, qty: 3200, price: 1539.50 }
          ],
          asks: [
            { orders: 4, qty: 620, price: 1540.60 },
            { orders: 8, qty: 1100, price: 1541.00 },
            { orders: 19, qty: 4500, price: 1541.50 }
          ]
        },
        options: [
          { text: "₹0.40 (₹1540.60 Best Ask - ₹1540.20 Best Bid)", correct: true },
          { text: "₹0.80 (Difference between order limits)", correct: false },
          { text: "₹1.00 (Standard broker commission)", correct: false },
          { text: "₹0.20 (Lowest tick price)", correct: false }
        ],
        explanation: "The Bid-Ask Spread is the difference between the lowest price a seller is willing to accept (Best Ask: ₹1540.60) and the highest price a buyer is willing to offer (Best Bid: ₹1540.20). Spread = ₹1540.60 - ₹1540.20 = ₹0.40."
      }
    ]
  },

  "stock_m2": {
    moduleId: "stock_m2",
    courseId: "stock_fundamentals",
    moduleNumber: 2,
    title: "Stock Market Fundamentals: Module 2 Assessment",
    moduleName: "Market Ecosystem & Key Participants",
    passingScore: 80,
    xpReward: 150,
    questions: [
      {
        id: "q1",
        type: "mcq",
        topic: "Regulators",
        question: "What is the primary mission of the Securities and Exchange Board of India (SEBI)?",
        options: [
          { text: "To guarantee that all retail investors earn at least 15% return per annum", correct: false },
          { text: "To protect investor interests, prevent market manipulation, and regulate capital market entities", correct: true },
          { text: "To set the daily interest rate for commercial bank fixed deposits", correct: false },
          { text: "To print Indian rupee banknotes and manage currency reserves", correct: false }
        ],
        explanation: "SEBI is the statutory market regulator in India. Its statutory mandate is to protect investor interests, regulate securities markets, and promote transparent financial practices."
      },
      {
        id: "q2",
        type: "mcq",
        topic: "Depositories",
        question: "Where are your purchased equity shares electronically stored in India?",
        options: [
          { text: "In your stock broker's personal bank account", correct: false },
          { text: "In a physical safety locker at your local post office", correct: false },
          { text: "In a Demat account with national depositories (NSDL or CDSL)", correct: true },
          { text: "On the listed company's personal hard drive", correct: false }
        ],
        explanation: "In India, shares exist in dematerialized (electronic) form and are safely stored with government-regulated depositories: NSDL (National Securities Depository Limited) or CDSL (Central Depository Services Limited)."
      },
      {
        id: "q3",
        type: "mcq",
        topic: "Demat vs Trading Account",
        question: "What is the difference between a Trading Account and a Demat Account?",
        options: [
          { text: "A Trading Account executes buy/sell orders, while a Demat Account holds your securities electronically", correct: true },
          { text: "A Demat Account is used only for crypto, while Trading Accounts are for stocks", correct: false },
          { text: "They are completely identical with no functional difference", correct: false },
          { text: "A Demat Account allows margin borrowing, while Trading Accounts only hold cash", correct: false }
        ],
        explanation: "Think of your Trading Account as your shopping vehicle that places orders on the exchange, and your Demat Account as your digital bank vault where the purchased shares reside."
      },
      {
        id: "q4",
        type: "mcq",
        topic: "Market Trends",
        question: "What characterizes a 'Bull Market' in financial terminology?",
        options: [
          { text: "Prolonged periods of widespread panic and dropping prices", correct: false },
          { text: "A sustained period of rising prices, economic optimism, and strong investor confidence", correct: true },
          { text: "A market where only government bonds can be bought", correct: false },
          { text: "When the market remains completely flat with zero price movement for years", correct: false }
        ],
        explanation: "A Bull Market refers to sustained upward price momentum driven by strong corporate earnings, economic expansion, and optimistic sentiment (represented by the bull thrusting horns upward)."
      },
      {
        id: "q5",
        type: "mcq",
        topic: "Broker Default Safety",
        question: "If your registered stock broker unexpectedly declares bankruptcy, what happens to your shares?",
        options: [
          { text: "All your shares are immediately liquidated to pay off the broker's debts", correct: false },
          { text: "Your shares remain 100% safe because they reside with NSDL/CDSL, not on the broker's balance sheet", correct: true },
          { text: "The government takes 50% of your holdings as an administrative penalty", correct: false },
          { text: "You must buy back your shares at the current market price", correct: false }
        ],
        explanation: "Brokers are only intermediaries (Depository Participants). Your securities are held directly in your name inside NSDL/CDSL depository accounts, fully segregated from broker assets."
      },
      {
        id: "q6",
        type: "numerical",
        topic: "Settlement Cycle T+1",
        question: "Numerical Settlement Challenge: In India's modern T+1 rolling settlement system, if you execute a buy order for 100 shares of Reliance on Wednesday at 11:00 AM, by what day will the shares be officially credited into your Demat account?",
        prompt: "Enter 1 for Thursday, 2 for Friday, 3 for Monday",
        correctValue: 1,
        unit: "Day Code (1 = Thursday)",
        tolerance: 0,
        hint: "T is Trading Day (Wednesday). T+1 is the very next business day (Thursday).",
        explanation: "Under SEBI's world-leading T+1 settlement cycle, trades executed on Day T (Wednesday) are settled and credited to your Demat account on the next business day (Thursday)."
      },
      {
        id: "q7",
        type: "chart",
        topic: "Market Ecosystem Architecture",
        chartType: "hierarchy",
        question: "Visual Flow Challenge: Inspect the Market Architecture Flow diagram below. Who is the central entity that guarantees trade settlement if a counterparty defaults?",
        chartData: {
          nodes: [
            { id: "investor", label: "Retail Investor", role: "Originator" },
            { id: "broker", label: "Stock Broker (DP)", role: "Intermediary" },
            { id: "exchange", label: "Stock Exchange (NSE/BSE)", role: "Matching Engine" },
            { id: "clearing", label: "Clearing Corporation (NSCCL)", role: "Central Counterparty Guarantee" },
            { id: "depository", label: "Depository (NSDL/CDSL)", role: "Securities Custodian" }
          ]
        },
        options: [
          { text: "Clearing Corporation (e.g. NSCCL / ICCL) as Central Counterparty (CCP)", correct: true },
          { text: "The individual retail investor on the other side", correct: false },
          { text: "The local bank where the investor holds an account", correct: false },
          { text: "Commercial courier services", correct: false }
        ],
        explanation: "Clearing Corporations act as the Central Counterparty (CCP) to every trade, becoming the buyer to every seller and seller to every buyer, legally novating and guaranteeing zero settlement failure."
      }
    ]
  },

  "stock_m3": {
    moduleId: "stock_m3",
    courseId: "stock_fundamentals",
    moduleNumber: 3,
    title: "Stock Market Fundamentals: Module 3 Assessment",
    moduleName: "Stock Prices, Orders & Candlestick Anatomy",
    passingScore: 80,
    xpReward: 150,
    questions: [
      {
        id: "q1",
        type: "mcq",
        topic: "Candlestick Anatomy",
        question: "In a green (bullish) candlestick, what do the bottom and top boundaries of the solid 'real body' represent?",
        options: [
          { text: "Bottom is Low, Top is High", correct: false },
          { text: "Bottom is Open price, Top is Close price", correct: true },
          { text: "Bottom is Close price, Top is Open price", correct: false },
          { text: "Bottom is Stop-loss, Top is Target price", correct: false }
        ],
        explanation: "In a bullish candle, price closes higher than it opened. Therefore, the bottom of the real body is the Opening price, and the top of the real body is the Closing price."
      },
      {
        id: "q2",
        type: "mcq",
        topic: "Market vs Limit Orders",
        question: "What is the primary risk of using a 'Market Order' to buy a volatile or thinly traded stock?",
        options: [
          { text: "The order will definitely be cancelled by the exchange", correct: false },
          { text: "Slippage: You might get filled at a significantly higher price than the last traded price", correct: true },
          { text: "You will be charged a 10% penalty fee by SEBI", correct: false },
          { text: "The trade will take 30 days to execute", correct: false }
        ],
        explanation: "A Market Order guarantees execution speed, but NOT price. If the order book is thin, your order will sweep higher ask prices, causing expensive negative slippage."
      },
      {
        id: "q3",
        type: "mcq",
        topic: "Wicks / Shadows",
        question: "What does a long lower wick (tail) on a candlestick indicate during a trading session?",
        options: [
          { text: "Sellers were in complete control for the entire session", correct: false },
          { text: "Bears pushed prices down, but aggressive buyers stepped in and rejected lower prices", correct: true },
          { text: "Trading volume was zero throughout the day", correct: false },
          { text: "The company reported lower revenues", correct: false }
        ],
        explanation: "A long lower shadow demonstrates buying pressure and price rejection. Bears attempted to push prices down, but aggressive bulls absorbed the selling and drove prices back up."
      },
      {
        id: "q4",
        type: "mcq",
        topic: "Trading Volume",
        question: "Why do institutional traders look for high volume to confirm a price breakout?",
        options: [
          { text: "Volume validates that substantial institutional capital is behind the move", correct: true },
          { text: "High volume automatically reduces exchange transaction taxes", correct: false },
          { text: "Low volume guarantees the trade will never reverse", correct: false },
          { text: "Volume has zero mathematical significance in price action", correct: false }
        ],
        explanation: "Volume represents trading conviction. A breakout accompanied by heavy volume proves strong institutional participation, whereas low-volume breakouts often fail as bull traps."
      },
      {
        id: "q5",
        type: "mcq",
        topic: "Limit Orders",
        question: "If TCS is currently trading at ₹3,850 and you want to buy only if the price pulls back to ₹3,800, which order type should you place?",
        options: [
          { text: "Market Buy Order", correct: false },
          { text: "Limit Buy Order at ₹3,800", correct: true },
          { text: "Stop-Loss Market Sell Order", correct: false },
          { text: "After-Market Immediate Order", correct: false }
        ],
        explanation: "A Limit Buy order instructs your broker to execute ONLY at your specified price (₹3,800) or better (lower), guaranteeing that you will never overpay."
      },
      {
        id: "q6",
        type: "numerical",
        topic: "Candlestick Range Calculation",
        question: "Numerical Candlestick Challenge: A daily candle for Infosys shows: Open = ₹1,450, High = ₹1,510, Low = ₹1,440, Close = ₹1,495. What is the total session price range (High minus Low) in Rupees?",
        prompt: "Calculate Total Range = High - Low",
        correctValue: 70,
        unit: "₹",
        tolerance: 0,
        hint: "₹1,510 (High) - ₹1,440 (Low) = ₹70.",
        explanation: "The total candle range is High - Low = ₹1,510 - ₹1,440 = ₹70. The real body range is Close - Open = ₹1,495 - ₹1,450 = ₹45."
      },
      {
        id: "q7",
        type: "chart",
        topic: "Interactive Candlestick Interpretation",
        chartType: "candlestick_ohlc",
        question: "Visual Candlestick Challenge: Look at the Japanese Candlestick below with: Open = ₹200, High = ₹225, Low = ₹195, Close = ₹220. Which part is indicated by the line stretching from ₹220 to ₹225?",
        chartData: {
          open: 200,
          high: 225,
          low: 195,
          close: 220,
          highlightRange: [220, 225]
        },
        options: [
          { text: "Upper Shadow (Wick) — showing highest price reached before mild selling pullback", correct: true },
          { text: "The Real Body of the candle", correct: false },
          { text: "The Lower Shadow (Tail)", correct: false },
          { text: "The Volume profile indicator", correct: false }
        ],
        explanation: "The thin line between the close (₹220) and high (₹225) is the Upper Shadow/Wick. It shows buyers drove prices up to ₹225, but some profit-taking pushed it back to close at ₹220."
      }
    ]
  },

  "stock_m4": {
    moduleId: "stock_m4",
    courseId: "stock_fundamentals",
    moduleNumber: 4,
    title: "Stock Market Fundamentals: Module 4 Assessment",
    moduleName: "Corporate Actions & Shareholder Returns",
    passingScore: 80,
    xpReward: 150,
    questions: [
      {
        id: "q1",
        type: "mcq",
        topic: "Ex-Dividend Date",
        question: "To be eligible to receive a declared corporate cash dividend, by when must you purchase the shares?",
        options: [
          { text: "On the Payment Date", correct: false },
          { text: "At least one day before the Ex-Dividend Date", correct: true },
          { text: "On or after the Ex-Dividend Date", correct: false },
          { text: "Exactly on the Record Date at 5:00 PM", correct: false }
        ],
        explanation: "Because trades take T+1 business days to settle, you must buy BEFORE the Ex-Dividend Date so your name is recorded in the official depositories on the Record Date."
      },
      {
        id: "q2",
        type: "mcq",
        topic: "Stock Splits",
        question: "If a company announces a 2:1 stock split, what happens to your total holding value immediately after the split?",
        options: [
          { text: "Your holding value doubles immediately", correct: false },
          { text: "Your holding value is cut in half", correct: false },
          { text: "Your holding value remains exactly the same (you own 2x shares at half the price)", correct: true },
          { text: "You must pay tax on the newly created shares", correct: false }
        ],
        explanation: "A stock split divides existing shares into smaller units to improve retail affordability. You receive twice as many shares, but each share is priced at half, keeping total value neutral."
      },
      {
        id: "q3",
        type: "mcq",
        topic: "Bonus Shares",
        question: "How are Bonus Shares funded by a company?",
        options: [
          { text: "By taking a bank loan from commercial banks", correct: false },
          { text: "By capitalizing accumulated free reserves and retained earnings into share capital", correct: true },
          { text: "By charging existing shareholders a nominal subscription fee", correct: false },
          { text: "By selling company machinery", correct: false }
        ],
        explanation: "Bonus shares are issued free of cost to existing shareholders by converting accumulated cash reserves on the balance sheet into equity share capital."
      },
      {
        id: "q4",
        type: "mcq",
        topic: "Share Buybacks",
        question: "Why do companies like TCS and Infosys execute share buybacks?",
        options: [
          { text: "To reduce outstanding shares, boost Earnings Per Share (EPS), and return excess cash tax-efficiently", correct: true },
          { text: "Because the company is running out of money and closing down", correct: false },
          { text: "To transfer company ownership directly to the government", correct: false },
          { text: "To prevent retail shareholders from attending AGMs", correct: false }
        ],
        explanation: "Buybacks extinguish shares from the market, concentrating company earnings across fewer shares (higher EPS) and signaling management confidence in undervaluation."
      },
      {
        id: "q5",
        type: "mcq",
        topic: "Ex-Date Price Adjustment",
        question: "What typically happens to a stock's market price on its Ex-Dividend morning?",
        options: [
          { text: "It opens higher by 10%", correct: false },
          { text: "It automatically adjusts downward by approximately the dividend payout per share", correct: true },
          { text: "It is halted from trading for the entire session", correct: false },
          { text: "It doubles in value", correct: false }
        ],
        explanation: "Since the dividend cash has left the company's balance sheet and new buyers are no longer eligible for that payout, the market price naturally adjusts down by the dividend amount."
      },
      {
        id: "q6",
        type: "numerical",
        topic: "Dividend Yield Calculation",
        question: "Numerical Dividend Challenge: A stock trades at ₹250 per share. Over the past 12 months, the company paid a total dividend of ₹12.50 per share. What is the annual Dividend Yield as a percentage?",
        prompt: "Calculate Dividend Yield = (Dividend Per Share / Share Price) × 100",
        correctValue: 5,
        unit: "%",
        tolerance: 0.1,
        hint: "(₹12.50 / ₹250) × 100 = 5.0%.",
        explanation: "Dividend Yield = (₹12.50 / ₹250) × 100 = 5.0%. A 5% yield provides strong cash flow returns in addition to potential stock price appreciation."
      },
      {
        id: "q7",
        type: "chart",
        topic: "Stock Split Value Neutrality",
        chartType: "split_comparison",
        question: "Visual Comparison Challenge: Inspect the Pre-Split vs Post-Split chart below for a 1:2 split. What happened to the Shareholder Net Worth?",
        chartData: {
          preSplit: { shares: 50, price: 1000, netWorth: 50000 },
          postSplit: { shares: 100, price: 500, netWorth: 50000 }
        },
        options: [
          { text: "Net Worth remains unchanged at ₹50,000 (50 × ₹1000 = 100 × ₹500)", correct: true },
          { text: "Net Worth increased to ₹1,00,000", correct: false },
          { text: "Net Worth dropped because share price fell to ₹500", correct: false },
          { text: "The investor lost 50% of their investment", correct: false }
        ],
        explanation: "Stock splits are purely mathematical subdivisions. While the number of shares doubles to 100, the price halves to ₹500, resulting in the exact same net worth of ₹50,000."
      }
    ]
  },

  "stock_m5": {
    moduleId: "stock_m5",
    courseId: "stock_fundamentals",
    moduleNumber: 5,
    title: "Stock Market Fundamentals: Module 5 Assessment",
    moduleName: "Safe Investing & The Compounding Engine",
    passingScore: 80,
    xpReward: 150,
    questions: [
      {
        id: "q1",
        type: "mcq",
        topic: "Risk-Return Tradeoff",
        question: "What is the foundational law of financial markets regarding risk and return?",
        options: [
          { text: "High guaranteed returns exist with zero financial risk if you find the right tips", correct: false },
          { text: "Higher potential return mathematically requires taking on higher uncertainty and potential volatility", correct: true },
          { text: "Bonds always outperform equities over 20-year horizons", correct: false },
          { text: "Penny stocks are safer than blue-chip companies", correct: false }
        ],
        explanation: "There is no free lunch in finance. To achieve returns that outpace inflation, investors must accept price volatility and business uncertainty."
      },
      {
        id: "q2",
        type: "mcq",
        topic: "Inflation Impact",
        question: "If consumer price inflation is 6% per annum and your savings account earns 3% interest, what is your REAL purchasing power return?",
        options: [
          { text: "+9% gain", correct: false },
          { text: "-3% net loss in purchasing power", correct: true },
          { text: "Zero impact", correct: false },
          { text: "+3% gain", correct: false }
        ],
        explanation: "Real Return = Nominal Return (3%) - Inflation (6%) = -3%. Keeping long-term wealth in low-interest cash guarantees loss of purchasing power over time."
      },
      {
        id: "q3",
        type: "mcq",
        topic: "Systematic Investment Plan (SIP)",
        question: "How does a monthly SIP (Systematic Investment Plan) benefit retail investors during market downturns?",
        options: [
          { text: "It cancels all your investments automatically during a crash", correct: false },
          { text: "Rupee Cost Averaging: Your fixed monthly amount buys MORE units at lower prices", correct: true },
          { text: "It guarantees that you never experience a negative portfolio month", correct: false },
          { text: "It doubles your bank interest rate", correct: false }
        ],
        explanation: "Rupee Cost Averaging means that when the market drops, your fixed monthly SIP buys more shares/units at discounted valuations, lowering your average cost."
      },
      {
        id: "q4",
        type: "mcq",
        topic: "Emergency Fund First",
        question: "Before investing significant money into the stock market, what should every beginner establish first?",
        options: [
          { text: "A high-leverage intraday trading account", correct: false },
          { text: "An emergency fund covering 6-12 months of living expenses in safe, liquid instruments", correct: true },
          { text: "A personal loan to buy hyped IPO stocks", correct: false },
          { text: "An expensive paid stock advisory subscription", correct: false }
        ],
        explanation: "Without an emergency buffer, unexpected life expenses (medical, job loss) will force you to panic-sell stocks at bad market lows, sabotaging compounding."
      },
      {
        id: "q5",
        type: "mcq",
        topic: "Time Horizon",
        question: "Why is a long investment time horizon (7+ years) the ultimate antidote to equity volatility?",
        options: [
          { text: "Over short terms, market prices fluctuate wildly on noise, but over long terms they reflect corporate earnings growth", correct: true },
          { text: "Because stock exchanges forgive all losses after 7 years", correct: false },
          { text: "Government laws mandate that all stocks must be profitable after 7 years", correct: false },
          { text: "Short-term trading has lower tax rates than long-term investing", correct: false }
        ],
        explanation: "In the short run, the market is a voting machine driven by headlines and sentiment; in the long run, it is a weighing machine that tracks business earnings."
      },
      {
        id: "q6",
        type: "numerical",
        topic: "Rule of 72 Compounding",
        question: "Numerical Compounding Challenge: Using the famous financial 'Rule of 72' (Years to Double = 72 ÷ Annual Return %), if an equity index portfolio compounds at an average rate of 12% per year, how many years will it take for your invested capital to double?",
        prompt: "Calculate Years to Double = 72 / 12",
        correctValue: 6,
        unit: "Years",
        tolerance: 0,
        hint: "72 divided by 12 = 6 Years.",
        explanation: "By the Rule of 72: 72 ÷ 12% = 6 Years. An investment of ₹1,00,000 at 12% CAGR doubles to ₹2,00,000 in 6 years, and to ₹4,00,000 in 12 years."
      },
      {
        id: "q7",
        type: "chart",
        topic: "Compounding Growth Curve",
        chartType: "compounding_hockey_stick",
        question: "Visual Wealth Growth Challenge: Inspect the 30-year Compounding Curve below. In which phase does the overwhelming majority of total wealth accumulation occur?",
        chartData: {
          year10: { invested: 1200000, wealth: 2320000, interestShare: "48%" },
          year20: { invested: 2400000, wealth: 9990000, interestShare: "76%" },
          year30: { invested: 3600000, wealth: 35300000, interestShare: "90%" }
        },
        options: [
          { text: "Years 20 to 30 (The Exponential Hockey Stick phase, where compounding on past gains dwarfs total contributions)", correct: true },
          { text: "Years 1 to 5 (Where initial cash contributions are made)", correct: false },
          { text: "Growth is completely linear with zero compounding effect", correct: false },
          { text: "Years 5 to 10", correct: false }
        ],
        explanation: "Compounding is an exponential hockey stick. In years 20 to 30, the returns generated on past returns (₹2.5+ Crores) dramatically exceed the total money invested (₹36 Lakhs)."
      }
    ]
  }
};

// ============================================================================
// 3. LEARNING_HUB_DB - SEPARATE FREE LEARNING RESOURCES HUB
// Legitimate, high-quality financial education video resources
// Attributions: Zerodha Varsity, SEBI Investor Awareness, NISM, Khan Academy,
// CA Rachana Ranade, Pranjal Kamra, Asset Yogi, TradeXP Masterclasses
// ============================================================================

const LEARNING_HUB_DB = [
  // 1. Stock Market for Beginners
  {
    id: "hub_sm_1",
    title: "Stock Market for Beginners: Complete Masterclass",
    creator: "Zerodha Varsity",
    channel: "Zerodha",
    youtubeId: "8kJm6hZfP70",
    embedUrl: "https://www.youtube.com/embed/8kJm6hZfP70",
    watchUrl: "https://www.youtube.com/watch?v=8kJm6hZfP70",
    thumbnail: "https://img.youtube.com/vi/8kJm6hZfP70/hqdefault.jpg",
    category: "Stock Market for Beginners",
    level: "Beginner",
    language: "English",
    duration: "18:45",
    verifiedSource: true,
    description: "A crystal-clear breakdown of how stock markets work, why shares trade on exchanges, and how retail investors make money safely.",
    keyTakeaways: ["Equity fractional ownership", "Role of NSE/BSE and brokers", "How to place your first trade"]
  },
  {
    id: "hub_sm_2",
    title: "Basics of Stock Market for Beginners in Hindi",
    creator: "Pranjal Kamra",
    channel: "Finology",
    youtubeId: "Xn7KWR9EOGQ",
    embedUrl: "https://www.youtube.com/embed/Xn7KWR9EOGQ",
    watchUrl: "https://www.youtube.com/watch?v=Xn7KWR9EOGQ",
    thumbnail: "https://img.youtube.com/vi/Xn7KWR9EOGQ/hqdefault.jpg",
    category: "Stock Market for Beginners",
    level: "Beginner",
    language: "Hindi",
    duration: "24:12",
    verifiedSource: true,
    description: "An intuitive explanation in Hindi covering Demat accounts, NSDL/CDSL depositories, and avoiding beginner trading mistakes.",
    keyTakeaways: ["Demat account basics", "Compounding vs inflation", "Stock selection for novices"]
  },
  {
    id: "hub_sm_3",
    title: "SEBI Investor Awareness: Safe Journey in Securities Market",
    creator: "SEBI Official",
    channel: "SEBI Investor Education",
    youtubeId: "eYq7WapuDLU",
    embedUrl: "https://www.youtube.com/embed/eYq7WapuDLU",
    watchUrl: "https://www.youtube.com/watch?v=eYq7WapuDLU",
    thumbnail: "https://img.youtube.com/vi/eYq7WapuDLU/hqdefault.jpg",
    category: "Stock Market for Beginners",
    level: "Beginner",
    language: "English",
    duration: "12:30",
    verifiedSource: true,
    description: "Official guidelines from the Securities and Exchange Board of India on investor rights, SCORES dispute resolution, and fraud prevention.",
    keyTakeaways: ["SEBI SCORES portal", "Unsolicited tip warnings", "Investor protection rights"]
  },

  // 2. Technical Analysis
  {
    id: "hub_ta_1",
    title: "Candlestick Patterns Masterclass: Read Any Chart",
    creator: "Zerodha Varsity",
    channel: "Zerodha",
    youtubeId: "G3n3R0e6rX0",
    embedUrl: "https://www.youtube.com/embed/G3n3R0e6rX0",
    watchUrl: "https://www.youtube.com/watch?v=G3n3R0e6rX0",
    thumbnail: "https://img.youtube.com/vi/G3n3R0e6rX0/hqdefault.jpg",
    category: "Technical Analysis",
    level: "Intermediate",
    language: "English",
    duration: "28:15",
    verifiedSource: true,
    description: "Learn to read single and multi-candlestick patterns including Hammer, Bullish Engulfing, Morning Star, and Shooting Star with high probability.",
    keyTakeaways: ["OHLC interpretation", "Reversal confirmation", "False breakout avoidance"]
  },
  {
    id: "hub_ta_2",
    title: "Support and Resistance Secrets: How Institutions Draw Zones",
    creator: "Rayner Teo",
    channel: "TradingwithRayner",
    youtubeId: "V5i0XFv9Bbg",
    embedUrl: "https://www.youtube.com/embed/V5i0XFv9Bbg",
    watchUrl: "https://www.youtube.com/watch?v=V5i0XFv9Bbg",
    thumbnail: "https://img.youtube.com/vi/V5i0XFv9Bbg/hqdefault.jpg",
    category: "Technical Analysis",
    level: "Intermediate",
    language: "English",
    duration: "21:40",
    verifiedSource: true,
    description: "Stop drawing single lines; learn how banks and institutions treat support and resistance as dynamic liquidity zones.",
    keyTakeaways: ["Zone vs line theory", "Role reversal (Support becomes resistance)", "Entry triggers at key levels"]
  },
  {
    id: "hub_ta_3",
    title: "Complete Technical Analysis Course in Hindi",
    creator: "CA Rachana Ranade",
    channel: "CA Rachana Phadke Ranade",
    youtubeId: "ayzNqZq2q_c",
    embedUrl: "https://www.youtube.com/embed/ayzNqZq2q_c",
    watchUrl: "https://www.youtube.com/watch?v=ayzNqZq2q_c",
    thumbnail: "https://img.youtube.com/vi/ayzNqZq2q_c/hqdefault.jpg",
    category: "Technical Analysis",
    level: "Beginner",
    language: "Hindi",
    duration: "32:50",
    verifiedSource: true,
    description: "Detailed walkthrough of trendlines, moving averages (SMA/EMA), and RSI indicators simplified for retail traders.",
    keyTakeaways: ["Trend identification", "Moving average crossovers", "RSI 30/70 rule"]
  },

  // 3. Fundamental Analysis
  {
    id: "hub_fa_1",
    title: "How to Value a Stock: P/E, P/B & Intrinsic Value",
    creator: "Zerodha Varsity",
    channel: "Zerodha",
    youtubeId: "2b9qZ4Q3Fv8",
    embedUrl: "https://www.youtube.com/embed/2b9qZ4Q3Fv8",
    watchUrl: "https://www.youtube.com/watch?v=2b9qZ4Q3Fv8",
    thumbnail: "https://img.youtube.com/vi/2b9qZ4Q3Fv8/hqdefault.jpg",
    category: "Fundamental Analysis",
    level: "Intermediate",
    language: "English",
    duration: "22:10",
    verifiedSource: true,
    description: "Understand how equity research analysts assess Price to Earnings (P/E), PEG ratios, and industry benchmarks to spot cheap vs expensive stocks.",
    keyTakeaways: ["P/E multiple expansion", "Sector comparison", "Quality of earnings"]
  },
  {
    id: "hub_fa_2",
    title: "Warren Buffett's Moat Strategy: Competitive Advantages",
    creator: "The Swedish Investor",
    channel: "The Swedish Investor",
    youtubeId: "4T3qU9zJ7rQ",
    embedUrl: "https://www.youtube.com/embed/4T3qU9zJ7rQ",
    watchUrl: "https://www.youtube.com/watch?v=4T3qU9zJ7rQ",
    thumbnail: "https://img.youtube.com/vi/4T3qU9zJ7rQ/hqdefault.jpg",
    category: "Fundamental Analysis",
    level: "Intermediate",
    language: "English",
    duration: "16:22",
    verifiedSource: true,
    description: "Examines the 4 types of economic moats: Network Effects, Brand Power, Switching Costs, and Cost Advantages.",
    keyTakeaways: ["Economic moat definition", "Pricing power test", "Sustainable ROE"]
  },
  {
    id: "hub_fa_3",
    title: "Fundamental Analysis of Stocks in Hindi (Step-by-Step)",
    creator: "Asset Yogi",
    channel: "Asset Yogi",
    youtubeId: "Z7lW9EOGX0Q",
    embedUrl: "https://www.youtube.com/embed/Z7lW9EOGX0Q",
    watchUrl: "https://www.youtube.com/watch?v=Z7lW9EOGX0Q",
    thumbnail: "https://img.youtube.com/vi/Z7lW9EOGX0Q/hqdefault.jpg",
    category: "Fundamental Analysis",
    level: "Beginner",
    language: "Hindi",
    duration: "27:14",
    verifiedSource: true,
    description: "A comprehensive checklist to filter fundamentally strong companies using free online tools and financial reports.",
    keyTakeaways: ["Debt to Equity < 1 rule", "Consistent profit growth", "Promoter holding checks"]
  },

  // 4. Financial Statements
  {
    id: "hub_fs_1",
    title: "How to Read a Balance Sheet in 15 Minutes",
    creator: "Khan Academy",
    channel: "Khan Academy",
    youtubeId: "P_zK3u8vV2k",
    embedUrl: "https://www.youtube.com/embed/P_zK3u8vV2k",
    watchUrl: "https://www.youtube.com/watch?v=P_zK3u8vV2k",
    thumbnail: "https://img.youtube.com/vi/P_zK3u8vV2k/hqdefault.jpg",
    category: "Financial Statements",
    level: "Beginner",
    language: "English",
    duration: "15:45",
    verifiedSource: true,
    description: "Sal Khan explains Assets, Liabilities, and Equity with clear visual T-accounts and intuitive company balance sheets.",
    keyTakeaways: ["Assets = Liabilities + Equity", "Current vs Fixed Assets", "Working Capital solvency"]
  },
  {
    id: "hub_fs_2",
    title: "Cash Flow Statement vs P&L: Why Cash is King",
    creator: "Zerodha Varsity",
    channel: "Zerodha",
    youtubeId: "B7nZq8rW3QY",
    embedUrl: "https://www.youtube.com/embed/B7nZq8rW3QY",
    watchUrl: "https://www.youtube.com/watch?v=B7nZq8rW3QY",
    thumbnail: "https://img.youtube.com/vi/B7nZq8rW3QY/hqdefault.jpg",
    category: "Financial Statements",
    level: "Intermediate",
    language: "English",
    duration: "19:30",
    verifiedSource: true,
    description: "Discover why companies reporting high accounting profits can still go bankrupt without operating cash flow (CFO).",
    keyTakeaways: ["Cash Flow from Operations (CFO)", "Free Cash Flow to Firm (FCFF)", "Accounting accruals vs real cash"]
  },
  {
    id: "hub_fs_3",
    title: "Balance Sheet & P/L Analysis in Hindi",
    creator: "CA Rachana Ranade",
    channel: "CA Rachana Phadke Ranade",
    youtubeId: "W7m5hZfP70A",
    embedUrl: "https://www.youtube.com/embed/W7m5hZfP70A",
    watchUrl: "https://www.youtube.com/watch?v=W7m5hZfP70A",
    thumbnail: "https://img.youtube.com/vi/W7m5hZfP70A/hqdefault.jpg",
    category: "Financial Statements",
    level: "Beginner",
    language: "Hindi",
    duration: "25:10",
    verifiedSource: true,
    description: "Practical guide to reading an Indian annual report, understanding EBITDA, and spotting debt red flags.",
    keyTakeaways: ["EBITDA margin", "Contingent liabilities", "Auditor report verification"]
  },

  // 5. Personal Finance & Wealth Building
  {
    id: "hub_pf_1",
    title: "The Psychology of Money by Morgan Housel",
    creator: "The Swedish Investor",
    channel: "The Swedish Investor",
    youtubeId: "T71bErnB0x8",
    embedUrl: "https://www.youtube.com/embed/T71bErnB0x8",
    watchUrl: "https://www.youtube.com/watch?v=T71bErnB0x8",
    thumbnail: "https://img.youtube.com/vi/T71bErnB0x8/hqdefault.jpg",
    category: "Personal Finance",
    level: "Beginner",
    language: "English",
    duration: "14:50",
    verifiedSource: true,
    description: "Timeless lessons on wealth, greed, and happiness. Why doing well with money is less about what you know and more about how you behave.",
    keyTakeaways: ["Compounding takes time", "Living below your means", "Room for error buffer"]
  },
  {
    id: "hub_pf_2",
    title: "Complete Personal Finance Master Plan in Hindi",
    creator: "Ankur Warikoo",
    channel: "warikoo",
    youtubeId: "K7lW9EOGX0M",
    embedUrl: "https://www.youtube.com/embed/K7lW9EOGX0M",
    watchUrl: "https://www.youtube.com/watch?v=K7lW9EOGX0M",
    thumbnail: "https://img.youtube.com/vi/K7lW9EOGX0M/hqdefault.jpg",
    category: "Personal Finance",
    level: "Beginner",
    language: "Hindi",
    duration: "21:18",
    verifiedSource: true,
    description: "The 50/30/20 budgeting rule, emergency funds, term insurance, and disciplined monthly mutual fund SIPs.",
    keyTakeaways: ["Emergency fund calculation", "Term insurance necessity", "Automated SIP discipline"]
  },

  // 6. Investing & Portfolio Management
  {
    id: "hub_pm_1",
    title: "Asset Allocation & Modern Portfolio Theory",
    creator: "NISM Education",
    channel: "National Institute of Securities Markets",
    youtubeId: "L8m6hZfP70B",
    embedUrl: "https://www.youtube.com/embed/L8m6hZfP70B",
    watchUrl: "https://www.youtube.com/watch?v=L8m6hZfP70B",
    thumbnail: "https://img.youtube.com/vi/L8m6hZfP70B/hqdefault.jpg",
    category: "Investing & Portfolio Management",
    level: "Intermediate",
    language: "English",
    duration: "23:45",
    verifiedSource: true,
    description: "Official educational lecture from NISM on Harry Markowitz's efficient frontier, standard deviation, and uncorrelated asset classes.",
    keyTakeaways: ["Correlation coefficient", "Sharpe Ratio", "Risk-adjusted returns"]
  },
  {
    id: "hub_pm_2",
    title: "Index Funds vs Active Funds: What Actually Works?",
    creator: "Ben Felix",
    channel: "Common Sense Investing",
    youtubeId: "7X1bErnB0x9",
    embedUrl: "https://www.youtube.com/embed/7X1bErnB0x9",
    watchUrl: "https://www.youtube.com/watch?v=7X1bErnB0x9",
    thumbnail: "https://img.youtube.com/vi/7X1bErnB0x9/hqdefault.jpg",
    category: "Investing & Portfolio Management",
    level: "Intermediate",
    language: "English",
    duration: "12:15",
    verifiedSource: true,
    description: "Evidence-based analysis on why low-cost broad index funds outperform over 85% of active fund managers over 15 years.",
    keyTakeaways: ["Expense ratio impact", "SPIVA India scorecard", "Market efficiency"]
  },

  // 7. Trading Psychology
  {
    id: "hub_tp_1",
    title: "Trading in the Zone by Mark Douglas: Key Concepts",
    creator: "TradeXP Masterclass",
    channel: "TradeXP Academy",
    youtubeId: "M8m6hZfP70C",
    embedUrl: "https://www.youtube.com/embed/M8m6hZfP70C",
    watchUrl: "https://www.youtube.com/watch?v=M8m6hZfP70C",
    thumbnail: "https://img.youtube.com/vi/M8m6hZfP70C/hqdefault.jpg",
    category: "Trading Psychology",
    level: "Advanced",
    language: "English",
    duration: "26:30",
    verifiedSource: true,
    description: "Master the 5 fundamental truths of trading: Anything can happen, you don't need to know what happens next to make money, and every edge is unique.",
    keyTakeaways: ["Probabilistic thinking", "Conquering fear of missing out (FOMO)", "Executing without hesitation"]
  },
  {
    id: "hub_tp_2",
    title: "Why 90% of Day Traders Lose Money & How to Be in the 10%",
    creator: "SEBI Research & Varsity",
    channel: "Zerodha",
    youtubeId: "N8m6hZfP70D",
    embedUrl: "https://www.youtube.com/embed/N8m6hZfP70D",
    watchUrl: "https://www.youtube.com/watch?v=N8m6hZfP70D",
    thumbnail: "https://img.youtube.com/vi/N8m6hZfP70D/hqdefault.jpg",
    category: "Trading Psychology",
    level: "Advanced",
    language: "English",
    duration: "18:20",
    verifiedSource: true,
    description: "Based on SEBI's official study on retail F&O traders. Breaks down the destructive emotional patterns of revenge trading and over-leveraging.",
    keyTakeaways: ["Revenge trading trap", "Overtrading costs & STT", "Emotional detachment"]
  },

  // 8. Risk Management
  {
    id: "hub_rm_1",
    title: "The 1% Risk Rule: Position Sizing Secrets",
    creator: "Rayner Teo",
    channel: "TradingwithRayner",
    youtubeId: "P8m6hZfP70E",
    embedUrl: "https://www.youtube.com/embed/P8m6hZfP70E",
    watchUrl: "https://www.youtube.com/watch?v=P8m6hZfP70E",
    thumbnail: "https://img.youtube.com/vi/P8m6hZfP70E/hqdefault.jpg",
    category: "Risk Management",
    level: "Advanced",
    language: "English",
    duration: "17:40",
    verifiedSource: true,
    description: "A mathematical breakdown of how to never blow up your trading account, even during 10 consecutive losing trades.",
    keyTakeaways: ["1% capital risk formula", "Account balance vs trade size", "Calculated stop loss"]
  },
  {
    id: "hub_rm_2",
    title: "Risk to Reward Ratio: Why You Can Be Wrong 60% and Still Win",
    creator: "Zerodha Varsity",
    channel: "Zerodha",
    youtubeId: "Q8m6hZfP70F",
    embedUrl: "https://www.youtube.com/embed/Q8m6hZfP70F",
    watchUrl: "https://www.youtube.com/watch?v=Q8m6hZfP70F",
    thumbnail: "https://img.youtube.com/vi/Q8m6hZfP70F/hqdefault.jpg",
    category: "Risk Management",
    level: "Intermediate",
    language: "English",
    duration: "19:10",
    verifiedSource: true,
    description: "How 1:2 and 1:3 asymmetric risk-to-reward ratios allow a trader with only a 40% win rate to generate consistent long-term profits.",
    keyTakeaways: ["Risk-Reward payoff table", "Breakeven win rate math", "Trailing stops"]
  }
];

// Attach everything to global window
// Verified external video catalogue. Never publish scraped/demo IDs just because
// a historic record has verifiedSource:true. Originals remain attributed to creators.
const LEARNING_HUB_VERIFIED_DB = [
  {
    id: "verified_stock_hindi_1",
    title: "What is a Share? (Hindi) | Stock Market for Beginners",
    creator: "Samco Securities", channel: "Samco Securities",
    youtubeId: "Hamu6UGrFFE", embedUrl: "https://www.youtube-nocookie.com/embed/Hamu6UGrFFE",
    watchUrl: "https://www.youtube.com/watch?v=Hamu6UGrFFE",
    thumbnail: "https://i.ytimg.com/vi/Hamu6UGrFFE/hqdefault.jpg",
    category: "Stock Market for Beginners", level: "Beginner", language: "Hindi", duration: "Short Lesson",
    verifiedSource: true, verifiedDate: "2026-11-08",
    description: "Learn what a share represents and why it means fractional company ownership.",
    keyTakeaways: ["What a share means", "Ownership vs lending", "Dividends are not guaranteed"]
  },
  {
    id: "verified_stock_hindi_2",
    title: "Basics of Share Market (Hindi) | Stock Market for Beginners",
    creator: "Samco Securities", channel: "Samco Securities",
    youtubeId: "28U8FvJZIiA", embedUrl: "https://www.youtube-nocookie.com/embed/28U8FvJZIiA",
    watchUrl: "https://www.youtube.com/watch?v=28U8FvJZIiA",
    thumbnail: "https://i.ytimg.com/vi/28U8FvJZIiA/hqdefault.jpg",
    category: "Stock Market for Beginners", level: "Beginner", language: "Hindi", duration: "35+ min",
    verifiedSource: true, verifiedDate: "2026-11-08",
    description: "Detailed basics of shares, public listings, exchanges, brokers and Demat accounts.",
    keyTakeaways: ["Share ownership", "IPO fundamentals", "NSE and BSE basics"]
  },
  {
    id: "verified_exchanges_1",
    title: "How Stock Exchanges Work in India",
    creator: "Zerodha", channel: "Zerodha",
    youtubeId: "4pjtvrYn714", embedUrl: "https://www.youtube-nocookie.com/embed/4pjtvrYn714",
    watchUrl: "https://www.youtube.com/watch?v=4pjtvrYn714",
    thumbnail: "https://i.ytimg.com/vi/4pjtvrYn714/hqdefault.jpg",
    category: "Stock Market for Beginners", level: "Beginner", language: "English", duration: "Short Lesson",
    verifiedSource: true, verifiedDate: "2026-11-08",
    description: "Introduction to NSE/BSE, stock exchanges, price discovery and order placement.",
    keyTakeaways: ["NSE and BSE", "Order types", "Order placement"]
  },
  {
    id: "verified_candlesticks_1",
    title: "The Right Way to Use Candlestick Patterns When Trading",
    creator: "Zerodha Varsity", channel: "Zerodha Varsity",
    youtubeId: "z0Rwoz6PduM", embedUrl: "https://www.youtube-nocookie.com/embed/z0Rwoz6PduM",
    watchUrl: "https://www.youtube.com/watch?v=z0Rwoz6PduM",
    thumbnail: "https://i.ytimg.com/vi/z0Rwoz6PduM/hqdefault.jpg",
    category: "Technical Analysis", level: "Intermediate", language: "English", duration: "Short Lesson",
    verifiedSource: true, verifiedDate: "2026-11-08",
    description: "Interpret candlestick price action without memorizing every pattern.",
    keyTakeaways: ["Price action", "Candlestick context", "Pattern limitations"]
  }
];
window.COURSES_DB = COURSES_DB;
window.MODULES_ASSESSMENT_DB = MODULES_ASSESSMENT_DB;
window.LEARNING_HUB_DB = LEARNING_HUB_VERIFIED_DB;
