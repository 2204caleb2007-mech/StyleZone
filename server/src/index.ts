import app from './app';
import sequelize from './config/db';
import dotenv from 'dotenv';
import { startBillingCron } from './cron/billingCron';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected...');

        // Sync models - creating tables if not exists
        await sequelize.sync({ alter: true });
        console.log('Models synced...');

        // Start Cron Jobs
        startBillingCron();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

startServer();
