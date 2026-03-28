import { body } from 'express-validator';

export const sendChannelValidators = [
  body('alertId').trim().isLength({ min: 1, max: 128 }),
  body('title').optional().trim().isLength({ max: 200 }),
];
