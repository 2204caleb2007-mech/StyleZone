import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { ProductVariant } from './ProductVariant';

export enum ProductType {
    SERVICE = 'service',
    PHYSICAL = 'physical',
    DIGITAL = 'digital'
}

@Table({
    tableName: 'products',
    timestamps: true,
})
export class Product extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    name!: string;

    @Column(DataType.TEXT)
    description?: string;

    @Column({
        type: DataType.ENUM(...Object.values(ProductType)),
        allowNull: false,
    })
    product_type!: ProductType;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    sales_price!: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    cost_price!: number;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: true,
    })
    is_recurring!: boolean;

    @Column(DataType.TEXT)
    image_url?: string;

    @HasMany(() => ProductVariant)
    variants!: ProductVariant[];
}
