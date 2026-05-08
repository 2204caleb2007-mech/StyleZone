import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Product } from './Product';

@Table({
    tableName: 'product_variants',
    timestamps: true,
})
export class ProductVariant extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @ForeignKey(() => Product)
    @Column(DataType.UUID)
    product_id!: string;

    @BelongsTo(() => Product)
    product!: Product;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    attribute_name!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    attribute_value!: string;

    @Column({
        type: DataType.DECIMAL(10, 2),
        defaultValue: 0,
    })
    extra_price!: number;

    @Column(DataType.STRING)
    sku?: string;
}
