import { Router } from 'express';
import { register, login, createStaff } from '../controllers/authController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../models/User';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/create-staff', authenticate, authorize([UserRole.ADMIN]), createStaff);

export default router;
