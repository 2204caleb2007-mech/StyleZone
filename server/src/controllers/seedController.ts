import { Request, Response } from 'express';
import { Product } from '../models/Product';
import { ProductVariant } from '../models/ProductVariant';
import fs from 'fs';
import path from 'path';

export const seedProducts = async (req: Request, res: Response) => {
    try {
        const filePath = path.join(__dirname, '../data/products.json');
        const productsData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

        for (const p of productsData) {
            const existing = await Product.findOne({ where: { name: p.name } });
            if (!existing) {
                await Product.create(p);
            }
        }

        res.json({ message: 'Products seeded successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error seeding products', error });
    }
};
