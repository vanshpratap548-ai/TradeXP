/**
 * Lesson: Position Sizing (risk_mgmt_1)
 * Module: stock_m5 | Course: stock_fundamentals
 */

export const lessonData = {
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
};

export default lessonData;
