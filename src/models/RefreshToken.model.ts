import { Schema, model, Types } from 'mongoose';

const RefreshTokenSchema = new Schema({
  userId: { type: Types.ObjectId, ref: 'User', index: true },
  token: { type: String, index: true },
  deviceInfo: String,
  ipAddress: String,
  isRevoked: { type: Boolean, default: false },
  expiresAt: { type: Date, expires: 0 },
  createdAt: { type: Date, default: Date.now },
});
export const RefreshToken = model('RefreshToken', RefreshTokenSchema);
