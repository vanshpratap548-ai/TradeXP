/**
 * Standalone Lesson: Risk-to-Reward Ratios (risk_mgmt_2)
 */

export const lessonData = {
  "id": "risk_mgmt_2",
  "title": "Risk-to-Reward Ratios",
  "module": "Risk Management",
  "xp": 50,
  "difficulty": "Advanced",
  "timeEst": "4 Mins",
  "badgeName": "Ratio Planner",
  "badgeIcon": "⚖️",
  "slides": [
    {
      "type": "story",
      "character": "Maya",
      "avatar": "👩‍💼",
      "text": "You don't need to win every trade to be highly profitable. If you risk ₹1 to make ₹3 (1:3 ratio), you can lose 60% of your trades and still make money.",
      "illustration": "⚖️"
    },
    {
      "type": "scenario",
      "situation": "You enter a trade at ₹100. You place a Stop Loss at ₹90 (Risk: ₹10) and a Target at ₹130 (Reward: ₹30).",
      "question": "What is your Risk-to-Reward (R:R) ratio?",
      "options": [
        {
          "text": "1:2 R:R",
          "correct": false,
          "feedback": "No! Reward is ₹30, which is three times the risk."
        },
        {
          "text": "1:3 R:R",
          "correct": true,
          "feedback": "Correct! Risk is ₹10 and Reward is ₹30, which equals a 1:3 ratio."
        },
        {
          "text": "1:1 R:R",
          "correct": false,
          "feedback": "No! Risk and reward are not equal here."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Simulate a series of 5 trades with a 1:3 R:R. Lose 3 trades, win 2. Profit target: ₹1000.",
      "symbol": "RR_MATH",
      "initialPrice": 100,
      "balance": 10000,
      "targetProfit": 1000,
      "events": [
        {
          "price": 100,
          "news": "Trade 1: Lose. Loss: -₹500. Balance: ₹9,500."
        },
        {
          "price": 100,
          "news": "Trade 2: Lose. Loss: -₹500. Balance: ₹9,000."
        },
        {
          "price": 100,
          "news": "Trade 3: Win! Gain: +₹1,500. Balance: ₹10,500."
        },
        {
          "price": 100,
          "news": "Trade 4: Win! Gain: +₹1,500. Balance: ₹12,000! Net profit: ₹2,000!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the ratio tags to their win-rate profitability thresholds.",
      "items": [
        {
          "id": "rr_1_1",
          "label": "1:1 Ratio",
          "matchId": "win_50"
        },
        {
          "id": "rr_1_2",
          "label": "1:2 Ratio",
          "matchId": "win_33"
        },
        {
          "id": "rr_1_3",
          "label": "1:3 Ratio",
          "matchId": "win_25"
        }
      ],
      "zones": [
        {
          "id": "win_50",
          "text": "Requires a >50% win rate to be profitable"
        },
        {
          "id": "win_33",
          "text": "Requires a >33% win rate to be profitable"
        },
        {
          "id": "win_25",
          "text": "Requires a >25% win rate to be profitable"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each component of the planning sheet.",
      "cards": [
        {
          "title": "Risk (Stop Loss)",
          "emoji": "🛑",
          "reveal": "Maximum loss allowed. The distance from entry to stop loss order."
        },
        {
          "title": "Reward (Target)",
          "emoji": "🎯",
          "reveal": "Expected gain. The distance from entry to take-profit order."
        },
        {
          "title": "The Math",
          "emoji": "🧮",
          "reveal": "R:R = (Target Price - Entry) / (Entry - Stop Loss). Keep it above 1:2."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the trade setup to its R:R ratio.",
      "pairs": [
        {
          "leftId": "risk5_rew10",
          "leftText": "Risk ₹5, Reward ₹10",
          "rightId": "1:2",
          "rightText": "1:2"
        },
        {
          "leftId": "risk5_rew15",
          "leftText": "Risk ₹5, Reward ₹15",
          "rightId": "1:3",
          "rightText": "1:3"
        },
        {
          "leftId": "risk10_rew10",
          "leftText": "Risk ₹10, Reward ₹10",
          "rightId": "1:1",
          "rightText": "1:1"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "If you win 4 out of 10 trades using a 1:3 R:R, are you profitable?",
      "options": [
        {
          "text": "No, you lost most trades",
          "correct": false
        },
        {
          "text": "Yes, you are highly profitable",
          "correct": true
        },
        {
          "text": "You just broke even",
          "correct": false
        }
      ],
      "explanation": "Losses: 6 x ₹1 = -₹6. Wins: 4 x ₹3 = +₹12. Net: +₹6 profit."
    },
    {
      "type": "trading_challenge",
      "title": "The Low R:R Trap",
      "description": "You see a trade setup with a 70% win probability, but the reward is only ₹500 while the risk is ₹1,500 (3:1 inverse R:R). What do you do?",
      "choices": [
        {
          "text": "Reject. Inverse R:R can wipe out multiple wins in one loss.",
          "outcome": "Correct. A single loss wipes out 3 wins. Over time, high win-rate with poor R:R is unprofitable.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Take the trade since win probability is high",
          "outcome": "You take it, win twice (₹1,000), but the third trade hits stop loss (-₹1,500). Net loss ₹500.",
          "correct": false,
          "xp": 5
        },
        {
          "text": "Take the trade but double your capital size",
          "outcome": "Extremely risky. Amplifies the drawdown when it fails.",
          "correct": false,
          "xp": 0
        }
      ]
    }
  ]
};

export default lessonData;
