/**
 * Assessment for Module: stock_m2
 * Course: stock_fundamentals
 */

export const assessmentData = {
  "moduleId": "stock_m2",
  "courseId": "stock_fundamentals",
  "moduleNumber": 2,
  "title": "Stock Market Fundamentals: Module 2 Assessment",
  "moduleName": "Market Ecosystem & Key Participants",
  "passingScore": 80,
  "xpReward": 150,
  "questions": [
    {
      "id": "q1",
      "type": "mcq",
      "topic": "Regulators",
      "question": "What is the primary mission of the Securities and Exchange Board of India (SEBI)?",
      "options": [
        {
          "text": "To guarantee that all retail investors earn at least 15% return per annum",
          "correct": false
        },
        {
          "text": "To protect investor interests, prevent market manipulation, and regulate capital market entities",
          "correct": true
        },
        {
          "text": "To set the daily interest rate for commercial bank fixed deposits",
          "correct": false
        },
        {
          "text": "To print Indian rupee banknotes and manage currency reserves",
          "correct": false
        }
      ],
      "explanation": "SEBI is the statutory market regulator in India. Its statutory mandate is to protect investor interests, regulate securities markets, and promote transparent financial practices."
    },
    {
      "id": "q2",
      "type": "mcq",
      "topic": "Depositories",
      "question": "Where are your purchased equity shares electronically stored in India?",
      "options": [
        {
          "text": "In your stock broker's personal bank account",
          "correct": false
        },
        {
          "text": "In a physical safety locker at your local post office",
          "correct": false
        },
        {
          "text": "In a Demat account with national depositories (NSDL or CDSL)",
          "correct": true
        },
        {
          "text": "On the listed company's personal hard drive",
          "correct": false
        }
      ],
      "explanation": "In India, shares exist in dematerialized (electronic) form and are safely stored with government-regulated depositories: NSDL (National Securities Depository Limited) or CDSL (Central Depository Services Limited)."
    },
    {
      "id": "q3",
      "type": "mcq",
      "topic": "Demat vs Trading Account",
      "question": "What is the difference between a Trading Account and a Demat Account?",
      "options": [
        {
          "text": "A Trading Account executes buy/sell orders, while a Demat Account holds your securities electronically",
          "correct": true
        },
        {
          "text": "A Demat Account is used only for crypto, while Trading Accounts are for stocks",
          "correct": false
        },
        {
          "text": "They are completely identical with no functional difference",
          "correct": false
        },
        {
          "text": "A Demat Account allows margin borrowing, while Trading Accounts only hold cash",
          "correct": false
        }
      ],
      "explanation": "Think of your Trading Account as your shopping vehicle that places orders on the exchange, and your Demat Account as your digital bank vault where the purchased shares reside."
    },
    {
      "id": "q4",
      "type": "mcq",
      "topic": "Market Trends",
      "question": "What characterizes a 'Bull Market' in financial terminology?",
      "options": [
        {
          "text": "Prolonged periods of widespread panic and dropping prices",
          "correct": false
        },
        {
          "text": "A sustained period of rising prices, economic optimism, and strong investor confidence",
          "correct": true
        },
        {
          "text": "A market where only government bonds can be bought",
          "correct": false
        },
        {
          "text": "When the market remains completely flat with zero price movement for years",
          "correct": false
        }
      ],
      "explanation": "A Bull Market refers to sustained upward price momentum driven by strong corporate earnings, economic expansion, and optimistic sentiment (represented by the bull thrusting horns upward)."
    },
    {
      "id": "q5",
      "type": "mcq",
      "topic": "Broker Default Safety",
      "question": "If your registered stock broker unexpectedly declares bankruptcy, what happens to your shares?",
      "options": [
        {
          "text": "All your shares are immediately liquidated to pay off the broker's debts",
          "correct": false
        },
        {
          "text": "Your shares remain 100% safe because they reside with NSDL/CDSL, not on the broker's balance sheet",
          "correct": true
        },
        {
          "text": "The government takes 50% of your holdings as an administrative penalty",
          "correct": false
        },
        {
          "text": "You must buy back your shares at the current market price",
          "correct": false
        }
      ],
      "explanation": "Brokers are only intermediaries (Depository Participants). Your securities are held directly in your name inside NSDL/CDSL depository accounts, fully segregated from broker assets."
    },
    {
      "id": "q6",
      "type": "numerical",
      "topic": "Settlement Cycle T+1",
      "question": "Numerical Settlement Challenge: In India's modern T+1 rolling settlement system, if you execute a buy order for 100 shares of Reliance on Wednesday at 11:00 AM, by what day will the shares be officially credited into your Demat account?",
      "prompt": "Enter 1 for Thursday, 2 for Friday, 3 for Monday",
      "correctValue": 1,
      "unit": "Day Code (1 = Thursday)",
      "tolerance": 0,
      "hint": "T is Trading Day (Wednesday). T+1 is the very next business day (Thursday).",
      "explanation": "Under SEBI's world-leading T+1 settlement cycle, trades executed on Day T (Wednesday) are settled and credited to your Demat account on the next business day (Thursday)."
    },
    {
      "id": "q7",
      "type": "chart",
      "topic": "Market Ecosystem Architecture",
      "chartType": "hierarchy",
      "question": "Visual Flow Challenge: Inspect the Market Architecture Flow diagram below. Who is the central entity that guarantees trade settlement if a counterparty defaults?",
      "chartData": {
        "nodes": [
          {
            "id": "investor",
            "label": "Retail Investor",
            "role": "Originator"
          },
          {
            "id": "broker",
            "label": "Stock Broker (DP)",
            "role": "Intermediary"
          },
          {
            "id": "exchange",
            "label": "Stock Exchange (NSE/BSE)",
            "role": "Matching Engine"
          },
          {
            "id": "clearing",
            "label": "Clearing Corporation (NSCCL)",
            "role": "Central Counterparty Guarantee"
          },
          {
            "id": "depository",
            "label": "Depository (NSDL/CDSL)",
            "role": "Securities Custodian"
          }
        ]
      },
      "options": [
        {
          "text": "Clearing Corporation (e.g. NSCCL / ICCL) as Central Counterparty (CCP)",
          "correct": true
        },
        {
          "text": "The individual retail investor on the other side",
          "correct": false
        },
        {
          "text": "The local bank where the investor holds an account",
          "correct": false
        },
        {
          "text": "Commercial courier services",
          "correct": false
        }
      ],
      "explanation": "Clearing Corporations act as the Central Counterparty (CCP) to every trade, becoming the buyer to every seller and seller to every buyer, legally novating and guaranteeing zero settlement failure."
    }
  ]
};

export default assessmentData;
