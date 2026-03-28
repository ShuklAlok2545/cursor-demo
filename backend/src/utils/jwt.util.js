import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';

export function signAccessToken(userId) {
  return jwt.sign({ sub: userId }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
}

export function verifyAccessToken(token) {
  return jwt.verify(token, config.jwtSecret);
}
