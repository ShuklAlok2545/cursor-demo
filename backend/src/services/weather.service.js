export function getWeatherByCoords(lat, lon) {
  const seed = Math.abs(Math.sin(lat * 12.9898 + lon * 78.233) * 43758.5453) % 1;
  const conditions = ['sunny', 'cloudy', 'rainy', 'stormy', 'windy', 'foggy'];
  const condition = conditions[Math.floor(seed * conditions.length)];
  return {
    temperature: Math.round(55 + seed * 35),
    condition,
    humidity: Math.round(40 + seed * 40),
    windSpeed: Math.round(5 + seed * 20),
    alerts:
      seed > 0.75
        ? [
            {
              id: 'wx-1',
              type: 'Weather Advisory',
              message: 'Elevated fire weather conditions possible',
              severity: 'medium',
            },
          ]
        : [],
    lastUpdated: new Date().toISOString(),
  };
}
