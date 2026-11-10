/**
 * Lesson: Intro to Charts (tech_analysis_1)
 * Module: stock_m3 | Course: stock_fundamentals
 */

export const lessonData = {
  "id": "tech_analysis_1",
  "title": "Intro to Charts",
  "module": "Technical Analysis",
  "xp": 50,
  "difficulty": "Intermediate",
  "timeEst": "5 Mins",
  "badgeName": "Chart Reader",
  "badgeIcon": "📈",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "Fundamental analysis looks at the business. Technical analysis looks at price. A chart is the visual footprint of supply and demand history.",
      "illustration": "📈"
    },
    {
      "type": "scenario",
      "situation": "You are looking at a line chart that only connects closing prices. You want to see the highest price reached during the day.",
      "question": "Can you see this on a line chart?",
      "options": [
        {
          "text": "Yes, it shows all prices",
          "correct": false,
          "feedback": "No! Line charts only show the Close price, ignoring highs and lows."
        },
        {
          "text": "No, you need a Candlestick chart",
          "correct": true,
          "feedback": "Correct! Candlesticks show Open, High, Low, and Close (OHLC) for the period."
        },
        {
          "text": "Only if you zoom in",
          "correct": false,
          "feedback": "No! Line charts filter out the highs and lows."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Simulate monitoring a stock's volume. Spot a breakout. Profit target: ₹500.",
      "symbol": "TCS_CHART",
      "initialPrice": 3000,
      "balance": 30000,
      "targetProfit": 500,
      "events": [
        {
          "price": 3000,
          "news": "Price flat. Trading volume is low."
        },
        {
          "price": 3010,
          "news": "Slight rise. Volume remains dry."
        },
        {
          "price": 3100,
          "news": "Big breakout! Volume spikes 5x average!"
        },
        {
          "price": 3150,
          "news": "Follow-up buying. Breakout confirmed."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the chart components to their definitions.",
      "items": [
        {
          "id": "line",
          "label": "Line Chart",
          "matchId": "def_line"
        },
        {
          "id": "candle",
          "label": "Candlestick",
          "matchId": "def_candle"
        },
        {
          "id": "volume",
          "label": "Volume",
          "matchId": "def_vol"
        }
      ],
      "zones": [
        {
          "id": "def_line",
          "text": "Simple chart connecting closing prices only"
        },
        {
          "id": "def_candle",
          "text": "Displays OHLC prices via wicks and bodies"
        },
        {
          "id": "def_vol",
          "text": "Tracks the quantity of shares traded in a period"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each chart timeframe to understand its purpose.",
      "cards": [
        {
          "title": "Daily Chart",
          "emoji": "📅",
          "reveal": "Each bar represents 1 day. Best for short-term swing traders."
        },
        {
          "title": "Weekly Chart",
          "emoji": "🗓️",
          "reveal": "Each bar represents 1 week. Used to identify long-term macro trends."
        },
        {
          "title": "5-Min Chart",
          "emoji": "⏱️",
          "reveal": "Each bar represents 5 minutes. Essential for intraday day traders."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the OHLC abbreviation to its meaning.",
      "pairs": [
        {
          "leftId": "o",
          "leftText": "Open",
          "rightId": "START_PRICE",
          "rightText": "START_PRICE"
        },
        {
          "leftId": "h",
          "leftText": "High",
          "rightId": "PEAK_PRICE",
          "rightText": "PEAK_PRICE"
        },
        {
          "leftId": "c",
          "leftText": "Close",
          "rightId": "END_PRICE",
          "rightText": "END_PRICE"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "Which chart type displays the most price information per period?",
      "options": [
        {
          "text": "Line Chart",
          "correct": false
        },
        {
          "text": "Candlestick Chart",
          "correct": true
        },
        {
          "text": "Area Chart",
          "correct": false
        }
      ],
      "explanation": "Candlesticks display the open, high, low, and close, showing price battle dynamics."
    },
    {
      "type": "trading_challenge",
      "title": "The Breakout Volume Check",
      "description": "A stock price breaks above a key level, rising 3%. However, the volume chart shows the trading volume is 40% BELOW average. What do you do?",
      "choices": [
        {
          "text": "Avoid. This is likely a false breakout (no volume support)",
          "outcome": "Smart choice. Without high volume, institutional buyers are absent. The price quickly reverses back down.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Buy immediately to catch the rally",
          "outcome": "You buy, but the breakout fails due to lack of buyers. The price crashes. Net loss.",
          "correct": false,
          "xp": 5
        },
        {
          "text": "Short sell the stock immediately",
          "outcome": "A bit risky since it is rising, but logically sound. You make a small profit when it pulls back.",
          "correct": true,
          "xp": 15
        }
      ]
    }
  ]
};

export default lessonData;
