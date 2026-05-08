
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trash2, Save, Send, CheckCircle, FileText, XCircle, ArrowLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export default function SubscriptionDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { toast } = useToast();
    const isNew = id === 'new';

    const [formData, setFormData] = useState({
        customer: '',
        expiration: '',
        quotationTemplate: '',
        recurringPlan: '',
        paymentTerm: '',
        date: new Date().toISOString().split('T')[0],
    });

    const [status, setStatus] = useState('quotation'); // quotation, confirmed, active

    const handleSave = () => {
        toast({ title: 'Saved', description: 'Subscription details saved successfully.' });
        if (isNew) {
            // In a real app, you'd get the ID from the backend response
            navigate('/subscriptions/SUB-001');
        }
    };

    const handleConfirm = () => {
        setStatus('confirmed');
        toast({ title: 'Confirmed', description: 'Subscription confirmed.' });
    };

    return (
        <div className="flex flex-col h-full bg-background/50">
            <div className="flex flex-col space-y-4 p-6 pb-2">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/subscriptions')}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <Header title={isNew ? 'New Subscription' : `Subscription ${id}`} description="Manage subscription details" />
                </div>

                {/* Action Bar */}
                <div className="flex flex-wrap items-center gap-2">
                    {isNew ? (
                        <Button onClick={handleSave} className="gap-2">
                            <Save className="h-4 w-4" /> Save
                        </Button>
                    ) : (
                        <>
                            <Button variant="outline" className="gap-2">
                                <Send className="h-4 w-4" /> Send by Email
                            </Button>
                            <Button onClick={handleConfirm} className="gap-2" disabled={status !== 'quotation'}>
                                <CheckCircle className="h-4 w-4" /> Confirm
                            </Button>
                            <Button variant="secondary" className="gap-2" onClick={() => window.print()}>
                                <FileText className="h-4 w-4" /> Preview
                            </Button>
                        </>
                    )}
                    <div className="ml-auto flex items-center gap-2 border rounded-lg p-1 bg-muted/50">
                        <div className={`px-3 py-1 text-xs font-medium rounded-md ${status === 'quotation' ? 'bg-background shadow-sm' : 'text-muted-foreground'}`}>
                            Quotation
                        </div>
                        <div className={`px-3 py-1 text-xs font-medium rounded-md ${status === 'quotation_sent' ? 'bg-background shadow-sm' : 'text-muted-foreground'}`}>
                            Quotation Sent
                        </div>
                        <div className={`px-3 py-1 text-xs font-medium rounded-md ${status === 'confirmed' ? 'bg-background shadow-sm' : 'text-muted-foreground'}`}>
                            Confirmed
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-auto p-6 pt-0">
                <div className="grid gap-6">
                    <Card>
                        <CardContent className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label>Customer</Label>
                                        <Input
                                            placeholder="Select Customer..."
                                            value={formData.customer}
                                            onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Quotation Template</Label>
                                        <Select value={formData.quotationTemplate} onValueChange={(v) => setFormData({ ...formData, quotationTemplate: v })}>
                                            <SelectTrigger><SelectValue placeholder="Select template" /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="default">Default Template</SelectItem>
                                                <SelectItem value="pro">Pro Template</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Expiration</Label>
                                            <Input type="date" value={formData.expiration} onChange={(e) => setFormData({ ...formData, expiration: e.target.value })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Date</Label>
                                            <Input type="date" value={formData.date} disabled />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Recurring Plan</Label>
                                        <Select value={formData.recurringPlan} onValueChange={(v) => setFormData({ ...formData, recurringPlan: v })}>
                                            <SelectTrigger><SelectValue placeholder="Select plan" /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="monthly">Monthly</SelectItem>
                                                <SelectItem value="yearly">Yearly</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Payment Terms</Label>
                                        <Select value={formData.paymentTerm} onValueChange={(v) => setFormData({ ...formData, paymentTerm: v })}>
                                            <SelectTrigger><SelectValue placeholder="Immediate Payment" /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="immediate">Immediate Payment</SelectItem>
                                                <SelectItem value="15days">15 Days</SelectItem>
                                                <SelectItem value="30days">30 Days</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Tabs defaultValue="order_lines" className="w-full">
                        <TabsList>
                            <TabsTrigger value="order_lines">Order Lines</TabsTrigger>
                            <TabsTrigger value="other_info">Other Info</TabsTrigger>
                        </TabsList>
                        <TabsContent value="order_lines" className="mt-4">
                            <Card>
                                <CardContent className="p-0">
                                    <div className="relative w-full overflow-auto">
                                        <table className="w-full caption-bottom text-sm text-left">
                                            <thead className="[&_tr]:border-b">
                                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Product</th>
                                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Quantity</th>
                                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Unit Price</th>
                                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Taxes</th>
                                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Amount</th>
                                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground w-[50px]"></th>
                                                </tr>
                                            </thead>
                                            <tbody className="[&_tr:last-child]:border-0">
                                                <tr className="border-b transition-colors hover:bg-muted/50">
                                                    <td className="p-4 align-middle">
                                                        <Input className="border-0 shadow-none focus-visible:ring-0 px-0 h-auto font-medium" defaultValue="Consulting Service" />
                                                    </td>
                                                    <td className="p-4 align-middle">
                                                        <Input type="number" className="border-0 shadow-none focus-visible:ring-0 px-0 h-auto w-20" defaultValue="1" />
                                                    </td>
                                                    <td className="p-4 align-middle">
                                                        <Input type="number" className="border-0 shadow-none focus-visible:ring-0 px-0 h-auto w-24" defaultValue="150.00" />
                                                    </td>
                                                    <td className="p-4 align-middle">
                                                        <span className="text-muted-foreground">15%</span>
                                                    </td>
                                                    <td className="p-4 align-middle text-right font-medium">
                                                        $150.00
                                                    </td>
                                                    <td className="p-4 align-middle text-right">
                                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </td>
                                                </tr>
                                                <tr className="border-b transition-colors hover:bg-muted/50">
                                                    <td colSpan={6} className="p-2">
                                                        <Button variant="ghost" size="sm" className="text-primary h-8 hover:bg-primary/10 hover:text-primary">
                                                            Add a line
                                                        </Button>
                                                        <Button variant="ghost" size="sm" className="text-primary h-8 hover:bg-primary/10 hover:text-primary ml-2">
                                                            Add a section
                                                        </Button>
                                                        <Button variant="ghost" size="sm" className="text-primary h-8 hover:bg-primary/10 hover:text-primary ml-2">
                                                            Add a note
                                                        </Button>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className="flex justify-end p-6 border-t bg-muted/10">
                                        <div className="w-full md:w-1/3 space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">Untaxed Amount:</span>
                                                <span className="font-medium">$150.00</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">Taxes:</span>
                                                <span className="font-medium">$22.50</span>
                                            </div>
                                            <Separator className="my-2" />
                                            <div className="flex justify-between text-lg font-bold">
                                                <span>Total:</span>
                                                <span>$172.50</span>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                        <TabsContent value="other_info" className="mt-4">
                            <Card>
                                <CardContent className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <h4 className="font-medium">Sales Information</h4>
                                            <div className="space-y-2">
                                                <Label>Salesperson</Label>
                                                <Input defaultValue="Admin User" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Sales Team</Label>
                                                <Input />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <h4 className="font-medium">Invoicing</h4>
                                            <div className="space-y-2">
                                                <Label>Fiscal Position</Label>
                                                <Input />
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}
