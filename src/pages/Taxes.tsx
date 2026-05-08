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
import { Switch } from '@/components/ui/switch';
import { Calculator, Plus, Pencil, Trash2, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import type { Tax } from '@/types';

const initialTaxes: Tax[] = [];

export default function Taxes() {
  const [taxes, setTaxes] = useState<Tax[]>(initialTaxes);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTax, setEditingTax] = useState<Tax | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    type: '',
    rate: '',
    isDefault: false,
  });

  const resetForm = () => {
    setFormData({ name: '', type: '', rate: '', isDefault: false });
    setEditingTax(null);
  };

  const handleOpenDialog = (tax?: Tax) => {
    if (tax) {
      setEditingTax(tax);
      setFormData({
        name: tax.name,
        type: tax.type,
        rate: tax.rate.toString(),
        isDefault: tax.isDefault,
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.type || !formData.rate) {
      toast({ title: 'Validation Error', description: 'Please fill in all required fields.', variant: 'destructive' });
      return;
    }

    if (editingTax) {
      setTaxes(taxes.map(t =>
        t.id === editingTax.id
          ? { ...t, name: formData.name, type: formData.type, rate: parseFloat(formData.rate), isDefault: formData.isDefault }
          : formData.isDefault ? { ...t, isDefault: false } : t
      ));
      toast({ title: 'Tax updated' });
    } else {
      const newTax: Tax = {
        id: `tax_${Date.now()}`,
        name: formData.name,
        type: formData.type,
        rate: parseFloat(formData.rate),
        isDefault: formData.isDefault,
        isActive: true,
        createdAt: new Date(),
      };
      if (formData.isDefault) {
        setTaxes(taxes.map(t => ({ ...t, isDefault: false })).concat(newTax));
      } else {
        setTaxes([...taxes, newTax]);
      }
      toast({ title: 'Tax created' });
    }
    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (tax: Tax) => {
    setTaxes(taxes.filter(t => t.id !== tax.id));
    toast({ title: 'Tax deleted' });
  };

  const columns: Column<Tax>[] = [
    {
      key: 'name',
      header: 'Tax Name',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <Calculator className="h-5 w-5 text-accent" />
          </div>
          <div>
            <p className="font-medium text-foreground">{row.name}</p>
            <p className="text-sm text-muted-foreground">{row.type}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'rate',
      header: 'Rate',
      cell: (row) => <span className="font-medium">{row.rate}%</span>,
    },
    {
      key: 'isDefault',
      header: 'Default',
      cell: (row) => row.isDefault ? (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-accent/10 text-accent font-medium">Default</span>
      ) : null,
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
      <Header title="Taxes" description="Configure tax rates and rules" />
      <div className="flex-1 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{taxes.length} tax{taxes.length !== 1 ? 'es' : ''}</span>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => handleOpenDialog()}>
                <Plus className="h-4 w-4 mr-2" />Add Tax
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingTax ? 'Edit' : 'Add'} Tax</DialogTitle>
                <DialogDescription>Configure tax rate and settings.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Tax Name *</Label>
                  <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g., VAT" />
                </div>
                <div className="space-y-2">
                  <Label>Tax Type *</Label>
                  <Input value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} placeholder="e.g., VAT, GST, Sales Tax" />
                </div>
                <div className="space-y-2">
                  <Label>Rate (%) *</Label>
                  <Input type="number" step="0.01" value={formData.rate} onChange={(e) => setFormData({ ...formData, rate: e.target.value })} placeholder="20" />
                </div>
                <div className="flex items-center justify-between pt-2">
                  <Label>Set as default tax</Label>
                  <Switch checked={formData.isDefault} onCheckedChange={(checked) => setFormData({ ...formData, isDefault: checked })} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={handleSave}>{editingTax ? 'Update' : 'Create'}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {taxes.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <Calculator className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No taxes configured</h3>
            <p className="text-muted-foreground text-center max-w-sm mb-4">Set up tax rates to automatically apply taxes on invoices.</p>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => handleOpenDialog()}>
              <Plus className="h-4 w-4 mr-2" />Create Tax Rate
            </Button>
          </div>
        ) : (
          <DataTable data={taxes} columns={columns} searchKey="name" searchPlaceholder="Search taxes..." />
        )}
      </div>
    </div>
  );
}
