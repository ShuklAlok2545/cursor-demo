import { getWeatherByCoords } from '../services/weather.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getWeather = asyncHandler(async (req, res) => {
  const lat = Number(req.query.lat);
  const lon = Number(req.query.lon);
  const data = getWeatherByCoords(lat, lon);
  res.json(data);
});
