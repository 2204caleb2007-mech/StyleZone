import { Request, Response } from 'express';
import { Order, OrderStatus } from '../models/Order';
import { Cart } from '../models/Cart';
import { Product } from '../models/Product';
import { ProductVariant } from '../models/ProductVariant';
import { Revenue, TransactionType } from '../models/Revenue';
import sequelize from '../config/db';

// Generate unique order number
const generateOrderNumber = () => {
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `ORD-${timestamp}-${random}`;
};

// Create order from cart
export const createOrder = async (req: Request, res: Response) => {
    const transaction = await sequelize.transaction();

    try {
        const userId = (req as any).user.id;
        const { shipping_address, payment_method } = req.body;

        // Get cart items
        const cartItems = await Cart.findAll({
            where: { user_id: userId },
            include: [
                { model: Product, as: 'product' },
                { model: ProductVariant, as: 'variant', required: false },
            ],
        });

        if (cartItems.length === 0) {
            await transaction.rollback();
            return res.status(400).json({ message: 'Cart is empty' });
        }

        // Calculate total
        let totalAmount = 0;
        const orderItems = [];

        for (const item of cartItems) {
            const product = item.product as any;
            const variant = item.variant as any;
            const unitPrice = variant?.price || product.sales_price;
            const subtotal = unitPrice * item.quantity;
            totalAmount += subtotal;

            orderItems.push({
                product_id: item.product_id,
                variant_id: item.variant_id,
                quantity: item.quantity,
                unit_price: unitPrice,
                subtotal,
            });
        }

        // Create order
        const order = await Order.create({
            order_number: generateOrderNumber(),
            user_id: userId,
            total_amount: totalAmount,
            status: OrderStatus.PENDING,
            shipping_address,
            payment_method,
        }, { transaction });

        // Create order items
        const OrderItem = require('../models/OrderItem').OrderItem;
        for (const item of orderItems) {
            await OrderItem.create({
                order_id: order.id,
                ...item,
            }, { transaction });
        }

        // Record revenue
        await Revenue.create({
            transaction_type: TransactionType.ORDER,
            reference_id: order.id,
            amount: totalAmount,
            date: new Date(),
            user_id: userId,
        }, { transaction });

        // Clear cart
        await Cart.destroy({
            where: { user_id: userId },
            transaction,
        });

        await transaction.commit();

        // Fetch complete order with items
        const completeOrder = await Order.findByPk(order.id, {
            include: [
                {
                    model: OrderItem,
                    as: 'items',
                    include: [
                        { model: Product, as: 'product' },
                        { model: ProductVariant, as: 'variant', required: false },
                    ],
                },
            ],
        });

        res.status(201).json(completeOrder);
    } catch (error) {
        await transaction.rollback();
        console.error('Create order error:', error);
        res.status(500).json({ message: 'Failed to create order' });
    }
};

// Get user's orders
export const getUserOrders = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const OrderItem = require('../models/OrderItem').OrderItem;

        const orders = await Order.findAll({
            where: { user_id: userId },
            include: [
                {
                    model: OrderItem,
                    as: 'items',
                    include: [
                        { model: Product, as: 'product' },
                        { model: ProductVariant, as: 'variant', required: false },
                    ],
                },
            ],
            order: [['created_at', 'DESC']],
        });

        res.json(orders);
    } catch (error) {
        console.error('Get user orders error:', error);
        res.status(500).json({ message: 'Failed to fetch orders' });
    }
};

// Get order by ID
export const getOrderById = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;
        const OrderItem = require('../models/OrderItem').OrderItem;

        const order = await Order.findOne({
            where: { id, user_id: userId },
            include: [
                {
                    model: OrderItem,
                    as: 'items',
                    include: [
                        { model: Product, as: 'product' },
                        { model: ProductVariant, as: 'variant', required: false },
                    ],
                },
            ],
        });

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (error) {
        console.error('Get order error:', error);
        res.status(500).json({ message: 'Failed to fetch order' });
    }
};

// Get all orders (admin only)
export const getAllOrders = async (req: Request, res: Response) => {
    try {
        const OrderItem = require('../models/OrderItem').OrderItem;
        const User = require('../models/User').User;

        const orders = await Order.findAll({
            include: [
                {
                    model: OrderItem,
                    as: 'items',
                    include: [
                        { model: Product, as: 'product' },
                        { model: ProductVariant, as: 'variant', required: false },
                    ],
                },
                {
                    model: User,
                    as: 'user',
                    attributes: ['id', 'email', 'first_name', 'last_name'],
                },
            ],
            order: [['created_at', 'DESC']],
        });

        res.json(orders);
    } catch (error) {
        console.error('Get all orders error:', error);
        res.status(500).json({ message: 'Failed to fetch orders' });
    }
};

// Update order status (admin only)
export const updateOrderStatus = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const order = await Order.findByPk(id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        order.status = status;
        await order.save();

        res.json(order);
    } catch (error) {
        console.error('Update order status error:', error);
        res.status(500).json({ message: 'Failed to update order status' });
    }
};
