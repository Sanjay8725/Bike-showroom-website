const express = require('express');
const { requireUser } = require('../middleware/auth');

function createBuilderRoutes({ supabase }) {
  const router = express.Router();

  // Save a custom builder build for current user
  router.post('/', requireUser, async (req, res) => {
    try {
      const {
        model,
        color,
        wheels,
        budget,
        customerName,
        customerEmail,
        customerPhone
      } = req.body || {};

      if (!model || !color || !wheels || budget == null) {
        return res.status(400).json({ message: 'model, color, wheels, budget are required' });
      }

      if (!customerName || !customerEmail || !customerPhone) {
        return res
          .status(400)
          .json({ message: 'customerName, customerEmail, customerPhone are required' });
      }

      const payload = {
        user_id: req.user.id,
        model,
        color,
        wheels,
        budget: Number(budget),
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        created_at: new Date().toISOString()
      };

      // Helpful debug info when DB/table isn't aligned.
      if (process.env.NODE_ENV !== 'production') {
        console.log('[builder] inserting into table builder_builds with payload keys:', Object.keys(payload));
      }

      const { data, error } = await supabase
        .from('builder_builds')
        .insert(payload)
        .select('*')
        .single();

      if (error) return res.status(400).json({ message: error.message });
      return res.json({ message: 'Build saved', build: data });
    } catch (e) {
      return res.status(500).json({ message: e.message || 'Failed to save build' });
    }
  });

  // Get latest build for current user
  router.get('/me', requireUser, async (req, res) => {
    try {
      const { data, error } = await supabase
        .from('builder_builds')
        .select('*')
        .eq('user_id', req.user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) return res.status(400).json({ message: error.message });
      return res.json({ build: data || null });
    } catch (e) {
      return res.status(500).json({ message: e.message || 'Failed to fetch build' });
    }
  });

  return router;
}

module.exports = { createBuilderRoutes };

