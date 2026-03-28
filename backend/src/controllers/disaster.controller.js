import { getDisastersByCoords } from '../services/disaster.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listDisasters = asyncHandler(async (req, res) => {
  const lat = Number(req.query.lat);
  const lon = Number(req.query.lon);
  const data = getDisastersByCoords(lat, lon);
  res.json(data);
});
