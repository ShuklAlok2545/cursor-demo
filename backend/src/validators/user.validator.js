import { body } from 'express-validator';

export const updateSettingsValidators = [
  body('emailAlerts').optional().isBoolean(),
  body('smsAlerts').optional().isBoolean(),
  body('pushNotifications').optional().isBoolean(),
  body('alertRadius').optional().isInt({ min: 5, max: 500 }),
  body('email').optional().trim().isEmail(),
  body('phone').optional().trim().isLength({ max: 32 }),
];
