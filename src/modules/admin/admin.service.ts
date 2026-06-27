import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env';
import { AdminUser } from '../../models/AdminUser.model';
import { User } from '../../models/User.model';
import { Product } from '../../models/Product.model';
import { Category } from '../../models/Category.model';
import { Inventory } from '../../models/Inventory.model';
import { Order } from '../../models/Order.model';
import { Coupon } from '../../models/Coupon.model';
import { Notification } from '../../models/Notification.model';
import { AppBanner } from '../../models/AppBanner.model';
export const adminService = {
  async login(email: string, password: string) {
    const admin: any = await AdminUser.findOne({ email, isActive: true });
    if (!admin) throw new Error('Admin not found');
    const ok = await bcrypt.compare(password, admin.passwordHash || '');
    if (!ok) throw new Error('Invalid password');
    admin.lastLoginAt = new Date();
    await admin.save();
    const token = jwt.sign({ id: admin._id.toString(), role: admin.role }, env.JWT_ACCESS_SECRET, {
      expiresIn: '7d',
    });
    return { token, admin };
  },
  async stats() {
    const orders = await Order.countDocuments();
    const users = await User.countDocuments();
    const products = await Product.countDocuments();
    const revenue = await Order.aggregate([
      { $match: { status: { $ne: 'cancelled' } } },
      { $group: { _id: null, revenue: { $sum: '$totalAmount' } } },
    ]);
    return { orders, users, products, revenue: revenue[0]?.revenue || 0 };
  },
  listOrders: (q: any) => {
    const filter: any = {};
    if (q.status) filter.status = q.status;
    if (q.search) filter.orderNumber = { $regex: q.search, $options: 'i' };
    return Order.find(filter).sort({ createdAt: -1 });
  },
  async updateOrderStatus(id: string, body: any, adminId: string) {
    const order: any = await Order.findById(id);
    if (!order) throw new Error('Order not found');
    order.status = body.status;
    order.statusHistory.push({
      status: body.status,
      note: body.note,
      timestamp: new Date(),
      updatedBy: adminId,
    });
    await order.save();
    return order;
  },
  products: () => Product.find().sort({ createdAt: -1 }),
  createProduct: (b: any) => Product.create(b),
  updateProduct: (id: string, b: any) => Product.findByIdAndUpdate(id, b, { new: true }),
  deleteProduct: (id: string) => Product.findByIdAndUpdate(id, { isActive: false }, { new: true }),
  inventory: (id: string, b: any) =>
    Inventory.findOneAndUpdate(
      { productId: id, sku: b.sku },
      { availableQty: b.availableQty, updatedAt: new Date() },
      { new: true, upsert: true },
    ),
  users: () => User.find().sort({ createdAt: -1 }),
  userStatus: (id: string, b: any) =>
    User.findByIdAndUpdate(id, { isActive: b.isActive }, { new: true }),
  async sendNotification(b: any) {
    let ids = b.userIds;
    if (!ids?.length) {
      const users = await User.find({}, '_id');
      ids = users.map((u: any) => u._id);
    }
    await Notification.insertMany(
      ids.map((userId: any) => ({
        userId,
        title: b.title,
        body: b.body,
        type: b.type || 'promo',
        imageUrl: b.imageUrl,
      })),
    );
    return true;
  },
  coupons: () => Coupon.find().sort({ createdAt: -1 }),
  createCoupon: (b: any) => Coupon.create(b),
  updateCoupon: (id: string, b: any) => Coupon.findByIdAndUpdate(id, b, { new: true }),
  banners: () => AppBanner.find().sort({ sortOrder: 1 }),
  createBanner: (b: any) => AppBanner.create(b),
  updateBanner: (id: string, b: any) => AppBanner.findByIdAndUpdate(id, b, { new: true }),
  deleteBanner: (id: string) => AppBanner.findByIdAndDelete(id),
  categories: () => Category.find().sort({ sortOrder: 1 }),
  createCategory: (b: any) => Category.create(b),
  updateCategory: (id: string, b: any) => Category.findByIdAndUpdate(id, b, { new: true }),
};
