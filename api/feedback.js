/**
 * TradeXP User Feedback & Bug Report Endpoint (Vercel Serverless Function)
 * 
 * Secure submission of learner suggestions, bug reports, and course reviews.
 * 
 * Endpoint: POST /api/feedback
 * Body: { category: string, message: string, userEmail?: string }
 */

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const supabaseUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
  const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();
  const supabaseServiceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

  // POST: Submit user feedback
  if (req.method === 'POST') {
    const { category = 'general', message = '', userEmail = '' } = req.body || {};

    const cleanMsg = String(message || '').trim();
    if (!cleanMsg || cleanMsg.length < 5) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a message with at least 5 characters.'
      });
    }

    const validCategories = ['bug', 'course_feedback', 'feature_request', 'general'];
    const safeCategory = validCategories.includes(category) ? category : 'general';

    // Optional user token
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.replace('Bearer ', '').trim() : '';

    let userId = null;
    let verifiedEmail = userEmail ? String(userEmail).trim().toLowerCase() : null;

    if (token && supabaseUrl && supabaseAnonKey) {
      try {
        const authResp = await fetch(`${supabaseUrl}/auth/v1/user`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'apikey': supabaseAnonKey
          }
        });
        if (authResp.ok) {
          const user = await authResp.json();
          if (user && user.id) {
            userId = user.id;
            if (user.email) verifiedEmail = user.email.toLowerCase();
          }
        }
      } catch (e) {}
    }

    // Persist to Supabase if configured
    if (supabaseUrl && supabaseAnonKey) {
      try {
        const effectiveKey = supabaseServiceKey || supabaseAnonKey;
        const authBearer = supabaseServiceKey ? `Bearer ${supabaseServiceKey}` : (token ? `Bearer ${token}` : `Bearer ${supabaseAnonKey}`);

        const insertPayload = {
          user_id: userId,
          user_email: verifiedEmail,
          category: safeCategory,
          message: cleanMsg,
          status: 'pending',
          created_at: new Date().toISOString()
        };

        const insertResp = await fetch(`${supabaseUrl}/rest/v1/feedback_submissions`, {
          method: 'POST',
          headers: {
            'apikey': effectiveKey,
            'Authorization': authBearer,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
          },
          body: JSON.stringify(insertPayload)
        });

        if (insertResp.ok) {
          const inserted = await insertResp.json();
          return res.status(200).json({
            success: true,
            message: 'Thank you! Your feedback has been safely submitted.',
            data: inserted[0] || null
          });
        }
      } catch (err) {
        console.warn('[TradeXP Feedback Error]:', err.message);
      }
    }

    // Fallback acknowledgment if offline or database pending
    return res.status(200).json({
      success: true,
      message: 'Feedback received! (Local acknowledgment mode)',
      fallback: true
    });
  }

  return res.status(405).json({ error: 'Method not allowed. Use POST.' });
}

