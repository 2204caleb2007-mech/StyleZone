import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Invoice } from './Invoice';

@Table({
    tableName: 'payments',
    timestamps: true,
})
export class Payment extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    id!: string;

    @ForeignKey(() => Invoice)
    @Column(DataType.UUID)
    invoice_id!: string;

    @BelongsTo(() => Invoice)
    invoice!: Invoice;

    @Column({
        type: DataType.DECIMAL(10, 2),
        allowNull: false,
    })
    amount!: number;

    @Column(DataType.STRING)
    payment_method?: string;

    @Column(DataType.STRING)
    transaction_id?: string;

    @Column({
        type: DataType.DATE,
        defaultValue: DataType.NOW,
    })
    payment_date!: Date;

    @Column({
        type: DataType.STRING,
        defaultValue: 'pending',
    })
    status!: string;
}
