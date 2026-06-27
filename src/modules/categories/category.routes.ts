import { Router } from 'express';
import { categoryController } from './category.controller';
const router = Router();
router.get('/', categoryController.list);
router.get('/:idOrSlug', categoryController.get);
export default router;
