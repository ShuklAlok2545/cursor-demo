import { logger } from '../utils/logger.js';
import { config } from '../config/env.js';

/**
 * Lightweight request log for local debugging (method, url, status, duration).
 */
export function requestLogger(req, res, next) {
  if (config.nodeEnv === 'production') {
    return next();
  }
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    logger.debug(`${req.method} ${req.originalUrl} → ${res.statusCode} (${ms}ms)`);
  });
  next();
}
