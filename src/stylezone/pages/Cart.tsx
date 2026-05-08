import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useCart } from '../contexts/CartContext';
import { Minus, Plus, Trash2, CreditCard, MapPin, ShoppingBag, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    // Force refresh
    console.log("Cart loaded");
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'order' | 'address' | 'payment' | 'subscription'>('order');
    const [promoCode, setPromoCode] = useState('');
    const [isApplied, setIsApplied] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    // Ensure these are valid numbers
    const location = useLocation();
    const subscriptionData = location.state?.subscription;

    // If subscription payment, override total
    const cartTotalSafe = subscriptionData ? subscriptionData.price : (isNaN(cartTotal) ? 0 : cartTotal);
    const taxes = Math.floor(cartTotalSafe * 0.12);
    const total = Math.max(0, cartTotalSafe + taxes - (isApplied ? 500 : 0));

    React.useEffect(() => {
        if (subscriptionData) {
            setActiveTab('payment'); // Go straight to payment for subscriptions
        }
    }, [subscriptionData]);

    // Cleanup effects
    React.useEffect(() => {
        return () => {
            document.body.style.overflow = 'auto'; // Ensure scroll is restored when unmounting
        };
    }, []);

    const loadRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handleCheckout = async () => {
        if (activeTab === 'order') setActiveTab('address');
        else if (activeTab === 'address') setActiveTab('payment');
        else {
            // Payment Logic
            setIsLoading(true);
            try {
                const res = await loadRazorpay();

                if (!res) {
                    toast({ title: "Error", description: "Razorpay SDK failed to load.", variant: "destructive" });
                    setIsLoading(false);
                    return;
                }

                // Create options
                const options = {
                    key: "rzp_test_YOUR_KEY_HERE",
                    amount: total * 100,
                    currency: "INR",
                    name: "StyleZone",
                    description: activeTab === 'subscription' ? "Subscription Payment" : "Order Payment",
                    image: window.location.origin + "/qrcode.jpg", // Updated to absolute local path for safety
                    handler: function (response: any) {
                        finishPayment(response.razorpay_payment_id);
                    },
                    prefill: {
                        name: "StyleZone User",
                        email: "user@stylezone.com",
                        contact: "9999999999"
                    },
                    theme: { color: "#764ba2" },
                    modal: {
                        ondismiss: function () {
                            setIsLoading(false);
                        }
                    }
                };

                const finishPayment = (paymentId: string) => {
                    // Start fresh with payment saving
                    const newPayment = {
                        id: paymentId,
                        invoiceNumber: `INV-${Math.floor(Math.random() * 10000)}`,
                        customerName: "Current User",
                        amount: total,
                        method: 'razorpay',
                        paymentDate: new Date().toISOString(),
                        reference: paymentId,
                        status: 'success'
                    };

                    const existingPayments = JSON.parse(localStorage.getItem('stylezone_payments') || '[]');
                    localStorage.setItem('stylezone_payments', JSON.stringify([...existingPayments, newPayment]));

                    toast({
                        title: "Payment Successful",
                        description: `Payment ID: ${paymentId}`,
                    });

                    clearCart();
                    navigate('/checkout-success');
                };

                // @ts-ignore
                const rzp = new window.Razorpay(options);

                rzp.on('payment.failed', function (response: any) {
                    toast({
                        title: "Payment Failed",
                        description: response.error.description || "An error occurred during payment.",
                        variant: "destructive"
                    });
                    setIsLoading(false);
                });

                rzp.open();

            } catch (error) {
                console.error("Checkout Error:", error);
                toast({
                    title: "System Error",
                    description: "Payment initiation failed.",
                    variant: "destructive"
                });
                setIsLoading(false);
            }
        }
    };

    if (cart.length === 0 && activeTab === 'order') {
        return (
            <div className="font-poppins bg-gray-50 min-h-screen">
                <Navbar />
                <div className="container mx-auto px-4 py-20 text-center">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                        <ShoppingBag size={40} className="text-gray-300" />
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-4">Your bag is empty</h1>
                    <p className="text-gray-500 mb-10">Looks like you haven't added anything to your cart yet.</p>
                    <button
                        onClick={() => navigate('/shop')}
                        className="bg-primary text-white px-12 py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all transform hover:-translate-y-1"
                    >
                        Back to Shop
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="font-poppins bg-gray-50 min-h-screen">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left Section: Checkout Process */}
                    <div className="lg:w-2/3 space-y-8">
                        {/* Tabs */}
                        <div className="flex gap-8 border-b border-gray-200">
                            {['order', 'address', 'payment'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab as any)}
                                    className={`pb-4 px-2 text-sm font-black uppercase tracking-widest transition-all relative ${activeTab === tab ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`}
                                >
                                    {tab}
                                    {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full"></div>}
                                </button>
                            ))}
                        </div>

                        {/* Order Tab */}
                        {activeTab === 'order' && (
                            <div className="space-y-6">
                                {cart.map((item) => (
                                    <div key={item.id} className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 flex items-center gap-6 group hover:shadow-md transition-all">
                                        <div className="w-32 h-32 bg-gray-50 rounded-2xl overflow-hidden shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">{item.category}</p>
                                                    <h3 className="text-xl font-black text-gray-900 mb-1">{item.name}</h3>
                                                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">{item.billingCycle.replace('_', ' ')} Plan</p>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-gray-300 hover:text-red-500 transition-colors p-2"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                            <div className="flex justify-between items-end mt-4">
                                                <div className="flex items-center bg-gray-50 rounded-xl p-1">
                                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary"><Minus size={14} /></button>
                                                    <span className="w-8 text-center font-black text-sm">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary"><Plus size={14} /></button>
                                                </div>
                                                <p className="text-xl font-black text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Address Tab */}
                        {activeTab === 'address' && (
                            <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100 space-y-8">
                                <h2 className="text-2xl font-black uppercase tracking-tighter">Shipping Address</h2>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="col-span-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Full Name</label>
                                        <input type="text" defaultValue="John Doe" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary" />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Street Address</label>
                                        <input type="text" defaultValue="123 Fashion Ave" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary" />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">City</label>
                                        <input type="text" defaultValue="Mumbai" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary" />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Pincode</label>
                                        <input type="text" defaultValue="400001" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Payment Tab */}
                        {activeTab === 'payment' && (
                            <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100 space-y-8">
                                <h2 className="text-2xl font-black uppercase tracking-tighter">Payment Method</h2>
                                <div className="space-y-4">
                                    <div className="border-2 border-primary bg-primary/5 rounded-2xl p-6 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary"><CreditCard size={24} /></div>
                                            <div>
                                                <p className="font-black text-gray-900">Credit / Debit Card</p>
                                                <p className="text-xs text-gray-500 font-bold">**** **** **** 4242</p>
                                            </div>
                                        </div>
                                        <CheckCircle size={24} className="text-primary" />
                                    </div>
                                    <div className="border-2 border-gray-100 rounded-2xl p-6 flex items-center justify-between opacity-50 cursor-not-allowed">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400"><CreditCard size={24} /></div>
                                            <div>
                                                <p className="font-black text-gray-400">Other Payment Modes</p>
                                                <p className="text-xs text-gray-400 font-bold">Unavailable in Demo</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Section: Bill Summary */}
                    <div className="lg:w-1/3">
                        <div className="bg-gray-900 text-white rounded-[40px] p-10 shadow-2xl sticky top-28">
                            <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-8">Summary</h3>

                            <div className="space-y-4 mb-8">
                                {subscriptionData && (
                                    <div className="bg-white/10 rounded-2xl p-4 mb-4 border border-white/5">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Membership Plan</p>
                                        <p className="text-sm font-black text-white">{subscriptionData.plan}</p>
                                    </div>
                                )}
                                <div className="flex justify-between">
                                    <span className="text-gray-400 font-bold">Subtotal</span>
                                    <span className="font-black">₹{cartTotalSafe.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400 font-bold">Taxes (12%)</span>
                                    <span className="font-black">₹{taxes.toLocaleString()}</span>
                                </div>
                                {isApplied && (
                                    <div className="flex justify-between text-green-400">
                                        <span className="font-bold">Discount</span>
                                        <span className="font-black">-₹500</span>
                                    </div>
                                )}
                                <div className="h-px bg-white/10 my-4"></div>
                                <div className="flex justify-between items-end">
                                    <span className="text-gray-400 font-bold text-lg">Total</span>
                                    <span className="text-4xl font-black text-white">₹{total.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex gap-2 relative mt-6">
                                    <label className="absolute -top-5 left-1 text-[10px] font-black uppercase tracking-widest text-gray-400">Redeem Code</label>
                                    <input
                                        type="text"
                                        placeholder="STYLEZONE500"
                                        value={promoCode}
                                        onChange={(e) => setPromoCode(e.target.value)}
                                        className="flex-1 bg-white/10 border-none rounded-xl px-4 py-4 text-sm font-bold focus:ring-2 focus:ring-primary uppercase"
                                    />
                                    <button
                                        onClick={() => promoCode === 'STYLEZONE500' ? setIsApplied(true) : alert('Invalid Code')}
                                        className="bg-primary px-6 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white hover:text-primary transition-all"
                                    >
                                        Apply
                                    </button>
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    className="w-full bg-white text-gray-900 h-16 rounded-2xl font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 shadow-xl"
                                >
                                    {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : (
                                        <>
                                            {activeTab === 'payment' ? 'Pay with Razorpay' : 'Continue'}
                                            <ArrowRight size={18} />
                                        </>
                                    )}
                                </button>
                            </div>

                            {activeTab === 'payment' && (
                                <p className="text-[10px] text-gray-500 mt-6 text-center font-bold uppercase tracking-widest">
                                    By clicking 'Pay Now', you agree to our Terms of Service and Privacy Policy.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
