import { Router } from 'express';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../models/User';
import {
    createOrder,
    getUserOrders,
    getOrderById,
    getAllOrders,
    updateOrderStatus,
} from '../controllers/orderController';

const router = Router();

// All order routes require authentication
router.use(authenticate);

// Customer routes
router.post('/', createOrder);
router.get('/my-orders', getUserOrders);
router.get('/:id', getOrderById);

// Admin routes
router.get('/', authorize([UserRole.ADMIN, UserRole.STAFF]), getAllOrders);
router.put('/:id/status', authorize([UserRole.ADMIN, UserRole.STAFF]), updateOrderStatus);

export default router;
