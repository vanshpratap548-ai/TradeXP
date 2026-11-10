/**
 * Standalone Lesson: Qualitative Analysis (fund_analysis_1)
 */

export const lessonData = {
  "id": "fund_analysis_1",
  "title": "Qualitative Analysis",
  "module": "Fundamental Analysis",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "4 Mins",
  "badgeName": "Moat Finder",
  "badgeIcon": "🏰",
  "slides": [
    {
      "type": "story",
      "character": "Vikram",
      "avatar": "👴",
      "text": "Fundamental analysis helps you buy a business, not a ticker. Qualitative analysis looks at non-numeric things: management quality, brand power, and economic moats.",
      "illustration": "🏰"
    },
    {
      "type": "scenario",
      "situation": "You are analyzing two tea companies in India. Company A has a strong brand (everyone asks for it by name). Company B has no brand but is slightly cheaper.",
      "question": "Which company has a competitive advantage (Moat)?",
      "options": [
        {
          "text": "Company B because it is cheaper",
          "correct": false,
          "feedback": "No! Low price alone without brand power is easily copyable."
        },
        {
          "text": "Company A because of brand loyalty",
          "correct": true,
          "feedback": "Correct! Brand equity allows Company A to charge premium prices. This is a Moat."
        },
        {
          "text": "Neither; tea has no moats",
          "correct": false,
          "feedback": "No! Brand value is a major moat in consumer products."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Analyze moats. Avoid generic products. Invest in moat giants. Profit target: ₹500.",
      "symbol": "MOAT_CHECK",
      "initialPrice": 100,
      "balance": 10000,
      "targetProfit": 500,
      "events": [
        {
          "price": 100,
          "news": "Analyzing consumer brands. Brand equity evaluated."
        },
        {
          "price": 120,
          "news": "Company increases prices by 5%. Customers continue buying! Revenue climbs."
        },
        {
          "price": 90,
          "news": "Generic competitor enters. Moat company unaffected."
        },
        {
          "price": 130,
          "news": "Corporate earnings grow due to pricing power! Target met."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the qualitative parameters to their definitions.",
      "items": [
        {
          "id": "moat",
          "label": "Economic Moat",
          "matchId": "def_moat"
        },
        {
          "id": "gov",
          "label": "Corp Governance",
          "matchId": "def_gov"
        }
      ],
      "zones": [
        {
          "id": "def_moat",
          "text": "A company's unique advantage that protects it from competitors"
        },
        {
          "id": "def_gov",
          "text": "The rules and ethics by which management runs the business"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each moat type to learn how companies survive.",
      "cards": [
        {
          "title": "Brand Moat",
          "emoji": "🏷️",
          "reveal": "Customers trust the name and pay more. E.g. iPhone, Maggi."
        },
        {
          "title": "Network Effect",
          "emoji": "🌐",
          "reveal": "The product becomes more valuable as more people use it. E.g. WhatsApp, NSE."
        },
        {
          "title": "Cost Advantage",
          "emoji": "📉",
          "reveal": "Producing goods at a cost competitors cannot match. E.g. DMart."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the company to its primary economic moat.",
      "pairs": [
        {
          "leftId": "dmart",
          "leftText": "DMart Retail",
          "rightId": "LOW_COST_OPS",
          "rightText": "LOW_COST_OPS"
        },
        {
          "leftId": "pidilite",
          "leftText": "Fevicol (Pidilite)",
          "rightId": "BRAND_DOMINANCE",
          "rightText": "BRAND_DOMINANCE"
        },
        {
          "leftId": "irctc",
          "leftText": "IRCTC Railways",
          "rightId": "MONOPOLY",
          "rightText": "MONOPOLY"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What is an 'Economic Moat'?",
      "options": [
        {
          "text": "A cash reserve held at the central bank",
          "correct": false
        },
        {
          "text": "A sustainable competitive advantage over rivals",
          "correct": true
        },
        {
          "text": "A debt repayment program",
          "correct": false
        }
      ],
      "explanation": "Moats protect companies from competitors, ensuring long-term profitability."
    },
    {
      "type": "trading_challenge",
      "title": "The Management Red Flag",
      "description": "You own shares in a tech company. The CEO is accused of transferring corporate funds to a private family company. The auditor resigns. What do you do?",
      "choices": [
        {
          "text": "Sell immediately. Corporate governance failure is a major red flag.",
          "outcome": "Correct. Corporate governance issues destroy trust. The stock falls 40% in two weeks.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Hold and wait for management explanation",
          "outcome": "Poor choice. Auditing irregularities are severe warnings. You suffer deep losses.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Buy more because the stock price dropped",
          "outcome": "Extremely risky. Do not average down on companies facing fraud allegations.",
          "correct": false,
          "xp": 0
        }
      ]
    }
  ]
};

export default lessonData;
