import { Schema, model, Types } from 'mongoose';

const UserSchema = new Schema(
  {
    phone: { type: String, unique: true, sparse: true, index: true },
    email: { type: String, unique: true, sparse: true },
    name: { type: String, maxlength: 100 },
    avatar: String,
    googleId: { type: String, unique: true, sparse: true },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    defaultAddressId: { type: Types.ObjectId, ref: 'Address' },
    fcmToken: String,
  },
  { timestamps: true },
);
export const User = model('User', UserSchema);
