// User & Auth Types
export type UserRole = 'admin' | 'staff' | 'customer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  lastLogin?: Date;
}

// Product Types
export interface ProductVariant {
  id: string;
  attribute: string;
  value: string;
  extraPrice: number;
}

export interface Product {
  id: string;
  name: string;
  type: string;
  salesPrice: number;
  costPrice: number;
  description?: string;
  variants: ProductVariant[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Plan Types
export type BillingPeriod = 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface RecurringPlan {
  id: string;
  name: string;
  price: number;
  billingPeriod: BillingPeriod;
  minQuantity: number;
  startDate: Date;
  endDate?: Date;
  autoClose: boolean;
  closable: boolean;
  pausable: boolean;
  renewable: boolean;
  isActive: boolean;
  createdAt: Date;
}

// Subscription Types
export type SubscriptionStatus = 'draft' | 'quotation' | 'confirmed' | 'active' | 'paused' | 'closed' | 'cancelled';

export interface SubscriptionLine {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  discountAmount: number;
  amount: number;
}

export interface Subscription {
  id: string;
  subscriptionNumber: string;
  customerId: string;
  customerName: string;
  planId: string;
  planName: string;
  startDate: Date;
  expirationDate: Date;
  paymentTerms: number;
  status: SubscriptionStatus;
  lines: SubscriptionLine[];
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
}

// Invoice Types
export type InvoiceStatus = 'draft' | 'confirmed' | 'sent' | 'paid' | 'cancelled';

export interface Invoice {
  id: string;
  invoiceNumber: string;
  subscriptionId: string;
  customerId: string;
  customerName: string;
  issueDate: Date;
  dueDate: Date;
  lines: SubscriptionLine[];
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  paidAmount: number;
  status: InvoiceStatus;
  createdAt: Date;
}

// Payment Types
export type PaymentMethod = 'credit_card' | 'bank_transfer' | 'paypal' | 'stripe' | 'cash' | 'other';

export interface Payment {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  amount: number;
  method: PaymentMethod;
  paymentDate: Date;
  reference?: string;
  createdAt: Date;
}

// Discount Types
export type DiscountType = 'fixed' | 'percentage';

export interface Discount {
  id: string;
  name: string;
  type: DiscountType;
  value: number;
  minPurchase?: number;
  minQuantity?: number;
  startDate: Date;
  endDate: Date;
  usageLimit?: number;
  usedCount: number;
  isActive: boolean;
  applicableTo: 'products' | 'subscriptions' | 'both';
  createdAt: Date;
}

// Tax Types
export interface Tax {
  id: string;
  name: string;
  type: string;
  rate: number;
  isDefault: boolean;
  isActive: boolean;
  createdAt: Date;
}

// Dashboard Metrics
export interface DashboardMetrics {
  activeSubscriptions: number;
  totalRevenue: number;
  overdueInvoices: number;
  recentPayments: number;
  revenueGrowth: number;
  subscriptionGrowth: number;
  averageSubscriptionValue: number;
  churnRate: number;
}

// Quotation Template
export interface QuotationTemplate {
  id: string;
  name: string;
  validityDays: number;
  recurringPlanId: string;
  productLines: SubscriptionLine[];
  createdAt: Date;
}
