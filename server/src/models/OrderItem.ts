import { Table, Column, Model, DataType, ForeignKey, BelongsTo, CreatedAt } from 'sequelize-typescript';
import { Order } from './Order';
import { Product } from './Product';
import { ProductVariant } from './ProductVariant';

@Table({
    tableName: 'order_items',
    timestamps: true,
    updatedAt: false,
})
export class OrderItem extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @ForeignKey(() => Order)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    order_id!: string;

    @BelongsTo(() => Order)
    order!: Order;

    @ForeignKey(() => Product)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    product_id!: string;

    @BelongsTo(() => Product)
    product!: Product;

    @ForeignKey(() => ProductVariant)
    @Column({
        type: DataType.UUID,
        allowNull: true,
    })
    variant_id?: string;

    @BelongsTo(() => ProductVariant)
    variant?: ProductVariant;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    quantity!: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    unit_price!: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    subtotal!: number;

    @CreatedAt
    created_at!: Date;
}
