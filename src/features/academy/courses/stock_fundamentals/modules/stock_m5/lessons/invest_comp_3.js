/**
 * Lesson: Building Your First Investment Checklist (invest_comp_3)
 * Module: stock_m5 | Course: stock_fundamentals
 */

export const lessonData = {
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
};

export default lessonData;
