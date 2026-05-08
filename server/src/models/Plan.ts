import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Subscription } from './Subscription';

export enum BillingPeriod {
    DAILY = 'daily',
    WEEKLY = 'weekly',
    MONTHLY = 'monthly',
    YEARLY = 'yearly'
}

@Table({
    tableName: 'plans',
    timestamps: true,
})
export class Plan extends Model {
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
        type: DataType.ENUM(...Object.values(BillingPeriod)),
        allowNull: false,
    })
    billing_period!: BillingPeriod;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    price!: number;

    @Column({
        type: DataType.STRING,
        defaultValue: 'USD',
    })
    currency!: string;

    @Column({
        type: DataType.INTEGER,
        defaultValue: 1,
    })
    min_quantity?: number;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: true,
    })
    is_active!: boolean;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
    })
    allow_pause!: boolean;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: true,
    })
    allow_cancel!: boolean;

    @Column({
        type: DataType.INTEGER,
        defaultValue: 0,
    })
    trial_days!: number;

    @HasMany(() => Subscription)
    subscriptions!: Subscription[];
}
