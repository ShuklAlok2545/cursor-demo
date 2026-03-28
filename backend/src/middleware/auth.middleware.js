import { verifyAccessToken } from '../utils/jwt.util.js';
import { userStore } from '../models/user.model.js';

/**
 * Requires `Authorization: Bearer <jwt>`. Sets `req.user` to the full internal record.
 */
export function authenticate(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized', code: 'UNAUTHORIZED' });
  }
  try {
    const payload = verifyAccessToken(token);
    const userId = payload.sub;
    const user = userStore.findById(userId);
    if (!user) {
      return res.status(401).json({ message: 'Unauthorized', code: 'UNAUTHORIZED' });
    }
    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token', code: 'INVALID_TOKEN' });
  }
}
