/**
 * TradeXP Centralized Course & Curriculum Registry
 * Single authoritative source of truth for:
 * - 6 Structured Courses (Stock Fundamentals, Technical Analysis, etc.)
 * - All Modules and End-of-Module Assessments
 * - All 36 Interactive Lessons
 * - Learning Hub Curated Videos
 */

// 1. Raw Data Stores
export const COURSES_DB = [
  {
    "id": "stock_fundamentals",
    "title": "Stock Market Fundamentals",
    "level": "Beginner",
    "category": "beginner",
    "duration": "80 Mins",
    "modulesCount": 5,
    "lessonsCount": 15,
    "xpReward": 1500,
    "icon": "🌱",
    "badge": "Flagship Course",
    "accentColor": "#12BFA5",
    "description": "The complete zero-to-hero journey for Indian and global stock markets. Master fractional equity ownership, order matching, depositories, candlesticks, corporate actions, and wealth compounding.",
    "outcomes": [
      "Understand fractional equity ownership & how companies list on NSE/BSE",
      "Master Demat vs Trading accounts, NSDL/CDSL custody, and SEBI regulations",
      "Understand order types, price charts and candlestick anatomy (OHLC)",
      "Evaluate corporate actions (dividends, splits, bonuses) and calculate returns",
      "Harness compound interest with long-term disciplined investing checklists"
    ],
    "modules": [
      {
        "id": "stock_m1",
        "number": 1,
        "title": "Introduction to Equities & Shares",
        "timeEst": "15 Mins",
        "xp": 300,
        "description": "Understand business ownership, major market indices, and the mechanics of Initial Public Offerings.",
        "lessons": [
          {
            "id": "stock_basics_1",
            "title": "What is a Stock?",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "stock_basics_2",
            "title": "Stock Exchanges & Indices",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "stock_basics_3",
            "title": "Understanding IPOs",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "stock_m1_assessment"
      },
      {
        "id": "stock_m2",
        "number": 2,
        "title": "Market Ecosystem & Key Participants",
        "timeEst": "15 Mins",
        "xp": 300,
        "description": "Explore SEBI, financial intermediaries, depositories and the process of opening a Demat account.",
        "lessons": [
          {
            "id": "mkt_eco_1",
            "title": "SEBI & Market Regulators",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "mkt_eco_2",
            "title": "Financial Intermediaries",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "mkt_eco_3",
            "title": "Opening a Demat Account",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "stock_m2_assessment"
      },
      {
        "id": "stock_m3",
        "number": 3,
        "title": "Order Types, Candlesticks & Price Charts",
        "timeEst": "18 Mins",
        "xp": 300,
        "description": "Understand market and limit orders, read the anatomy of a candlestick, and get introduced to price charts.",
        "lessons": [
          {
            "id": "paper_trade_2",
            "title": "Market vs Limit Orders",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "candlesticks_1",
            "title": "Reading a Single Candle",
            "duration": "6 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "tech_analysis_1",
            "title": "Intro to Charts",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "stock_m3_assessment"
      },
      {
        "id": "stock_m4",
        "number": 4,
        "title": "Corporate Actions & Shareholder Returns",
        "timeEst": "16 Mins",
        "xp": 300,
        "description": "Calculate dividend yields, understand ex-dates, and decode stock splits, bonus shares, rights issues, and share buybacks.",
        "lessons": [
          {
            "id": "stock_basics_4",
            "title": "Dividends & Corporate Actions",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "corp_act_2",
            "title": "Stock Splits, Face Value & Bonus Shares",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "corp_act_3",
            "title": "Rights Issues & Share Buybacks",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "stock_m4_assessment"
      },
      {
        "id": "stock_m5",
        "number": 5,
        "title": "Position Sizing & The Compounding Engine",
        "timeEst": "16 Mins",
        "xp": 300,
        "description": "Understand position sizing, the power of compounding and a beginner-friendly investment checklist.",
        "lessons": [
          {
            "id": "risk_mgmt_1",
            "title": "Position Sizing",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "invest_comp_2",
            "title": "The Compounding Engine & Time Horizon",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "invest_comp_3",
            "title": "Building Your First Investment Checklist",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "stock_m5_assessment"
      }
    ]
  },
  {
    "id": "technical_analysis",
    "title": "Technical Analysis & Candlestick Patterns",
    "level": "Intermediate",
    "category": "intermediate",
    "duration": "60 Mins",
    "modulesCount": 4,
    "lessonsCount": 12,
    "xpReward": 950,
    "icon": "📊",
    "badge": "Core Skill",
    "accentColor": "#6956F5",
    "description": "Decode market psychology through price action, Japanese candlesticks, support-resistance dynamics, and institutional volume.",
    "outcomes": [
      "Identify high-probability single & multi-candlestick reversal patterns",
      "Draw dynamic support and resistance zones like professional prop traders",
      "Filter fake breakouts using RSI, moving averages, and volume confirmation"
    ],
    "modules": [
      {
        "id": "tech_m1",
        "number": 1,
        "title": "Foundation of Price Action",
        "timeEst": "15 Mins",
        "xp": 220,
        "description": "Dow Theory principles, trend identification (higher highs, lower lows), and timeframe selection.",
        "lessons": [
          {
            "id": "tech_1",
            "title": "Intro to Technical Analysis",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "tech_2",
            "title": "Support and Resistance Zones",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "tech_3",
            "title": "Trendlines and Channels",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "tech_m1_assessment"
      },
      {
        "id": "tech_m2",
        "number": 2,
        "title": "Japanese Candlestick Psychology",
        "timeEst": "15 Mins",
        "xp": 230,
        "description": "Anatomy of Hammer, Shooting Star, Bullish Engulfing, Morning Star, and Doji formations.",
        "lessons": [
          {
            "id": "candlestick_1",
            "title": "Single Candlestick Patterns",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "candlestick_2",
            "title": "Multi-Candlestick Patterns",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "candlestick_3",
            "title": "Candlestick Trading Strategies",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "tech_m2_assessment"
      },
      {
        "id": "tech_m3",
        "number": 3,
        "title": "Momentum & Trend Indicators",
        "timeEst": "15 Mins",
        "xp": 240,
        "description": "Relative Strength Index (RSI), Exponential Moving Averages (EMA 20/50/200), and MACD crossovers.",
        "lessons": [
          {
            "id": "tech_4",
            "title": "Moving Averages (SMA & EMA)",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "paper_1",
            "title": "RSI Divergence & Overbought Signals",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "paper_3",
            "title": "MACD & Volume Convergence",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "tech_m3_assessment"
      },
      {
        "id": "tech_m4",
        "number": 4,
        "title": "Chart Patterns & Trade Setups",
        "timeEst": "15 Mins",
        "xp": 260,
        "description": "Head and Shoulders, Double Tops/Bottoms, Flags, Pennants, and Risk-to-Reward trade planning.",
        "lessons": [
          {
            "id": "risk_1",
            "title": "Reversal Chart Patterns",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_2",
            "title": "Continuation Patterns & Breakouts",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_3",
            "title": "Executing High-Probability Setups",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "tech_m4_assessment"
      }
    ]
  },
  {
    "id": "fundamental_analysis",
    "title": "Fundamental Analysis & Company Valuation",
    "level": "Intermediate",
    "category": "intermediate",
    "duration": "50 Mins",
    "modulesCount": 4,
    "lessonsCount": 12,
    "xpReward": 900,
    "icon": "🏛️",
    "badge": "Value Master",
    "accentColor": "#FFC24A",
    "description": "Analyze businesses like Warren Buffett and institutional analysts. Uncover economic moats, calculate intrinsic value, and spot undervalued gems.",
    "outcomes": [
      "Assess economic moats: network effects, brand power, and switching costs",
      "Calculate and interpret P/E, P/B, EV/EBITDA, and Return on Equity (ROE)",
      "Estimate fair value using simplified Discounted Cash Flow (DCF) models"
    ],
    "modules": [
      {
        "id": "fund_m1",
        "number": 1,
        "title": "Business Model & Competitive Moats",
        "timeEst": "12 Mins",
        "xp": 200,
        "description": "Evaluating management integrity, pricing power, and competitive advantages.",
        "lessons": [
          {
            "id": "fund_4",
            "title": "Economic Moats & Competitive Edge",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "stock_basics_1",
            "title": "Industry Analysis & TAM",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "stock_basics_2",
            "title": "Corporate Governance Checklist",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "fund_m1_assessment"
      },
      {
        "id": "fund_m2",
        "number": 2,
        "title": "Key Valuation Metrics (P/E, P/B, PEG)",
        "timeEst": "13 Mins",
        "xp": 220,
        "description": "Interpreting Price-to-Earnings, Price-to-Book, and PEG ratios against industry peers.",
        "lessons": [
          {
            "id": "fund_1",
            "title": "P/E and Valuation Ratios",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "mkt_eco_4",
            "title": "Market Cap Categories (Large/Mid/Small)",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "fund_2",
            "title": "Debt Ratios & Solvency",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "fund_m2_assessment"
      },
      {
        "id": "fund_m3",
        "number": 3,
        "title": "Profitability & Capital Efficiency",
        "timeEst": "12 Mins",
        "xp": 230,
        "description": "Return on Equity (ROE), Return on Capital Employed (ROCE), and asset turnover.",
        "lessons": [
          {
            "id": "fund_3",
            "title": "ROE vs ROCE Explained",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "stock_basics_4",
            "title": "Operating Margins & Pricing Power",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "mkt_eco_3",
            "title": "Working Capital Cycles",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "fund_m3_assessment"
      },
      {
        "id": "fund_m4",
        "number": 4,
        "title": "Intrinsic Value & Margin of Safety",
        "timeEst": "13 Mins",
        "xp": 250,
        "description": "DCF fundamentals, terminal value, and buying with a 30% margin of safety.",
        "lessons": [
          {
            "id": "risk_1",
            "title": "Concept of Margin of Safety",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_2",
            "title": "Discounted Cash Flow (DCF) Basics",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_3",
            "title": "Building a Valuation Spreadsheet",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "fund_m4_assessment"
      }
    ]
  },
  {
    "id": "financial_statements",
    "title": "Financial Statements & Ratio Analysis",
    "level": "Beginner-Intermediate",
    "category": "beginner",
    "duration": "55 Mins",
    "modulesCount": 4,
    "lessonsCount": 12,
    "xpReward": 880,
    "icon": "📑",
    "badge": "Forensic Analyst",
    "accentColor": "#FF6B87",
    "description": "Decode Balance Sheets, P&L statements, and Cash Flow statements. Detect accounting red flags before institutional selloffs.",
    "outcomes": [
      "Read Balance Sheets to check asset quality and debt-to-equity burdens",
      "Inspect Profit & Loss statements to differentiate operating profit from one-off gains",
      "Track Free Cash Flow (FCF) to ensure reported earnings are backed by real cash"
    ],
    "modules": [
      {
        "id": "fin_m1",
        "number": 1,
        "title": "The Balance Sheet: Assets & Liabilities",
        "timeEst": "14 Mins",
        "xp": 210,
        "description": "Current vs Non-current assets, intangible goodwill, debt obligations, and shareholders' equity.",
        "lessons": [
          {
            "id": "fund_2",
            "title": "Reading a Balance Sheet",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "stock_basics_1",
            "title": "Understanding Net Worth & Book Value",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "stock_basics_4",
            "title": "Debt-to-Equity & Current Ratio",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "fin_m1_assessment"
      },
      {
        "id": "fin_m2",
        "number": 2,
        "title": "Profit & Loss: Revenue to Net Profit",
        "timeEst": "14 Mins",
        "xp": 220,
        "description": "Topline revenue growth, Gross Margin, EBITDA, Depreciation, and Net Profit after tax (PAT).",
        "lessons": [
          {
            "id": "fund_3",
            "title": "Profit & Loss Anatomy",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "mkt_eco_1",
            "title": "EBITDA vs Operating Profit",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "mkt_eco_2",
            "title": "Spotting One-Time Exceptional Items",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "fin_m2_assessment"
      },
      {
        "id": "fin_m3",
        "number": 3,
        "title": "Cash Flow: The Holy Grail",
        "timeEst": "14 Mins",
        "xp": 220,
        "description": "Cash flow from operations (CFO), investing cash flow (CapEx), and financing cash flow.",
        "lessons": [
          {
            "id": "fund_1",
            "title": "Operating vs Free Cash Flow",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "fund_4",
            "title": "Capital Expenditures (CapEx)",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_1",
            "title": "Why Cash Flow Trumps Paper Profit",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "fin_m3_assessment"
      },
      {
        "id": "fin_m4",
        "number": 4,
        "title": "Forensic Analysis & Audit Red Flags",
        "timeEst": "13 Mins",
        "xp": 230,
        "description": "Promoter share pledging, related party transactions, auditor resignations, and inventory spikes.",
        "lessons": [
          {
            "id": "risk_2",
            "title": "Promoter Pledging Warnings",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_3",
            "title": "Related-Party Transaction Risks",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "paper_1",
            "title": "Forensic Accounting Checklist",
            "duration": "5 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "fin_m4_assessment"
      }
    ]
  },
  {
    "id": "portfolio_management",
    "title": "Portfolio Management & Diversification",
    "level": "Intermediate-Advanced",
    "category": "advanced",
    "duration": "45 Mins",
    "modulesCount": 4,
    "lessonsCount": 12,
    "xpReward": 850,
    "icon": "💼",
    "badge": "Asset Allocator",
    "accentColor": "#34D8BF",
    "description": "Harness Modern Portfolio Theory to maximize risk-adjusted returns through strategic asset allocation and regular rebalancing.",
    "outcomes": [
      "Construct all-weather portfolios balancing equities, debt, gold, and liquid cash",
      "Understand asset correlation to minimize portfolio volatility during market drawdowns",
      "Implement quarterly rebalancing protocols to lock in gains systematically"
    ],
    "modules": [
      {
        "id": "pm_m1",
        "number": 1,
        "title": "Asset Allocation Foundations",
        "timeEst": "11 Mins",
        "xp": 200,
        "description": "Equity, Debt, Gold, and Cash: Expected returns, volatility profiles, and investment horizons.",
        "lessons": [
          {
            "id": "paper_1",
            "title": "The 4 Core Asset Classes",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_1",
            "title": "Asset Class Correlation Matrix",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_2",
            "title": "Age-Based & Goal-Based Allocation",
            "duration": "3 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "pm_m1_assessment"
      },
      {
        "id": "pm_m2",
        "number": 2,
        "title": "Equity Sector Diversification",
        "timeEst": "11 Mins",
        "xp": 210,
        "description": "Balancing Cyclical (Auto, Metals) vs Defensive (FMCG, Pharma, IT) sectors.",
        "lessons": [
          {
            "id": "fund_4",
            "title": "Cyclical vs Defensive Sectors",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "stock_basics_2",
            "title": "Market Cap Weighting (Large vs Mid)",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "stock_basics_3",
            "title": "Avoiding Concentration Risk",
            "duration": "3 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "pm_m2_assessment"
      },
      {
        "id": "pm_m3",
        "number": 3,
        "title": "Passive vs Active Investing",
        "timeEst": "11 Mins",
        "xp": 210,
        "description": "Nifty 50 Index Funds, ETFs, active mutual funds, and total expense ratio (TER) drag.",
        "lessons": [
          {
            "id": "stock_basics_2",
            "title": "Index Funds & ETFs Explained",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "paper_2",
            "title": "Active Fund Alpha vs Beta",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_3",
            "title": "The Hidden Cost of Expense Ratios",
            "duration": "3 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "pm_m3_assessment"
      },
      {
        "id": "pm_m4",
        "number": 4,
        "title": "Rebalancing & Drawdown Control",
        "timeEst": "12 Mins",
        "xp": 230,
        "description": "Calendar vs Threshold rebalancing, tax-efficient profit booking, and surviving bear markets.",
        "lessons": [
          {
            "id": "paper_3",
            "title": "The Math of Portfolio Rebalancing",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "mkt_eco_3",
            "title": "Managing Drawdowns Emotionally",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "fund_1",
            "title": "Tax Harvest Strategies (LTCG/STCG)",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "pm_m4_assessment"
      }
    ]
  },
  {
    "id": "trading_psychology",
    "title": "Trading Psychology & Risk Management",
    "level": "Advanced",
    "category": "advanced",
    "duration": "40 Mins",
    "modulesCount": 4,
    "lessonsCount": 12,
    "xpReward": 920,
    "icon": "🧠",
    "badge": "Risk Guardian",
    "accentColor": "#8E7EFF",
    "description": "Master emotional discipline, conquer FOMO and revenge trading, and enforce strict capital preservation rules.",
    "outcomes": [
      "Apply the 1% Capital Risk Rule to ensure no single loss threatens your trading account",
      "Calculate precise position sizing using risk-to-reward ratios (minimum 1:2)",
      "Maintain a disciplined trading journal to eliminate emotional revenge trading"
    ],
    "modules": [
      {
        "id": "tp_m1",
        "number": 1,
        "title": "The 1% Capital Preservation Rule",
        "timeEst": "10 Mins",
        "xp": 220,
        "description": "Why risk management trumps win rate: Asymmetric risk, ruin probabilities, and drawdowns.",
        "lessons": [
          {
            "id": "risk_1",
            "title": "The 1% Rule Explained",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_2",
            "title": "Drawdown Math: Recovering from -50%",
            "duration": "3 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_3",
            "title": "Stop-Loss Placement Techniques",
            "duration": "3 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "tp_m1_assessment"
      },
      {
        "id": "tp_m2",
        "number": 2,
        "title": "Position Sizing & Risk-to-Reward",
        "timeEst": "10 Mins",
        "xp": 230,
        "description": "Calculating exact quantity based on entry, stop-loss, and capital risk tolerance.",
        "lessons": [
          {
            "id": "risk_2",
            "title": "Position Sizing Formula",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_1",
            "title": "1:2 and 1:3 Risk-to-Reward Math",
            "duration": "3 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "paper_2",
            "title": "Trailing Stop Losses for Winners",
            "duration": "3 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "tp_m2_assessment"
      },
      {
        "id": "tp_m3",
        "number": 3,
        "title": "Cognitive Biases & FOMO Control",
        "timeEst": "10 Mins",
        "xp": 230,
        "description": "Conquering FOMO, confirmation bias, sunk cost fallacy, and gambler's fallacy.",
        "lessons": [
          {
            "id": "risk_3",
            "title": "Anatomy of Revenge Trading",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "mkt_eco_3",
            "title": "Overcoming Loss Aversion",
            "duration": "3 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "paper_3",
            "title": "Trading Rules & Pre-Market Routine",
            "duration": "3 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "tp_m3_assessment"
      },
      {
        "id": "tp_m4",
        "number": 4,
        "title": "The Professional Trading Journal",
        "timeEst": "10 Mins",
        "xp": 240,
        "description": "Logging emotional states, setup criteria, execution quality, and post-trade reviews.",
        "lessons": [
          {
            "id": "paper_3",
            "title": "Building a Trading Journal",
            "duration": "4 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "paper_1",
            "title": "Reviewing Weekly Win/Loss Metrics",
            "duration": "3 Mins",
            "xp": 50,
            "type": "interactive"
          },
          {
            "id": "risk_3",
            "title": "Developing Trader Zen",
            "duration": "3 Mins",
            "xp": 50,
            "type": "interactive"
          }
        ],
        "assessmentId": "tp_m4_assessment"
      }
    ]
  }
];
export const LESSONS_DB = [
  {
    "id": "stock_basics_1",
    "title": "What is a Stock?",
    "module": "Stock Market Basics",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "5 Mins",
    "badgeName": "Stock Explorer",
    "badgeIcon": "🧭",
    "slides": [
      {
        "type": "story",
        "character": "Rahul",
        "avatar": "🧑‍💻",
        "text": "Imagine you and your friends pool in money to buy a ₹1,000 pizza. You chip in ₹100. How much of the pizza do you own? One slice, or 10%! That is what a stock is.",
        "illustration": "🍕"
      },
      {
        "type": "scenario",
        "situation": "Rahul needs ₹10 Lakhs to build a toy factory. He decides to split his business into 10,000 equal share slices priced at ₹100 each.",
        "question": "If you buy 100 of these shares, what are you?",
        "options": [
          {
            "text": "A bank creditor who lent money",
            "correct": false,
            "feedback": "Incorrect! You didn't lend money; you purchased equity ownership."
          },
          {
            "text": "A co-owner of the factory",
            "correct": true,
            "feedback": "Correct! You own 1% of Rahul's factory and share its future growth."
          },
          {
            "text": "An employee hired to pack toys",
            "correct": false,
            "feedback": "Incorrect! Shareholders are owners, not employees."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate trading Reliance. Buy shares when low, sell when high. Profit target: ₹500.",
        "symbol": "RELIANCE",
        "initialPrice": 2000,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 2000,
            "news": "Market opens. Reliance is trading steady."
          },
          {
            "price": 1800,
            "news": "Oil prices surge, raising costs for Reliance."
          },
          {
            "price": 2200,
            "news": "Jio launches massive new AI service!"
          },
          {
            "price": 2500,
            "news": "Reliance beats quarterly earnings estimates!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the stock market terms to their correct definition boxes.",
        "items": [
          {
            "id": "stock",
            "label": "Stock",
            "matchId": "def_ownership"
          },
          {
            "id": "dividend",
            "label": "Dividend",
            "matchId": "def_payout"
          },
          {
            "id": "exchange",
            "label": "Exchange",
            "matchId": "def_market"
          }
        ],
        "zones": [
          {
            "id": "def_ownership",
            "text": "Fractional ownership of a business"
          },
          {
            "id": "def_payout",
            "text": "Cash distribution of company profits"
          },
          {
            "id": "def_market",
            "text": "Regulated place where shares trade"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each asset card to reveal its typical risk-reward profile.",
        "cards": [
          {
            "title": "Stocks",
            "emoji": "📈",
            "reveal": "High risk, high return potential. You own business equity."
          },
          {
            "title": "Bonds",
            "emoji": "📜",
            "reveal": "Low risk, fixed interest. You are lending money to the issuer."
          },
          {
            "title": "Gold",
            "emoji": "🪙",
            "reveal": "Medium risk, safe haven. Protects against high inflation."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the company names on the left to their corresponding tickers.",
        "pairs": [
          {
            "leftId": "rel",
            "leftText": "Reliance Industries",
            "rightId": "RELIANCE",
            "rightText": "RELIANCE"
          },
          {
            "leftId": "tcs",
            "leftText": "Tata Consultancy",
            "rightId": "TCS",
            "rightText": "TCS"
          },
          {
            "leftId": "sbi",
            "leftText": "State Bank of India",
            "rightId": "SBIN",
            "rightText": "SBIN"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "Why do companies list their shares on public exchanges?",
        "options": [
          {
            "text": "To avoid paying taxes to the government",
            "correct": false
          },
          {
            "text": "To raise public capital so they can expand operations",
            "correct": true
          },
          {
            "text": "To guarantee that their founders can retire",
            "correct": false
          }
        ],
        "explanation": "Public listings allow companies to raise capital from millions of retail and institutional investors."
      },
      {
        "type": "trading_challenge",
        "title": "The Earnings Surprise",
        "description": "You own 10 Reliance shares at ₹2,200. Earnings are announced in 5 minutes. Analysts are split. What is your strategy?",
        "choices": [
          {
            "text": "Hold shares through the earnings report",
            "outcome": "Earnings beat expectations by 12%! The stock price jumps to ₹2,450. You gain ₹2,500!",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Sell shares now to secure your capital",
            "outcome": "You secure your ₹22,000 cash but miss the rally. Capital preserved, opportunity missed.",
            "correct": true,
            "xp": 10
          },
          {
            "text": "Sell shares short (Bet against the company)",
            "outcome": "Earnings are fantastic. The stock surges, causing you a ₹2,500 loss on your short position.",
            "correct": false,
            "xp": 0
          }
        ]
      }
    ]
  },
  {
    "id": "stock_basics_2",
    "title": "Stock Exchanges & Indices",
    "module": "Stock Market Basics",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "4 Mins",
    "badgeName": "Index Scout",
    "badgeIcon": "📊",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "Just like we go to a grocery store to buy vegetables, investors go to a Stock Exchange to buy and sell stocks. In India, NSE and BSE are the two major exchanges.",
        "illustration": "🏛️"
      },
      {
        "type": "scenario",
        "situation": "You want to buy 10 shares of Infosys. You try to call the Infosys head office directly to place an order.",
        "question": "Will they sell you the shares directly?",
        "options": [
          {
            "text": "Yes, they have a retail counter",
            "correct": false,
            "feedback": "No! Companies don't sell shares directly to individuals day-to-day."
          },
          {
            "text": "No, you must buy via an exchange broker",
            "correct": true,
            "feedback": "Correct! Exchanges and brokers facilitate all secondary market trades."
          },
          {
            "text": "Only if you buy more than 10,000 shares",
            "correct": false,
            "feedback": "No! All public trading goes through regulated exchanges."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate trading Nifty 50. Buy the index when low, sell when high. Profit target: ₹600.",
        "symbol": "NIFTY50",
        "initialPrice": 18000,
        "balance": 50000,
        "targetProfit": 600,
        "events": [
          {
            "price": 18000,
            "news": "Index opens flat. IT sector leads steady gain."
          },
          {
            "price": 17500,
            "news": "Global inflation worries trigger general sell-off."
          },
          {
            "price": 18300,
            "news": "FMCG stocks surge; banks report strong loan growth."
          },
          {
            "price": 18900,
            "news": "Monsoon predictions are excellent! Index peaks."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the indices and exchanges to their correct labels.",
        "items": [
          {
            "id": "nse",
            "label": "NSE",
            "matchId": "def_nse"
          },
          {
            "id": "bse",
            "label": "BSE",
            "matchId": "def_bse"
          },
          {
            "id": "nifty",
            "label": "Nifty 50",
            "matchId": "def_nifty"
          }
        ],
        "zones": [
          {
            "id": "def_nse",
            "text": "National Stock Exchange - largest in volume"
          },
          {
            "id": "def_bse",
            "text": "Bombay Stock Exchange - oldest in Asia"
          },
          {
            "id": "def_nifty",
            "text": "Flagship index tracking top 50 NSE stocks"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each market term to reveal its meaning.",
        "cards": [
          {
            "title": "Liquidity",
            "emoji": "💧",
            "reveal": "How easily you can buy/sell a stock without affecting its price."
          },
          {
            "title": "Volume",
            "emoji": "📈",
            "reveal": "Total number of shares traded in a day. High volume means high interest."
          },
          {
            "title": "Volatility",
            "emoji": "⚡",
            "reveal": "The rate at which a stock's price swings up or down."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the index to its exchange.",
        "pairs": [
          {
            "leftId": "nifty",
            "leftText": "Nifty 50",
            "rightId": "NSE",
            "rightText": "NSE"
          },
          {
            "leftId": "sensex",
            "leftText": "Sensex",
            "rightId": "BSE",
            "rightText": "BSE"
          },
          {
            "leftId": "banknifty",
            "leftText": "Bank Nifty",
            "rightId": "NSE_B",
            "rightText": "NSE"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What does a stock index like Sensex show?",
        "options": [
          {
            "text": "The cash balance of the central bank",
            "correct": false
          },
          {
            "text": "The general price trend of a basket of top stocks",
            "correct": true
          },
          {
            "text": "The list of companies going bankrupt",
            "correct": false
          }
        ],
        "explanation": "An index tracks a representative group of stocks to show overall market direction."
      },
      {
        "type": "trading_challenge",
        "title": "The Bear Market Shock",
        "description": "The Nifty 50 has dropped 3% today due to rising crude oil prices. You own ₹20,000 of Nifty Index Funds. What is your call?",
        "choices": [
          {
            "text": "Hold and invest ₹5,000 more (Buy the Dip)",
            "outcome": "Oil prices settle. The market recovers over the next week. Your investment gains value!",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Panic sell everything to cut losses",
            "outcome": "You lock in a 3% loss (₹600) and miss the recovery. Sub-optimal choice.",
            "correct": false,
            "xp": 5
          },
          {
            "text": "Do nothing and monitor the trend",
            "outcome": "The market recovers. Your paper loss vanishes. Safe choice.",
            "correct": true,
            "xp": 15
          }
        ]
      }
    ]
  },
  {
    "id": "stock_basics_3",
    "title": "Understanding IPOs",
    "module": "Stock Market Basics",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "4 Mins",
    "badgeName": "IPO Scout",
    "badgeIcon": "🚀",
    "slides": [
      {
        "type": "story",
        "character": "Kabir",
        "avatar": "🧔",
        "text": "When a private company grows large, it wants public money to expand. An IPO (Initial Public Offering) is when a company sells shares to the public for the first time.",
        "illustration": "🚀"
      },
      {
        "type": "scenario",
        "situation": "A popular food delivery startup announces an IPO. Everyone is talking about it. You want to apply.",
        "question": "Where do you buy these new shares?",
        "options": [
          {
            "text": "On the stock exchange directly",
            "correct": false,
            "feedback": "No! IPO applications happen in the Primary Market before exchange listing."
          },
          {
            "text": "Through the Primary Market via your broker",
            "correct": true,
            "feedback": "Correct! IPO bidding occurs in the primary market before exchange listing."
          },
          {
            "text": "At the startup's corporate office",
            "correct": false,
            "feedback": "No! Broker portals facilitate all bids."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Bid for IPO shares. Bidding price ranges ₹300-₹320. Try to make profit upon listing.",
        "symbol": "ZOMATO_IPO",
        "initialPrice": 320,
        "balance": 15000,
        "targetProfit": 400,
        "events": [
          {
            "price": 320,
            "news": "IPO opens. Bidding is active."
          },
          {
            "price": 320,
            "news": "IPO is oversubscribed by 10x!"
          },
          {
            "price": 380,
            "news": "Listing Day! Shares list at a premium of 18.7%!"
          },
          {
            "price": 420,
            "news": "Post-listing rally continues due to retail demand."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the market types to their correct definitions.",
        "items": [
          {
            "id": "primary",
            "label": "Primary Market",
            "matchId": "def_primary"
          },
          {
            "id": "secondary",
            "label": "Secondary Market",
            "matchId": "def_secondary"
          }
        ],
        "zones": [
          {
            "id": "def_primary",
            "text": "Where companies issue new shares to investors (IPO)"
          },
          {
            "id": "def_secondary",
            "text": "Where investors trade existing shares with each other (NSE/BSE)"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to reveal key IPO terms.",
        "cards": [
          {
            "title": "Price Band",
            "emoji": "🏷️",
            "reveal": "The price range set by the company (e.g. ₹90-95) where investors place bids."
          },
          {
            "title": "Lot Size",
            "emoji": "📦",
            "reveal": "The minimum number of shares you must bid for (e.g. 150 shares)."
          },
          {
            "title": "Oversubscription",
            "emoji": "🔥",
            "reveal": "When demand is higher than the shares offered. Allocation happens via lottery."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the IPO term to its description.",
        "pairs": [
          {
            "leftId": "lot",
            "leftText": "Minimum Order",
            "rightId": "LOT",
            "rightText": "LOT"
          },
          {
            "leftId": "cut",
            "leftText": "Max Bid Price",
            "rightId": "CUTOFF",
            "rightText": "CUTOFF"
          },
          {
            "leftId": "pre",
            "leftText": "Listing Profit",
            "rightId": "PREMIUM",
            "rightText": "PREMIUM"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What does IPO stand for?",
        "options": [
          {
            "text": "Investment Price Option",
            "correct": false
          },
          {
            "text": "Initial Public Offering",
            "correct": true
          },
          {
            "text": "Instant Profit Opportunity",
            "correct": false
          }
        ],
        "explanation": "IPO stands for Initial Public Offering, representing the transition from private to public."
      },
      {
        "type": "trading_challenge",
        "title": "The Oversubscribed Dilemma",
        "description": "A hyped EV startup IPO is oversubscribed 50 times. You have ₹15,000. Bids close in 1 hour. What do you do?",
        "choices": [
          {
            "text": "Apply at Cut-off Price to maximize lottery chance",
            "outcome": "You get lucky and are allocated 1 lot! Listing day price jumps 30%, earning you ₹4,500 profit!",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Apply at the lower band price",
            "outcome": "Because of oversubscription, your lower-price bid is rejected. You miss out on allocation.",
            "correct": true,
            "xp": 10
          },
          {
            "text": "Avoid applying and buy on Listing Day",
            "outcome": "You buy at listing, but the stock falls 5% as early IPO investors book profits. Net loss.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "stock_basics_4",
    "title": "Dividends & Corporate Actions",
    "module": "Stock Market Basics",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "4 Mins",
    "badgeName": "Bonus Hunter",
    "badgeIcon": "🎁",
    "slides": [
      {
        "type": "story",
        "character": "Vikram",
        "avatar": "👴",
        "text": "When a company makes profits, it can reward owners in cash. This is a dividend. Mature companies like ITC and TCS regularly pay dividends directly to your bank account.",
        "illustration": "🎁"
      },
      {
        "type": "scenario",
        "situation": "TCS announces a dividend of ₹15 per share. The Ex-Dividend date is tomorrow, June 12.",
        "question": "When must you buy the stock to receive this dividend?",
        "options": [
          {
            "text": "On the Ex-Dividend date (June 12)",
            "correct": false,
            "feedback": "No! Buying on or after the Ex-Dividend date excludes you from the payout."
          },
          {
            "text": "Before the Ex-Dividend date (by June 11)",
            "correct": true,
            "feedback": "Correct! You must buy before the ex-date so the transaction settles by the record date."
          },
          {
            "text": "On the Payment date",
            "correct": false,
            "feedback": "No! Payment date is when cash is sent, way after eligibility is locked."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate collecting dividends. Hold ITC shares. Capital gains + dividends target: ₹400.",
        "symbol": "ITC",
        "initialPrice": 400,
        "balance": 20000,
        "targetProfit": 400,
        "events": [
          {
            "price": 400,
            "news": "ITC declares ₹10 dividend per share. Ex-date tomorrow."
          },
          {
            "price": 390,
            "news": "Ex-date! Price adjusts down by ₹10. Dividend recorded."
          },
          {
            "price": 405,
            "news": "Buyers demand ITC! Share price recovers."
          },
          {
            "price": 410,
            "news": "Dividend paid. Cash balance increases by ₹500!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the corporate action terms to their correct definitions.",
        "items": [
          {
            "id": "dividend",
            "label": "Dividend",
            "matchId": "def_div"
          },
          {
            "id": "split",
            "label": "Stock Split",
            "matchId": "def_split"
          },
          {
            "id": "bonus",
            "label": "Bonus Shares",
            "matchId": "def_bonus"
          }
        ],
        "zones": [
          {
            "id": "def_div",
            "text": "Cash profit distribution to shareholders"
          },
          {
            "id": "def_split",
            "text": "Subdividing high-priced shares to improve affordability"
          },
          {
            "id": "def_bonus",
            "text": "Free additional shares given to existing holders"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each date to understand the dividend timeline.",
        "cards": [
          {
            "title": "Ex-Date",
            "emoji": "📅",
            "reveal": "The date the stock starts trading without the dividend value (price drops)."
          },
          {
            "title": "Record Date",
            "emoji": "📁",
            "reveal": "The cutoff date where the company checks its official books for shareowners."
          },
          {
            "title": "Pay Date",
            "emoji": "💰",
            "reveal": "The day the cash is directly credited to your registered bank account."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the action to the mathematical effect on shares.",
        "pairs": [
          {
            "leftId": "split_2",
            "leftText": "2:1 Stock Split",
            "rightId": "SHARES_X2",
            "rightText": "SHARES_X2"
          },
          {
            "leftId": "bonus_1",
            "leftText": "1:1 Bonus",
            "rightId": "SHARES_DOUBLE",
            "rightText": "SHARES_DOUBLE"
          },
          {
            "leftId": "div_payout",
            "leftText": "Dividend",
            "rightId": "CASH_UP",
            "rightText": "CASH_UP"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What happens to a stock price on the ex-dividend date?",
        "options": [
          {
            "text": "It rises by the dividend amount",
            "correct": false
          },
          {
            "text": "It drops by approximately the dividend amount",
            "correct": true
          },
          {
            "text": "It stays exactly the same",
            "correct": false
          }
        ],
        "explanation": "Because cash leaves the company's ledger, the market value drops proportionally on the ex-date."
      },
      {
        "type": "trading_challenge",
        "title": "The Stock Split Illusion",
        "description": "You own 10 shares of a company priced at ₹2,000 each. The company announces a 2:1 stock split. What happens?",
        "choices": [
          {
            "text": "You own 20 shares worth ₹1,000 each. Total value stays ₹20,000.",
            "outcome": "Correct! Splits change share quantity and price proportionally, keeping total value unchanged.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "You own 20 shares worth ₹2,000 each. Value doubles!",
            "outcome": "No! That would be free money. Price adjusts downward to offset the split.",
            "correct": false,
            "xp": 5
          },
          {
            "text": "Your value drops because price fell to ₹1,000.",
            "outcome": "No! You have twice as many shares, so total value remains constant.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "mkt_eco_1",
    "title": "SEBI & Market Regulators",
    "module": "Market Ecosystem",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "4 Mins",
    "badgeName": "SEBI Cadet",
    "badgeIcon": "🛡️",
    "slides": [
      {
        "type": "story",
        "character": "Vikram",
        "avatar": "👴",
        "text": "Without a referee, cricket matches would be chaos. In the stock market, SEBI (Securities and Exchange Board of India) is that referee. Established in 1992, it protects retail investors.",
        "illustration": "⚖️"
      },
      {
        "type": "scenario",
        "situation": "You notice a telegram group promising guaranteed 50% monthly returns if you transfer money to a private trader.",
        "question": "Should you invest?",
        "options": [
          {
            "text": "Yes, it is highly profitable",
            "correct": false,
            "feedback": "No! SEBI prohibits unauthorized advisors promising guaranteed returns. It is likely a scam."
          },
          {
            "text": "No, check if they are SEBI registered",
            "correct": true,
            "feedback": "Correct! Always verify SEBI registration to avoid fraudulent schemes."
          },
          {
            "text": "Only if they show past profit screenshots",
            "correct": false,
            "feedback": "No! Screenshots can be easily faked. Insist on SEBI registration."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate a regulator auditing brokers. Ban fraudulent firms. Profit/Safety target: ₹1000.",
        "symbol": "SEBI_AUDIT",
        "initialPrice": 100,
        "balance": 10000,
        "targetProfit": 1000,
        "events": [
          {
            "price": 100,
            "news": "Audit starts. All broker accounts under review."
          },
          {
            "price": 150,
            "news": "Karvy Broking caught misusing client funds! Penalty issued."
          },
          {
            "price": 80,
            "news": "Unauthorized tip provider banned. Public safety increases."
          },
          {
            "price": 200,
            "news": "SEBI introduces tighter margin rules to protect retail traders."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the regulators to their respective domains.",
        "items": [
          {
            "id": "sebi",
            "label": "SEBI",
            "matchId": "def_sebi"
          },
          {
            "id": "rbi",
            "label": "RBI",
            "matchId": "def_rbi"
          },
          {
            "id": "irdai",
            "label": "IRDAI",
            "matchId": "def_irdai"
          }
        ],
        "zones": [
          {
            "id": "def_sebi",
            "text": "Regulates stock markets, mutual funds, and IPOs"
          },
          {
            "id": "def_rbi",
            "text": "Governs commercial banking, repo rates, and currency"
          },
          {
            "id": "def_irdai",
            "text": "Regulates insurance products and companies"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to explore SEBI's core goals.",
        "cards": [
          {
            "title": "Investor Protection",
            "emoji": "🛡️",
            "reveal": "Prevents unfair trade practices and provides grievance portals like SCORES."
          },
          {
            "title": "Market Development",
            "emoji": "🚀",
            "reveal": "Introduces digital reforms like Demat accounts and fast settlements (T+1)."
          },
          {
            "title": "Fair Practices",
            "emoji": "🔍",
            "reveal": "Monitors and bans insider trading and stock manipulation schemes."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the regulator to the entity it governs.",
        "pairs": [
          {
            "leftId": "sebi_e",
            "leftText": "Stock Brokers",
            "rightId": "SEBI",
            "rightText": "SEBI"
          },
          {
            "leftId": "rbi_e",
            "leftText": "HDFC Bank",
            "rightId": "RBI",
            "rightText": "RBI"
          },
          {
            "leftId": "irdai_e",
            "leftText": "LIC Insurance",
            "rightId": "IRDAI",
            "rightText": "IRDAI"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "In which year was SEBI granted statutory powers?",
        "options": [
          {
            "text": "1947",
            "correct": false
          },
          {
            "text": "1992",
            "correct": true
          },
          {
            "text": "2005",
            "correct": false
          }
        ],
        "explanation": "SEBI was established in 1988 but received formal legal powers through the SEBI Act in 1992."
      },
      {
        "type": "trading_challenge",
        "title": "The Pump and Dump Alert",
        "description": "A penny stock surges 20% daily for 5 days. A viral message says 'Buy now, big corporate announcement coming!'. What is your decision?",
        "choices": [
          {
            "text": "Avoid. This is likely a pump-and-dump scheme",
            "outcome": "Correct decision. A week later, the stock crashes back to its original price, trapping greedy buyers.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Buy shares to capture listing momentum",
            "outcome": "You buy at the peak. The promoters sell out, the price locks in a lower circuit, and you lose 80% of your capital.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Report the stock ticker to SEBI's grievance portal",
            "outcome": "Outstanding civic responsibility! You report it, saving fellow investors from getting trapped.",
            "correct": true,
            "xp": 25
          }
        ]
      }
    ]
  },
  {
    "id": "mkt_eco_2",
    "title": "Financial Intermediaries",
    "module": "Market Ecosystem",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "5 Mins",
    "badgeName": "Broker Scout",
    "badgeIcon": "🔗",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "You can't buy shares directly from NSE. You need a team of intermediaries. It's like ordering food online: Investor -> Broker -> Exchange -> Depository.",
        "illustration": "🔗"
      },
      {
        "type": "scenario",
        "situation": "You want to store your purchased shares electronically. Your friend says you must keep them in your bank savings locker.",
        "question": "Is your friend correct?",
        "options": [
          {
            "text": "Yes, paper shares go to the bank",
            "correct": false,
            "feedback": "No! Share certificates are electronic today and stored at depositories, not banks."
          },
          {
            "text": "No, they are stored in a Demat account",
            "correct": true,
            "feedback": "Correct! Depositories (CDSL/NSDL) hold shares digitally in your Demat account."
          },
          {
            "text": "Only if they are gold exchange shares",
            "correct": false,
            "feedback": "No! All stock shares are stored in Demat format."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate broker orders. Deposit funds and execute delivery trades. Profit target: ₹400.",
        "symbol": "GROWW_ORDER",
        "initialPrice": 500,
        "balance": 10000,
        "targetProfit": 400,
        "events": [
          {
            "price": 500,
            "news": "Order routed to clearing corporation."
          },
          {
            "price": 450,
            "news": "Stock drops. Buying 10 shares via limit order."
          },
          {
            "price": 520,
            "news": "Shares surge. Selling at target price."
          },
          {
            "price": 550,
            "news": "Clearing completed. Cash balance settled in T+1."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the intermediaries to their correct definitions.",
        "items": [
          {
            "id": "broker",
            "label": "Stock Broker",
            "matchId": "def_broker"
          },
          {
            "id": "depository",
            "label": "Depository",
            "matchId": "def_dep"
          },
          {
            "id": "clearing",
            "label": "Clearing Corp",
            "matchId": "def_cc"
          }
        ],
        "zones": [
          {
            "id": "def_broker",
            "text": "Registered gateway that sends your orders to the exchange"
          },
          {
            "id": "def_dep",
            "text": "Electronic vault storing your shares (CDSL/NSDL)"
          },
          {
            "id": "def_cc",
            "text": "Entity ensuring cash and shares are exchanged safely (NSCCL)"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each class of broker to understand their models.",
        "cards": [
          {
            "title": "Discount Broker",
            "emoji": "📱",
            "reveal": "Flat fee per trade (usually zero for delivery). Low cost, self-service. E.g. Zerodha, Groww."
          },
          {
            "title": "Full-Service Broker",
            "emoji": "🏢",
            "reveal": "Charges a percentage commission. Offers research tips and relationship managers. E.g. ICICI Direct."
          },
          {
            "title": "Depository Participant",
            "emoji": "🔑",
            "reveal": "Your broker acts as an agent, giving you access to the depository locker."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the intermediary to their real-world instance in India.",
        "pairs": [
          {
            "leftId": "broker",
            "leftText": "Zerodha",
            "rightId": "BROKER",
            "rightText": "BROKER"
          },
          {
            "leftId": "dep",
            "leftText": "CDSL / NSDL",
            "rightId": "DEPOSITORY",
            "rightText": "DEPOSITORY"
          },
          {
            "leftId": "cc",
            "leftText": "NSCCL",
            "rightId": "CLEARING_CORP",
            "rightText": "CLEARING_CORP"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "Where is your digital locker of shares held?",
        "options": [
          {
            "text": "On your broker's personal servers",
            "correct": false
          },
          {
            "text": "At a Depository (NSDL/CDSL) via a Demat Account",
            "correct": true
          },
          {
            "text": "In the exchange trading terminal",
            "correct": false
          }
        ],
        "explanation": "Depositories are central electronic vaults. Brokers just facilitate access to your Demat locker."
      },
      {
        "type": "trading_challenge",
        "title": "The Broker Default Scare",
        "description": "A headline reads: 'Broker Alpha faces liquidity issues and shuts down trading app'. You have ₹50,000 worth of shares with them. What is your risk?",
        "choices": [
          {
            "text": "Minimal. Your shares are safe with the depository (CDSL/NSDL)",
            "outcome": "Correct! Your shares are held in your name at CDSL/NSDL. You can transfer them to another broker.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Total loss. The broker will sell your shares to pay debts",
            "outcome": "Incorrect. Brokers cannot sell your shares without your authorization. They belong to you.",
            "correct": false,
            "xp": 5
          },
          {
            "text": "Call the police immediately to retrieve shares",
            "outcome": "Incorrect. The standard process is to contact NSDL/CDSL and link your Demat to a new broker.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "mkt_eco_3",
    "title": "Opening a Demat Account",
    "module": "Market Ecosystem",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "4 Mins",
    "badgeName": "Account Opener",
    "badgeIcon": "🔓",
    "slides": [
      {
        "type": "story",
        "character": "Rahul",
        "avatar": "🧑‍💻",
        "text": "Before you buy your first stock, you need two accounts: a Trading Account (to place buy/sell orders) and a Demat Account (to store shares). Today, they are opened together online.",
        "illustration": "🔓"
      },
      {
        "type": "scenario",
        "situation": "You want to open a Demat account. The app asks for your PAN Card and bank details.",
        "question": "Is it safe to provide this?",
        "options": [
          {
            "text": "Yes, it is a SEBI mandate for KYC",
            "correct": true,
            "feedback": "Correct! SEBI mandates Know Your Customer (KYC) details to prevent money laundering."
          },
          {
            "text": "No, they might steal your money",
            "correct": false,
            "feedback": "No! Registered brokers are regulated. KYC is mandatory."
          },
          {
            "text": "Only if you pay them in cash",
            "correct": false,
            "feedback": "No! All registrations must be digital."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate completing your KYC profile. Deposit ₹5,000. Safety target: ₹1000.",
        "symbol": "KYC_PORTAL",
        "initialPrice": 100,
        "balance": 5000,
        "targetProfit": 1000,
        "events": [
          {
            "price": 100,
            "news": "KYC details uploaded. Verification in progress."
          },
          {
            "price": 150,
            "news": "PAN verified. Bank link verified."
          },
          {
            "price": 80,
            "news": "E-sign completed via Aadhaar OTP."
          },
          {
            "price": 200,
            "news": "Demat account activated! You receive a ₹1,000 referral bonus!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the account types to their functions.",
        "items": [
          {
            "id": "trading",
            "label": "Trading Account",
            "matchId": "def_trade"
          },
          {
            "id": "demat",
            "label": "Demat Account",
            "matchId": "def_demat"
          }
        ],
        "zones": [
          {
            "id": "def_trade",
            "text": "Used to place buy/sell execution orders on the exchange"
          },
          {
            "id": "def_demat",
            "text": "Used to hold your purchased shares electronically"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each document to understand why it is required.",
        "cards": [
          {
            "title": "PAN Card",
            "emoji": "📇",
            "reveal": "Tax identification number. Tracks all investment profits for tax reporting."
          },
          {
            "title": "Bank Account",
            "emoji": "🏦",
            "reveal": "Linked to transfer funds to buy stocks or receive dividend payouts."
          },
          {
            "title": "Aadhaar",
            "emoji": "🆔",
            "reveal": "Used for instant digital identity verification (e-Sign via OTP)."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the account to its function.",
        "pairs": [
          {
            "leftId": "bank",
            "leftText": "Bank Account",
            "rightId": "CASH_SOURCE",
            "rightText": "CASH_SOURCE"
          },
          {
            "leftId": "trade",
            "leftText": "Trading Account",
            "rightId": "ORDER_GATE",
            "rightText": "ORDER_GATE"
          },
          {
            "leftId": "demat",
            "leftText": "Demat Account",
            "rightId": "SHARE_VAULT",
            "rightText": "SHARE_VAULT"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What is the purpose of KYC?",
        "options": [
          {
            "text": "To charge you account opening fees",
            "correct": false
          },
          {
            "text": "To verify your identity and prevent financial crimes",
            "correct": true
          },
          {
            "text": "To select which stocks you can buy",
            "correct": false
          }
        ],
        "explanation": "KYC (Know Your Customer) is a legal requirement to verify investor identity."
      },
      {
        "type": "trading_challenge",
        "title": "The Inactive Account",
        "description": "You opened an account but didn't buy any shares for 18 months. The broker charges a ₹300 Annual Maintenance Charge (AMC). What is your move?",
        "choices": [
          {
            "text": "Close the account if you don't plan to use it",
            "outcome": "Smart financial move. Stop paying unnecessary fees for idle accounts.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Ignore the bills; they can't force payment",
            "outcome": "Bad move. Unpaid AMC can affect your credit score and block future account openings.",
            "correct": false,
            "xp": 5
          },
          {
            "text": "Start investing to make the AMC worth it",
            "outcome": "If you have a plan, excellent! Otherwise, don't invest just because of a fee.",
            "correct": true,
            "xp": 15
          }
        ]
      }
    ]
  },
  {
    "id": "mkt_eco_4",
    "title": "Stock Market Trading Hours",
    "module": "Market Ecosystem",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "4 Mins",
    "badgeName": "Market Timer",
    "badgeIcon": "⏰",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "The stock market isn't open 24/7. In India, equity trading on NSE/BSE runs Monday to Friday, from 9:15 AM to 3:30 PM. Let's learn the sessions.",
        "illustration": "⏰"
      },
      {
        "type": "scenario",
        "situation": "It is Saturday night. You read about a major deal signed by Reliance. You try to buy its shares immediately on your app.",
        "question": "Will your trade execute?",
        "options": [
          {
            "text": "Yes, apps trade 24/7",
            "correct": false,
            "feedback": "No! The exchange is closed on weekends. Your order will be queued for Monday."
          },
          {
            "text": "No, it will be placed as an After Market Order (AMO)",
            "correct": true,
            "feedback": "Correct! Weekend orders are sent as AMOs and executed when market opens on Monday."
          },
          {
            "text": "Only if you pay a premium night-trading fee",
            "correct": false,
            "feedback": "No! Indian equity markets do not trade on weekends."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Trade during market hours. Buy in pre-open, sell in normal session. Profit target: ₹500.",
        "symbol": "MARKET_CLOCK",
        "initialPrice": 100,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 100,
            "news": "9:00 AM: Pre-open session starts. Price equilibrium calculated."
          },
          {
            "price": 105,
            "news": "9:15 AM: Normal trading starts. Volatility is high."
          },
          {
            "price": 110,
            "news": "12:00 PM: Midday trading. Volume settles."
          },
          {
            "price": 115,
            "news": "3:30 PM: Market closes. Closing price calculated."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the time slots to their correct market sessions.",
        "items": [
          {
            "id": "preopen",
            "label": "9:00 AM - 9:15 AM",
            "matchId": "def_pre"
          },
          {
            "id": "normal",
            "label": "9:15 AM - 3:30 PM",
            "matchId": "def_norm"
          },
          {
            "id": "post",
            "label": "3:40 PM - 4:00 PM",
            "matchId": "def_post"
          }
        ],
        "zones": [
          {
            "id": "def_pre",
            "text": "Pre-Open Session (Order matching and price discovery)"
          },
          {
            "id": "def_norm",
            "text": "Normal Trading Session (Continuous matching)"
          },
          {
            "id": "def_post",
            "text": "Post-Close Session (Closing price transactions)"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to reveal key trading time terms.",
        "cards": [
          {
            "title": "Pre-Open",
            "emoji": "🌅",
            "reveal": "First 15 mins. Helps settle overnight news shock before main trading starts."
          },
          {
            "title": "Normal Session",
            "emoji": "☀️",
            "reveal": "Continuous buying and selling. Price moves second-by-second."
          },
          {
            "title": "Market Holidays",
            "emoji": "📅",
            "reveal": "Exchanges are closed on Saturdays, Sundays, and national holidays."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the session to its description.",
        "pairs": [
          {
            "leftId": "pre",
            "leftText": "9:00 - 9:08 AM",
            "rightId": "ORDER_COLLECT",
            "rightText": "ORDER_COLLECT"
          },
          {
            "leftId": "match",
            "leftText": "9:08 - 9:15 AM",
            "rightId": "PRICE_DISCOVER",
            "rightText": "PRICE_DISCOVER"
          },
          {
            "leftId": "close",
            "leftText": "3:30 PM",
            "rightId": "CLOSE_BELL",
            "rightText": "CLOSE_BELL"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "At what time does normal stock trading begin in India?",
        "options": [
          {
            "text": "9:00 AM",
            "correct": false
          },
          {
            "text": "9:15 AM",
            "correct": true
          },
          {
            "text": "10:00 AM",
            "correct": false
          }
        ],
        "explanation": "Pre-open begins at 9:00 AM, but continuous normal trading starts at 9:15 AM."
      },
      {
        "type": "trading_challenge",
        "title": "The Weekend News Surprise",
        "description": "On Sunday afternoon, a major policy change positive for auto stocks is announced. You want to buy Tata Motors shares. What is your strategy?",
        "choices": [
          {
            "text": "Place an After Market Order (AMO) immediately",
            "outcome": "Your order is queued and will execute at Monday opening price. You capture the trend, but face gap-up risk.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Wait until Monday 9:20 AM to see the trend stabilize",
            "outcome": "Wise choice. You avoid initial high opening volatility, though you might buy at a slightly higher price.",
            "correct": true,
            "xp": 15
          },
          {
            "text": "Try to trade on international exchanges on Sunday",
            "outcome": "Indian domestic companies only trade on domestic exchanges during set Indian hours. You cannot trade them.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "tech_analysis_1",
    "title": "Intro to Charts",
    "module": "Technical Analysis",
    "xp": 50,
    "difficulty": "Intermediate",
    "timeEst": "5 Mins",
    "badgeName": "Chart Reader",
    "badgeIcon": "📈",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "Fundamental analysis looks at the business. Technical analysis looks at price. A chart is the visual footprint of supply and demand history.",
        "illustration": "📈"
      },
      {
        "type": "scenario",
        "situation": "You are looking at a line chart that only connects closing prices. You want to see the highest price reached during the day.",
        "question": "Can you see this on a line chart?",
        "options": [
          {
            "text": "Yes, it shows all prices",
            "correct": false,
            "feedback": "No! Line charts only show the Close price, ignoring highs and lows."
          },
          {
            "text": "No, you need a Candlestick chart",
            "correct": true,
            "feedback": "Correct! Candlesticks show Open, High, Low, and Close (OHLC) for the period."
          },
          {
            "text": "Only if you zoom in",
            "correct": false,
            "feedback": "No! Line charts filter out the highs and lows."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate monitoring a stock's volume. Spot a breakout. Profit target: ₹500.",
        "symbol": "TCS_CHART",
        "initialPrice": 3000,
        "balance": 30000,
        "targetProfit": 500,
        "events": [
          {
            "price": 3000,
            "news": "Price flat. Trading volume is low."
          },
          {
            "price": 3010,
            "news": "Slight rise. Volume remains dry."
          },
          {
            "price": 3100,
            "news": "Big breakout! Volume spikes 5x average!"
          },
          {
            "price": 3150,
            "news": "Follow-up buying. Breakout confirmed."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the chart components to their definitions.",
        "items": [
          {
            "id": "line",
            "label": "Line Chart",
            "matchId": "def_line"
          },
          {
            "id": "candle",
            "label": "Candlestick",
            "matchId": "def_candle"
          },
          {
            "id": "volume",
            "label": "Volume",
            "matchId": "def_vol"
          }
        ],
        "zones": [
          {
            "id": "def_line",
            "text": "Simple chart connecting closing prices only"
          },
          {
            "id": "def_candle",
            "text": "Displays OHLC prices via wicks and bodies"
          },
          {
            "id": "def_vol",
            "text": "Tracks the quantity of shares traded in a period"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each chart timeframe to understand its purpose.",
        "cards": [
          {
            "title": "Daily Chart",
            "emoji": "📅",
            "reveal": "Each bar represents 1 day. Best for short-term swing traders."
          },
          {
            "title": "Weekly Chart",
            "emoji": "🗓️",
            "reveal": "Each bar represents 1 week. Used to identify long-term macro trends."
          },
          {
            "title": "5-Min Chart",
            "emoji": "⏱️",
            "reveal": "Each bar represents 5 minutes. Essential for intraday day traders."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the OHLC abbreviation to its meaning.",
        "pairs": [
          {
            "leftId": "o",
            "leftText": "Open",
            "rightId": "START_PRICE",
            "rightText": "START_PRICE"
          },
          {
            "leftId": "h",
            "leftText": "High",
            "rightId": "PEAK_PRICE",
            "rightText": "PEAK_PRICE"
          },
          {
            "leftId": "c",
            "leftText": "Close",
            "rightId": "END_PRICE",
            "rightText": "END_PRICE"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "Which chart type displays the most price information per period?",
        "options": [
          {
            "text": "Line Chart",
            "correct": false
          },
          {
            "text": "Candlestick Chart",
            "correct": true
          },
          {
            "text": "Area Chart",
            "correct": false
          }
        ],
        "explanation": "Candlesticks display the open, high, low, and close, showing price battle dynamics."
      },
      {
        "type": "trading_challenge",
        "title": "The Breakout Volume Check",
        "description": "A stock price breaks above a key level, rising 3%. However, the volume chart shows the trading volume is 40% BELOW average. What do you do?",
        "choices": [
          {
            "text": "Avoid. This is likely a false breakout (no volume support)",
            "outcome": "Smart choice. Without high volume, institutional buyers are absent. The price quickly reverses back down.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Buy immediately to catch the rally",
            "outcome": "You buy, but the breakout fails due to lack of buyers. The price crashes. Net loss.",
            "correct": false,
            "xp": 5
          },
          {
            "text": "Short sell the stock immediately",
            "outcome": "A bit risky since it is rising, but logically sound. You make a small profit when it pulls back.",
            "correct": true,
            "xp": 15
          }
        ]
      }
    ]
  },
  {
    "id": "tech_analysis_2",
    "title": "Support & Resistance",
    "module": "Technical Analysis",
    "xp": 50,
    "difficulty": "Intermediate",
    "timeEst": "4 Mins",
    "badgeName": "Key Levels Finder",
    "badgeIcon": "🧱",
    "slides": [
      {
        "type": "story",
        "character": "Kabir",
        "avatar": "🧔",
        "text": "Stock prices don't move in straight lines. They bounce off levels. Support is a price floor (buying demand). Resistance is a price ceiling (selling supply).",
        "illustration": "🧱"
      },
      {
        "type": "scenario",
        "situation": "Reliance has fallen to ₹2,000 three times in the past and bounced back up. Today it is dropping toward ₹2,000 again.",
        "question": "What is this level called?",
        "options": [
          {
            "text": "Resistance level",
            "correct": false,
            "feedback": "No! Ceilings are resistance. Floors are support."
          },
          {
            "text": "Support level",
            "correct": true,
            "feedback": "Correct! A floor where buying interest historically outweighs selling pressure is Support."
          },
          {
            "text": "Breakout zone",
            "correct": false,
            "feedback": "No! Bouncing areas represent support."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Trade the range. Buy at Support (₹100), sell at Resistance (₹120). Profit target: ₹400.",
        "symbol": "BOUNCE_CO",
        "initialPrice": 110,
        "balance": 10000,
        "targetProfit": 400,
        "events": [
          {
            "price": 100,
            "news": "Price hits Support floor at ₹100. Buyers step in."
          },
          {
            "price": 112,
            "news": "Price climbing. Momentum is positive."
          },
          {
            "price": 120,
            "news": "Price hits Resistance ceiling at ₹120. Sellers active."
          },
          {
            "price": 102,
            "news": "Pullback back to support floor."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the level types to their descriptions.",
        "items": [
          {
            "id": "support",
            "label": "Support",
            "matchId": "def_supp"
          },
          {
            "id": "resistance",
            "label": "Resistance",
            "matchId": "def_res"
          }
        ],
        "zones": [
          {
            "id": "def_supp",
            "text": "A price floor where buying demand exceeds selling supply"
          },
          {
            "id": "def_res",
            "text": "A price ceiling where selling supply exceeds buying demand"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to reveal the role reversal concept.",
        "cards": [
          {
            "title": "Ceiling Breaks",
            "emoji": "🚀",
            "reveal": "When price breaks above resistance, that resistance level flips."
          },
          {
            "title": "New Floor",
            "emoji": "🧱",
            "reveal": "The broken resistance level now acts as the new support floor."
          },
          {
            "title": "Floor Breaks",
            "emoji": "📉",
            "reveal": "If price breaks below support, that level flips to become new resistance."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the level state to the trader action.",
        "pairs": [
          {
            "leftId": "at_supp",
            "leftText": "Price at Support",
            "rightId": "BUY_BUY",
            "rightText": "BUY_BUY"
          },
          {
            "leftId": "at_res",
            "leftText": "Price at Resistance",
            "rightId": "SELL_SELL",
            "rightText": "SELL_SELL"
          },
          {
            "leftId": "break",
            "leftText": "Breakout above Resistance",
            "rightId": "BUY_BREAKOUT",
            "rightText": "BUY_BREAKOUT"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What happens when a resistance level is broken?",
        "options": [
          {
            "text": "It disappears completely from charts",
            "correct": false
          },
          {
            "text": "It frequently turns into a support level",
            "correct": true
          },
          {
            "text": "It guarantees the stock will never fall again",
            "correct": false
          }
        ],
        "explanation": "Role Reversal: Broken resistance becomes new support; broken support becomes new resistance."
      },
      {
        "type": "trading_challenge",
        "title": "The Support Breakdown",
        "description": "A stock you own has fallen below its key support of ₹500, trading at ₹492 on high volume. What is your move?",
        "choices": [
          {
            "text": "Exit the trade immediately to cut losses",
            "outcome": "Correct risk management. A breakdown on high volume signals institutional selling. The price drops further to ₹440.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Buy more shares to average your entry cost",
            "outcome": "Dangerous move ('catching a falling knife'). The breakdown continues, and your losses double.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Hold and hope it recovers",
            "outcome": "Emotional decision. Hope is not a strategy. The stock price slides further.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "tech_analysis_3",
    "title": "Trendlines & Channels",
    "module": "Technical Analysis",
    "xp": 50,
    "difficulty": "Intermediate",
    "timeEst": "4 Mins",
    "badgeName": "Trend Follower",
    "badgeIcon": "📈",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "The trend is your friend. Markets move in trends: Uptrends (higher highs and higher lows) and Downtrends (lower highs and lower lows). Let's trace diagonal lines.",
        "illustration": "📈"
      },
      {
        "type": "scenario",
        "situation": "A stock price makes a peak of ₹100, falls to ₹90, then rises to a peak of ₹110, then falls to ₹95.",
        "question": "What market structure is this?",
        "options": [
          {
            "text": "Downtrend",
            "correct": false,
            "feedback": "No! Peaks and troughs are rising."
          },
          {
            "text": "Uptrend",
            "correct": true,
            "feedback": "Correct! Rising peaks (Higher Highs) and troughs (Higher Lows) define an Uptrend."
          },
          {
            "text": "Sideways range",
            "correct": false,
            "feedback": "No! The price is steadily climbing."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Buy on the trendline support in an uptrend. Sell near the channel peak. Profit target: ₹400.",
        "symbol": "TREND_LINE",
        "initialPrice": 100,
        "balance": 10000,
        "targetProfit": 400,
        "events": [
          {
            "price": 100,
            "news": "Stock in clear uptrend. Touches diagonal trendline support."
          },
          {
            "price": 115,
            "news": "Price rallies along the channel."
          },
          {
            "price": 130,
            "news": "Hits upper channel resistance. Time to book profit."
          },
          {
            "price": 120,
            "news": "Pullback back to trendline support."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the trend terms to their definitions.",
        "items": [
          {
            "id": "uptrend",
            "label": "Uptrend",
            "matchId": "def_up"
          },
          {
            "id": "downtrend",
            "label": "Downtrend",
            "matchId": "def_down"
          },
          {
            "id": "sideways",
            "label": "Sideways",
            "matchId": "def_side"
          }
        ],
        "zones": [
          {
            "id": "def_up",
            "text": "Rising structure of Higher Highs and Higher Lows"
          },
          {
            "id": "def_down",
            "text": "Falling structure of Lower Highs and Lower Lows"
          },
          {
            "id": "def_side",
            "text": "Flat range bounded between horizontal support and resistance"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each item to learn how to draw trendlines.",
        "cards": [
          {
            "title": "Uptrend Line",
            "emoji": "📈",
            "reveal": "Drawn by connecting at least two major swing lows. Acts as support."
          },
          {
            "title": "Downtrend Line",
            "emoji": "📉",
            "reveal": "Drawn by connecting at least two major swing highs. Acts as resistance."
          },
          {
            "title": "Validity Check",
            "emoji": "🔍",
            "reveal": "A trendline is considered stronger when price tests and bounces off it 3+ times."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the trend direction to its trendline draw points.",
        "pairs": [
          {
            "leftId": "up",
            "leftText": "Uptrend Support",
            "rightId": "CONNECT_LOWS",
            "rightText": "CONNECT_LOWS"
          },
          {
            "leftId": "down",
            "leftText": "Downtrend Resistance",
            "rightId": "CONNECT_HIGHS",
            "rightText": "CONNECT_HIGHS"
          },
          {
            "leftId": "break",
            "leftText": "Trendline Break",
            "rightId": "TREND_REVERSAL",
            "rightText": "TREND_REVERSAL"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "How many points are required to draw a valid trendline?",
        "options": [
          {
            "text": "At least two swing points",
            "correct": true
          },
          {
            "text": "Only one extreme point",
            "correct": false
          },
          {
            "text": "At least ten price close points",
            "correct": false
          }
        ],
        "explanation": "Two points define a line, though a third test confirms its market strength."
      },
      {
        "type": "trading_challenge",
        "title": "The Trendline Breakout",
        "description": "A stock in a long downtrend breaks above its descending trendline on high volume. What does this suggest?",
        "choices": [
          {
            "text": "A potential bullish trend reversal. Consider buying.",
            "outcome": "Correct! Breaking a downtrend line on high volume signals that buyers are taking control. The price begins a new uptrend.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "The downtrend is accelerating. Short sell.",
            "outcome": "Incorrect. Breaking above resistance suggests the downtrend is ending, not accelerating.",
            "correct": false,
            "xp": 5
          },
          {
            "text": "Ignore. Trendlines only work for sideways ranges.",
            "outcome": "Incorrect. Trendlines are key tools for identifying trend changes.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "tech_analysis_4",
    "title": "Moving Averages",
    "module": "Technical Analysis",
    "xp": 50,
    "difficulty": "Intermediate",
    "timeEst": "4 Mins",
    "badgeName": "Average Specialist",
    "badgeIcon": "〰️",
    "slides": [
      {
        "type": "story",
        "character": "Vikram",
        "avatar": "👴",
        "text": "Stock prices swing wildly daily, creating noise. A Moving Average (MA) smooths this price action out by calculating a running average price.",
        "illustration": "〰️"
      },
      {
        "type": "scenario",
        "situation": "You are looking at a 50-day Simple Moving Average (SMA). The current stock price has just crossed above this average line.",
        "question": "What signal does this crossover generate?",
        "options": [
          {
            "text": "Bearish (sell) signal",
            "correct": false,
            "feedback": "No! Crossing above suggests rising momentum."
          },
          {
            "text": "Bullish (buy) signal",
            "correct": true,
            "feedback": "Correct! Price crossing above a moving average suggests bullish momentum is building."
          },
          {
            "text": "No signal; averages are only historical",
            "correct": false,
            "feedback": "No! Crossovers are key technical triggers."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Buy when short-term MA crosses above long-term MA (Golden Cross). Target profit: ₹500.",
        "symbol": "CROSS_TECH",
        "initialPrice": 150,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 150,
            "news": "Averages flat. Price consolidation."
          },
          {
            "price": 162,
            "news": "Bullish momentum! Short-term 50 EMA crosses above 200 EMA!"
          },
          {
            "price": 175,
            "news": "Crossover verified. Institutional buyers step in."
          },
          {
            "price": 185,
            "news": "Rally continues. Close position for profit."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the MA types to their definitions.",
        "items": [
          {
            "id": "sma",
            "label": "SMA",
            "matchId": "def_sma"
          },
          {
            "id": "ema",
            "label": "EMA",
            "matchId": "def_ema"
          }
        ],
        "zones": [
          {
            "id": "def_sma",
            "text": "Weighs all days in the period equally (Simple)"
          },
          {
            "id": "def_ema",
            "text": "Weighs recent prices heavier, reacting faster (Exponential)"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each crossover type to learn its market name.",
        "cards": [
          {
            "title": "Golden Cross",
            "emoji": "🟡",
            "reveal": "Short-term MA (e.g. 50-day) crosses above long-term MA (200-day). Strong buy signal."
          },
          {
            "title": "Death Cross",
            "emoji": "💀",
            "reveal": "Short-term MA crosses below long-term MA. Strong sell / crash signal."
          },
          {
            "title": "Support MA",
            "emoji": "🛡️",
            "reveal": "Major MAs (like 50 or 200 SMA) often act as dynamic support levels where price bounces."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the MA signal to the market interpretation.",
        "pairs": [
          {
            "leftId": "gold",
            "leftText": "Golden Cross",
            "rightId": "BULLISH_RUN",
            "rightText": "BULLISH_RUN"
          },
          {
            "leftId": "death",
            "leftText": "Death Cross",
            "rightId": "BEARISH_CRASH",
            "rightText": "BEARISH_CRASH"
          },
          {
            "leftId": "bounce",
            "leftText": "Price at 200 SMA",
            "rightId": "DYNAMIC_SUPPORT",
            "rightText": "DYNAMIC_SUPPORT"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "Why does the EMA react faster to price changes than the SMA?",
        "options": [
          {
            "text": "It uses complex derivatives math",
            "correct": false
          },
          {
            "text": "It places greater weight on recent price data",
            "correct": true
          },
          {
            "text": "It ignores weekends and holidays",
            "correct": false
          }
        ],
        "explanation": "EMA places higher mathematical weight on current days, making it more responsive."
      },
      {
        "type": "trading_challenge",
        "title": "The Death Cross Alert",
        "description": "You own ₹25,000 worth of shares in a banking stock. The 50 SMA has just crossed below the 200 SMA (Death Cross) on the daily chart. What is your move?",
        "choices": [
          {
            "text": "Sell position or hedge. Major downtrend is likely.",
            "outcome": "Correct! The Death Cross is a reliable macro trend reversal signal. The stock falls 15% over the next month.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Buy more. Average down now.",
            "outcome": "Poor choice. You averaged down right into a major bearish wave, amplifying your capital loss.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Ignore. Crossovers are lagging indicators.",
            "outcome": "While they lag, ignoring major crossovers leads to holding through deep drawdowns.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "candlesticks_1",
    "title": "Reading a Single Candle",
    "module": "Candlestick Patterns",
    "xp": 50,
    "difficulty": "Intermediate",
    "timeEst": "5 Mins",
    "badgeName": "Candle Reader",
    "badgeIcon": "🕯️",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "A single candlestick tells a story of a battle between bulls (buyers) and bears (sellers). The body is the open-close range. The wicks (shadows) are the extremes.",
        "illustration": "🕯️"
      },
      {
        "type": "scenario",
        "situation": "You observe a candlestick with a very tiny body and long wicks on both the top and bottom.",
        "question": "What does this candle represent?",
        "options": [
          {
            "text": "Aggressive buyers dominated",
            "correct": false,
            "feedback": "No! Equal wicks and a small body show balance, not dominance."
          },
          {
            "text": "Market indecision (Doji)",
            "correct": true,
            "feedback": "Correct! High indecision where opening and closing prices are almost equal is a Doji."
          },
          {
            "text": "Aggressive sellers dominated",
            "correct": false,
            "feedback": "No! Sellers pushed low but buyers pushed back, ending in a draw."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Spot a Hammer candle at support (long lower wick). Buy the reversal. Target profit: ₹500.",
        "symbol": "HAMMER_CO",
        "initialPrice": 100,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 100,
            "news": "Stock in downtrend. Selling pressure is heavy."
          },
          {
            "price": 92,
            "news": "Sellers push low, but price shoots back up, leaving a long lower wick (Hammer)!"
          },
          {
            "price": 105,
            "news": "Follow-up green candle confirms the reversal!"
          },
          {
            "price": 112,
            "news": "Rally continues. Exit trade for profit."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the candle anatomy terms to their correct parts.",
        "items": [
          {
            "id": "body",
            "label": "Real Body",
            "matchId": "def_body"
          },
          {
            "id": "upper",
            "label": "Upper Wick",
            "matchId": "def_up"
          },
          {
            "id": "lower",
            "label": "Lower Wick",
            "matchId": "def_low"
          }
        ],
        "zones": [
          {
            "id": "def_body",
            "text": "The rectangular area between the opening and closing price"
          },
          {
            "id": "def_up",
            "text": "The thin line showing the highest price boundary of the session"
          },
          {
            "id": "def_low",
            "text": "The thin line showing the lowest price boundary of the session"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each candlestick type to learn its psychology.",
        "cards": [
          {
            "title": "Bullish Green",
            "emoji": "🟢",
            "reveal": "Close is higher than Open. Buyers won the session."
          },
          {
            "title": "Bearish Red",
            "emoji": "🔴",
            "reveal": "Close is lower than Open. Sellers won the session."
          },
          {
            "title": "Hammer",
            "emoji": "🔨",
            "reveal": "Small upper body, long lower shadow. Indicates rejection of lower prices by buyers."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the candle structure to its market psychology.",
        "pairs": [
          {
            "leftId": "long_low",
            "leftText": "Long Lower Wick",
            "rightId": "BUY_REJECTION",
            "rightText": "BUY_REJECTION"
          },
          {
            "leftId": "long_up",
            "leftText": "Long Upper Wick",
            "rightId": "SELL_REJECTION",
            "rightText": "SELL_REJECTION"
          },
          {
            "leftId": "doji",
            "leftText": "Tiny Body + Equal Wicks",
            "rightId": "INDECISION",
            "rightText": "INDECISION"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What does the wick of a candlestick represent?",
        "options": [
          {
            "text": "The volume traded in that session",
            "correct": false
          },
          {
            "text": "The highest and lowest prices reached",
            "correct": true
          },
          {
            "text": "The average price of the session",
            "correct": false
          }
        ],
        "explanation": "Wicks (shadows) represent the high-low extremes reached during that timeframe."
      },
      {
        "type": "trading_challenge",
        "title": "The Shooting Star at Peak",
        "description": "A stock you own has rallied 20% in 3 days. Today, it opens high but closes near its low, forming a Shooting Star (long upper wick). What do you do?",
        "choices": [
          {
            "text": "Sell position. Rejection of highs suggests fatigue.",
            "outcome": "Correct! A Shooting Star at a peak signals buying exhaustion and impending pullback. The price drops 8% next day.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Buy more because it tested new highs",
            "outcome": "Poor choice. The long upper wick means the highs were rejected by sellers. The price falls.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Hold and ignore. Single candles don't matter.",
            "outcome": "Incorrect. Single candles at trend extremes are highly reliable rejection signals.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "candlesticks_2",
    "title": "Bullish Reversal Patterns",
    "module": "Candlestick Patterns",
    "xp": 50,
    "difficulty": "Intermediate",
    "timeEst": "4 Mins",
    "badgeName": "Bull Reverser",
    "badgeIcon": "🐂",
    "slides": [
      {
        "type": "story",
        "character": "Kabir",
        "avatar": "🧔",
        "text": "Single candles are good, but combinations are stronger. Bullish reversal patterns consist of 2 or 3 candles signaling that a downtrend is exhausting.",
        "illustration": "🐂"
      },
      {
        "type": "scenario",
        "situation": "You see a small red candle followed by a giant green candle that completely 'swallows' the body of the red candle.",
        "question": "What is this pattern called?",
        "options": [
          {
            "text": "Morning Star",
            "correct": false,
            "feedback": "No! Morning Star is a 3-candle pattern."
          },
          {
            "text": "Bullish Engulfing",
            "correct": true,
            "feedback": "Correct! A large green body swallowing the previous red body is Bullish Engulfing."
          },
          {
            "text": "Bearish Engulfing",
            "correct": false,
            "feedback": "No! Green swallowing red is bullish, not bearish."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Spot a Bullish Engulfing pattern. Buy the reversal breakout. Target profit: ₹600.",
        "symbol": "ENGULF_CO",
        "initialPrice": 200,
        "balance": 10000,
        "targetProfit": 600,
        "events": [
          {
            "price": 200,
            "news": "Price declining. Small red candle forms."
          },
          {
            "price": 195,
            "news": "Bears push down, but huge buying volume swallows the previous body (Bullish Engulfing)!"
          },
          {
            "price": 212,
            "news": "Buyers follow up. Reversal confirmed."
          },
          {
            "price": 220,
            "news": "Profit target met. Exit trade."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the patterns to their correct description.",
        "items": [
          {
            "id": "engulf",
            "label": "Bullish Engulfing",
            "matchId": "def_eng"
          },
          {
            "id": "morning",
            "label": "Morning Star",
            "matchId": "def_morn"
          }
        ],
        "zones": [
          {
            "id": "def_eng",
            "text": "A 2-candle pattern: Green body completely covers previous red body"
          },
          {
            "id": "def_morn",
            "text": "A 3-candle pattern: Red candle, small star, followed by strong green candle"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to reveal pattern success factors.",
        "cards": [
          {
            "title": "Location is Key",
            "emoji": "📍",
            "reveal": "Reversal patterns are only valid at the bottom of a downtrend or at support."
          },
          {
            "title": "Volume Check",
            "emoji": "📊",
            "reveal": "The engulfing or breakout candle should have above-average trading volume."
          },
          {
            "title": "Confirmation",
            "emoji": "✓",
            "reveal": "Wait for the next candle to close above the pattern high before entering."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the pattern to the number of candles it contains.",
        "pairs": [
          {
            "leftId": "hammer",
            "leftText": "Hammer",
            "rightId": "ONE_CANDLE",
            "rightText": "ONE_CANDLE"
          },
          {
            "leftId": "engulf",
            "leftText": "Bullish Engulfing",
            "rightId": "TWO_CANDLES",
            "rightText": "TWO_CANDLES"
          },
          {
            "leftId": "star",
            "leftText": "Morning Star",
            "rightId": "THREE_CANDLES",
            "rightText": "THREE_CANDLES"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "Where should a Morning Star pattern appear to be valid?",
        "options": [
          {
            "text": "At the peak of an uptrend",
            "correct": false
          },
          {
            "text": "At the bottom of a downtrend",
            "correct": true
          },
          {
            "text": "Anywhere in a sideways market",
            "correct": false
          }
        ],
        "explanation": "Morning Star is a bullish bottom reversal pattern, signifying the end of a downtrend."
      },
      {
        "type": "trading_challenge",
        "title": "The Bottom Reversal Entry",
        "description": "A stock has fallen 15%. At key support, a Bullish Engulfing pattern forms with 2x average volume. However, the global market is flat. What do you do?",
        "choices": [
          {
            "text": "Buy shares. High-volume engulfing at support is a strong signal.",
            "outcome": "Correct! The local pattern dynamics override flat global cues. The stock reverses and gains 7%.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Wait for global markets to turn positive first",
            "outcome": "You miss the optimal entry. By the time you buy, the stock has already run up 5%.",
            "correct": true,
            "xp": 10
          },
          {
            "text": "Short sell because of the long downtrend",
            "outcome": "Poor choice. Shorting at support after a high-volume bullish reversal leads to instant losses.",
            "correct": false,
            "xp": 0
          }
        ]
      }
    ]
  },
  {
    "id": "candlesticks_3",
    "title": "Bearish Reversal Patterns",
    "module": "Candlestick Patterns",
    "xp": 50,
    "difficulty": "Intermediate",
    "timeEst": "4 Mins",
    "badgeName": "Bear Deflector",
    "badgeIcon": "🐻",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "What goes up must come down. Bearish reversal patterns signal that buyers are exhausted at peaks, and sellers are taking control.",
        "illustration": "🐻"
      },
      {
        "type": "scenario",
        "situation": "After a long rally, a large green candle is followed by a giant red candle that completely swallows the green candle's body.",
        "question": "What is this pattern?",
        "options": [
          {
            "text": "Bullish Engulfing",
            "correct": false,
            "feedback": "No! Bullish is green swallowing red."
          },
          {
            "text": "Bearish Engulfing",
            "correct": true,
            "feedback": "Correct! A large red body swallowing the previous green body is Bearish Engulfing."
          },
          {
            "text": "Evening Star",
            "correct": false,
            "feedback": "No! Evening Star is a 3-candle pattern."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Spot a Bearish Engulfing pattern. Short sell / sell long positions. Target profit: ₹500.",
        "symbol": "BEAR_WAVE",
        "initialPrice": 500,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 500,
            "news": "Price peaks. Large green candle forms."
          },
          {
            "price": 495,
            "news": "Giant red candle swallows the green body (Bearish Engulfing)!"
          },
          {
            "price": 470,
            "news": "Sellers push hard. Reversal begins."
          },
          {
            "price": 450,
            "news": "Price slides. Book profit on short position."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the bearish patterns to their correct descriptions.",
        "items": [
          {
            "id": "bear_engulf",
            "label": "Bearish Engulfing",
            "matchId": "def_b_eng"
          },
          {
            "id": "evening_star",
            "label": "Evening Star",
            "matchId": "def_e_star"
          }
        ],
        "zones": [
          {
            "id": "def_b_eng",
            "text": "Red body completely swallows the previous green body at peak"
          },
          {
            "id": "def_e_star",
            "text": "3-candle peak pattern: green, small star body, followed by strong red candle"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each pattern to understand its visual clue.",
        "cards": [
          {
            "title": "Evening Star",
            "emoji": "🌇",
            "reveal": "A 3-candle pattern signaling the 'sun is setting' on the uptrend."
          },
          {
            "title": "Shooting Star",
            "emoji": "🌠",
            "reveal": "Long upper wick showing buyers tried to push high but were beaten back."
          },
          {
            "title": "Hanging Man",
            "emoji": "👤",
            "reveal": "Looks like a hammer but forms at peaks, signaling vulnerability."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the pattern to its bullish counterpart.",
        "pairs": [
          {
            "leftId": "b_eng",
            "leftText": "Bearish Engulfing",
            "rightId": "BULLISH_ENGULFING",
            "rightText": "BULLISH_ENGULFING"
          },
          {
            "leftId": "e_star",
            "leftText": "Evening Star",
            "rightId": "MORNING_STAR",
            "rightText": "MORNING_STAR"
          },
          {
            "leftId": "s_star",
            "leftText": "Shooting Star",
            "rightId": "HAMMER",
            "rightText": "HAMMER"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What does an Evening Star pattern at a peak suggest?",
        "options": [
          {
            "text": "Bulls are stronger than ever",
            "correct": false
          },
          {
            "text": "Bears have taken control, ending the uptrend",
            "correct": true
          },
          {
            "text": "The market is entering a holiday session",
            "correct": false
          }
        ],
        "explanation": "Evening Star marks trend fatigue and bearish takeover at peaks."
      },
      {
        "type": "trading_challenge",
        "title": "The Peak Reversal Dilemma",
        "description": "You have a 25% profit on a stock. Today it forms a massive Bearish Engulfing pattern at key resistance on 3x average volume. What is your move?",
        "choices": [
          {
            "text": "Sell immediately and lock in your 25% profit",
            "outcome": "Excellent trade. The stock plunges 12% in the next two sessions, erasing most of the gains for those who held.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Hold and ignore; it is just a temporary pullback",
            "outcome": "Incorrect. High-volume engulfing at resistance is a strong exit signal. You lose half your profits.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Buy more to double down on the company",
            "outcome": "Terrible move. Buying at a major bearish reversal level leads to steep losses.",
            "correct": false,
            "xp": 0
          }
        ]
      }
    ]
  },
  {
    "id": "risk_mgmt_1",
    "title": "Position Sizing",
    "module": "Risk Management",
    "xp": 50,
    "difficulty": "Advanced",
    "timeEst": "5 Mins",
    "badgeName": "Capital Shield",
    "badgeIcon": "🛡️",
    "slides": [
      {
        "type": "story",
        "character": "Vikram",
        "avatar": "👴",
        "text": "The golden rule of trading: Never risk more than 1% to 2% of your total capital on a single trade. This is position sizing.",
        "illustration": "🛡️"
      },
      {
        "type": "scenario",
        "situation": "You have a trading account of ₹1,00,000. You want to buy a stock where your stop loss is ₹10 away.",
        "question": "If you apply the 1% risk rule, what is the maximum money you can lose on this trade?",
        "options": [
          {
            "text": "₹10,000",
            "correct": false,
            "feedback": "No! 1% of ₹1,00,000 is ₹1,000, not ₹10,000."
          },
          {
            "text": "₹1,000",
            "correct": true,
            "feedback": "Correct! Risks are capped at 1% of total capital (₹1,000) on any single trade."
          },
          {
            "text": "₹100",
            "correct": false,
            "feedback": "No! That is 0.1% risk."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Calculate shares to buy. Capital: ₹1,00,000. Risk: 1% (₹1,000). Stop Loss: ₹20. Buy size = ₹1000 / ₹20 = 50 shares. Profit target: ₹500.",
        "symbol": "SIZE_CO",
        "initialPrice": 500,
        "balance": 100000,
        "targetProfit": 500,
        "events": [
          {
            "price": 500,
            "news": "Position size: 50 shares purchased. Risk is capped at ₹1,000."
          },
          {
            "price": 480,
            "news": "Price drops to stop loss. Position closed. You lose exactly ₹1,000."
          },
          {
            "price": 520,
            "news": "Alternative run: Stock rallies to ₹520! You make ₹1,000 profit!"
          },
          {
            "price": 530,
            "news": "Target met."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the elements to complete the position sizing formula.",
        "items": [
          {
            "id": "risk_cap",
            "label": "Rupee Risk Capital",
            "matchId": "num"
          },
          {
            "id": "sl_dist",
            "label": "Stop Loss Distance",
            "matchId": "den"
          }
        ],
        "zones": [
          {
            "id": "num",
            "text": "Numerator: Total capital x Risk percentage (e.g. ₹1,000)"
          },
          {
            "id": "den",
            "text": "Denominator: Distance between entry and stop loss (e.g. ₹20)"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to understand position size variables.",
        "cards": [
          {
            "title": "Risk Capital",
            "emoji": "💰",
            "reveal": "The maximum cash you allow yourself to lose if the trade fails (usually 1%)."
          },
          {
            "title": "SL Distance",
            "emoji": "📏",
            "reveal": "Difference between entry price and stop loss price (e.g. ₹500 - ₹480 = ₹20)."
          },
          {
            "title": "Share Qty",
            "emoji": "📦",
            "reveal": "Shares to buy = Risk Capital / SL Distance. Limits loss automatically."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the account capital to its 1% risk limit.",
        "pairs": [
          {
            "leftId": "cap_10k",
            "leftText": "₹10,000 Capital",
            "rightId": "RISK_100",
            "rightText": "RISK_100"
          },
          {
            "leftId": "cap_1l",
            "leftText": "₹1,00,000 Capital",
            "rightId": "RISK_1000",
            "rightText": "RISK_1000"
          },
          {
            "leftId": "cap_5l",
            "leftText": "₹5,00,000 Capital",
            "rightId": "RISK_5000",
            "rightText": "RISK_5000"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "If your capital is ₹50,000 and you risk 1%, what is your maximum risk per trade?",
        "options": [
          {
            "text": "₹500",
            "correct": true
          },
          {
            "text": "₹5,000",
            "correct": false
          },
          {
            "text": "₹50",
            "correct": false
          }
        ],
        "explanation": "1% of ₹50,000 is ₹500. This is the maximum loss you allow."
      },
      {
        "type": "trading_challenge",
        "title": "The All-In Temptation",
        "description": "You have ₹1,00,000. A hot stock tip suggests a biotech firm will triple in value. You want to buy shares.",
        "choices": [
          {
            "text": "Apply 1% risk rule. Purchase only the calculated amount of shares.",
            "outcome": "Smart. The biotech drug fails clinical trials and the stock drops 50%. You lose only ₹1,000 (1%). Capital preserved.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Go All-In (invest all ₹1,00,000)",
            "outcome": "Disaster. The stock drops 50%, wiping out ₹50,000 of your capital in one day. Emotional breakdown.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Invest ₹20,000 (20% of your account)",
            "outcome": "Risky. A 50% drop wipes out ₹10,000 (10% of account). Destroys your monthly performance.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "risk_mgmt_2",
    "title": "Risk-to-Reward Ratios",
    "module": "Risk Management",
    "xp": 50,
    "difficulty": "Advanced",
    "timeEst": "4 Mins",
    "badgeName": "Ratio Planner",
    "badgeIcon": "⚖️",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "You don't need to win every trade to be highly profitable. If you risk ₹1 to make ₹3 (1:3 ratio), you can lose 60% of your trades and still make money.",
        "illustration": "⚖️"
      },
      {
        "type": "scenario",
        "situation": "You enter a trade at ₹100. You place a Stop Loss at ₹90 (Risk: ₹10) and a Target at ₹130 (Reward: ₹30).",
        "question": "What is your Risk-to-Reward (R:R) ratio?",
        "options": [
          {
            "text": "1:2 R:R",
            "correct": false,
            "feedback": "No! Reward is ₹30, which is three times the risk."
          },
          {
            "text": "1:3 R:R",
            "correct": true,
            "feedback": "Correct! Risk is ₹10 and Reward is ₹30, which equals a 1:3 ratio."
          },
          {
            "text": "1:1 R:R",
            "correct": false,
            "feedback": "No! Risk and reward are not equal here."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate a series of 5 trades with a 1:3 R:R. Lose 3 trades, win 2. Profit target: ₹1000.",
        "symbol": "RR_MATH",
        "initialPrice": 100,
        "balance": 10000,
        "targetProfit": 1000,
        "events": [
          {
            "price": 100,
            "news": "Trade 1: Lose. Loss: -₹500. Balance: ₹9,500."
          },
          {
            "price": 100,
            "news": "Trade 2: Lose. Loss: -₹500. Balance: ₹9,000."
          },
          {
            "price": 100,
            "news": "Trade 3: Win! Gain: +₹1,500. Balance: ₹10,500."
          },
          {
            "price": 100,
            "news": "Trade 4: Win! Gain: +₹1,500. Balance: ₹12,000! Net profit: ₹2,000!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the ratio tags to their win-rate profitability thresholds.",
        "items": [
          {
            "id": "rr_1_1",
            "label": "1:1 Ratio",
            "matchId": "win_50"
          },
          {
            "id": "rr_1_2",
            "label": "1:2 Ratio",
            "matchId": "win_33"
          },
          {
            "id": "rr_1_3",
            "label": "1:3 Ratio",
            "matchId": "win_25"
          }
        ],
        "zones": [
          {
            "id": "win_50",
            "text": "Requires a >50% win rate to be profitable"
          },
          {
            "id": "win_33",
            "text": "Requires a >33% win rate to be profitable"
          },
          {
            "id": "win_25",
            "text": "Requires a >25% win rate to be profitable"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each component of the planning sheet.",
        "cards": [
          {
            "title": "Risk (Stop Loss)",
            "emoji": "🛑",
            "reveal": "Maximum loss allowed. The distance from entry to stop loss order."
          },
          {
            "title": "Reward (Target)",
            "emoji": "🎯",
            "reveal": "Expected gain. The distance from entry to take-profit order."
          },
          {
            "title": "The Math",
            "emoji": "🧮",
            "reveal": "R:R = (Target Price - Entry) / (Entry - Stop Loss). Keep it above 1:2."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the trade setup to its R:R ratio.",
        "pairs": [
          {
            "leftId": "risk5_rew10",
            "leftText": "Risk ₹5, Reward ₹10",
            "rightId": "1:2",
            "rightText": "1:2"
          },
          {
            "leftId": "risk5_rew15",
            "leftText": "Risk ₹5, Reward ₹15",
            "rightId": "1:3",
            "rightText": "1:3"
          },
          {
            "leftId": "risk10_rew10",
            "leftText": "Risk ₹10, Reward ₹10",
            "rightId": "1:1",
            "rightText": "1:1"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "If you win 4 out of 10 trades using a 1:3 R:R, are you profitable?",
        "options": [
          {
            "text": "No, you lost most trades",
            "correct": false
          },
          {
            "text": "Yes, you are highly profitable",
            "correct": true
          },
          {
            "text": "You just broke even",
            "correct": false
          }
        ],
        "explanation": "Losses: 6 x ₹1 = -₹6. Wins: 4 x ₹3 = +₹12. Net: +₹6 profit."
      },
      {
        "type": "trading_challenge",
        "title": "The Low R:R Trap",
        "description": "You see a trade setup with a 70% win probability, but the reward is only ₹500 while the risk is ₹1,500 (3:1 inverse R:R). What do you do?",
        "choices": [
          {
            "text": "Reject. Inverse R:R can wipe out multiple wins in one loss.",
            "outcome": "Correct. A single loss wipes out 3 wins. Over time, high win-rate with poor R:R is unprofitable.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Take the trade since win probability is high",
            "outcome": "You take it, win twice (₹1,000), but the third trade hits stop loss (-₹1,500). Net loss ₹500.",
            "correct": false,
            "xp": 5
          },
          {
            "text": "Take the trade but double your capital size",
            "outcome": "Extremely risky. Amplifies the drawdown when it fails.",
            "correct": false,
            "xp": 0
          }
        ]
      }
    ]
  },
  {
    "id": "risk_mgmt_3",
    "title": "Stop Loss Orders",
    "module": "Risk Management",
    "xp": 50,
    "difficulty": "Advanced",
    "timeEst": "4 Mins",
    "badgeName": "Stop Guardian",
    "badgeIcon": "🛑",
    "slides": [
      {
        "type": "story",
        "character": "Vikram",
        "avatar": "👴",
        "text": "Hoping a losing trade will turn around is the fastest way to blow up an account. A Stop Loss is a system instruction that exits your trade automatically when it hits a set limit.",
        "illustration": "🛑"
      },
      {
        "type": "scenario",
        "situation": "You buy a stock at ₹250. You plan to set a stop loss at ₹240, but decide to use a 'mental stop loss' to avoid brokerage execution fees.",
        "question": "What is the danger of a mental stop loss?",
        "options": [
          {
            "text": "The broker will sue you",
            "correct": false,
            "feedback": "No! Brokers do not care about mental stops."
          },
          {
            "text": "Emotion will stop you from executing it when price hits ₹240",
            "correct": true,
            "feedback": "Correct! Hope and denial make traders hold losers, leading to massive drawdowns."
          },
          {
            "text": "The stock exchange will freeze your account",
            "correct": false,
            "feedback": "No! The exchange has no track of mental stops."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Test stop loss safety. Stock crashes. Close via stop loss. Target safety: ₹1000.",
        "symbol": "CRASH_TEST",
        "initialPrice": 500,
        "balance": 10000,
        "targetProfit": 1000,
        "events": [
          {
            "price": 500,
            "news": "Shares purchased at ₹500. Stop loss active at ₹480."
          },
          {
            "price": 485,
            "news": "Earnings miss! Panic selling starts."
          },
          {
            "price": 480,
            "news": "Stop loss triggered! Shares sold automatically. Loss capped."
          },
          {
            "price": 400,
            "news": "Stock continues crashing to ₹400! You saved ₹8,000!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the stop loss types to their descriptions.",
        "items": [
          {
            "id": "hard_sl",
            "label": "System Stop Loss",
            "matchId": "def_hard"
          },
          {
            "id": "trail_sl",
            "label": "Trailing Stop",
            "matchId": "def_trail"
          }
        ],
        "zones": [
          {
            "id": "def_hard",
            "text": "A pending sell order triggered automatically at a set price"
          },
          {
            "id": "def_trail",
            "text": "A stop loss that automatically adjusts upward as the price climbs"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to learn how stop orders work in terminals.",
        "cards": [
          {
            "title": "Trigger Price",
            "emoji": "🔫",
            "reveal": "The threshold price that activates your stop order in the exchange system."
          },
          {
            "title": "SL-Market",
            "emoji": "⚡",
            "reveal": "Triggers a market order to sell instantly when the threshold is hit."
          },
          {
            "title": "SL-Limit",
            "emoji": "🔒",
            "reveal": "Triggers a limit order at a specific price. Risk: might slip if crash is too fast."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the market state to the trailing stop adjustment.",
        "pairs": [
          {
            "leftId": "price_up",
            "leftText": "Price rises to ₹300",
            "rightId": "SL_TRAILS_UP",
            "rightText": "SL_TRAILS_UP"
          },
          {
            "leftId": "price_down",
            "leftText": "Price falls to ₹280",
            "rightId": "SL_STAYS_FLAT",
            "rightText": "SL_STAYS_FLAT"
          },
          {
            "leftId": "crash",
            "leftText": "Price hits Trailing SL",
            "rightId": "AUTO_EXIT_PROFIT",
            "rightText": "AUTO_EXIT_PROFIT"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "Does a trailing stop loss protect open profits?",
        "options": [
          {
            "text": "No, it only limits initial loss",
            "correct": false
          },
          {
            "text": "Yes, it moves up, locking in gains as price rises",
            "correct": true
          },
          {
            "text": "It freezes the stock price",
            "correct": false
          }
        ],
        "explanation": "Trailing stops follow the price upward, protecting profit if trend reverses."
      },
      {
        "type": "trading_challenge",
        "title": "The Sudden Circuit Crash",
        "description": "You own shares at ₹150. The company faces a corporate governance scandal, and the stock is falling fast in pre-open. What is your action?",
        "choices": [
          {
            "text": "Verify that your system stop loss is active",
            "outcome": "Safe. The system exits you at ₹140, containing the damage. The stock hits multiple lower circuits down to ₹90.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Cancel stop loss and wait for panic to settle",
            "outcome": "Disastrous. You cancel it out of hope. The stock locks in lower circuits for days. You lose 40% of capital.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Call the broker to complain",
            "outcome": "Brokers do not guarantee stock prices. Your capital remains frozen in a crash.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "paper_trade_1",
    "title": "Simulator Basics",
    "module": "Paper Trading",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "5 Mins",
    "badgeName": "Paper Pioneer",
    "badgeIcon": "🎮",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "Before risking a single rupee of real money, practice. Paper Trading is virtual trading using live market data but fake capital. It builds muscle memory.",
        "illustration": "🎮"
      },
      {
        "type": "scenario",
        "situation": "You want to test a new trading strategy. You have ₹50,000 cash in savings.",
        "question": "How should you start testing it?",
        "options": [
          {
            "text": "Use your real savings to feel the pressure",
            "correct": false,
            "feedback": "No! Testing unproven strategies with real savings is a recipe for loss."
          },
          {
            "text": "Use a paper trading simulator first",
            "correct": true,
            "feedback": "Correct! Validate your strategy risk-free in a simulator before funding it."
          },
          {
            "text": "Ask a friend to test it for you",
            "correct": false,
            "feedback": "No! You need to build your own execution habits."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Trade paper cash. Buy Tata Steel virtual shares. Target profit: ₹500.",
        "symbol": "TATASTEEL",
        "initialPrice": 120,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 120,
            "news": "Virtual cash deposited. Initiating trade."
          },
          {
            "price": 115,
            "news": "Steel demand slows. Buying dip."
          },
          {
            "price": 130,
            "news": "Global steel tariffs announced! Price surges."
          },
          {
            "price": 135,
            "news": "Sell virtual position. Target profit achieved!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the trading modes to their correct attributes.",
        "items": [
          {
            "id": "live",
            "label": "Live Trading",
            "matchId": "def_live"
          },
          {
            "id": "paper",
            "label": "Paper Trading",
            "matchId": "def_paper"
          }
        ],
        "zones": [
          {
            "id": "def_live",
            "text": "Real money, actual financial risk, full emotional stress"
          },
          {
            "id": "def_paper",
            "text": "Virtual cash, zero financial risk, builds strategy habits"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each item to reveal simulator limitations.",
        "cards": [
          {
            "title": "Execution Speed",
            "emoji": "⚡",
            "reveal": "Simulators assume instant fills. In reality, large orders face delays."
          },
          {
            "title": "No Emotion",
            "emoji": "🧠",
            "reveal": "Losing virtual cash is easy. Losing real cash triggers panic and greed."
          },
          {
            "title": "Slippage",
            "emoji": "📉",
            "reveal": "Real trades might execute at slightly worse prices due to market speed."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the trading environment to its core utility.",
        "pairs": [
          {
            "leftId": "sim",
            "leftText": "Simulator",
            "rightId": "STRATEGY_TEST",
            "rightText": "STRATEGY_TEST"
          },
          {
            "leftId": "real",
            "leftText": "Live Terminal",
            "rightId": "CAPITAL_GROWTH",
            "rightText": "CAPITAL_GROWTH"
          },
          {
            "leftId": "journal",
            "leftText": "Trade Journal",
            "rightId": "HABIT_REVIEW",
            "rightText": "HABIT_REVIEW"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What is the main advantage of paper trading?",
        "options": [
          {
            "text": "It pays out tax-free virtual cash dividends",
            "correct": false
          },
          {
            "text": "It allows you to test systems without financial risk",
            "correct": true
          },
          {
            "text": "It guarantees real market returns later",
            "correct": false
          }
        ],
        "explanation": "Paper trading allows risk-free practice to refine rules and muscle memory."
      },
      {
        "type": "trading_challenge",
        "title": "The Emotional Disconnect",
        "description": "You have double your paper trading account in 2 weeks. You feel like a genius and want to instantly open a live trading account with ₹5,000 L.",
        "choices": [
          {
            "text": "Start live trading with a tiny account (₹10,000) first",
            "outcome": "Wise. Emotional stress changes your decisions. Starting small allows you to adapt to real risk.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Deposit all ₹5,00,000 and trade the same sizes",
            "outcome": "Risky. The first loss with real cash causes panic; you ignore your stop loss and face major drawdown.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Keep paper trading for another 3 months to verify consistency",
            "outcome": "Excellent discipline. Verifying performance across different market phases is key.",
            "correct": true,
            "xp": 25
          }
        ]
      }
    ]
  },
  {
    "id": "paper_trade_2",
    "title": "Market vs Limit Orders",
    "module": "Paper Trading",
    "xp": 50,
    "difficulty": "Intermediate",
    "timeEst": "4 Mins",
    "badgeName": "Order Operator",
    "badgeIcon": "⚙️",
    "slides": [
      {
        "type": "story",
        "character": "Kabir",
        "avatar": "🧔",
        "text": "How you buy matters. A Market Order buys immediately at whatever price is active. A Limit Order lets you set your target entry price.",
        "illustration": "⚙"
      },
      {
        "type": "scenario",
        "situation": "SBI is trading at ₹580. You want to buy shares, but only if the price pulls back to ₹570.",
        "question": "Which order type should you place?",
        "options": [
          {
            "text": "Market Order",
            "correct": false,
            "feedback": "No! Market orders buy instantly at ₹580."
          },
          {
            "text": "Limit Order at ₹570",
            "correct": true,
            "feedback": "Correct! A Limit Order executes only at ₹570 or better, waiting for the price to drop."
          },
          {
            "text": "After Market Order (AMO)",
            "correct": false,
            "feedback": "No! AMOs execute at market open, not specific prices."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "SBI is volatile. Set a Limit Order at ₹570. Target profit: ₹500.",
        "symbol": "SBIN",
        "initialPrice": 580,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 580,
            "news": "Limit order placed at ₹570."
          },
          {
            "price": 575,
            "news": "Price dropping. Limit order pending."
          },
          {
            "price": 570,
            "news": "Order filled! You own SBI shares at your target price of ₹570."
          },
          {
            "price": 600,
            "news": "SBI rallies! Sell at market to lock profit."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the order types to their execution traits.",
        "items": [
          {
            "id": "market",
            "label": "Market Order",
            "matchId": "def_mkt"
          },
          {
            "id": "limit",
            "label": "Limit Order",
            "matchId": "def_lim"
          }
        ],
        "zones": [
          {
            "id": "def_mkt",
            "text": "Guarantees instant execution speed, but does NOT guarantee entry price"
          },
          {
            "id": "def_lim",
            "text": "Guarantees entry price or better, but does NOT guarantee execution"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to explore order execution terms.",
        "cards": [
          {
            "title": "Slippage",
            "emoji": "📉",
            "reveal": "When a market order executes at a slightly worse price due to fast market speed."
          },
          {
            "title": "Bid-Ask Spread",
            "emoji": "↔️",
            "reveal": "Difference between buyers' highest bid and sellers' lowest ask price."
          },
          {
            "title": "Validity (DAY)",
            "emoji": "⏳",
            "reveal": "Orders remain active until 3:30 PM. If unfilled, they are cancelled."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the objective to the best order type.",
        "pairs": [
          {
            "leftId": "fast",
            "leftText": "Panic exit stock now",
            "rightId": "MARKET_ORDER",
            "rightText": "MARKET_ORDER"
          },
          {
            "leftId": "cheap",
            "leftText": "Buy only at discount",
            "rightId": "LIMIT_ORDER",
            "rightText": "LIMIT_ORDER"
          },
          {
            "leftId": "night",
            "leftText": "Order after 4 PM",
            "rightId": "AMO_ORDER",
            "rightText": "AMO_ORDER"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "Is execution guaranteed for a Limit Order?",
        "options": [
          {
            "text": "Yes, it will always execute eventually",
            "correct": false
          },
          {
            "text": "No, only if the market price reaches your limit level",
            "correct": true
          },
          {
            "text": "Only on NSE exchanges",
            "correct": false
          }
        ],
        "explanation": "Limit orders only execute if market price crosses your specified limit trigger."
      },
      {
        "type": "trading_challenge",
        "title": "The Slippage Shock",
        "description": "A highly volatile stock surges from ₹100 to ₹105. You place a Market Buy order. The trade executes at ₹107 due to slippage. What is your reaction?",
        "choices": [
          {
            "text": "Accept it as a cost of market orders in volatile stocks",
            "outcome": "Correct. High volatility means prices change faster than orders route. Use limit orders to avoid this.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Call the broker to demand a refund of ₹2",
            "outcome": "Brokers do not refund market order slippage. This is standard market mechanics.",
            "correct": false,
            "xp": 5
          },
          {
            "text": "Assume the system is rigged and stop trading",
            "outcome": "Emotional reaction. Understanding order mechanics is key to professional trading.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "paper_trade_3",
    "title": "Analyzing Simulated Trades",
    "module": "Paper Trading",
    "xp": 50,
    "difficulty": "Intermediate",
    "timeEst": "4 Mins",
    "badgeName": "Journal Keeper",
    "badgeIcon": "📓",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "Trading is a game of statistics. To know if you are ready for real money, look at your simulator metrics. A trading journal is your mirror.",
        "illustration": "📓"
      },
      {
        "type": "scenario",
        "situation": "You check your trading log. You had 10 trades: 4 wins (each ₹2,000) and 6 losses (each ₹500).",
        "question": "Are you ready to trade real money?",
        "options": [
          {
            "text": "No, you lost most of your trades",
            "correct": false,
            "feedback": "No! Win rate is only 40%, but your profit is positive. Look at the net value!"
          },
          {
            "text": "Yes, your net profit is positive (₹5,000)",
            "correct": true,
            "feedback": "Correct! Your win rate is 40% but R:R is 1:4, making you profitable. This shows readiness."
          },
          {
            "text": "Only if you reach a 90% win rate",
            "correct": false,
            "feedback": "No! 90% win rate is virtually impossible. 40% with good R:R is excellent."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Review journal metrics. Win rate: 50%. Average Win: ₹1,500. Average Loss: ₹500. Target profit: ₹1000.",
        "symbol": "STATS_CHECK",
        "initialPrice": 100,
        "balance": 10000,
        "targetProfit": 1000,
        "events": [
          {
            "price": 100,
            "news": "Journal review active."
          },
          {
            "price": 100,
            "news": "Win Rate: 50%. Profit factor: 3.0."
          },
          {
            "price": 100,
            "news": "Max Drawdown: 8%. Well within limits."
          },
          {
            "price": 100,
            "news": "System validates profitability! Target met!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the metrics to their formulas.",
        "items": [
          {
            "id": "winrate",
            "label": "Win Rate",
            "matchId": "def_wr"
          },
          {
            "id": "profitfactor",
            "label": "Profit Factor",
            "matchId": "def_pf"
          }
        ],
        "zones": [
          {
            "id": "def_wr",
            "text": "Total Winning Trades / Total Executed Trades x 100"
          },
          {
            "id": "def_pf",
            "text": "Gross Profits / Gross Losses. Should be >1.5"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each metric to understand its meaning.",
        "cards": [
          {
            "title": "Drawdown",
            "emoji": "📉",
            "reveal": "The peak-to-trough decline in your capital balance. Measures risk exposure."
          },
          {
            "title": "Expectancy",
            "emoji": "🔮",
            "reveal": "Average profit you expect to make per trade (includes win rate and sizes)."
          },
          {
            "title": "Over-Trading",
            "emoji": "🚨",
            "reveal": "Executing too many trades out of boredom or revenge. Destroys performance."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the journal metric to its target value.",
        "pairs": [
          {
            "leftId": "pf",
            "leftText": "Profit Factor",
            "rightId": "GREATER_1_5",
            "rightText": "GREATER_1_5"
          },
          {
            "leftId": "dd",
            "leftText": "Max Drawdown",
            "rightId": "LESS_10_PCT",
            "rightText": "LESS_10_PCT"
          },
          {
            "leftId": "trades",
            "leftText": "Trades Per Day",
            "rightId": "LESS_THAN_3",
            "rightText": "LESS_THAN_3"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What is the primary indicator of a trading system's health?",
        "options": [
          {
            "text": "Having a 100% win rate",
            "correct": false
          },
          {
            "text": "Positive expectancy over a large sample of trades",
            "correct": true
          },
          {
            "text": "Making ₹10,000 on day one",
            "correct": false
          }
        ],
        "explanation": "Expectancy combines win rate and average win/loss sizes to show average payout per trade."
      },
      {
        "type": "trading_challenge",
        "title": "The Revenge Trade Temptation",
        "description": "You just lost 3 simulator trades in a row (-₹1,500 total). You feel angry and want to prove the market wrong. What is your move?",
        "choices": [
          {
            "text": "Shut down the app and review your logs tomorrow",
            "outcome": "Excellent discipline. Revenge trading leads to emotional decisions and account destruction.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Double your trade size to recover losses instantly",
            "outcome": "Disastrous. You trade out of anger, lose a 4th time, and double your losses (-₹4,500).",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Take a break, drink water, and follow your set plan",
            "outcome": "Correct. Restoring emotional equilibrium is essential before executing further trades.",
            "correct": true,
            "xp": 15
          }
        ]
      }
    ]
  },
  {
    "id": "fund_analysis_1",
    "title": "Qualitative Analysis",
    "module": "Fundamental Analysis",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "4 Mins",
    "badgeName": "Moat Finder",
    "badgeIcon": "🏰",
    "slides": [
      {
        "type": "story",
        "character": "Vikram",
        "avatar": "👴",
        "text": "Fundamental analysis helps you buy a business, not a ticker. Qualitative analysis looks at non-numeric things: management quality, brand power, and economic moats.",
        "illustration": "🏰"
      },
      {
        "type": "scenario",
        "situation": "You are analyzing two tea companies in India. Company A has a strong brand (everyone asks for it by name). Company B has no brand but is slightly cheaper.",
        "question": "Which company has a competitive advantage (Moat)?",
        "options": [
          {
            "text": "Company B because it is cheaper",
            "correct": false,
            "feedback": "No! Low price alone without brand power is easily copyable."
          },
          {
            "text": "Company A because of brand loyalty",
            "correct": true,
            "feedback": "Correct! Brand equity allows Company A to charge premium prices. This is a Moat."
          },
          {
            "text": "Neither; tea has no moats",
            "correct": false,
            "feedback": "No! Brand value is a major moat in consumer products."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Analyze moats. Avoid generic products. Invest in moat giants. Profit target: ₹500.",
        "symbol": "MOAT_CHECK",
        "initialPrice": 100,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 100,
            "news": "Analyzing consumer brands. Brand equity evaluated."
          },
          {
            "price": 120,
            "news": "Company increases prices by 5%. Customers continue buying! Revenue climbs."
          },
          {
            "price": 90,
            "news": "Generic competitor enters. Moat company unaffected."
          },
          {
            "price": 130,
            "news": "Corporate earnings grow due to pricing power! Target met."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the qualitative parameters to their definitions.",
        "items": [
          {
            "id": "moat",
            "label": "Economic Moat",
            "matchId": "def_moat"
          },
          {
            "id": "gov",
            "label": "Corp Governance",
            "matchId": "def_gov"
          }
        ],
        "zones": [
          {
            "id": "def_moat",
            "text": "A company's unique advantage that protects it from competitors"
          },
          {
            "id": "def_gov",
            "text": "The rules and ethics by which management runs the business"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each moat type to learn how companies survive.",
        "cards": [
          {
            "title": "Brand Moat",
            "emoji": "🏷️",
            "reveal": "Customers trust the name and pay more. E.g. iPhone, Maggi."
          },
          {
            "title": "Network Effect",
            "emoji": "🌐",
            "reveal": "The product becomes more valuable as more people use it. E.g. WhatsApp, NSE."
          },
          {
            "title": "Cost Advantage",
            "emoji": "📉",
            "reveal": "Producing goods at a cost competitors cannot match. E.g. DMart."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the company to its primary economic moat.",
        "pairs": [
          {
            "leftId": "dmart",
            "leftText": "DMart Retail",
            "rightId": "LOW_COST_OPS",
            "rightText": "LOW_COST_OPS"
          },
          {
            "leftId": "pidilite",
            "leftText": "Fevicol (Pidilite)",
            "rightId": "BRAND_DOMINANCE",
            "rightText": "BRAND_DOMINANCE"
          },
          {
            "leftId": "irctc",
            "leftText": "IRCTC Railways",
            "rightId": "MONOPOLY",
            "rightText": "MONOPOLY"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What is an 'Economic Moat'?",
        "options": [
          {
            "text": "A cash reserve held at the central bank",
            "correct": false
          },
          {
            "text": "A sustainable competitive advantage over rivals",
            "correct": true
          },
          {
            "text": "A debt repayment program",
            "correct": false
          }
        ],
        "explanation": "Moats protect companies from competitors, ensuring long-term profitability."
      },
      {
        "type": "trading_challenge",
        "title": "The Management Red Flag",
        "description": "You own shares in a tech company. The CEO is accused of transferring corporate funds to a private family company. The auditor resigns. What do you do?",
        "choices": [
          {
            "text": "Sell immediately. Corporate governance failure is a major red flag.",
            "outcome": "Correct. Corporate governance issues destroy trust. The stock falls 40% in two weeks.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Hold and wait for management explanation",
            "outcome": "Poor choice. Auditing irregularities are severe warnings. You suffer deep losses.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Buy more because the stock price dropped",
            "outcome": "Extremely risky. Do not average down on companies facing fraud allegations.",
            "correct": false,
            "xp": 0
          }
        ]
      }
    ]
  },
  {
    "id": "fund_analysis_2",
    "title": "Quantitative Analysis (P/E Ratio)",
    "module": "Fundamental Analysis",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "4 Mins",
    "badgeName": "Ratio Analyst",
    "badgeIcon": "🔍",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "Price is what you pay, value is what you get. The Price-to-Earnings (P/E) ratio tells you how many rupees investors pay for every ₹1 of profit.",
        "illustration": "🔍"
      },
      {
        "type": "scenario",
        "situation": "Company A has EPS (Earnings Per Share) of ₹10, and stock price is ₹200. Company B has EPS of ₹10, and stock price is ₹400.",
        "question": "What is the P/E ratio of Company A?",
        "options": [
          {
            "text": "10 P/E",
            "correct": false,
            "feedback": "No! P/E = Price / EPS. ₹200 / ₹10 = 20."
          },
          {
            "text": "20 P/E",
            "correct": true,
            "feedback": "Correct! P/E ratio is 20 (₹200 / ₹10). Investors pay ₹20 for every ₹1 of earnings."
          },
          {
            "text": "40 P/E",
            "correct": false,
            "feedback": "No! That is Company B's P/E ratio (₹400 / ₹10)."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Evaluate stock P/E ratios. Avoid overvalued stocks (high P/E). Target profit: ₹500.",
        "symbol": "VALUATION",
        "initialPrice": 150,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 150,
            "news": "P/E is 15. Sector average is 22. Undervalued."
          },
          {
            "price": 180,
            "news": "Buying shares. Earnings grow by 10%."
          },
          {
            "price": 210,
            "news": "Price surges. P/E reaches 35. Overvalued."
          },
          {
            "price": 195,
            "news": "Target profit reached. Sell before corrections."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the ratio components to their formula positions.",
        "items": [
          {
            "id": "share_price",
            "label": "Stock Price",
            "matchId": "num"
          },
          {
            "id": "eps",
            "label": "Earnings Per Share",
            "matchId": "den"
          }
        ],
        "zones": [
          {
            "id": "num",
            "text": "Numerator: Current market price of one share"
          },
          {
            "id": "den",
            "text": "Denominator: Net profit generated per outstanding share (EPS)"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each ratio to learn what it measures.",
        "cards": [
          {
            "title": "P/E Ratio",
            "emoji": "🔍",
            "reveal": "Price / Earnings. Measures general valuation. High P/E means expensive."
          },
          {
            "title": "P/B Ratio",
            "emoji": "📖",
            "reveal": "Price / Book Value. Compares market price to asset value. Essential for banks."
          },
          {
            "title": "Debt to Equity",
            "emoji": "⚖️",
            "reveal": "Total Debt / Equity. Measures leverage. High ratios indicate leverage risk."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the P/E range to the valuation assessment.",
        "pairs": [
          {
            "leftId": "pe_8",
            "leftText": "P/E of 8 (Sector: 20)",
            "rightId": "UNDERVALUED",
            "rightText": "UNDERVALUED"
          },
          {
            "leftId": "pe_80",
            "leftText": "P/E of 80 (Sector: 20)",
            "rightId": "OVERVALUED",
            "rightText": "OVERVALUED"
          },
          {
            "leftId": "pe_20",
            "leftText": "P/E of 20 (Sector: 20)",
            "rightId": "FAIR_VALUE",
            "rightText": "FAIR_VALUE"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "How is Earnings Per Share (EPS) calculated?",
        "options": [
          {
            "text": "Total Revenue / Total Shareholders",
            "correct": false
          },
          {
            "text": "Net Profit / Total Number of Shares",
            "correct": true
          },
          {
            "text": "Stock Price / Dividend Payout",
            "correct": false
          }
        ],
        "explanation": "EPS is net profit divided by outstanding shares, showing profit per slice."
      },
      {
        "type": "trading_challenge",
        "title": "The Hype Stock Valuation",
        "description": "A trendy green energy stock has a P/E of 150. Sector average is 25. Management promises massive future growth, but has no revenue yet. What is your choice?",
        "choices": [
          {
            "text": "Avoid. P/E of 150 without revenue is highly speculative.",
            "outcome": "Correct decision. The hype fades, expectations aren't met, and the stock crashes 60% back to sector levels.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Buy shares because green energy is the future",
            "outcome": "You buy at the peak. Valuation corrects, leaving you with heavy paper losses.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Wait for earnings to match the high P/E valuation",
            "outcome": "Prudent. You avoid initial speculative bubbles and wait for actual cash flow data.",
            "correct": true,
            "xp": 15
          }
        ]
      }
    ]
  },
  {
    "id": "fund_analysis_3",
    "title": "Balance Sheets Explained",
    "module": "Fundamental Analysis",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "4 Mins",
    "badgeName": "Vault Inspector",
    "badgeIcon": "🏦",
    "slides": [
      {
        "type": "story",
        "character": "Vikram",
        "avatar": "👴",
        "text": "A Balance Sheet is a snapshot of what a company owns (Assets) and what it owes (Liabilities) at a specific moment. The equation must always balance.",
        "illustration": "🏦"
      },
      {
        "type": "scenario",
        "situation": "A company has ₹10 Crores in Cash and Factories (Assets) and has ₹6 Crores in Bank Loans (Liabilities).",
        "question": "What is the Shareholders' Equity (Net Worth) of this company?",
        "options": [
          {
            "text": "₹16 Crores",
            "correct": false,
            "feedback": "No! Equity = Assets - Liabilities."
          },
          {
            "text": "₹4 Crores",
            "correct": true,
            "feedback": "Correct! Equity = Assets (10) - Liabilities (6) = ₹4 Crores. This is the owners' net worth."
          },
          {
            "text": "₹10 Crores",
            "correct": false,
            "feedback": "No! That is total assets."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Manage assets. Reduce debt liabilities to grow net equity value. Profit target: ₹500.",
        "symbol": "BALANCE_SH",
        "initialPrice": 100,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 100,
            "news": "Initial debt liability is high. Debt/Equity ratio: 2.5."
          },
          {
            "price": 110,
            "news": "Company pays off bank loans using operating cash. Liabilities drop."
          },
          {
            "price": 120,
            "news": "Retained earnings increase assets. Equity climbs!"
          },
          {
            "price": 125,
            "news": "Balance sheet health improves. Target achieved!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the sheet components to complete the accounting equation.",
        "items": [
          {
            "id": "assets",
            "label": "Assets",
            "matchId": "left"
          },
          {
            "id": "liab",
            "label": "Liabilities",
            "matchId": "right_1"
          },
          {
            "id": "equity",
            "label": "Equity",
            "matchId": "right_2"
          }
        ],
        "zones": [
          {
            "id": "left",
            "text": "Left Side: What the company owns (Assets)"
          },
          {
            "id": "right_1",
            "text": "Right Side Item 1: What the company owes to others"
          },
          {
            "id": "right_2",
            "text": "Right Side Item 2: What belongs to the shareholders"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each category to learn its details.",
        "cards": [
          {
            "title": "Current Assets",
            "emoji": "💵",
            "reveal": "Cash, inventory, and receivables that can be converted to cash within 1 year."
          },
          {
            "title": "Fixed Assets",
            "emoji": "🏭",
            "reveal": "Long-term assets like land, factories, machinery, and patents."
          },
          {
            "title": "Current Liabilities",
            "emoji": "🗓️",
            "reveal": "Short-term debts and bills that must be paid within 1 year."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the balance sheet item to its category.",
        "pairs": [
          {
            "leftId": "cash",
            "leftText": "Cash in Hand",
            "rightId": "CURRENT_ASSET",
            "rightText": "CURRENT_ASSET"
          },
          {
            "leftId": "loan",
            "leftText": "Bank Term Loan",
            "rightId": "LONGTERM_LIABILITY",
            "rightText": "LONGTERM_LIABILITY"
          },
          {
            "leftId": "factory",
            "leftText": "Manufacturing Plant",
            "rightId": "FIXED_ASSET",
            "rightText": "FIXED_ASSET"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What is the core Balance Sheet equation?",
        "options": [
          {
            "text": "Assets = Liabilities + Shareholders' Equity",
            "correct": true
          },
          {
            "text": "Assets = Liabilities - Equity",
            "correct": false
          },
          {
            "text": "Equity = Liabilities + Assets",
            "correct": false
          }
        ],
        "explanation": "Assets must always equal the sum of Liabilities and Shareholders' Equity."
      },
      {
        "type": "trading_challenge",
        "title": "The High Debt Risk",
        "description": "You analyze an infrastructure company with ₹5,000 Crores of debt and ₹500 Crores of cash. Interest rates are rising. What is your call?",
        "choices": [
          {
            "text": "Avoid. Rising interest rates will increase debt servicing costs.",
            "outcome": "Correct. Rising interest rates eat up operating profits. The company struggles to pay interest and stock falls.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Buy shares because they have massive assets",
            "outcome": "Poor choice. Assets funded entirely by expensive debt are risky in high interest rate cycles.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Assume government will bail them out",
            "outcome": "Speculative. Bailouts are rare and equity holders usually get wiped out first.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "fund_analysis_4",
    "title": "Income Statements Explained",
    "module": "Fundamental Analysis",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "4 Mins",
    "badgeName": "Profit Tracker",
    "badgeIcon": "💰",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "While the Balance Sheet is a snapshot, the Income Statement is a movie. It shows sales, expenses, and profits over a period (quarter or year).",
        "illustration": "🎬"
      },
      {
        "type": "scenario",
        "situation": "A software company has ₹100 Crores in Sales (Revenue). It spends ₹40 Crores on salaries and ₹20 Crores on servers and taxes.",
        "question": "What is the Net Profit of this company?",
        "options": [
          {
            "text": "₹100 Crores",
            "correct": false,
            "feedback": "No! That is the Revenue (top line), not profit."
          },
          {
            "text": "₹40 Crores",
            "correct": true,
            "feedback": "Correct! Net Profit (bottom line) = Sales (100) - Expenses (40 + 20) = ₹40 Crores."
          },
          {
            "text": "₹60 Crores",
            "correct": false,
            "feedback": "No! That is operating profit before tax/server costs."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate growing net profit margin. Cut manufacturing costs. Profit target: ₹500.",
        "symbol": "PL_STATEMENT",
        "initialPrice": 100,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 100,
            "news": "Revenue: ₹10,000. Operating Margin: 10%."
          },
          {
            "price": 115,
            "news": "Raw material cost reduced. Operating margin increases to 18%."
          },
          {
            "price": 130,
            "news": "Net profits grow 80% year-on-year!"
          },
          {
            "price": 135,
            "news": "Share price rallies on profit expansion! Target met."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the statement items to their correct order (Top line to Bottom line).",
        "items": [
          {
            "id": "rev",
            "label": "Revenue (Sales)",
            "matchId": "first"
          },
          {
            "id": "opex",
            "label": "Operating Expenses",
            "matchId": "second"
          },
          {
            "id": "netprof",
            "label": "Net Profit",
            "matchId": "third"
          }
        ],
        "zones": [
          {
            "id": "first",
            "text": "Top Line: Total money received from selling products"
          },
          {
            "id": "second",
            "text": "Middle Line: Cost of operations, salaries, and marketing"
          },
          {
            "id": "third",
            "text": "Bottom Line: Final profit left after all taxes and interest"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each margin type to understand its relevance.",
        "cards": [
          {
            "title": "Gross Margin",
            "emoji": "🏭",
            "reveal": "Revenue minus direct manufacturing cost. Measures factory efficiency."
          },
          {
            "title": "Operating Margin",
            "emoji": "⚙️",
            "reveal": "EBITDA. Measures core business profitability before interest and taxes."
          },
          {
            "title": "Net Margin",
            "emoji": "💰",
            "reveal": "Final profit percentage. Shows actual return for shareholders."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the term to its alternative financial name.",
        "pairs": [
          {
            "leftId": "top",
            "leftText": "Top Line",
            "rightId": "REVENUE",
            "rightText": "REVENUE"
          },
          {
            "leftId": "bottom",
            "leftText": "Bottom Line",
            "rightId": "NET_PROFIT",
            "rightText": "NET_PROFIT"
          },
          {
            "leftId": "ebitda",
            "leftText": "Core Operating Profit",
            "rightId": "EBITDA",
            "rightText": "EBITDA"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What does Net Profit Margin calculate?",
        "options": [
          {
            "text": "Total sales divided by employee count",
            "correct": false
          },
          {
            "text": "Net Profit divided by Total Revenue (expressed as %)",
            "correct": true
          },
          {
            "text": "Stock price divided by earnings",
            "correct": false
          }
        ],
        "explanation": "Net Profit Margin shows how many paisa of profit a firm keeps for every rupee of sales."
      },
      {
        "type": "trading_challenge",
        "title": "The Profitless Growth Trap",
        "description": "An e-commerce startup report shows Sales grew 100% (doubled), but Net Losses grew 300% due to aggressive advertising discounts. What is your action?",
        "choices": [
          {
            "text": "Avoid buying. Cash-burning growth is unsustainable without profit.",
            "outcome": "Correct. Funding dries up eventually, growth stops, and valuation collapses. Stock falls 70%.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Buy shares because sales growth is outstanding",
            "outcome": "You buy the sales growth. The firm runs out of cash, issues new shares, diluting you, and price drops.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Wait for the business model to prove it can cut marketing and stay profitable",
            "outcome": "Prudent. Safe way to invest in growth companies.",
            "correct": true,
            "xp": 15
          }
        ]
      }
    ]
  },
  {
    "id": "futures_1",
    "title": "What is a Future Contract?",
    "module": "Futures Trading",
    "xp": 50,
    "difficulty": "Advanced",
    "timeEst": "5 Mins",
    "badgeName": "Futures Cadet",
    "badgeIcon": "⚡",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "Derivatives are financial contracts whose value depends on an underlying asset (like shares). A Futures Contract is an agreement to buy or sell that asset at a fixed price in the future.",
        "illustration": "⚡"
      },
      {
        "type": "scenario",
        "situation": "A farmer wants to lock in a selling price for his wheat harvest in 3 months to protect against price drops. A baker wants to lock in a buying price to protect against price spikes.",
        "question": "What type of contract fits their mutual need?",
        "options": [
          {
            "text": "A cash equity trade",
            "correct": false,
            "feedback": "No! Equity is immediate. They need a future commitment."
          },
          {
            "text": "A Futures Contract",
            "correct": true,
            "feedback": "Correct! Futures lock in prices today for transactions occurring at a future expiry date."
          },
          {
            "text": "A savings deposit agreement",
            "correct": false,
            "feedback": "No! Deposits do not lock commodity prices."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate trading Reliance Futures. Lock in buy price at ₹2,200. Profit target: ₹500.",
        "symbol": "RELIANCE-FUT",
        "initialPrice": 2200,
        "balance": 20000,
        "targetProfit": 500,
        "events": [
          {
            "price": 2200,
            "news": "Reliance Futures contract active. Locked price: ₹2,200."
          },
          {
            "price": 2150,
            "news": "Underlying stock drops. Futures contract value drops."
          },
          {
            "price": 2280,
            "news": "Underlying stock surges! Futures price moves up."
          },
          {
            "price": 2350,
            "news": "Close contract. You capture the price difference! Target met."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the derivative terms to their correct definitions.",
        "items": [
          {
            "id": "underlying",
            "label": "Underlying",
            "matchId": "def_und"
          },
          {
            "id": "derivative",
            "label": "Derivative",
            "matchId": "def_der"
          }
        ],
        "zones": [
          {
            "id": "def_und",
            "text": "The actual asset (stock, gold) from which the contract derives value"
          },
          {
            "id": "def_der",
            "text": "A contract whose value fluctuates based on the underlying asset's price"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to reveal key features of futures contracts.",
        "cards": [
          {
            "title": "Standardized",
            "emoji": "📦",
            "reveal": "Traded on exchanges in fixed lot sizes (e.g. 250 shares of Reliance)."
          },
          {
            "title": "Expiry Date",
            "emoji": "📅",
            "reveal": "The deadline when the contract must settle (last Thursday of the month in India)."
          },
          {
            "title": "Obligation",
            "emoji": "🔒",
            "reveal": "Unlike options, both buyer and seller are legally obligated to execute."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the contract type to its exchange behavior.",
        "pairs": [
          {
            "leftId": "spot",
            "leftText": "Spot (Cash) Trade",
            "rightId": "IMMEDIATE_DELIVERY",
            "rightText": "IMMEDIATE_DELIVERY"
          },
          {
            "leftId": "fut",
            "leftText": "Futures Contract",
            "rightId": "FUTURE_DELIVERY",
            "rightText": "FUTURE_DELIVERY"
          },
          {
            "leftId": "lot_f",
            "leftText": "Lot Size",
            "rightId": "MIN_CONTRACT_QTY",
            "rightText": "MIN_CONTRACT_QTY"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "Who is obligated to fulfill a Futures Contract at expiry?",
        "options": [
          {
            "text": "Only the buyer",
            "correct": false
          },
          {
            "text": "Both the buyer and the seller",
            "correct": true
          },
          {
            "text": "Only the exchange board",
            "correct": false
          }
        ],
        "explanation": "Futures carry binding obligations on both counterparties to buy and sell at the agreed price."
      },
      {
        "type": "trading_challenge",
        "title": "The Wheat Lock-in",
        "description": "You are a baker. Wheat is trading at ₹30 per kg. Inflation is rising. You expect wheat prices to hit ₹40 next month. What is your hedging move?",
        "choices": [
          {
            "text": "Buy Wheat Futures at ₹30 to lock in your purchase cost",
            "outcome": "Correct. Wheat price surges to ₹38. Your contract allows you to buy at ₹30, saving ₹8 per kg. Successful hedge.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Wait and buy in the spot market next month",
            "outcome": "Risky. You buy at ₹38 spot price, raising your baking costs and lowering margins.",
            "correct": false,
            "xp": 5
          },
          {
            "text": "Sell Wheat Futures at ₹30",
            "outcome": "Disastrous. As a buyer, selling futures exposes you to massive losses if prices surge.",
            "correct": false,
            "xp": 0
          }
        ]
      }
    ]
  },
  {
    "id": "futures_2",
    "title": "Margin & Leverage",
    "module": "Futures Trading",
    "xp": 50,
    "difficulty": "Advanced",
    "timeEst": "4 Mins",
    "badgeName": "Leverage Operator",
    "badgeIcon": "⚖️",
    "slides": [
      {
        "type": "story",
        "character": "Kabir",
        "avatar": "🧔",
        "text": "You don't need to pay the full contract value to trade futures. You only pay a fraction upfront. This is Margin. It creates Leverage (borrowed trading power).",
        "illustration": "⚖️"
      },
      {
        "type": "scenario",
        "situation": "A Reliance futures contract controls ₹5,00,000 worth of shares. The exchange requires a 20% Initial Margin (₹1,00,000) to trade it.",
        "question": "What is your leverage ratio on this trade?",
        "options": [
          {
            "text": "2x Leverage",
            "correct": false,
            "feedback": "No! 20% margin means you control 5x the capital."
          },
          {
            "text": "5x Leverage",
            "correct": true,
            "feedback": "Correct! With ₹1,00,000 margin controlling ₹5,00,000, you have 5x leverage. A 1% stock move changes your capital by 5%."
          },
          {
            "text": "10x Leverage",
            "correct": false,
            "feedback": "No! 10x leverage would require only a 10% margin."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate leverage. Stock price rises 2%. With 5x leverage, profit is 10%! Profit target: ₹1000.",
        "symbol": "LEVERAGE_SIM",
        "initialPrice": 100,
        "balance": 10000,
        "targetProfit": 1000,
        "events": [
          {
            "price": 100,
            "news": "Trade entered with 5x leverage. Margin deposited: ₹10,000."
          },
          {
            "price": 101,
            "news": "Underlying rises 1%. Your paper profit is +₹500 (5%)."
          },
          {
            "price": 102.5,
            "news": "Underlying rises 2.5%. Paper profit: +₹1,250 (12.5%)!"
          },
          {
            "price": 103,
            "news": "Close trade. Target profit met!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the margin terms to their correct descriptions.",
        "items": [
          {
            "id": "init_margin",
            "label": "Initial Margin",
            "matchId": "def_init"
          },
          {
            "id": "maint_margin",
            "label": "Maint Margin",
            "matchId": "def_maint"
          },
          {
            "id": "margin_call",
            "label": "Margin Call",
            "matchId": "def_call"
          }
        ],
        "zones": [
          {
            "id": "def_init",
            "text": "Upfront cash required by exchange to open a contract"
          },
          {
            "id": "def_maint",
            "text": "Minimum cash balance required to keep the trade open"
          },
          {
            "id": "def_call",
            "text": "Broker demand to deposit cash or face automatic liquidation"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each level to understand leverage double-edged sword.",
        "cards": [
          {
            "title": "Amplified Gains",
            "emoji": "🚀",
            "reveal": "A 2% stock rise with 5x leverage turns into a 10% profit on your margin."
          },
          {
            "title": "Amplified Losses",
            "emoji": "🚨",
            "reveal": "A 2% stock drop turns into a 10% loss on your margin. Can wipe out capital fast."
          },
          {
            "title": "Liquidation",
            "emoji": "💀",
            "reveal": "If losses hit maintenance limits, your broker sells your position instantly."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the stock move to the leveraged equity change (5x leverage).",
        "pairs": [
          {
            "leftId": "stock_up_2",
            "leftText": "Stock rises +2%",
            "rightId": "MARGIN_UP_10",
            "rightText": "MARGIN_UP_10"
          },
          {
            "leftId": "stock_down_2",
            "leftText": "Stock falls -2%",
            "rightId": "MARGIN_DOWN_10",
            "rightText": "MARGIN_DOWN_10"
          },
          {
            "leftId": "stock_down_20",
            "leftText": "Stock falls -20%",
            "rightId": "MARGIN_WIPEOUT",
            "rightText": "MARGIN_WIPEOUT"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What does leverage do in derivative trading?",
        "options": [
          {
            "text": "It guarantees that you cannot lose money",
            "correct": false
          },
          {
            "text": "It amplifies both potential profits and potential losses",
            "correct": true
          },
          {
            "text": "It extends the expiry date of contracts",
            "correct": false
          }
        ],
        "explanation": "Leverage multiplies price movements on margin, magnifying both risk and return."
      },
      {
        "type": "trading_challenge",
        "title": "The Margin Call Threat",
        "description": "You hold a leveraged future position. The underlying stock drops 4%, causing a ₹8,000 paper loss. Your margin balance falls below maintenance limits. You receive a Margin Call. What do you do?",
        "choices": [
          {
            "text": "Deposit more cash immediately if you trust the support level",
            "outcome": "You restore margin. Price bounces, and you recover. Risk: you might lose the new cash too.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Exit the trade immediately to cut losses and preserve cash",
            "outcome": "Prudent risk management. You take a controlled loss, avoiding total liquidation.",
            "correct": true,
            "xp": 15
          },
          {
            "text": "Ignore the alert and hope it recovers before market close",
            "outcome": "Disastrous. The broker liquidates your position automatically at the worst market price, charging penalty fees.",
            "correct": false,
            "xp": 0
          }
        ]
      }
    ]
  },
  {
    "id": "futures_3",
    "title": "Long vs Short Futures",
    "module": "Futures Trading",
    "xp": 50,
    "difficulty": "Advanced",
    "timeEst": "4 Mins",
    "badgeName": "Two Way Trader",
    "badgeIcon": "🔄",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "In the cash market, you buy first and sell later. In futures, you can sell first (Short) if you expect prices to drop, making money as the stock crashes.",
        "illustration": "🔄"
      },
      {
        "type": "scenario",
        "situation": "You expect a metal company's earnings to be terrible. The stock is trading at ₹500.",
        "question": "How can you profit from this expectation using futures?",
        "options": [
          {
            "text": "Go Long Futures at ₹500",
            "correct": false,
            "feedback": "No! Long positions make money when price rises, not falls."
          },
          {
            "text": "Go Short Futures at ₹500",
            "correct": true,
            "feedback": "Correct! Short selling futures allows you to lock in a high sell price. You profit if price drops below ₹500."
          },
          {
            "text": "Buy cash shares in the spot market",
            "correct": false,
            "feedback": "No! Cash shares drop in value if the company fails."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Short sell metal futures at ₹500. Buy back at support floor. Target profit: ₹500.",
        "symbol": "METAL-FUT",
        "initialPrice": 500,
        "balance": 15000,
        "targetProfit": 500,
        "events": [
          {
            "price": 500,
            "news": "Short position entered at ₹500. Expected crash."
          },
          {
            "price": 480,
            "news": "Metal demand declines globally. Price dropping. Profit: +₹600."
          },
          {
            "price": 460,
            "news": "Earnings report released. Earnings miss! Stock slides. Profit: +₹1,200."
          },
          {
            "price": 450,
            "news": "Price hits support. Buy back (Cover) to lock profit. Target achieved!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the positions to their profitable directions.",
        "items": [
          {
            "id": "long",
            "label": "Long Futures",
            "matchId": "def_long"
          },
          {
            "id": "short",
            "label": "Short Futures",
            "matchId": "def_short"
          }
        ],
        "zones": [
          {
            "id": "def_long",
            "text": "Buy contract. Profitable when price goes up"
          },
          {
            "id": "def_short",
            "text": "Sell contract first. Profitable when price goes down"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to reveal key terms of directional trading.",
        "cards": [
          {
            "title": "Short Selling",
            "emoji": "📉",
            "reveal": "Selling an asset you don't own by borrowing or contracting, planning to buy back cheaper."
          },
          {
            "title": "Covering",
            "emoji": "🛒",
            "reveal": "Buying back the short contract to close the position and lock profits/losses."
          },
          {
            "title": "Short Squeeze",
            "emoji": "💥",
            "reveal": "When price unexpectedly rises, forcing short sellers to buy back fast, fueling an explosive rally."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the market outlook to the futures position.",
        "pairs": [
          {
            "leftId": "bull",
            "leftText": "Bullish Outlook",
            "rightId": "GO_LONG",
            "rightText": "GO_LONG"
          },
          {
            "leftId": "bear",
            "leftText": "Bearish Outlook",
            "rightId": "GO_SHORT",
            "rightText": "GO_SHORT"
          },
          {
            "leftId": "neutral",
            "leftText": "Range-Bound Outlook",
            "rightId": "NO_TRADE",
            "rightText": "NO_TRADE"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "When does a short futures position lose money?",
        "options": [
          {
            "text": "When the underlying stock price declines",
            "correct": false
          },
          {
            "text": "When the underlying stock price rises",
            "correct": true
          },
          {
            "text": "When trading volume is flat",
            "correct": false
          }
        ],
        "explanation": "Short positions lose money when price moves up, as buying back to cover becomes more expensive."
      },
      {
        "type": "trading_challenge",
        "title": "The Short Squeeze Trap",
        "description": "You short sold Nifty Futures at 18,000. Suddenly, the government announces tax cuts. Price gap-ups to 18,200 in pre-open. What do you do?",
        "choices": [
          {
            "text": "Exit (Cover) immediately at market open to cut losses",
            "outcome": "Correct. A gap-up on good news triggers short covering. Staying in short positions during a squeeze leads to infinite losses.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Hold and short sell more at 18,200 to average",
            "outcome": "Extremely dangerous. The squeeze continues, and your losses multiply rapidly.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Assume the index must pull back soon",
            "outcome": "Speculative. Squeezes can push indexes up for days, wiping out short accounts.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "futures_4",
    "title": "Futures Expiry & Settlement",
    "module": "Futures Trading",
    "xp": 50,
    "difficulty": "Advanced",
    "timeEst": "4 Mins",
    "badgeName": "Settlement Master",
    "badgeIcon": "🏁",
    "slides": [
      {
        "type": "story",
        "character": "Vikram",
        "avatar": "👴",
        "text": "Unlike cash shares that you can hold for 50 years, futures contracts are temporary. They expire on a set day and must settle.",
        "illustration": "🏁"
      },
      {
        "type": "scenario",
        "situation": "You hold a June Futures Contract of Reliance. Today is the last Thursday of June.",
        "question": "What is today in the futures market?",
        "options": [
          {
            "text": "Declaration Day",
            "correct": false,
            "feedback": "No! Ceilings are for earnings. Derivatives have Expiry."
          },
          {
            "text": "Expiry Day",
            "correct": true,
            "feedback": "Correct! The last Thursday of the month is the Expiry Day for Indian derivative contracts."
          },
          {
            "text": "Bonus Day",
            "correct": false,
            "feedback": "No! Contracts don't pay bonuses."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Hold futures near expiry. Roll over position or cash settle. Target profit: ₹500.",
        "symbol": "EXPIRY_SET",
        "initialPrice": 100,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 100,
            "news": "Wednesday: 1 day to expiry. Rollover spreads calculated."
          },
          {
            "price": 105,
            "news": "Thursday 2:00 PM: Expiry hour volume surge."
          },
          {
            "price": 110,
            "news": "Thursday 3:30 PM: Contract expires. Cash settlement completed."
          },
          {
            "price": 112,
            "news": "Profits credited. Next month contract active."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the settlement types to their descriptions.",
        "items": [
          {
            "id": "cash_set",
            "label": "Cash Settlement",
            "matchId": "def_cash"
          },
          {
            "id": "phys_set",
            "label": "Physical Delivery",
            "matchId": "def_phys"
          }
        ],
        "zones": [
          {
            "id": "def_cash",
            "text": "Profits/losses are adjusted in cash balance; no actual stock is delivered"
          },
          {
            "id": "def_phys",
            "text": "Actual delivery of shares occurs, requiring full value capital (mandatory for individual stock futures in India)"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to explore expiry terms.",
        "cards": [
          {
            "title": "Last Thursday",
            "emoji": "📅",
            "reveal": "In India, all monthly F&O contracts expire on the last Thursday of the contract month."
          },
          {
            "title": "Rollover",
            "emoji": "🔄",
            "reveal": "Closing the current month's contract and simultaneously opening next month's to extend your trade."
          },
          {
            "title": "Mark-to-Market",
            "emoji": "💸",
            "reveal": "M2M. Daily adjustment of profits/losses on margin balance at the close of every trading day."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the action to the settlement method.",
        "pairs": [
          {
            "leftId": "idx_set",
            "leftText": "Nifty Index Futures",
            "rightId": "CASH_SETTLED",
            "rightText": "CASH_SETTLED"
          },
          {
            "leftId": "stk_set",
            "leftText": "Stock Futures (Individual)",
            "rightId": "PHYSICAL_DELIVERY",
            "rightText": "PHYSICAL_DELIVERY"
          },
          {
            "leftId": "roll",
            "leftText": "Rollover Position",
            "rightId": "NEXT_MONTH_CONTRACT",
            "rightText": "NEXT_MONTH_CONTRACT"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What is Rollover in futures trading?",
        "options": [
          {
            "text": "Bouncing a check",
            "correct": false
          },
          {
            "text": "Moving an active contract position to a future expiry month",
            "correct": true
          },
          {
            "text": "The broker failing to settle cash",
            "correct": false
          }
        ],
        "explanation": "Rollover is shifting your trade to the next contract period before current expiry."
      },
      {
        "type": "trading_challenge",
        "title": "The Physical Delivery Shock",
        "description": "You hold 1 lot of stock futures at expiry. You forgot to close it. The contract value is ₹8,00,000. Your account has only ₹50,000 cash. What is your risk?",
        "choices": [
          {
            "text": "Broker will execute delivery, charge massive margins, and penalty fees",
            "outcome": "Correct. In India, individual stock F&O requires physical delivery at expiry. Always close before expiry week if you lack full funds.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Exchange will automatically convert it to cash settlement",
            "outcome": "Incorrect. Indian stock derivatives require physical delivery. Cash settlement only applies to index contracts.",
            "correct": false,
            "xp": 5
          },
          {
            "text": "Nothing, the contract just vanishes",
            "outcome": "Incorrect. Defaulting on physical delivery leads to severe fines and broker penalties.",
            "correct": false,
            "xp": 0
          }
        ]
      }
    ]
  },
  {
    "id": "options_1",
    "title": "What is an Option?",
    "module": "Options Basics",
    "xp": 50,
    "difficulty": "Advanced",
    "timeEst": "5 Mins",
    "badgeName": "Options Rookie",
    "badgeIcon": "🚀",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "Options are derivatives that give the buyer the right (but not the obligation) to buy or sell a stock at a fixed price. The seller takes the obligation.",
        "illustration": "🚀"
      },
      {
        "type": "scenario",
        "situation": "You pay a token amount (premium) to lock in a house purchase price of ₹50 Lakhs for 3 months. If house prices crash to ₹40 Lakhs, you can walk away, losing only the token premium.",
        "question": "What type of financial contract is this token premium like?",
        "options": [
          {
            "text": "A Futures Contract",
            "correct": false,
            "feedback": "No! Futures obligate you to buy. Options let you walk away."
          },
          {
            "text": "An Option Contract",
            "correct": true,
            "feedback": "Correct! Options provide rights without obligations. You pay a premium and can let the contract expire worthless if market moves against you."
          },
          {
            "text": "A cash equity purchase",
            "correct": false,
            "feedback": "No! Equity is a direct purchase."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Buy Call Option premium for ₹50. Stock surges. Profit target: ₹500.",
        "symbol": "CALL_OPT",
        "initialPrice": 50,
        "balance": 5000,
        "targetProfit": 500,
        "events": [
          {
            "price": 50,
            "news": "Call Option purchased. Premium paid: ₹50."
          },
          {
            "price": 40,
            "news": "Underlying stock drops. Option premium decays to ₹40."
          },
          {
            "price": 80,
            "news": "Stock surges! Premium rises to ₹80. Profit: +₹300."
          },
          {
            "price": 110,
            "news": "Premium reaches ₹110! Sell to lock profit! Target achieved!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the options contracts to their correct rights.",
        "items": [
          {
            "id": "call",
            "label": "Call Option (CE)",
            "matchId": "def_call"
          },
          {
            "id": "put",
            "label": "Put Option (PE)",
            "matchId": "def_put"
          }
        ],
        "zones": [
          {
            "id": "def_call",
            "text": "Right to BUY the underlying stock at a set strike price"
          },
          {
            "id": "def_put",
            "text": "Right to SELL the underlying stock at a set strike price"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each component of the option contract.",
        "cards": [
          {
            "title": "Strike Price",
            "emoji": "🎯",
            "reveal": "The pre-agreed price at which the stock transaction will occur if option is exercised."
          },
          {
            "title": "Premium",
            "emoji": "💸",
            "reveal": "The purchase price of the option contract paid by buyer to seller. Non-refundable."
          },
          {
            "title": "Expiration",
            "emoji": "⏳",
            "reveal": "The deadline date of the contract rights. If not exercised by this date, option expires worthless."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the options player role to their risk/reward profile.",
        "pairs": [
          {
            "leftId": "buyer",
            "leftText": "Option Buyer",
            "rightId": "LIMITED_RISK",
            "rightText": "LIMITED_RISK"
          },
          {
            "leftId": "seller",
            "leftText": "Option Seller",
            "rightId": "UNLIMITED_RISK",
            "rightText": "UNLIMITED_RISK"
          },
          {
            "leftId": "prem",
            "leftText": "Premium Payout",
            "rightId": "BUYER_TO_SELLER",
            "rightText": "BUYER_TO_SELLER"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "Does an option buyer have an obligation to buy the underlying stock?",
        "options": [
          {
            "text": "Yes, they must buy it at expiry",
            "correct": false
          },
          {
            "text": "No, they have the right, not the obligation",
            "correct": true
          },
          {
            "text": "Only if the stock price drops to zero",
            "correct": false
          }
        ],
        "explanation": "Option buyers purchase a right. If exercising is not profitable, they can let it expire worthless."
      },
      {
        "type": "trading_challenge",
        "title": "The Premium Buyer Risk",
        "description": "You buy a Call Option of Reliance for a premium of ₹2,000. Reliance stock stays completely flat until expiration. What happens to your investment?",
        "choices": [
          {
            "text": "Your option expires worthless; you lose the ₹2,000 premium",
            "outcome": "Correct. If underlying stays flat, Call options lose value due to time decay, expiring worthless. Net loss is capped at ₹2,000.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "The exchange refunds your ₹2,000 premium",
            "outcome": "Incorrect. Premiums are paid to the seller and are non-refundable.",
            "correct": false,
            "xp": 5
          },
          {
            "text": "You are forced to buy ₹2,00,000 worth of shares",
            "outcome": "Incorrect. As a buyer, you have no obligation. You only lose your premium.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "options_2",
    "title": "Call Options Explored",
    "module": "Options Basics",
    "xp": 50,
    "difficulty": "Advanced",
    "timeEst": "4 Mins",
    "badgeName": "Call Master",
    "badgeIcon": "📈",
    "slides": [
      {
        "type": "story",
        "character": "Kabir",
        "avatar": "🧔",
        "text": "A Call Option (CE) is a bullish contract. You buy it when you expect stock prices to rise. Let's learn strike prices and break-even math.",
        "illustration": "📈"
      },
      {
        "type": "scenario",
        "situation": "You buy a Reliance ₹2,400 Call Option for a premium of ₹50.",
        "question": "What is your Break-even price at expiration?",
        "options": [
          {
            "text": "₹2,400",
            "correct": false,
            "feedback": "No! You must recover the ₹50 premium too."
          },
          {
            "text": "₹2,450",
            "correct": true,
            "feedback": "Correct! Call Break-even = Strike Price (2,400) + Premium (50) = ₹2,450. Any price above this is pure profit."
          },
          {
            "text": "₹2,350",
            "correct": false,
            "feedback": "No! That is for a Put option."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Hold ₹2,400 Call Option. Spot stock rally. Target profit: ₹500.",
        "symbol": "CE_TRADE",
        "initialPrice": 2400,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 2400,
            "news": "Reliance trading at ₹2,400. Premium: ₹50."
          },
          {
            "price": 2430,
            "news": "Stock climbing. Premium rises to ₹75."
          },
          {
            "price": 2470,
            "news": "Surge! Stock crosses break-even! Premium: ₹110."
          },
          {
            "price": 2500,
            "news": "Sell option to close position! Target profit met."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the states to their relationship with Strike Price (e.g. Strike = ₹500).",
        "items": [
          {
            "id": "itm",
            "label": "In the Money (ITM)",
            "matchId": "stock_520"
          },
          {
            "id": "otm",
            "label": "Out of Money (OTM)",
            "matchId": "stock_480"
          }
        ],
        "zones": [
          {
            "id": "stock_520",
            "text": "Underlying Stock Price is ABOVE Strike Price (e.g. ₹520)"
          },
          {
            "id": "stock_480",
            "text": "Underlying Stock Price is BELOW Strike Price (e.g. ₹480)"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to explore Call Option moneyness terms.",
        "cards": [
          {
            "title": "ITM Call",
            "emoji": "💰",
            "reveal": "In-the-Money. Stock price > Strike price. Option has intrinsic value."
          },
          {
            "title": "ATM Call",
            "emoji": "↔️",
            "reveal": "At-the-Money. Stock price = Strike price."
          },
          {
            "title": "OTM Call",
            "emoji": "💨",
            "reveal": "Out-of-the-Money. Stock price < Strike price. Option consists only of time value."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the Call strike price to the option value if stock ends at ₹300 at expiry.",
        "pairs": [
          {
            "leftId": "str_280",
            "leftText": "Strike ₹280 Call",
            "rightId": "WORTH_20",
            "rightText": "WORTH_20"
          },
          {
            "leftId": "str_300",
            "leftText": "Strike ₹300 Call",
            "rightId": "WORTH_0_ATM",
            "rightText": "WORTH_0_ATM"
          },
          {
            "leftId": "str_320",
            "leftText": "Strike ₹320 Call",
            "rightId": "WORTH_0_OTM",
            "rightText": "WORTH_0_OTM"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What is the maximum loss for a Call Option buyer?",
        "options": [
          {
            "text": "Unlimited",
            "correct": false
          },
          {
            "text": "The premium paid upfront",
            "correct": true
          },
          {
            "text": "The full strike price of the shares",
            "correct": false
          }
        ],
        "explanation": "Call buyers can let contracts expire, limiting risk strictly to premium paid."
      },
      {
        "type": "trading_challenge",
        "title": "The Expiry Cliff",
        "description": "You hold a Reliance ₹2,500 Call Option (premium paid ₹30). On Expiry day, Reliance closes at ₹2,490. What is your action?",
        "choices": [
          {
            "text": "Let the option expire. It is OTM and worthless.",
            "outcome": "Correct. Exercising at ₹2,500 when market price is ₹2,490 is illogical. You lose only the ₹30 premium.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Exercise option to buy at ₹2,500",
            "outcome": "Poor choice. You pay ₹2,500 for shares you could buy in the market for ₹2,490. Instant extra loss.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Demand the broker roll over the premium",
            "outcome": "Incorrect. Expiry is absolute; premiums are lost at deadline.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "options_3",
    "title": "Put Options Explored",
    "module": "Options Basics",
    "xp": 50,
    "difficulty": "Advanced",
    "timeEst": "4 Mins",
    "badgeName": "Put Master",
    "badgeIcon": "📉",
    "slides": [
      {
        "type": "story",
        "character": "Maya",
        "avatar": "👩‍💼",
        "text": "A Put Option (PE) is a bearish contract. You buy it when you expect stock prices to fall, or as insurance to protect your share portfolio.",
        "illustration": "📉"
      },
      {
        "type": "scenario",
        "situation": "You buy a Nifty ₹18,000 Put Option for a premium of ₹100.",
        "question": "What is your Break-even price at expiration?",
        "options": [
          {
            "text": "18,100",
            "correct": false,
            "feedback": "No! Put buyers make money when price falls below strike minus premium."
          },
          {
            "text": "17,900",
            "correct": true,
            "feedback": "Correct! Put Break-even = Strike Price (18,000) - Premium (100) = 17,900. Price dropping below this yields profits."
          },
          {
            "text": "18,000",
            "correct": false,
            "feedback": "No! You must subtract the premium."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Hold Nifty Put option during a market sell-off. Target profit: ₹500.",
        "symbol": "PE_TRADE",
        "initialPrice": 18000,
        "balance": 10000,
        "targetProfit": 500,
        "events": [
          {
            "price": 18000,
            "news": "Market peaks. Put option premium: ₹100."
          },
          {
            "price": 17800,
            "news": "Index drops 200 points. Premium surges to ₹210!"
          },
          {
            "price": 17600,
            "news": "Panic selling! Premium reaches ₹350!"
          },
          {
            "price": 17500,
            "news": "Close position. Profit target achieved!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the states to their relationship with Put Strike Price (e.g. Strike = ₹500).",
        "items": [
          {
            "id": "itm_p",
            "label": "In the Money (ITM)",
            "matchId": "stock_p_480"
          },
          {
            "id": "otm_p",
            "label": "Out of Money (OTM)",
            "matchId": "stock_p_520"
          }
        ],
        "zones": [
          {
            "id": "stock_p_480",
            "text": "Underlying Stock Price is BELOW Strike Price (e.g. ₹480)"
          },
          {
            "id": "stock_p_520",
            "text": "Underlying Stock Price is ABOVE Strike Price (e.g. ₹520)"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each item to reveal how puts act as portfolio insurance.",
        "cards": [
          {
            "title": "Portfolio Hedge",
            "emoji": "🛡️",
            "reveal": "If you own physical shares, buying puts protects you. If shares crash, puts gain value."
          },
          {
            "title": "ITM Put",
            "emoji": "💰",
            "reveal": "In-the-Money. Stock price is below strike price."
          },
          {
            "title": "Time Decay",
            "emoji": "⏳",
            "reveal": "Option value decays daily. If stock stays flat, put premium goes to zero."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the Put strike price to option value if stock ends at ₹300 at expiry.",
        "pairs": [
          {
            "leftId": "put_320",
            "leftText": "Strike ₹320 Put",
            "rightId": "WORTH_20_P",
            "rightText": "WORTH_20_P"
          },
          {
            "leftId": "put_300",
            "leftText": "Strike ₹300 Put",
            "rightId": "WORTH_0_P_ATM",
            "rightText": "WORTH_0_P_ATM"
          },
          {
            "leftId": "put_280",
            "leftText": "Strike ₹280 Put",
            "rightId": "WORTH_0_P_OTM",
            "rightText": "WORTH_0_P_OTM"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "When does a Put Option buyer make money?",
        "options": [
          {
            "text": "When the stock price rises above strike",
            "correct": false
          },
          {
            "text": "When the stock price falls below break-even",
            "correct": true
          },
          {
            "text": "When volatility collapses to zero",
            "correct": false
          }
        ],
        "explanation": "Put buyers have selling rights. They profit when stock falls below strike minus premium."
      },
      {
        "type": "trading_challenge",
        "title": "The Insurance Choice",
        "description": "You own ₹2,00,000 of shares. An election is next week. You fear a market crash of 15% but don't want to sell shares. What do you do?",
        "choices": [
          {
            "text": "Buy Put Options (PE) as insurance",
            "outcome": "Correct. A crash occurs. Your shares lose ₹30,000, but your Puts gain ₹28,000. Net loss minimized. Successful hedge.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Buy Call Options (CE) to hedge",
            "outcome": "Double loss. Calls lose value in a crash, adding premium loss to your share losses.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Do nothing and hope for the best",
            "outcome": "Hoping is not hedging. Your portfolio takes the full 15% hit. High paper losses.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "corp_act_2",
    "title": "Stock Splits, Face Value & Bonus Shares",
    "module": "Stock Market Fundamentals",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "5 Mins",
    "badgeName": "Split Master",
    "badgeIcon": "✂️",
    "slides": [
      {
        "type": "story",
        "character": "Ananya",
        "avatar": "👩‍💼",
        "text": "Imagine you have a ₹500 currency note. You ask a shopkeeper to exchange it for five ₹100 notes. Do you have more money now? No! You have more notes, but the same ₹500 total value. That is exactly what a stock split does.",
        "illustration": "✂️"
      },
      {
        "type": "scenario",
        "situation": "MRF shares trade at ₹1,30,000 each. Many retail investors cannot afford even 1 single share. The board considers a 10:1 stock split.",
        "question": "What is the primary motivation for conducting a stock split?",
        "options": [
          {
            "text": "To create free cash for the company to spend",
            "correct": false,
            "feedback": "Incorrect! Splits generate zero cash for the company ledger."
          },
          {
            "text": "To lower the nominal share price to improve trading liquidity and retail affordability",
            "correct": true,
            "feedback": "Correct! Lower share price makes the stock accessible to smaller investors without altering valuation."
          },
          {
            "text": "To eliminate government dividend taxes",
            "correct": false,
            "feedback": "Incorrect! Splits have no tax evasion impact."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate a 2:1 stock split. You hold 50 shares of Tata Motors at ₹1,000 (Value: ₹50,000). Execute split.",
        "symbol": "TATAMOTORS",
        "initialPrice": 1000,
        "balance": 50000,
        "targetProfit": 500,
        "events": [
          {
            "price": 1000,
            "news": "Board approves 2:1 stock split. Record date set."
          },
          {
            "price": 500,
            "news": "Ex-Split Date! Share price halves to ₹500, but your share count doubles to 100."
          },
          {
            "price": 520,
            "news": "Increased retail participation creates fresh buying demand!"
          },
          {
            "price": 550,
            "news": "Your 100 shares are now worth ₹55,000 (+₹5,000 gain post-split)!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Match corporate action terms to their legal definitions.",
        "items": [
          {
            "id": "face_val",
            "label": "Face Value",
            "matchId": "def_fv"
          },
          {
            "id": "bonus_sh",
            "label": "Bonus Shares",
            "matchId": "def_bonus"
          },
          {
            "id": "split_sh",
            "label": "Stock Split",
            "matchId": "def_split"
          }
        ],
        "zones": [
          {
            "id": "def_fv",
            "text": "The nominal accounting value per share printed on share certificates (e.g. ₹10, ₹1)"
          },
          {
            "id": "def_bonus",
            "text": "Free additional shares issued by converting accumulated cash reserves into equity"
          },
          {
            "id": "def_split",
            "text": "Subdividing high-priced shares to lower face value and increase share count"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each card to reveal how face value changes during corporate actions.",
        "cards": [
          {
            "title": "Stock Split (2:1)",
            "emoji": "✂️",
            "reveal": "Face Value changes! A ₹10 face value share becomes two ₹5 face value shares."
          },
          {
            "title": "Bonus Issue (1:1)",
            "emoji": "🎁",
            "reveal": "Face Value remains UNCHANGED! Company simply capitalizes retained earnings."
          },
          {
            "title": "Dividend Payout",
            "emoji": "💵",
            "reveal": "Cash paid directly into your bank account. Face value and share count remain identical."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the action to its direct mathematical outcome on your portfolio.",
        "pairs": [
          {
            "leftId": "act_split",
            "leftText": "1:5 Stock Split",
            "rightId": "res_split",
            "rightText": "5x Shares at 1/5th Price"
          },
          {
            "leftId": "act_bonus",
            "leftText": "1:1 Bonus Issue",
            "rightId": "res_bonus",
            "rightText": "Double Shares at Free Cost"
          },
          {
            "leftId": "act_cash",
            "leftText": "₹10 Dividend",
            "rightId": "res_cash",
            "rightText": "Direct Bank Cash Credit"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "If you own 100 shares of Infosys (Face Value ₹5) and the company announces a 1:1 Bonus Issue, how many total shares will you own after the bonus?",
        "options": [
          {
            "text": "100 shares (only cash is paid)",
            "correct": false
          },
          {
            "text": "200 shares (100 original + 100 bonus shares for free)",
            "correct": true
          },
          {
            "text": "50 shares",
            "correct": false
          }
        ],
        "explanation": "In a 1:1 bonus issue, you receive 1 free additional share for every 1 share you hold, resulting in 200 total shares."
      },
      {
        "type": "trading_challenge",
        "title": "The Stock Split Trap",
        "description": "A penny stock announces a 10:1 stock split. A social media influencer claims: 'The stock will 10x your money overnight!' What is the smart response?",
        "choices": [
          {
            "text": "Ignore the hype: Stock splits do not create free company value",
            "outcome": "Spot on! The market adjusts the price downwards proportionally on ex-split date. You avoid being trapped in speculative hype.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Borrow money and buy heavily before the ex-date",
            "outcome": "Disaster! On ex-split day the price divides by 10. You made zero extra profit and paid high interest on debt.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Sell all your blue-chip holdings to chase the split",
            "outcome": "Poor decision. Splits are purely cosmetic accounting divisions, not business catalysts.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "corp_act_3",
    "title": "Rights Issues & Share Buybacks",
    "module": "Stock Market Fundamentals",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "5 Mins",
    "badgeName": "Buyback Strategist",
    "badgeIcon": "🔄",
    "slides": [
      {
        "type": "story",
        "character": "Vikram",
        "avatar": "👴",
        "text": "When a company has extra cash and believes its own stock is undervalued by the market, it can launch a Share Buyback. It buys shares back from investors and cancels them. Fewer shares exist, so every remaining share becomes more valuable!",
        "illustration": "🔄"
      },
      {
        "type": "scenario",
        "situation": "TCS shares trade at ₹3,800. Management announces a tender buyback at ₹4,500 per share (an 18% premium) using its surplus cash reserves.",
        "question": "Why is TCS offering to pay ₹4,500 when market price is only ₹3,800?",
        "options": [
          {
            "text": "To give shareholders an attractive incentive to tender and signal management confidence in fair value",
            "correct": true,
            "feedback": "Correct! Tender buyback premiums reward long-term investors and signal intrinsic value confidence."
          },
          {
            "text": "Because management made a mathematical calculation mistake",
            "correct": false,
            "feedback": "Incorrect! Buybacks are formally approved by the Board and SEBI."
          },
          {
            "text": "To take the company completely private immediately",
            "correct": false,
            "feedback": "Incorrect! Public shareholding remains above the mandatory 25% threshold."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate a tender buyback. Buy 20 TCS shares at ₹3,800. Tender into the buyback at ₹4,500. Target profit: ₹3,000.",
        "symbol": "TCS_BUYBACK",
        "initialPrice": 3800,
        "balance": 80000,
        "targetProfit": 3000,
        "events": [
          {
            "price": 3800,
            "news": "Buyback approved. Record date announced."
          },
          {
            "price": 3950,
            "news": "Market price climbs as investors accumulate for buyback."
          },
          {
            "price": 4200,
            "news": "Tender window opens at ₹4,500 fixed price."
          },
          {
            "price": 4500,
            "news": "Shares successfully tendered! Direct profit credited to bank."
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the capital actions to their respective operational purposes.",
        "items": [
          {
            "id": "rights_iss",
            "label": "Rights Issue",
            "matchId": "def_rights"
          },
          {
            "id": "buyback_act",
            "label": "Share Buyback",
            "matchId": "def_bb"
          },
          {
            "id": "of_sale",
            "label": "Offer for Sale (OFS)",
            "matchId": "def_ofs"
          }
        ],
        "zones": [
          {
            "id": "def_rights",
            "text": "Inviting existing shareholders to buy new shares at a discounted price"
          },
          {
            "id": "def_bb",
            "text": "Company repurchases its own shares from the open market or via tender to cancel them"
          },
          {
            "id": "def_ofs",
            "text": "Promoters sell a portion of their existing shares to meet public float norms"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each card to understand how buybacks benefit shareholders.",
        "cards": [
          {
            "title": "Higher EPS",
            "emoji": "📈",
            "reveal": "Earnings are divided across fewer remaining shares, mathematically boosting Earnings Per Share."
          },
          {
            "title": "Tax Efficiency",
            "emoji": "🛡️",
            "reveal": "Historically in India, buybacks have offered favorable tax treatment compared to direct dividend distributions."
          },
          {
            "title": "Signaling Effect",
            "emoji": "🎯",
            "reveal": "Proves management believes the current stock price is cheap and represents an excellent corporate investment."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the corporate event to the shareholder's choice.",
        "pairs": [
          {
            "leftId": "opt_rights",
            "leftText": "Rights Issue Offer",
            "rightId": "act_rights",
            "rightText": "Subscribe at Discount or Renounce"
          },
          {
            "leftId": "opt_bb",
            "leftText": "Tender Buyback",
            "rightId": "act_bb",
            "rightText": "Tender Shares at Fixed Premium"
          },
          {
            "leftId": "opt_div",
            "leftText": "Cash Dividend",
            "rightId": "act_div",
            "rightText": "Direct Electronic Bank Transfer"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What happens to the total number of outstanding company shares after a share buyback is executed?",
        "options": [
          {
            "text": "Outstanding shares decrease because repurchased shares are cancelled",
            "correct": true
          },
          {
            "text": "Outstanding shares double in volume",
            "correct": false
          },
          {
            "text": "Outstanding shares remain 100% unchanged",
            "correct": false
          }
        ],
        "explanation": "Under SEBI and Companies Act rules, repurchased shares must be extinguished and cancelled, reducing total outstanding equity shares."
      },
      {
        "type": "trading_challenge",
        "title": "The Discounted Rights Dilemma",
        "description": "You own shares in a telecom company. It announces a Rights Issue at ₹120 when market price is ₹160 (a 25% discount). You don't have fresh cash to invest. What should you do?",
        "choices": [
          {
            "text": "Renounce (sell) your Right Entitlements (RE) on the exchange for cash",
            "outcome": "Smart financial move! By selling your REs in the secondary market, you monetize your rights without investing fresh capital.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Ignore the notice and let the rights expire worthless",
            "outcome": "Loss! Letting rights expire without action dilutes your holding percentage and forfeits free cash value.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Sell your existing shares at a loss",
            "outcome": "Unnecessary panic. Rights can easily be monetized through renunciation.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "invest_comp_2",
    "title": "The Compounding Engine & Time Horizon",
    "module": "Stock Market Fundamentals",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "5 Mins",
    "badgeName": "Compounding Wizard",
    "badgeIcon": "⏳",
    "slides": [
      {
        "type": "story",
        "character": "Rohan",
        "avatar": "🧑‍🎓",
        "text": "Albert Einstein famously called compound interest the 'Eighth Wonder of the World'. In simple interest, you earn returns on your principal. In compound interest, you earn returns on your principal AND on all previous returns!",
        "illustration": "⏳"
      },
      {
        "type": "scenario",
        "situation": "Aarav starts investing ₹10,000/month at age 22. Rohan starts investing ₹10,000/month at age 32. Both earn 12% CAGR until age 60.",
        "question": "How much more wealth will Aarav accumulate simply by starting 10 years earlier?",
        "options": [
          {
            "text": "About 20% more wealth",
            "correct": false,
            "feedback": "Incorrect! Compounding is exponential, not linear."
          },
          {
            "text": "Nearly 3 times more wealth (₹11.8 Crores vs ₹3.5 Crores)",
            "correct": true,
            "feedback": "Correct! The first 10 years of compounding generate over ₹8 Crores of extra wealth by retirement."
          },
          {
            "text": "Both will end up with exactly the same amount",
            "correct": false,
            "feedback": "Incorrect! Time in the market is the single most critical compounding factor."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Simulate a ₹5,000 monthly SIP compounding at 12% annual return over 20 years. Target wealth: ₹50 Lakhs.",
        "symbol": "SIP_NIFTY50",
        "initialPrice": 5000,
        "balance": 100000,
        "targetProfit": 1000,
        "events": [
          {
            "price": 5000,
            "news": "Year 1: Invested ₹60,000. Returns: ₹3,800. Compounding begins quietly."
          },
          {
            "price": 8000,
            "news": "Year 5: Invested ₹3,00,000. Portfolio Value: ₹4,12,000."
          },
          {
            "price": 15000,
            "news": "Year 10: Invested ₹6,00,000. Portfolio Value: ₹11,61,000 (Gains exceed invested money!)."
          },
          {
            "price": 35000,
            "news": "Year 20: Invested ₹12,00,000. Total Portfolio Value: ₹49,95,000!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag compounding concepts to their real-world financial effects.",
        "items": [
          {
            "id": "rule_72",
            "label": "Rule of 72",
            "matchId": "def_r72"
          },
          {
            "id": "cagr_term",
            "label": "CAGR",
            "matchId": "def_cagr"
          },
          {
            "id": "time_horiz",
            "label": "Time Horizon",
            "matchId": "def_horiz"
          }
        ],
        "zones": [
          {
            "id": "def_r72",
            "text": "Quick formula to calculate years required to double money (72 ÷ Return Rate %)"
          },
          {
            "id": "def_cagr",
            "text": "Compound Annual Growth Rate - smoothing out annual market volatility"
          },
          {
            "id": "def_horiz",
            "text": "The number of years you allow investments to compound undisturbed"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click each card to see how doubling time accelerates at different return rates.",
        "cards": [
          {
            "title": "Bank FD (6%)",
            "emoji": "🏦",
            "reveal": "72 ÷ 6 = 12 Years to double your money."
          },
          {
            "title": "Nifty Index (12%)",
            "emoji": "📈",
            "reveal": "72 ÷ 12 = 6 Years to double your money!"
          },
          {
            "title": "Alpha Portfolio (15%)",
            "emoji": "🚀",
            "reveal": "72 ÷ 15 = 4.8 Years to double your money!"
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the investment period to the primary compounding driver.",
        "pairs": [
          {
            "leftId": "dur_1_5",
            "leftText": "Years 1 to 5",
            "rightId": "drv_1_5",
            "rightText": "Your Fresh Capital Contributions"
          },
          {
            "leftId": "dur_10_20",
            "leftText": "Years 10 to 20",
            "rightId": "drv_10_20",
            "rightText": "Returns on Past Accumulated Gains"
          },
          {
            "leftId": "dur_25_30",
            "leftText": "Years 25 to 30",
            "rightId": "drv_25_30",
            "rightText": "Massive Exponential Wealth Explosion"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "Why does interrupting compounding by constantly withdrawing money destroy long-term wealth?",
        "options": [
          {
            "text": "It resets the base capital and stops future exponential interest multiplication",
            "correct": true
          },
          {
            "text": "Banks will cancel your PAN card",
            "correct": false
          },
          {
            "text": "Market prices freeze when cash is withdrawn",
            "correct": false
          }
        ],
        "explanation": "Charlie Munger's golden rule: 'The first rule of compounding is to never interrupt it unnecessarily.' Withdrawing cuts off exponential growth trees."
      },
      {
        "type": "trading_challenge",
        "title": "The Market Crash Temptation",
        "description": "You have been running a ₹10,000 monthly SIP for 4 years. A global geopolitical event causes Nifty to crash 20% in two weeks. Your portfolio is temporarily in the red. What is your move?",
        "choices": [
          {
            "text": "Continue the SIP (and top-up extra if you have cash reserves)",
            "outcome": "Brilliant discipline! You buy more mutual fund units at bargain prices. When the market recovers, your portfolio explodes in value.",
            "correct": true,
            "xp": 20
          },
          {
            "text": "Stop the SIP and panic-sell everything at the bottom",
            "outcome": "Worst possible decision! You lock in temporary paper losses into permanent capital destruction.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Switch to high-risk penny stocks to make money back fast",
            "outcome": "High ruin risk. Gambler's fallacy destroys another trading account.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  },
  {
    "id": "invest_comp_3",
    "title": "Building Your First Investment Checklist",
    "module": "Stock Market Fundamentals",
    "xp": 50,
    "difficulty": "Beginner",
    "timeEst": "5 Mins",
    "badgeName": "Prudent Investor",
    "badgeIcon": "📋",
    "slides": [
      {
        "type": "story",
        "character": "Sneha",
        "avatar": "👩‍🔬",
        "text": "Airline pilots never take off without running through a comprehensive pre-flight checklist, no matter how experienced they are. In investing, an objective checklist prevents emotional mistakes and protects your hard-earned wealth.",
        "illustration": "📋"
      },
      {
        "type": "scenario",
        "situation": "A colleague at work whispers a 'guaranteed insider tip' for a micro-cap stock with 0 revenue that will supposedly triple next week.",
        "question": "According to prudent financial checklists, what should you do?",
        "options": [
          {
            "text": "Invest 100% of your savings immediately",
            "correct": false,
            "feedback": "Dangerous! Insider tip chasing is the #1 cause of retail capital wipeout."
          },
          {
            "text": "Filter it through your fundamental checklist: Check revenues, debt, management audit, and say NO",
            "correct": true,
            "feedback": "Spot on! Discipline and skepticism protect you from pump-and-dump schemes."
          },
          {
            "text": "Borrow personal loans to maximize profit",
            "correct": false,
            "feedback": "Disastrous! Never trade speculative tips on borrowed leverage."
          }
        ]
      },
      {
        "type": "simulation",
        "instructions": "Run your investment checklist on a test company: Debt/Equity < 1, ROE > 15%, Positive Operating Cash Flow.",
        "symbol": "CHECKLIST_SIM",
        "initialPrice": 100,
        "balance": 50000,
        "targetProfit": 500,
        "events": [
          {
            "price": 100,
            "news": "Checking Debt: Debt-to-Equity is 0.25 (Pass: Low Debt)."
          },
          {
            "price": 110,
            "news": "Checking Profitability: 3-Year ROE is 18.5% (Pass: High Efficiency)."
          },
          {
            "price": 125,
            "news": "Checking Cash Flow: Operating Cash Flow is positive and growing (Pass)."
          },
          {
            "price": 140,
            "news": "All 3 criteria satisfied! Safe, high-conviction investment produces ₹4,000 profit!"
          }
        ]
      },
      {
        "type": "drag_drop",
        "instructions": "Drag the checklist pillars to their respective safety functions.",
        "items": [
          {
            "id": "em_fund",
            "label": "Emergency Fund",
            "matchId": "def_em"
          },
          {
            "id": "term_ins",
            "label": "Term Insurance",
            "matchId": "def_term"
          },
          {
            "id": "ast_alloc",
            "label": "Asset Allocation",
            "matchId": "def_alloc"
          }
        ],
        "zones": [
          {
            "id": "def_em",
            "text": "6-12 months living expenses in liquid instruments so you never sell stocks in emergencies"
          },
          {
            "id": "def_term",
            "text": "Pure risk protection shielding dependents before exposing money to market volatility"
          },
          {
            "id": "def_alloc",
            "text": "Dividing wealth across Equity, Debt, and Gold to smooth out market drawdowns"
          }
        ]
      },
      {
        "type": "click_reveal",
        "instructions": "Click to reveal the 3 non-negotiable rules of the TradeXP Investor Creed.",
        "cards": [
          {
            "title": "Rule 1: Never Invest Borrowed Money",
            "emoji": "🚫",
            "reveal": "Leverage creates margin calls and forces you to sell at worst possible bottoms."
          },
          {
            "title": "Rule 2: Understand the Business",
            "emoji": "🔍",
            "reveal": "Never invest in a company whose business model you cannot explain to a 10-year-old."
          },
          {
            "title": "Rule 3: Have a Stop-Loss / Rebalancing Plan",
            "emoji": "⚖️",
            "reveal": "Know your exit criteria before entering any trade or investment position."
          }
        ]
      },
      {
        "type": "match_following",
        "instructions": "Match the investor personality to their ideal allocation strategy.",
        "pairs": [
          {
            "leftId": "pers_young",
            "leftText": "25 Year Old Aggressive",
            "rightId": "strat_young",
            "rightText": "80% Equity / 15% Debt / 5% Gold"
          },
          {
            "leftId": "pers_mid",
            "leftText": "40 Year Old Balanced",
            "rightId": "strat_mid",
            "rightText": "60% Equity / 30% Debt / 10% Gold"
          },
          {
            "leftId": "pers_ret",
            "leftText": "60 Year Old Conservative",
            "rightId": "strat_ret",
            "rightText": "30% Equity / 60% Debt / 10% Gold"
          }
        ]
      },
      {
        "type": "mcq",
        "question": "What is the ultimate purpose of having an Emergency Fund before entering equity markets?",
        "options": [
          {
            "text": "To buy more stocks on leverage",
            "correct": false
          },
          {
            "text": "To prevent life emergencies from forcing you to liquidate stocks during market crashes",
            "correct": true
          },
          {
            "text": "To earn higher returns than the stock market",
            "correct": false
          }
        ],
        "explanation": "Emergency funds provide psychological and financial peace of mind. You never have to distress-sell your long-term equity portfolio to pay hospital or repair bills."
      },
      {
        "type": "trading_challenge",
        "title": "The Graduation Milestone",
        "description": "You have completed all 5 modules of Stock Market Fundamentals. You have ₹25,000 to invest for the first time. What is your verified roadmap?",
        "choices": [
          {
            "text": "Ensure emergency fund is ready, open Demat, and start a monthly low-cost Nifty 50 Index SIP",
            "outcome": "Congratulations! You have mastered the fundamentals. You are investing with institutional discipline and risk management.",
            "correct": true,
            "xp": 50
          },
          {
            "text": "Put everything into high-leverage Out-of-the-Money options",
            "outcome": "Did you skip Module 5? High leverage options without experience lead to rapid 90% capital losses.",
            "correct": false,
            "xp": 0
          },
          {
            "text": "Give your money to an unverified Telegram channel admin",
            "outcome": "Scam warning! Never share account access or capital with unregistered advisors.",
            "correct": false,
            "xp": 5
          }
        ]
      }
    ]
  }
];
export const MODULES_ASSESSMENT_DB = {
  "stock_m1": {
    "moduleId": "stock_m1",
    "courseId": "stock_fundamentals",
    "moduleNumber": 1,
    "title": "Stock Market Fundamentals: Module 1 Assessment",
    "moduleName": "Introduction to Equities & Shares",
    "passingScore": 80,
    "xpReward": 150,
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "topic": "Equity Ownership",
        "question": "When you purchase equity shares of a company on the NSE or BSE, what are you legally entitled to?",
        "options": [
          {
            "text": "A guaranteed fixed interest payment every month",
            "correct": false
          },
          {
            "text": "Fractional ownership of the business, its assets, and its future profits",
            "correct": true
          },
          {
            "text": "A corporate debenture that the company must repay within 12 months",
            "correct": false
          },
          {
            "text": "An executive employment position inside the company",
            "correct": false
          }
        ],
        "explanation": "Equity shares represent true fractional ownership in the company. You participate in long-term earnings growth and dividend payouts, without fixed interest guarantees."
      },
      {
        "id": "q2",
        "type": "mcq",
        "topic": "Stock Exchanges",
        "question": "What is the primary operational function of a stock exchange like NSE or BSE?",
        "options": [
          {
            "text": "To lend money directly to struggling startups",
            "correct": false
          },
          {
            "text": "To act as a transparent, automated matching platform for buyers and sellers",
            "correct": true
          },
          {
            "text": "To guarantee that share prices only rise and never fall",
            "correct": false
          },
          {
            "text": "To set the daily profits for all listed corporations",
            "correct": false
          }
        ],
        "explanation": "Exchanges are neutral, highly regulated order-matching platforms. Electronic trading systems match buyer bid orders with seller ask orders in milliseconds."
      },
      {
        "id": "q3",
        "type": "mcq",
        "topic": "Initial Public Offerings",
        "question": "Why does an unlisted private company decide to launch an IPO (Initial Public Offering)?",
        "options": [
          {
            "text": "To raise public equity capital for expansion, debt repayment, or early investor exits",
            "correct": true
          },
          {
            "text": "Because public listing allows the company to stop filing tax returns",
            "correct": false
          },
          {
            "text": "To avoid following SEBI regulations and compliance guidelines",
            "correct": false
          },
          {
            "text": "To guarantee 100% annual returns to the founding promoters",
            "correct": false
          }
        ],
        "explanation": "An IPO transitions a company from private to publicly traded, enabling it to raise capital from millions of retail and institutional investors."
      },
      {
        "id": "q4",
        "type": "mcq",
        "topic": "Primary vs Secondary Market",
        "question": "When an investor buys shares during an IPO bidding window, in which market segment does that transaction occur?",
        "options": [
          {
            "text": "Secondary Market",
            "correct": false
          },
          {
            "text": "Commodity Derivatives Market",
            "correct": false
          },
          {
            "text": "Primary Market",
            "correct": true
          },
          {
            "text": "Unregulated Dark Pool",
            "correct": false
          }
        ],
        "explanation": "The Primary Market is where new securities are created and issued directly by the company (IPO). Once listed, trading between investors happens in the Secondary Market."
      },
      {
        "id": "q5",
        "type": "mcq",
        "topic": "Limited Liability",
        "question": "What does the concept of 'Limited Liability' mean for a retail stock investor?",
        "options": [
          {
            "text": "You can lose more money than your initial investment if the company goes bankrupt",
            "correct": false
          },
          {
            "text": "The maximum financial loss is strictly limited to the amount invested in buying shares",
            "correct": true
          },
          {
            "text": "You are personally responsible for paying off company debts with your personal assets",
            "correct": false
          },
          {
            "text": "You are only allowed to own shares for a maximum of 12 months",
            "correct": false
          }
        ],
        "explanation": "As an equity shareholder, your liability is limited strictly to the capital you invested. Even if the company goes into liquidation, creditors cannot claim your personal assets."
      },
      {
        "id": "q6",
        "type": "numerical",
        "topic": "Market Capitalization Calculation",
        "question": "Numerical Challenge: A listed company on the NSE has 5,00,00,000 (5 Crore) total issued shares. Its shares are currently trading at ₹400 each. What is the total Market Capitalization of this company in ₹ Crores?",
        "prompt": "Calculate Market Cap = (Total Shares × Share Price) in Crores",
        "correctValue": 2000,
        "unit": "₹ Crores",
        "tolerance": 0.1,
        "hint": "Multiply 5 Crore shares by ₹400 = ₹2,000 Crores.",
        "explanation": "Market Cap = 5,00,00,000 shares × ₹400 = ₹20,00,00,00,000, which equals ₹2,000 Crores. In Indian markets, this places the company comfortably in the Small-to-Mid Cap category."
      },
      {
        "id": "q7",
        "type": "chart",
        "topic": "Order Book & Market Depth",
        "chartType": "order_book",
        "question": "Visual Market Depth Challenge: Look at the live Order Book (Market Depth) below. What is the current Bid-Ask Spread between the best buyer and the best seller?",
        "chartData": {
          "bids": [
            {
              "orders": 5,
              "qty": 850,
              "price": 1540.2
            },
            {
              "orders": 9,
              "qty": 1400,
              "price": 1540
            },
            {
              "orders": 14,
              "qty": 3200,
              "price": 1539.5
            }
          ],
          "asks": [
            {
              "orders": 4,
              "qty": 620,
              "price": 1540.6
            },
            {
              "orders": 8,
              "qty": 1100,
              "price": 1541
            },
            {
              "orders": 19,
              "qty": 4500,
              "price": 1541.5
            }
          ]
        },
        "options": [
          {
            "text": "₹0.40 (₹1540.60 Best Ask - ₹1540.20 Best Bid)",
            "correct": true
          },
          {
            "text": "₹0.80 (Difference between order limits)",
            "correct": false
          },
          {
            "text": "₹1.00 (Standard broker commission)",
            "correct": false
          },
          {
            "text": "₹0.20 (Lowest tick price)",
            "correct": false
          }
        ],
        "explanation": "The Bid-Ask Spread is the difference between the lowest price a seller is willing to accept (Best Ask: ₹1540.60) and the highest price a buyer is willing to offer (Best Bid: ₹1540.20). Spread = ₹1540.60 - ₹1540.20 = ₹0.40."
      }
    ]
  },
  "stock_m2": {
    "moduleId": "stock_m2",
    "courseId": "stock_fundamentals",
    "moduleNumber": 2,
    "title": "Stock Market Fundamentals: Module 2 Assessment",
    "moduleName": "Market Ecosystem & Key Participants",
    "passingScore": 80,
    "xpReward": 150,
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "topic": "Regulators",
        "question": "What is the primary mission of the Securities and Exchange Board of India (SEBI)?",
        "options": [
          {
            "text": "To guarantee that all retail investors earn at least 15% return per annum",
            "correct": false
          },
          {
            "text": "To protect investor interests, prevent market manipulation, and regulate capital market entities",
            "correct": true
          },
          {
            "text": "To set the daily interest rate for commercial bank fixed deposits",
            "correct": false
          },
          {
            "text": "To print Indian rupee banknotes and manage currency reserves",
            "correct": false
          }
        ],
        "explanation": "SEBI is the statutory market regulator in India. Its statutory mandate is to protect investor interests, regulate securities markets, and promote transparent financial practices."
      },
      {
        "id": "q2",
        "type": "mcq",
        "topic": "Depositories",
        "question": "Where are your purchased equity shares electronically stored in India?",
        "options": [
          {
            "text": "In your stock broker's personal bank account",
            "correct": false
          },
          {
            "text": "In a physical safety locker at your local post office",
            "correct": false
          },
          {
            "text": "In a Demat account with national depositories (NSDL or CDSL)",
            "correct": true
          },
          {
            "text": "On the listed company's personal hard drive",
            "correct": false
          }
        ],
        "explanation": "In India, shares exist in dematerialized (electronic) form and are safely stored with government-regulated depositories: NSDL (National Securities Depository Limited) or CDSL (Central Depository Services Limited)."
      },
      {
        "id": "q3",
        "type": "mcq",
        "topic": "Demat vs Trading Account",
        "question": "What is the difference between a Trading Account and a Demat Account?",
        "options": [
          {
            "text": "A Trading Account executes buy/sell orders, while a Demat Account holds your securities electronically",
            "correct": true
          },
          {
            "text": "A Demat Account is used only for crypto, while Trading Accounts are for stocks",
            "correct": false
          },
          {
            "text": "They are completely identical with no functional difference",
            "correct": false
          },
          {
            "text": "A Demat Account allows margin borrowing, while Trading Accounts only hold cash",
            "correct": false
          }
        ],
        "explanation": "Think of your Trading Account as your shopping vehicle that places orders on the exchange, and your Demat Account as your digital bank vault where the purchased shares reside."
      },
      {
        "id": "q4",
        "type": "mcq",
        "topic": "Market Trends",
        "question": "What characterizes a 'Bull Market' in financial terminology?",
        "options": [
          {
            "text": "Prolonged periods of widespread panic and dropping prices",
            "correct": false
          },
          {
            "text": "A sustained period of rising prices, economic optimism, and strong investor confidence",
            "correct": true
          },
          {
            "text": "A market where only government bonds can be bought",
            "correct": false
          },
          {
            "text": "When the market remains completely flat with zero price movement for years",
            "correct": false
          }
        ],
        "explanation": "A Bull Market refers to sustained upward price momentum driven by strong corporate earnings, economic expansion, and optimistic sentiment (represented by the bull thrusting horns upward)."
      },
      {
        "id": "q5",
        "type": "mcq",
        "topic": "Broker Default Safety",
        "question": "If your registered stock broker unexpectedly declares bankruptcy, what happens to your shares?",
        "options": [
          {
            "text": "All your shares are immediately liquidated to pay off the broker's debts",
            "correct": false
          },
          {
            "text": "Your shares remain 100% safe because they reside with NSDL/CDSL, not on the broker's balance sheet",
            "correct": true
          },
          {
            "text": "The government takes 50% of your holdings as an administrative penalty",
            "correct": false
          },
          {
            "text": "You must buy back your shares at the current market price",
            "correct": false
          }
        ],
        "explanation": "Brokers are only intermediaries (Depository Participants). Your securities are held directly in your name inside NSDL/CDSL depository accounts, fully segregated from broker assets."
      },
      {
        "id": "q6",
        "type": "numerical",
        "topic": "Settlement Cycle T+1",
        "question": "Numerical Settlement Challenge: In India's modern T+1 rolling settlement system, if you execute a buy order for 100 shares of Reliance on Wednesday at 11:00 AM, by what day will the shares be officially credited into your Demat account?",
        "prompt": "Enter 1 for Thursday, 2 for Friday, 3 for Monday",
        "correctValue": 1,
        "unit": "Day Code (1 = Thursday)",
        "tolerance": 0,
        "hint": "T is Trading Day (Wednesday). T+1 is the very next business day (Thursday).",
        "explanation": "Under SEBI's world-leading T+1 settlement cycle, trades executed on Day T (Wednesday) are settled and credited to your Demat account on the next business day (Thursday)."
      },
      {
        "id": "q7",
        "type": "chart",
        "topic": "Market Ecosystem Architecture",
        "chartType": "hierarchy",
        "question": "Visual Flow Challenge: Inspect the Market Architecture Flow diagram below. Who is the central entity that guarantees trade settlement if a counterparty defaults?",
        "chartData": {
          "nodes": [
            {
              "id": "investor",
              "label": "Retail Investor",
              "role": "Originator"
            },
            {
              "id": "broker",
              "label": "Stock Broker (DP)",
              "role": "Intermediary"
            },
            {
              "id": "exchange",
              "label": "Stock Exchange (NSE/BSE)",
              "role": "Matching Engine"
            },
            {
              "id": "clearing",
              "label": "Clearing Corporation (NSCCL)",
              "role": "Central Counterparty Guarantee"
            },
            {
              "id": "depository",
              "label": "Depository (NSDL/CDSL)",
              "role": "Securities Custodian"
            }
          ]
        },
        "options": [
          {
            "text": "Clearing Corporation (e.g. NSCCL / ICCL) as Central Counterparty (CCP)",
            "correct": true
          },
          {
            "text": "The individual retail investor on the other side",
            "correct": false
          },
          {
            "text": "The local bank where the investor holds an account",
            "correct": false
          },
          {
            "text": "Commercial courier services",
            "correct": false
          }
        ],
        "explanation": "Clearing Corporations act as the Central Counterparty (CCP) to every trade, becoming the buyer to every seller and seller to every buyer, legally novating and guaranteeing zero settlement failure."
      }
    ]
  },
  "stock_m3": {
    "moduleId": "stock_m3",
    "courseId": "stock_fundamentals",
    "moduleNumber": 3,
    "title": "Stock Market Fundamentals: Module 3 Assessment",
    "moduleName": "Stock Prices, Orders & Candlestick Anatomy",
    "passingScore": 80,
    "xpReward": 150,
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "topic": "Candlestick Anatomy",
        "question": "In a green (bullish) candlestick, what do the bottom and top boundaries of the solid 'real body' represent?",
        "options": [
          {
            "text": "Bottom is Low, Top is High",
            "correct": false
          },
          {
            "text": "Bottom is Open price, Top is Close price",
            "correct": true
          },
          {
            "text": "Bottom is Close price, Top is Open price",
            "correct": false
          },
          {
            "text": "Bottom is Stop-loss, Top is Target price",
            "correct": false
          }
        ],
        "explanation": "In a bullish candle, price closes higher than it opened. Therefore, the bottom of the real body is the Opening price, and the top of the real body is the Closing price."
      },
      {
        "id": "q2",
        "type": "mcq",
        "topic": "Market vs Limit Orders",
        "question": "What is the primary risk of using a 'Market Order' to buy a volatile or thinly traded stock?",
        "options": [
          {
            "text": "The order will definitely be cancelled by the exchange",
            "correct": false
          },
          {
            "text": "Slippage: You might get filled at a significantly higher price than the last traded price",
            "correct": true
          },
          {
            "text": "You will be charged a 10% penalty fee by SEBI",
            "correct": false
          },
          {
            "text": "The trade will take 30 days to execute",
            "correct": false
          }
        ],
        "explanation": "A Market Order guarantees execution speed, but NOT price. If the order book is thin, your order will sweep higher ask prices, causing expensive negative slippage."
      },
      {
        "id": "q3",
        "type": "mcq",
        "topic": "Wicks / Shadows",
        "question": "What does a long lower wick (tail) on a candlestick indicate during a trading session?",
        "options": [
          {
            "text": "Sellers were in complete control for the entire session",
            "correct": false
          },
          {
            "text": "Bears pushed prices down, but aggressive buyers stepped in and rejected lower prices",
            "correct": true
          },
          {
            "text": "Trading volume was zero throughout the day",
            "correct": false
          },
          {
            "text": "The company reported lower revenues",
            "correct": false
          }
        ],
        "explanation": "A long lower shadow demonstrates buying pressure and price rejection. Bears attempted to push prices down, but aggressive bulls absorbed the selling and drove prices back up."
      },
      {
        "id": "q4",
        "type": "mcq",
        "topic": "Trading Volume",
        "question": "Why do institutional traders look for high volume to confirm a price breakout?",
        "options": [
          {
            "text": "Volume validates that substantial institutional capital is behind the move",
            "correct": true
          },
          {
            "text": "High volume automatically reduces exchange transaction taxes",
            "correct": false
          },
          {
            "text": "Low volume guarantees the trade will never reverse",
            "correct": false
          },
          {
            "text": "Volume has zero mathematical significance in price action",
            "correct": false
          }
        ],
        "explanation": "Volume represents trading conviction. A breakout accompanied by heavy volume proves strong institutional participation, whereas low-volume breakouts often fail as bull traps."
      },
      {
        "id": "q5",
        "type": "mcq",
        "topic": "Limit Orders",
        "question": "If TCS is currently trading at ₹3,850 and you want to buy only if the price pulls back to ₹3,800, which order type should you place?",
        "options": [
          {
            "text": "Market Buy Order",
            "correct": false
          },
          {
            "text": "Limit Buy Order at ₹3,800",
            "correct": true
          },
          {
            "text": "Stop-Loss Market Sell Order",
            "correct": false
          },
          {
            "text": "After-Market Immediate Order",
            "correct": false
          }
        ],
        "explanation": "A Limit Buy order instructs your broker to execute ONLY at your specified price (₹3,800) or better (lower), guaranteeing that you will never overpay."
      },
      {
        "id": "q6",
        "type": "numerical",
        "topic": "Candlestick Range Calculation",
        "question": "Numerical Candlestick Challenge: A daily candle for Infosys shows: Open = ₹1,450, High = ₹1,510, Low = ₹1,440, Close = ₹1,495. What is the total session price range (High minus Low) in Rupees?",
        "prompt": "Calculate Total Range = High - Low",
        "correctValue": 70,
        "unit": "₹",
        "tolerance": 0,
        "hint": "₹1,510 (High) - ₹1,440 (Low) = ₹70.",
        "explanation": "The total candle range is High - Low = ₹1,510 - ₹1,440 = ₹70. The real body range is Close - Open = ₹1,495 - ₹1,450 = ₹45."
      },
      {
        "id": "q7",
        "type": "chart",
        "topic": "Interactive Candlestick Interpretation",
        "chartType": "candlestick_ohlc",
        "question": "Visual Candlestick Challenge: Look at the Japanese Candlestick below with: Open = ₹200, High = ₹225, Low = ₹195, Close = ₹220. Which part is indicated by the line stretching from ₹220 to ₹225?",
        "chartData": {
          "open": 200,
          "high": 225,
          "low": 195,
          "close": 220,
          "highlightRange": [
            220,
            225
          ]
        },
        "options": [
          {
            "text": "Upper Shadow (Wick) — showing highest price reached before mild selling pullback",
            "correct": true
          },
          {
            "text": "The Real Body of the candle",
            "correct": false
          },
          {
            "text": "The Lower Shadow (Tail)",
            "correct": false
          },
          {
            "text": "The Volume profile indicator",
            "correct": false
          }
        ],
        "explanation": "The thin line between the close (₹220) and high (₹225) is the Upper Shadow/Wick. It shows buyers drove prices up to ₹225, but some profit-taking pushed it back to close at ₹220."
      }
    ]
  },
  "stock_m4": {
    "moduleId": "stock_m4",
    "courseId": "stock_fundamentals",
    "moduleNumber": 4,
    "title": "Stock Market Fundamentals: Module 4 Assessment",
    "moduleName": "Corporate Actions & Shareholder Returns",
    "passingScore": 80,
    "xpReward": 150,
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "topic": "Ex-Dividend Date",
        "question": "To be eligible to receive a declared corporate cash dividend, by when must you purchase the shares?",
        "options": [
          {
            "text": "On the Payment Date",
            "correct": false
          },
          {
            "text": "At least one day before the Ex-Dividend Date",
            "correct": true
          },
          {
            "text": "On or after the Ex-Dividend Date",
            "correct": false
          },
          {
            "text": "Exactly on the Record Date at 5:00 PM",
            "correct": false
          }
        ],
        "explanation": "Because trades take T+1 business days to settle, you must buy BEFORE the Ex-Dividend Date so your name is recorded in the official depositories on the Record Date."
      },
      {
        "id": "q2",
        "type": "mcq",
        "topic": "Stock Splits",
        "question": "If a company announces a 2:1 stock split, what happens to your total holding value immediately after the split?",
        "options": [
          {
            "text": "Your holding value doubles immediately",
            "correct": false
          },
          {
            "text": "Your holding value is cut in half",
            "correct": false
          },
          {
            "text": "Your holding value remains exactly the same (you own 2x shares at half the price)",
            "correct": true
          },
          {
            "text": "You must pay tax on the newly created shares",
            "correct": false
          }
        ],
        "explanation": "A stock split divides existing shares into smaller units to improve retail affordability. You receive twice as many shares, but each share is priced at half, keeping total value neutral."
      },
      {
        "id": "q3",
        "type": "mcq",
        "topic": "Bonus Shares",
        "question": "How are Bonus Shares funded by a company?",
        "options": [
          {
            "text": "By taking a bank loan from commercial banks",
            "correct": false
          },
          {
            "text": "By capitalizing accumulated free reserves and retained earnings into share capital",
            "correct": true
          },
          {
            "text": "By charging existing shareholders a nominal subscription fee",
            "correct": false
          },
          {
            "text": "By selling company machinery",
            "correct": false
          }
        ],
        "explanation": "Bonus shares are issued free of cost to existing shareholders by converting accumulated cash reserves on the balance sheet into equity share capital."
      },
      {
        "id": "q4",
        "type": "mcq",
        "topic": "Share Buybacks",
        "question": "Why do companies like TCS and Infosys execute share buybacks?",
        "options": [
          {
            "text": "To reduce outstanding shares, boost Earnings Per Share (EPS), and return excess cash tax-efficiently",
            "correct": true
          },
          {
            "text": "Because the company is running out of money and closing down",
            "correct": false
          },
          {
            "text": "To transfer company ownership directly to the government",
            "correct": false
          },
          {
            "text": "To prevent retail shareholders from attending AGMs",
            "correct": false
          }
        ],
        "explanation": "Buybacks extinguish shares from the market, concentrating company earnings across fewer shares (higher EPS) and signaling management confidence in undervaluation."
      },
      {
        "id": "q5",
        "type": "mcq",
        "topic": "Ex-Date Price Adjustment",
        "question": "What typically happens to a stock's market price on its Ex-Dividend morning?",
        "options": [
          {
            "text": "It opens higher by 10%",
            "correct": false
          },
          {
            "text": "It automatically adjusts downward by approximately the dividend payout per share",
            "correct": true
          },
          {
            "text": "It is halted from trading for the entire session",
            "correct": false
          },
          {
            "text": "It doubles in value",
            "correct": false
          }
        ],
        "explanation": "Since the dividend cash has left the company's balance sheet and new buyers are no longer eligible for that payout, the market price naturally adjusts down by the dividend amount."
      },
      {
        "id": "q6",
        "type": "numerical",
        "topic": "Dividend Yield Calculation",
        "question": "Numerical Dividend Challenge: A stock trades at ₹250 per share. Over the past 12 months, the company paid a total dividend of ₹12.50 per share. What is the annual Dividend Yield as a percentage?",
        "prompt": "Calculate Dividend Yield = (Dividend Per Share / Share Price) × 100",
        "correctValue": 5,
        "unit": "%",
        "tolerance": 0.1,
        "hint": "(₹12.50 / ₹250) × 100 = 5.0%.",
        "explanation": "Dividend Yield = (₹12.50 / ₹250) × 100 = 5.0%. A 5% yield provides strong cash flow returns in addition to potential stock price appreciation."
      },
      {
        "id": "q7",
        "type": "chart",
        "topic": "Stock Split Value Neutrality",
        "chartType": "split_comparison",
        "question": "Visual Comparison Challenge: Inspect the Pre-Split vs Post-Split chart below for a 1:2 split. What happened to the Shareholder Net Worth?",
        "chartData": {
          "preSplit": {
            "shares": 50,
            "price": 1000,
            "netWorth": 50000
          },
          "postSplit": {
            "shares": 100,
            "price": 500,
            "netWorth": 50000
          }
        },
        "options": [
          {
            "text": "Net Worth remains unchanged at ₹50,000 (50 × ₹1000 = 100 × ₹500)",
            "correct": true
          },
          {
            "text": "Net Worth increased to ₹1,00,000",
            "correct": false
          },
          {
            "text": "Net Worth dropped because share price fell to ₹500",
            "correct": false
          },
          {
            "text": "The investor lost 50% of their investment",
            "correct": false
          }
        ],
        "explanation": "Stock splits are purely mathematical subdivisions. While the number of shares doubles to 100, the price halves to ₹500, resulting in the exact same net worth of ₹50,000."
      }
    ]
  },
  "stock_m5": {
    "moduleId": "stock_m5",
    "courseId": "stock_fundamentals",
    "moduleNumber": 5,
    "title": "Stock Market Fundamentals: Module 5 Assessment",
    "moduleName": "Safe Investing & The Compounding Engine",
    "passingScore": 80,
    "xpReward": 150,
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "topic": "Risk-Return Tradeoff",
        "question": "What is the foundational law of financial markets regarding risk and return?",
        "options": [
          {
            "text": "High guaranteed returns exist with zero financial risk if you find the right tips",
            "correct": false
          },
          {
            "text": "Higher potential return mathematically requires taking on higher uncertainty and potential volatility",
            "correct": true
          },
          {
            "text": "Bonds always outperform equities over 20-year horizons",
            "correct": false
          },
          {
            "text": "Penny stocks are safer than blue-chip companies",
            "correct": false
          }
        ],
        "explanation": "There is no free lunch in finance. To achieve returns that outpace inflation, investors must accept price volatility and business uncertainty."
      },
      {
        "id": "q2",
        "type": "mcq",
        "topic": "Inflation Impact",
        "question": "If consumer price inflation is 6% per annum and your savings account earns 3% interest, what is your REAL purchasing power return?",
        "options": [
          {
            "text": "+9% gain",
            "correct": false
          },
          {
            "text": "-3% net loss in purchasing power",
            "correct": true
          },
          {
            "text": "Zero impact",
            "correct": false
          },
          {
            "text": "+3% gain",
            "correct": false
          }
        ],
        "explanation": "Real Return = Nominal Return (3%) - Inflation (6%) = -3%. Keeping long-term wealth in low-interest cash guarantees loss of purchasing power over time."
      },
      {
        "id": "q3",
        "type": "mcq",
        "topic": "Systematic Investment Plan (SIP)",
        "question": "How does a monthly SIP (Systematic Investment Plan) benefit retail investors during market downturns?",
        "options": [
          {
            "text": "It cancels all your investments automatically during a crash",
            "correct": false
          },
          {
            "text": "Rupee Cost Averaging: Your fixed monthly amount buys MORE units at lower prices",
            "correct": true
          },
          {
            "text": "It guarantees that you never experience a negative portfolio month",
            "correct": false
          },
          {
            "text": "It doubles your bank interest rate",
            "correct": false
          }
        ],
        "explanation": "Rupee Cost Averaging means that when the market drops, your fixed monthly SIP buys more shares/units at discounted valuations, lowering your average cost."
      },
      {
        "id": "q4",
        "type": "mcq",
        "topic": "Emergency Fund First",
        "question": "Before investing significant money into the stock market, what should every beginner establish first?",
        "options": [
          {
            "text": "A high-leverage intraday trading account",
            "correct": false
          },
          {
            "text": "An emergency fund covering 6-12 months of living expenses in safe, liquid instruments",
            "correct": true
          },
          {
            "text": "A personal loan to buy hyped IPO stocks",
            "correct": false
          },
          {
            "text": "An expensive paid stock advisory subscription",
            "correct": false
          }
        ],
        "explanation": "Without an emergency buffer, unexpected life expenses (medical, job loss) will force you to panic-sell stocks at bad market lows, sabotaging compounding."
      },
      {
        "id": "q5",
        "type": "mcq",
        "topic": "Time Horizon",
        "question": "Why is a long investment time horizon (7+ years) the ultimate antidote to equity volatility?",
        "options": [
          {
            "text": "Over short terms, market prices fluctuate wildly on noise, but over long terms they reflect corporate earnings growth",
            "correct": true
          },
          {
            "text": "Because stock exchanges forgive all losses after 7 years",
            "correct": false
          },
          {
            "text": "Government laws mandate that all stocks must be profitable after 7 years",
            "correct": false
          },
          {
            "text": "Short-term trading has lower tax rates than long-term investing",
            "correct": false
          }
        ],
        "explanation": "In the short run, the market is a voting machine driven by headlines and sentiment; in the long run, it is a weighing machine that tracks business earnings."
      },
      {
        "id": "q6",
        "type": "numerical",
        "topic": "Rule of 72 Compounding",
        "question": "Numerical Compounding Challenge: Using the famous financial 'Rule of 72' (Years to Double = 72 ÷ Annual Return %), if an equity index portfolio compounds at an average rate of 12% per year, how many years will it take for your invested capital to double?",
        "prompt": "Calculate Years to Double = 72 / 12",
        "correctValue": 6,
        "unit": "Years",
        "tolerance": 0,
        "hint": "72 divided by 12 = 6 Years.",
        "explanation": "By the Rule of 72: 72 ÷ 12% = 6 Years. An investment of ₹1,00,000 at 12% CAGR doubles to ₹2,00,000 in 6 years, and to ₹4,00,000 in 12 years."
      },
      {
        "id": "q7",
        "type": "chart",
        "topic": "Compounding Growth Curve",
        "chartType": "compounding_hockey_stick",
        "question": "Visual Wealth Growth Challenge: Inspect the 30-year Compounding Curve below. In which phase does the overwhelming majority of total wealth accumulation occur?",
        "chartData": {
          "year10": {
            "invested": 1200000,
            "wealth": 2320000,
            "interestShare": "48%"
          },
          "year20": {
            "invested": 2400000,
            "wealth": 9990000,
            "interestShare": "76%"
          },
          "year30": {
            "invested": 3600000,
            "wealth": 35300000,
            "interestShare": "90%"
          }
        },
        "options": [
          {
            "text": "Years 20 to 30 (The Exponential Hockey Stick phase, where compounding on past gains dwarfs total contributions)",
            "correct": true
          },
          {
            "text": "Years 1 to 5 (Where initial cash contributions are made)",
            "correct": false
          },
          {
            "text": "Growth is completely linear with zero compounding effect",
            "correct": false
          },
          {
            "text": "Years 5 to 10",
            "correct": false
          }
        ],
        "explanation": "Compounding is an exponential hockey stick. In years 20 to 30, the returns generated on past returns (₹2.5+ Crores) dramatically exceed the total money invested (₹36 Lakhs)."
      }
    ]
  }
};
export const LEARNING_HUB_DB = [
  {
    "id": "verified_stock_hindi_1",
    "title": "What is a Share? (Hindi) | Stock Market for Beginners",
    "creator": "Samco Securities",
    "channel": "Samco Securities",
    "youtubeId": "Hamu6UGrFFE",
    "embedUrl": "https://www.youtube-nocookie.com/embed/Hamu6UGrFFE",
    "watchUrl": "https://www.youtube.com/watch?v=Hamu6UGrFFE",
    "thumbnail": "https://i.ytimg.com/vi/Hamu6UGrFFE/hqdefault.jpg",
    "category": "Stock Market for Beginners",
    "level": "Beginner",
    "language": "Hindi",
    "duration": "Short Lesson",
    "verifiedSource": true,
    "verifiedDate": "2026-11-08",
    "description": "Learn what a share represents and why it means fractional company ownership.",
    "keyTakeaways": [
      "What a share means",
      "Ownership vs lending",
      "Dividends are not guaranteed"
    ]
  },
  {
    "id": "verified_stock_hindi_2",
    "title": "Basics of Share Market (Hindi) | Stock Market for Beginners",
    "creator": "Samco Securities",
    "channel": "Samco Securities",
    "youtubeId": "28U8FvJZIiA",
    "embedUrl": "https://www.youtube-nocookie.com/embed/28U8FvJZIiA",
    "watchUrl": "https://www.youtube.com/watch?v=28U8FvJZIiA",
    "thumbnail": "https://i.ytimg.com/vi/28U8FvJZIiA/hqdefault.jpg",
    "category": "Stock Market for Beginners",
    "level": "Beginner",
    "language": "Hindi",
    "duration": "35+ min",
    "verifiedSource": true,
    "verifiedDate": "2026-11-08",
    "description": "Detailed basics of shares, public listings, exchanges, brokers and Demat accounts.",
    "keyTakeaways": [
      "Share ownership",
      "IPO fundamentals",
      "NSE and BSE basics"
    ]
  },
  {
    "id": "verified_exchanges_1",
    "title": "How Stock Exchanges Work in India",
    "creator": "Zerodha",
    "channel": "Zerodha",
    "youtubeId": "4pjtvrYn714",
    "embedUrl": "https://www.youtube-nocookie.com/embed/4pjtvrYn714",
    "watchUrl": "https://www.youtube.com/watch?v=4pjtvrYn714",
    "thumbnail": "https://i.ytimg.com/vi/4pjtvrYn714/hqdefault.jpg",
    "category": "Stock Market for Beginners",
    "level": "Beginner",
    "language": "English",
    "duration": "Short Lesson",
    "verifiedSource": true,
    "verifiedDate": "2026-11-08",
    "description": "Introduction to NSE/BSE, stock exchanges, price discovery and order placement.",
    "keyTakeaways": [
      "NSE and BSE",
      "Order types",
      "Order placement"
    ]
  },
  {
    "id": "verified_candlesticks_1",
    "title": "The Right Way to Use Candlestick Patterns When Trading",
    "creator": "Zerodha Varsity",
    "channel": "Zerodha Varsity",
    "youtubeId": "z0Rwoz6PduM",
    "embedUrl": "https://www.youtube-nocookie.com/embed/z0Rwoz6PduM",
    "watchUrl": "https://www.youtube.com/watch?v=z0Rwoz6PduM",
    "thumbnail": "https://i.ytimg.com/vi/z0Rwoz6PduM/hqdefault.jpg",
    "category": "Technical Analysis",
    "level": "Intermediate",
    "language": "English",
    "duration": "Short Lesson",
    "verifiedSource": true,
    "verifiedDate": "2026-11-08",
    "description": "Interpret candlestick price action without memorizing every pattern.",
    "keyTakeaways": [
      "Price action",
      "Candlestick context",
      "Pattern limitations"
    ]
  }
];

// 2. Lookup Indexes
const coursesMap = new Map();
const modulesMap = new Map();
const lessonsMap = new Map();
const lessonToCourseModuleMap = new Map();

COURSES_DB.forEach(course => {
  coursesMap.set(course.id, course);
  if (course.modules) {
    course.modules.forEach(mod => {
      modulesMap.set(mod.id, { ...mod, courseId: course.id });
      if (mod.lessons) {
        mod.lessons.forEach(l => {
          if (!lessonToCourseModuleMap.has(l.id) || course.id === "stock_fundamentals") { lessonToCourseModuleMap.set(l.id, { courseId: course.id, moduleId: mod.id }); }
        });
      }
    });
  }
});

LESSONS_DB.forEach(lesson => {
  lessonsMap.set(lesson.id, lesson);
});

// 3. Central Registry Service API
export function getAllCourses() {
  return COURSES_DB;
}

export function getCourseById(courseId) {
  if (!courseId) return null;
  return coursesMap.get(courseId) || COURSES_DB.find(c => c.id === courseId) || null;
}

export function getModulesByCourseId(courseId) {
  const course = getCourseById(courseId);
  return course ? course.modules || [] : [];
}

export function getModuleById(moduleId) {
  if (!moduleId) return null;
  return modulesMap.get(moduleId) || null;
}

export function getLessonById(lessonId) {
  if (!lessonId) return null;
  return lessonsMap.get(lessonId) || null;
}

export function getCourseAndModuleForLesson(lessonId) {
  const mapping = lessonToCourseModuleMap.get(lessonId);
  if (!mapping) return null;
  return {
    course: getCourseById(mapping.courseId),
    module: getModuleById(mapping.moduleId)
  };
}

export function resolveValidLessonRoute(lessonId) {
  return `lesson.html?id=${encodeURIComponent(lessonId || "stock_basics_1")}`;
}

export function isCourseAvailable(courseId) {
  // Course 1 is flagship and always open; subsequent courses unlock via progression
  return Boolean(getCourseById(courseId));
}

export function getAssessmentByModuleId(moduleId) {
  return MODULES_ASSESSMENT_DB[moduleId] || null;
}

export function getLearningHubVideos() {
  return LEARNING_HUB_DB;
}

// 4. Registry Object
export const TradeXPCourseRegistry = {
  COURSES_DB,
  LESSONS_DB,
  MODULES_ASSESSMENT_DB,
  LEARNING_HUB_DB,
  getAllCourses,
  getCourseById,
  getModulesByCourseId,
  getModuleById,
  getLessonById,
  getCourseAndModuleForLesson,
  resolveValidLessonRoute,
  isCourseAvailable,
  getAssessmentByModuleId,
  getLearningHubVideos
};

// 5. Global Window & Node Environment Compatibility
if (typeof window !== "undefined") {
  window.COURSES_DB = COURSES_DB;
  window.LESSONS_DB = LESSONS_DB;
  window.MODULES_ASSESSMENT_DB = MODULES_ASSESSMENT_DB;
  window.LEARNING_HUB_DB = LEARNING_HUB_DB;
  window.TradeXPCourseRegistry = TradeXPCourseRegistry;
}

if (typeof globalThis !== "undefined") {
  globalThis.COURSES_DB = COURSES_DB;
  globalThis.LESSONS_DB = LESSONS_DB;
  globalThis.MODULES_ASSESSMENT_DB = MODULES_ASSESSMENT_DB;
  globalThis.LEARNING_HUB_DB = LEARNING_HUB_DB;
  globalThis.TradeXPCourseRegistry = TradeXPCourseRegistry;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = TradeXPCourseRegistry;
}

export default TradeXPCourseRegistry;
