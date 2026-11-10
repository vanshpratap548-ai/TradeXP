/**
 * Standalone Lesson: Bullish Reversal Patterns (candlesticks_2)
 */

export const lessonData = {
  "id": "candlesticks_2",
  "title": "Bullish Reversal Patterns",
  "module": "Candlestick Patterns",
  "xp": 50,
  "difficulty": "Intermediate",
  "timeEst": "4 Mins",
  "badgeName": "Bull Reverser",
  "badgeIcon": "🐂",
  "slides": [
    {
      "type": "story",
      "character": "Kabir",
      "avatar": "🧔",
      "text": "Single candles are good, but combinations are stronger. Bullish reversal patterns consist of 2 or 3 candles signaling that a downtrend is exhausting.",
      "illustration": "🐂"
    },
    {
      "type": "scenario",
      "situation": "You see a small red candle followed by a giant green candle that completely 'swallows' the body of the red candle.",
      "question": "What is this pattern called?",
      "options": [
        {
          "text": "Morning Star",
          "correct": false,
          "feedback": "No! Morning Star is a 3-candle pattern."
        },
        {
          "text": "Bullish Engulfing",
          "correct": true,
          "feedback": "Correct! A large green body swallowing the previous red body is Bullish Engulfing."
        },
        {
          "text": "Bearish Engulfing",
          "correct": false,
          "feedback": "No! Green swallowing red is bullish, not bearish."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Spot a Bullish Engulfing pattern. Buy the reversal breakout. Target profit: ₹600.",
      "symbol": "ENGULF_CO",
      "initialPrice": 200,
      "balance": 10000,
      "targetProfit": 600,
      "events": [
        {
          "price": 200,
          "news": "Price declining. Small red candle forms."
        },
        {
          "price": 195,
          "news": "Bears push down, but huge buying volume swallows the previous body (Bullish Engulfing)!"
        },
        {
          "price": 212,
          "news": "Buyers follow up. Reversal confirmed."
        },
        {
          "price": 220,
          "news": "Profit target met. Exit trade."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the patterns to their correct description.",
      "items": [
        {
          "id": "engulf",
          "label": "Bullish Engulfing",
          "matchId": "def_eng"
        },
        {
          "id": "morning",
          "label": "Morning Star",
          "matchId": "def_morn"
        }
      ],
      "zones": [
        {
          "id": "def_eng",
          "text": "A 2-candle pattern: Green body completely covers previous red body"
        },
        {
          "id": "def_morn",
          "text": "A 3-candle pattern: Red candle, small star, followed by strong green candle"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click to reveal pattern success factors.",
      "cards": [
        {
          "title": "Location is Key",
          "emoji": "📍",
          "reveal": "Reversal patterns are only valid at the bottom of a downtrend or at support."
        },
        {
          "title": "Volume Check",
          "emoji": "📊",
          "reveal": "The engulfing or breakout candle should have above-average trading volume."
        },
        {
          "title": "Confirmation",
          "emoji": "✓",
          "reveal": "Wait for the next candle to close above the pattern high before entering."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the pattern to the number of candles it contains.",
      "pairs": [
        {
          "leftId": "hammer",
          "leftText": "Hammer",
          "rightId": "ONE_CANDLE",
          "rightText": "ONE_CANDLE"
        },
        {
          "leftId": "engulf",
          "leftText": "Bullish Engulfing",
          "rightId": "TWO_CANDLES",
          "rightText": "TWO_CANDLES"
        },
        {
          "leftId": "star",
          "leftText": "Morning Star",
          "rightId": "THREE_CANDLES",
          "rightText": "THREE_CANDLES"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "Where should a Morning Star pattern appear to be valid?",
      "options": [
        {
          "text": "At the peak of an uptrend",
          "correct": false
        },
        {
          "text": "At the bottom of a downtrend",
          "correct": true
        },
        {
          "text": "Anywhere in a sideways market",
          "correct": false
        }
      ],
      "explanation": "Morning Star is a bullish bottom reversal pattern, signifying the end of a downtrend."
    },
    {
      "type": "trading_challenge",
      "title": "The Bottom Reversal Entry",
      "description": "A stock has fallen 15%. At key support, a Bullish Engulfing pattern forms with 2x average volume. However, the global market is flat. What do you do?",
      "choices": [
        {
          "text": "Buy shares. High-volume engulfing at support is a strong signal.",
          "outcome": "Correct! The local pattern dynamics override flat global cues. The stock reverses and gains 7%.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Wait for global markets to turn positive first",
          "outcome": "You miss the optimal entry. By the time you buy, the stock has already run up 5%.",
          "correct": true,
          "xp": 10
        },
        {
          "text": "Short sell because of the long downtrend",
          "outcome": "Poor choice. Shorting at support after a high-volume bullish reversal leads to instant losses.",
          "correct": false,
          "xp": 0
        }
      ]
    }
  ]
};

export default lessonData;
