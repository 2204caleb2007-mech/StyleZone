import { Sequelize } from 'sequelize-typescript';
import dotenv from 'dotenv';
import { User } from './server/src/models/User';

dotenv.config();

const sequelize = new Sequelize({
    dialect: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'password',
    database: process.env.DB_NAME || 'subscription_db',
    logging: false,
    models: [User],
});

async function checkUsers() {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected to database successfully');
        
        const users = await User.findAll({
            attributes: ['id', 'email', 'role', 'first_name', 'last_name', 'created_at'],
            order: [['created_at', 'DESC']]
        });
        
        console.log(`\n📊 Found ${users.length} registered user(s):`);
        console.log('='.repeat(50));
        
        if (users.length === 0) {
            console.log('No users found in the database.');
        } else {
            users.forEach((user, index) => {
                console.log(`\nUser ${index + 1}:`);
                console.log(`  ID: ${user.id}`);
                console.log(`  Email: ${user.email}`);
                console.log(`  Role: ${user.role}`);
                console.log(`  Name: ${user.first_name || 'N/A'} ${user.last_name || 'N/A'}`);
                console.log(`  Created: ${user.created_at}`);
            });
        }
        
        // Count by role
        const adminCount = users.filter(u => u.role === 'admin').length;
        const staffCount = users.filter(u => u.role === 'staff').length;
        const customerCount = users.filter(u => u.role === 'customer').length;
        
        console.log('\n📈 User Statistics:');
        console.log('='.repeat(30));
        console.log(`Admin users: ${adminCount}`);
        console.log(`Staff users: ${staffCount}`);
        console.log(`Customer users: ${customerCount}`);
        
    } catch (error) {
        console.error('❌ Error checking users:', error);
    } finally {
        await sequelize.close();
    }
}

checkUsers();