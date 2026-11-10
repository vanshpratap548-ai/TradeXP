/**
 * Standalone Lesson: Bearish Reversal Patterns (candlesticks_3)
 */

export const lessonData = {
  "id": "candlesticks_3",
  "title": "Bearish Reversal Patterns",
  "module": "Candlestick Patterns",
  "xp": 50,
  "difficulty": "Intermediate",
  "timeEst": "4 Mins",
  "badgeName": "Bear Deflector",
  "badgeIcon": "🐻",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "What goes up must come down. Bearish reversal patterns signal that buyers are exhausted at peaks, and sellers are taking control.",
      "illustration": "🐻"
    },
    {
      "type": "scenario",
      "situation": "After a long rally, a large green candle is followed by a giant red candle that completely swallows the green candle's body.",
      "question": "What is this pattern?",
      "options": [
        {
          "text": "Bullish Engulfing",
          "correct": false,
          "feedback": "No! Bullish is green swallowing red."
        },
        {
          "text": "Bearish Engulfing",
          "correct": true,
          "feedback": "Correct! A large red body swallowing the previous green body is Bearish Engulfing."
        },
        {
          "text": "Evening Star",
          "correct": false,
          "feedback": "No! Evening Star is a 3-candle pattern."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Spot a Bearish Engulfing pattern. Short sell / sell long positions. Target profit: ₹500.",
      "symbol": "BEAR_WAVE",
      "initialPrice": 500,
      "balance": 10000,
      "targetProfit": 500,
      "events": [
        {
          "price": 500,
          "news": "Price peaks. Large green candle forms."
        },
        {
          "price": 495,
          "news": "Giant red candle swallows the green body (Bearish Engulfing)!"
        },
        {
          "price": 470,
          "news": "Sellers push hard. Reversal begins."
        },
        {
          "price": 450,
          "news": "Price slides. Book profit on short position."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the bearish patterns to their correct descriptions.",
      "items": [
        {
          "id": "bear_engulf",
          "label": "Bearish Engulfing",
          "matchId": "def_b_eng"
        },
        {
          "id": "evening_star",
          "label": "Evening Star",
          "matchId": "def_e_star"
        }
      ],
      "zones": [
        {
          "id": "def_b_eng",
          "text": "Red body completely swallows the previous green body at peak"
        },
        {
          "id": "def_e_star",
          "text": "3-candle peak pattern: green, small star body, followed by strong red candle"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each pattern to understand its visual clue.",
      "cards": [
        {
          "title": "Evening Star",
          "emoji": "🌇",
          "reveal": "A 3-candle pattern signaling the 'sun is setting' on the uptrend."
        },
        {
          "title": "Shooting Star",
          "emoji": "🌠",
          "reveal": "Long upper wick showing buyers tried to push high but were beaten back."
        },
        {
          "title": "Hanging Man",
          "emoji": "👤",
          "reveal": "Looks like a hammer but forms at peaks, signaling vulnerability."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the pattern to its bullish counterpart.",
      "pairs": [
        {
          "leftId": "b_eng",
          "leftText": "Bearish Engulfing",
          "rightId": "BULLISH_ENGULFING",
          "rightText": "BULLISH_ENGULFING"
        },
        {
          "leftId": "e_star",
          "leftText": "Evening Star",
          "rightId": "MORNING_STAR",
          "rightText": "MORNING_STAR"
        },
        {
          "leftId": "s_star",
          "leftText": "Shooting Star",
          "rightId": "HAMMER",
          "rightText": "HAMMER"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What does an Evening Star pattern at a peak suggest?",
      "options": [
        {
          "text": "Bulls are stronger than ever",
          "correct": false
        },
        {
          "text": "Bears have taken control, ending the uptrend",
          "correct": true
        },
        {
          "text": "The market is entering a holiday session",
          "correct": false
        }
      ],
      "explanation": "Evening Star marks trend fatigue and bearish takeover at peaks."
    },
    {
      "type": "trading_challenge",
      "title": "The Peak Reversal Dilemma",
      "description": "You have a 25% profit on a stock. Today it forms a massive Bearish Engulfing pattern at key resistance on 3x average volume. What is your move?",
      "choices": [
        {
          "text": "Sell immediately and lock in your 25% profit",
          "outcome": "Excellent trade. The stock plunges 12% in the next two sessions, erasing most of the gains for those who held.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Hold and ignore; it is just a temporary pullback",
          "outcome": "Incorrect. High-volume engulfing at resistance is a strong exit signal. You lose half your profits.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Buy more to double down on the company",
          "outcome": "Terrible move. Buying at a major bearish reversal level leads to steep losses.",
          "correct": false,
          "xp": 0
        }
      ]
    }
  ]
};

export default lessonData;
