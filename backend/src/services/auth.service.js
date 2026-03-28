import bcrypt from 'bcryptjs';
import { config } from '../config/env.js';
import { userStore } from '../models/user.model.js';
import { signAccessToken } from '../utils/jwt.util.js';

import { HttpError } from '../utils/httpError.js';

export async function registerUser({ email, password, name }) {
  if (userStore.hasEmail(email)) {
    throw new HttpError('Email already registered', 409, 'EMAIL_TAKEN');
  }
  const passwordHash = await bcrypt.hash(password, config.bcryptRounds);
  const record = userStore.create({
    email,
    passwordHash,
    name,
    phone: '',
  });
  const token = signAccessToken(record.id);
  return {
    token,
    user: userStore.getPublicUser(record),
  };
}

export async function loginUser({ email, password }) {
  const record = userStore.findByEmail(email);
  if (!record || !(await bcrypt.compare(password, record.passwordHash))) {
    throw new HttpError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  }
  const token = signAccessToken(record.id);
  return {
    token,
    user: userStore.getPublicUser(record),
  };
}
