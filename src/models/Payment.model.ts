import { Schema, model, Types } from 'mongoose';

const PaymentSchema = new Schema(
  {
    orderId: { type: Types.ObjectId, ref: 'Order', index: true },
    userId: { type: Types.ObjectId, ref: 'User' },
    razorpayOrderId: { type: String, index: true },
    razorpayPaymentId: { type: String, index: true },
    razorpaySignature: String,
    amount: Number,
    currency: { type: String, default: 'INR' },
    method: String,
    status: {
      type: String,
      enum: ['created', 'pending', 'paid', 'failed', 'refunded'],
      default: 'created',
    },
    refundId: String,
    refundAmount: Number,
    metadata: Object,
  },
  { timestamps: true },
);
export const Payment = model('Payment', PaymentSchema);
