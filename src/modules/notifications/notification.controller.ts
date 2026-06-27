import { Request, Response, NextFunction } from 'express';
import { notificationService } from './notification.service';
export const notificationController = {
  list: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const r = await notificationService.list(req.user!.id, req.query);
      res.json({ success: true, data: r.notifications, meta: r.meta });
    } catch (e) {
      next(e);
    }
  },
  read: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({
        success: true,
        data: await notificationService.read(req.user!.id, req.params.id),
      });
    } catch (e) {
      next(e);
    }
  },
  readAll: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await notificationService.readAll(req.user!.id);
      res.json({ success: true, message: 'All read' });
    } catch (e) {
      next(e);
    }
  },
  remove: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await notificationService.remove(req.user!.id, req.params.id);
      res.json({ success: true, message: 'Deleted' });
    } catch (e) {
      next(e);
    }
  },
};
