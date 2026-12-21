const express = require('express');

function createAuthRoutes({ supabase }) {
  const router = express.Router();

  router.post('/register', async (req, res) => {
    try {
      const { fullName, email, password } = req.body || {};

      if (!fullName || !email || !password) {
        return res.status(400).json({ message: 'fullName, email and password are required' });
      }

      // Create user in Supabase Auth
      const { data, error } = await supabase.auth.admin.createUser({
        email,
        password,
        user_metadata: { full_name: fullName }
      });

      if (error) return res.status(400).json({ message: error.message });

      // Create a session-like response expected by frontend.
      // Frontend currently expects: { user, session: { access_token } }
      // Supabase Admin API doesn't return access_token on createUser.
      // For this flow, we return a message and require login next.
      return res.json({
        message: 'Account created. Please login.',
        user: data.user
      });
    } catch (e) {
      return res.status(500).json({ message: e.message || 'Register failed' });
    }
  });

  router.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body || {};

      if (!email || !password) {
        return res.status(400).json({ message: 'email and password are required' });
      }

      const url = process.env.SUPABASE_URL;
      const anonKey = process.env.SUPABASE_ANON_KEY;

      if (!url || !anonKey) {
        return res.status(500).json({ message: 'Missing SUPABASE_URL or SUPABASE_ANON_KEY' });
      }

      // Use anon client for password sign-in
      const { createClient } = require('@supabase/supabase-js');
      const client = createClient(url, anonKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false
        }
      });

      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error || !data?.session) return res.status(400).json({ message: error?.message || 'Login failed' });

      return res.json({
        user: data.user,
        session: {
          access_token: data.session.access_token
        }
      });
    } catch (e) {
      return res.status(500).json({ message: e.message || 'Login failed' });
    }
  });

  return router;
}

module.exports = { createAuthRoutes };

