import { Payment } from '../../models/Payment.model';
import { Order } from '../../models/Order.model';
import { Cart } from '../../models/Cart.model';
import { env } from '../../config/env';
import { verifyRazorpaySignature } from '../../shared/utils/razorpaySignature';
export const paymentService = {
  async verify(userId: string, body: any) {
    const valid = verifyRazorpaySignature(
      body.razorpayOrderId,
      body.razorpayPaymentId,
      body.razorpaySignature,
      env.RAZORPAY_KEY_SECRET || 'test_secret',
    );
    if (!valid) throw new Error('Invalid payment signature');
    const order: any = await Order.findOne({ _id: body.orderId, userId });
    if (!order) throw new Error('Order not found');
    const payment = await Payment.create({
      orderId: order._id,
      userId,
      razorpayOrderId: body.razorpayOrderId,
      razorpayPaymentId: body.razorpayPaymentId,
      razorpaySignature: body.razorpaySignature,
      amount: order.totalAmount,
      status: 'paid',
    });
    order.status = 'confirmed';
    order.paymentId = payment._id;
    order.statusHistory.push({
      status: 'confirmed',
      note: 'Payment verified',
      timestamp: new Date(),
    });
    await order.save();
    await Cart.findOneAndUpdate({ userId }, { items: [], couponCode: null, couponDiscount: 0 });
    return { order, payment };
  },
  refund: (orderId: string) =>
    Payment.findOneAndUpdate({ orderId }, { status: 'refunded' }, { new: true }),
  get: (userId: string, orderId: string) => Payment.findOne({ userId, orderId }),
};
