/**
 * Lesson: Market Cap Weighting (Large vs Mid) (stock_basics_2)
 * Module: pm_m2 | Course: portfolio_management
 */

export const lessonData = {
  "id": "stock_basics_2",
  "title": "Stock Exchanges & Indices",
  "module": "Stock Market Basics",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "4 Mins",
  "badgeName": "Index Scout",
  "badgeIcon": "📊",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "Just like we go to a grocery store to buy vegetables, investors go to a Stock Exchange to buy and sell stocks. In India, NSE and BSE are the two major exchanges.",
      "illustration": "🏛️"
    },
    {
      "type": "scenario",
      "situation": "You want to buy 10 shares of Infosys. You try to call the Infosys head office directly to place an order.",
      "question": "Will they sell you the shares directly?",
      "options": [
        {
          "text": "Yes, they have a retail counter",
          "correct": false,
          "feedback": "No! Companies don't sell shares directly to individuals day-to-day."
        },
        {
          "text": "No, you must buy via an exchange broker",
          "correct": true,
          "feedback": "Correct! Exchanges and brokers facilitate all secondary market trades."
        },
        {
          "text": "Only if you buy more than 10,000 shares",
          "correct": false,
          "feedback": "No! All public trading goes through regulated exchanges."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Simulate trading Nifty 50. Buy the index when low, sell when high. Profit target: ₹600.",
      "symbol": "NIFTY50",
      "initialPrice": 18000,
      "balance": 50000,
      "targetProfit": 600,
      "events": [
        {
          "price": 18000,
          "news": "Index opens flat. IT sector leads steady gain."
        },
        {
          "price": 17500,
          "news": "Global inflation worries trigger general sell-off."
        },
        {
          "price": 18300,
          "news": "FMCG stocks surge; banks report strong loan growth."
        },
        {
          "price": 18900,
          "news": "Monsoon predictions are excellent! Index peaks."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the indices and exchanges to their correct labels.",
      "items": [
        {
          "id": "nse",
          "label": "NSE",
          "matchId": "def_nse"
        },
        {
          "id": "bse",
          "label": "BSE",
          "matchId": "def_bse"
        },
        {
          "id": "nifty",
          "label": "Nifty 50",
          "matchId": "def_nifty"
        }
      ],
      "zones": [
        {
          "id": "def_nse",
          "text": "National Stock Exchange - largest in volume"
        },
        {
          "id": "def_bse",
          "text": "Bombay Stock Exchange - oldest in Asia"
        },
        {
          "id": "def_nifty",
          "text": "Flagship index tracking top 50 NSE stocks"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each market term to reveal its meaning.",
      "cards": [
        {
          "title": "Liquidity",
          "emoji": "💧",
          "reveal": "How easily you can buy/sell a stock without affecting its price."
        },
        {
          "title": "Volume",
          "emoji": "📈",
          "reveal": "Total number of shares traded in a day. High volume means high interest."
        },
        {
          "title": "Volatility",
          "emoji": "⚡",
          "reveal": "The rate at which a stock's price swings up or down."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the index to its exchange.",
      "pairs": [
        {
          "leftId": "nifty",
          "leftText": "Nifty 50",
          "rightId": "NSE",
          "rightText": "NSE"
        },
        {
          "leftId": "sensex",
          "leftText": "Sensex",
          "rightId": "BSE",
          "rightText": "BSE"
        },
        {
          "leftId": "banknifty",
          "leftText": "Bank Nifty",
          "rightId": "NSE_B",
          "rightText": "NSE"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What does a stock index like Sensex show?",
      "options": [
        {
          "text": "The cash balance of the central bank",
          "correct": false
        },
        {
          "text": "The general price trend of a basket of top stocks",
          "correct": true
        },
        {
          "text": "The list of companies going bankrupt",
          "correct": false
        }
      ],
      "explanation": "An index tracks a representative group of stocks to show overall market direction."
    },
    {
      "type": "trading_challenge",
      "title": "The Bear Market Shock",
      "description": "The Nifty 50 has dropped 3% today due to rising crude oil prices. You own ₹20,000 of Nifty Index Funds. What is your call?",
      "choices": [
        {
          "text": "Hold and invest ₹5,000 more (Buy the Dip)",
          "outcome": "Oil prices settle. The market recovers over the next week. Your investment gains value!",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Panic sell everything to cut losses",
          "outcome": "You lock in a 3% loss (₹600) and miss the recovery. Sub-optimal choice.",
          "correct": false,
          "xp": 5
        },
        {
          "text": "Do nothing and monitor the trend",
          "outcome": "The market recovers. Your paper loss vanishes. Safe choice.",
          "correct": true,
          "xp": 15
        }
      ]
    }
  ]
};

export default lessonData;
