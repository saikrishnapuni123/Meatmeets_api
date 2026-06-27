import { Request, Response, NextFunction } from 'express';
import { addressService } from './address.service';
export const addressController = {
  list: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await addressService.list(req.user!.id) });
    } catch (e) {
      next(e);
    }
  },
  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await addressService.create(req.user!.id, req.body) });
    } catch (e) {
      next(e);
    }
  },
  get: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await addressService.get(req.user!.id, req.params.id) });
    } catch (e) {
      next(e);
    }
  },
  update: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({
        success: true,
        data: await addressService.update(req.user!.id, req.params.id, req.body),
      });
    } catch (e) {
      next(e);
    }
  },
  remove: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await addressService.remove(req.user!.id, req.params.id);
      res.json({ success: true, message: 'Address deleted' });
    } catch (e) {
      next(e);
    }
  },
  setDefault: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({
        success: true,
        data: await addressService.setDefault(req.user!.id, req.params.id),
      });
    } catch (e) {
      next(e);
    }
  },
};
