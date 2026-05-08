
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trash2, Save, Printer, ArrowLeft } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export default function AdminProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { toast } = useToast();
    const isNew = id === 'new';

    const [formData, setFormData] = useState({
        name: isNew ? '' : 'Demo Product',
        type: 'service',
        tax: '12%',
        salesPrice: isNew ? '' : '150.00',
        costPrice: isNew ? '' : '80.00',
    });

    const handleSave = () => {
        toast({ title: 'Saved', description: 'Product saved successfully.' });
        if (isNew) navigate('/products/PROD-001');
    };

    return (
        <div className="flex flex-col h-full bg-background/50">
            <div className="flex flex-col space-y-4 p-6 pb-2">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/products')}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <Header title={isNew ? 'New Product' : `Product ${id}`} description="Manage product details" />
                </div>

                {/* Action Bar */}
                <div className="flex items-center gap-2">
                    <Button onClick={handleSave} className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
                        <Save className="h-4 w-4" /> Save
                    </Button>
                    {!isNew && (
                        <>
                            <Button variant="outline" size="icon">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="icon" onClick={() => window.print()}>
                                <Printer className="h-4 w-4" />
                            </Button>
                        </>
                    )}
                </div>
            </div>

            <div className="flex-1 overflow-auto p-6 pt-0">
                <Card className="border-0 shadow-none bg-transparent">
                    <CardContent className="p-0 space-y-8">

                        {/* Product Name */}
                        <div className="space-y-2 max-w-xl">
                            <Label className="text-muted-foreground uppercase text-xs font-bold tracking-wider">Product Name</Label>
                            <Input
                                className="text-lg font-medium border-0 border-b rounded-none px-0 shadow-none focus-visible:ring-0 focus-visible:border-primary bg-transparent"
                                placeholder="e.g. Consulting Service"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl">
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4 items-center">
                                    <Label>Product Type</Label>
                                    <Select value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v })}>
                                        <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="service">Service</SelectItem>
                                            <SelectItem value="goods">Goods</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid grid-cols-2 gap-4 items-center">
                                    <Label>Sales Price</Label>
                                    <Input
                                        type="number"
                                        value={formData.salesPrice}
                                        onChange={(e) => setFormData({ ...formData, salesPrice: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4 items-center">
                                    <Label>Cost Price</Label>
                                    <Input
                                        type="number"
                                        value={formData.costPrice}
                                        onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4 items-center">
                                    <Label>Tax</Label>
                                    <Input
                                        value={formData.tax}
                                        onChange={(e) => setFormData({ ...formData, tax: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <Tabs defaultValue="recurring" className="w-full mt-8">
                            <TabsList className="bg-transparent border-b rounded-none w-full justify-start h-auto p-0">
                                <TabsTrigger value="recurring" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-6 py-3">Recurring Prices</TabsTrigger>
                                <TabsTrigger value="variants" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-6 py-3">Variants</TabsTrigger>
                            </TabsList>

                            <TabsContent value="recurring" className="mt-6">
                                <Card>
                                    <CardContent className="p-0">
                                        <table className="w-full text-sm text-left">
                                            <thead className="bg-muted/50 text-muted-foreground uppercase text-xs font-medium">
                                                <tr>
                                                    <th className="px-4 py-3">Recurring Plan</th>
                                                    <th className="px-4 py-3">Price</th>
                                                    <th className="px-4 py-3">Min Qty</th>
                                                    <th className="px-4 py-3">Start Date</th>
                                                    <th className="px-4 py-3">End Date</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y">
                                                {[1, 2, 3].map((i) => (
                                                    <tr key={i} className="bg-card">
                                                        <td className="p-2"><Input className="h-8 shadow-none border-transparent hover:border-border" placeholder="Plan..." /></td>
                                                        <td className="p-2"><Input className="h-8 shadow-none border-transparent hover:border-border" type="number" placeholder="0.00" /></td>
                                                        <td className="p-2"><Input className="h-8 shadow-none border-transparent hover:border-border" type="number" placeholder="1" /></td>
                                                        <td className="p-2"><Input className="h-8 shadow-none border-transparent hover:border-border" type="date" /></td>
                                                        <td className="p-2"><Input className="h-8 shadow-none border-transparent hover:border-border" type="date" /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="variants" className="mt-6">
                                <Card>
                                    <CardContent className="p-0">
                                        <table className="w-full text-sm text-left">
                                            <thead className="bg-muted/50 text-muted-foreground uppercase text-xs font-medium">
                                                <tr>
                                                    <th className="px-4 py-3">Attribute</th>
                                                    <th className="px-4 py-3">Values</th>
                                                    <th className="px-4 py-3">Extra Price</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y">
                                                <tr className="bg-card">
                                                    <td className="p-2"><Input className="h-8 shadow-none border-transparent hover:border-border" placeholder="e.g. Size" /></td>
                                                    <td className="p-2"><Input className="h-8 shadow-none border-transparent hover:border-border" placeholder="e.g. S, M, L" /></td>
                                                    <td className="p-2"><Input className="h-8 shadow-none border-transparent hover:border-border" type="number" placeholder="0.00" /></td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>

                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
