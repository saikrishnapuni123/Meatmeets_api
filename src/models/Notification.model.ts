import { Schema, model, Types } from 'mongoose';

const NotificationSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: 'User', index: true },
    title: String,
    body: String,
    type: {
      type: String,
      enum: ['order_update', 'promo', 'delivery', 'system'],
      default: 'system',
    },
    imageUrl: String,
    data: Object,
    isRead: { type: Boolean, default: false },
    readAt: Date,
  },
  { timestamps: true },
);
export const Notification = model('Notification', NotificationSchema);
