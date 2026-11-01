/**
 * TradeXP Admin Server-Side Verification API (Vercel Serverless Function)
 * 
 * Validates the user's Supabase JWT server-side against Supabase Auth API
 * and checks server-enforced roles rather than trusting client localStorage.
 * 
 * Endpoint:
 * - POST /api/admin-verify
 * - Headers: Authorization: Bearer <access_token>
 */

export default async function handler(req, res) {
  // CORS & Security Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      authorized: false,
      error: 'Missing or malformed Authorization header. Expected Bearer token.'
    });
  }

  const token = authHeader.replace('Bearer ', '').trim();
  const supabaseUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
  const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();
  const adminEmails = (process.env.ADMIN_EMAILS || '').split(',').map(e => e.trim().toLowerCase()).filter(Boolean);

  if (!supabaseUrl || !supabaseAnonKey) {
    return res.status(500).json({
      authorized: false,
      error: 'Supabase environment variables are not configured in Vercel.'
    });
  }

  try {
    // Verify the JWT cryptographically with Supabase Auth API
    const authResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'apikey': supabaseAnonKey
      }
    });

    if (!authResponse.ok) {
      return res.status(401).json({
        authorized: false,
        error: 'Invalid or expired session token.'
      });
    }

    const user = await authResponse.json();
    if (!user || !user.id) {
      return res.status(401).json({ authorized: false, error: 'User could not be identified.' });
    }

    const userEmail = (user.email || '').toLowerCase();
    const appRole = user.app_metadata?.role || '';
    
    // Server-side authorization check:
    // Email must be confirmed (Google OAuth automatically confirms email)
    const isEmailConfirmed = Boolean(user.email_confirmed_at || user.confirmed_at || user.app_metadata?.provider === 'google');
    if (!isEmailConfirmed) {
      return res.status(403).json({
        authorized: false,
        error: 'Unverified email address. Access to administrative portal is denied.'
      });
    }

    // 1. Supabase app_metadata.role === 'admin' (set via set_admin_role or database admin)
    // 2. OR verified email matches ADMIN_EMAILS environment variable
    const isRoleAdmin = appRole === 'admin';
    const isEmailAdmin = adminEmails.length > 0 && adminEmails.includes(userEmail);

    if (isRoleAdmin || isEmailAdmin) {
      return res.status(200).json({
        authorized: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0],
          role: 'admin',
          verifiedAt: Date.now()
        }
      });
    }

    return res.status(403).json({
      authorized: false,
      error: `Access Denied: Account ${user.email} is not authorized for administrator access.`
    });
  } catch (err) {
    console.error('[TradeXP Admin Verify Error]:', err);
    return res.status(500).json({
      authorized: false,
      error: 'Failed to verify admin status with Supabase: ' + err.message
    });
  }
}

