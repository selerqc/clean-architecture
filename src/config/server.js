import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import { connectDB } from './database.js';

import { MongoUserRepository } from '../infrastructure/db/MongoUserRepository.js';
import { BcryptAuthService } from '../infrastructure/services/BcryptAuthService.js';
import { RegisterUser } from '../application/use-cases/RegisterUser.js';
import { UserController } from '../interfaces/controllers/UserController.js';
import { userRoutes } from '../interfaces/routes/userRoutes.js';

const app = express();
app.use(express.json());

await connectDB();

const userRepo = new MongoUserRepository();
const authService = new BcryptAuthService();
const registerUser = new RegisterUser(userRepo, authService);
const controller = UserController(registerUser);

app.use('/api/users', userRoutes(controller));

export default app;
