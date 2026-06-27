import { Schema, model, Types } from 'mongoose';

const StatusSchema = new Schema(
  { status: String, note: String, timestamp: Date, updatedBy: Types.ObjectId },
  { _id: false },
);
const OrderSchema = new Schema(
  {
    orderNumber: { type: String, unique: true },
    userId: { type: Types.ObjectId, ref: 'User', index: true },
    addressSnapshot: Object,
    subtotal: Number,
    deliveryFee: Number,
    couponDiscount: Number,
    couponCode: String,
    totalAmount: Number,
    status: {
      type: String,
      enum: [
        'pending',
        'confirmed',
        'processing',
        'packed',
        'out_for_delivery',
        'delivered',
        'cancelled',
      ],
      default: 'pending',
    },
    statusHistory: [StatusSchema],
    paymentId: { type: Types.ObjectId, ref: 'Payment' },
    estimatedDeliveryAt: Date,
    deliveredAt: Date,
    cancelledAt: Date,
    cancellationReason: String,
    notes: String,
  },
  { timestamps: true },
);
export const Order = model('Order', OrderSchema);
