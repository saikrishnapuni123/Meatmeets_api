import { Schema, model, Types } from 'mongoose';

const CartItemSchema = new Schema(
  {
    productId: { type: Types.ObjectId, ref: 'Product' },
    variantSku: String,
    weight: Number,
    weightLabel: String,
    name: String,
    image: String,
    price: Number,
    quantity: { type: Number, min: 1 },
  },
  { _id: false },
);
const CartSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: 'User', unique: true, index: true },
    items: [CartItemSchema],
    couponCode: String,
    couponDiscount: { type: Number, default: 0 },
  },
  { timestamps: true },
);
export const Cart = model('Cart', CartSchema);
