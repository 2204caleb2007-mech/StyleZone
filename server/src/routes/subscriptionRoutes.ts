import { Router } from 'express';
import { createSubscription, getMySubscriptions, getAllSubscriptions } from '../controllers/subscriptionController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../models/User';

const router = Router();

router.post('/', authenticate, createSubscription);
router.get('/my', authenticate, getMySubscriptions);
router.get('/', authenticate, authorize([UserRole.ADMIN, UserRole.STAFF]), getAllSubscriptions);

export default router;
