/**
 * Standalone Lesson: Call Options Explored (options_2)
 */

export const lessonData = {
  "id": "options_2",
  "title": "Call Options Explored",
  "module": "Options Basics",
  "xp": 50,
  "difficulty": "Advanced",
  "timeEst": "4 Mins",
  "badgeName": "Call Master",
  "badgeIcon": "📈",
  "slides": [
    {
      "type": "story",
      "character": "Kabir",
      "avatar": "🧔",
      "text": "A Call Option (CE) is a bullish contract. You buy it when you expect stock prices to rise. Let's learn strike prices and break-even math.",
      "illustration": "📈"
    },
    {
      "type": "scenario",
      "situation": "You buy a Reliance ₹2,400 Call Option for a premium of ₹50.",
      "question": "What is your Break-even price at expiration?",
      "options": [
        {
          "text": "₹2,400",
          "correct": false,
          "feedback": "No! You must recover the ₹50 premium too."
        },
        {
          "text": "₹2,450",
          "correct": true,
          "feedback": "Correct! Call Break-even = Strike Price (2,400) + Premium (50) = ₹2,450. Any price above this is pure profit."
        },
        {
          "text": "₹2,350",
          "correct": false,
          "feedback": "No! That is for a Put option."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Hold ₹2,400 Call Option. Spot stock rally. Target profit: ₹500.",
      "symbol": "CE_TRADE",
      "initialPrice": 2400,
      "balance": 10000,
      "targetProfit": 500,
      "events": [
        {
          "price": 2400,
          "news": "Reliance trading at ₹2,400. Premium: ₹50."
        },
        {
          "price": 2430,
          "news": "Stock climbing. Premium rises to ₹75."
        },
        {
          "price": 2470,
          "news": "Surge! Stock crosses break-even! Premium: ₹110."
        },
        {
          "price": 2500,
          "news": "Sell option to close position! Target profit met."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the states to their relationship with Strike Price (e.g. Strike = ₹500).",
      "items": [
        {
          "id": "itm",
          "label": "In the Money (ITM)",
          "matchId": "stock_520"
        },
        {
          "id": "otm",
          "label": "Out of Money (OTM)",
          "matchId": "stock_480"
        }
      ],
      "zones": [
        {
          "id": "stock_520",
          "text": "Underlying Stock Price is ABOVE Strike Price (e.g. ₹520)"
        },
        {
          "id": "stock_480",
          "text": "Underlying Stock Price is BELOW Strike Price (e.g. ₹480)"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click to explore Call Option moneyness terms.",
      "cards": [
        {
          "title": "ITM Call",
          "emoji": "💰",
          "reveal": "In-the-Money. Stock price > Strike price. Option has intrinsic value."
        },
        {
          "title": "ATM Call",
          "emoji": "↔️",
          "reveal": "At-the-Money. Stock price = Strike price."
        },
        {
          "title": "OTM Call",
          "emoji": "💨",
          "reveal": "Out-of-the-Money. Stock price < Strike price. Option consists only of time value."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the Call strike price to the option value if stock ends at ₹300 at expiry.",
      "pairs": [
        {
          "leftId": "str_280",
          "leftText": "Strike ₹280 Call",
          "rightId": "WORTH_20",
          "rightText": "WORTH_20"
        },
        {
          "leftId": "str_300",
          "leftText": "Strike ₹300 Call",
          "rightId": "WORTH_0_ATM",
          "rightText": "WORTH_0_ATM"
        },
        {
          "leftId": "str_320",
          "leftText": "Strike ₹320 Call",
          "rightId": "WORTH_0_OTM",
          "rightText": "WORTH_0_OTM"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What is the maximum loss for a Call Option buyer?",
      "options": [
        {
          "text": "Unlimited",
          "correct": false
        },
        {
          "text": "The premium paid upfront",
          "correct": true
        },
        {
          "text": "The full strike price of the shares",
          "correct": false
        }
      ],
      "explanation": "Call buyers can let contracts expire, limiting risk strictly to premium paid."
    },
    {
      "type": "trading_challenge",
      "title": "The Expiry Cliff",
      "description": "You hold a Reliance ₹2,500 Call Option (premium paid ₹30). On Expiry day, Reliance closes at ₹2,490. What is your action?",
      "choices": [
        {
          "text": "Let the option expire. It is OTM and worthless.",
          "outcome": "Correct. Exercising at ₹2,500 when market price is ₹2,490 is illogical. You lose only the ₹30 premium.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Exercise option to buy at ₹2,500",
          "outcome": "Poor choice. You pay ₹2,500 for shares you could buy in the market for ₹2,490. Instant extra loss.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Demand the broker roll over the premium",
          "outcome": "Incorrect. Expiry is absolute; premiums are lost at deadline.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
