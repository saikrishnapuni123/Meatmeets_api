import { Schema, model, Types } from 'mongoose';

const OTPSchema = new Schema({
  phone: { type: String, required: true, index: true },
  otp: String,
  attempts: { type: Number, default: 0 },
  isUsed: { type: Boolean, default: false },
  expiresAt: { type: Date, expires: 0 },
  createdAt: { type: Date, default: Date.now },
});
export const OTP = model('OTP', OTPSchema);
