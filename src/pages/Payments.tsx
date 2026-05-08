import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { DataTable, Column } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CreditCard, Plus, MoreHorizontal, Eye } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import type { Payment, PaymentMethod } from '@/types';
import { format } from 'date-fns';

import { useEffect } from 'react';

const initialPayments: Payment[] = [];

const paymentMethodLabels: Record<PaymentMethod, string> = {
  credit_card: 'Credit Card',
  bank_transfer: 'Bank Transfer',
  paypal: 'PayPal',
  stripe: 'Stripe',
  cash: 'Cash',
  other: 'Other',
};

export default function Payments() {
  const [payments, setPayments] = useState<Payment[]>(initialPayments);

  useEffect(() => {
    const savedPayments = JSON.parse(localStorage.getItem('stylezone_payments') || '[]');
    if (savedPayments.length > 0) {
      // Convert string dates back to Date objects if needed, or handle in render
      const parsed = savedPayments.map((p: any) => ({
        ...p,
        paymentDate: new Date(p.paymentDate),
        createdAt: new Date(p.paymentDate) // Use same date for creation
      }));
      setPayments(prev => [...parsed, ...prev]);
    }
  }, []);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    invoiceNumber: '',
    customerName: '',
    amount: '',
    method: 'credit_card' as PaymentMethod,
    reference: '',
  });

  const handleCreate = () => {
    if (!formData.invoiceNumber || !formData.amount) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    const newPayment: Payment = {
      id: `pay_${Date.now()}`,
      invoiceId: `inv_${Date.now()}`,
      invoiceNumber: formData.invoiceNumber,
      customerId: `cust_${Date.now()}`,
      customerName: formData.customerName,
      amount: parseFloat(formData.amount),
      method: formData.method,
      paymentDate: new Date(),
      reference: formData.reference,
      createdAt: new Date(),
    };

    setPayments([...payments, newPayment]);
    toast({ title: 'Payment recorded', description: `Payment of $${formData.amount} has been recorded.` });
    setIsDialogOpen(false);
    setFormData({ invoiceNumber: '', customerName: '', amount: '', method: 'credit_card', reference: '' });
  };

  const columns: Column<Payment>[] = [
    {
      key: 'invoiceNumber',
      header: 'Payment',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
            <CreditCard className="h-5 w-5 text-success" />
          </div>
          <div>
            <p className="font-medium text-foreground">{row.invoiceNumber}</p>
            <p className="text-sm text-muted-foreground">{row.customerName}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      cell: (row) => <span className="font-medium text-success">${row.amount.toFixed(2)}</span>,
    },
    {
      key: 'method',
      header: 'Method',
      cell: (row) => (
        <span className="text-foreground">{paymentMethodLabels[row.method]}</span>
      ),
    },
    {
      key: 'paymentDate',
      header: 'Date',
      cell: (row) => <span className="text-muted-foreground">{format(row.paymentDate, 'MMM d, yyyy')}</span>,
    },
    {
      key: 'reference',
      header: 'Reference',
      cell: (row) => <span className="text-muted-foreground font-mono text-sm">{row.reference || '-'}</span>,
    },
    {
      key: 'actions',
      header: '',
      className: 'w-12',
      cell: (row) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Eye className="h-4 w-4 mr-2" />
              View Details
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <Header title="Payments" description="Track and record payment transactions" />

      <div className="flex-1 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {payments.length} payment{payments.length !== 1 ? 's' : ''}
          </span>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Plus className="h-4 w-4 mr-2" />
                Record Payment
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Record Payment</DialogTitle>
                <DialogDescription>
                  Record a payment received for an invoice.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="invoiceNumber">Invoice Number *</Label>
                  <Input
                    id="invoiceNumber"
                    value={formData.invoiceNumber}
                    onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                    placeholder="INV-0001"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerName">Customer Name</Label>
                  <Input
                    id="customerName"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="Customer name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount *</Label>
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="method">Payment Method</Label>
                    <Select
                      value={formData.method}
                      onValueChange={(value: PaymentMethod) => setFormData({ ...formData, method: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(paymentMethodLabels).map(([value, label]) => (
                          <SelectItem key={value} value={value}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reference">Reference / Transaction ID</Label>
                  <Input
                    id="reference"
                    value={formData.reference}
                    onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                    placeholder="Optional reference"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={handleCreate}>
                  Record Payment
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {payments.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <CreditCard className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No payments recorded</h3>
            <p className="text-muted-foreground text-center max-w-sm mb-4">
              Start recording payments when you receive them from customers.
            </p>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => setIsDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Record First Payment
            </Button>
          </div>
        ) : (
          <DataTable
            data={payments}
            columns={columns}
            searchKey="customerName"
            searchPlaceholder="Search payments..."
          />
        )}
      </div>
    </div>
  );
}
