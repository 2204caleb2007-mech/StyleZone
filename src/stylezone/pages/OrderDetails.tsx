import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Download, RefreshCw, XCircle, FileText, ChevronRight, Clock } from 'lucide-react';

const OrderDetails = () => {
    const { id } = useParams();

    // Mock data based on wireframe
    const order = {
        number: id || 'S0001',
        status: 'Active',
        plan: 'Elite Monthly Membership',
        startDate: '06/02/2026',
        endDate: '06/03/2026',
        customer: {
            name: 'Ashish Menon',
            address: '45, High Street, South Mumbai, MH - 400001',
            email: 'ashish05menon@gmail.com',
            phone: '+91 98XXX XXXXX'
        },
        invoices: [
            { id: 'INV/0015', date: '06/02/2026', status: 'Paid', amount: 2640 }
        ],
        products: [
            { name: 'Classic Navy Blazer', quantity: '2.00 Unit', price: 1200, tax: '15%', total: 2400 },
            { name: '10% on your order', quantity: '1', price: -120, tax: '', total: -120 }
        ]
    };

    const downloadReceipt = () => {
        const receiptContent = `
STYLEZONE - ORDER RECEIPT
--------------------------
Order Number: ${order.number}
Date: ${order.startDate}
Status: ${order.status}

CUSTOMER DETAILS
----------------
Name: ${order.customer.name}
Email: ${order.customer.email}
Address: ${order.customer.address}

ORDER ITEMS
-----------
${order.products.map(p => `${p.name} - Qty: ${p.quantity} - Total: ₹${p.total}`).join('\n')}

TOTAL AMOUNT: ₹2,640
--------------------------
Thank you for shopping with StyleZone!
        `;
        const element = document.createElement("a");
        const file = new Blob([receiptContent], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `StyleZone_Receipt_${order.number}.txt`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    return (
        <div className="font-poppins bg-gray-50 min-h-screen">
            <Navbar />

            <div className="container mx-auto px-4 py-16">
                <div className="max-w-6xl mx-auto space-y-10">
                    {/* Breadcrumbs & Title */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div>
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                                <Link to="/my-orders" className="hover:text-primary transition-colors">My Orders</Link>
                                <span>/</span>
                                <span className="text-primary">{order.number}</span>
                            </div>
                            <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter">Order / {order.number}</h1>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={downloadReceipt}
                                className="flex items-center gap-2 border-2 border-gray-200 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:border-primary transition-all bg-white"
                            >
                                <Download size={16} />
                                Download
                            </button>
                            <button className="flex items-center gap-2 border-2 border-gray-200 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:border-primary transition-all bg-white">
                                <RefreshCw size={16} />
                                Renew
                            </button>
                        </div>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Subscription Info */}
                        <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 underline decoration-primary decoration-4 underline-offset-8">Your Subscription</h3>
                            </div>

                            <div className="flex flex-col items-center justify-center py-10 text-center">
                                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4">
                                    <Clock size={24} />
                                </div>
                                <p className="text-xs font-black uppercase tracking-widest text-gray-400">No Active Subscriptions</p>
                                <p className="text-[10px] text-gray-400 mt-2 font-bold px-8 leading-relaxed">You haven't subscribed to any membership plans yet.</p>
                            </div>

                            <div className="mt-12">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">Last Invoices</h4>
                                <div className="space-y-4">
                                    {order.invoices.map((inv) => (
                                        <Link to={`/invoice/${inv.id.replace('/', '-')}`} key={inv.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-primary/10 group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                                                    <FileText size={18} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-900 text-sm">{inv.id}</p>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{inv.date}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-6">
                                                <span className="text-sm font-black text-gray-900">₹{inv.amount.toLocaleString()}</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{inv.status}</span>
                                                </div>
                                                <ChevronRight size={16} className="text-gray-300 group-hover:text-primary transition-colors" />
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Address Info */}
                        <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100 h-full">
                            <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-10 underline decoration-primary decoration-4 underline-offset-8">Invoicing and Shipping Address</h3>

                            <div className="space-y-10">
                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Customer Name</h4>
                                    <p className="text-xl font-black text-gray-900">{order.customer.name}</p>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Full Address</h4>
                                    <p className="text-base font-bold text-gray-600 leading-relaxed uppercase">{order.customer.address}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-8">
                                    <div>
                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Email</h4>
                                        <p className="text-sm font-bold text-gray-900">{order.customer.email}</p>
                                    </div>
                                    <div>
                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Phone Number</h4>
                                        <p className="text-sm font-bold text-gray-900">{order.customer.phone}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Products Table */}
                    <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-[#1a1c2c] text-white">
                                <tr>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest opacity-60">Products</th>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest opacity-60 text-center">Quantity</th>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest opacity-60 text-right">Unit Price</th>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest opacity-60 text-right">Taxes</th>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest opacity-60 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {order.products.map((item, idx) => (
                                    <tr key={idx}>
                                        <td className="px-10 py-8 font-black text-gray-900 uppercase tracking-tighter text-lg">{item.name}</td>
                                        <td className="px-10 py-8 font-bold text-gray-400 text-center">{item.quantity}</td>
                                        <td className="px-10 py-8 font-bold text-gray-600 text-right">{item.price > 0 ? `${item.price} Rs` : `${item.price} rs`}</td>
                                        <td className="px-10 py-8 font-bold text-gray-400 text-right">{item.tax}</td>
                                        <td className="px-10 py-8 font-black text-gray-900 text-right text-lg">{item.total}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-gray-50/50">
                                <tr>
                                    <td colSpan={3}></td>
                                    <td className="px-10 py-4 text-xs font-black uppercase tracking-widest text-gray-400 text-right">Untaxed Amount</td>
                                    <td className="px-10 py-4 font-black text-gray-900 text-right">2280</td>
                                </tr>
                                <tr>
                                    <td colSpan={3}></td>
                                    <td className="px-10 py-4 text-xs font-black uppercase tracking-widest text-gray-400 text-right">Tax 15%</td>
                                    <td className="px-10 py-4 font-black text-gray-900 text-right">360</td>
                                </tr>
                                <tr className="bg-gray-100/50">
                                    <td colSpan={3}></td>
                                    <td className="px-10 py-8 text-xl font-black uppercase tracking-tighter text-gray-900 text-right">Total</td>
                                    <td className="px-10 py-8 text-3xl font-black text-primary text-right italic">₹2640</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetails;
