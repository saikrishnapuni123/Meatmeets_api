import { Schema, model, Types } from 'mongoose';

const OrderItemSchema = new Schema(
  {
    orderId: { type: Types.ObjectId, ref: 'Order', index: true },
    productId: { type: Types.ObjectId, ref: 'Product' },
    variantSku: String,
    name: String,
    image: String,
    weight: Number,
    weightLabel: String,
    quantity: Number,
    unitPrice: Number,
    totalPrice: Number,
  },
  { timestamps: true },
);
export const OrderItem = model('OrderItem', OrderItemSchema);
