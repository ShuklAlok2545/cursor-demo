import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { latLonQueryValidators } from '../validators/geo.validator.js';
import { validateRequest } from '../middleware/validate.middleware.js';
import * as weatherController from '../controllers/weather.controller.js';

const router = Router();

router.get(
  '/',
  authenticate,
  latLonQueryValidators,
  validateRequest,
  weatherController.getWeather
);

export default router;
