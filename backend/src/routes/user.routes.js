import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import * as userController from '../controllers/user.controller.js';
import { updateSettingsValidators } from '../validators/user.validator.js';
import { validateRequest } from '../middleware/validate.middleware.js';

const router = Router();

router.get('/profile', authenticate, userController.getProfile);
router.put(
  '/settings',
  authenticate,
  updateSettingsValidators,
  validateRequest,
  userController.updateSettings
);

export default router;
