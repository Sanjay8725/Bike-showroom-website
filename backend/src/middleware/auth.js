const { createClient } = require('@supabase/supabase-js');

function required(name, value) {
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

function createSupabaseAuthClient(accessToken) {
  const url = required('SUPABASE_URL', process.env.SUPABASE_URL);
  const anonKey = required('SUPABASE_ANON_KEY', process.env.SUPABASE_ANON_KEY);

  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    },
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }
  });
}

async function requireUser(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const match = header.match(/^Bearer\s+(.+)$/i);
    if (!match) return res.status(401).json({ message: 'Missing Bearer token' });

    const accessToken = match[1];

    const supabase = createSupabaseAuthClient(accessToken);

    // Verify JWT and get user.
    const { data, error } = await supabase.auth.getUser(accessToken);
    if (error || !data?.user) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    req.user = data.user;
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
}

module.exports = { requireUser };

