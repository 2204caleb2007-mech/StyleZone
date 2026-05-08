import { Request, Response } from 'express';
import { Product } from '../models/Product';
import { ProductVariant } from '../models/ProductVariant';
import { UserRole } from '../models/User';
import { authenticate, authorize } from '../middleware/authMiddleware';

export const getAllProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({ include: [ProductVariant] });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error });
    }
};

export const getProductById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id, { include: [ProductVariant] });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching product', error });
    }
};

export const createProduct = async (req: Request, res: Response) => {
    try {
        const { name, description, product_type, sales_price, cost_price, is_recurring, image_url, variants } = req.body;

        const newProduct = await Product.create({
            name,
            description,
            product_type,
            sales_price,
            cost_price,
            is_recurring,
            image_url,
        });

        if (variants && variants.length > 0) {
            await Promise.all(variants.map(async (variant: any) => {
                await ProductVariant.create({
                    product_id: newProduct.id,
                    attribute_name: variant.attribute_name,
                    attribute_value: variant.attribute_value,
                    extra_price: variant.extra_price,
                    sku: variant.sku,
                });
            }));
        }

        const product = await Product.findByPk(newProduct.id, { include: [ProductVariant] });
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, description, sales_price, cost_price, is_recurring, image_url } = req.body;

        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        await product.update({
            name,
            description,
            sales_price,
            cost_price,
            is_recurring,
            image_url
        });

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Error updating product', error });
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        await product.destroy();
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error });
    }
};
