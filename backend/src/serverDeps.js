const { createSupabaseAdminClient } = require('./supabase');

const { createAuthRoutes } = require('./routes/auth');
const { createBookingsRoutes } = require('./routes/bookings');
const { createBuilderRoutes } = require('./routes/builder');

const createServerDeps = () => {
  const supabase = createSupabaseAdminClient();

  return {
    supabase,
    authRoutes: createAuthRoutes({ supabase }),
    bookingsRoutes: createBookingsRoutes({ supabase }),
    builderRoutes: createBuilderRoutes({ supabase })
  };
};

module.exports = { createServerDeps };

