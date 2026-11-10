/**
 * Standalone Lesson: Income Statements Explained (fund_analysis_4)
 */

export const lessonData = {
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
};

export default lessonData;
