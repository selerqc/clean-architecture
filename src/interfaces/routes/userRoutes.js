import express from 'express';
import { validate } from '../middleware/validate.js';
import { registerUserSchema } from '../dto/RegisterUserDTO.js';

export const userRoutes = (controller) => {
  const router = express.Router();
  router.post('/register', validate(registerUserSchema), controller.register);
  return router;
};
