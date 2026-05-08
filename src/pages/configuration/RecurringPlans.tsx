
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function RecurringPlans() {
    return (
        <div className="flex flex-col h-full bg-background/50">
            <Header title="Recurring Plan" description="Manage subscription plans" />

            <div className="flex-1 overflow-auto p-6 space-y-6">
                <Card className="border shadow-sm max-w-4xl bg-card">
                    <CardContent className="p-8 space-y-10">
                        <div className="space-y-2 max-w-md">
                            <Label className="text-xl font-handwriting text-rose-400">Recurring Name</Label>
                            <Input className="text-lg border-0 border-b rounded-none px-0 shadow-none focus-visible:ring-0 focus-visible:border-primary bg-transparent" placeholder="e.g. Monthly Standard" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-6">
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label className="col-span-1">Billing Period</Label>
                                    <Input type="number" className="col-span-1" defaultValue="1" />
                                    <Select defaultValue="month">
                                        <SelectTrigger className="col-span-1"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="day">Days</SelectItem>
                                            <SelectItem value="week">Weeks</SelectItem>
                                            <SelectItem value="month">Months</SelectItem>
                                            <SelectItem value="year">Years</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid grid-cols-3 items-center gap-4">
                                    <Label className="col-span-1">Automatic Close</Label>
                                    <Input type="number" className="col-span-1" placeholder="0" />
                                    <span className="text-sm text-muted-foreground">Days</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <Switch id="closable" />
                                    <Label htmlFor="closable" className="font-normal">Closable</Label>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Switch id="pausable" />
                                    <Label htmlFor="pausable" className="font-normal">Pausable</Label>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Switch id="renew" />
                                    <Label htmlFor="renew" className="font-normal">Renew</Label>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 pt-4">
                            <Label className="font-semibold">Products</Label>
                            <div className="border rounded-xl overflow-hidden">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-muted/50 text-muted-foreground uppercase text-xs font-medium">
                                        <tr>
                                            <th className="px-4 py-3">Product</th>
                                            <th className="px-4 py-3 border-l">Variant</th>
                                            <th className="px-4 py-3 border-l">Price</th>
                                            <th className="px-4 py-3 border-l">Min Qty</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        <tr className="bg-background/50">
                                            <td className="p-0"><Input className="border-0 shadow-none h-10 px-4 rounded-none focus-visible:ring-0 bg-transparent" placeholder="Product..." /></td>
                                            <td className="p-0 border-l"><Input className="border-0 shadow-none h-10 px-4 rounded-none focus-visible:ring-0 bg-transparent" placeholder="Variant..." /></td>
                                            <td className="p-0 border-l"><Input className="border-0 shadow-none h-10 px-4 rounded-none focus-visible:ring-0 bg-transparent" placeholder="0.00" type="number" /></td>
                                            <td className="p-0 border-l"><Input className="border-0 shadow-none h-10 px-4 rounded-none focus-visible:ring-0 bg-transparent" placeholder="1" type="number" /></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
