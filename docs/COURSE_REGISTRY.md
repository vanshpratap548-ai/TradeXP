# TradeXP V7 — Course Registry & Curriculum Architecture

This document provides the authoritative inventory and specifications for all 6 courses within the TradeXP Learning Academy.
Every course has a dedicated folder under `src/features/academy/courses/` containing its modular curriculum hierarchy (`course.js`, `modules/<module_id>/module.js`, `lessons/<lesson_id>.js`, `assessment.js`).

---

## Course Catalog Summary

| # | Course ID | Course Title | Level | Modules | Lessons | Folder Path | Implementation Status |
|---|---|---|---|---|---|---|---|
| 1 | `stock_fundamentals` | **Stock Market Fundamentals** | Beginner | 5 | 15 | `src/features/academy/courses/stock_fundamentals/` | Production-Ready (Flagship) |
| 2 | `technical_analysis` | **Technical Analysis & Candlestick Patterns** | Intermediate | 4 | 12 | `src/features/academy/courses/technical_analysis/` | Curriculum Ready |
| 3 | `fundamental_analysis` | **Fundamental Analysis & Company Valuation** | Intermediate | 4 | 12 | `src/features/academy/courses/fundamental_analysis/` | Curriculum Ready |
| 4 | `financial_statements` | **Financial Statements & Ratio Analysis** | Beginner-Intermediate | 4 | 12 | `src/features/academy/courses/financial_statements/` | Curriculum Ready |
| 5 | `portfolio_management` | **Portfolio Management & Diversification** | Intermediate-Advanced | 4 | 12 | `src/features/academy/courses/portfolio_management/` | Curriculum Ready |
| 6 | `trading_psychology` | **Trading Psychology & Risk Management** | Advanced | 4 | 12 | `src/features/academy/courses/trading_psychology/` | Curriculum Ready |

---

## Detailed Course Breakdown

### 1. Stock Market Fundamentals (`stock_fundamentals`)

- **Level**: Beginner
- **Duration**: 80 Mins
- **XP Reward**: 1500 XP
- **Badge**: Flagship Course
- **Description**: The complete zero-to-hero journey for Indian and global stock markets. Master fractional equity ownership, order matching, depositories, candlesticks, corporate actions, and wealth compounding.
- **Directory**: `src/features/academy/courses/stock_fundamentals/`

#### Modules & Curriculum:

##### Module 1: Introduction to Equities & Shares (`stock_m1`)
- **Duration**: 15 Mins | **XP**: 300 XP
- **Description**: Understand business ownership, major market indices, and the mechanics of Initial Public Offerings.
- **Assessment ID**: `stock_m1_assessment`
- **Lessons**:
  - `stock_basics_1`: **What is a Stock?** (5 Mins · 50 XP)
  - `stock_basics_2`: **Stock Exchanges & Indices** (4 Mins · 50 XP)
  - `stock_basics_3`: **Understanding IPOs** (4 Mins · 50 XP)

##### Module 2: Market Ecosystem & Key Participants (`stock_m2`)
- **Duration**: 15 Mins | **XP**: 300 XP
- **Description**: Explore SEBI, financial intermediaries, depositories and the process of opening a Demat account.
- **Assessment ID**: `stock_m2_assessment`
- **Lessons**:
  - `mkt_eco_1`: **SEBI & Market Regulators** (4 Mins · 50 XP)
  - `mkt_eco_2`: **Financial Intermediaries** (4 Mins · 50 XP)
  - `mkt_eco_3`: **Opening a Demat Account** (4 Mins · 50 XP)

##### Module 3: Order Types, Candlesticks & Price Charts (`stock_m3`)
- **Duration**: 18 Mins | **XP**: 300 XP
- **Description**: Understand market and limit orders, read the anatomy of a candlestick, and get introduced to price charts.
- **Assessment ID**: `stock_m3_assessment`
- **Lessons**:
  - `paper_trade_2`: **Market vs Limit Orders** (5 Mins · 50 XP)
  - `candlesticks_1`: **Reading a Single Candle** (6 Mins · 50 XP)
  - `tech_analysis_1`: **Intro to Charts** (5 Mins · 50 XP)

##### Module 4: Corporate Actions & Shareholder Returns (`stock_m4`)
- **Duration**: 16 Mins | **XP**: 300 XP
- **Description**: Calculate dividend yields, understand ex-dates, and decode stock splits, bonus shares, rights issues, and share buybacks.
- **Assessment ID**: `stock_m4_assessment`
- **Lessons**:
  - `stock_basics_4`: **Dividends & Corporate Actions** (5 Mins · 50 XP)
  - `corp_act_2`: **Stock Splits, Face Value & Bonus Shares** (5 Mins · 50 XP)
  - `corp_act_3`: **Rights Issues & Share Buybacks** (5 Mins · 50 XP)

##### Module 5: Position Sizing & The Compounding Engine (`stock_m5`)
- **Duration**: 16 Mins | **XP**: 300 XP
- **Description**: Understand position sizing, the power of compounding and a beginner-friendly investment checklist.
- **Assessment ID**: `stock_m5_assessment`
- **Lessons**:
  - `risk_mgmt_1`: **Position Sizing** (5 Mins · 50 XP)
  - `invest_comp_2`: **The Compounding Engine & Time Horizon** (5 Mins · 50 XP)
  - `invest_comp_3`: **Building Your First Investment Checklist** (5 Mins · 50 XP)

---

### 2. Technical Analysis & Candlestick Patterns (`technical_analysis`)

- **Level**: Intermediate
- **Duration**: 60 Mins
- **XP Reward**: 950 XP
- **Badge**: Core Skill
- **Description**: Decode market psychology through price action, Japanese candlesticks, support-resistance dynamics, and institutional volume.
- **Directory**: `src/features/academy/courses/technical_analysis/`

#### Modules & Curriculum:

##### Module 1: Foundation of Price Action (`tech_m1`)
- **Duration**: 15 Mins | **XP**: 220 XP
- **Description**: Dow Theory principles, trend identification (higher highs, lower lows), and timeframe selection.
- **Assessment ID**: `tech_m1_assessment`
- **Lessons**:
  - `tech_1`: **Intro to Technical Analysis** (5 Mins · 50 XP)
  - `tech_2`: **Support and Resistance Zones** (5 Mins · 50 XP)
  - `tech_3`: **Trendlines and Channels** (5 Mins · 50 XP)

##### Module 2: Japanese Candlestick Psychology (`tech_m2`)
- **Duration**: 15 Mins | **XP**: 230 XP
- **Description**: Anatomy of Hammer, Shooting Star, Bullish Engulfing, Morning Star, and Doji formations.
- **Assessment ID**: `tech_m2_assessment`
- **Lessons**:
  - `candlestick_1`: **Single Candlestick Patterns** (5 Mins · 50 XP)
  - `candlestick_2`: **Multi-Candlestick Patterns** (5 Mins · 50 XP)
  - `candlestick_3`: **Candlestick Trading Strategies** (5 Mins · 50 XP)

##### Module 3: Momentum & Trend Indicators (`tech_m3`)
- **Duration**: 15 Mins | **XP**: 240 XP
- **Description**: Relative Strength Index (RSI), Exponential Moving Averages (EMA 20/50/200), and MACD crossovers.
- **Assessment ID**: `tech_m3_assessment`
- **Lessons**:
  - `tech_4`: **Moving Averages (SMA & EMA)** (5 Mins · 50 XP)
  - `paper_1`: **RSI Divergence & Overbought Signals** (5 Mins · 50 XP)
  - `paper_3`: **MACD & Volume Convergence** (5 Mins · 50 XP)

##### Module 4: Chart Patterns & Trade Setups (`tech_m4`)
- **Duration**: 15 Mins | **XP**: 260 XP
- **Description**: Head and Shoulders, Double Tops/Bottoms, Flags, Pennants, and Risk-to-Reward trade planning.
- **Assessment ID**: `tech_m4_assessment`
- **Lessons**:
  - `risk_1`: **Reversal Chart Patterns** (5 Mins · 50 XP)
  - `risk_2`: **Continuation Patterns & Breakouts** (5 Mins · 50 XP)
  - `risk_3`: **Executing High-Probability Setups** (5 Mins · 50 XP)

---

### 3. Fundamental Analysis & Company Valuation (`fundamental_analysis`)

- **Level**: Intermediate
- **Duration**: 50 Mins
- **XP Reward**: 900 XP
- **Badge**: Value Master
- **Description**: Analyze businesses like Warren Buffett and institutional analysts. Uncover economic moats, calculate intrinsic value, and spot undervalued gems.
- **Directory**: `src/features/academy/courses/fundamental_analysis/`

#### Modules & Curriculum:

##### Module 1: Business Model & Competitive Moats (`fund_m1`)
- **Duration**: 12 Mins | **XP**: 200 XP
- **Description**: Evaluating management integrity, pricing power, and competitive advantages.
- **Assessment ID**: `fund_m1_assessment`
- **Lessons**:
  - `fund_4`: **Economic Moats & Competitive Edge** (4 Mins · 50 XP)
  - `stock_basics_1`: **Industry Analysis & TAM** (4 Mins · 50 XP)
  - `stock_basics_2`: **Corporate Governance Checklist** (4 Mins · 50 XP)

##### Module 2: Key Valuation Metrics (P/E, P/B, PEG) (`fund_m2`)
- **Duration**: 13 Mins | **XP**: 220 XP
- **Description**: Interpreting Price-to-Earnings, Price-to-Book, and PEG ratios against industry peers.
- **Assessment ID**: `fund_m2_assessment`
- **Lessons**:
  - `fund_1`: **P/E and Valuation Ratios** (5 Mins · 50 XP)
  - `mkt_eco_4`: **Market Cap Categories (Large/Mid/Small)** (4 Mins · 50 XP)
  - `fund_2`: **Debt Ratios & Solvency** (4 Mins · 50 XP)

##### Module 3: Profitability & Capital Efficiency (`fund_m3`)
- **Duration**: 12 Mins | **XP**: 230 XP
- **Description**: Return on Equity (ROE), Return on Capital Employed (ROCE), and asset turnover.
- **Assessment ID**: `fund_m3_assessment`
- **Lessons**:
  - `fund_3`: **ROE vs ROCE Explained** (4 Mins · 50 XP)
  - `stock_basics_4`: **Operating Margins & Pricing Power** (4 Mins · 50 XP)
  - `mkt_eco_3`: **Working Capital Cycles** (4 Mins · 50 XP)

##### Module 4: Intrinsic Value & Margin of Safety (`fund_m4`)
- **Duration**: 13 Mins | **XP**: 250 XP
- **Description**: DCF fundamentals, terminal value, and buying with a 30% margin of safety.
- **Assessment ID**: `fund_m4_assessment`
- **Lessons**:
  - `risk_1`: **Concept of Margin of Safety** (4 Mins · 50 XP)
  - `risk_2`: **Discounted Cash Flow (DCF) Basics** (5 Mins · 50 XP)
  - `risk_3`: **Building a Valuation Spreadsheet** (4 Mins · 50 XP)

---

### 4. Financial Statements & Ratio Analysis (`financial_statements`)

- **Level**: Beginner-Intermediate
- **Duration**: 55 Mins
- **XP Reward**: 880 XP
- **Badge**: Forensic Analyst
- **Description**: Decode Balance Sheets, P&L statements, and Cash Flow statements. Detect accounting red flags before institutional selloffs.
- **Directory**: `src/features/academy/courses/financial_statements/`

#### Modules & Curriculum:

##### Module 1: The Balance Sheet: Assets & Liabilities (`fin_m1`)
- **Duration**: 14 Mins | **XP**: 210 XP
- **Description**: Current vs Non-current assets, intangible goodwill, debt obligations, and shareholders' equity.
- **Assessment ID**: `fin_m1_assessment`
- **Lessons**:
  - `fund_2`: **Reading a Balance Sheet** (5 Mins · 50 XP)
  - `stock_basics_1`: **Understanding Net Worth & Book Value** (4 Mins · 50 XP)
  - `stock_basics_4`: **Debt-to-Equity & Current Ratio** (5 Mins · 50 XP)

##### Module 2: Profit & Loss: Revenue to Net Profit (`fin_m2`)
- **Duration**: 14 Mins | **XP**: 220 XP
- **Description**: Topline revenue growth, Gross Margin, EBITDA, Depreciation, and Net Profit after tax (PAT).
- **Assessment ID**: `fin_m2_assessment`
- **Lessons**:
  - `fund_3`: **Profit & Loss Anatomy** (5 Mins · 50 XP)
  - `mkt_eco_1`: **EBITDA vs Operating Profit** (4 Mins · 50 XP)
  - `mkt_eco_2`: **Spotting One-Time Exceptional Items** (5 Mins · 50 XP)

##### Module 3: Cash Flow: The Holy Grail (`fin_m3`)
- **Duration**: 14 Mins | **XP**: 220 XP
- **Description**: Cash flow from operations (CFO), investing cash flow (CapEx), and financing cash flow.
- **Assessment ID**: `fin_m3_assessment`
- **Lessons**:
  - `fund_1`: **Operating vs Free Cash Flow** (5 Mins · 50 XP)
  - `fund_4`: **Capital Expenditures (CapEx)** (4 Mins · 50 XP)
  - `risk_1`: **Why Cash Flow Trumps Paper Profit** (5 Mins · 50 XP)

##### Module 4: Forensic Analysis & Audit Red Flags (`fin_m4`)
- **Duration**: 13 Mins | **XP**: 230 XP
- **Description**: Promoter share pledging, related party transactions, auditor resignations, and inventory spikes.
- **Assessment ID**: `fin_m4_assessment`
- **Lessons**:
  - `risk_2`: **Promoter Pledging Warnings** (4 Mins · 50 XP)
  - `risk_3`: **Related-Party Transaction Risks** (4 Mins · 50 XP)
  - `paper_1`: **Forensic Accounting Checklist** (5 Mins · 50 XP)

---

### 5. Portfolio Management & Diversification (`portfolio_management`)

- **Level**: Intermediate-Advanced
- **Duration**: 45 Mins
- **XP Reward**: 850 XP
- **Badge**: Asset Allocator
- **Description**: Harness Modern Portfolio Theory to maximize risk-adjusted returns through strategic asset allocation and regular rebalancing.
- **Directory**: `src/features/academy/courses/portfolio_management/`

#### Modules & Curriculum:

##### Module 1: Asset Allocation Foundations (`pm_m1`)
- **Duration**: 11 Mins | **XP**: 200 XP
- **Description**: Equity, Debt, Gold, and Cash: Expected returns, volatility profiles, and investment horizons.
- **Assessment ID**: `pm_m1_assessment`
- **Lessons**:
  - `paper_1`: **The 4 Core Asset Classes** (4 Mins · 50 XP)
  - `risk_1`: **Asset Class Correlation Matrix** (4 Mins · 50 XP)
  - `risk_2`: **Age-Based & Goal-Based Allocation** (3 Mins · 50 XP)

##### Module 2: Equity Sector Diversification (`pm_m2`)
- **Duration**: 11 Mins | **XP**: 210 XP
- **Description**: Balancing Cyclical (Auto, Metals) vs Defensive (FMCG, Pharma, IT) sectors.
- **Assessment ID**: `pm_m2_assessment`
- **Lessons**:
  - `fund_4`: **Cyclical vs Defensive Sectors** (4 Mins · 50 XP)
  - `stock_basics_2`: **Market Cap Weighting (Large vs Mid)** (4 Mins · 50 XP)
  - `stock_basics_3`: **Avoiding Concentration Risk** (3 Mins · 50 XP)

##### Module 3: Passive vs Active Investing (`pm_m3`)
- **Duration**: 11 Mins | **XP**: 210 XP
- **Description**: Nifty 50 Index Funds, ETFs, active mutual funds, and total expense ratio (TER) drag.
- **Assessment ID**: `pm_m3_assessment`
- **Lessons**:
  - `stock_basics_2`: **Index Funds & ETFs Explained** (4 Mins · 50 XP)
  - `paper_2`: **Active Fund Alpha vs Beta** (4 Mins · 50 XP)
  - `risk_3`: **The Hidden Cost of Expense Ratios** (3 Mins · 50 XP)

##### Module 4: Rebalancing & Drawdown Control (`pm_m4`)
- **Duration**: 12 Mins | **XP**: 230 XP
- **Description**: Calendar vs Threshold rebalancing, tax-efficient profit booking, and surviving bear markets.
- **Assessment ID**: `pm_m4_assessment`
- **Lessons**:
  - `paper_3`: **The Math of Portfolio Rebalancing** (4 Mins · 50 XP)
  - `mkt_eco_3`: **Managing Drawdowns Emotionally** (4 Mins · 50 XP)
  - `fund_1`: **Tax Harvest Strategies (LTCG/STCG)** (4 Mins · 50 XP)

---

### 6. Trading Psychology & Risk Management (`trading_psychology`)

- **Level**: Advanced
- **Duration**: 40 Mins
- **XP Reward**: 920 XP
- **Badge**: Risk Guardian
- **Description**: Master emotional discipline, conquer FOMO and revenge trading, and enforce strict capital preservation rules.
- **Directory**: `src/features/academy/courses/trading_psychology/`

#### Modules & Curriculum:

##### Module 1: The 1% Capital Preservation Rule (`tp_m1`)
- **Duration**: 10 Mins | **XP**: 220 XP
- **Description**: Why risk management trumps win rate: Asymmetric risk, ruin probabilities, and drawdowns.
- **Assessment ID**: `tp_m1_assessment`
- **Lessons**:
  - `risk_1`: **The 1% Rule Explained** (4 Mins · 50 XP)
  - `risk_2`: **Drawdown Math: Recovering from -50%** (3 Mins · 50 XP)
  - `risk_3`: **Stop-Loss Placement Techniques** (3 Mins · 50 XP)

##### Module 2: Position Sizing & Risk-to-Reward (`tp_m2`)
- **Duration**: 10 Mins | **XP**: 230 XP
- **Description**: Calculating exact quantity based on entry, stop-loss, and capital risk tolerance.
- **Assessment ID**: `tp_m2_assessment`
- **Lessons**:
  - `risk_2`: **Position Sizing Formula** (4 Mins · 50 XP)
  - `risk_1`: **1:2 and 1:3 Risk-to-Reward Math** (3 Mins · 50 XP)
  - `paper_2`: **Trailing Stop Losses for Winners** (3 Mins · 50 XP)

##### Module 3: Cognitive Biases & FOMO Control (`tp_m3`)
- **Duration**: 10 Mins | **XP**: 230 XP
- **Description**: Conquering FOMO, confirmation bias, sunk cost fallacy, and gambler's fallacy.
- **Assessment ID**: `tp_m3_assessment`
- **Lessons**:
  - `risk_3`: **Anatomy of Revenge Trading** (4 Mins · 50 XP)
  - `mkt_eco_3`: **Overcoming Loss Aversion** (3 Mins · 50 XP)
  - `paper_3`: **Trading Rules & Pre-Market Routine** (3 Mins · 50 XP)

##### Module 4: The Professional Trading Journal (`tp_m4`)
- **Duration**: 10 Mins | **XP**: 240 XP
- **Description**: Logging emotional states, setup criteria, execution quality, and post-trade reviews.
- **Assessment ID**: `tp_m4_assessment`
- **Lessons**:
  - `paper_3`: **Building a Trading Journal** (4 Mins · 50 XP)
  - `paper_1`: **Reviewing Weekly Win/Loss Metrics** (3 Mins · 50 XP)
  - `risk_3`: **Developing Trader Zen** (3 Mins · 50 XP)

---

