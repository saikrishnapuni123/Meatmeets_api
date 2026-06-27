import { Schema, model, Types } from 'mongoose';

const AppBannerSchema = new Schema(
  {
    title: String,
    image: String,
    mobileImage: String,
    actionType: { type: String, enum: ['product', 'category', 'url', 'none'], default: 'none' },
    actionValue: String,
    sortOrder: Number,
    isActive: { type: Boolean, default: true },
    startsAt: Date,
    endsAt: Date,
  },
  { timestamps: true },
);
export const AppBanner = model('AppBanner', AppBannerSchema);
