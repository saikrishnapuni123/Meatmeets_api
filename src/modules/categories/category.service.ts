import { Category } from '../../models/Category.model';
export const categoryService = {
  list: () => Category.find({ isActive: true }).sort({ sortOrder: 1 }),
  get: (v: string) =>
    Category.findOne({ $or: [{ slug: v }, ...(v.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: v }] : [])] }),
};
