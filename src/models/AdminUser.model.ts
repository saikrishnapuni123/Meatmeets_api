import { Schema, model, Types } from 'mongoose';

const AdminUserSchema = new Schema(
  {
    email: { type: String, unique: true, required: true },
    passwordHash: String,
    name: String,
    role: { type: String, enum: ['super_admin', 'admin'], default: 'admin' },
    permissions: [String],
    isActive: { type: Boolean, default: true },
    lastLoginAt: Date,
  },
  { timestamps: true },
);
export const AdminUser = model('AdminUser', AdminUserSchema);
