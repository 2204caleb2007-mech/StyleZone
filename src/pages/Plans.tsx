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
import { Switch } from '@/components/ui/switch';
import { Plus, Pencil, Trash2, MoreHorizontal, CalendarRange } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import type { RecurringPlan, BillingPeriod } from '@/types';

const initialPlans: RecurringPlan[] = [];

const billingPeriodLabels: Record<BillingPeriod, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  monthly: 'Monthly',
  yearly: 'Yearly',
};

export default function Plans() {
  const [plans, setPlans] = useState<RecurringPlan[]>(initialPlans);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<RecurringPlan | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    billingPeriod: 'monthly' as BillingPeriod,
    minQuantity: '1',
    autoClose: false,
    closable: true,
    pausable: true,
    renewable: true,
  });

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      billingPeriod: 'monthly',
      minQuantity: '1',
      autoClose: false,
      closable: true,
      pausable: true,
      renewable: true,
    });
    setEditingPlan(null);
  };

  const handleOpenDialog = (plan?: RecurringPlan) => {
    if (plan) {
      setEditingPlan(plan);
      setFormData({
        name: plan.name,
        price: plan.price.toString(),
        billingPeriod: plan.billingPeriod,
        minQuantity: plan.minQuantity.toString(),
        autoClose: plan.autoClose,
        closable: plan.closable,
        pausable: plan.pausable,
        renewable: plan.renewable,
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.price) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    if (editingPlan) {
      setPlans(plans.map(p =>
        p.id === editingPlan.id
          ? { ...p, ...formData, price: parseFloat(formData.price), minQuantity: parseInt(formData.minQuantity) }
          : p
      ));
      toast({ title: 'Plan updated', description: `${formData.name} has been updated.` });
    } else {
      const newPlan: RecurringPlan = {
        id: `plan_${Date.now()}`,
        name: formData.name,
        price: parseFloat(formData.price),
        billingPeriod: formData.billingPeriod,
        minQuantity: parseInt(formData.minQuantity),
        startDate: new Date(),
        autoClose: formData.autoClose,
        closable: formData.closable,
        pausable: formData.pausable,
        renewable: formData.renewable,
        isActive: true,
        createdAt: new Date(),
      };
      setPlans([...plans, newPlan]);
      toast({ title: 'Plan created', description: `${formData.name} has been added.` });
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (plan: RecurringPlan) => {
    setPlans(plans.filter(p => p.id !== plan.id));
    toast({ title: 'Plan deleted', description: `${plan.name} has been removed.` });
  };

  const columns: Column<RecurringPlan>[] = [
    {
      key: 'name',
      header: 'Plan Name',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <CalendarRange className="h-5 w-5 text-accent" />
          </div>
          <div>
            <p className="font-medium text-foreground">{row.name}</p>
            <p className="text-sm text-muted-foreground capitalize">{row.billingPeriod} billing</p>
          </div>
        </div>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      cell: (row) => (
        <span className="font-medium">
          ${row.price.toFixed(2)}/{row.billingPeriod.charAt(0)}
        </span>
      ),
    },
    {
      key: 'minQuantity',
      header: 'Min Qty',
      cell: (row) => <span className="text-muted-foreground">{row.minQuantity}</span>,
    },
    {
      key: 'features',
      header: 'Features',
      cell: (row) => (
        <div className="flex gap-1.5">
          {row.renewable && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-success/10 text-success">
              Renewable
            </span>
          )}
          {row.pausable && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-warning/10 text-warning">
              Pausable
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'isActive',
      header: 'Status',
      cell: (row) => <StatusBadge status={row.isActive ? 'active' : 'cancelled'} />,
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
            <DropdownMenuItem onClick={() => handleOpenDialog(row)}>
              <Pencil className="h-4 w-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleDelete(row)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <Header title="Recurring Plans" description="Configure billing cycles and subscription plans" />

      <div className="flex-1 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {plans.length} plan{plans.length !== 1 ? 's' : ''}
          </span>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => handleOpenDialog()}>
                <Plus className="h-4 w-4 mr-2" />
                Add Plan
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>{editingPlan ? 'Edit Plan' : 'Add New Plan'}</DialogTitle>
                <DialogDescription>
                  {editingPlan ? 'Update the plan details.' : 'Create a new recurring plan.'}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Plan Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Pro Monthly"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price *</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="99.00"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="billingPeriod">Billing Period</Label>
                    <Select
                      value={formData.billingPeriod}
                      onValueChange={(value: BillingPeriod) => setFormData({ ...formData, billingPeriod: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(billingPeriodLabels).map(([value, label]) => (
                          <SelectItem key={value} value={value}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="minQuantity">Minimum Quantity</Label>
                  <Input
                    id="minQuantity"
                    type="number"
                    value={formData.minQuantity}
                    onChange={(e) => setFormData({ ...formData, minQuantity: e.target.value })}
                    placeholder="1"
                  />
                </div>
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="renewable">Auto-renewable</Label>
                    <Switch
                      id="renewable"
                      checked={formData.renewable}
                      onCheckedChange={(checked) => setFormData({ ...formData, renewable: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="pausable">Can be paused</Label>
                    <Switch
                      id="pausable"
                      checked={formData.pausable}
                      onCheckedChange={(checked) => setFormData({ ...formData, pausable: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="closable">Can be closed early</Label>
                    <Switch
                      id="closable"
                      checked={formData.closable}
                      onCheckedChange={(checked) => setFormData({ ...formData, closable: checked })}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={handleSave}>
                  {editingPlan ? 'Update' : 'Create'} Plan
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {plans.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <CalendarRange className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No plans configured</h3>
            <p className="text-muted-foreground text-center max-w-sm mb-4">
              Create recurring plans to define billing cycles for your subscriptions.
            </p>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => handleOpenDialog()}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Plan
            </Button>
          </div>
        ) : (
          <DataTable
            data={plans}
            columns={columns}
            searchKey="name"
            searchPlaceholder="Search plans..."
          />
        )}
      </div>
    </div>
  );
}
