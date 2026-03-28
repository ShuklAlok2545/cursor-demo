import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { signupValidators, loginValidators } from '../validators/auth.validator.js';
import { validateRequest } from '../middleware/validate.middleware.js';

const router = Router();

router.post('/signup', signupValidators, validateRequest, authController.signup);
router.post('/login', loginValidators, validateRequest, authController.login);

export default router;
