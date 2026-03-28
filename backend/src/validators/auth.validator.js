import { body } from 'express-validator';

export const signupValidators = [
  body('email').isEmail().normalizeEmail().trim(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('name').trim().isLength({ min: 2, max: 120 }),
];

export const loginValidators = [
  body('email').isEmail().normalizeEmail().trim(),
  body('password').isString().notEmpty(),
];
