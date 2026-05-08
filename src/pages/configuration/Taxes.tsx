
import { Header } from '@/components/layout/Header';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Taxes() {
    return (
        <div className="flex flex-col h-full bg-background/50">
            <Header title="Taxes" description="Manage tax rates" />

            <div className="flex-1 overflow-auto p-6 space-y-6">
                <Card className="border shadow-sm max-w-4xl bg-card">
                    <CardContent className="p-8 space-y-10">
                        <div className="space-y-2 max-w-md">
                            <Label className="text-xl font-handwriting text-rose-400">Tax Name</Label>
                            <Input className="text-lg border-0 border-b rounded-none px-0 shadow-none focus-visible:ring-0 focus-visible:border-primary bg-transparent" placeholder="e.g. VAT 12%" />
                        </div>

                        <div className="space-y-8 max-w-lg">
                            <div className="grid grid-cols-3 items-center gap-4">
                                <Label className="col-span-1">Tax Computation</Label>
                                <div className="col-span-2">
                                    <Select defaultValue="percentage">
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="percentage">Percentage</SelectItem>
                                            <SelectItem value="fixed">Fixed Price</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 items-center gap-4">
                                <Label className="col-span-1">Amount</Label>
                                <Input type="number" className="col-span-2" placeholder="0" />
                            </div>

                            <p className="text-sm text-green-500 font-mono">
                                If percentage, e.g. 12 means 12%. If fixed, e.g. 10 means $10.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
