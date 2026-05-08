import { Request, Response } from 'express';
import { Revenue, TransactionType } from '../models/Revenue';
import { User } from '../models/User';
import { Op } from 'sequelize';
import sequelize from '../config/db';

// Get revenue statistics
export const getRevenueStats = async (req: Request, res: Response) => {
    try {
        // Total revenue
        const totalRevenue = await Revenue.sum('amount');

        // Revenue this month
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);

        const monthlyRevenue = await Revenue.sum('amount', {
            where: {
                date: {
                    [Op.gte]: startOfMonth,
                },
            },
        });

        // Revenue this week
        const startOfWeek = new Date();
        startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
        startOfWeek.setHours(0, 0, 0, 0);

        const weeklyRevenue = await Revenue.sum('amount', {
            where: {
                date: {
                    [Op.gte]: startOfWeek,
                },
            },
        });

        // Revenue today
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const dailyRevenue = await Revenue.sum('amount', {
            where: {
                date: {
                    [Op.gte]: startOfDay,
                },
            },
        });

        // Revenue by type
        const revenueByType = await Revenue.findAll({
            attributes: [
                'transaction_type',
                [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
                [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
            ],
            group: ['transaction_type'],
        });

        res.json({
            total: totalRevenue || 0,
            monthly: monthlyRevenue || 0,
            weekly: weeklyRevenue || 0,
            daily: dailyRevenue || 0,
            byType: revenueByType,
        });
    } catch (error) {
        console.error('Get revenue stats error:', error);
        res.status(500).json({ message: 'Failed to fetch revenue statistics' });
    }
};

// Get revenue by date range
export const getRevenueByDateRange = async (req: Request, res: Response) => {
    try {
        const { start_date, end_date } = req.query;

        const whereClause: any = {};
        if (start_date) {
            whereClause.date = {
                ...whereClause.date,
                [Op.gte]: new Date(start_date as string),
            };
        }
        if (end_date) {
            whereClause.date = {
                ...whereClause.date,
                [Op.lte]: new Date(end_date as string),
            };
        }

        const revenues = await Revenue.findAll({
            where: whereClause,
            include: [
                {
                    model: User,
                    as: 'user',
                    attributes: ['id', 'email', 'first_name', 'last_name'],
                },
            ],
            order: [['date', 'DESC']],
        });

        const total = await Revenue.sum('amount', { where: whereClause });

        res.json({
            revenues,
            total: total || 0,
        });
    } catch (error) {
        console.error('Get revenue by date range error:', error);
        res.status(500).json({ message: 'Failed to fetch revenue data' });
    }
};

// Get revenue breakdown (detailed analytics)
export const getRevenueBreakdown = async (req: Request, res: Response) => {
    try {
        const { period = 'month' } = req.query;

        let dateFormat: string;
        let groupBy: string;

        switch (period) {
            case 'day':
                dateFormat = '%Y-%m-%d';
                groupBy = 'DATE(date)';
                break;
            case 'week':
                dateFormat = '%Y-%W';
                groupBy = 'YEARWEEK(date)';
                break;
            case 'year':
                dateFormat = '%Y';
                groupBy = 'YEAR(date)';
                break;
            case 'month':
            default:
                dateFormat = '%Y-%m';
                groupBy = 'DATE_FORMAT(date, "%Y-%m")';
                break;
        }

        const breakdown = await Revenue.findAll({
            attributes: [
                [sequelize.fn('DATE', sequelize.col('date')), 'period'],
                'transaction_type',
                [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
                [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
            ],
            group: [sequelize.fn('DATE', sequelize.col('date')), 'transaction_type'],
            order: [[sequelize.fn('DATE', sequelize.col('date')), 'DESC']],
        });

        res.json(breakdown);
    } catch (error) {
        console.error('Get revenue breakdown error:', error);
        res.status(500).json({ message: 'Failed to fetch revenue breakdown' });
    }
};

// Record revenue (internal use - called from other controllers)
export const recordRevenue = async (
    transaction_type: TransactionType,
    reference_id: string,
    amount: number,
    user_id: string,
    transaction?: any
) => {
    try {
        await Revenue.create({
            transaction_type,
            reference_id,
            amount,
            date: new Date(),
            user_id,
        }, transaction ? { transaction } : {});
    } catch (error) {
        console.error('Record revenue error:', error);
        throw error;
    }
};
