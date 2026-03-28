import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { latLonQueryValidators } from '../validators/geo.validator.js';
import { validateRequest } from '../middleware/validate.middleware.js';
import * as disasterController from '../controllers/disaster.controller.js';

const router = Router();

router.get(
  '/',
  authenticate,
  latLonQueryValidators,
  validateRequest,
  disasterController.listDisasters
);

export default router;
