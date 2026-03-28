import { registerUser, loginUser } from '../services/auth.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const signup = asyncHandler(async (req, res) => {
  const result = await registerUser({
    email: req.body.email,
    password: req.body.password,
    name: req.body.name,
  });
  res.status(201).json(result);
});

export const login = asyncHandler(async (req, res) => {
  const result = await loginUser({
    email: req.body.email,
    password: req.body.password,
  });
  res.json(result);
});
