import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { User } from './User';
import { Plan } from './Plan';
import { SubscriptionItem } from './SubscriptionItem';
import { Invoice } from './Invoice';

export enum SubStatus {
    DRAFT = 'draft',
    QUOTATION = 'quotation',
    ACTIVE = 'active',
    PAUSED = 'paused',
    CANCELLED = 'cancelled',
    EXPIRED = 'expired'
}

@Table({
    tableName: 'subscriptions',
    timestamps: true,
})
export class Subscription extends Model {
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
    sub_number!: string;

    @ForeignKey(() => User)
    @Column(DataType.UUID)
    user_id!: string;

    @BelongsTo(() => User)
    user!: User;

    @ForeignKey(() => Plan)
    @Column(DataType.UUID)
    plan_id!: string;

    @BelongsTo(() => Plan)
    plan!: Plan;

    @Column({
        type: DataType.ENUM(...Object.values(SubStatus)),
        defaultValue: SubStatus.DRAFT,
    })
    status!: SubStatus;

    @Column(DataType.DATEONLY)
    start_date!: Date;

    @Column(DataType.DATEONLY)
    next_billing_date?: Date;

    @Column(DataType.DATEONLY)
    expiration_date?: Date;

    @Column(DataType.STRING)
    payment_terms?: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: true,
    })
    auto_renew!: boolean;

    @HasMany(() => SubscriptionItem)
    items!: SubscriptionItem[];

    @HasMany(() => Invoice)
    invoices!: Invoice[];
}
