import { validationResult } from 'express-validator';

/**
 * Sends 400 with first validation error + full array for debugging.
 */
export function validateRequest(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const first = errors.array()[0];
    return res.status(400).json({
      message: first.msg,
      code: 'VALIDATION_ERROR',
      errors: errors.array(),
    });
  }
  next();
}
