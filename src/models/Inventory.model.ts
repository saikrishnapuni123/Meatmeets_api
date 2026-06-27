import { Schema, model, Types } from 'mongoose';

const InventorySchema = new Schema({
  productId: { type: Types.ObjectId, ref: 'Product', index: true },
  sku: { type: String, unique: true, index: true },
  weight: Number,
  availableQty: { type: Number, default: 0, min: 0 },
  reservedQty: { type: Number, default: 0 },
  reorderLevel: Number,
  updatedAt: { type: Date, default: Date.now },
});
export const Inventory = model('Inventory', InventorySchema);
