import { Schema, model } from 'mongoose';

const otpSchema = new Schema({
  code: { type: String, required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  expiresAt: { type: Date, index: { expires: 0 }, required: true },
});

export const OTP = model('OTP', otpSchema);
