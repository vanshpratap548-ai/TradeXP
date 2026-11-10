/**
 * Assessment for Module: stock_m3
 * Course: stock_fundamentals
 */

export const assessmentData = {
  "moduleId": "stock_m3",
  "courseId": "stock_fundamentals",
  "moduleNumber": 3,
  "title": "Stock Market Fundamentals: Module 3 Assessment",
  "moduleName": "Stock Prices, Orders & Candlestick Anatomy",
  "passingScore": 80,
  "xpReward": 150,
  "questions": [
    {
      "id": "q1",
      "type": "mcq",
      "topic": "Candlestick Anatomy",
      "question": "In a green (bullish) candlestick, what do the bottom and top boundaries of the solid 'real body' represent?",
      "options": [
        {
          "text": "Bottom is Low, Top is High",
          "correct": false
        },
        {
          "text": "Bottom is Open price, Top is Close price",
          "correct": true
        },
        {
          "text": "Bottom is Close price, Top is Open price",
          "correct": false
        },
        {
          "text": "Bottom is Stop-loss, Top is Target price",
          "correct": false
        }
      ],
      "explanation": "In a bullish candle, price closes higher than it opened. Therefore, the bottom of the real body is the Opening price, and the top of the real body is the Closing price."
    },
    {
      "id": "q2",
      "type": "mcq",
      "topic": "Market vs Limit Orders",
      "question": "What is the primary risk of using a 'Market Order' to buy a volatile or thinly traded stock?",
      "options": [
        {
          "text": "The order will definitely be cancelled by the exchange",
          "correct": false
        },
        {
          "text": "Slippage: You might get filled at a significantly higher price than the last traded price",
          "correct": true
        },
        {
          "text": "You will be charged a 10% penalty fee by SEBI",
          "correct": false
        },
        {
          "text": "The trade will take 30 days to execute",
          "correct": false
        }
      ],
      "explanation": "A Market Order guarantees execution speed, but NOT price. If the order book is thin, your order will sweep higher ask prices, causing expensive negative slippage."
    },
    {
      "id": "q3",
      "type": "mcq",
      "topic": "Wicks / Shadows",
      "question": "What does a long lower wick (tail) on a candlestick indicate during a trading session?",
      "options": [
        {
          "text": "Sellers were in complete control for the entire session",
          "correct": false
        },
        {
          "text": "Bears pushed prices down, but aggressive buyers stepped in and rejected lower prices",
          "correct": true
        },
        {
          "text": "Trading volume was zero throughout the day",
          "correct": false
        },
        {
          "text": "The company reported lower revenues",
          "correct": false
        }
      ],
      "explanation": "A long lower shadow demonstrates buying pressure and price rejection. Bears attempted to push prices down, but aggressive bulls absorbed the selling and drove prices back up."
    },
    {
      "id": "q4",
      "type": "mcq",
      "topic": "Trading Volume",
      "question": "Why do institutional traders look for high volume to confirm a price breakout?",
      "options": [
        {
          "text": "Volume validates that substantial institutional capital is behind the move",
          "correct": true
        },
        {
          "text": "High volume automatically reduces exchange transaction taxes",
          "correct": false
        },
        {
          "text": "Low volume guarantees the trade will never reverse",
          "correct": false
        },
        {
          "text": "Volume has zero mathematical significance in price action",
          "correct": false
        }
      ],
      "explanation": "Volume represents trading conviction. A breakout accompanied by heavy volume proves strong institutional participation, whereas low-volume breakouts often fail as bull traps."
    },
    {
      "id": "q5",
      "type": "mcq",
      "topic": "Limit Orders",
      "question": "If TCS is currently trading at ₹3,850 and you want to buy only if the price pulls back to ₹3,800, which order type should you place?",
      "options": [
        {
          "text": "Market Buy Order",
          "correct": false
        },
        {
          "text": "Limit Buy Order at ₹3,800",
          "correct": true
        },
        {
          "text": "Stop-Loss Market Sell Order",
          "correct": false
        },
        {
          "text": "After-Market Immediate Order",
          "correct": false
        }
      ],
      "explanation": "A Limit Buy order instructs your broker to execute ONLY at your specified price (₹3,800) or better (lower), guaranteeing that you will never overpay."
    },
    {
      "id": "q6",
      "type": "numerical",
      "topic": "Candlestick Range Calculation",
      "question": "Numerical Candlestick Challenge: A daily candle for Infosys shows: Open = ₹1,450, High = ₹1,510, Low = ₹1,440, Close = ₹1,495. What is the total session price range (High minus Low) in Rupees?",
      "prompt": "Calculate Total Range = High - Low",
      "correctValue": 70,
      "unit": "₹",
      "tolerance": 0,
      "hint": "₹1,510 (High) - ₹1,440 (Low) = ₹70.",
      "explanation": "The total candle range is High - Low = ₹1,510 - ₹1,440 = ₹70. The real body range is Close - Open = ₹1,495 - ₹1,450 = ₹45."
    },
    {
      "id": "q7",
      "type": "chart",
      "topic": "Interactive Candlestick Interpretation",
      "chartType": "candlestick_ohlc",
      "question": "Visual Candlestick Challenge: Look at the Japanese Candlestick below with: Open = ₹200, High = ₹225, Low = ₹195, Close = ₹220. Which part is indicated by the line stretching from ₹220 to ₹225?",
      "chartData": {
        "open": 200,
        "high": 225,
        "low": 195,
        "close": 220,
        "highlightRange": [
          220,
          225
        ]
      },
      "options": [
        {
          "text": "Upper Shadow (Wick) — showing highest price reached before mild selling pullback",
          "correct": true
        },
        {
          "text": "The Real Body of the candle",
          "correct": false
        },
        {
          "text": "The Lower Shadow (Tail)",
          "correct": false
        },
        {
          "text": "The Volume profile indicator",
          "correct": false
        }
      ],
      "explanation": "The thin line between the close (₹220) and high (₹225) is the Upper Shadow/Wick. It shows buyers drove prices up to ₹225, but some profit-taking pushed it back to close at ₹220."
    }
  ]
};

export default assessmentData;
