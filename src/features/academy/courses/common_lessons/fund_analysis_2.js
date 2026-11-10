/**
 * Standalone Lesson: Quantitative Analysis (P/E Ratio) (fund_analysis_2)
 */

export const lessonData = {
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
};

export default lessonData;
