/**
 * Standalone Lesson: What is an Option? (options_1)
 */

export const lessonData = {
  "id": "options_1",
  "title": "What is an Option?",
  "module": "Options Basics",
  "xp": 50,
  "difficulty": "Advanced",
  "timeEst": "5 Mins",
  "badgeName": "Options Rookie",
  "badgeIcon": "🚀",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "Options are derivatives that give the buyer the right (but not the obligation) to buy or sell a stock at a fixed price. The seller takes the obligation.",
      "illustration": "🚀"
    },
    {
      "type": "scenario",
      "situation": "You pay a token amount (premium) to lock in a house purchase price of ₹50 Lakhs for 3 months. If house prices crash to ₹40 Lakhs, you can walk away, losing only the token premium.",
      "question": "What type of financial contract is this token premium like?",
      "options": [
        {
          "text": "A Futures Contract",
          "correct": false,
          "feedback": "No! Futures obligate you to buy. Options let you walk away."
        },
        {
          "text": "An Option Contract",
          "correct": true,
          "feedback": "Correct! Options provide rights without obligations. You pay a premium and can let the contract expire worthless if market moves against you."
        },
        {
          "text": "A cash equity purchase",
          "correct": false,
          "feedback": "No! Equity is a direct purchase."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Buy Call Option premium for ₹50. Stock surges. Profit target: ₹500.",
      "symbol": "CALL_OPT",
      "initialPrice": 50,
      "balance": 5000,
      "targetProfit": 500,
      "events": [
        {
          "price": 50,
          "news": "Call Option purchased. Premium paid: ₹50."
        },
        {
          "price": 40,
          "news": "Underlying stock drops. Option premium decays to ₹40."
        },
        {
          "price": 80,
          "news": "Stock surges! Premium rises to ₹80. Profit: +₹300."
        },
        {
          "price": 110,
          "news": "Premium reaches ₹110! Sell to lock profit! Target achieved!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the options contracts to their correct rights.",
      "items": [
        {
          "id": "call",
          "label": "Call Option (CE)",
          "matchId": "def_call"
        },
        {
          "id": "put",
          "label": "Put Option (PE)",
          "matchId": "def_put"
        }
      ],
      "zones": [
        {
          "id": "def_call",
          "text": "Right to BUY the underlying stock at a set strike price"
        },
        {
          "id": "def_put",
          "text": "Right to SELL the underlying stock at a set strike price"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each component of the option contract.",
      "cards": [
        {
          "title": "Strike Price",
          "emoji": "🎯",
          "reveal": "The pre-agreed price at which the stock transaction will occur if option is exercised."
        },
        {
          "title": "Premium",
          "emoji": "💸",
          "reveal": "The purchase price of the option contract paid by buyer to seller. Non-refundable."
        },
        {
          "title": "Expiration",
          "emoji": "⏳",
          "reveal": "The deadline date of the contract rights. If not exercised by this date, option expires worthless."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the options player role to their risk/reward profile.",
      "pairs": [
        {
          "leftId": "buyer",
          "leftText": "Option Buyer",
          "rightId": "LIMITED_RISK",
          "rightText": "LIMITED_RISK"
        },
        {
          "leftId": "seller",
          "leftText": "Option Seller",
          "rightId": "UNLIMITED_RISK",
          "rightText": "UNLIMITED_RISK"
        },
        {
          "leftId": "prem",
          "leftText": "Premium Payout",
          "rightId": "BUYER_TO_SELLER",
          "rightText": "BUYER_TO_SELLER"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "Does an option buyer have an obligation to buy the underlying stock?",
      "options": [
        {
          "text": "Yes, they must buy it at expiry",
          "correct": false
        },
        {
          "text": "No, they have the right, not the obligation",
          "correct": true
        },
        {
          "text": "Only if the stock price drops to zero",
          "correct": false
        }
      ],
      "explanation": "Option buyers purchase a right. If exercising is not profitable, they can let it expire worthless."
    },
    {
      "type": "trading_challenge",
      "title": "The Premium Buyer Risk",
      "description": "You buy a Call Option of Reliance for a premium of ₹2,000. Reliance stock stays completely flat until expiration. What happens to your investment?",
      "choices": [
        {
          "text": "Your option expires worthless; you lose the ₹2,000 premium",
          "outcome": "Correct. If underlying stays flat, Call options lose value due to time decay, expiring worthless. Net loss is capped at ₹2,000.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "The exchange refunds your ₹2,000 premium",
          "outcome": "Incorrect. Premiums are paid to the seller and are non-refundable.",
          "correct": false,
          "xp": 5
        },
        {
          "text": "You are forced to buy ₹2,00,000 worth of shares",
          "outcome": "Incorrect. As a buyer, you have no obligation. You only lose your premium.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
