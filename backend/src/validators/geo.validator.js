import { query } from 'express-validator';

export const latLonQueryValidators = [
  query('lat').isFloat({ min: -90, max: 90 }),
  query('lon').isFloat({ min: -180, max: 180 }),
];
