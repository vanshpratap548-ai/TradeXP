/**
 * Lesson: EBITDA vs Operating Profit (mkt_eco_1)
 * Module: fin_m2 | Course: financial_statements
 */

export const lessonData = {
  "id": "mkt_eco_1",
  "title": "SEBI & Market Regulators",
  "module": "Market Ecosystem",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "4 Mins",
  "badgeName": "SEBI Cadet",
  "badgeIcon": "🛡️",
  "slides": [
    {
      "type": "story",
      "character": "Vikram",
      "avatar": "👴",
      "text": "Without a referee, cricket matches would be chaos. In the stock market, SEBI (Securities and Exchange Board of India) is that referee. Established in 1992, it protects retail investors.",
      "illustration": "⚖️"
    },
    {
      "type": "scenario",
      "situation": "You notice a telegram group promising guaranteed 50% monthly returns if you transfer money to a private trader.",
      "question": "Should you invest?",
      "options": [
        {
          "text": "Yes, it is highly profitable",
          "correct": false,
          "feedback": "No! SEBI prohibits unauthorized advisors promising guaranteed returns. It is likely a scam."
        },
        {
          "text": "No, check if they are SEBI registered",
          "correct": true,
          "feedback": "Correct! Always verify SEBI registration to avoid fraudulent schemes."
        },
        {
          "text": "Only if they show past profit screenshots",
          "correct": false,
          "feedback": "No! Screenshots can be easily faked. Insist on SEBI registration."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Simulate a regulator auditing brokers. Ban fraudulent firms. Profit/Safety target: ₹1000.",
      "symbol": "SEBI_AUDIT",
      "initialPrice": 100,
      "balance": 10000,
      "targetProfit": 1000,
      "events": [
        {
          "price": 100,
          "news": "Audit starts. All broker accounts under review."
        },
        {
          "price": 150,
          "news": "Karvy Broking caught misusing client funds! Penalty issued."
        },
        {
          "price": 80,
          "news": "Unauthorized tip provider banned. Public safety increases."
        },
        {
          "price": 200,
          "news": "SEBI introduces tighter margin rules to protect retail traders."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the regulators to their respective domains.",
      "items": [
        {
          "id": "sebi",
          "label": "SEBI",
          "matchId": "def_sebi"
        },
        {
          "id": "rbi",
          "label": "RBI",
          "matchId": "def_rbi"
        },
        {
          "id": "irdai",
          "label": "IRDAI",
          "matchId": "def_irdai"
        }
      ],
      "zones": [
        {
          "id": "def_sebi",
          "text": "Regulates stock markets, mutual funds, and IPOs"
        },
        {
          "id": "def_rbi",
          "text": "Governs commercial banking, repo rates, and currency"
        },
        {
          "id": "def_irdai",
          "text": "Regulates insurance products and companies"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click to explore SEBI's core goals.",
      "cards": [
        {
          "title": "Investor Protection",
          "emoji": "🛡️",
          "reveal": "Prevents unfair trade practices and provides grievance portals like SCORES."
        },
        {
          "title": "Market Development",
          "emoji": "🚀",
          "reveal": "Introduces digital reforms like Demat accounts and fast settlements (T+1)."
        },
        {
          "title": "Fair Practices",
          "emoji": "🔍",
          "reveal": "Monitors and bans insider trading and stock manipulation schemes."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the regulator to the entity it governs.",
      "pairs": [
        {
          "leftId": "sebi_e",
          "leftText": "Stock Brokers",
          "rightId": "SEBI",
          "rightText": "SEBI"
        },
        {
          "leftId": "rbi_e",
          "leftText": "HDFC Bank",
          "rightId": "RBI",
          "rightText": "RBI"
        },
        {
          "leftId": "irdai_e",
          "leftText": "LIC Insurance",
          "rightId": "IRDAI",
          "rightText": "IRDAI"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "In which year was SEBI granted statutory powers?",
      "options": [
        {
          "text": "1947",
          "correct": false
        },
        {
          "text": "1992",
          "correct": true
        },
        {
          "text": "2005",
          "correct": false
        }
      ],
      "explanation": "SEBI was established in 1988 but received formal legal powers through the SEBI Act in 1992."
    },
    {
      "type": "trading_challenge",
      "title": "The Pump and Dump Alert",
      "description": "A penny stock surges 20% daily for 5 days. A viral message says 'Buy now, big corporate announcement coming!'. What is your decision?",
      "choices": [
        {
          "text": "Avoid. This is likely a pump-and-dump scheme",
          "outcome": "Correct decision. A week later, the stock crashes back to its original price, trapping greedy buyers.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Buy shares to capture listing momentum",
          "outcome": "You buy at the peak. The promoters sell out, the price locks in a lower circuit, and you lose 80% of your capital.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Report the stock ticker to SEBI's grievance portal",
          "outcome": "Outstanding civic responsibility! You report it, saving fellow investors from getting trapped.",
          "correct": true,
          "xp": 25
        }
      ]
    }
  ]
};

export default lessonData;
