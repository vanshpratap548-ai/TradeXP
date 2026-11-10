/**
 * Standalone Lesson: Simulator Basics (paper_trade_1)
 */

export const lessonData = {
  "id": "paper_trade_1",
  "title": "Simulator Basics",
  "module": "Paper Trading",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "5 Mins",
  "badgeName": "Paper Pioneer",
  "badgeIcon": "🎮",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "Before risking a single rupee of real money, practice. Paper Trading is virtual trading using live market data but fake capital. It builds muscle memory.",
      "illustration": "🎮"
    },
    {
      "type": "scenario",
      "situation": "You want to test a new trading strategy. You have ₹50,000 cash in savings.",
      "question": "How should you start testing it?",
      "options": [
        {
          "text": "Use your real savings to feel the pressure",
          "correct": false,
          "feedback": "No! Testing unproven strategies with real savings is a recipe for loss."
        },
        {
          "text": "Use a paper trading simulator first",
          "correct": true,
          "feedback": "Correct! Validate your strategy risk-free in a simulator before funding it."
        },
        {
          "text": "Ask a friend to test it for you",
          "correct": false,
          "feedback": "No! You need to build your own execution habits."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Trade paper cash. Buy Tata Steel virtual shares. Target profit: ₹500.",
      "symbol": "TATASTEEL",
      "initialPrice": 120,
      "balance": 10000,
      "targetProfit": 500,
      "events": [
        {
          "price": 120,
          "news": "Virtual cash deposited. Initiating trade."
        },
        {
          "price": 115,
          "news": "Steel demand slows. Buying dip."
        },
        {
          "price": 130,
          "news": "Global steel tariffs announced! Price surges."
        },
        {
          "price": 135,
          "news": "Sell virtual position. Target profit achieved!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the trading modes to their correct attributes.",
      "items": [
        {
          "id": "live",
          "label": "Live Trading",
          "matchId": "def_live"
        },
        {
          "id": "paper",
          "label": "Paper Trading",
          "matchId": "def_paper"
        }
      ],
      "zones": [
        {
          "id": "def_live",
          "text": "Real money, actual financial risk, full emotional stress"
        },
        {
          "id": "def_paper",
          "text": "Virtual cash, zero financial risk, builds strategy habits"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each item to reveal simulator limitations.",
      "cards": [
        {
          "title": "Execution Speed",
          "emoji": "⚡",
          "reveal": "Simulators assume instant fills. In reality, large orders face delays."
        },
        {
          "title": "No Emotion",
          "emoji": "🧠",
          "reveal": "Losing virtual cash is easy. Losing real cash triggers panic and greed."
        },
        {
          "title": "Slippage",
          "emoji": "📉",
          "reveal": "Real trades might execute at slightly worse prices due to market speed."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the trading environment to its core utility.",
      "pairs": [
        {
          "leftId": "sim",
          "leftText": "Simulator",
          "rightId": "STRATEGY_TEST",
          "rightText": "STRATEGY_TEST"
        },
        {
          "leftId": "real",
          "leftText": "Live Terminal",
          "rightId": "CAPITAL_GROWTH",
          "rightText": "CAPITAL_GROWTH"
        },
        {
          "leftId": "journal",
          "leftText": "Trade Journal",
          "rightId": "HABIT_REVIEW",
          "rightText": "HABIT_REVIEW"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What is the main advantage of paper trading?",
      "options": [
        {
          "text": "It pays out tax-free virtual cash dividends",
          "correct": false
        },
        {
          "text": "It allows you to test systems without financial risk",
          "correct": true
        },
        {
          "text": "It guarantees real market returns later",
          "correct": false
        }
      ],
      "explanation": "Paper trading allows risk-free practice to refine rules and muscle memory."
    },
    {
      "type": "trading_challenge",
      "title": "The Emotional Disconnect",
      "description": "You have double your paper trading account in 2 weeks. You feel like a genius and want to instantly open a live trading account with ₹5,000 L.",
      "choices": [
        {
          "text": "Start live trading with a tiny account (₹10,000) first",
          "outcome": "Wise. Emotional stress changes your decisions. Starting small allows you to adapt to real risk.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Deposit all ₹5,00,000 and trade the same sizes",
          "outcome": "Risky. The first loss with real cash causes panic; you ignore your stop loss and face major drawdown.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Keep paper trading for another 3 months to verify consistency",
          "outcome": "Excellent discipline. Verifying performance across different market phases is key.",
          "correct": true,
          "xp": 25
        }
      ]
    }
  ]
};

export default lessonData;
