/**
 * Assessment for Module: stock_m1
 * Course: stock_fundamentals
 */

export const assessmentData = {
  "moduleId": "stock_m1",
  "courseId": "stock_fundamentals",
  "moduleNumber": 1,
  "title": "Stock Market Fundamentals: Module 1 Assessment",
  "moduleName": "Introduction to Equities & Shares",
  "passingScore": 80,
  "xpReward": 150,
  "questions": [
    {
      "id": "q1",
      "type": "mcq",
      "topic": "Equity Ownership",
      "question": "When you purchase equity shares of a company on the NSE or BSE, what are you legally entitled to?",
      "options": [
        {
          "text": "A guaranteed fixed interest payment every month",
          "correct": false
        },
        {
          "text": "Fractional ownership of the business, its assets, and its future profits",
          "correct": true
        },
        {
          "text": "A corporate debenture that the company must repay within 12 months",
          "correct": false
        },
        {
          "text": "An executive employment position inside the company",
          "correct": false
        }
      ],
      "explanation": "Equity shares represent true fractional ownership in the company. You participate in long-term earnings growth and dividend payouts, without fixed interest guarantees."
    },
    {
      "id": "q2",
      "type": "mcq",
      "topic": "Stock Exchanges",
      "question": "What is the primary operational function of a stock exchange like NSE or BSE?",
      "options": [
        {
          "text": "To lend money directly to struggling startups",
          "correct": false
        },
        {
          "text": "To act as a transparent, automated matching platform for buyers and sellers",
          "correct": true
        },
        {
          "text": "To guarantee that share prices only rise and never fall",
          "correct": false
        },
        {
          "text": "To set the daily profits for all listed corporations",
          "correct": false
        }
      ],
      "explanation": "Exchanges are neutral, highly regulated order-matching platforms. Electronic trading systems match buyer bid orders with seller ask orders in milliseconds."
    },
    {
      "id": "q3",
      "type": "mcq",
      "topic": "Initial Public Offerings",
      "question": "Why does an unlisted private company decide to launch an IPO (Initial Public Offering)?",
      "options": [
        {
          "text": "To raise public equity capital for expansion, debt repayment, or early investor exits",
          "correct": true
        },
        {
          "text": "Because public listing allows the company to stop filing tax returns",
          "correct": false
        },
        {
          "text": "To avoid following SEBI regulations and compliance guidelines",
          "correct": false
        },
        {
          "text": "To guarantee 100% annual returns to the founding promoters",
          "correct": false
        }
      ],
      "explanation": "An IPO transitions a company from private to publicly traded, enabling it to raise capital from millions of retail and institutional investors."
    },
    {
      "id": "q4",
      "type": "mcq",
      "topic": "Primary vs Secondary Market",
      "question": "When an investor buys shares during an IPO bidding window, in which market segment does that transaction occur?",
      "options": [
        {
          "text": "Secondary Market",
          "correct": false
        },
        {
          "text": "Commodity Derivatives Market",
          "correct": false
        },
        {
          "text": "Primary Market",
          "correct": true
        },
        {
          "text": "Unregulated Dark Pool",
          "correct": false
        }
      ],
      "explanation": "The Primary Market is where new securities are created and issued directly by the company (IPO). Once listed, trading between investors happens in the Secondary Market."
    },
    {
      "id": "q5",
      "type": "mcq",
      "topic": "Limited Liability",
      "question": "What does the concept of 'Limited Liability' mean for a retail stock investor?",
      "options": [
        {
          "text": "You can lose more money than your initial investment if the company goes bankrupt",
          "correct": false
        },
        {
          "text": "The maximum financial loss is strictly limited to the amount invested in buying shares",
          "correct": true
        },
        {
          "text": "You are personally responsible for paying off company debts with your personal assets",
          "correct": false
        },
        {
          "text": "You are only allowed to own shares for a maximum of 12 months",
          "correct": false
        }
      ],
      "explanation": "As an equity shareholder, your liability is limited strictly to the capital you invested. Even if the company goes into liquidation, creditors cannot claim your personal assets."
    },
    {
      "id": "q6",
      "type": "numerical",
      "topic": "Market Capitalization Calculation",
      "question": "Numerical Challenge: A listed company on the NSE has 5,00,00,000 (5 Crore) total issued shares. Its shares are currently trading at ₹400 each. What is the total Market Capitalization of this company in ₹ Crores?",
      "prompt": "Calculate Market Cap = (Total Shares × Share Price) in Crores",
      "correctValue": 2000,
      "unit": "₹ Crores",
      "tolerance": 0.1,
      "hint": "Multiply 5 Crore shares by ₹400 = ₹2,000 Crores.",
      "explanation": "Market Cap = 5,00,00,000 shares × ₹400 = ₹20,00,00,00,000, which equals ₹2,000 Crores. In Indian markets, this places the company comfortably in the Small-to-Mid Cap category."
    },
    {
      "id": "q7",
      "type": "chart",
      "topic": "Order Book & Market Depth",
      "chartType": "order_book",
      "question": "Visual Market Depth Challenge: Look at the live Order Book (Market Depth) below. What is the current Bid-Ask Spread between the best buyer and the best seller?",
      "chartData": {
        "bids": [
          {
            "orders": 5,
            "qty": 850,
            "price": 1540.2
          },
          {
            "orders": 9,
            "qty": 1400,
            "price": 1540
          },
          {
            "orders": 14,
            "qty": 3200,
            "price": 1539.5
          }
        ],
        "asks": [
          {
            "orders": 4,
            "qty": 620,
            "price": 1540.6
          },
          {
            "orders": 8,
            "qty": 1100,
            "price": 1541
          },
          {
            "orders": 19,
            "qty": 4500,
            "price": 1541.5
          }
        ]
      },
      "options": [
        {
          "text": "₹0.40 (₹1540.60 Best Ask - ₹1540.20 Best Bid)",
          "correct": true
        },
        {
          "text": "₹0.80 (Difference between order limits)",
          "correct": false
        },
        {
          "text": "₹1.00 (Standard broker commission)",
          "correct": false
        },
        {
          "text": "₹0.20 (Lowest tick price)",
          "correct": false
        }
      ],
      "explanation": "The Bid-Ask Spread is the difference between the lowest price a seller is willing to accept (Best Ask: ₹1540.60) and the highest price a buyer is willing to offer (Best Bid: ₹1540.20). Spread = ₹1540.60 - ₹1540.20 = ₹0.40."
    }
  ]
};

export default assessmentData;
