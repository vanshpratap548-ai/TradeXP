/**
 * Standalone Lesson: Analyzing Simulated Trades (paper_trade_3)
 */

export const lessonData = {
  "id": "paper_trade_3",
  "title": "Analyzing Simulated Trades",
  "module": "Paper Trading",
  "xp": 50,
  "difficulty": "Intermediate",
  "timeEst": "4 Mins",
  "badgeName": "Journal Keeper",
  "badgeIcon": "📓",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "Trading is a game of statistics. To know if you are ready for real money, look at your simulator metrics. A trading journal is your mirror.",
      "illustration": "📓"
    },
    {
      "type": "scenario",
      "situation": "You check your trading log. You had 10 trades: 4 wins (each ₹2,000) and 6 losses (each ₹500).",
      "question": "Are you ready to trade real money?",
      "options": [
        {
          "text": "No, you lost most of your trades",
          "correct": false,
          "feedback": "No! Win rate is only 40%, but your profit is positive. Look at the net value!"
        },
        {
          "text": "Yes, your net profit is positive (₹5,000)",
          "correct": true,
          "feedback": "Correct! Your win rate is 40% but R:R is 1:4, making you profitable. This shows readiness."
        },
        {
          "text": "Only if you reach a 90% win rate",
          "correct": false,
          "feedback": "No! 90% win rate is virtually impossible. 40% with good R:R is excellent."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Review journal metrics. Win rate: 50%. Average Win: ₹1,500. Average Loss: ₹500. Target profit: ₹1000.",
      "symbol": "STATS_CHECK",
      "initialPrice": 100,
      "balance": 10000,
      "targetProfit": 1000,
      "events": [
        {
          "price": 100,
          "news": "Journal review active."
        },
        {
          "price": 100,
          "news": "Win Rate: 50%. Profit factor: 3.0."
        },
        {
          "price": 100,
          "news": "Max Drawdown: 8%. Well within limits."
        },
        {
          "price": 100,
          "news": "System validates profitability! Target met!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the metrics to their formulas.",
      "items": [
        {
          "id": "winrate",
          "label": "Win Rate",
          "matchId": "def_wr"
        },
        {
          "id": "profitfactor",
          "label": "Profit Factor",
          "matchId": "def_pf"
        }
      ],
      "zones": [
        {
          "id": "def_wr",
          "text": "Total Winning Trades / Total Executed Trades x 100"
        },
        {
          "id": "def_pf",
          "text": "Gross Profits / Gross Losses. Should be >1.5"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each metric to understand its meaning.",
      "cards": [
        {
          "title": "Drawdown",
          "emoji": "📉",
          "reveal": "The peak-to-trough decline in your capital balance. Measures risk exposure."
        },
        {
          "title": "Expectancy",
          "emoji": "🔮",
          "reveal": "Average profit you expect to make per trade (includes win rate and sizes)."
        },
        {
          "title": "Over-Trading",
          "emoji": "🚨",
          "reveal": "Executing too many trades out of boredom or revenge. Destroys performance."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the journal metric to its target value.",
      "pairs": [
        {
          "leftId": "pf",
          "leftText": "Profit Factor",
          "rightId": "GREATER_1_5",
          "rightText": "GREATER_1_5"
        },
        {
          "leftId": "dd",
          "leftText": "Max Drawdown",
          "rightId": "LESS_10_PCT",
          "rightText": "LESS_10_PCT"
        },
        {
          "leftId": "trades",
          "leftText": "Trades Per Day",
          "rightId": "LESS_THAN_3",
          "rightText": "LESS_THAN_3"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What is the primary indicator of a trading system's health?",
      "options": [
        {
          "text": "Having a 100% win rate",
          "correct": false
        },
        {
          "text": "Positive expectancy over a large sample of trades",
          "correct": true
        },
        {
          "text": "Making ₹10,000 on day one",
          "correct": false
        }
      ],
      "explanation": "Expectancy combines win rate and average win/loss sizes to show average payout per trade."
    },
    {
      "type": "trading_challenge",
      "title": "The Revenge Trade Temptation",
      "description": "You just lost 3 simulator trades in a row (-₹1,500 total). You feel angry and want to prove the market wrong. What is your move?",
      "choices": [
        {
          "text": "Shut down the app and review your logs tomorrow",
          "outcome": "Excellent discipline. Revenge trading leads to emotional decisions and account destruction.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Double your trade size to recover losses instantly",
          "outcome": "Disastrous. You trade out of anger, lose a 4th time, and double your losses (-₹4,500).",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Take a break, drink water, and follow your set plan",
          "outcome": "Correct. Restoring emotional equilibrium is essential before executing further trades.",
          "correct": true,
          "xp": 15
        }
      ]
    }
  ]
};

export default lessonData;
