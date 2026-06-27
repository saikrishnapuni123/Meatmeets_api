import { Product } from '../../models/Product.model';
import { Inventory } from '../../models/Inventory.model';
import { pagination } from '../../shared/utils/pagination';
export const productService = {
  async list(q: any) {
    const { page, limit, skip } = pagination(q.page, q.limit);
    const filter: any = { isActive: true };
    if (q.categoryId) filter.categoryId = q.categoryId;
    if (q.isFeatured !== undefined) filter.isFeatured = q.isFeatured === 'true';
    if (q.search)
      filter.$or = [
        { name: { $regex: q.search, $options: 'i' } },
        { description: { $regex: q.search, $options: 'i' } },
        { tags: { $regex: q.search, $options: 'i' } },
      ];
    const products = await Product.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 });
    const total = await Product.countDocuments(filter);
    return { products, meta: { page, limit, total } };
  },
  search: (q: string, limit = 10) =>
    Product.find({
      isActive: true,
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { tags: { $regex: q, $options: 'i' } },
      ],
    }).limit(Number(limit)),
  async get(v: string) {
    const filter: any = { $or: [{ slug: v }] };
    if (v.match(/^[0-9a-fA-F]{24}$/)) filter.$or.push({ _id: v });
    const product = await Product.findOne(filter).populate('categoryId');
    if (!product) return null;
    const inventory = await Inventory.find({ productId: product._id });
    return { ...product.toObject(), inventory };
  },
};
