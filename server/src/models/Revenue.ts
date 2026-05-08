import { Table, Column, Model, DataType, ForeignKey, BelongsTo, CreatedAt } from 'sequelize-typescript';
import { User } from './User';

export enum TransactionType {
    ORDER = 'order',
    SUBSCRIPTION = 'subscription',
    PAYMENT = 'payment'
}

@Table({
    tableName: 'revenue',
    timestamps: true,
    updatedAt: false,
})
export class Revenue extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @Column({
        type: DataType.ENUM(...Object.values(TransactionType)),
        allowNull: false,
    })
    transaction_type!: TransactionType;

    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    reference_id!: string;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    amount!: number;

    @Column({
        type: DataType.DATE,
        allowNull: false,
        defaultValue: DataType.NOW,
    })
    date!: Date;

    @ForeignKey(() => User)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    user_id!: string;

    @BelongsTo(() => User)
    user!: User;

    @CreatedAt
    created_at!: Date;
}
