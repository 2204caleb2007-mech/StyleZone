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
import { Percent, Plus, Pencil, Trash2, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import type { Discount, DiscountType } from '@/types';
import { format } from 'date-fns';

const initialDiscounts: Discount[] = [];

export default function Discounts() {
  const [discounts, setDiscounts] = useState<Discount[]>(initialDiscounts);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState<Discount | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    type: 'percentage' as DiscountType,
    value: '',
    minPurchase: '',
    startDate: '',
    endDate: '',
    usageLimit: '',
  });

  const resetForm = () => {
    setFormData({ name: '', type: 'percentage', value: '', minPurchase: '', startDate: '', endDate: '', usageLimit: '' });
    setEditingDiscount(null);
  };

  const handleOpenDialog = (discount?: Discount) => {
    if (discount) {
      setEditingDiscount(discount);
      setFormData({
        name: discount.name,
        type: discount.type,
        value: discount.value.toString(),
        minPurchase: discount.minPurchase?.toString() || '',
        startDate: format(discount.startDate, 'yyyy-MM-dd'),
        endDate: format(discount.endDate, 'yyyy-MM-dd'),
        usageLimit: discount.usageLimit?.toString() || '',
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.value || !formData.startDate || !formData.endDate) {
      toast({ title: 'Validation Error', description: 'Please fill in all required fields.', variant: 'destructive' });
      return;
    }

    const discountData = {
      name: formData.name,
      type: formData.type,
      value: parseFloat(formData.value),
      minPurchase: formData.minPurchase ? parseFloat(formData.minPurchase) : undefined,
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate),
      usageLimit: formData.usageLimit ? parseInt(formData.usageLimit) : undefined,
    };

    if (editingDiscount) {
      setDiscounts(discounts.map(d => d.id === editingDiscount.id ? { ...d, ...discountData } : d));
      toast({ title: 'Discount updated' });
    } else {
      const newDiscount: Discount = {
        id: `disc_${Date.now()}`,
        ...discountData,
        usedCount: 0,
        isActive: true,
        applicableTo: 'both',
        createdAt: new Date(),
      };
      setDiscounts([...discounts, newDiscount]);
      toast({ title: 'Discount created' });
    }
    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (discount: Discount) => {
    setDiscounts(discounts.filter(d => d.id !== discount.id));
    toast({ title: 'Discount deleted' });
  };

  const columns: Column<Discount>[] = [
    {
      key: 'name',
      header: 'Discount',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <Percent className="h-5 w-5 text-accent" />
          </div>
          <div>
            <p className="font-medium text-foreground">{row.name}</p>
            <p className="text-sm text-muted-foreground capitalize">{row.type}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'value',
      header: 'Value',
      cell: (row) => (
        <span className="font-medium text-success">
          {row.type === 'percentage' ? `${row.value}%` : `$${row.value}`}
        </span>
      ),
    },
    {
      key: 'validity',
      header: 'Valid Period',
      cell: (row) => (
        <span className="text-muted-foreground text-sm">
          {format(row.startDate, 'MMM d')} - {format(row.endDate, 'MMM d, yyyy')}
        </span>
      ),
    },
    {
      key: 'usage',
      header: 'Usage',
      cell: (row) => (
        <span className="text-muted-foreground">
          {row.usedCount}{row.usageLimit ? `/${row.usageLimit}` : ''}
        </span>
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
            <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleOpenDialog(row)}><Pencil className="h-4 w-4 mr-2" />Edit</DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleDelete(row)} className="text-destructive"><Trash2 className="h-4 w-4 mr-2" />Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <Header title="Discounts" description="Configure promotional discounts and coupons" />
      <div className="flex-1 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{discounts.length} discount{discounts.length !== 1 ? 's' : ''}</span>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => handleOpenDialog()}>
                <Plus className="h-4 w-4 mr-2" />Add Discount
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingDiscount ? 'Edit' : 'Add'} Discount</DialogTitle>
                <DialogDescription>Configure discount rules and validity.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Discount Name *</Label>
                  <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g., Summer Sale" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Type</Label>
                    <Select value={formData.type} onValueChange={(v: DiscountType) => setFormData({ ...formData, type: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="percentage">Percentage</SelectItem>
                        <SelectItem value="fixed">Fixed Amount</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Value *</Label>
                    <Input type="number" value={formData.value} onChange={(e) => setFormData({ ...formData, value: e.target.value })} placeholder={formData.type === 'percentage' ? '10' : '50'} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date *</Label>
                    <Input type="date" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date *</Label>
                    <Input type="date" value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Min Purchase</Label>
                    <Input type="number" value={formData.minPurchase} onChange={(e) => setFormData({ ...formData, minPurchase: e.target.value })} placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label>Usage Limit</Label>
                    <Input type="number" value={formData.usageLimit} onChange={(e) => setFormData({ ...formData, usageLimit: e.target.value })} placeholder="Unlimited" />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={handleSave}>{editingDiscount ? 'Update' : 'Create'}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {discounts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <Percent className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No discounts configured</h3>
            <p className="text-muted-foreground text-center max-w-sm mb-4">Create discounts to offer promotions to your customers.</p>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => handleOpenDialog()}>
              <Plus className="h-4 w-4 mr-2" />Create Discount
            </Button>
          </div>
        ) : (
          <DataTable data={discounts} columns={columns} searchKey="name" searchPlaceholder="Search discounts..." />
        )}
      </div>
    </div>
  );
}
