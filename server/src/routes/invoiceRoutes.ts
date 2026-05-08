import { Router } from 'express';
import { getMyInvoices, getAllInvoices, getInvoiceById, payInvoice } from '../controllers/invoiceController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../models/User';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Customer routes
router.get('/my-invoices', getMyInvoices);
router.get('/:id', getInvoiceById);
router.post('/:id/pay', payInvoice);

// Admin/Staff routes
router.get('/', authorize([UserRole.ADMIN, UserRole.STAFF]), getAllInvoices);

export default router;
