import { Schema, model, Types } from 'mongoose';

const CouponSchema = new Schema(
  {
    code: { type: String, unique: true, uppercase: true, index: true },
    description: String,
    type: { type: String, enum: ['percentage', 'fixed'] },
    value: Number,
    minOrderValue: Number,
    maxDiscount: Number,
    usageLimit: Number,
    usedCount: { type: Number, default: 0 },
    perUserLimit: { type: Number, default: 1 },
    applicableProductIds: [{ type: Types.ObjectId, ref: 'Product' }],
    applicableCategoryIds: [{ type: Types.ObjectId, ref: 'Category' }],
    isActive: { type: Boolean, default: true },
    startsAt: Date,
    expiresAt: Date,
  },
  { timestamps: true },
);
export const Coupon = model('Coupon', CouponSchema);
