/**
 * Standalone Lesson: Moving Averages (tech_analysis_4)
 */

export const lessonData = {
  "id": "tech_analysis_4",
  "title": "Moving Averages",
  "module": "Technical Analysis",
  "xp": 50,
  "difficulty": "Intermediate",
  "timeEst": "4 Mins",
  "badgeName": "Average Specialist",
  "badgeIcon": "〰️",
  "slides": [
    {
      "type": "story",
      "character": "Vikram",
      "avatar": "👴",
      "text": "Stock prices swing wildly daily, creating noise. A Moving Average (MA) smooths this price action out by calculating a running average price.",
      "illustration": "〰️"
    },
    {
      "type": "scenario",
      "situation": "You are looking at a 50-day Simple Moving Average (SMA). The current stock price has just crossed above this average line.",
      "question": "What signal does this crossover generate?",
      "options": [
        {
          "text": "Bearish (sell) signal",
          "correct": false,
          "feedback": "No! Crossing above suggests rising momentum."
        },
        {
          "text": "Bullish (buy) signal",
          "correct": true,
          "feedback": "Correct! Price crossing above a moving average suggests bullish momentum is building."
        },
        {
          "text": "No signal; averages are only historical",
          "correct": false,
          "feedback": "No! Crossovers are key technical triggers."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Buy when short-term MA crosses above long-term MA (Golden Cross). Target profit: ₹500.",
      "symbol": "CROSS_TECH",
      "initialPrice": 150,
      "balance": 10000,
      "targetProfit": 500,
      "events": [
        {
          "price": 150,
          "news": "Averages flat. Price consolidation."
        },
        {
          "price": 162,
          "news": "Bullish momentum! Short-term 50 EMA crosses above 200 EMA!"
        },
        {
          "price": 175,
          "news": "Crossover verified. Institutional buyers step in."
        },
        {
          "price": 185,
          "news": "Rally continues. Close position for profit."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the MA types to their definitions.",
      "items": [
        {
          "id": "sma",
          "label": "SMA",
          "matchId": "def_sma"
        },
        {
          "id": "ema",
          "label": "EMA",
          "matchId": "def_ema"
        }
      ],
      "zones": [
        {
          "id": "def_sma",
          "text": "Weighs all days in the period equally (Simple)"
        },
        {
          "id": "def_ema",
          "text": "Weighs recent prices heavier, reacting faster (Exponential)"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each crossover type to learn its market name.",
      "cards": [
        {
          "title": "Golden Cross",
          "emoji": "🟡",
          "reveal": "Short-term MA (e.g. 50-day) crosses above long-term MA (200-day). Strong buy signal."
        },
        {
          "title": "Death Cross",
          "emoji": "💀",
          "reveal": "Short-term MA crosses below long-term MA. Strong sell / crash signal."
        },
        {
          "title": "Support MA",
          "emoji": "🛡️",
          "reveal": "Major MAs (like 50 or 200 SMA) often act as dynamic support levels where price bounces."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the MA signal to the market interpretation.",
      "pairs": [
        {
          "leftId": "gold",
          "leftText": "Golden Cross",
          "rightId": "BULLISH_RUN",
          "rightText": "BULLISH_RUN"
        },
        {
          "leftId": "death",
          "leftText": "Death Cross",
          "rightId": "BEARISH_CRASH",
          "rightText": "BEARISH_CRASH"
        },
        {
          "leftId": "bounce",
          "leftText": "Price at 200 SMA",
          "rightId": "DYNAMIC_SUPPORT",
          "rightText": "DYNAMIC_SUPPORT"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "Why does the EMA react faster to price changes than the SMA?",
      "options": [
        {
          "text": "It uses complex derivatives math",
          "correct": false
        },
        {
          "text": "It places greater weight on recent price data",
          "correct": true
        },
        {
          "text": "It ignores weekends and holidays",
          "correct": false
        }
      ],
      "explanation": "EMA places higher mathematical weight on current days, making it more responsive."
    },
    {
      "type": "trading_challenge",
      "title": "The Death Cross Alert",
      "description": "You own ₹25,000 worth of shares in a banking stock. The 50 SMA has just crossed below the 200 SMA (Death Cross) on the daily chart. What is your move?",
      "choices": [
        {
          "text": "Sell position or hedge. Major downtrend is likely.",
          "outcome": "Correct! The Death Cross is a reliable macro trend reversal signal. The stock falls 15% over the next month.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Buy more. Average down now.",
          "outcome": "Poor choice. You averaged down right into a major bearish wave, amplifying your capital loss.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Ignore. Crossovers are lagging indicators.",
          "outcome": "While they lag, ignoring major crossovers leads to holding through deep drawdowns.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
