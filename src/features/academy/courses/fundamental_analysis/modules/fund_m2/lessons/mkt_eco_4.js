/**
 * Lesson: Market Cap Categories (Large/Mid/Small) (mkt_eco_4)
 * Module: fund_m2 | Course: fundamental_analysis
 */

export const lessonData = {
  "id": "mkt_eco_4",
  "title": "Stock Market Trading Hours",
  "module": "Market Ecosystem",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "4 Mins",
  "badgeName": "Market Timer",
  "badgeIcon": "⏰",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "The stock market isn't open 24/7. In India, equity trading on NSE/BSE runs Monday to Friday, from 9:15 AM to 3:30 PM. Let's learn the sessions.",
      "illustration": "⏰"
    },
    {
      "type": "scenario",
      "situation": "It is Saturday night. You read about a major deal signed by Reliance. You try to buy its shares immediately on your app.",
      "question": "Will your trade execute?",
      "options": [
        {
          "text": "Yes, apps trade 24/7",
          "correct": false,
          "feedback": "No! The exchange is closed on weekends. Your order will be queued for Monday."
        },
        {
          "text": "No, it will be placed as an After Market Order (AMO)",
          "correct": true,
          "feedback": "Correct! Weekend orders are sent as AMOs and executed when market opens on Monday."
        },
        {
          "text": "Only if you pay a premium night-trading fee",
          "correct": false,
          "feedback": "No! Indian equity markets do not trade on weekends."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Trade during market hours. Buy in pre-open, sell in normal session. Profit target: ₹500.",
      "symbol": "MARKET_CLOCK",
      "initialPrice": 100,
      "balance": 10000,
      "targetProfit": 500,
      "events": [
        {
          "price": 100,
          "news": "9:00 AM: Pre-open session starts. Price equilibrium calculated."
        },
        {
          "price": 105,
          "news": "9:15 AM: Normal trading starts. Volatility is high."
        },
        {
          "price": 110,
          "news": "12:00 PM: Midday trading. Volume settles."
        },
        {
          "price": 115,
          "news": "3:30 PM: Market closes. Closing price calculated."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the time slots to their correct market sessions.",
      "items": [
        {
          "id": "preopen",
          "label": "9:00 AM - 9:15 AM",
          "matchId": "def_pre"
        },
        {
          "id": "normal",
          "label": "9:15 AM - 3:30 PM",
          "matchId": "def_norm"
        },
        {
          "id": "post",
          "label": "3:40 PM - 4:00 PM",
          "matchId": "def_post"
        }
      ],
      "zones": [
        {
          "id": "def_pre",
          "text": "Pre-Open Session (Order matching and price discovery)"
        },
        {
          "id": "def_norm",
          "text": "Normal Trading Session (Continuous matching)"
        },
        {
          "id": "def_post",
          "text": "Post-Close Session (Closing price transactions)"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click to reveal key trading time terms.",
      "cards": [
        {
          "title": "Pre-Open",
          "emoji": "🌅",
          "reveal": "First 15 mins. Helps settle overnight news shock before main trading starts."
        },
        {
          "title": "Normal Session",
          "emoji": "☀️",
          "reveal": "Continuous buying and selling. Price moves second-by-second."
        },
        {
          "title": "Market Holidays",
          "emoji": "📅",
          "reveal": "Exchanges are closed on Saturdays, Sundays, and national holidays."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the session to its description.",
      "pairs": [
        {
          "leftId": "pre",
          "leftText": "9:00 - 9:08 AM",
          "rightId": "ORDER_COLLECT",
          "rightText": "ORDER_COLLECT"
        },
        {
          "leftId": "match",
          "leftText": "9:08 - 9:15 AM",
          "rightId": "PRICE_DISCOVER",
          "rightText": "PRICE_DISCOVER"
        },
        {
          "leftId": "close",
          "leftText": "3:30 PM",
          "rightId": "CLOSE_BELL",
          "rightText": "CLOSE_BELL"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "At what time does normal stock trading begin in India?",
      "options": [
        {
          "text": "9:00 AM",
          "correct": false
        },
        {
          "text": "9:15 AM",
          "correct": true
        },
        {
          "text": "10:00 AM",
          "correct": false
        }
      ],
      "explanation": "Pre-open begins at 9:00 AM, but continuous normal trading starts at 9:15 AM."
    },
    {
      "type": "trading_challenge",
      "title": "The Weekend News Surprise",
      "description": "On Sunday afternoon, a major policy change positive for auto stocks is announced. You want to buy Tata Motors shares. What is your strategy?",
      "choices": [
        {
          "text": "Place an After Market Order (AMO) immediately",
          "outcome": "Your order is queued and will execute at Monday opening price. You capture the trend, but face gap-up risk.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Wait until Monday 9:20 AM to see the trend stabilize",
          "outcome": "Wise choice. You avoid initial high opening volatility, though you might buy at a slightly higher price.",
          "correct": true,
          "xp": 15
        },
        {
          "text": "Try to trade on international exchanges on Sunday",
          "outcome": "Indian domestic companies only trade on domestic exchanges during set Indian hours. You cannot trade them.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
