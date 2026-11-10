/**
 * Standalone Lesson: Balance Sheets Explained (fund_analysis_3)
 */

export const lessonData = {
  "id": "fund_analysis_3",
  "title": "Balance Sheets Explained",
  "module": "Fundamental Analysis",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "4 Mins",
  "badgeName": "Vault Inspector",
  "badgeIcon": "🏦",
  "slides": [
    {
      "type": "story",
      "character": "Vikram",
      "avatar": "👴",
      "text": "A Balance Sheet is a snapshot of what a company owns (Assets) and what it owes (Liabilities) at a specific moment. The equation must always balance.",
      "illustration": "🏦"
    },
    {
      "type": "scenario",
      "situation": "A company has ₹10 Crores in Cash and Factories (Assets) and has ₹6 Crores in Bank Loans (Liabilities).",
      "question": "What is the Shareholders' Equity (Net Worth) of this company?",
      "options": [
        {
          "text": "₹16 Crores",
          "correct": false,
          "feedback": "No! Equity = Assets - Liabilities."
        },
        {
          "text": "₹4 Crores",
          "correct": true,
          "feedback": "Correct! Equity = Assets (10) - Liabilities (6) = ₹4 Crores. This is the owners' net worth."
        },
        {
          "text": "₹10 Crores",
          "correct": false,
          "feedback": "No! That is total assets."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Manage assets. Reduce debt liabilities to grow net equity value. Profit target: ₹500.",
      "symbol": "BALANCE_SH",
      "initialPrice": 100,
      "balance": 10000,
      "targetProfit": 500,
      "events": [
        {
          "price": 100,
          "news": "Initial debt liability is high. Debt/Equity ratio: 2.5."
        },
        {
          "price": 110,
          "news": "Company pays off bank loans using operating cash. Liabilities drop."
        },
        {
          "price": 120,
          "news": "Retained earnings increase assets. Equity climbs!"
        },
        {
          "price": 125,
          "news": "Balance sheet health improves. Target achieved!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the sheet components to complete the accounting equation.",
      "items": [
        {
          "id": "assets",
          "label": "Assets",
          "matchId": "left"
        },
        {
          "id": "liab",
          "label": "Liabilities",
          "matchId": "right_1"
        },
        {
          "id": "equity",
          "label": "Equity",
          "matchId": "right_2"
        }
      ],
      "zones": [
        {
          "id": "left",
          "text": "Left Side: What the company owns (Assets)"
        },
        {
          "id": "right_1",
          "text": "Right Side Item 1: What the company owes to others"
        },
        {
          "id": "right_2",
          "text": "Right Side Item 2: What belongs to the shareholders"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each category to learn its details.",
      "cards": [
        {
          "title": "Current Assets",
          "emoji": "💵",
          "reveal": "Cash, inventory, and receivables that can be converted to cash within 1 year."
        },
        {
          "title": "Fixed Assets",
          "emoji": "🏭",
          "reveal": "Long-term assets like land, factories, machinery, and patents."
        },
        {
          "title": "Current Liabilities",
          "emoji": "🗓️",
          "reveal": "Short-term debts and bills that must be paid within 1 year."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the balance sheet item to its category.",
      "pairs": [
        {
          "leftId": "cash",
          "leftText": "Cash in Hand",
          "rightId": "CURRENT_ASSET",
          "rightText": "CURRENT_ASSET"
        },
        {
          "leftId": "loan",
          "leftText": "Bank Term Loan",
          "rightId": "LONGTERM_LIABILITY",
          "rightText": "LONGTERM_LIABILITY"
        },
        {
          "leftId": "factory",
          "leftText": "Manufacturing Plant",
          "rightId": "FIXED_ASSET",
          "rightText": "FIXED_ASSET"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What is the core Balance Sheet equation?",
      "options": [
        {
          "text": "Assets = Liabilities + Shareholders' Equity",
          "correct": true
        },
        {
          "text": "Assets = Liabilities - Equity",
          "correct": false
        },
        {
          "text": "Equity = Liabilities + Assets",
          "correct": false
        }
      ],
      "explanation": "Assets must always equal the sum of Liabilities and Shareholders' Equity."
    },
    {
      "type": "trading_challenge",
      "title": "The High Debt Risk",
      "description": "You analyze an infrastructure company with ₹5,000 Crores of debt and ₹500 Crores of cash. Interest rates are rising. What is your call?",
      "choices": [
        {
          "text": "Avoid. Rising interest rates will increase debt servicing costs.",
          "outcome": "Correct. Rising interest rates eat up operating profits. The company struggles to pay interest and stock falls.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Buy shares because they have massive assets",
          "outcome": "Poor choice. Assets funded entirely by expensive debt are risky in high interest rate cycles.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Assume government will bail them out",
          "outcome": "Speculative. Bailouts are rare and equity holders usually get wiped out first.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
