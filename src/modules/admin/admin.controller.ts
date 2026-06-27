import { Request, Response, NextFunction } from 'express';
import { adminService } from './admin.service';
export const adminController = {
  login: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({
        success: true,
        data: await adminService.login(req.body.email, req.body.password),
      });
    } catch (e) {
      next(e);
    }
  },
  stats: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.stats() });
    } catch (e) {
      next(e);
    }
  },
  orders: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.listOrders(req.query) });
    } catch (e) {
      next(e);
    }
  },
  orderStatus: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({
        success: true,
        data: await adminService.updateOrderStatus(req.params.id, req.body, req.user!.id),
      });
    } catch (e) {
      next(e);
    }
  },
  products: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.products() });
    } catch (e) {
      next(e);
    }
  },
  createProduct: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.createProduct(req.body) });
    } catch (e) {
      next(e);
    }
  },
  updateProduct: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.updateProduct(req.params.id, req.body) });
    } catch (e) {
      next(e);
    }
  },
  deleteProduct: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.deleteProduct(req.params.id) });
    } catch (e) {
      next(e);
    }
  },
  inventory: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.inventory(req.params.id, req.body) });
    } catch (e) {
      next(e);
    }
  },
  users: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.users() });
    } catch (e) {
      next(e);
    }
  },
  userStatus: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.userStatus(req.params.id, req.body) });
    } catch (e) {
      next(e);
    }
  },
  sendNotification: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await adminService.sendNotification(req.body);
      res.json({ success: true, message: 'Notifications created' });
    } catch (e) {
      next(e);
    }
  },
  coupons: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.coupons() });
    } catch (e) {
      next(e);
    }
  },
  createCoupon: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.createCoupon(req.body) });
    } catch (e) {
      next(e);
    }
  },
  updateCoupon: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.updateCoupon(req.params.id, req.body) });
    } catch (e) {
      next(e);
    }
  },
  banners: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.banners() });
    } catch (e) {
      next(e);
    }
  },
  createBanner: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.createBanner(req.body) });
    } catch (e) {
      next(e);
    }
  },
  updateBanner: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await adminService.updateBanner(req.params.id, req.body) });
    } catch (e) {
      next(e);
    }
  },
  deleteBanner: async (req: Request, res: Response, next: NextFunction) => {
    try {
      await adminService.deleteBanner(req.params.id);
      res.json({ success: true, message: 'Banner deleted' });
    } catch (e) {
      next(e);
    }
  },
};
