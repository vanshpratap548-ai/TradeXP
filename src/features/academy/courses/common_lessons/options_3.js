/**
 * Standalone Lesson: Put Options Explored (options_3)
 */

export const lessonData = {
  "id": "options_3",
  "title": "Put Options Explored",
  "module": "Options Basics",
  "xp": 50,
  "difficulty": "Advanced",
  "timeEst": "4 Mins",
  "badgeName": "Put Master",
  "badgeIcon": "📉",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "A Put Option (PE) is a bearish contract. You buy it when you expect stock prices to fall, or as insurance to protect your share portfolio.",
      "illustration": "📉"
    },
    {
      "type": "scenario",
      "situation": "You buy a Nifty ₹18,000 Put Option for a premium of ₹100.",
      "question": "What is your Break-even price at expiration?",
      "options": [
        {
          "text": "18,100",
          "correct": false,
          "feedback": "No! Put buyers make money when price falls below strike minus premium."
        },
        {
          "text": "17,900",
          "correct": true,
          "feedback": "Correct! Put Break-even = Strike Price (18,000) - Premium (100) = 17,900. Price dropping below this yields profits."
        },
        {
          "text": "18,000",
          "correct": false,
          "feedback": "No! You must subtract the premium."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Hold Nifty Put option during a market sell-off. Target profit: ₹500.",
      "symbol": "PE_TRADE",
      "initialPrice": 18000,
      "balance": 10000,
      "targetProfit": 500,
      "events": [
        {
          "price": 18000,
          "news": "Market peaks. Put option premium: ₹100."
        },
        {
          "price": 17800,
          "news": "Index drops 200 points. Premium surges to ₹210!"
        },
        {
          "price": 17600,
          "news": "Panic selling! Premium reaches ₹350!"
        },
        {
          "price": 17500,
          "news": "Close position. Profit target achieved!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the states to their relationship with Put Strike Price (e.g. Strike = ₹500).",
      "items": [
        {
          "id": "itm_p",
          "label": "In the Money (ITM)",
          "matchId": "stock_p_480"
        },
        {
          "id": "otm_p",
          "label": "Out of Money (OTM)",
          "matchId": "stock_p_520"
        }
      ],
      "zones": [
        {
          "id": "stock_p_480",
          "text": "Underlying Stock Price is BELOW Strike Price (e.g. ₹480)"
        },
        {
          "id": "stock_p_520",
          "text": "Underlying Stock Price is ABOVE Strike Price (e.g. ₹520)"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each item to reveal how puts act as portfolio insurance.",
      "cards": [
        {
          "title": "Portfolio Hedge",
          "emoji": "🛡️",
          "reveal": "If you own physical shares, buying puts protects you. If shares crash, puts gain value."
        },
        {
          "title": "ITM Put",
          "emoji": "💰",
          "reveal": "In-the-Money. Stock price is below strike price."
        },
        {
          "title": "Time Decay",
          "emoji": "⏳",
          "reveal": "Option value decays daily. If stock stays flat, put premium goes to zero."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the Put strike price to option value if stock ends at ₹300 at expiry.",
      "pairs": [
        {
          "leftId": "put_320",
          "leftText": "Strike ₹320 Put",
          "rightId": "WORTH_20_P",
          "rightText": "WORTH_20_P"
        },
        {
          "leftId": "put_300",
          "leftText": "Strike ₹300 Put",
          "rightId": "WORTH_0_P_ATM",
          "rightText": "WORTH_0_P_ATM"
        },
        {
          "leftId": "put_280",
          "leftText": "Strike ₹280 Put",
          "rightId": "WORTH_0_P_OTM",
          "rightText": "WORTH_0_P_OTM"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "When does a Put Option buyer make money?",
      "options": [
        {
          "text": "When the stock price rises above strike",
          "correct": false
        },
        {
          "text": "When the stock price falls below break-even",
          "correct": true
        },
        {
          "text": "When volatility collapses to zero",
          "correct": false
        }
      ],
      "explanation": "Put buyers have selling rights. They profit when stock falls below strike minus premium."
    },
    {
      "type": "trading_challenge",
      "title": "The Insurance Choice",
      "description": "You own ₹2,00,000 of shares. An election is next week. You fear a market crash of 15% but don't want to sell shares. What do you do?",
      "choices": [
        {
          "text": "Buy Put Options (PE) as insurance",
          "outcome": "Correct. A crash occurs. Your shares lose ₹30,000, but your Puts gain ₹28,000. Net loss minimized. Successful hedge.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Buy Call Options (CE) to hedge",
          "outcome": "Double loss. Calls lose value in a crash, adding premium loss to your share losses.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Do nothing and hope for the best",
          "outcome": "Hoping is not hedging. Your portfolio takes the full 15% hit. High paper losses.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
