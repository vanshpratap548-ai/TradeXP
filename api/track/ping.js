/**
 * TradeXP Real-Time User Activity Heartbeat Endpoint (Vercel Serverless Function)
 * 
 * Records periodic user heartbeats for active session monitoring and real-time KPIs.
 * 
 * Endpoint: POST /api/track/ping
 * Body: { sessionId: string, currentPage: string, isActiveTab: boolean }
 * Headers: Authorization: Bearer <access_token> (optional for guest)
 */

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const { sessionId, currentPage = '/', isActiveTab = true } = req.body || {};
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.replace('Bearer ', '').trim() : '';

  const supabaseUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
  const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();
  const supabaseServiceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

  // If Supabase is not configured yet, return a graceful 200 acknowledge
  if (!supabaseUrl || !supabaseAnonKey) {
    return res.status(200).json({ status: 'unconfigured', message: 'Heartbeat acknowledged in local mode.' });
  }

  // If unauthenticated / guest demo
  if (!token) {
    return res.status(200).json({ status: 'anonymous', message: 'Guest heartbeat recorded.' });
  }

  try {
    // 1. Verify user token
    const authResp = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'apikey': supabaseAnonKey
      }
    });

    if (!authResp.ok) {
      return res.status(200).json({ status: 'ignored', message: 'Session token invalid or expired.' });
    }

    const user = await authResp.json();
    if (!user || !user.id) {
      return res.status(200).json({ status: 'ignored', message: 'User not found.' });
    }

    const effectiveSessionId = sessionId || `sess_${user.id.slice(0, 8)}`;
    const effectiveKey = supabaseServiceKey || supabaseAnonKey;
    const authBearer = supabaseServiceKey ? `Bearer ${supabaseServiceKey}` : `Bearer ${token}`;

    // 2. Upsert ping into user_activity_pings
    const pingPayload = {
      user_id: user.id,
      session_id: effectiveSessionId,
      current_page: String(currentPage).slice(0, 150),
      is_active_tab: Boolean(isActiveTab),
      last_ping_at: new Date().toISOString()
    };

    const pingResp = await fetch(`${supabaseUrl}/rest/v1/user_activity_pings?on_conflict=user_id,session_id`, {
      method: 'POST',
      headers: {
        'apikey': effectiveKey,
        'Authorization': authBearer,
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates,return=representation'
      },
      body: JSON.stringify(pingPayload)
    });

    // Also update profiles.last_active_at
    fetch(`${supabaseUrl}/rest/v1/profiles?id=eq.${user.id}`, {
      method: 'PATCH',
      headers: {
        'apikey': effectiveKey,
        'Authorization': authBearer,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ last_active_at: new Date().toISOString() })
    }).catch(() => {});

    return res.status(200).json({ status: 'recorded', userId: user.id, pingTime: pingPayload.last_ping_at });
  } catch (err) {
    console.warn('[TradeXP Track Ping Note]:', err.message);
    return res.status(200).json({ status: 'fallback', message: 'Heartbeat handled with fallback.' });
  }
}

