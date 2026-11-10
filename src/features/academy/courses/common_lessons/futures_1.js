/**
 * Standalone Lesson: What is a Future Contract? (futures_1)
 */

export const lessonData = {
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
};

export default lessonData;
