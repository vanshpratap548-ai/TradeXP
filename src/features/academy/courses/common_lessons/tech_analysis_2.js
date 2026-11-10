/**
 * Standalone Lesson: Support & Resistance (tech_analysis_2)
 */

export const lessonData = {
  "id": "tech_analysis_2",
  "title": "Support & Resistance",
  "module": "Technical Analysis",
  "xp": 50,
  "difficulty": "Intermediate",
  "timeEst": "4 Mins",
  "badgeName": "Key Levels Finder",
  "badgeIcon": "🧱",
  "slides": [
    {
      "type": "story",
      "character": "Kabir",
      "avatar": "🧔",
      "text": "Stock prices don't move in straight lines. They bounce off levels. Support is a price floor (buying demand). Resistance is a price ceiling (selling supply).",
      "illustration": "🧱"
    },
    {
      "type": "scenario",
      "situation": "Reliance has fallen to ₹2,000 three times in the past and bounced back up. Today it is dropping toward ₹2,000 again.",
      "question": "What is this level called?",
      "options": [
        {
          "text": "Resistance level",
          "correct": false,
          "feedback": "No! Ceilings are resistance. Floors are support."
        },
        {
          "text": "Support level",
          "correct": true,
          "feedback": "Correct! A floor where buying interest historically outweighs selling pressure is Support."
        },
        {
          "text": "Breakout zone",
          "correct": false,
          "feedback": "No! Bouncing areas represent support."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Trade the range. Buy at Support (₹100), sell at Resistance (₹120). Profit target: ₹400.",
      "symbol": "BOUNCE_CO",
      "initialPrice": 110,
      "balance": 10000,
      "targetProfit": 400,
      "events": [
        {
          "price": 100,
          "news": "Price hits Support floor at ₹100. Buyers step in."
        },
        {
          "price": 112,
          "news": "Price climbing. Momentum is positive."
        },
        {
          "price": 120,
          "news": "Price hits Resistance ceiling at ₹120. Sellers active."
        },
        {
          "price": 102,
          "news": "Pullback back to support floor."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the level types to their descriptions.",
      "items": [
        {
          "id": "support",
          "label": "Support",
          "matchId": "def_supp"
        },
        {
          "id": "resistance",
          "label": "Resistance",
          "matchId": "def_res"
        }
      ],
      "zones": [
        {
          "id": "def_supp",
          "text": "A price floor where buying demand exceeds selling supply"
        },
        {
          "id": "def_res",
          "text": "A price ceiling where selling supply exceeds buying demand"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click to reveal the role reversal concept.",
      "cards": [
        {
          "title": "Ceiling Breaks",
          "emoji": "🚀",
          "reveal": "When price breaks above resistance, that resistance level flips."
        },
        {
          "title": "New Floor",
          "emoji": "🧱",
          "reveal": "The broken resistance level now acts as the new support floor."
        },
        {
          "title": "Floor Breaks",
          "emoji": "📉",
          "reveal": "If price breaks below support, that level flips to become new resistance."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the level state to the trader action.",
      "pairs": [
        {
          "leftId": "at_supp",
          "leftText": "Price at Support",
          "rightId": "BUY_BUY",
          "rightText": "BUY_BUY"
        },
        {
          "leftId": "at_res",
          "leftText": "Price at Resistance",
          "rightId": "SELL_SELL",
          "rightText": "SELL_SELL"
        },
        {
          "leftId": "break",
          "leftText": "Breakout above Resistance",
          "rightId": "BUY_BREAKOUT",
          "rightText": "BUY_BREAKOUT"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What happens when a resistance level is broken?",
      "options": [
        {
          "text": "It disappears completely from charts",
          "correct": false
        },
        {
          "text": "It frequently turns into a support level",
          "correct": true
        },
        {
          "text": "It guarantees the stock will never fall again",
          "correct": false
        }
      ],
      "explanation": "Role Reversal: Broken resistance becomes new support; broken support becomes new resistance."
    },
    {
      "type": "trading_challenge",
      "title": "The Support Breakdown",
      "description": "A stock you own has fallen below its key support of ₹500, trading at ₹492 on high volume. What is your move?",
      "choices": [
        {
          "text": "Exit the trade immediately to cut losses",
          "outcome": "Correct risk management. A breakdown on high volume signals institutional selling. The price drops further to ₹440.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Buy more shares to average your entry cost",
          "outcome": "Dangerous move ('catching a falling knife'). The breakdown continues, and your losses double.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Hold and hope it recovers",
          "outcome": "Emotional decision. Hope is not a strategy. The stock price slides further.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
