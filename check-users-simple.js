const { Client } = require('pg');
require('dotenv').config({ path: './server/.env' });

const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'password',
    database: process.env.DB_NAME || 'subscription_db',
    port: 5432,
});

async function checkUsers() {
    try {
        await client.connect();
        console.log('✅ Connected to database successfully');
        
        // Check if users table exists
        const tableCheck = await client.query(`
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_schema = 'public' 
                AND table_name = 'users'
            )
        `);
        
        if (!tableCheck.rows[0].exists) {
            console.log('❌ Users table does not exist in the database.');
            console.log('The database may not be initialized yet.');
            return;
        }
        
        const result = await client.query(`
            SELECT id, email, role, first_name, last_name, created_at 
            FROM users 
            ORDER BY created_at DESC
        `);
        
        console.log(`\n📊 Found ${result.rows.length} registered user(s):`);
        console.log('='.repeat(50));
        
        if (result.rows.length === 0) {
            console.log('No users found in the database.');
        } else {
            result.rows.forEach((user, index) => {
                console.log(`\nUser ${index + 1}:`);
                console.log(`  ID: ${user.id}`);
                console.log(`  Email: ${user.email}`);
                console.log(`  Role: ${user.role}`);
                console.log(`  Name: ${user.first_name || 'N/A'} ${user.last_name || 'N/A'}`);
                console.log(`  Created: ${user.created_at}`);
            });
        }
        
        // Count by role
        const adminCount = result.rows.filter(u => u.role === 'admin').length;
        const staffCount = result.rows.filter(u => u.role === 'staff').length;
        const customerCount = result.rows.filter(u => u.role === 'customer').length;
        
        console.log('\n📈 User Statistics:');
        console.log('='.repeat(30));
        console.log(`Admin users: ${adminCount}`);
        console.log(`Staff users: ${staffCount}`);
        console.log(`Customer users: ${customerCount}`);
        
    } catch (error) {
        console.error('❌ Error checking users:', error.message);
        console.error('Full error:', error);
    } finally {
        await client.end();
    }
}

checkUsers();