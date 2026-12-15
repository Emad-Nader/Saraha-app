import { Router } from 'express';
import * as authController from './auth.controller.js';
export const authRouter = Router();

authRouter.post('/register', authController.register);
authRouter.patch('/verify-account', authController.verifyAccounnt );
authRouter.post('/resend-otp', authController.resendOtp );
authRouter.post('/login', authController.login);
