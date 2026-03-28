import {
  queueEmailAlert,
  queueSmsAlert,
} from '../services/alertDelivery.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const sendEmail = asyncHandler(async (req, res) => {
  await queueEmailAlert(req.body.alertId, req.body.title);
  res.json({ success: true, channel: 'email' });
});

export const sendSms = asyncHandler(async (req, res) => {
  await queueSmsAlert(req.body.alertId, req.body.title);
  res.json({ success: true, channel: 'sms' });
});
