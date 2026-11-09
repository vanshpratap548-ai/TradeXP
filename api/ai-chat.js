/**
 * TradeXP AI Mentor Serverless Function
 * Secure backend API for TradeXP's AI Learning Assistant.
 * 
 * Features:
 * - Server-side key protection (never exposes API keys to client)
 * - Input validation & rate-limiting bounds
 * - Grounded Indian Stock Market educational prompt
 * - Transparent status reporting when GEMINI_API_KEY is not configured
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
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

    if (!apiKey) {
      // Clean, honest status reporting per Phase 7.2 & 7.8
      return res.status(200).json({
        success: false,
        configured: false,
        code: 'AI_KEY_NOT_CONFIGURED',
        message: 'GEMINI_API_KEY is not configured in Vercel environment variables.',
        instructions: 'Add GEMINI_API_KEY in Vercel Project Settings > Environment Variables to enable live generative AI responses.',
        fallbackAvailable: true
      });
    }

    // Prepare conversation messages for Gemini API (gemini-1.5-flash or gemini-2.0-flash)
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

    const modelName = 'gemini-1.5-flash';
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

    const geminiPayload = {
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }]
      },
      contents: contents,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1000,
        topP: 0.95
      }
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000); // 12-second timeout

    const geminiRes = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(geminiPayload),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error(`[TradeXP AI API] Gemini API error (${geminiRes.status}):`, errText);
      return res.status(200).json({
        success: false,
        configured: true,
        code: 'AI_PROVIDER_ERROR',
        message: 'The AI service encountered a temporary error. Falling back to TradeXP curriculum knowledge base.',
        status: geminiRes.status,
        fallbackAvailable: true
      });
    }

    const data = await geminiRes.json();
    const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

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
      model: modelName,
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
