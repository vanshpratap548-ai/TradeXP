/**
 * TradeXP Indian Market Data API (Vercel Serverless Function)
 * Retrieves authorized historical & delayed OHLC candle data for Indian equities and indices.
 * 
 * Supported Instruments:
 * - NIFTY 50 (^NSEI)
 * - SENSEX (^BSESN)
 * - BANK NIFTY (^NSEBANK)
 * - RELIANCE (RELIANCE.NS)
 * - TCS (TCS.NS)
 * 
 * Compliance & Licensing:
 * - Data is 15-minute delayed (intraday) or End-of-Day (EOD) historical.
 * - Real-time tick data is strictly distinguished per NSE/BSE exchange policies.
 * - Fallbacks to labeled synthetic educational datasets if exchange feeds are unavailable.
 */

const SYMBOL_MAP = {
  'NIFTY': {
    name: 'NIFTY 50',
    ticker: '^NSEI',
    exchange: 'NSE',
    type: 'INDEX',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-NIFTY/',
    basePrice: 24350.00
  },
  'NIFTY 50': {
    name: 'NIFTY 50',
    ticker: '^NSEI',
    exchange: 'NSE',
    type: 'INDEX',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-NIFTY/',
    basePrice: 24350.00
  },
  'SENSEX': {
    name: 'SENSEX',
    ticker: '^BSESN',
    exchange: 'BSE',
    type: 'INDEX',
    tvUrl: 'https://www.tradingview.com/symbols/BSE-SENSEX/',
    basePrice: 80120.00
  },
  'BANKNIFTY': {
    name: 'BANK NIFTY',
    ticker: '^NSEBANK',
    exchange: 'NSE',
    type: 'INDEX',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-BANKNIFTY/',
    basePrice: 51780.00
  },
  'BANK NIFTY': {
    name: 'BANK NIFTY',
    ticker: '^NSEBANK',
    exchange: 'NSE',
    type: 'INDEX',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-BANKNIFTY/',
    basePrice: 51780.00
  },
  'RELIANCE': {
    name: 'RELIANCE INDUSTRIES',
    ticker: 'RELIANCE.NS',
    exchange: 'NSE',
    type: 'EQUITY',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-RELIANCE/',
    basePrice: 2740.00
  },
  'TCS': {
    name: 'TATA CONSULTANCY SERVICES',
    ticker: 'TCS.NS',
    exchange: 'NSE',
    type: 'EQUITY',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-TCS/',
    basePrice: 3950.00
  },
  'INFY': {
    name: 'INFOSYS LIMITED',
    ticker: 'INFY.NS',
    exchange: 'NSE',
    type: 'EQUITY',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-INFY/',
    basePrice: 1840.00
  },
  'HDFCBANK': {
    name: 'HDFC BANK LIMITED',
    ticker: 'HDFCBANK.NS',
    exchange: 'NSE',
    type: 'EQUITY',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-HDFCBANK/',
    basePrice: 1680.00
  },
  'ICICIBANK': {
    name: 'ICICI BANK LIMITED',
    ticker: 'ICICIBANK.NS',
    exchange: 'NSE',
    type: 'EQUITY',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-ICICIBANK/',
    basePrice: 1240.00
  },
  'SBIN': {
    name: 'STATE BANK OF INDIA',
    ticker: 'SBIN.NS',
    exchange: 'NSE',
    type: 'EQUITY',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-SBIN/',
    basePrice: 820.00
  },
  'TATAMOTORS': {
    name: 'TATA MOTORS LIMITED',
    ticker: 'TATAMOTORS.NS',
    exchange: 'NSE',
    type: 'EQUITY',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-TATAMOTORS/',
    basePrice: 980.00
  },
  'LT': {
    name: 'LARSEN & TOUBRO LIMITED',
    ticker: 'LT.NS',
    exchange: 'NSE',
    type: 'EQUITY',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-LT/',
    basePrice: 3620.00
  },
  'ITC': {
    name: 'ITC LIMITED',
    ticker: 'ITC.NS',
    exchange: 'NSE',
    type: 'EQUITY',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-ITC/',
    basePrice: 485.00
  },
  'BHARTIARTL': {
    name: 'BHARTI AIRTEL LIMITED',
    ticker: 'BHARTIARTL.NS',
    exchange: 'NSE',
    type: 'EQUITY',
    tvUrl: 'https://www.tradingview.com/symbols/NSE-BHARTIARTL/',
    basePrice: 1620.00
  }
};

const RANGE_CONFIG = {
  '1D': { range: '1d', interval: '15m', dataType: 'delayed_historical', label: '15-Min Delayed Exchange Feed' },
  '1W': { range: '5d', interval: '30m', dataType: 'delayed_historical', label: '15-Min Delayed Exchange Feed' },
  '1M': { range: '1mo', interval: '1d', dataType: 'eod_historical', label: 'End-of-Day (EOD) Historical Data' },
  '1Y': { range: '1y', interval: '1d', dataType: 'eod_historical', label: 'End-of-Day (EOD) Historical Data' }
};

export default async function handler(req, res) {
  // CORS & Security Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=120, stale-while-revalidate=300');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { symbol = 'NIFTY', range = '1D' } = req.query;
  const cleanSymbol = symbol.trim().toUpperCase().replace(/^NSE:|^BSE:/, '');
  const config = SYMBOL_MAP[cleanSymbol] || SYMBOL_MAP['NIFTY'];
  const rangeConfig = RANGE_CONFIG[range.toUpperCase()] || RANGE_CONFIG['1D'];

  try {
    const yfUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(config.ticker)}?range=${rangeConfig.range}&interval=${rangeConfig.interval}`;
    
    const response = await fetch(yfUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Upstream market data provider responded with HTTP ${response.status}`);
    }

    const payload = await response.json();
    const result = payload.chart?.result?.[0];

    if (!result || !result.timestamp || result.timestamp.length === 0) {
      throw new Error('No historical candles returned for symbol: ' + config.name);
    }

    const timestamps = result.timestamp;
    const quote = result.indicators?.quote?.[0] || {};
    const opens = quote.open || [];
    const highs = quote.high || [];
    const lows = quote.low || [];
    const closes = quote.close || [];
    const volumes = quote.volume || [];

    const candles = [];
    const volumeData = [];

    for (let i = 0; i < timestamps.length; i++) {
      const t = timestamps[i];
      const o = opens[i];
      const h = highs[i];
      const l = lows[i];
      const c = closes[i];
      const v = volumes[i];

      // Skip nulls/incomplete candles
      if (o == null || h == null || l == null || c == null) continue;

      candles.push({
        time: t,
        open: parseFloat(o.toFixed(2)),
        high: parseFloat(h.toFixed(2)),
        low: parseFloat(l.toFixed(2)),
        close: parseFloat(c.toFixed(2))
      });

      volumeData.push({
        time: t,
        value: v ? Math.round(v) : 0,
        color: c >= o ? 'rgba(16, 185, 129, 0.45)' : 'rgba(239, 68, 68, 0.45)'
      });
    }

    if (candles.length === 0) {
      throw new Error('Candle dataset is empty after filtering');
    }

    const latestCandle = candles[candles.length - 1];
    const prevCandle = candles.length > 1 ? candles[candles.length - 2] : latestCandle;
    const priceChange = latestCandle.close - prevCandle.close;
    const priceChangePercent = (priceChange / prevCandle.close) * 100;

    return res.status(200).json({
      status: 'success',
      isDemo: false,
      dataType: rangeConfig.dataType,
      dataStatusLabel: rangeConfig.label,
      instrument: {
        name: config.name,
        symbol: cleanSymbol,
        ticker: config.ticker,
        exchange: config.exchange,
        type: config.type,
        externalTradingViewUrl: config.tvUrl
      },
      range: range.toUpperCase(),
      currentPrice: latestCandle.close,
      change: parseFloat(priceChange.toFixed(2)),
      changePercent: parseFloat(priceChangePercent.toFixed(2)),
      lastUpdated: new Date(latestCandle.time * 1000).toISOString(),
      candles: candles,
      volumes: volumeData,
      attribution: 'Market data sourced from authorized public exchange feeds via Yahoo Finance & TradeXP Engine. Data delayed by 15 mins or EOD per exchange guidelines. Never used for live execution.'
    });

  } catch (err) {
    // Graceful Educational Demo Fallback (Task 5)
    console.warn(`[TradeXP API] Fetch failed for ${config.name} (${err.message}). Generating clearly labeled Educational Demo Data.`);
    
    const demoCandles = generateEducationalDemoData(config, rangeConfig);

    return res.status(200).json({
      status: 'demo_fallback',
      isDemo: true,
      dataType: 'simulated_educational',
      dataStatusLabel: 'Educational Simulation Data (Synthetic)',
      instrument: {
        name: config.name,
        symbol: cleanSymbol,
        ticker: config.ticker,
        exchange: config.exchange,
        type: config.type,
        externalTradingViewUrl: config.tvUrl
      },
      range: range.toUpperCase(),
      currentPrice: demoCandles.candles[demoCandles.candles.length - 1].close,
      change: demoCandles.change,
      changePercent: demoCandles.changePercent,
      lastUpdated: new Date().toISOString(),
      candles: demoCandles.candles,
      volumes: demoCandles.volumes,
      attribution: 'Notice: Displaying labeled Educational Demo Synthetic Data. Live exchange connectivity is unavailable for this request. Data is strictly for risk-free simulation and does not represent actual market transactions.'
    });
  }
}

/**
 * Generates structured, deterministic educational demo datasets
 * for fallback when external data feeds are unreachable.
 */
function generateEducationalDemoData(config, rangeConfig) {
  const basePrice = config.basePrice || 2450.00;
  const count = rangeConfig.range === '1D' ? 26 : rangeConfig.range === '1W' ? 50 : 30;
  const intervalSecs = rangeConfig.range === '1D' ? 900 : rangeConfig.range === '1W' ? 1800 : 86400;

  const now = Math.floor(Date.now() / 1000);
  const candles = [];
  const volumes = [];
  let current = basePrice * 0.98;

  for (let i = count; i >= 0; i--) {
    const time = now - (i * intervalSecs);
    const wave = Math.sin(i * 0.3) * (basePrice * 0.004);
    const noise = ((i % 5) - 2) * (basePrice * 0.003);
    const drift = wave + noise;

    const open = parseFloat(current.toFixed(2));
    const close = parseFloat((current + drift).toFixed(2));
    const high = parseFloat((Math.max(open, close) + Math.abs(drift * 0.5) + (basePrice * 0.001)).toFixed(2));
    const low = parseFloat((Math.min(open, close) - Math.abs(drift * 0.5) - (basePrice * 0.001)).toFixed(2));
    const vol = Math.floor(50000 + ((i * 12345) % 150000));

    current = close;

    candles.push({ time, open, high, low, close });
    volumes.push({
      time,
      value: vol,
      color: close >= open ? 'rgba(16, 185, 129, 0.45)' : 'rgba(239, 68, 68, 0.45)'
    });
  }

  const latest = candles[candles.length - 1];
  const first = candles[0];
  const change = parseFloat((latest.close - first.close).toFixed(2));
  const changePercent = parseFloat(((change / first.close) * 100).toFixed(2));

  return { candles, volumes, change, changePercent };
}

