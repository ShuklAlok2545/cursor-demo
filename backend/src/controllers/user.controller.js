import { getProfileWithSettings, updateUserSettings } from '../services/user.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getProfile = asyncHandler(async (req, res) => {
  const payload = getProfileWithSettings(req.user);
  res.json(payload);
});

export const updateSettings = asyncHandler(async (req, res) => {
  const payload = updateUserSettings(req.user, req.body);
  res.json(payload);
});
