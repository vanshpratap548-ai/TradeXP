/**
 * Lesson: The Compounding Engine & Time Horizon (invest_comp_2)
 * Module: stock_m5 | Course: stock_fundamentals
 */

export const lessonData = {
  "id": "invest_comp_2",
  "title": "The Compounding Engine & Time Horizon",
  "module": "Stock Market Fundamentals",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "5 Mins",
  "badgeName": "Compounding Wizard",
  "badgeIcon": "⏳",
  "slides": [
    {
      "type": "story",
      "character": "Rohan",
      "avatar": "🧑‍🎓",
      "text": "Albert Einstein famously called compound interest the 'Eighth Wonder of the World'. In simple interest, you earn returns on your principal. In compound interest, you earn returns on your principal AND on all previous returns!",
      "illustration": "⏳"
    },
    {
      "type": "scenario",
      "situation": "Aarav starts investing ₹10,000/month at age 22. Rohan starts investing ₹10,000/month at age 32. Both earn 12% CAGR until age 60.",
      "question": "How much more wealth will Aarav accumulate simply by starting 10 years earlier?",
      "options": [
        {
          "text": "About 20% more wealth",
          "correct": false,
          "feedback": "Incorrect! Compounding is exponential, not linear."
        },
        {
          "text": "Nearly 3 times more wealth (₹11.8 Crores vs ₹3.5 Crores)",
          "correct": true,
          "feedback": "Correct! The first 10 years of compounding generate over ₹8 Crores of extra wealth by retirement."
        },
        {
          "text": "Both will end up with exactly the same amount",
          "correct": false,
          "feedback": "Incorrect! Time in the market is the single most critical compounding factor."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Simulate a ₹5,000 monthly SIP compounding at 12% annual return over 20 years. Target wealth: ₹50 Lakhs.",
      "symbol": "SIP_NIFTY50",
      "initialPrice": 5000,
      "balance": 100000,
      "targetProfit": 1000,
      "events": [
        {
          "price": 5000,
          "news": "Year 1: Invested ₹60,000. Returns: ₹3,800. Compounding begins quietly."
        },
        {
          "price": 8000,
          "news": "Year 5: Invested ₹3,00,000. Portfolio Value: ₹4,12,000."
        },
        {
          "price": 15000,
          "news": "Year 10: Invested ₹6,00,000. Portfolio Value: ₹11,61,000 (Gains exceed invested money!)."
        },
        {
          "price": 35000,
          "news": "Year 20: Invested ₹12,00,000. Total Portfolio Value: ₹49,95,000!"
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag compounding concepts to their real-world financial effects.",
      "items": [
        {
          "id": "rule_72",
          "label": "Rule of 72",
          "matchId": "def_r72"
        },
        {
          "id": "cagr_term",
          "label": "CAGR",
          "matchId": "def_cagr"
        },
        {
          "id": "time_horiz",
          "label": "Time Horizon",
          "matchId": "def_horiz"
        }
      ],
      "zones": [
        {
          "id": "def_r72",
          "text": "Quick formula to calculate years required to double money (72 ÷ Return Rate %)"
        },
        {
          "id": "def_cagr",
          "text": "Compound Annual Growth Rate - smoothing out annual market volatility"
        },
        {
          "id": "def_horiz",
          "text": "The number of years you allow investments to compound undisturbed"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each card to see how doubling time accelerates at different return rates.",
      "cards": [
        {
          "title": "Bank FD (6%)",
          "emoji": "🏦",
          "reveal": "72 ÷ 6 = 12 Years to double your money."
        },
        {
          "title": "Nifty Index (12%)",
          "emoji": "📈",
          "reveal": "72 ÷ 12 = 6 Years to double your money!"
        },
        {
          "title": "Alpha Portfolio (15%)",
          "emoji": "🚀",
          "reveal": "72 ÷ 15 = 4.8 Years to double your money!"
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the investment period to the primary compounding driver.",
      "pairs": [
        {
          "leftId": "dur_1_5",
          "leftText": "Years 1 to 5",
          "rightId": "drv_1_5",
          "rightText": "Your Fresh Capital Contributions"
        },
        {
          "leftId": "dur_10_20",
          "leftText": "Years 10 to 20",
          "rightId": "drv_10_20",
          "rightText": "Returns on Past Accumulated Gains"
        },
        {
          "leftId": "dur_25_30",
          "leftText": "Years 25 to 30",
          "rightId": "drv_25_30",
          "rightText": "Massive Exponential Wealth Explosion"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "Why does interrupting compounding by constantly withdrawing money destroy long-term wealth?",
      "options": [
        {
          "text": "It resets the base capital and stops future exponential interest multiplication",
          "correct": true
        },
        {
          "text": "Banks will cancel your PAN card",
          "correct": false
        },
        {
          "text": "Market prices freeze when cash is withdrawn",
          "correct": false
        }
      ],
      "explanation": "Charlie Munger's golden rule: 'The first rule of compounding is to never interrupt it unnecessarily.' Withdrawing cuts off exponential growth trees."
    },
    {
      "type": "trading_challenge",
      "title": "The Market Crash Temptation",
      "description": "You have been running a ₹10,000 monthly SIP for 4 years. A global geopolitical event causes Nifty to crash 20% in two weeks. Your portfolio is temporarily in the red. What is your move?",
      "choices": [
        {
          "text": "Continue the SIP (and top-up extra if you have cash reserves)",
          "outcome": "Brilliant discipline! You buy more mutual fund units at bargain prices. When the market recovers, your portfolio explodes in value.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Stop the SIP and panic-sell everything at the bottom",
          "outcome": "Worst possible decision! You lock in temporary paper losses into permanent capital destruction.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Switch to high-risk penny stocks to make money back fast",
          "outcome": "High ruin risk. Gambler's fallacy destroys another trading account.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
