import { Request, Response, NextFunction } from 'express';
import { paymentService } from './payment.service';
export const paymentController = {
  verify: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await paymentService.verify(req.user!.id, req.body) });
    } catch (e) {
      next(e);
    }
  },
  refund: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await paymentService.refund(req.body.orderId) });
    } catch (e) {
      next(e);
    }
  },
  get: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await paymentService.get(req.user!.id, req.params.orderId) });
    } catch (e) {
      next(e);
    }
  },
};
