import { Request, Response } from 'express';
import { Invoice, InvoiceStatus } from '../models/Invoice';
import { Payment } from '../models/Payment';
import { User } from '../models/User';
import { Revenue, TransactionType } from '../models/Revenue';
import { AuthRequest } from '../middleware/authMiddleware';
import sequelize from '../config/db';

// Get all invoices for the authenticated user
export const getMyInvoices = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;

        const invoices = await Invoice.findAll({
            where: { user_id: userId },
            include: [
                { model: User, as: 'user', attributes: ['id', 'email', 'first_name', 'last_name'] }
            ],
            order: [['created_at', 'DESC']]
        });

        res.json(invoices);
    } catch (error) {
        console.error('Error fetching invoices:', error);
        res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : String(error) });
    }
};

// Get all invoices (Admin/Staff only)
export const getAllInvoices = async (req: Request, res: Response) => {
    try {
        const invoices = await Invoice.findAll({
            include: [
                { model: User, as: 'user', attributes: ['id', 'email', 'first_name', 'last_name'] }
            ],
            order: [['created_at', 'DESC']]
        });

        res.json(invoices);
    } catch (error) {
        console.error('Error fetching all invoices:', error);
        res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : String(error) });
    }
};

// Get invoice by ID
export const getInvoiceById = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const userId = req.user?.id;

        const invoice = await Invoice.findOne({
            where: { id },
            include: [
                { model: User, as: 'user', attributes: ['id', 'email', 'first_name', 'last_name'] }
            ]
        });

        if (!invoice) {
            return res.status(404).json({ message: 'Invoice not found' });
        }

        // Check if user owns this invoice (unless admin/staff)
        if (invoice.user_id !== userId && req.user?.role === 'customer') {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(invoice);
    } catch (error) {
        console.error('Error fetching invoice:', error);
        res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : String(error) });
    }
};

// Pay an invoice
export const payInvoice = async (req: AuthRequest, res: Response) => {
    const transaction = await sequelize.transaction();

    try {
        const { id } = req.params;
        const userId = req.user?.id;

        const invoice = await Invoice.findOne({ where: { id } });

        if (!invoice) {
            await transaction.rollback();
            return res.status(404).json({ message: 'Invoice not found' });
        }

        // Check ownership
        if (invoice.user_id !== userId && req.user?.role === 'customer') {
            await transaction.rollback();
            return res.status(403).json({ message: 'Access denied' });
        }

        // Check if already paid
        if (invoice.status === InvoiceStatus.PAID) {
            await transaction.rollback();
            return res.status(400).json({ message: 'Invoice already paid' });
        }

        // Create payment record
        const payment = await Payment.create({
            invoice_id: invoice.id,
            amount: invoice.total_amount,
            payment_method: 'credit_card', // In real app, this would come from payment gateway
            transaction_id: `TXN-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
            payment_date: new Date()
        }, { transaction });

        // Update invoice status
        invoice.status = InvoiceStatus.PAID;
        await invoice.save({ transaction });

        // Record revenue
        await Revenue.create({
            transaction_type: TransactionType.PAYMENT,
            reference_id: payment.id,
            amount: payment.amount,
            date: new Date(),
            user_id: invoice.user_id,
        }, { transaction });

        await transaction.commit();

        res.json({
            message: 'Payment successful',
            payment,
            invoice
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Error processing payment:', error);
        res.status(500).json({ message: 'Payment failed', error: error instanceof Error ? error.message : String(error) });
    }
};
