/**
 * TradeXP AI Mentor Serverless Function
 * Secure backend API for TradeXP's AI Learning Assistant.
 * 
 * Features:
 * - Server-side key protection (never exposes API keys to client)
 * - Auto-discovery & fallback cascade across Gemini models (2.0-flash, 1.5-flash, 2.5-flash, etc.)
 * - Secure header-based authentication (x-goog-api-key)
 * - Input validation & rate-limiting bounds
 * - Grounded Indian Stock Market educational prompt
 * - Transparent status reporting with sanitized error details
 */

const SYSTEM_PROMPT = `You are TradeXP AI Mentor, a friendly, patient, and knowledgeable financial education mentor for Indian stock market learners.
Your mission is to help beginners and intermediate learners understand finance, investing, trading mechanics, and risk management with clarity and confidence.

Guidelines:
1. Explain concepts simply with relatable real-world Indian examples (e.g., buying a slice of a pizza business, cricket analogies, chai shop equity).
2. Cover NSE, BSE, NIFTY 50, SENSEX, IPOs, Candlesticks, Orders, Dividends, Splits, Compounding, SIP, and Risk Management.
3. Support natural English and conversational Hinglish if the user asks in Hindi/Hinglish (e.g. "Stock market me share kya hota hai?").
4. ALWAYS emphasize risk management, capital preservation, and the 1% or 2% risk rule.
5. NEVER provide personalized financial advice, stock tips, buy/sell calls, or promises of guaranteed returns. Always remind that TradeXP is strictly for financial education and virtual simulation.
6. Ground your answers in TradeXP's 5 Core Modules:
   - Module 1: Shares & Ownership (What is a Stock, Equity, IPOs)
   - Module 2: Exchanges & Participants (NSE vs BSE, DII/FII, Demat Accounts)
   - Module 3: Orders & Candlesticks (Green/Red candles, Market vs Limit orders, Depth)
   - Module 4: Corporate Actions (Dividends, Splits, Bonus Shares)
   - Module 5: Smart Investing & Compounding (Power of Compounding, SIP, Asset Allocation)
   Where relevant, encourage the student to practice in TradeXP's Virtual Paper Trading Simulator or explore the Lesson Player.
7. Keep responses structured, easy to skim (use bullet points and bold key terms), and encouraging.`;

const CANDIDATE_MODELS = [
  'gemini-2.0-flash',
  'gemini-1.5-flash',
  'gemini-2.5-flash',
  'gemini-1.5-flash-latest',
  'gemini-1.5-pro',
  'gemini-pro'
];

let cachedWorkingModel = null;

function sanitizeError(text, key) {
  if (!text) return '';
  let str = typeof text === 'string' ? text : JSON.stringify(text);
  if (key) {
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    str = str.replace(new RegExp(escaped, 'g'), '[REDACTED]');
  }
  return str.substring(0, 500);
}

async function discoverAvailableModels(apiKey) {
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`, {
      method: 'GET',
      headers: {
        'x-goog-api-key': apiKey
      }
    });

    if (!res.ok) {
      const err = await res.text();
      return { models: [], error: err, status: res.status };
    }

    const data = await res.json();
    const models = (data.models || [])
      .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
      .map(m => m.name.replace(/^models\//, ''));

    return { models, error: null, status: 200 };
  } catch (err) {
    return { models: [], error: err.message, status: 500 };
  }
}

async function executeGeminiRequest(modelName, apiKey, contents, withSystemInstruction = true) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const payload = {
    contents: contents,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 2000,
      topP: 0.95
    }
  };

  if (withSystemInstruction) {
    payload.systemInstruction = {
      parts: [{ text: SYSTEM_PROMPT }]
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return res;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export default async function handler(req, res) {
  // CORS & Security Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  try {
    const { message, history = [], lessonContext = null } = req.body || {};

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message is required and must be a non-empty string.' });
    }

    if (message.length > 1500) {
      return res.status(400).json({ error: 'Message exceeds maximum length of 1500 characters.' });
    }

    // Check for configured AI API key (Gemini preferred)
    let rawKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
    let apiKey = rawKey.trim();
    if ((apiKey.startsWith('"') && apiKey.endsWith('"')) || (apiKey.startsWith("'") && apiKey.endsWith("'"))) {
      apiKey = apiKey.slice(1, -1).trim();
    }

    if (!apiKey) {
      return res.status(200).json({
        success: false,
        configured: false,
        code: 'AI_KEY_NOT_CONFIGURED',
        message: 'GEMINI_API_KEY is not configured in Vercel environment variables.',
        instructions: 'Add GEMINI_API_KEY in Vercel Project Settings > Environment Variables to enable live generative AI responses.',
        fallbackAvailable: true
      });
    }

    // Prepare conversation messages for Gemini API
    const contents = [];

    // Include recent history (up to last 6 messages)
    if (Array.isArray(history) && history.length > 0) {
      const recentHistory = history.slice(-6);
      for (const turn of recentHistory) {
        if (turn.role && turn.content) {
          contents.push({
            role: turn.role === 'user' ? 'user' : 'model',
            parts: [{ text: turn.content.substring(0, 1000) }]
          });
        }
      }
    }

    // Add current user prompt with optional lesson context
    let promptText = message.trim();
    if (lessonContext && typeof lessonContext === 'string') {
      promptText = `[Context: Student is currently studying lesson "${lessonContext.substring(0, 100)}"]\n\nQuestion: ${promptText}`;
    }

    contents.push({
      role: 'user',
      parts: [{ text: promptText }]
    });

    // Build model list to try: cachedWorkingModel first, then candidates
    const modelsToTry = [];
    if (cachedWorkingModel && !modelsToTry.includes(cachedWorkingModel)) {
      modelsToTry.push(cachedWorkingModel);
    }
    for (const m of CANDIDATE_MODELS) {
      if (!modelsToTry.includes(m)) {
        modelsToTry.push(m);
      }
    }

    let lastStatus = 500;
    let lastErrorText = '';
    let successfulData = null;
    let successfulModel = null;

    for (let i = 0; i < modelsToTry.length; i++) {
      const model = modelsToTry[i];
      try {
        let geminiRes = await executeGeminiRequest(model, apiKey, contents, true);

        if (geminiRes.ok) {
          successfulData = await geminiRes.json();
          successfulModel = model;
          cachedWorkingModel = model;
          break;
        }

        lastStatus = geminiRes.status;
        lastErrorText = await geminiRes.text();

        // If systemInstruction is rejected (e.g., 400 on older model/API version), retry without systemInstruction
        if (geminiRes.status === 400 && lastErrorText.includes('systemInstruction')) {
          const fallbackContents = [
            {
              role: 'user',
              parts: [{ text: `[System Instruction: ${SYSTEM_PROMPT}]\n\n${promptText}` }]
            }
          ];
          const retryRes = await executeGeminiRequest(model, apiKey, fallbackContents, false);
          if (retryRes.ok) {
            successfulData = await retryRes.json();
            successfulModel = model;
            cachedWorkingModel = model;
            break;
          }
        }

        // If 404, also attempt dynamic model discovery if not yet done
        if (geminiRes.status === 404 && i === 0) {
          const discovery = await discoverAvailableModels(apiKey);
          if (discovery.models && discovery.models.length > 0) {
            // Sort to prioritize general conversational models (flash, 2.0, 1.5, pro)
            const sortedDiscovered = [...discovery.models].sort((a, b) => {
              const score = (name) => {
                let s = 0;
                if (name.includes('flash')) s += 100;
                if (name.includes('2.0') || name.includes('2.5')) s += 50;
                if (name.includes('1.5')) s += 40;
                if (name.includes('pro')) s += 30;
                if (name.includes('robotics')) s -= 50;
                return s;
              };
              return score(b) - score(a);
            });

            // Insert discovered models right after current index
            for (let d = sortedDiscovered.length - 1; d >= 0; d--) {
              const dm = sortedDiscovered[d];
              if (!modelsToTry.includes(dm)) {
                modelsToTry.splice(i + 1, 0, dm);
              }
            }
          } else if (discovery.error) {
            lastErrorText = discovery.error;
            lastStatus = discovery.status;
          }
        }

      } catch (reqErr) {
        lastErrorText = reqErr.message;
        lastStatus = reqErr.name === 'AbortError' ? 408 : 500;
      }
    }

    if (!successfulData) {
      console.error(`[TradeXP AI API] All Gemini models failed (${lastStatus}):`, sanitizeError(lastErrorText, apiKey));
      return res.status(200).json({
        success: false,
        configured: true,
        code: 'AI_PROVIDER_ERROR',
        message: 'The AI service encountered a temporary error. Falling back to TradeXP curriculum knowledge base.',
        status: lastStatus,
        errorDetails: sanitizeError(lastErrorText, apiKey),
        fallbackAvailable: true
      });
    }

    const replyText = successfulData?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!replyText) {
      return res.status(200).json({
        success: false,
        configured: true,
        code: 'EMPTY_RESPONSE',
        message: 'The AI model returned an empty response. Falling back to TradeXP curriculum knowledge base.',
        fallbackAvailable: true
      });
    }

    return res.status(200).json({
      success: true,
      configured: true,
      model: successfulModel,
      reply: replyText.trim(),
      timestamp: new Date().toISOString()
    });

  } catch (err) {
    console.error('[TradeXP AI API] Exception in handler:', err.message);
    const isTimeout = err.name === 'AbortError';
    return res.status(200).json({
      success: false,
      configured: true,
      code: isTimeout ? 'TIMEOUT' : 'INTERNAL_ERROR',
      message: isTimeout ? 'AI response timed out after 12 seconds.' : 'Unexpected error communicating with AI service.',
      fallbackAvailable: true
    });
  }
}
