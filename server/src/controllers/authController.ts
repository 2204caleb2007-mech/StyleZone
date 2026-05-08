import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, UserRole } from '../models/User';

// Register User (Customer)
export const register = async (req: Request, res: Response) => {
    try {
        const { email, password, firstName, lastName } = req.body;
        const normalizedEmail = email.toLowerCase().trim();
        console.log('Register attempt:', { email: normalizedEmail, firstName, lastName });

        if (!normalizedEmail || !password || !firstName || !lastName) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existingUser = await User.findOne({ where: { email: normalizedEmail } });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            email: normalizedEmail,
            password: hashedPassword,
            first_name: firstName,
            last_name: lastName,
            role: UserRole.CUSTOMER
        });

        const token = jwt.sign({ id: newUser.id, role: newUser.role }, process.env.JWT_SECRET!, { expiresIn: '1h' });

        res.status(201).json({
            token,
            user: {
                id: newUser.id,
                email: newUser.email,
                role: newUser.role,
                first_name: newUser.first_name,
                last_name: newUser.last_name
            }
        });
    } catch (error) {
        console.error('Registration Error:', error);
        res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : String(error) });
    }
};

// Login User
export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const normalizedEmail = email.toLowerCase().trim();
        console.log('Login attempt:', normalizedEmail);

        const user = await User.findOne({ where: { email: normalizedEmail } });
        if (!user) {
            console.log('Login failed: User not found for email:', normalizedEmail);
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        console.log('User found:', user.email, 'Role:', user.role);
        const isMatch = await bcrypt.compare(password, user.password);
        console.log('Password match:', isMatch);

        if (!isMatch) {
            console.log('Login failed: Password mismatch for email:', email);
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '1h' });

        res.json({
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                first_name: user.first_name,
                last_name: user.last_name
            }
        });
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : String(error) });
    }
};

// Create Staff (Admin Only)
export const createStaff = async (req: Request, res: Response) => {
    try {
        const { email, password, firstName, lastName } = req.body;

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            email,
            password: hashedPassword,
            first_name: firstName,
            last_name: lastName,
            role: UserRole.STAFF
        });

        res.status(201).json({ message: 'Staff user created successfully', userId: newUser.id });
    } catch (error) {
        console.error('Create Staff Error:', error);
        res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : String(error) });
    }
};
