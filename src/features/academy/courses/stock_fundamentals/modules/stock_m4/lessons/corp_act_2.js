/**
 * Lesson: Stock Splits, Face Value & Bonus Shares (corp_act_2)
 * Module: stock_m4 | Course: stock_fundamentals
 */

export const lessonData = {
  "id": "corp_act_2",
  "title": "Stock Splits, Face Value & Bonus Shares",
  "module": "Stock Market Fundamentals",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "5 Mins",
  "badgeName": "Split Master",
  "badgeIcon": "✂️",
  "slides": [
    {
      "type": "story",
      "character": "Ananya",
      "avatar": "👩‍💼",
      "text": "Imagine you have a ₹500 currency note. You ask a shopkeeper to exchange it for five ₹100 notes. Do you have more money now? No! You have more notes, but the same ₹500 total value. That is exactly what a stock split does.",
      "illustration": "✂️"
    },
    {
      "type": "scenario",
      "situation": "MRF shares trade at ₹1,30,000 each. Many retail investors cannot afford even 1 single share. The board considers a 10:1 stock split.",
      "question": "What is the primary motivation for conducting a stock split?",
      "options": [
        {
          "text": "To create free cash for the company to spend",
          "correct": false,
          "feedback": "Incorrect! Splits generate zero cash for the company ledger."
        },
        {
          "text": "To lower the nominal share price to improve trading liquidity and retail affordability",
          "correct": true,
          "feedback": "Correct! Lower share price makes the stock accessible to smaller investors without altering valuation."
        },
        {
          "text": "To eliminate government dividend taxes",
          "correct": false,
          "feedback": "Incorrect! Splits have no tax evasion impact."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Simulate a 2:1 stock split. You hold 50 shares of Tata Motors at ₹1,000 (Value: ₹50,000). Execute split.",
      "symbol": "TATAMOTORS",
      "initialPrice": 1000,
      "balance": 50000,
      "targetProfit": 500,
      "events": [
        {
          "price": 1000,
          "news": "Board approves 2:1 stock split. Record date set."
        },
        {
          "price": 500,
          "news": "Ex-Split Date! Share price halves to ₹500, but your share count doubles to 100."
        },
        {
          "price": 520,
          "news": "Increased retail participation creates fresh buying demand!"
        },
        {
          "price": 550,
          "news": "Your 100 shares are now worth ₹55,000 (+₹5,000 gain post-split)!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Match corporate action terms to their legal definitions.",
      "items": [
        {
          "id": "face_val",
          "label": "Face Value",
          "matchId": "def_fv"
        },
        {
          "id": "bonus_sh",
          "label": "Bonus Shares",
          "matchId": "def_bonus"
        },
        {
          "id": "split_sh",
          "label": "Stock Split",
          "matchId": "def_split"
        }
      ],
      "zones": [
        {
          "id": "def_fv",
          "text": "The nominal accounting value per share printed on share certificates (e.g. ₹10, ₹1)"
        },
        {
          "id": "def_bonus",
          "text": "Free additional shares issued by converting accumulated cash reserves into equity"
        },
        {
          "id": "def_split",
          "text": "Subdividing high-priced shares to lower face value and increase share count"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each card to reveal how face value changes during corporate actions.",
      "cards": [
        {
          "title": "Stock Split (2:1)",
          "emoji": "✂️",
          "reveal": "Face Value changes! A ₹10 face value share becomes two ₹5 face value shares."
        },
        {
          "title": "Bonus Issue (1:1)",
          "emoji": "🎁",
          "reveal": "Face Value remains UNCHANGED! Company simply capitalizes retained earnings."
        },
        {
          "title": "Dividend Payout",
          "emoji": "💵",
          "reveal": "Cash paid directly into your bank account. Face value and share count remain identical."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the action to its direct mathematical outcome on your portfolio.",
      "pairs": [
        {
          "leftId": "act_split",
          "leftText": "1:5 Stock Split",
          "rightId": "res_split",
          "rightText": "5x Shares at 1/5th Price"
        },
        {
          "leftId": "act_bonus",
          "leftText": "1:1 Bonus Issue",
          "rightId": "res_bonus",
          "rightText": "Double Shares at Free Cost"
        },
        {
          "leftId": "act_cash",
          "leftText": "₹10 Dividend",
          "rightId": "res_cash",
          "rightText": "Direct Bank Cash Credit"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "If you own 100 shares of Infosys (Face Value ₹5) and the company announces a 1:1 Bonus Issue, how many total shares will you own after the bonus?",
      "options": [
        {
          "text": "100 shares (only cash is paid)",
          "correct": false
        },
        {
          "text": "200 shares (100 original + 100 bonus shares for free)",
          "correct": true
        },
        {
          "text": "50 shares",
          "correct": false
        }
      ],
      "explanation": "In a 1:1 bonus issue, you receive 1 free additional share for every 1 share you hold, resulting in 200 total shares."
    },
    {
      "type": "trading_challenge",
      "title": "The Stock Split Trap",
      "description": "A penny stock announces a 10:1 stock split. A social media influencer claims: 'The stock will 10x your money overnight!' What is the smart response?",
      "choices": [
        {
          "text": "Ignore the hype: Stock splits do not create free company value",
          "outcome": "Spot on! The market adjusts the price downwards proportionally on ex-split date. You avoid being trapped in speculative hype.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Borrow money and buy heavily before the ex-date",
          "outcome": "Disaster! On ex-split day the price divides by 10. You made zero extra profit and paid high interest on debt.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Sell all your blue-chip holdings to chase the split",
          "outcome": "Poor decision. Splits are purely cosmetic accounting divisions, not business catalysts.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
