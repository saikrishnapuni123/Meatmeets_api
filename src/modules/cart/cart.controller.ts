import { Request, Response, NextFunction } from 'express';
import { cartService } from './cart.service';
export const cartController = {
  get: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await cartService.get(req.user!.id) });
    } catch (e) {
      next(e);
    }
  },
  add: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await cartService.add(req.user!.id, req.body) });
    } catch (e) {
      next(e);
    }
  },
  update: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({
        success: true,
        data: await cartService.update(req.user!.id, req.params.sku, req.body.quantity),
      });
    } catch (e) {
      next(e);
    }
  },
  remove: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await cartService.remove(req.user!.id, req.params.sku) });
    } catch (e) {
      next(e);
    }
  },
  clear: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await cartService.clear(req.user!.id) });
    } catch (e) {
      next(e);
    }
  },
  applyCoupon: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await cartService.applyCoupon(req.user!.id, req.body.code) });
    } catch (e) {
      next(e);
    }
  },
  removeCoupon: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await cartService.removeCoupon(req.user!.id) });
    } catch (e) {
      next(e);
    }
  },
};
