
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, Plus } from 'lucide-react';

export default function Attributes() {
    return (
        <div className="flex flex-col h-full bg-background/50">
            <Header title="Attributes" description="Manage product attributes" />

            <div className="flex-1 overflow-auto p-6 space-y-6">
                <Card className="border shadow-sm max-w-4xl bg-card">
                    <CardContent className="p-8 space-y-8">
                        <div className="space-y-2">
                            <Label className="text-xl font-handwriting text-rose-400">Attribute Name</Label>
                            <Input className="text-lg border-0 border-b rounded-none px-0 shadow-none focus-visible:ring-0 focus-visible:border-primary bg-transparent" placeholder="e.g. Color" />
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <Label className="bg-muted px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-border">Attribute Values</Label>
                            </div>

                            <div className="border rounded-xl overflow-hidden">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-muted/50 text-muted-foreground uppercase text-xs font-medium">
                                        <tr>
                                            <th className="px-6 py-4">Value</th>
                                            <th className="px-6 py-4 border-l">Default Extra Price</th>
                                            <th className="px-6 py-4 w-12"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        <tr className="bg-background/50">
                                            <td className="p-0"><Input className="border-0 shadow-none h-12 px-6 rounded-none focus-visible:ring-0 bg-transparent" placeholder="Value..." /></td>
                                            <td className="p-0 border-l"><Input className="border-0 shadow-none h-12 px-6 rounded-none focus-visible:ring-0 bg-transparent" placeholder="0.00" type="number" /></td>
                                            <td className="p-0 text-center">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                                            </td>
                                        </tr>
                                        <tr className="bg-background/50">
                                            <td className="p-0"><Input className="border-0 shadow-none h-12 px-6 rounded-none focus-visible:ring-0 bg-transparent" placeholder="Value..." /></td>
                                            <td className="p-0 border-l"><Input className="border-0 shadow-none h-12 px-6 rounded-none focus-visible:ring-0 bg-transparent" placeholder="0.00" type="number" /></td>
                                            <td className="p-0 text-center">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                                <div className="p-2 bg-muted/20 border-t">
                                    <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 gap-2">
                                        <Plus className="h-3 w-3" /> Add Value
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
