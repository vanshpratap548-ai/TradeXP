/**
 * Assessment for Module: stock_m4
 * Course: stock_fundamentals
 */

export const assessmentData = {
  "moduleId": "stock_m4",
  "courseId": "stock_fundamentals",
  "moduleNumber": 4,
  "title": "Stock Market Fundamentals: Module 4 Assessment",
  "moduleName": "Corporate Actions & Shareholder Returns",
  "passingScore": 80,
  "xpReward": 150,
  "questions": [
    {
      "id": "q1",
      "type": "mcq",
      "topic": "Ex-Dividend Date",
      "question": "To be eligible to receive a declared corporate cash dividend, by when must you purchase the shares?",
      "options": [
        {
          "text": "On the Payment Date",
          "correct": false
        },
        {
          "text": "At least one day before the Ex-Dividend Date",
          "correct": true
        },
        {
          "text": "On or after the Ex-Dividend Date",
          "correct": false
        },
        {
          "text": "Exactly on the Record Date at 5:00 PM",
          "correct": false
        }
      ],
      "explanation": "Because trades take T+1 business days to settle, you must buy BEFORE the Ex-Dividend Date so your name is recorded in the official depositories on the Record Date."
    },
    {
      "id": "q2",
      "type": "mcq",
      "topic": "Stock Splits",
      "question": "If a company announces a 2:1 stock split, what happens to your total holding value immediately after the split?",
      "options": [
        {
          "text": "Your holding value doubles immediately",
          "correct": false
        },
        {
          "text": "Your holding value is cut in half",
          "correct": false
        },
        {
          "text": "Your holding value remains exactly the same (you own 2x shares at half the price)",
          "correct": true
        },
        {
          "text": "You must pay tax on the newly created shares",
          "correct": false
        }
      ],
      "explanation": "A stock split divides existing shares into smaller units to improve retail affordability. You receive twice as many shares, but each share is priced at half, keeping total value neutral."
    },
    {
      "id": "q3",
      "type": "mcq",
      "topic": "Bonus Shares",
      "question": "How are Bonus Shares funded by a company?",
      "options": [
        {
          "text": "By taking a bank loan from commercial banks",
          "correct": false
        },
        {
          "text": "By capitalizing accumulated free reserves and retained earnings into share capital",
          "correct": true
        },
        {
          "text": "By charging existing shareholders a nominal subscription fee",
          "correct": false
        },
        {
          "text": "By selling company machinery",
          "correct": false
        }
      ],
      "explanation": "Bonus shares are issued free of cost to existing shareholders by converting accumulated cash reserves on the balance sheet into equity share capital."
    },
    {
      "id": "q4",
      "type": "mcq",
      "topic": "Share Buybacks",
      "question": "Why do companies like TCS and Infosys execute share buybacks?",
      "options": [
        {
          "text": "To reduce outstanding shares, boost Earnings Per Share (EPS), and return excess cash tax-efficiently",
          "correct": true
        },
        {
          "text": "Because the company is running out of money and closing down",
          "correct": false
        },
        {
          "text": "To transfer company ownership directly to the government",
          "correct": false
        },
        {
          "text": "To prevent retail shareholders from attending AGMs",
          "correct": false
        }
      ],
      "explanation": "Buybacks extinguish shares from the market, concentrating company earnings across fewer shares (higher EPS) and signaling management confidence in undervaluation."
    },
    {
      "id": "q5",
      "type": "mcq",
      "topic": "Ex-Date Price Adjustment",
      "question": "What typically happens to a stock's market price on its Ex-Dividend morning?",
      "options": [
        {
          "text": "It opens higher by 10%",
          "correct": false
        },
        {
          "text": "It automatically adjusts downward by approximately the dividend payout per share",
          "correct": true
        },
        {
          "text": "It is halted from trading for the entire session",
          "correct": false
        },
        {
          "text": "It doubles in value",
          "correct": false
        }
      ],
      "explanation": "Since the dividend cash has left the company's balance sheet and new buyers are no longer eligible for that payout, the market price naturally adjusts down by the dividend amount."
    },
    {
      "id": "q6",
      "type": "numerical",
      "topic": "Dividend Yield Calculation",
      "question": "Numerical Dividend Challenge: A stock trades at ₹250 per share. Over the past 12 months, the company paid a total dividend of ₹12.50 per share. What is the annual Dividend Yield as a percentage?",
      "prompt": "Calculate Dividend Yield = (Dividend Per Share / Share Price) × 100",
      "correctValue": 5,
      "unit": "%",
      "tolerance": 0.1,
      "hint": "(₹12.50 / ₹250) × 100 = 5.0%.",
      "explanation": "Dividend Yield = (₹12.50 / ₹250) × 100 = 5.0%. A 5% yield provides strong cash flow returns in addition to potential stock price appreciation."
    },
    {
      "id": "q7",
      "type": "chart",
      "topic": "Stock Split Value Neutrality",
      "chartType": "split_comparison",
      "question": "Visual Comparison Challenge: Inspect the Pre-Split vs Post-Split chart below for a 1:2 split. What happened to the Shareholder Net Worth?",
      "chartData": {
        "preSplit": {
          "shares": 50,
          "price": 1000,
          "netWorth": 50000
        },
        "postSplit": {
          "shares": 100,
          "price": 500,
          "netWorth": 50000
        }
      },
      "options": [
        {
          "text": "Net Worth remains unchanged at ₹50,000 (50 × ₹1000 = 100 × ₹500)",
          "correct": true
        },
        {
          "text": "Net Worth increased to ₹1,00,000",
          "correct": false
        },
        {
          "text": "Net Worth dropped because share price fell to ₹500",
          "correct": false
        },
        {
          "text": "The investor lost 50% of their investment",
          "correct": false
        }
      ],
      "explanation": "Stock splits are purely mathematical subdivisions. While the number of shares doubles to 100, the price halves to ₹500, resulting in the exact same net worth of ₹50,000."
    }
  ]
};

export default assessmentData;
