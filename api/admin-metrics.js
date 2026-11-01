/**
 * TradeXP Owner-Only Administrator Analytics & Management API (Vercel Serverless Function)
 * 
 * Provides server-verified metrics, live session telemetry, user records,
 * and feedback feeds strictly to verified administrators.
 * 
 * Endpoint: GET /api/admin-metrics
 * Headers: Authorization: Bearer <access_token>
 */

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing Bearer token' });
  }

  const token = authHeader.replace('Bearer ', '').trim();
  const supabaseUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
  const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();
  const supabaseServiceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  const adminEmails = (process.env.ADMIN_EMAILS || '').split(',').map(e => e.trim().toLowerCase()).filter(Boolean);

  if (!supabaseUrl || !supabaseAnonKey) {
    return res.status(500).json({ error: 'Supabase configuration missing in server environment.' });
  }

  // 1. Verify caller identity with Supabase Auth
  let adminUser = null;
  try {
    const authResp = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'apikey': supabaseAnonKey
      }
    });

    if (!authResp.ok) {
      return res.status(401).json({ error: 'Invalid or expired session token.' });
    }

    const user = await authResp.json();
    const userEmail = (user.email || '').toLowerCase();
    const appRole = user.app_metadata?.role || '';
    const isRoleAdmin = appRole === 'admin';
    const isEmailAdmin = adminEmails.length > 0 && adminEmails.includes(userEmail);

    if (!isRoleAdmin && !isEmailAdmin) {
      return res.status(403).json({ error: 'Access Denied: Account lacks administrator privileges.' });
    }

    adminUser = {
      id: user.id,
      email: user.email,
      name: user.user_metadata?.full_name || user.email.split('@')[0],
      role: 'admin'
    };
  } catch (err) {
    return res.status(500).json({ error: 'Authentication check failed: ' + err.message });
  }

  // Helper to query Supabase REST API using service key or token
  const queryDb = async (endpoint, options = {}) => {
    const key = supabaseServiceKey || supabaseAnonKey;
    const auth = supabaseServiceKey ? `Bearer ${supabaseServiceKey}` : `Bearer ${token}`;
    try {
      const resp = await fetch(`${supabaseUrl}/rest/v1/${endpoint}`, {
        ...options,
        headers: {
          'apikey': key,
          'Authorization': auth,
          'Content-Type': 'application/json',
          ...(options.headers || {})
        }
      });
      if (!resp.ok) return { data: null, error: resp.statusText, status: resp.status };
      const data = await resp.json();
      return { data, error: null };
    } catch (e) {
      return { data: null, error: e.message };
    }
  };

  // PATCH: Update feedback status
  if (req.method === 'PATCH') {
    const { feedbackId, status } = req.body || {};
    if (!feedbackId || !status) {
      return res.status(400).json({ error: 'Missing feedbackId or status' });
    }
    const updateRes = await queryDb(`feedback_submissions?id=eq.${feedbackId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
    return res.status(200).json({ success: !updateRes.error, result: updateRes });
  }

  // GET: Fetch complete 8-section metrics payload
  try {
    const now = new Date();
    const twoMinutesAgo = new Date(now.getTime() - 2 * 60 * 1000).toISOString();
    const fifteenMinutesAgo = new Date(now.getTime() - 15 * 60 * 1000).toISOString();
    const todayStart = new Date(now.setHours(0, 0, 0, 0)).toISOString();

    // Parallel fetch across key tables
    const [
      profilesRes,
      pingsLiveRes,
      pingsRecentRes,
      quizRes,
      progressRes,
      ordersRes,
      feedbackRes
    ] = await Promise.all([
      queryDb('profiles?select=id,email,full_name,avatar_url,role,xp,current_streak,created_at,last_active_at&order=created_at.desc&limit=100'),
      queryDb(`user_activity_pings?last_ping_at=gte.${twoMinutesAgo}&is_active_tab=eq.true&select=*`),
      queryDb(`user_activity_pings?last_ping_at=gte.${fifteenMinutesAgo}&order=last_ping_at.desc&limit=50`),
      queryDb('quiz_attempts?select=id,user_id,course_id,module_id,score,total_questions,passed,created_at&order=created_at.desc&limit=200'),
      queryDb('user_learning_progress?select=id,user_id,course_id,module_id,completed,quiz_passed&limit=500'),
      queryDb('paper_orders?select=id,user_id,asset_id,action,order_type,quantity,execution_price,total_amount,status,created_at&order=created_at.desc&limit=100'),
      queryDb('feedback_submissions?select=id,user_id,user_email,category,message,status,created_at&order=created_at.desc&limit=50')
    ]);

    const users = profilesRes.data || [];
    const totalUsers = users.length;
    const activeToday = users.filter(u => u.last_active_at && u.last_active_at >= todayStart).length;
    const currentlyActiveCount = pingsLiveRes.data ? pingsLiveRes.data.length : 0;

    const quizAttempts = quizRes.data || [];
    const totalQuizzes = quizAttempts.length;
    const passedQuizzes = quizAttempts.filter(q => q.passed).length;
    const avgScore = totalQuizzes > 0 
      ? Math.round(quizAttempts.reduce((acc, q) => acc + (q.score / (q.total_questions || 7)) * 100, 0) / totalQuizzes)
      : 0;
    const quizPassRate = totalQuizzes > 0 ? Math.round((passedQuizzes / totalQuizzes) * 100) : 0;

    const orders = ordersRes.data || [];
    const totalOrders = orders.length;
    const buyOrders = orders.filter(o => o.action === 'BUY').length;
    const sellOrders = orders.filter(o => o.action === 'SELL').length;

    // Top traded symbols calculation
    const symbolCounts = {};
    orders.forEach(o => {
      symbolCounts[o.asset_id] = (symbolCounts[o.asset_id] || 0) + 1;
    });
    const topSymbols = Object.entries(symbolCounts)
      .map(([symbol, count]) => ({ symbol, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const feedback = feedbackRes.data || [];
    const pendingFeedbackCount = feedback.filter(f => f.status === 'pending').length;

    const learningItems = progressRes.data || [];
    const completedLessons = learningItems.filter(p => p.completed).length;

    return res.status(200).json({
      success: true,
      timestamp: new Date().toISOString(),
      admin: adminUser,
      schemaStatus: profilesRes.error ? 'unmigrated_or_partial' : 'healthy',
      kpis: {
        totalUsers,
        activeToday,
        currentlyActiveCount,
        totalOrders,
        totalQuizzes,
        avgScore,
        quizPassRate,
        pendingFeedbackCount,
        completedLessons
      },
      users,
      liveActivity: pingsRecentRes.data || [],
      learningAnalytics: {
        totalQuizzes,
        passedQuizzes,
        quizPassRate,
        avgScore,
        recentAttempts: quizAttempts.slice(0, 20)
      },
      paperTradingAnalytics: {
        totalOrders,
        buyOrders,
        sellOrders,
        topSymbols,
        recentOrders: orders.slice(0, 25)
      },
      feedback,
      systemHealth: {
        databaseConnected: !profilesRes.error,
        databaseError: profilesRes.error || null,
        environment: {
          hasSupabaseUrl: Boolean(supabaseUrl),
          hasSupabaseAnonKey: Boolean(supabaseAnonKey),
          hasServiceRoleKey: Boolean(supabaseServiceKey),
          adminEmailsConfigured: adminEmails.length
        },
        marketFeedStatus: 'Operational (NSE/BSE 15-Min Delayed API)',
        nodeVersion: process.version,
        serverTime: new Date().toISOString()
      }
    });
  } catch (err) {
    console.error('[TradeXP Admin Metrics Error]:', err);
    return res.status(500).json({
      error: 'Failed to aggregate admin metrics: ' + err.message
    });
  }
}

