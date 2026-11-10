/**
 * Lesson: Spotting One-Time Exceptional Items (mkt_eco_2)
 * Module: fin_m2 | Course: financial_statements
 */

export const lessonData = {
  "id": "mkt_eco_2",
  "title": "Financial Intermediaries",
  "module": "Market Ecosystem",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "5 Mins",
  "badgeName": "Broker Scout",
  "badgeIcon": "🔗",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "You can't buy shares directly from NSE. You need a team of intermediaries. It's like ordering food online: Investor -> Broker -> Exchange -> Depository.",
      "illustration": "🔗"
    },
    {
      "type": "scenario",
      "situation": "You want to store your purchased shares electronically. Your friend says you must keep them in your bank savings locker.",
      "question": "Is your friend correct?",
      "options": [
        {
          "text": "Yes, paper shares go to the bank",
          "correct": false,
          "feedback": "No! Share certificates are electronic today and stored at depositories, not banks."
        },
        {
          "text": "No, they are stored in a Demat account",
          "correct": true,
          "feedback": "Correct! Depositories (CDSL/NSDL) hold shares digitally in your Demat account."
        },
        {
          "text": "Only if they are gold exchange shares",
          "correct": false,
          "feedback": "No! All stock shares are stored in Demat format."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Simulate broker orders. Deposit funds and execute delivery trades. Profit target: ₹400.",
      "symbol": "GROWW_ORDER",
      "initialPrice": 500,
      "balance": 10000,
      "targetProfit": 400,
      "events": [
        {
          "price": 500,
          "news": "Order routed to clearing corporation."
        },
        {
          "price": 450,
          "news": "Stock drops. Buying 10 shares via limit order."
        },
        {
          "price": 520,
          "news": "Shares surge. Selling at target price."
        },
        {
          "price": 550,
          "news": "Clearing completed. Cash balance settled in T+1."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the intermediaries to their correct definitions.",
      "items": [
        {
          "id": "broker",
          "label": "Stock Broker",
          "matchId": "def_broker"
        },
        {
          "id": "depository",
          "label": "Depository",
          "matchId": "def_dep"
        },
        {
          "id": "clearing",
          "label": "Clearing Corp",
          "matchId": "def_cc"
        }
      ],
      "zones": [
        {
          "id": "def_broker",
          "text": "Registered gateway that sends your orders to the exchange"
        },
        {
          "id": "def_dep",
          "text": "Electronic vault storing your shares (CDSL/NSDL)"
        },
        {
          "id": "def_cc",
          "text": "Entity ensuring cash and shares are exchanged safely (NSCCL)"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each class of broker to understand their models.",
      "cards": [
        {
          "title": "Discount Broker",
          "emoji": "📱",
          "reveal": "Flat fee per trade (usually zero for delivery). Low cost, self-service. E.g. Zerodha, Groww."
        },
        {
          "title": "Full-Service Broker",
          "emoji": "🏢",
          "reveal": "Charges a percentage commission. Offers research tips and relationship managers. E.g. ICICI Direct."
        },
        {
          "title": "Depository Participant",
          "emoji": "🔑",
          "reveal": "Your broker acts as an agent, giving you access to the depository locker."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the intermediary to their real-world instance in India.",
      "pairs": [
        {
          "leftId": "broker",
          "leftText": "Zerodha",
          "rightId": "BROKER",
          "rightText": "BROKER"
        },
        {
          "leftId": "dep",
          "leftText": "CDSL / NSDL",
          "rightId": "DEPOSITORY",
          "rightText": "DEPOSITORY"
        },
        {
          "leftId": "cc",
          "leftText": "NSCCL",
          "rightId": "CLEARING_CORP",
          "rightText": "CLEARING_CORP"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "Where is your digital locker of shares held?",
      "options": [
        {
          "text": "On your broker's personal servers",
          "correct": false
        },
        {
          "text": "At a Depository (NSDL/CDSL) via a Demat Account",
          "correct": true
        },
        {
          "text": "In the exchange trading terminal",
          "correct": false
        }
      ],
      "explanation": "Depositories are central electronic vaults. Brokers just facilitate access to your Demat locker."
    },
    {
      "type": "trading_challenge",
      "title": "The Broker Default Scare",
      "description": "A headline reads: 'Broker Alpha faces liquidity issues and shuts down trading app'. You have ₹50,000 worth of shares with them. What is your risk?",
      "choices": [
        {
          "text": "Minimal. Your shares are safe with the depository (CDSL/NSDL)",
          "outcome": "Correct! Your shares are held in your name at CDSL/NSDL. You can transfer them to another broker.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Total loss. The broker will sell your shares to pay debts",
          "outcome": "Incorrect. Brokers cannot sell your shares without your authorization. They belong to you.",
          "correct": false,
          "xp": 5
        },
        {
          "text": "Call the police immediately to retrieve shares",
          "outcome": "Incorrect. The standard process is to contact NSDL/CDSL and link your Demat to a new broker.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
