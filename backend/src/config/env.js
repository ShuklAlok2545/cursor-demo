/**
 * Central configuration — single place for env and tunables (easier debugging).
 */
export const config = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET || 'dev-only-change-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  bcryptRounds: Number(process.env.BCRYPT_ROUNDS) || 10,
  corsOrigin:
    process.env.NODE_ENV === 'production'
      ? process.env.FRONTEND_ORIGIN || true
      : true,
  bodyLimit: process.env.BODY_LIMIT || '100kb',
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: Number(process.env.RATE_LIMIT_MAX) || 300,
  },
};
