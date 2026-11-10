/**
 * Assessment for Module: stock_m5
 * Course: stock_fundamentals
 */

export const assessmentData = {
  "moduleId": "stock_m5",
  "courseId": "stock_fundamentals",
  "moduleNumber": 5,
  "title": "Stock Market Fundamentals: Module 5 Assessment",
  "moduleName": "Safe Investing & The Compounding Engine",
  "passingScore": 80,
  "xpReward": 150,
  "questions": [
    {
      "id": "q1",
      "type": "mcq",
      "topic": "Risk-Return Tradeoff",
      "question": "What is the foundational law of financial markets regarding risk and return?",
      "options": [
        {
          "text": "High guaranteed returns exist with zero financial risk if you find the right tips",
          "correct": false
        },
        {
          "text": "Higher potential return mathematically requires taking on higher uncertainty and potential volatility",
          "correct": true
        },
        {
          "text": "Bonds always outperform equities over 20-year horizons",
          "correct": false
        },
        {
          "text": "Penny stocks are safer than blue-chip companies",
          "correct": false
        }
      ],
      "explanation": "There is no free lunch in finance. To achieve returns that outpace inflation, investors must accept price volatility and business uncertainty."
    },
    {
      "id": "q2",
      "type": "mcq",
      "topic": "Inflation Impact",
      "question": "If consumer price inflation is 6% per annum and your savings account earns 3% interest, what is your REAL purchasing power return?",
      "options": [
        {
          "text": "+9% gain",
          "correct": false
        },
        {
          "text": "-3% net loss in purchasing power",
          "correct": true
        },
        {
          "text": "Zero impact",
          "correct": false
        },
        {
          "text": "+3% gain",
          "correct": false
        }
      ],
      "explanation": "Real Return = Nominal Return (3%) - Inflation (6%) = -3%. Keeping long-term wealth in low-interest cash guarantees loss of purchasing power over time."
    },
    {
      "id": "q3",
      "type": "mcq",
      "topic": "Systematic Investment Plan (SIP)",
      "question": "How does a monthly SIP (Systematic Investment Plan) benefit retail investors during market downturns?",
      "options": [
        {
          "text": "It cancels all your investments automatically during a crash",
          "correct": false
        },
        {
          "text": "Rupee Cost Averaging: Your fixed monthly amount buys MORE units at lower prices",
          "correct": true
        },
        {
          "text": "It guarantees that you never experience a negative portfolio month",
          "correct": false
        },
        {
          "text": "It doubles your bank interest rate",
          "correct": false
        }
      ],
      "explanation": "Rupee Cost Averaging means that when the market drops, your fixed monthly SIP buys more shares/units at discounted valuations, lowering your average cost."
    },
    {
      "id": "q4",
      "type": "mcq",
      "topic": "Emergency Fund First",
      "question": "Before investing significant money into the stock market, what should every beginner establish first?",
      "options": [
        {
          "text": "A high-leverage intraday trading account",
          "correct": false
        },
        {
          "text": "An emergency fund covering 6-12 months of living expenses in safe, liquid instruments",
          "correct": true
        },
        {
          "text": "A personal loan to buy hyped IPO stocks",
          "correct": false
        },
        {
          "text": "An expensive paid stock advisory subscription",
          "correct": false
        }
      ],
      "explanation": "Without an emergency buffer, unexpected life expenses (medical, job loss) will force you to panic-sell stocks at bad market lows, sabotaging compounding."
    },
    {
      "id": "q5",
      "type": "mcq",
      "topic": "Time Horizon",
      "question": "Why is a long investment time horizon (7+ years) the ultimate antidote to equity volatility?",
      "options": [
        {
          "text": "Over short terms, market prices fluctuate wildly on noise, but over long terms they reflect corporate earnings growth",
          "correct": true
        },
        {
          "text": "Because stock exchanges forgive all losses after 7 years",
          "correct": false
        },
        {
          "text": "Government laws mandate that all stocks must be profitable after 7 years",
          "correct": false
        },
        {
          "text": "Short-term trading has lower tax rates than long-term investing",
          "correct": false
        }
      ],
      "explanation": "In the short run, the market is a voting machine driven by headlines and sentiment; in the long run, it is a weighing machine that tracks business earnings."
    },
    {
      "id": "q6",
      "type": "numerical",
      "topic": "Rule of 72 Compounding",
      "question": "Numerical Compounding Challenge: Using the famous financial 'Rule of 72' (Years to Double = 72 ÷ Annual Return %), if an equity index portfolio compounds at an average rate of 12% per year, how many years will it take for your invested capital to double?",
      "prompt": "Calculate Years to Double = 72 / 12",
      "correctValue": 6,
      "unit": "Years",
      "tolerance": 0,
      "hint": "72 divided by 12 = 6 Years.",
      "explanation": "By the Rule of 72: 72 ÷ 12% = 6 Years. An investment of ₹1,00,000 at 12% CAGR doubles to ₹2,00,000 in 6 years, and to ₹4,00,000 in 12 years."
    },
    {
      "id": "q7",
      "type": "chart",
      "topic": "Compounding Growth Curve",
      "chartType": "compounding_hockey_stick",
      "question": "Visual Wealth Growth Challenge: Inspect the 30-year Compounding Curve below. In which phase does the overwhelming majority of total wealth accumulation occur?",
      "chartData": {
        "year10": {
          "invested": 1200000,
          "wealth": 2320000,
          "interestShare": "48%"
        },
        "year20": {
          "invested": 2400000,
          "wealth": 9990000,
          "interestShare": "76%"
        },
        "year30": {
          "invested": 3600000,
          "wealth": 35300000,
          "interestShare": "90%"
        }
      },
      "options": [
        {
          "text": "Years 20 to 30 (The Exponential Hockey Stick phase, where compounding on past gains dwarfs total contributions)",
          "correct": true
        },
        {
          "text": "Years 1 to 5 (Where initial cash contributions are made)",
          "correct": false
        },
        {
          "text": "Growth is completely linear with zero compounding effect",
          "correct": false
        },
        {
          "text": "Years 5 to 10",
          "correct": false
        }
      ],
      "explanation": "Compounding is an exponential hockey stick. In years 20 to 30, the returns generated on past returns (₹2.5+ Crores) dramatically exceed the total money invested (₹36 Lakhs)."
    }
  ]
};

export default assessmentData;
