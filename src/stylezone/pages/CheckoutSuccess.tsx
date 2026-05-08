import React from 'react';
import Navbar from '../components/Navbar';
import { CheckCircle, Printer, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CheckoutSuccess = () => {
    // Mocking order details
    const orderNumber = "S" + Math.floor(1000 + Math.random() * 9000);

    return (
        <div className="font-poppins bg-white min-h-screen">
            <Navbar />

            <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center">
                <div className="max-w-4xl w-full flex flex-col lg:flex-row gap-16 items-start">
                    {/* Left: Success State */}
                    <div className="lg:w-3/5 space-y-12">
                        <div className="animate-in fade-in slide-in-from-left duration-700">
                            <h1 className="text-6xl font-black text-gray-900 uppercase tracking-tighter mb-4 leading-none">
                                Thanks you for your order
                            </h1>
                            <div className="flex items-center gap-6">
                                <h2 className="text-2xl font-black text-primary uppercase tracking-widest">Order {orderNumber}</h2>
                                <button className="flex items-center gap-2 border-2 border-gray-100 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:border-primary hover:text-primary transition-all">
                                    <Printer size={14} />
                                    Print
                                </button>
                            </div>
                        </div>

                        <div className="bg-green-500 text-white p-8 rounded-[32px] shadow-xl shadow-green-500/20 inline-block animate-in zoom-in duration-1000">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                                    <CheckCircle size={24} />
                                </div>
                                <p className="font-black uppercase tracking-widest text-sm">Your payment has been processed</p>
                            </div>
                        </div>

                        <div className="pt-10 border-t border-gray-100">
                            <Link to="/shop" className="flex items-center gap-3 text-gray-900 font-black uppercase tracking-widest text-sm hover:text-primary transition-all group">
                                <span>Continue Shopping</span>
                                <ArrowRight size={18} className="transform transition-transform group-hover:translate-x-2" />
                            </Link>
                        </div>
                    </div>

                    {/* Right: Summary Preview */}
                    <div className="lg:w-2/5 w-full">
                        <div className="bg-gray-50 rounded-[40px] p-10 border border-gray-100">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8 underline decoration-primary decoration-4 underline-offset-8">Order Summary</h3>

                            <div className="space-y-6 mb-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex-shrink-0">
                                        <img src="https://images.unsplash.com/photo-1594932224036-9c2042777448?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-black text-gray-900 text-sm">Classic Navy Blazer</p>
                                        <p className="text-xs text-primary font-bold">₹4,999</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex-shrink-0">
                                        <img src="https://images.unsplash.com/photo-1519702777435-bb1868321b57?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 text-green-500">
                                        <p className="font-black text-sm">10% OFF PROMO</p>
                                        <p className="text-xs font-bold">-₹500</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 pt-10 border-t border-gray-200">
                                <div className="flex justify-between text-xs font-bold text-gray-500">
                                    <span>SUBTOTAL</span>
                                    <span>₹4,999</span>
                                </div>
                                <div className="flex justify-between text-xs font-bold text-gray-500">
                                    <span>TAXES</span>
                                    <span>₹599</span>
                                </div>
                                <div className="flex justify-between text-xl font-black text-gray-900 pt-4">
                                    <span>TOTAL</span>
                                    <span className="text-primary">₹5,098</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutSuccess;
