import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate';
import { userController } from './user.controller';
const router = Router();
router.get('/me', authenticate, userController.me);
router.patch('/me', authenticate, userController.update);
router.post('/me/avatar', authenticate, userController.update);
router.patch('/me/fcm-token', authenticate, userController.fcm);
export default router;
