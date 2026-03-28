import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { config } from '../config/env.js';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import weatherRoutes from './weather.routes.js';
import disasterRoutes from './disaster.routes.js';
import alertRoutes from './alert.routes.js';

const router = Router();

const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
});
router.use(limiter);

router.use('/auth', authRoutes);
router.use('/user', userRoutes);
router.use('/weather', weatherRoutes);
router.use('/disasters', disasterRoutes);
router.use('/alerts', alertRoutes);

export default router;
