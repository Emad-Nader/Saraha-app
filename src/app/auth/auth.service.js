import * as userRepo from '../user/user.repo.js';
import { sendEmail } from '../../common/email/nodemailer.js';
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';


export async function register(userName,email,password){
const userExists = await userRepo.findUserByEmail(email);
if (userExists) {
  throw new Error('User already exists');
}
const hashedPassword = await bcrypt.hash(password, 10);
const createdUser=await userRepo.createUser(userName, email, hashedPassword);
// send email
// todo : send OTP
const otp = crypto.randomInt(100_000,999_999);
await sendEmail(email,'Verify your account',`<h3>Your OTP is: ${otp}</h3>`);
delete createdUser.password;
createdUser.password = undefined;
return createdUser;
}

