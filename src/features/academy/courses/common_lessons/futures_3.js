/**
 * Standalone Lesson: Long vs Short Futures (futures_3)
 */

export const lessonData = {
  "id": "futures_3",
  "title": "Long vs Short Futures",
  "module": "Futures Trading",
  "xp": 50,
  "difficulty": "Advanced",
  "timeEst": "4 Mins",
  "badgeName": "Two Way Trader",
  "badgeIcon": "🔄",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "In the cash market, you buy first and sell later. In futures, you can sell first (Short) if you expect prices to drop, making money as the stock crashes.",
      "illustration": "🔄"
    },
    {
      "type": "scenario",
      "situation": "You expect a metal company's earnings to be terrible. The stock is trading at ₹500.",
      "question": "How can you profit from this expectation using futures?",
      "options": [
        {
          "text": "Go Long Futures at ₹500",
          "correct": false,
          "feedback": "No! Long positions make money when price rises, not falls."
        },
        {
          "text": "Go Short Futures at ₹500",
          "correct": true,
          "feedback": "Correct! Short selling futures allows you to lock in a high sell price. You profit if price drops below ₹500."
        },
        {
          "text": "Buy cash shares in the spot market",
          "correct": false,
          "feedback": "No! Cash shares drop in value if the company fails."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Short sell metal futures at ₹500. Buy back at support floor. Target profit: ₹500.",
      "symbol": "METAL-FUT",
      "initialPrice": 500,
      "balance": 15000,
      "targetProfit": 500,
      "events": [
        {
          "price": 500,
          "news": "Short position entered at ₹500. Expected crash."
        },
        {
          "price": 480,
          "news": "Metal demand declines globally. Price dropping. Profit: +₹600."
        },
        {
          "price": 460,
          "news": "Earnings report released. Earnings miss! Stock slides. Profit: +₹1,200."
        },
        {
          "price": 450,
          "news": "Price hits support. Buy back (Cover) to lock profit. Target achieved!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the positions to their profitable directions.",
      "items": [
        {
          "id": "long",
          "label": "Long Futures",
          "matchId": "def_long"
        },
        {
          "id": "short",
          "label": "Short Futures",
          "matchId": "def_short"
        }
      ],
      "zones": [
        {
          "id": "def_long",
          "text": "Buy contract. Profitable when price goes up"
        },
        {
          "id": "def_short",
          "text": "Sell contract first. Profitable when price goes down"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click to reveal key terms of directional trading.",
      "cards": [
        {
          "title": "Short Selling",
          "emoji": "📉",
          "reveal": "Selling an asset you don't own by borrowing or contracting, planning to buy back cheaper."
        },
        {
          "title": "Covering",
          "emoji": "🛒",
          "reveal": "Buying back the short contract to close the position and lock profits/losses."
        },
        {
          "title": "Short Squeeze",
          "emoji": "💥",
          "reveal": "When price unexpectedly rises, forcing short sellers to buy back fast, fueling an explosive rally."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the market outlook to the futures position.",
      "pairs": [
        {
          "leftId": "bull",
          "leftText": "Bullish Outlook",
          "rightId": "GO_LONG",
          "rightText": "GO_LONG"
        },
        {
          "leftId": "bear",
          "leftText": "Bearish Outlook",
          "rightId": "GO_SHORT",
          "rightText": "GO_SHORT"
        },
        {
          "leftId": "neutral",
          "leftText": "Range-Bound Outlook",
          "rightId": "NO_TRADE",
          "rightText": "NO_TRADE"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "When does a short futures position lose money?",
      "options": [
        {
          "text": "When the underlying stock price declines",
          "correct": false
        },
        {
          "text": "When the underlying stock price rises",
          "correct": true
        },
        {
          "text": "When trading volume is flat",
          "correct": false
        }
      ],
      "explanation": "Short positions lose money when price moves up, as buying back to cover becomes more expensive."
    },
    {
      "type": "trading_challenge",
      "title": "The Short Squeeze Trap",
      "description": "You short sold Nifty Futures at 18,000. Suddenly, the government announces tax cuts. Price gap-ups to 18,200 in pre-open. What do you do?",
      "choices": [
        {
          "text": "Exit (Cover) immediately at market open to cut losses",
          "outcome": "Correct. A gap-up on good news triggers short covering. Staying in short positions during a squeeze leads to infinite losses.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Hold and short sell more at 18,200 to average",
          "outcome": "Extremely dangerous. The squeeze continues, and your losses multiply rapidly.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Assume the index must pull back soon",
          "outcome": "Speculative. Squeezes can push indexes up for days, wiping out short accounts.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
