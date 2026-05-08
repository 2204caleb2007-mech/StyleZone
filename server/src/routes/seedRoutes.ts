import { Router } from 'express';
import { seedProducts } from '../controllers/seedController';

import { seedUsers } from '../controllers/seedUserController';

const router = Router();
router.post('/products', seedProducts);
router.post('/users', seedUsers);

export default router;
