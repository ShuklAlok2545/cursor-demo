import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { sendChannelValidators } from '../validators/alert.validator.js';
import { validateRequest } from '../middleware/validate.middleware.js';
import * as alertController from '../controllers/alert.controller.js';

const router = Router();

router.post(
  '/send-email',
  authenticate,
  sendChannelValidators,
  validateRequest,
  alertController.sendEmail
);
router.post(
  '/send-sms',
  authenticate,
  sendChannelValidators,
  validateRequest,
  alertController.sendSms
);

export default router;
