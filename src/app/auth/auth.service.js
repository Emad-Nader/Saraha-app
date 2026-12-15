import * as userRepo from '../user/user.repo.js';
import * as authRepo from './auth.repo.js';
import { sendEmail } from '../../common/email/nodemailer.js';
import { toMs, toSeconds } from '../../common/utils/time.js';
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function register(userName, email, password) {
  const userExists = await userRepo.findUserByEmail(email);
  if (userExists) {
    throw new Error('User already exists');
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const createdUser = await userRepo.createUser(
    userName,
    email,
    hashedPassword
  );
  const otp = crypto.randomInt(100_000, 999_999);
  await authRepo.createOTP(
    createdUser._id,
    otp.toString(),
    new Date(Date.now() + toMs(5, 'm'))
  );
  await sendEmail(email, 'Verify your account', `<h3>Your OTP is: ${otp}</h3>`);
}

export async function verifyAccounnt(email, code) {
  // check if user exists
  const user = await userRepo.findUserByEmail(email);
  if (!user) throw new Error('User not found');
  // check otp related to user email
  const otp = await authRepo.findOTPByUserId(user._id);
  if (!otp) throw new Error('Invalid or expired code');
  if (otp.code !== code) throw new Error('Invalid code');
  // update user verified to true
  const updatedUser = await userRepo.updateUser(user._id, { isVerified: true });
  // delete otp from db
  await authRepo.deleteOtp(user._id);
  return updatedUser;
}

export async function resendOtp(email) {
  // check if user exists
  const user = await userRepo.findUserByEmail(email);
  if (!user) throw new Error('User not found');
  await authRepo.deleteAllOtps(user._id);
  const otp = crypto.randomInt(100_000, 999_999);
  await authRepo.createOTP(
    user._id,
    otp.toString(),
    new Date(Date.now() + toMs(5, 'm'))
  );
  await sendEmail(email, 'Verify your account', `<h3>Your OTP is: ${otp}</h3>`);
}

export async function login(email, password) {
  const user = await userRepo.findUserByEmail(email);
  if (!user) throw new Error('User not found');
  if(!user.isVerified) throw new Error('Account not verified');
  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) throw new Error('Invalid password');
  const payload = {
    name: user.name,
    email: user.email,
    id: user._id,
  }
  const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: toSeconds(1, 'h')});
  return token;
}
