import { logger } from '../utils/logger.js';
import { HttpError } from '../utils/httpError.js';
import { config } from '../config/env.js';

/**
 * Global error handler — operational errors pass through; others become 500.
 */
export function errorHandler(err, req, res, _next) {
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({ message: err.message, code: err.code });
  }
  logger.error(err?.message || err);
  if (config.nodeEnv !== 'production' && err?.stack) {
    logger.debug(err.stack);
  }
  res.status(500).json({ message: 'Internal server error', code: 'INTERNAL' });
}
