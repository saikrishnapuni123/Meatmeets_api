import { Schema, model, Types } from 'mongoose';

const VariantSchema = new Schema(
  { weight: Number, label: String, price: Number, compareAtPrice: Number, sku: String },
  { _id: false },
);
const ProductSchema = new Schema(
  {
    categoryId: { type: Types.ObjectId, ref: 'Category', index: true },
    name: String,
    slug: { type: String, unique: true, index: true },
    description: String,
    images: [String],
    weightVariants: [VariantSchema],
    nutritionalInfo: {
      calories: Number,
      protein: Number,
      fat: Number,
      carbohydrates: Number,
      per100g: Boolean,
    },
    freshnessTags: [String],
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    tags: [String],
    metaTitle: String,
    metaDescription: String,
  },
  { timestamps: true },
);
ProductSchema.index({ name: 'text', description: 'text', tags: 'text' });
export const Product = model('Product', ProductSchema);
