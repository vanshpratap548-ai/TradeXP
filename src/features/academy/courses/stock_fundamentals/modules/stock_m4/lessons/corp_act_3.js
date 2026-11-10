/**
 * Lesson: Rights Issues & Share Buybacks (corp_act_3)
 * Module: stock_m4 | Course: stock_fundamentals
 */

export const lessonData = {
  "id": "corp_act_3",
  "title": "Rights Issues & Share Buybacks",
  "module": "Stock Market Fundamentals",
  "xp": 50,
  "difficulty": "Beginner",
  "timeEst": "5 Mins",
  "badgeName": "Buyback Strategist",
  "badgeIcon": "🔄",
  "slides": [
    {
      "type": "story",
      "character": "Vikram",
      "avatar": "👴",
      "text": "When a company has extra cash and believes its own stock is undervalued by the market, it can launch a Share Buyback. It buys shares back from investors and cancels them. Fewer shares exist, so every remaining share becomes more valuable!",
      "illustration": "🔄"
    },
    {
      "type": "scenario",
      "situation": "TCS shares trade at ₹3,800. Management announces a tender buyback at ₹4,500 per share (an 18% premium) using its surplus cash reserves.",
      "question": "Why is TCS offering to pay ₹4,500 when market price is only ₹3,800?",
      "options": [
        {
          "text": "To give shareholders an attractive incentive to tender and signal management confidence in fair value",
          "correct": true,
          "feedback": "Correct! Tender buyback premiums reward long-term investors and signal intrinsic value confidence."
        },
        {
          "text": "Because management made a mathematical calculation mistake",
          "correct": false,
          "feedback": "Incorrect! Buybacks are formally approved by the Board and SEBI."
        },
        {
          "text": "To take the company completely private immediately",
          "correct": false,
          "feedback": "Incorrect! Public shareholding remains above the mandatory 25% threshold."
        }
      ]
    },
    {
      "type": "simulation",
      "instructions": "Simulate a tender buyback. Buy 20 TCS shares at ₹3,800. Tender into the buyback at ₹4,500. Target profit: ₹3,000.",
      "symbol": "TCS_BUYBACK",
      "initialPrice": 3800,
      "balance": 80000,
      "targetProfit": 3000,
      "events": [
        {
          "price": 3800,
          "news": "Buyback approved. Record date announced."
        },
        {
          "price": 3950,
          "news": "Market price climbs as investors accumulate for buyback."
        },
        {
          "price": 4200,
          "news": "Tender window opens at ₹4,500 fixed price."
        },
        {
          "price": 4500,
          "news": "Shares successfully tendered! Direct profit credited to bank."
        }
      ]
    },
    {
      "type": "drag_drop",
      "instructions": "Drag the capital actions to their respective operational purposes.",
      "items": [
        {
          "id": "rights_iss",
          "label": "Rights Issue",
          "matchId": "def_rights"
        },
        {
          "id": "buyback_act",
          "label": "Share Buyback",
          "matchId": "def_bb"
        },
        {
          "id": "of_sale",
          "label": "Offer for Sale (OFS)",
          "matchId": "def_ofs"
        }
      ],
      "zones": [
        {
          "id": "def_rights",
          "text": "Inviting existing shareholders to buy new shares at a discounted price"
        },
        {
          "id": "def_bb",
          "text": "Company repurchases its own shares from the open market or via tender to cancel them"
        },
        {
          "id": "def_ofs",
          "text": "Promoters sell a portion of their existing shares to meet public float norms"
        }
      ]
    },
    {
      "type": "click_reveal",
      "instructions": "Click each card to understand how buybacks benefit shareholders.",
      "cards": [
        {
          "title": "Higher EPS",
          "emoji": "📈",
          "reveal": "Earnings are divided across fewer remaining shares, mathematically boosting Earnings Per Share."
        },
        {
          "title": "Tax Efficiency",
          "emoji": "🛡️",
          "reveal": "Historically in India, buybacks have offered favorable tax treatment compared to direct dividend distributions."
        },
        {
          "title": "Signaling Effect",
          "emoji": "🎯",
          "reveal": "Proves management believes the current stock price is cheap and represents an excellent corporate investment."
        }
      ]
    },
    {
      "type": "match_following",
      "instructions": "Match the corporate event to the shareholder's choice.",
      "pairs": [
        {
          "leftId": "opt_rights",
          "leftText": "Rights Issue Offer",
          "rightId": "act_rights",
          "rightText": "Subscribe at Discount or Renounce"
        },
        {
          "leftId": "opt_bb",
          "leftText": "Tender Buyback",
          "rightId": "act_bb",
          "rightText": "Tender Shares at Fixed Premium"
        },
        {
          "leftId": "opt_div",
          "leftText": "Cash Dividend",
          "rightId": "act_div",
          "rightText": "Direct Electronic Bank Transfer"
        }
      ]
    },
    {
      "type": "mcq",
      "question": "What happens to the total number of outstanding company shares after a share buyback is executed?",
      "options": [
        {
          "text": "Outstanding shares decrease because repurchased shares are cancelled",
          "correct": true
        },
        {
          "text": "Outstanding shares double in volume",
          "correct": false
        },
        {
          "text": "Outstanding shares remain 100% unchanged",
          "correct": false
        }
      ],
      "explanation": "Under SEBI and Companies Act rules, repurchased shares must be extinguished and cancelled, reducing total outstanding equity shares."
    },
    {
      "type": "trading_challenge",
      "title": "The Discounted Rights Dilemma",
      "description": "You own shares in a telecom company. It announces a Rights Issue at ₹120 when market price is ₹160 (a 25% discount). You don't have fresh cash to invest. What should you do?",
      "choices": [
        {
          "text": "Renounce (sell) your Right Entitlements (RE) on the exchange for cash",
          "outcome": "Smart financial move! By selling your REs in the secondary market, you monetize your rights without investing fresh capital.",
          "correct": true,
          "xp": 20
        },
        {
          "text": "Ignore the notice and let the rights expire worthless",
          "outcome": "Loss! Letting rights expire without action dilutes your holding percentage and forfeits free cash value.",
          "correct": false,
          "xp": 0
        },
        {
          "text": "Sell your existing shares at a loss",
          "outcome": "Unnecessary panic. Rights can easily be monetized through renunciation.",
          "correct": false,
          "xp": 5
        }
      ]
    }
  ]
};

export default lessonData;
