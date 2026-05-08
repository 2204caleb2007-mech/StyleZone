import { Table, Column, Model, DataType, ForeignKey, BelongsTo, CreatedAt } from 'sequelize-typescript';
import { User } from './User';
import { Product } from './Product';
import { ProductVariant } from './ProductVariant';

@Table({
    tableName: 'cart',
    timestamps: true,
    updatedAt: false,
})
export class Cart extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    user_id!: string;

    @BelongsTo(() => User)
    user!: User;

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
        defaultValue: 1,
    })
    quantity!: number;

    @CreatedAt
    created_at!: Date;
}
