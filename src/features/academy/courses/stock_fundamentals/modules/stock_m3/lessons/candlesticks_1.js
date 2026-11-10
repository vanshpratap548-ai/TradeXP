/**
 * Lesson: Reading a Single Candle (candlesticks_1)
 * Module: stock_m3 | Course: stock_fundamentals
 */

export const lessonData = {
  "id": "candlesticks_1",
  "title": "Reading a Single Candle",
  "module": "Candlestick Patterns",
  "xp": 50,
  "difficulty": "Intermediate",
  "timeEst": "5 Mins",
  "badgeName": "Candle Reader",
  "badgeIcon": "🕯️",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "A single candlestick tells a story of a battle between bulls (buyers) and bears (sellers). The body is the open-close range. The wicks (shadows) are the extremes.",
      "illustration": "🕯️"
    },
    {
      "type": "scenario",
      "situation": "You observe a candlestick with a very tiny body and long wicks on both the top and bottom.",
      "question": "What does this candle represent?",
      "options": [
        {
          "text": "Aggressive buyers dominated",
          "correct": false,
          "feedback": "No! Equal wicks and a small body show balance, not dominance."
        },
        {
          "text": "Market indecision (Doji)",
          "correct": true,
          "feedback": "Correct! High indecision where opening and closing prices are almost equal is a Doji."
        },
        {
          "text": "Aggressive sellers dominated",
          "correct": false,
          "feedback": "No! Sellers pushed low but buyers pushed back, ending in a draw."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Spot a Hammer candle at support (long lower wick). Buy the reversal. Target profit: ₹500.",
      "symbol": "HAMMER_CO",
      "initialPrice": 100,
      "balance": 10000,
      "targetProfit": 500,
      "events": [
        {
          "price": 100,
          "news": "Stock in downtrend. Selling pressure is heavy."
        },
        {
          "price": 92,
          "news": "Sellers push low, but price shoots back up, leaving a long lower wick (Hammer)!"
        },
        {
          "price": 105,
          "news": "Follow-up green candle confirms the reversal!"
        },
        {
          "price": 112,
          "news": "Rally continues. Exit trade for profit."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the candle anatomy terms to their correct parts.",
      "items": [
        {
          "id": "body",
          "label": "Real Body",
          "matchId": "def_body"
        },
        {
          "id": "upper",
          "label": "Upper Wick",
          "matchId": "def_up"
        },
        {
          "id": "lower",
          "label": "Lower Wick",
          "matchId": "def_low"
        }
      ],
      "zones": [
        {
          "id": "def_body",
          "text": "The rectangular area between the opening and closing price"
        },
        {
          "id": "def_up",
          "text": "The thin line showing the highest price boundary of the session"
        },
        {
          "id": "def_low",
          "text": "The thin line showing the lowest price boundary of the session"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each candlestick type to learn its psychology.",
      "cards": [
        {
          "title": "Bullish Green",
          "emoji": "🟢",
          "reveal": "Close is higher than Open. Buyers won the session."
        },
        {
          "title": "Bearish Red",
          "emoji": "🔴",
          "reveal": "Close is lower than Open. Sellers won the session."
        },
        {
          "title": "Hammer",
          "emoji": "🔨",
          "reveal": "Small upper body, long lower shadow. Indicates rejection of lower prices by buyers."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the candle structure to its market psychology.",
      "pairs": [
        {
          "leftId": "long_low",
          "leftText": "Long Lower Wick",
          "rightId": "BUY_REJECTION",
          "rightText": "BUY_REJECTION"
        },
        {
          "leftId": "long_up",
          "leftText": "Long Upper Wick",
          "rightId": "SELL_REJECTION",
          "rightText": "SELL_REJECTION"
        },
        {
          "leftId": "doji",
          "leftText": "Tiny Body + Equal Wicks",
          "rightId": "INDECISION",
          "rightText": "INDECISION"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What does the wick of a candlestick represent?",
      "options": [
        {
          "text": "The volume traded in that session",
          "correct": false
        },
        {
          "text": "The highest and lowest prices reached",
          "correct": true
        },
        {
          "text": "The average price of the session",
          "correct": false
        }
      ],
      "explanation": "Wicks (shadows) represent the high-low extremes reached during that timeframe."
    },
    {
      "type": "trading_challenge",
      "title": "The Shooting Star at Peak",
      "description": "A stock you own has rallied 20% in 3 days. Today, it opens high but closes near its low, forming a Shooting Star (long upper wick). What do you do?",
      "choices": [
        {
          "text": "Sell position. Rejection of highs suggests fatigue.",
          "outcome": "Correct! A Shooting Star at a peak signals buying exhaustion and impending pullback. The price drops 8% next day.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Buy more because it tested new highs",
          "outcome": "Poor choice. The long upper wick means the highs were rejected by sellers. The price falls.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Hold and ignore. Single candles don't matter.",
          "outcome": "Incorrect. Single candles at trend extremes are highly reliable rejection signals.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
