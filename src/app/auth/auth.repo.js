import { OTP } from '../../common/db/otp.model.js';

export async function createOTP(userId, code, expiresAt) {
  return await OTP.create({
    code: code,
    userId: userId,
    expiresAt: expiresAt,
  });
}

export async function findOTPByUserId(userId) {
  return await OTP.findOne({ userId: userId });
}

export async function deleteOtp(userId){
  return await OTP.deleteOne({ userId: userId });
}

export async function deleteAllOtps(userId) {
  return await OTP.deleteMany({ userId: userId });
}

