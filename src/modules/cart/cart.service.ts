import { Cart } from '../../models/Cart.model';
import { Product } from '../../models/Product.model';
import { Coupon } from '../../models/Coupon.model';
function totals(cart: any) {
  const subtotal = (cart.items || []).reduce((s: number, i: any) => s + i.price * i.quantity, 0);
  return { subtotal, total: subtotal - (cart.couponDiscount || 0) };
}
export const cartService = {
  async get(userId: string) {
    const cart = await Cart.findOneAndUpdate(
      { userId },
      { $setOnInsert: { items: [] } },
      { new: true, upsert: true },
    );
    return { cart, totals: totals(cart) };
  },
  async add(userId: string, body: any) {
    const product: any = await Product.findById(body.productId);
    if (!product) throw new Error('Product not found');
    const variant = product.weightVariants.find((v: any) => v.sku === body.variantSku);
    if (!variant) throw new Error('Invalid variant');
    const cart: any = await Cart.findOneAndUpdate(
      { userId },
      { $setOnInsert: { items: [] } },
      { new: true, upsert: true },
    );
    const item = cart.items.find((i: any) => i.variantSku === body.variantSku);
    if (item) item.quantity += body.quantity;
    else
      cart.items.push({
        productId: product._id,
        variantSku: variant.sku,
        weight: variant.weight,
        weightLabel: variant.label,
        name: product.name,
        image: product.images?.[0],
        price: variant.price,
        quantity: body.quantity,
      });
    await cart.save();
    return cart;
  },
  async update(userId: string, sku: string, quantity: number) {
    const cart: any = await Cart.findOne({ userId });
    if (!cart) throw new Error('Cart not found');
    const item = cart.items.find((i: any) => i.variantSku === sku);
    if (!item) throw new Error('Item not found');
    if (quantity <= 0) cart.items = cart.items.filter((i: any) => i.variantSku !== sku);
    else item.quantity = quantity;
    await cart.save();
    return cart;
  },
  async remove(userId: string, sku: string) {
    const cart: any = await Cart.findOne({ userId });
    if (!cart) return null;
    cart.items = cart.items.filter((i: any) => i.variantSku !== sku);
    await cart.save();
    return cart;
  },
  clear: (userId: string) =>
    Cart.findOneAndUpdate(
      { userId },
      { items: [], couponCode: null, couponDiscount: 0 },
      { new: true },
    ),
  async applyCoupon(userId: string, code: string) {
    const cart: any = await Cart.findOne({ userId });
    if (!cart) throw new Error('Cart not found');
    const coupon: any = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
    if (!coupon) throw new Error('Invalid coupon');
    const subtotal = totals(cart).subtotal;
    let discount =
      coupon.type === 'percentage' ? Math.floor((subtotal * coupon.value) / 100) : coupon.value;
    if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
    cart.couponCode = coupon.code;
    cart.couponDiscount = discount;
    await cart.save();
    return cart;
  },
  removeCoupon: (userId: string) =>
    Cart.findOneAndUpdate({ userId }, { couponCode: null, couponDiscount: 0 }, { new: true }),
};
