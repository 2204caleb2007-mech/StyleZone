import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany, CreatedAt, UpdatedAt } from 'sequelize-typescript';
import { User } from './User';

export enum OrderStatus {
    PENDING = 'pending',
    PROCESSING = 'processing',
    SHIPPED = 'shipped',
    DELIVERED = 'delivered',
    CANCELLED = 'cancelled'
}

@Table({
    tableName: 'orders',
    timestamps: true,
})
export class Order extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true,
    })
    order_number!: string;

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    user_id!: string;

    @BelongsTo(() => User)
    user!: User;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    total_amount!: number;

    @Column({
        type: DataType.ENUM(...Object.values(OrderStatus)),
        defaultValue: OrderStatus.PENDING,
    })
    status!: OrderStatus;

    @Column(DataType.TEXT)
    shipping_address?: string;

    @Column(DataType.STRING)
    payment_method?: string;

    @HasMany(() => require('./OrderItem').OrderItem)
    items!: any[];

    @CreatedAt
    created_at!: Date;

    @UpdatedAt
    updated_at!: Date;
}
