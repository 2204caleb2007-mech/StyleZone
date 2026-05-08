import cron from 'node-cron';
import { Subscription, SubStatus } from '../models/Subscription';
import { Invoice, InvoiceStatus } from '../models/Invoice';
import { Revenue, TransactionType } from '../models/Revenue';
import { Op } from 'sequelize';

/**
 * Runs daily at midnight to check for expiring subscriptions.
 * 1. Checks active subscriptions due for renewal today.
 * 2. Generates new Invoice.
 * 3. Records revenue for the subscription.
 * 4. Updates next_billing_date based on plan.
 * 5. If auto-renew is false, marks as EXPIRED.
 */
export const startBillingCron = () => {
    cron.schedule('0 0 * * *', async () => {
        console.log('Running daily billing cron job...');
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        try {
            // Find subscriptions due for billing today or earlier (that are active)
            const dueSubscriptions = await Subscription.findAll({
                where: {
                    status: SubStatus.ACTIVE,
                    next_billing_date: {
                        [Op.lte]: today
                    }
                },
                include: ['items', 'plan', 'user']
            });

            console.log(`Found ${dueSubscriptions.length} subscriptions due for renewal.`);

            for (const sub of dueSubscriptions) {
                if (!sub.auto_renew) {
                    // Check if expiration date matches
                    if (sub.expiration_date && new Date(sub.expiration_date) <= today) {
                        sub.status = SubStatus.EXPIRED;
                        await sub.save();
                        console.log(`Subscription ${sub.sub_number} expired.`);
                    }
                    continue;
                }

                // Generate Invoice
                let totalAmount = 0;
                const lineItems = sub.items || [];
                totalAmount = lineItems.reduce((acc: number, item: any) => acc + Number(item.total_amount), 0);

                const invoice = await Invoice.create({
                    invoice_number: `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                    subscription_id: sub.id,
                    user_id: sub.user_id,
                    issue_date: today,
                    due_date: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000), // Due in 7 days
                    total_amount: totalAmount,
                    status: InvoiceStatus.SENT
                });

                console.log(`Generated Invoice ${invoice.invoice_number} for Subscription ${sub.sub_number}`);

                // Record revenue for subscription
                await Revenue.create({
                    transaction_type: TransactionType.SUBSCRIPTION,
                    reference_id: sub.id,
                    amount: totalAmount,
                    date: today,
                    user_id: sub.user_id,
                });

                console.log(`Recorded revenue of ${totalAmount} for Subscription ${sub.sub_number}`);

                // Update Next Billing Date
                const currentBilling = new Date(sub.next_billing_date || today);
                let nextBilling = new Date(currentBilling);

                if (sub.plan?.billing_period === 'monthly') {
                    nextBilling.setMonth(nextBilling.getMonth() + 1);
                } else if (sub.plan?.billing_period === 'yearly') {
                    nextBilling.setFullYear(nextBilling.getFullYear() + 1);
                } else if (sub.plan?.billing_period === 'weekly') {
                    nextBilling.setDate(nextBilling.getDate() + 7);
                } else {
                    nextBilling.setDate(nextBilling.getDate() + 30);
                }

                sub.next_billing_date = nextBilling;
                await sub.save();
            }

        } catch (error) {
            console.error('Error in billing cron:', error);
        }
    });

    console.log('Billing Cron Job scheduled.');
};
