/**
 * Standalone Lesson: Trendlines & Channels (tech_analysis_3)
 */

export const lessonData = {
  "id": "tech_analysis_3",
  "title": "Trendlines & Channels",
  "module": "Technical Analysis",
  "xp": 50,
  "difficulty": "Intermediate",
  "timeEst": "4 Mins",
  "badgeName": "Trend Follower",
  "badgeIcon": "📈",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "The trend is your friend. Markets move in trends: Uptrends (higher highs and higher lows) and Downtrends (lower highs and lower lows). Let's trace diagonal lines.",
      "illustration": "📈"
    },
    {
      "type": "scenario",
      "situation": "A stock price makes a peak of ₹100, falls to ₹90, then rises to a peak of ₹110, then falls to ₹95.",
      "question": "What market structure is this?",
      "options": [
        {
          "text": "Downtrend",
          "correct": false,
          "feedback": "No! Peaks and troughs are rising."
        },
        {
          "text": "Uptrend",
          "correct": true,
          "feedback": "Correct! Rising peaks (Higher Highs) and troughs (Higher Lows) define an Uptrend."
        },
        {
          "text": "Sideways range",
          "correct": false,
          "feedback": "No! The price is steadily climbing."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Buy on the trendline support in an uptrend. Sell near the channel peak. Profit target: ₹400.",
      "symbol": "TREND_LINE",
      "initialPrice": 100,
      "balance": 10000,
      "targetProfit": 400,
      "events": [
        {
          "price": 100,
          "news": "Stock in clear uptrend. Touches diagonal trendline support."
        },
        {
          "price": 115,
          "news": "Price rallies along the channel."
        },
        {
          "price": 130,
          "news": "Hits upper channel resistance. Time to book profit."
        },
        {
          "price": 120,
          "news": "Pullback back to trendline support."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the trend terms to their definitions.",
      "items": [
        {
          "id": "uptrend",
          "label": "Uptrend",
          "matchId": "def_up"
        },
        {
          "id": "downtrend",
          "label": "Downtrend",
          "matchId": "def_down"
        },
        {
          "id": "sideways",
          "label": "Sideways",
          "matchId": "def_side"
        }
      ],
      "zones": [
        {
          "id": "def_up",
          "text": "Rising structure of Higher Highs and Higher Lows"
        },
        {
          "id": "def_down",
          "text": "Falling structure of Lower Highs and Lower Lows"
        },
        {
          "id": "def_side",
          "text": "Flat range bounded between horizontal support and resistance"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each item to learn how to draw trendlines.",
      "cards": [
        {
          "title": "Uptrend Line",
          "emoji": "📈",
          "reveal": "Drawn by connecting at least two major swing lows. Acts as support."
        },
        {
          "title": "Downtrend Line",
          "emoji": "📉",
          "reveal": "Drawn by connecting at least two major swing highs. Acts as resistance."
        },
        {
          "title": "Validity Check",
          "emoji": "🔍",
          "reveal": "A trendline is considered stronger when price tests and bounces off it 3+ times."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the trend direction to its trendline draw points.",
      "pairs": [
        {
          "leftId": "up",
          "leftText": "Uptrend Support",
          "rightId": "CONNECT_LOWS",
          "rightText": "CONNECT_LOWS"
        },
        {
          "leftId": "down",
          "leftText": "Downtrend Resistance",
          "rightId": "CONNECT_HIGHS",
          "rightText": "CONNECT_HIGHS"
        },
        {
          "leftId": "break",
          "leftText": "Trendline Break",
          "rightId": "TREND_REVERSAL",
          "rightText": "TREND_REVERSAL"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "How many points are required to draw a valid trendline?",
      "options": [
        {
          "text": "At least two swing points",
          "correct": true
        },
        {
          "text": "Only one extreme point",
          "correct": false
        },
        {
          "text": "At least ten price close points",
          "correct": false
        }
      ],
      "explanation": "Two points define a line, though a third test confirms its market strength."
    },
    {
      "type": "trading_challenge",
      "title": "The Trendline Breakout",
      "description": "A stock in a long downtrend breaks above its descending trendline on high volume. What does this suggest?",
      "choices": [
        {
          "text": "A potential bullish trend reversal. Consider buying.",
          "outcome": "Correct! Breaking a downtrend line on high volume signals that buyers are taking control. The price begins a new uptrend.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "The downtrend is accelerating. Short sell.",
          "outcome": "Incorrect. Breaking above resistance suggests the downtrend is ending, not accelerating.",
          "correct": false,
          "xp": 5
        },
        {
          "text": "Ignore. Trendlines only work for sideways ranges.",
          "outcome": "Incorrect. Trendlines are key tools for identifying trend changes.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
