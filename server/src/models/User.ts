import { Table, Column, Model, DataType, HasMany, CreatedAt, UpdatedAt } from 'sequelize-typescript';
import { Subscription } from './Subscription';
import { Invoice } from './Invoice';

export enum UserRole {
    ADMIN = 'admin',
    STAFF = 'staff',
    CUSTOMER = 'customer'
}

@Table({
    tableName: 'users',
    timestamps: true,
})
export class User extends Model {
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
        validate: {
            isEmail: true
        }
    })
    email!: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    password!: string;

    @Column({
        type: DataType.ENUM(...Object.values(UserRole)),
        defaultValue: UserRole.CUSTOMER,
    })
    role!: UserRole;

    @Column(DataType.STRING)
    first_name?: string;

    @Column(DataType.STRING)
    last_name?: string;

    @HasMany(() => Subscription)
    subscriptions!: Subscription[];

    @HasMany(() => Invoice)
    invoices!: Invoice[];

    @CreatedAt
    created_at!: Date;

    @UpdatedAt
    updated_at!: Date;
}
