
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Discounts() {
    return (
        <div className="flex flex-col h-full bg-background/50">
            <Header title="Discount" description="Manage discounts" />

            <div className="flex-1 overflow-auto p-6 space-y-6">
                <Card className="border shadow-sm max-w-4xl bg-card">
                    <CardContent className="p-8 space-y-10">
                        <div className="space-y-2 max-w-md">
                            <Label className="text-xl font-handwriting text-rose-400">Discount Name</Label>
                            <Input className="text-lg border-0 border-b rounded-none px-0 shadow-none focus-visible:ring-0 focus-visible:border-primary bg-transparent" placeholder="e.g. Summer Sale" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <Label>Discount Type</Label>
                                    <Select defaultValue="fixed">
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="fixed">Fixed Price</SelectItem>
                                            <SelectItem value="percentage">Percentage</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Minimum Purchase</Label>
                                    <Input type="number" placeholder="0.00" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Minimum Quantity</Label>
                                    <Input type="number" placeholder="1" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Products</Label>
                                    <Input placeholder="Select products..." />
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <Label>Start Date</Label>
                                    <Input type="date" />
                                </div>
                                <div className="space-y-2">
                                    <Label>End Date</Label>
                                    <Input type="date" />
                                </div>
                                <div className="space-y-4 pt-4 border-t">
                                    <div className="flex items-center gap-4">
                                        <Label htmlFor="limit-usage" className="font-normal">Limit usage</Label>
                                        <Switch id="limit-usage" />
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        If limit usage is true, it will limit usage after the specified count.
                                    </p>
                                    <div className="grid grid-cols-2 gap-4 items-center">
                                        <Label className="text-xs uppercase font-bold text-muted-foreground">Max Uses</Label>
                                        <Input type="number" placeholder="100" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
