import { Request, Response, NextFunction } from 'express';
import { productService } from './product.service';
export const productController = {
  list: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const r = await productService.list(req.query);
      res.json({ success: true, data: { products: r.products }, meta: r.meta });
    } catch (e) {
      next(e);
    }
  },
  search: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({
        success: true,
        data: await productService.search(String(req.query.q || ''), Number(req.query.limit || 10)),
      });
    } catch (e) {
      next(e);
    }
  },
  get: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await productService.get(req.params.idOrSlug) });
    } catch (e) {
      next(e);
    }
  },
};
