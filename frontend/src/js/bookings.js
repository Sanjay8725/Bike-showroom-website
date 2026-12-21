const express = require('express');
const { requireUser } = require('../middleware/auth');

function createBookingsRoutes({ supabase }) {
  const router = express.Router();

  // Create booking
  router.post('/', requireUser, async (req, res) => {
    try {
      const {
        customerName,
        phone,
        bikeId,
        preferredDate,
        preferredTime,
        notes,
        status
      } = req.body || {};

      if (!customerName || !phone || !bikeId || !preferredDate || !preferredTime) {
        return res.status(400).json({ message: 'customerName, phone, bikeId, preferredDate, preferredTime are required' });
      }

      const payload = {
        user_id: req.user.id,
        customer_name: customerName,
        phone,
        bike_id: bikeId,
        preferred_date: preferredDate,
        preferred_time: preferredTime,
        notes: notes || null,
        status: status || 'pending'
      };

      const { data, error } = await supabase
        .from('bookings')
        .insert(payload)
        .select('*')
        .single();

      if (error) return res.status(400).json({ message: error.message });

      return res.json({ message: 'Booking created', booking: data });
    } catch (e) {
      return res.status(500).json({ message: e.message || 'Booking failed' });
    }
  });

  // List bookings for current user
  router.get('/me', requireUser, async (req, res) => {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('user_id', req.user.id)
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) return res.status(400).json({ message: error.message });

      return res.json({ bookings: data || [] });
    } catch (e) {
      return res.status(500).json({ message: e.message || 'Failed to fetch bookings' });
    }
  });

  return router;
}

module.exports = { createBookingsRoutes };

