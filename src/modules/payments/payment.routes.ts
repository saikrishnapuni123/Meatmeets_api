import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate';
import { paymentController } from './payment.controller';
const router = Router();
router.use(authenticate);
router.post('/verify', paymentController.verify);
router.post('/refund', paymentController.refund);
router.get('/:orderId', paymentController.get);
export default router;
