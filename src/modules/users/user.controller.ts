import { Request, Response, NextFunction } from 'express';
import { userService } from './user.service';
export const userController = {
  me: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await userService.me(req.user!.id) });
    } catch (e) {
      next(e);
    }
  },
  update: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await userService.update(req.user!.id, req.body) });
    } catch (e) {
      next(e);
    }
  },
  fcm: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await userService.fcm(req.user!.id, req.body.fcmToken) });
    } catch (e) {
      next(e);
    }
  },
};
