import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { ShoppingBag, ChevronRight, Filter, Download } from 'lucide-react';

const MyOrders = () => {
    // Mock data for orders based on wireframe
    const orders = [
        { id: 'S0001', date: '06/02/2026', total: 1200, status: 'Confirmed' },
        { id: 'S0002', date: '06/02/2026', total: 1800, status: 'Delivered' }
    ];

    return (
        <div className="font-poppins bg-white min-h-screen">
            <Navbar />

            <div className="container mx-auto px-4 py-16">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                        <div>
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                                <span>My Account</span>
                                <span>/</span>
                                <span className="text-primary">Order History</span>
                            </div>
                            <h1 className="text-6xl font-black text-gray-900 uppercase tracking-tighter leading-none">My Orders</h1>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 border-2 border-gray-100 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:border-primary transition-all">
                                <Filter size={16} />
                                Filter
                            </button>
                            <button className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary transition-all shadow-xl shadow-gray-200">
                                <Download size={16} />
                                Export
                            </button>
                        </div>
                    </div>

                    {/* Orders Table */}
                    <div className="bg-white rounded-[40px] shadow-2xl shadow-gray-100 border border-gray-50 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50/50">
                                <tr>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-gray-400 underline decoration-primary decoration-4 underline-offset-8">Order</th>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-gray-400 underline decoration-primary decoration-4 underline-offset-8">Order Date</th>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-gray-400 underline decoration-primary decoration-4 underline-offset-8">Total (₹)</th>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-gray-400 underline decoration-primary decoration-4 underline-offset-8 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {orders.map((order) => (
                                    <tr key={order.id} className="group hover:bg-gray-50/50 transition-colors">
                                        <td className="px-10 py-10">
                                            <Link to={`/order/${order.id}`} className="text-2xl font-black text-gray-900 hover:text-primary transition-all">
                                                {order.id}
                                            </Link>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className={`w-2 h-2 rounded-full ${order.status === 'Confirmed' ? 'bg-orange-400' : 'bg-green-500'}`}></span>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{order.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-10 font-bold text-gray-600">
                                            {order.date}
                                        </td>
                                        <td className="px-10 py-10">
                                            <span className="text-xl font-black text-gray-900">₹{order.total.toLocaleString()}</span>
                                        </td>
                                        <td className="px-10 py-10 text-right">
                                            <Link
                                                to={`/order/${order.id}`}
                                                className="inline-flex items-center gap-2 bg-white border-2 border-gray-100 text-gray-900 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest group-hover:border-primary group-hover:text-primary transition-all"
                                            >
                                                View Details
                                                <ChevronRight size={14} />
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {orders.length === 0 && (
                            <div className="py-20 text-center">
                                <ShoppingBag size={48} className="mx-auto text-gray-200 mb-4" />
                                <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">No orders found yet</p>
                                <Link to="/shop" className="text-primary font-black uppercase tracking-widest text-xs mt-4 inline-block hover:underline">Start Shopping →</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyOrders;
