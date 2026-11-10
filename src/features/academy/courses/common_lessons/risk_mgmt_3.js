/**
 * Standalone Lesson: Stop Loss Orders (risk_mgmt_3)
 */

export const lessonData = {
  "id": "risk_mgmt_3",
  "title": "Stop Loss Orders",
  "module": "Risk Management",
  "xp": 50,
  "difficulty": "Advanced",
  "timeEst": "4 Mins",
  "badgeName": "Stop Guardian",
  "badgeIcon": "🛑",
  "slides": [
    {
      "type": "story",
      "character": "Vikram",
      "avatar": "👴",
      "text": "Hoping a losing trade will turn around is the fastest way to blow up an account. A Stop Loss is a system instruction that exits your trade automatically when it hits a set limit.",
      "illustration": "🛑"
    },
    {
      "type": "scenario",
      "situation": "You buy a stock at ₹250. You plan to set a stop loss at ₹240, but decide to use a 'mental stop loss' to avoid brokerage execution fees.",
      "question": "What is the danger of a mental stop loss?",
      "options": [
        {
          "text": "The broker will sue you",
          "correct": false,
          "feedback": "No! Brokers do not care about mental stops."
        },
        {
          "text": "Emotion will stop you from executing it when price hits ₹240",
          "correct": true,
          "feedback": "Correct! Hope and denial make traders hold losers, leading to massive drawdowns."
        },
        {
          "text": "The stock exchange will freeze your account",
          "correct": false,
          "feedback": "No! The exchange has no track of mental stops."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Test stop loss safety. Stock crashes. Close via stop loss. Target safety: ₹1000.",
      "symbol": "CRASH_TEST",
      "initialPrice": 500,
      "balance": 10000,
      "targetProfit": 1000,
      "events": [
        {
          "price": 500,
          "news": "Shares purchased at ₹500. Stop loss active at ₹480."
        },
        {
          "price": 485,
          "news": "Earnings miss! Panic selling starts."
        },
        {
          "price": 480,
          "news": "Stop loss triggered! Shares sold automatically. Loss capped."
        },
        {
          "price": 400,
          "news": "Stock continues crashing to ₹400! You saved ₹8,000!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the stop loss types to their descriptions.",
      "items": [
        {
          "id": "hard_sl",
          "label": "System Stop Loss",
          "matchId": "def_hard"
        },
        {
          "id": "trail_sl",
          "label": "Trailing Stop",
          "matchId": "def_trail"
        }
      ],
      "zones": [
        {
          "id": "def_hard",
          "text": "A pending sell order triggered automatically at a set price"
        },
        {
          "id": "def_trail",
          "text": "A stop loss that automatically adjusts upward as the price climbs"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click to learn how stop orders work in terminals.",
      "cards": [
        {
          "title": "Trigger Price",
          "emoji": "🔫",
          "reveal": "The threshold price that activates your stop order in the exchange system."
        },
        {
          "title": "SL-Market",
          "emoji": "⚡",
          "reveal": "Triggers a market order to sell instantly when the threshold is hit."
        },
        {
          "title": "SL-Limit",
          "emoji": "🔒",
          "reveal": "Triggers a limit order at a specific price. Risk: might slip if crash is too fast."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the market state to the trailing stop adjustment.",
      "pairs": [
        {
          "leftId": "price_up",
          "leftText": "Price rises to ₹300",
          "rightId": "SL_TRAILS_UP",
          "rightText": "SL_TRAILS_UP"
        },
        {
          "leftId": "price_down",
          "leftText": "Price falls to ₹280",
          "rightId": "SL_STAYS_FLAT",
          "rightText": "SL_STAYS_FLAT"
        },
        {
          "leftId": "crash",
          "leftText": "Price hits Trailing SL",
          "rightId": "AUTO_EXIT_PROFIT",
          "rightText": "AUTO_EXIT_PROFIT"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "Does a trailing stop loss protect open profits?",
      "options": [
        {
          "text": "No, it only limits initial loss",
          "correct": false
        },
        {
          "text": "Yes, it moves up, locking in gains as price rises",
          "correct": true
        },
        {
          "text": "It freezes the stock price",
          "correct": false
        }
      ],
      "explanation": "Trailing stops follow the price upward, protecting profit if trend reverses."
    },
    {
      "type": "trading_challenge",
      "title": "The Sudden Circuit Crash",
      "description": "You own shares at ₹150. The company faces a corporate governance scandal, and the stock is falling fast in pre-open. What is your action?",
      "choices": [
        {
          "text": "Verify that your system stop loss is active",
          "outcome": "Safe. The system exits you at ₹140, containing the damage. The stock hits multiple lower circuits down to ₹90.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Cancel stop loss and wait for panic to settle",
          "outcome": "Disastrous. You cancel it out of hope. The stock locks in lower circuits for days. You lose 40% of capital.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Call the broker to complain",
          "outcome": "Brokers do not guarantee stock prices. Your capital remains frozen in a crash.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
