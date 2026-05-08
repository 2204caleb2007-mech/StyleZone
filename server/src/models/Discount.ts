import { Table, Column, Model, DataType } from 'sequelize-typescript';

export enum DiscountType {
    FIXED = 'fixed',
    PERCENTAGE = 'percentage'
}

@Table({
    tableName: 'discounts',
    timestamps: true,
})
export class Discount extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @Column({
        type: DataType.STRING,
        unique: true,
        allowNull: false,
    })
    code!: string;

    @Column({
        type: DataType.ENUM(...Object.values(DiscountType)),
        allowNull: false,
    })
    discount_type!: DiscountType;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    value!: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        defaultValue: 0,
    })
    min_purchase_amount?: number;

    @Column(DataType.DATE)
    start_date?: Date;

    @Column(DataType.DATE)
    end_date?: Date;

    @Column(DataType.INTEGER)
    usage_limit?: number;

    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
    })
    used_count!: number;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: true,
    })
    is_active!: boolean;
}
