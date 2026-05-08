import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { DataTable, Column } from '@/components/ui/data-table';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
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
import { Plus, MoreHorizontal, FileText, Eye, PlayCircle, PauseCircle, XCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import type { Subscription, SubscriptionStatus } from '@/types';
import { format } from 'date-fns';

const initialSubscriptions: Subscription[] = [];

export default function Subscriptions() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(initialSubscriptions);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    customerName: '',
    planName: '',
    paymentTerms: '30',
  });

  const handleCreate = () => {
    if (!formData.customerName || !formData.planName) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    const now = new Date();
    const expiration = new Date(now);
    expiration.setMonth(expiration.getMonth() + 12);

    const newSubscription: Subscription = {
      id: `sub_${Date.now()}`,
      subscriptionNumber: `SUB-${String(subscriptions.length + 1).padStart(4, '0')}`,
      customerId: `cust_${Date.now()}`,
      customerName: formData.customerName,
      planId: `plan_${Date.now()}`,
      planName: formData.planName,
      startDate: now,
      expirationDate: expiration,
      paymentTerms: parseInt(formData.paymentTerms),
      status: 'draft',
      lines: [],
      totalAmount: 0,
      createdAt: now,
      updatedAt: now,
    };

    setSubscriptions([...subscriptions, newSubscription]);
    toast({ title: 'Subscription created', description: `${newSubscription.subscriptionNumber} has been created.` });
    setIsDialogOpen(false);
    setFormData({ customerName: '', planName: '', paymentTerms: '30' });
  };

  const updateStatus = (id: string, status: SubscriptionStatus) => {
    setSubscriptions(subscriptions.map(s =>
      s.id === id ? { ...s, status, updatedAt: new Date() } : s
    ));
    toast({ title: 'Status updated', description: `Subscription status changed to ${status}.` });
  };

  const columns: Column<Subscription>[] = [
    {
      key: 'subscriptionNumber',
      header: 'Subscription',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <FileText className="h-5 w-5 text-accent" />
          </div>
          <div>
            <p className="font-medium text-foreground">{row.subscriptionNumber}</p>
            <p className="text-sm text-muted-foreground">{row.customerName}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'planName',
      header: 'Plan',
      cell: (row) => <span className="text-foreground">{row.planName}</span>,
    },
    {
      key: 'startDate',
      header: 'Start Date',
      cell: (row) => <span className="text-muted-foreground">{format(row.startDate, 'MMM d, yyyy')}</span>,
    },
    {
      key: 'expirationDate',
      header: 'Expires',
      cell: (row) => <span className="text-muted-foreground">{format(row.expirationDate, 'MMM d, yyyy')}</span>,
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      cell: (row) => <span className="font-medium">${row.totalAmount.toFixed(2)}</span>,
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
            <DropdownMenuSeparator />
            {row.status === 'draft' && (
              <DropdownMenuItem onClick={() => updateStatus(row.id, 'quotation')}>
                <FileText className="h-4 w-4 mr-2" />
                Convert to Quotation
              </DropdownMenuItem>
            )}
            {row.status === 'quotation' && (
              <DropdownMenuItem onClick={() => updateStatus(row.id, 'confirmed')}>
                <PlayCircle className="h-4 w-4 mr-2" />
                Confirm
              </DropdownMenuItem>
            )}
            {row.status === 'confirmed' && (
              <DropdownMenuItem onClick={() => updateStatus(row.id, 'active')}>
                <PlayCircle className="h-4 w-4 mr-2" />
                Activate
              </DropdownMenuItem>
            )}
            {row.status === 'active' && (
              <>
                <DropdownMenuItem onClick={() => updateStatus(row.id, 'paused')}>
                  <PauseCircle className="h-4 w-4 mr-2" />
                  Pause
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => updateStatus(row.id, 'closed')}>
                  <XCircle className="h-4 w-4 mr-2" />
                  Close
                </DropdownMenuItem>
              </>
            )}
            {row.status === 'paused' && (
              <DropdownMenuItem onClick={() => updateStatus(row.id, 'active')}>
                <PlayCircle className="h-4 w-4 mr-2" />
                Resume
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => updateStatus(row.id, 'cancelled')}
              className="text-destructive focus:text-destructive"
            >
              <XCircle className="h-4 w-4 mr-2" />
              Cancel
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <Header title="Subscriptions" description="Manage customer subscriptions and billing" />

      <div className="flex-1 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {subscriptions.length} subscription{subscriptions.length !== 1 ? 's' : ''}
          </span>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => window.location.href = '/subscriptions/new'}>
              <Plus className="h-4 w-4 mr-2" />
              New Subscription
            </Button>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Subscription</DialogTitle>
                <DialogDescription>
                  Set up a new subscription for a customer.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="customerName">Customer Name *</Label>
                  <Input
                    id="customerName"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="Enter customer name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="planName">Plan *</Label>
                  <Select
                    value={formData.planName}
                    onValueChange={(value) => setFormData({ ...formData, planName: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a plan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Basic Monthly">Basic Monthly</SelectItem>
                      <SelectItem value="Pro Monthly">Pro Monthly</SelectItem>
                      <SelectItem value="Enterprise Yearly">Enterprise Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentTerms">Payment Terms (days)</Label>
                  <Input
                    id="paymentTerms"
                    type="number"
                    value={formData.paymentTerms}
                    onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
                    placeholder="30"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={handleCreate}>
                  Create Subscription
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {subscriptions.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No subscriptions yet</h3>
            <p className="text-muted-foreground text-center max-w-sm mb-4">
              Create your first subscription to start managing recurring billing for customers.
            </p>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => setIsDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Subscription
            </Button>
          </div>
        ) : (
          <DataTable
            data={subscriptions}
            columns={columns}
            searchKey="customerName"
            searchPlaceholder="Search subscriptions..."
          />
        )}
      </div>
    </div>
  );
}
