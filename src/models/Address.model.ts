import { Schema, model, Types } from 'mongoose';

const AddressSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: 'User', required: true, index: true },
    label: { type: String, enum: ['Home', 'Work', 'Other'], default: 'Home' },
    recipientName: String,
    phone: String,
    line1: String,
    line2: String,
    city: String,
    state: String,
    pincode: String,
    country: { type: String, default: 'India' },
    latitude: Number,
    longitude: Number,
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true },
);
export const Address = model('Address', AddressSchema);
