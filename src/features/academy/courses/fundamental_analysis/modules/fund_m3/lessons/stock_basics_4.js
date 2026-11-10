/**
 * Lesson: Operating Margins & Pricing Power (stock_basics_4)
 * Module: fund_m3 | Course: fundamental_analysis
 */

export const lessonData = {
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
};

export default lessonData;
