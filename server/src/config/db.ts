import { Sequelize } from 'sequelize-typescript';
import dotenv from 'dotenv';
import path from 'path';
import { User } from '../models/User';
import { Product } from '../models/Product';
import { ProductVariant } from '../models/ProductVariant';
import { Plan } from '../models/Plan';
import { Subscription } from '../models/Subscription';
import { SubscriptionItem } from '../models/SubscriptionItem';
import { Invoice } from '../models/Invoice';
import { Payment } from '../models/Payment';
import { Discount } from '../models/Discount';
import { Order } from '../models/Order';
import { OrderItem } from '../models/OrderItem';
import { Cart } from '../models/Cart';
import { Revenue } from '../models/Revenue';

dotenv.config();

// SQLite configuration - no external database needed!
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../database.sqlite'),
    logging: false,
    models: [User, Product, ProductVariant, Plan, Subscription, SubscriptionItem, Invoice, Payment, Discount, Order, OrderItem, Cart, Revenue],
});

export default sequelize;
