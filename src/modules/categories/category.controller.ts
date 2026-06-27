import { Request, Response, NextFunction } from 'express';
import { categoryService } from './category.service';
export const categoryController = {
  list: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await categoryService.list() });
    } catch (e) {
      next(e);
    }
  },
  get: async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, data: await categoryService.get(req.params.idOrSlug) });
    } catch (e) {
      next(e);
    }
  },
};
