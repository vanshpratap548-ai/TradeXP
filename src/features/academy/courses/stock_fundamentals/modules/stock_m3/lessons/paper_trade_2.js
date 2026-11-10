/**
 * Lesson: Market vs Limit Orders (paper_trade_2)
 * Module: stock_m3 | Course: stock_fundamentals
 */

export const lessonData = {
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
};

export default lessonData;
