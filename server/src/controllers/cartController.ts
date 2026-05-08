import { Request, Response } from 'express';
import { Cart } from '../models/Cart';
import { Product } from '../models/Product';
import { ProductVariant } from '../models/ProductVariant';

// Get user's cart
export const getCart = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;

        const cartItems = await Cart.findAll({
            where: { user_id: userId },
            include: [
                {
                    model: Product,
                    as: 'product',
                },
                {
                    model: ProductVariant,
                    as: 'variant',
                    required: false,
                },
            ],
        });

        res.json(cartItems);
    } catch (error) {
        console.error('Get cart error:', error);
        res.status(500).json({ message: 'Failed to fetch cart' });
    }
};

// Add item to cart
export const addToCart = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { product_id, variant_id, quantity } = req.body;

        // Check if product exists
        const product = await Product.findByPk(product_id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // Check if item already exists in cart
        const existingItem = await Cart.findOne({
            where: {
                user_id: userId,
                product_id,
                variant_id: variant_id || null,
            },
        });

        if (existingItem) {
            // Update quantity
            existingItem.quantity += quantity || 1;
            await existingItem.save();
            return res.json(existingItem);
        }

        // Create new cart item
        const cartItem = await Cart.create({
            user_id: userId,
            product_id,
            variant_id,
            quantity: quantity || 1,
        });

        const cartItemWithDetails = await Cart.findByPk(cartItem.id, {
            include: [
                { model: Product, as: 'product' },
                { model: ProductVariant, as: 'variant', required: false },
            ],
        });

        res.status(201).json(cartItemWithDetails);
    } catch (error) {
        console.error('Add to cart error:', error);
        res.status(500).json({ message: 'Failed to add item to cart' });
    }
};

// Update cart item quantity
export const updateCartItem = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;
        const { quantity } = req.body;

        const cartItem = await Cart.findOne({
            where: { id, user_id: userId },
        });

        if (!cartItem) {
            return res.status(404).json({ message: 'Cart item not found' });
        }

        if (quantity <= 0) {
            await cartItem.destroy();
            return res.json({ message: 'Item removed from cart' });
        }

        cartItem.quantity = quantity;
        await cartItem.save();

        const updatedItem = await Cart.findByPk(id, {
            include: [
                { model: Product, as: 'product' },
                { model: ProductVariant, as: 'variant', required: false },
            ],
        });

        res.json(updatedItem);
    } catch (error) {
        console.error('Update cart item error:', error);
        res.status(500).json({ message: 'Failed to update cart item' });
    }
};

// Remove item from cart
export const removeFromCart = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const cartItem = await Cart.findOne({
            where: { id, user_id: userId },
        });

        if (!cartItem) {
            return res.status(404).json({ message: 'Cart item not found' });
        }

        await cartItem.destroy();
        res.json({ message: 'Item removed from cart' });
    } catch (error) {
        console.error('Remove from cart error:', error);
        res.status(500).json({ message: 'Failed to remove item from cart' });
    }
};

// Clear cart
export const clearCart = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;

        await Cart.destroy({
            where: { user_id: userId },
        });

        res.json({ message: 'Cart cleared successfully' });
    } catch (error) {
        console.error('Clear cart error:', error);
        res.status(500).json({ message: 'Failed to clear cart' });
    }
};
