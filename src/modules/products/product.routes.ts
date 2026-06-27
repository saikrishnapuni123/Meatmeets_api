import { Router } from 'express';
import { productController } from './product.controller';
const router = Router();
router.get('/', productController.list);
router.get('/search', productController.search);
router.get('/:idOrSlug', productController.get);
export default router;
