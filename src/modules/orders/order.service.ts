import { Cart } from '../../models/Cart.model';
import { Address } from '../../models/Address.model';
import { Order } from '../../models/Order.model';
import { OrderItem } from '../../models/OrderItem.model';
import { generateOrderNumber } from '../../shared/utils/generateOrderNumber';
import { pagination } from '../../shared/utils/pagination';
export const orderService = {
  async create(userId: string, body: any) {
    const cart: any = await Cart.findOne({ userId });
    if (!cart?.items?.length) throw new Error('Cart is empty');
    const address: any = await Address.findOne({ _id: body.addressId, userId });
    if (!address) throw new Error('Address not found');
    const subtotal = cart.items.reduce((s: number, i: any) => s + i.price * i.quantity, 0);
    const deliveryFee = subtotal >= 50000 ? 0 : 5000;
    const totalAmount = subtotal + deliveryFee - (cart.couponDiscount || 0);
    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      userId,
      addressSnapshot: address.toObject(),
      subtotal,
      deliveryFee,
      couponDiscount: cart.couponDiscount || 0,
      couponCode: cart.couponCode,
      totalAmount,
      notes: body.notes,
      statusHistory: [{ status: 'pending', note: 'Order created', timestamp: new Date() }],
    });
    await OrderItem.insertMany(
      cart.items.map((i: any) => ({
        orderId: order._id,
        productId: i.productId,
        variantSku: i.variantSku,
        name: i.name,
        image: i.image,
        weight: i.weight,
        weightLabel: i.weightLabel,
        quantity: i.quantity,
        unitPrice: i.price,
        totalPrice: i.price * i.quantity,
      })),
    );
    return {
      orderId: order._id,
      orderNumber: order.orderNumber,
      amount: order.totalAmount,
      currency: 'INR',
    };
  },
  async list(userId: string, q: any) {
    const { page, limit, skip } = pagination(q.page, q.limit);
    const filter: any = { userId };
    if (q.status) filter.status = q.status;
    const orders = await Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit);
    const total = await Order.countDocuments(filter);
    return { orders, meta: { page, limit, total } };
  },
  async get(userId: string, id: string) {
    const order = await Order.findOne({ _id: id, userId });
    const items = await OrderItem.find({ orderId: id });
    return { order, items };
  },
  async cancel(userId: string, id: string, reason: string) {
    const order: any = await Order.findOne({ _id: id, userId });
    if (!order) throw new Error('Order not found');
    if (!['pending', 'confirmed'].includes(order.status))
      throw new Error('Order cannot be cancelled');
    order.status = 'cancelled';
    order.cancelledAt = new Date();
    order.cancellationReason = reason;
    order.statusHistory.push({ status: 'cancelled', note: reason, timestamp: new Date() });
    await order.save();
    return order;
  },
  async reorder(userId: string, id: string) {
    const items = await OrderItem.find({ orderId: id });
    return Cart.findOneAndUpdate(
      { userId },
      {
        items: items.map((i: any) => ({
          productId: i.productId,
          variantSku: i.variantSku,
          weight: i.weight,
          weightLabel: i.weightLabel,
          name: i.name,
          image: i.image,
          price: i.unitPrice,
          quantity: i.quantity,
        })),
      },
      { upsert: true, new: true },
    );
  },
};
