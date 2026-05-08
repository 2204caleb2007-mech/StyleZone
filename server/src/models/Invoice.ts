import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany } from 'sequelize-typescript';
import { Subscription } from './Subscription';
import { User } from './User';
import { Payment } from './Payment';

export enum InvoiceStatus {
    DRAFT = 'draft',
    SENT = 'sent',
    PAID = 'paid',
    OVERDUE = 'overdue',
    CANCELLED = 'cancelled'
}

@Table({
    tableName: 'invoices',
    timestamps: true,
})
export class Invoice extends Model {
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
    invoice_number!: string;

    @ForeignKey(() => Subscription)
    @Column(DataType.UUID)
    subscription_id?: string;

    @BelongsTo(() => Subscription)
    subscription?: Subscription;

    @ForeignKey(() => User)
    @Column(DataType.UUID)
    user_id!: string;

    @BelongsTo(() => User)
    user!: User;

    @Column(DataType.DATEONLY)
    issue_date!: Date;

    @Column(DataType.DATEONLY)
    due_date!: Date;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    total_amount!: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        defaultValue: 0,
    })
    tax_amount!: number;

    @Column({
        type: DataType.DECIMAL(10, 2),
        defaultValue: 0,
    })
    amount_paid!: number;

    @Column({
        type: DataType.ENUM(...Object.values(InvoiceStatus)),
        defaultValue: InvoiceStatus.DRAFT,
    })
    status!: InvoiceStatus;

    @Column(DataType.TEXT)
    pdf_url?: string;

    @HasMany(() => Payment)
    payments!: Payment[];
}
