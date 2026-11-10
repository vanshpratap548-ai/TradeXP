/**
 * Lesson: Understanding Net Worth & Book Value (stock_basics_1)
 * Module: fin_m1 | Course: financial_statements
 */

export const lessonData = {
  "id": "stock_basics_1",
  "title": "What is a Stock?",
  "module": "Stock Market Basics",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "5 Mins",
  "badgeName": "Stock Explorer",
  "badgeIcon": "🧭",
  "slides": [
    {
      "type": "story",
      "character": "Rahul",
      "avatar": "🧑‍💻",
      "text": "Imagine you and your friends pool in money to buy a ₹1,000 pizza. You chip in ₹100. How much of the pizza do you own? One slice, or 10%! That is what a stock is.",
      "illustration": "🍕"
    },
    {
      "type": "scenario",
      "situation": "Rahul needs ₹10 Lakhs to build a toy factory. He decides to split his business into 10,000 equal share slices priced at ₹100 each.",
      "question": "If you buy 100 of these shares, what are you?",
      "options": [
        {
          "text": "A bank creditor who lent money",
          "correct": false,
          "feedback": "Incorrect! You didn't lend money; you purchased equity ownership."
        },
        {
          "text": "A co-owner of the factory",
          "correct": true,
          "feedback": "Correct! You own 1% of Rahul's factory and share its future growth."
        },
        {
          "text": "An employee hired to pack toys",
          "correct": false,
          "feedback": "Incorrect! Shareholders are owners, not employees."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Simulate trading Reliance. Buy shares when low, sell when high. Profit target: ₹500.",
      "symbol": "RELIANCE",
      "initialPrice": 2000,
      "balance": 10000,
      "targetProfit": 500,
      "events": [
        {
          "price": 2000,
          "news": "Market opens. Reliance is trading steady."
        },
        {
          "price": 1800,
          "news": "Oil prices surge, raising costs for Reliance."
        },
        {
          "price": 2200,
          "news": "Jio launches massive new AI service!"
        },
        {
          "price": 2500,
          "news": "Reliance beats quarterly earnings estimates!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the stock market terms to their correct definition boxes.",
      "items": [
        {
          "id": "stock",
          "label": "Stock",
          "matchId": "def_ownership"
        },
        {
          "id": "dividend",
          "label": "Dividend",
          "matchId": "def_payout"
        },
        {
          "id": "exchange",
          "label": "Exchange",
          "matchId": "def_market"
        }
      ],
      "zones": [
        {
          "id": "def_ownership",
          "text": "Fractional ownership of a business"
        },
        {
          "id": "def_payout",
          "text": "Cash distribution of company profits"
        },
        {
          "id": "def_market",
          "text": "Regulated place where shares trade"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each asset card to reveal its typical risk-reward profile.",
      "cards": [
        {
          "title": "Stocks",
          "emoji": "📈",
          "reveal": "High risk, high return potential. You own business equity."
        },
        {
          "title": "Bonds",
          "emoji": "📜",
          "reveal": "Low risk, fixed interest. You are lending money to the issuer."
        },
        {
          "title": "Gold",
          "emoji": "🪙",
          "reveal": "Medium risk, safe haven. Protects against high inflation."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the company names on the left to their corresponding tickers.",
      "pairs": [
        {
          "leftId": "rel",
          "leftText": "Reliance Industries",
          "rightId": "RELIANCE",
          "rightText": "RELIANCE"
        },
        {
          "leftId": "tcs",
          "leftText": "Tata Consultancy",
          "rightId": "TCS",
          "rightText": "TCS"
        },
        {
          "leftId": "sbi",
          "leftText": "State Bank of India",
          "rightId": "SBIN",
          "rightText": "SBIN"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "Why do companies list their shares on public exchanges?",
      "options": [
        {
          "text": "To avoid paying taxes to the government",
          "correct": false
        },
        {
          "text": "To raise public capital so they can expand operations",
          "correct": true
        },
        {
          "text": "To guarantee that their founders can retire",
          "correct": false
        }
      ],
      "explanation": "Public listings allow companies to raise capital from millions of retail and institutional investors."
    },
    {
      "type": "trading_challenge",
      "title": "The Earnings Surprise",
      "description": "You own 10 Reliance shares at ₹2,200. Earnings are announced in 5 minutes. Analysts are split. What is your strategy?",
      "choices": [
        {
          "text": "Hold shares through the earnings report",
          "outcome": "Earnings beat expectations by 12%! The stock price jumps to ₹2,450. You gain ₹2,500!",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Sell shares now to secure your capital",
          "outcome": "You secure your ₹22,000 cash but miss the rally. Capital preserved, opportunity missed.",
          "correct": true,
          "xp": 10
        },
        {
          "text": "Sell shares short (Bet against the company)",
          "outcome": "Earnings are fantastic. The stock surges, causing you a ₹2,500 loss on your short position.",
          "correct": false,
          "xp": 0
        }
      ]
    }
  ]
};

export default lessonData;
