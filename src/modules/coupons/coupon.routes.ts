import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate';
import { couponController } from './coupon.controller';
const router = Router();
router.post('/validate', authenticate, couponController.validate);
export default router;
