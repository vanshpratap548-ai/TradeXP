# TradeXP Real-Time Stock Chart Backend

This FastAPI service connects to `yfinance` to fetch live historical candlestick data (NSE/BSE/US stocks), caches records in a local SQLite database using SQLAlchemy, and serves the data in TradingView Lightweight Charts format.

---

## 🚀 Quick Setup & Run

### 1. Create Virtual Environment & Install Dependencies
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 2. Start the FastAPI Server
```bash
uvicorn main:app --reload --port 8000
```

The server will be live at:
* API Root: `http://localhost:8000`
* Interactive Swagger Docs: `http://localhost:8000/docs`

---

## 📡 API Endpoint

### `GET /api/chart-data/{ticker}`
Fetches candlestick data for the given stock ticker.

**Example Request:**
```bash
curl http://localhost:8000/api/chart-data/RELIANCE.NS
```

**Response Format (TradingView Lightweight Charts):**
```json
[
  {
    "time": 1725345000,
    "open": 2980.50,
    "high": 2995.00,
    "low": 2975.00,
    "close": 2990.00
  }
]
```
*(Timestamps are returned as Unix seconds integer format).*

---

## 🗄️ Caching Architecture
1. The backend first queries the SQLite table `candles` for the given ticker.
2. If fresh data exists (less than 15 minutes old and sufficient depth), it is served instantly without hitting Yahoo Finance.
3. If missing or stale, `yfinance` downloads the latest 15-minute bars, upserts them into SQLite, and returns them to the client.
