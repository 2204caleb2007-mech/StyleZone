import { Router } from 'express';
import { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../controllers/productController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../models/User';

const router = Router();

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', authenticate, authorize([UserRole.ADMIN]), createProduct);
router.put('/:id', authenticate, authorize([UserRole.ADMIN]), updateProduct);
router.delete('/:id', authenticate, authorize([UserRole.ADMIN]), deleteProduct);

export default router;
