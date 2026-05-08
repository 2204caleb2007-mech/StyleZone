
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, Save, Printer, ArrowLeft, Key } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AdminUserDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { toast } = useToast();
    const isNew = id === 'new';

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address1: '',
        address2: '',
        contact: '',
    });

    const handleSave = () => {
        toast({ title: 'Saved', description: 'User/Contact saved successfully.' });
        if (isNew) navigate('/users/USR-001');
    };

    return (
        <div className="flex flex-col h-full bg-background/50">
            <div className="flex flex-col space-y-4 p-6 pb-2">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/users')}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <Header title={isNew ? 'New User/Contact' : `User ${id}`} description="Manage user details" />
                </div>

                {/* Action Bar */}
                <div className="flex items-center gap-2 flex-wrap">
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
                            <Button variant="secondary" className="gap-2 ml-4">
                                <Key className="h-4 w-4" /> Change Password
                            </Button>
                            <Button variant="secondary" className="gap-2" onClick={() => navigate('/subscriptions/new?user=' + id)}>
                                Subscription
                            </Button>
                        </>
                    )}
                </div>
            </div>

            <div className="flex-1 overflow-auto p-6 pt-0">
                <Card className="border shadow-sm max-w-4xl">
                    <CardContent className="p-8 space-y-10">

                        {/* Name */}
                        <div className="space-y-2 border-b pb-8">
                            <Label className="text-muted-foreground uppercase text-lg font-bold tracking-wider text-rose-400">Name</Label>
                            <Input
                                className="text-2xl font-medium border-0 border-b rounded-none px-0 shadow-none focus-visible:ring-0 focus-visible:border-primary bg-transparent"
                                placeholder="e.g. John Doe"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                            <div className="space-y-8">
                                <div className="space-y-2">
                                    <Label className="text-rose-400 text-xl font-handwriting">Email</Label>
                                    <Input value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="border-0 border-b rounded-none shadow-none px-0" />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-rose-400 text-xl font-handwriting">Phone Number</Label>
                                    <Input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="border-0 border-b rounded-none shadow-none px-0" />
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div className="space-y-2">
                                    <Label className="text-muted-foreground">Related Contact</Label>
                                    <Input value={formData.contact} onChange={(e) => setFormData({ ...formData, contact: e.target.value })} className="border-0 border-b rounded-none shadow-none px-0" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 pt-4">
                            <Label className="text-rose-400 text-xl font-handwriting">Address</Label>
                            <div className="space-y-4 max-w-md">
                                <Input value={formData.address1} onChange={(e) => setFormData({ ...formData, address1: e.target.value })} className="border-0 border-b rounded-none shadow-none px-0" placeholder="Street..." />
                                <Input value={formData.address2} onChange={(e) => setFormData({ ...formData, address2: e.target.value })} className="border-0 border-b rounded-none shadow-none px-0" placeholder="City, State..." />
                                <Input className="border-0 border-b rounded-none shadow-none px-0" placeholder="Zip Code..." />
                            </div>
                        </div>

                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
