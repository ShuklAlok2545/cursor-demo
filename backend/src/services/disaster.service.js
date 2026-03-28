const DISASTER_TYPES = [
  'wildfire',
  'earthquake',
  'flood',
  'storm',
  'hurricane',
  'tornado',
  'landslide',
];

export function getDisastersByCoords(lat, lon) {
  const base = Math.abs(Math.sin(lat * 78.233 + lon * 12.9898) * 93758.5453) % 1;
  const now = Date.now();
  const city =
    lat > 40 ? 'New York' : lat > 35 ? 'Los Angeles' : lat > 25 ? 'Houston' : 'Miami';

  const alerts = [
    {
      id: `d-${Math.floor(base * 10000)}-1`,
      type: DISASTER_TYPES[Math.floor(base * DISASTER_TYPES.length) % DISASTER_TYPES.length],
      severity: base > 0.85 ? 'high' : base > 0.55 ? 'medium' : 'low',
      title: base > 0.85 ? 'Severe Weather Advisory' : 'Localized Hazard Watch',
      description:
        base > 0.85
          ? 'Authorities report elevated risk in your corridor. Monitor official channels.'
          : 'Minor advisory for your region. Stay aware of changing conditions.',
      location: {
        city,
        country: 'United States',
        latitude: lat + (base - 0.5) * 0.2,
        longitude: lon + (base - 0.5) * 0.2,
      },
      safetyInstructions: [
        'Keep emergency kit accessible',
        'Monitor local alerts',
        'Avoid unnecessary travel if advised',
      ],
      createdAt: new Date(now - Math.floor(base * 7200000)).toISOString(),
      isActive: true,
    },
  ];

  if (base > 0.92) {
    alerts.push({
      id: `d-${Math.floor(base * 10000)}-2`,
      type: 'earthquake',
      severity: 'critical',
      title: 'Earthquake Early Warning',
      description: 'Shaking possible in your area. Drop, cover, and hold on.',
      location: {
        city,
        country: 'United States',
        latitude: lat - 0.05,
        longitude: lon + 0.05,
      },
      safetyInstructions: [
        'Drop, Cover, and Hold On',
        'Stay indoors until shaking stops',
        'Expect aftershocks',
      ],
      createdAt: new Date(now - 120000).toISOString(),
      isActive: true,
    });
  }

  return alerts;
}
