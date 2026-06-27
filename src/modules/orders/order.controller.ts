import { Request, Response, NextFunction } from 'express';
import { orderService } from './order.service';
export const orderController = {
  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await orderService.create(req.user!.id, req.body) });
    } catch (e) {
      next(e);
    }
  },
  list: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const r = await orderService.list(req.user!.id, req.query);
      res.json({ success: true, data: r.orders, meta: r.meta });
    } catch (e) {
      next(e);
    }
  },
  get: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await orderService.get(req.user!.id, req.params.id) });
    } catch (e) {
      next(e);
    }
  },
  cancel: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({
        success: true,
        data: await orderService.cancel(req.user!.id, req.params.id, req.body.reason),
      });
    } catch (e) {
      next(e);
    }
  },
  reorder: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await orderService.reorder(req.user!.id, req.params.id) });
    } catch (e) {
      next(e);
    }
  },
};
