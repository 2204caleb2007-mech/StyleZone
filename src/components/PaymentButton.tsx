
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PaymentButtonProps {
    amount: number;
    onSuccess?: () => void;
}

export default function PaymentButton({ amount, onSuccess }: PaymentButtonProps) {
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    // Dynamically load Razorpay script
    const loadRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async () => {
        setIsLoading(true);

        const res = await loadRazorpay();
        if (!res) {
            toast({ title: "Error", description: "Razorpay SDK failed to load", variant: "destructive" });
            setIsLoading(false);
            return;
        }

        // In a real scenario, you would fetch options from backend to create order
        // const orderData = await fetch('/api/payment/create-order', ...);

        // Mock options for frontend-only demo if backend isn't reachable
        // But referencing the USER provided code logic
        const options = {
            key: "rzp_test_YOUR_KEY_HERE", // Replace with env var in real app
            amount: amount * 100, // Amount in paise
            currency: "INR",
            name: "StyleZone",
            description: "StyleZone Subscription",
            image: "https://your-logo-url.com/logo.png",
            // order_id: orderData.id, 
            handler: function (response: any) {
                // Verify payment
                // fetch('/api/payment/verify-payment', ...)
                toast({
                    title: "Payment Successful",
                    description: `Payment ID: ${response.razorpay_payment_id}`,
                });
                if (onSuccess) onSuccess();
            },
            prefill: {
                name: "StyleZone User",
                email: "user@stylezone.com",
                contact: "9999999999"
            },
            theme: {
                color: "#764ba2"
            }
        };

        // @ts-ignore
        const rzp1 = new window.Razorpay(options);
        rzp1.on('payment.failed', function (response: any) {
            toast({
                title: "Payment Failed",
                description: response.error.description,
                variant: "destructive"
            });
        });
        rzp1.open();
        setIsLoading(false);
    };

    return (
        <button
            onClick={handlePayment}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2"
        >
            {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Pay with Razorpay'}
        </button>
    );
}
