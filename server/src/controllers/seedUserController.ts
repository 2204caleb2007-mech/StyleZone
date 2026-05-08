import { Request, Response } from 'express';
import { User, UserRole } from '../models/User';
import bcrypt from 'bcrypt';

export const seedUsers = async (req: Request, res: Response) => {
    try {
        const hashedPassword = await bcrypt.hash('password123', 10);
        const calebPassword = await bcrypt.hash('123456789', 10);

        const users = [
            {
                email: '2204caleb2007@gmail.com',
                password: calebPassword,
                first_name: 'Caleb',
                last_name: 'Admin',
                role: UserRole.ADMIN
            },
            {
                email: 'admin@stylezone.com',
                password: hashedPassword,
                first_name: 'Admin',
                last_name: 'User',
                role: UserRole.ADMIN
            },
            {
                email: 'staff@stylezone.com',
                password: hashedPassword,
                first_name: 'Staff',
                last_name: 'Member',
                role: UserRole.STAFF
            },
            {
                email: 'customer@stylezone.com',
                password: hashedPassword,
                first_name: 'John',
                last_name: 'Doe',
                role: UserRole.CUSTOMER
            }
        ];

        for (const u of users) {
            const existing = await User.findOne({ where: { email: u.email } });
            if (!existing) {
                await User.create(u);
                console.log(`Created user: ${u.email}`);
            }
        }

        res.json({ message: 'Users seeded successfully' });
    } catch (error) {
        console.error('Error seeding users:', error);
        res.status(500).json({ message: 'Error seeding users', error: error instanceof Error ? error.message : String(error) });
    }
};
