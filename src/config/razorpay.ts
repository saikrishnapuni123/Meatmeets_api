import Razorpay from 'razorpay';
import { env } from './env';
export const razorpay = new Razorpay({
  key_id: env.RAZORPAY_KEY_ID || 'rzp_test_key',
  key_secret: env.RAZORPAY_KEY_SECRET || 'rzp_test_secret',
});
