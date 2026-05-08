import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Subscription } from './Subscription';
import { Product } from './Product';
import { ProductVariant } from './ProductVariant';

@Table({
    tableName: 'subscription_items',
    timestamps: true,
})
export class SubscriptionItem extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @ForeignKey(() => Subscription)
    @Column(DataType.UUID)
    subscription_id!: string;

    @BelongsTo(() => Subscription)
    subscription!: Subscription;

    @ForeignKey(() => Product)
    @Column(DataType.UUID)
    product_id!: string;

    @BelongsTo(() => Product)
    product!: Product;

    @ForeignKey(() => ProductVariant)
    @Column(DataType.UUID)
    variant_id?: string;

    @BelongsTo(() => ProductVariant)
    variant?: ProductVariant;

    @Column({
        type: DataType.INTEGER,
        defaultValue: 1,
    })
    quantity!: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    unit_price!: number;

    @Column({
        type: DataType.DECIMAL(5, 2),
        defaultValue: 0,
    })
    tax_rate!: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        defaultValue: 0,
    })
    discount_amount!: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    total_amount!: number; // (qty * unit_price) + (tax) - (discount)
}
