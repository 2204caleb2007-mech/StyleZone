
import Navbar from '../components/Navbar';
import { useAuth } from '@/contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Package, Clock, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';

export default function MySubscriptions() {
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    if (!isAuthenticated) {
        return (
            <div className="font-poppins bg-gray-50 min-h-screen">
                <Navbar />
                <div className="container mx-auto px-4 py-20 text-center">
                    <h2 className="text-2xl font-bold mb-4">Please log in to view your subscriptions</h2>
                    <Link to="/login" className="text-primary underline">Go to Login</Link>
                </div>
            </div>
        )
    }

    // For demo: since user hasn't subscribed, we show these as available plans
    const availablePlans = [
        {
            id: 'PLAN-PREMIUM',
            plan: 'Premium Monthly Access',
            price: 2999,
            period: '/mo',
            description: 'Unlimited free shipping, 30% member discount on all collections, and early access to drops.'
        },
        {
            id: 'PLAN-ELITE',
            plan: 'Elite Annual Membership',
            price: 24999,
            period: '/yr',
            description: 'Complimentary personal styling sessions, invitation to VIP events, and 50% discount on high-end pieces.'
        }
    ];

    return (
        <div className="font-poppins bg-gray-50 min-h-screen">
            <Navbar />
            <div className="container mx-auto px-4 py-12">
                <div className="mb-12">
                    <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-2">Membership Plans</h1>
                    <p className="text-gray-500 font-medium">Choose a plan that fits your style and unlock exclusive benefits.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl">
                    {availablePlans.map((plan) => (
                        <div key={plan.id} className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100 hover:shadow-2xl hover:shadow-primary/5 transition-all relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8">
                                <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                                    Available
                                </span>
                            </div>

                            <div className="mb-8">
                                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                    <Package size={32} />
                                </div>
                                <h3 className="text-3xl font-black text-gray-900 mb-2 uppercase tracking-tight">{plan.plan}</h3>
                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 italic text-sm text-gray-600 leading-relaxed mb-6">
                                    {plan.description}
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-8 border-t border-gray-50">
                                <div>
                                    <span className="text-3xl font-black text-gray-900">₹{plan.price.toLocaleString()}</span>
                                    <span className="text-sm font-bold text-gray-400 ml-1">{plan.period}</span>
                                </div>
                                <button
                                    onClick={() => navigate('/cart', { state: { subscription: plan } })}
                                    className="bg-primary text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl shadow-primary/20"
                                >
                                    Subscribe Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty state for current subscriptions */}
                <div className="mt-20 pt-10 border-t border-gray-100">
                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter mb-6">Your Active Plans</h2>
                    <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-gray-100">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mx-auto mb-4">
                            <Clock size={32} />
                        </div>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No active memberships found</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
