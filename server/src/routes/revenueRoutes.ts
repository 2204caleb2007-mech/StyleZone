import { Router } from 'express';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../models/User';
import {
    getRevenueStats,
    getRevenueByDateRange,
    getRevenueBreakdown,
} from '../controllers/revenueController';

const router = Router();

// All revenue routes require authentication and admin role
router.use(authenticate);
router.use(authorize([UserRole.ADMIN, UserRole.STAFF]));

router.get('/stats', getRevenueStats);
router.get('/range', getRevenueByDateRange);
router.get('/breakdown', getRevenueBreakdown);

export default router;
