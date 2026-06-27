import { Coupon } from '../../models/Coupon.model';
export const couponService = {
  async validate(code: string, cartTotal: number) {
    const coupon: any = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
    if (!coupon) throw new Error('Invalid coupon');
    if (coupon.minOrderValue && cartTotal < coupon.minOrderValue)
      throw new Error('Minimum order value not reached');
    let discount =
      coupon.type === 'percentage' ? Math.floor((cartTotal * coupon.value) / 100) : coupon.value;
    if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
    return { coupon, discount };
  },
};
