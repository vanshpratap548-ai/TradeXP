/**
 * Standalone Lesson: Margin & Leverage (futures_2)
 */

export const lessonData = {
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
};

export default lessonData;
