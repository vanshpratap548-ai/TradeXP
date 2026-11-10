/**
 * Standalone Lesson: Futures Expiry & Settlement (futures_4)
 */

export const lessonData = {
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
};

export default lessonData;
