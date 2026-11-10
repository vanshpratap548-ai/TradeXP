/**
 * Lesson: Managing Drawdowns Emotionally (mkt_eco_3)
 * Module: pm_m4 | Course: portfolio_management
 */

export const lessonData = {
  "id": "mkt_eco_3",
  "title": "Opening a Demat Account",
  "module": "Market Ecosystem",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "4 Mins",
  "badgeName": "Account Opener",
  "badgeIcon": "🔓",
  "slides": [
    {
      "type": "story",
      "character": "Rahul",
      "avatar": "🧑‍💻",
      "text": "Before you buy your first stock, you need two accounts: a Trading Account (to place buy/sell orders) and a Demat Account (to store shares). Today, they are opened together online.",
      "illustration": "🔓"
    },
    {
      "type": "scenario",
      "situation": "You want to open a Demat account. The app asks for your PAN Card and bank details.",
      "question": "Is it safe to provide this?",
      "options": [
        {
          "text": "Yes, it is a SEBI mandate for KYC",
          "correct": true,
          "feedback": "Correct! SEBI mandates Know Your Customer (KYC) details to prevent money laundering."
        },
        {
          "text": "No, they might steal your money",
          "correct": false,
          "feedback": "No! Registered brokers are regulated. KYC is mandatory."
        },
        {
          "text": "Only if you pay them in cash",
          "correct": false,
          "feedback": "No! All registrations must be digital."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Simulate completing your KYC profile. Deposit ₹5,000. Safety target: ₹1000.",
      "symbol": "KYC_PORTAL",
      "initialPrice": 100,
      "balance": 5000,
      "targetProfit": 1000,
      "events": [
        {
          "price": 100,
          "news": "KYC details uploaded. Verification in progress."
        },
        {
          "price": 150,
          "news": "PAN verified. Bank link verified."
        },
        {
          "price": 80,
          "news": "E-sign completed via Aadhaar OTP."
        },
        {
          "price": 200,
          "news": "Demat account activated! You receive a ₹1,000 referral bonus!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the account types to their functions.",
      "items": [
        {
          "id": "trading",
          "label": "Trading Account",
          "matchId": "def_trade"
        },
        {
          "id": "demat",
          "label": "Demat Account",
          "matchId": "def_demat"
        }
      ],
      "zones": [
        {
          "id": "def_trade",
          "text": "Used to place buy/sell execution orders on the exchange"
        },
        {
          "id": "def_demat",
          "text": "Used to hold your purchased shares electronically"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each document to understand why it is required.",
      "cards": [
        {
          "title": "PAN Card",
          "emoji": "📇",
          "reveal": "Tax identification number. Tracks all investment profits for tax reporting."
        },
        {
          "title": "Bank Account",
          "emoji": "🏦",
          "reveal": "Linked to transfer funds to buy stocks or receive dividend payouts."
        },
        {
          "title": "Aadhaar",
          "emoji": "🆔",
          "reveal": "Used for instant digital identity verification (e-Sign via OTP)."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the account to its function.",
      "pairs": [
        {
          "leftId": "bank",
          "leftText": "Bank Account",
          "rightId": "CASH_SOURCE",
          "rightText": "CASH_SOURCE"
        },
        {
          "leftId": "trade",
          "leftText": "Trading Account",
          "rightId": "ORDER_GATE",
          "rightText": "ORDER_GATE"
        },
        {
          "leftId": "demat",
          "leftText": "Demat Account",
          "rightId": "SHARE_VAULT",
          "rightText": "SHARE_VAULT"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What is the purpose of KYC?",
      "options": [
        {
          "text": "To charge you account opening fees",
          "correct": false
        },
        {
          "text": "To verify your identity and prevent financial crimes",
          "correct": true
        },
        {
          "text": "To select which stocks you can buy",
          "correct": false
        }
      ],
      "explanation": "KYC (Know Your Customer) is a legal requirement to verify investor identity."
    },
    {
      "type": "trading_challenge",
      "title": "The Inactive Account",
      "description": "You opened an account but didn't buy any shares for 18 months. The broker charges a ₹300 Annual Maintenance Charge (AMC). What is your move?",
      "choices": [
        {
          "text": "Close the account if you don't plan to use it",
          "outcome": "Smart financial move. Stop paying unnecessary fees for idle accounts.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Ignore the bills; they can't force payment",
          "outcome": "Bad move. Unpaid AMC can affect your credit score and block future account openings.",
          "correct": false,
          "xp": 5
        },
        {
          "text": "Start investing to make the AMC worth it",
          "outcome": "If you have a plan, excellent! Otherwise, don't invest just because of a fee.",
          "correct": true,
          "xp": 15
        }
      ]
    }
  ]
};

export default lessonData;
