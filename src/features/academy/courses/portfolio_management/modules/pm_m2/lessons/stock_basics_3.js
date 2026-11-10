/**
 * Lesson: Avoiding Concentration Risk (stock_basics_3)
 * Module: pm_m2 | Course: portfolio_management
 */

export const lessonData = {
  "id": "stock_basics_3",
  "title": "Understanding IPOs",
  "module": "Stock Market Basics",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "4 Mins",
  "badgeName": "IPO Scout",
  "badgeIcon": "🚀",
  "slides": [
    {
      "type": "story",
      "character": "Kabir",
      "avatar": "🧔",
      "text": "When a private company grows large, it wants public money to expand. An IPO (Initial Public Offering) is when a company sells shares to the public for the first time.",
      "illustration": "🚀"
    },
    {
      "type": "scenario",
      "situation": "A popular food delivery startup announces an IPO. Everyone is talking about it. You want to apply.",
      "question": "Where do you buy these new shares?",
      "options": [
        {
          "text": "On the stock exchange directly",
          "correct": false,
          "feedback": "No! IPO applications happen in the Primary Market before exchange listing."
        },
        {
          "text": "Through the Primary Market via your broker",
          "correct": true,
          "feedback": "Correct! IPO bidding occurs in the primary market before exchange listing."
        },
        {
          "text": "At the startup's corporate office",
          "correct": false,
          "feedback": "No! Broker portals facilitate all bids."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Bid for IPO shares. Bidding price ranges ₹300-₹320. Try to make profit upon listing.",
      "symbol": "ZOMATO_IPO",
      "initialPrice": 320,
      "balance": 15000,
      "targetProfit": 400,
      "events": [
        {
          "price": 320,
          "news": "IPO opens. Bidding is active."
        },
        {
          "price": 320,
          "news": "IPO is oversubscribed by 10x!"
        },
        {
          "price": 380,
          "news": "Listing Day! Shares list at a premium of 18.7%!"
        },
        {
          "price": 420,
          "news": "Post-listing rally continues due to retail demand."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the market types to their correct definitions.",
      "items": [
        {
          "id": "primary",
          "label": "Primary Market",
          "matchId": "def_primary"
        },
        {
          "id": "secondary",
          "label": "Secondary Market",
          "matchId": "def_secondary"
        }
      ],
      "zones": [
        {
          "id": "def_primary",
          "text": "Where companies issue new shares to investors (IPO)"
        },
        {
          "id": "def_secondary",
          "text": "Where investors trade existing shares with each other (NSE/BSE)"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click to reveal key IPO terms.",
      "cards": [
        {
          "title": "Price Band",
          "emoji": "🏷️",
          "reveal": "The price range set by the company (e.g. ₹90-95) where investors place bids."
        },
        {
          "title": "Lot Size",
          "emoji": "📦",
          "reveal": "The minimum number of shares you must bid for (e.g. 150 shares)."
        },
        {
          "title": "Oversubscription",
          "emoji": "🔥",
          "reveal": "When demand is higher than the shares offered. Allocation happens via lottery."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the IPO term to its description.",
      "pairs": [
        {
          "leftId": "lot",
          "leftText": "Minimum Order",
          "rightId": "LOT",
          "rightText": "LOT"
        },
        {
          "leftId": "cut",
          "leftText": "Max Bid Price",
          "rightId": "CUTOFF",
          "rightText": "CUTOFF"
        },
        {
          "leftId": "pre",
          "leftText": "Listing Profit",
          "rightId": "PREMIUM",
          "rightText": "PREMIUM"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What does IPO stand for?",
      "options": [
        {
          "text": "Investment Price Option",
          "correct": false
        },
        {
          "text": "Initial Public Offering",
          "correct": true
        },
        {
          "text": "Instant Profit Opportunity",
          "correct": false
        }
      ],
      "explanation": "IPO stands for Initial Public Offering, representing the transition from private to public."
    },
    {
      "type": "trading_challenge",
      "title": "The Oversubscribed Dilemma",
      "description": "A hyped EV startup IPO is oversubscribed 50 times. You have ₹15,000. Bids close in 1 hour. What do you do?",
      "choices": [
        {
          "text": "Apply at Cut-off Price to maximize lottery chance",
          "outcome": "You get lucky and are allocated 1 lot! Listing day price jumps 30%, earning you ₹4,500 profit!",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Apply at the lower band price",
          "outcome": "Because of oversubscription, your lower-price bid is rejected. You miss out on allocation.",
          "correct": true,
          "xp": 10
        },
        {
          "text": "Avoid applying and buy on Listing Day",
          "outcome": "You buy at listing, but the stock falls 5% as early IPO investors book profits. Net loss.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
