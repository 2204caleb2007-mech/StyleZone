import { Request, Response } from 'express';
import { Subscription, SubStatus } from '../models/Subscription';
import { SubscriptionItem } from '../models/SubscriptionItem';
import { Product } from '../models/Product';
import { User } from '../models/User';
import { Plan } from '../models/Plan';
import { ProductVariant } from '../models/ProductVariant';
import { Op } from 'sequelize';
import sequelize from '../config/db';

interface AuthRequest extends Request {
    user?: {
        id: string;
        role: string;
    };
}

export const createSubscription = async (req: AuthRequest, res: Response) => {
    const transaction = await sequelize.transaction();
    try {
        const { plan_id, start_date, items } = req.body;
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const plan = await Plan.findByPk(plan_id);
        if (!plan) {
            await transaction.rollback();
            return res.status(404).json({ message: 'Plan not found' });
        }

        // Generate Subscription Number (stub)
        const subNumber = `SUB-${Date.now()}`;

        const newSubscription = await Subscription.create({
            sub_number: subNumber,
            user_id: userId,
            plan_id,
            start_date: start_date || new Date(),
            status: SubStatus.DRAFT,
            auto_renew: true
        }, { transaction });

        let totalAmount = 0;

        if (items && items.length > 0) {
            for (const item of items) {
                const product = await Product.findByPk(item.product_id);
                if (!product) continue;

                let unitPrice = product.sales_price;
                let variantId = item.variant_id;

                if (variantId) {
                    const variant = await ProductVariant.findByPk(variantId);
                    if (variant) {
                        unitPrice = Number(unitPrice) + Number(variant.extra_price);
                    }
                }

                const quantity = item.quantity || 1;
                const lineTotal = unitPrice * quantity; // Simplified tax/discount logic

                await SubscriptionItem.create({
                    subscription_id: newSubscription.id,
                    product_id: item.product_id,
                    variant_id: variantId,
                    quantity,
                    unit_price: unitPrice,
                    total_amount: lineTotal
                }, { transaction });

                totalAmount += lineTotal;
            }
        }

        await transaction.commit();

        const subscription = await Subscription.findByPk(newSubscription.id, {
            include: [SubscriptionItem, Plan]
        });

        res.status(201).json(subscription);
    } catch (error) {
        await transaction.rollback();
        res.status(500).json({ message: 'Error creating subscription', error });
    }
};

export const getMySubscriptions = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;
        const subscriptions = await Subscription.findAll({
            where: { user_id: userId },
            include: [Plan, SubscriptionItem]
        });
        res.json(subscriptions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching subscriptions', error });
    }
};

export const getAllSubscriptions = async (req: Request, res: Response) => {
    try {
        const subscriptions = await Subscription.findAll({
            include: [User, Plan, SubscriptionItem]
        });
        res.json(subscriptions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching subscriptions', error });
    }
};
