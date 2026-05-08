import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { DataTable, Column } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { Receipt, Plus, MoreHorizontal, Send, Printer, Eye, CheckCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import type { Invoice, InvoiceStatus } from '@/types';
import { format } from 'date-fns';

const initialInvoices: Invoice[] = [];

export default function Invoices() {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const { toast } = useToast();

  const updateStatus = (id: string, status: InvoiceStatus) => {
    setInvoices(invoices.map(inv =>
      inv.id === id ? { ...inv, status } : inv
    ));
    toast({ title: 'Invoice updated', description: `Invoice status changed to ${status}.` });
  };

  const columns: Column<Invoice>[] = [
    {
      key: 'invoiceNumber',
      header: 'Invoice',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <Receipt className="h-5 w-5 text-accent" />
          </div>
          <div>
            <p className="font-medium text-foreground">{row.invoiceNumber}</p>
            <p className="text-sm text-muted-foreground">{row.customerName}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'issueDate',
      header: 'Issue Date',
      cell: (row) => <span className="text-muted-foreground">{format(row.issueDate, 'MMM d, yyyy')}</span>,
    },
    {
      key: 'dueDate',
      header: 'Due Date',
      cell: (row) => <span className="text-muted-foreground">{format(row.dueDate, 'MMM d, yyyy')}</span>,
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      cell: (row) => <span className="font-medium">₹{row.totalAmount.toLocaleString()}</span>,
    },
    {
      key: 'paidAmount',
      header: 'Paid',
      cell: (row) => (
        <span className={row.paidAmount >= row.totalAmount ? 'text-success font-medium' : 'text-muted-foreground'}>
          ₹{row.paidAmount.toLocaleString()}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      cell: (row) => <StatusBadge status={row.status} />,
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
            <DropdownMenuItem>
              <Printer className="h-4 w-4 mr-2" />
              Print
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {row.status === 'draft' && (
              <DropdownMenuItem onClick={() => updateStatus(row.id, 'confirmed')}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Confirm
              </DropdownMenuItem>
            )}
            {row.status === 'confirmed' && (
              <DropdownMenuItem onClick={() => updateStatus(row.id, 'sent')}>
                <Send className="h-4 w-4 mr-2" />
                Send to Customer
              </DropdownMenuItem>
            )}
            {(row.status === 'sent' || row.status === 'confirmed') && (
              <DropdownMenuItem onClick={() => updateStatus(row.id, 'paid')}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark as Paid
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <Header title="Invoices" description="View and manage customer invoices" />

      <div className="flex-1 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {invoices.length} invoice{invoices.length !== 1 ? 's' : ''}
          </span>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Plus className="h-4 w-4 mr-2" />
            Create Invoice
          </Button>
        </div>

        {invoices.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <Receipt className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No invoices yet</h3>
            <p className="text-muted-foreground text-center max-w-sm mb-4">
              Invoices will be automatically generated from active subscriptions, or you can create them manually.
            </p>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Plus className="h-4 w-4 mr-2" />
              Create Manual Invoice
            </Button>
          </div>
        ) : (
          <DataTable
            data={invoices}
            columns={columns}
            searchKey="customerName"
            searchPlaceholder="Search invoices..."
          />
        )}
      </div>
    </div>
  );
}
