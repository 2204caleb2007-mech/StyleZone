import { Router } from 'express';
import authRoutes from './authRoutes';
import productRoutes from './productRoutes';
import subscriptionRoutes from './subscriptionRoutes';
import invoiceRoutes from './invoiceRoutes';
import seedRoutes from './seedRoutes';
import cartRoutes from './cartRoutes';
import orderRoutes from './orderRoutes';
import revenueRoutes from './revenueRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/subscriptions', subscriptionRoutes);
router.use('/invoices', invoiceRoutes);
router.use('/seed', seedRoutes);
router.use('/cart', cartRoutes);
router.use('/orders', orderRoutes);
router.use('/revenue', revenueRoutes);

export default router;
